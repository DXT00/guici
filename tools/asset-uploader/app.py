import base64
import hashlib
import io
import os
import re
import secrets
from pathlib import PurePosixPath

import requests
from fastapi import FastAPI, File, Form, Header, HTTPException, UploadFile
from fastapi.responses import HTMLResponse, JSONResponse
from PIL import Image, UnidentifiedImageError

APP_VERSION = "0.1.0"
GITHUB_REPO = os.getenv("GITHUB_REPO", "DXT00/guici")
GITHUB_BRANCH = os.getenv("GITHUB_BRANCH", "main")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")
UPLOAD_TOKEN = os.getenv("UPLOAD_TOKEN", "")
MAX_FILE_BYTES = int(os.getenv("MAX_FILE_BYTES", str(25 * 1024 * 1024)))
ALLOWED_EXTENSIONS = {".png", ".webp", ".jpg", ".jpeg"}
GITHUB_API = "https://api.github.com"

app = FastAPI(title="Guici Asset Uploader", version=APP_VERSION)


def github_headers():
    if not GITHUB_TOKEN:
        raise HTTPException(status_code=503, detail="Uploader is not configured: GITHUB_TOKEN is missing.")
    return {
        "Authorization": f"Bearer {GITHUB_TOKEN}",
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    }


def check_auth(authorization: str | None):
    if not UPLOAD_TOKEN:
        raise HTTPException(status_code=503, detail="Uploader is not configured: UPLOAD_TOKEN is missing.")
    supplied = (authorization or "").removeprefix("Bearer ").strip()
    if not secrets.compare_digest(supplied, UPLOAD_TOKEN):
        raise HTTPException(status_code=401, detail="Invalid upload token.")


def validate_path(path: str) -> str:
    clean = path.strip().replace("\\", "/")
    parsed = PurePosixPath(clean)
    if not clean.startswith("assets/") or parsed.is_absolute() or any(p in ("", ".", "..") for p in parsed.parts):
        raise HTTPException(status_code=400, detail="Destination must be a safe path under assets/.")
    if parsed.suffix.lower() not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Only PNG, WebP and JPEG images are accepted.")
    if any(part.startswith(".") for part in parsed.parts):
        raise HTTPException(status_code=400, detail="Hidden paths are not accepted.")
    return str(parsed)


def github_request(method: str, url: str, **kwargs):
    try:
        response = requests.request(method, url, headers=github_headers(), timeout=30, **kwargs)
    except requests.RequestException:
        raise HTTPException(status_code=502, detail="Could not reach GitHub API.")
    if response.status_code >= 400:
        message = "GitHub API request failed."
        try:
            payload = response.json()
            message = payload.get("message", message)
        except ValueError:
            pass
        raise HTTPException(status_code=502, detail=f"GitHub API error ({response.status_code}): {message}")
    return response


@app.get("/healthz")
def healthz():
    return {
        "status": "ok",
        "version": APP_VERSION,
        "github_configured": bool(GITHUB_TOKEN),
        "upload_auth_configured": bool(UPLOAD_TOKEN),
        "repo": GITHUB_REPO,
        "branch": GITHUB_BRANCH,
    }


@app.get("/", response_class=HTMLResponse)
def index():
    return """<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>龟兹素材上传器</title>
<style>
body{font:16px system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 18px;color:#243044;background:#f7f8fa}
main{background:white;border:1px solid #dce2ea;border-radius:14px;padding:24px}
label{display:block;margin:16px 0 7px;font-weight:600}input{width:100%;box-sizing:border-box;padding:11px;border:1px solid #bbc5d3;border-radius:8px}
button{margin-top:20px;padding:11px 18px;border:0;border-radius:8px;background:#315f91;color:white;font-weight:600;cursor:pointer}
small{color:#667085}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f1f4f8;padding:12px;border-radius:8px}
</style>
<main><h1>《龟兹：壁中梦》素材上传器</h1>
<p>将图片安全提交到 GitHub 仓库 <b>DXT00/guici</b> 的 <code>assets/</code> 目录。默认提交到 <code>main</code>，不允许覆盖已有文件。</p>
<label>上传授权令牌</label><input id="token" type="password" autocomplete="off" placeholder="由项目维护者配置，不会保存">
<label>Git 目标路径</label><input id="path" value="assets/backgrounds/chapter01/forest_entry/distant/forest_entry_distant.webp">
<label>选择图片</label><input id="file" type="file" accept=".png,.webp,.jpg,.jpeg,image/png,image/webp,image/jpeg">
<small>仅 PNG、WebP、JPEG；单文件最大 25 MB。上传前会校验图片内容，上传后会重新读取并核对 SHA-256。</small>
<br><button id="send">上传并验证</button><pre id="result">等待上传…</pre></main>
<script>
const btn=document.querySelector('#send'),out=document.querySelector('#result');
btn.onclick=async()=>{
 const file=document.querySelector('#file').files[0],token=document.querySelector('#token').value,path=document.querySelector('#path').value;
 if(!file||!token){out.textContent='请先选择图片并填写上传令牌。';return}
 const fd=new FormData();fd.append('file',file);fd.append('path',path);
 btn.disabled=true;out.textContent='正在校验并上传…';
 try{const r=await fetch('/upload',{method:'POST',headers:{Authorization:'Bearer '+token},body:fd});
 const data=await r.json();out.textContent=JSON.stringify(data,null,2);
 }catch(e){out.textContent='上传失败：'+e.message}finally{btn.disabled=false}
};
</script></html>"""


