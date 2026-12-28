/* 《龟兹：壁中梦》叙事数据加载器
 * Read-only adapter: validates and exposes narrative data without controlling game state.
 * Works in browsers and Node.js (CommonJS) for automated tests.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GuiciNarrative = api;
  if (root && root.document && root.fetch) {
    const script = root.document.currentScript;
    const scriptUrl = script && script.src ? script.src : root.location.href;
    const dataUrl = new URL("story-database.example.json", scriptUrl);
    api.load(dataUrl.href)
      .then(function (result) {
        root.GuiciNarrativeData = result.data;
        root.dispatchEvent(new CustomEvent("guici:narrative-ready", { detail: result }));
        console.info("[GuiciNarrative] narrative data loaded and validated", result.summary);
      })
      .catch(function (error) {
        console.error("[GuiciNarrative] narrative data unavailable; game logic remains unchanged.", error);
      });
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STATUS = new Set(["confirmed", "researching", "adapted", "proposed", "draft", "deprecated"]);
  const WORLD_LAYERS = new Set(["real_kucha", "mural_world", "memory_dream"]);
  const REPEAT_POLICIES = new Set(["once", "repeatable", "while_condition"]);
  const ASSET_STATUSES = new Set(["planned", "available", "needs_review", "rejected"]);
  const COLLECTIONS = [
    ["chapters", "chapter_id"],
    ["stories", "story_id"],
    ["scenes", "scene_id"],
    ["characters", "character_id"],
    ["events", "event_id"],
    ["research_sources", "source_id"],
    ["assets", "asset_id"]
  ];

  function validate(data) {
    const errors = [];
    const warnings = [];
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { valid: false, errors: ["根节点必须是 JSON 对象。"], warnings: [] };
    }
    if (typeof data.schema_version !== "string") errors.push("缺少 schema_version 字符串。");
    if (!data.project || typeof data.project.project_id !== "string") errors.push("缺少 project.project_id。");

    const indexes = {};
    const allIds = new Map();
    COLLECTIONS.forEach(function (entry) {
      const collectionName = entry[0], idKey = entry[1];
      const records = data[collectionName];
      if (!Array.isArray(records)) {
        errors.push(collectionName + " 必须是数组。");
        indexes[collectionName] = new Map();
        return;
      }
      const index = new Map();
      records.forEach(function (record, position) {
        if (!record || typeof record !== "object" || typeof record[idKey] !== "string" || !record[idKey]) {
          errors.push(collectionName + "[" + position + "] 缺少有效的 " + idKey + "。");
          return;
        }
        const id = record[idKey];
        if (index.has(id)) errors.push(collectionName + " 中 ID 重复：" + id);
        index.set(id, record);
        if (allIds.has(id)) errors.push("跨集合 ID 重复：" + id + "（" + allIds.get(id) + " / " + collectionName + "）。");
        else allIds.set(id, collectionName);
        const allowedStatuses = collectionName === "assets" ? ASSET_STATUSES : STATUS;
        if (record.status && !allowedStatuses.has(record.status)) errors.push(id + " 使用未知 status：" + record.status);
      });
      indexes[collectionName] = index;
    });

    const has = function (collection, id) { return indexes[collection] && indexes[collection].has(id); };
    const checkRefs = function (owner, field, collection) {
      (owner[field] || []).forEach(function (id) {
        if (!has(collection, id)) errors.push((owner.chapter_id || owner.story_id || owner.scene_id || owner.character_id || owner.event_id || "记录") + " 引用了不存在的 " + collection + " ID：" + id);
      });
    };

    (data.chapters || []).forEach(function (chapter) {
      checkRefs(chapter, "story_ids", "stories");
      checkRefs(chapter, "scene_ids", "scenes");
    });
    (data.stories || []).forEach(function (story) {
      checkRefs(story, "source_ids", "research_sources");
      (story.historical_basis && story.historical_basis.source_ids || []).forEach(function (id) {
        if (!has("research_sources", id)) errors.push(story.story_id + " 的历史依据引用不存在的来源：" + id);
      });
    });
    (data.scenes || []).forEach(function (scene) {
      checkRefs(scene, "story_ids", "stories");
      checkRefs(scene, "character_ids", "characters");
      checkRefs(scene, "event_ids", "events");
      if (!WORLD_LAYERS.has(scene.world_layer)) errors.push(scene.scene_id + " 的 world_layer 无效。");
    });
    (data.characters || []).forEach(function (character) {
      checkRefs(character, "scene_ids", "scenes");
      checkRefs(character, "asset_ids", "assets");
    });
    (data.events || []).forEach(function (event) {
      if (!has("chapters", event.chapter_id)) errors.push(event.event_id + " 引用了不存在的章节。");
      if (!has("scenes", event.scene_id)) errors.push(event.event_id + " 引用了不存在的场景。");
      checkRefs(event, "actor_ids", "characters");
      checkRefs(event, "next_event_ids", "events");
      if (event.repeat_policy && !REPEAT_POLICIES.has(event.repeat_policy)) errors.push(event.event_id + " 的 repeat_policy 无效。");
      (event.effects || []).forEach(function (effect) {
        if (effect.target && !has("scenes", effect.target)) errors.push(event.event_id + " 的 effect.target 不存在：" + effect.target);
      });
    });
    (data.assets || []).forEach(function (asset) {
      (asset.related_ids || []).forEach(function (id) {
        if (!allIds.has(id)) errors.push(asset.asset_id + " 引用了不存在的关联记录：" + id);
      });
      if (asset.license === "unknown") warnings.push(asset.asset_id + " 的素材授权状态尚未确认。");
    });

    const chapterOrders = new Set();
    (data.chapters || []).forEach(function (chapter) {
      if (Number.isFinite(chapter.order)) {
        if (chapterOrders.has(chapter.order)) errors.push("章节 order 重复：" + chapter.order);
        chapterOrders.add(chapter.order);
      }
    });
    (data.scenes || []).forEach(function (scene) {
      const chapter = indexes.chapters && indexes.chapters.get(scene.chapter_id);
      if (!chapter) errors.push(scene.scene_id + " 所属章节不存在。");
    });

    const deerChapter = indexes.chapters && indexes.chapters.get("chapter_01_deer_forest");
    if (deerChapter) {
      const deerScenes = (data.scenes || []).filter(function (scene) { return scene.chapter_id === deerChapter.chapter_id; })
        .sort(function (a, b) { return a.scene_order - b.scene_order; });
      if (deerScenes.length !== 7) errors.push("第一章必须保留 7 个独立阶段；当前为 " + deerScenes.length + " 个。");
      deerScenes.forEach(function (scene, i) {
        if (scene.scene_order !== i + 1) errors.push("第一章阶段顺序不连续，期望阶段 " + (i + 1) + "。");
      });
      const fawn = indexes.characters && indexes.characters.get("character_fawn");
      const king = indexes.characters && indexes.characters.get("character_deer_king");
      if (fawn && fawn.appearance_rules.minimum_stage_order !== 5) errors.push("小鹿必须从第一章阶段 5 开始出现。");
      if (king && king.appearance_rules.minimum_stage_order !== 6) errors.push("鹿王必须从第一章阶段 6 开始出现。");
      const fragmentEvent = indexes.events && indexes.events.get("event_ch01_stage04_fragments_complete");
      if (fragmentEvent) {
        const condition = (fragmentEvent.prerequisites || []).find(function (item) { return item.key === "chapter01.fragment_count"; });
        if (!condition || condition.operator !== "equals" || condition.value !== 3) errors.push("第一章碎片完成事件必须以收集 3 枚碎片为条件。");
        const effect = (fragmentEvent.effects || []).find(function (item) { return item.type === "advance_stage"; });
        if (!effect || effect.target !== "scene_ch01_stage_05_help_fawn") errors.push("第一章 3/3 后必须自动推进到帮助小鹿阶段。");
      } else {
        errors.push("缺少第一章三枚碎片完成事件记录。");
      }
      if (!deerChapter.completion_contract || !/点亮/.test(deerChapter.completion_contract.chapter_complete || "")) {
        errors.push("第一章完成条件必须包含返回现实后点亮壁画。");
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors,
      warnings: warnings,
      summary: {
        chapters: (data.chapters || []).length,
        stories: (data.stories || []).length,
        scenes: (data.scenes || []).length,
        characters: (data.characters || []).length,
        events: (data.events || []).length,
        sources: (data.research_sources || []).length,
        assets: (data.assets || []).length
      }
    };
  }

  async function load(url, fetchImpl) {
    const request = fetchImpl || (typeof fetch === "function" ? fetch : null);
    if (!request) throw new Error("当前环境不支持 fetch。");
    const response = await request(url, { headers: { Accept: "application/json" } });
    if (!response || !response.ok) throw new Error("叙事数据库加载失败：" + (response ? response.status : "无响应"));
    const data = await response.json();
    const report = validate(data);
    if (!report.valid) {
      const error = new Error("叙事数据库校验失败：" + report.errors.join("；"));
      error.validation = report;
      throw error;
    }
    return { data: data, validation: report, summary: report.summary };
  }

  return Object.freeze({ validate: validate, load: load });
});
