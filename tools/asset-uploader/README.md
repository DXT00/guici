# Guici Asset Uploader

Small isolated Render service for uploading image assets to `DXT00/guici`.

## Security and behavior

- Accepts PNG, WebP and JPEG only; validates actual image bytes with Pillow.
- 25 MiB request-file limit by default.
- Requires a bearer `UPLOAD_TOKEN`.
- Keeps `GITHUB_TOKEN` server-side; it is never returned to the browser.
- Writes only below `assets/`.
- Refuses to overwrite an existing path.
- Commits to `GITHUB_BRANCH` (default `main`) through GitHub Contents API.
- Reads the exact committed file back and verifies SHA-256 and image dimensions.
- No persistent disk is used.

## Render configuration

Create a Python web service with root directory `tools/asset-uploader`.

- Build: `pip install -r requirements.txt`
- Start: `uvicorn app:app --host 0.0.0.0 --port $PORT`
- Health check: `/healthz`

Required secret environment variables (set in Render Dashboard; do not commit them):
- `GITHUB_TOKEN`: fine-grained GitHub token scoped only to `DXT00/guici`, Contents: Read and write.
- `UPLOAD_TOKEN`: long random secret used by the upload page.

Optional:
- `GITHUB_REPO=DXT00/guici`
- `GITHUB_BRANCH=main`
- `MAX_FILE_BYTES=26214400`

## API

`POST /upload` as multipart form:
- `file`: image file
- `path`: destination path under `assets/`
- Header: `Authorization: Bearer <UPLOAD_TOKEN>`

`GET /healthz` reports service health and whether required secrets are configured, never their values.

The browser page at `/` provides a small upload form. It does not persist the upload token.