@app.post("/upload")
async def upload(
    file: UploadFile = File(...),
    path: str = Form(...),
    authorization: str | None = Header(default=None),
):
    check_auth(authorization)
    target = validate_path(path)
    raw = await file.read(MAX_FILE_BYTES + 1)
    if not raw or len(raw) > MAX_FILE_BYTES:
        raise HTTPException(status_code=413, detail=f"File must be between 1 byte and {MAX_FILE_BYTES} bytes.")
    try:
        image = Image.open(io.BytesIO(raw))
        image.verify()
        image = Image.open(io.BytesIO(raw))
        width, height = image.size
        image_format = (image.format or "").upper()
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(status_code=400, detail="File is not a valid supported image.")
    expected = {".png": "PNG", ".webp": "WEBP", ".jpg": "JPEG", ".jpeg": "JPEG"}[PurePosixPath(target).suffix.lower()]
    if image_format != expected:
        raise HTTPException(status_code=400, detail=f"File content is {image_format}, but destination extension requires {expected}.")
    digest = hashlib.sha256(raw).hexdigest()

    base = f"{GITHUB_API}/repos/{GITHUB_REPO}/contents/{target}"
    existing = requests.get(base, headers=github_headers(), params={"ref": GITHUB_BRANCH}, timeout=30)
    if existing.status_code == 200:
        raise HTTPException(status_code=409, detail="Destination already exists; overwrite is disabled.")
    if existing.status_code != 404:
        raise HTTPException(status_code=502, detail=f"Could not check destination (GitHub returned {existing.status_code}).")

    payload = {
        "message": f"Add asset: {target}",
        "content": base64.b64encode(raw).decode("ascii"),
        "branch": GITHUB_BRANCH,
    }
    created = github_request("PUT", base, json=payload).json()
    commit_sha = created.get("commit", {}).get("sha")
    blob_sha = created.get("content", {}).get("sha")

    # Read the committed file back from the exact commit and compare its bytes.
    verified = github_request(
        "GET",
        f"{GITHUB_API}/repos/{GITHUB_REPO}/contents/{target}",
        params={"ref": commit_sha},
    ).json()
    if verified.get("encoding") != "base64" or not verified.get("content"):
        raise HTTPException(status_code=502, detail="Commit exists, but GitHub did not return verifiable Base64 content.")
    returned = base64.b64decode(verified["content"])
    returned_digest = hashlib.sha256(returned).hexdigest()
    if returned_digest != digest:
        raise HTTPException(status_code=502, detail="Post-upload SHA-256 verification failed.")
    with Image.open(io.BytesIO(returned)) as check_image:
        verified_dimensions = list(check_image.size)

    return JSONResponse({
        "status": "success",
        "repository": GITHUB_REPO,
        "branch": GITHUB_BRANCH,
        "path": target,
        "commit_sha": commit_sha,
        "blob_sha": blob_sha,
        "sha256": digest,
        "verified_sha256": returned_digest,
        "bytes": len(raw),
        "dimensions": [width, height],
        "verified_dimensions": verified_dimensions,
        "format": image_format,
        "url": f"https://github.com/{GITHUB_REPO}/blob/{commit_sha}/{target}",
    })
