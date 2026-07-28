"use strict";

const STRENGTH = [
  ["ベンチプレス", "胸"], ["インクラインベンチプレス", "胸"], ["ダンベルプレス", "胸"],
  ["インクラインダンベルプレス", "胸"], ["ダンベルフライ", "胸"], ["インクラインダンベルフライ", "胸"],
  ["ペックフライ", "胸"], ["ケーブルクロスオーバー", "胸"], ["ディップス", "胸"],
  ["プッシュアップ", "胸"], ["チェストプレス（マシン）", "胸"],
  ["デッドリフト", "背中"], ["ルーマニアンデッドリフト", "背中"], ["懸垂（チンニング）", "背中"],
  ["ラットプルダウン", "背中"], ["ベントオーバーロー", "背中"], ["Tバーロー", "背中"],
  ["シーテッドロー", "背中"], ["ワンハンドロー", "背中"],
  ["スクワット", "脚"], ["ブルガリアンスクワット", "脚"], ["ハックスクワット", "脚"],
  ["レッグプレス", "脚"], ["ヒップスラスト", "脚"], ["レッグカール", "脚"],
  ["レッグエクステンション", "脚"], ["レッグアダクション", "脚"], ["レッグアブダクション", "脚"],
  ["カーフレイズ", "脚"],
  ["オーバーヘッドプレス（OHP）", "肩"], ["ダンベルショルダープレス", "肩"], ["アーノルドプレス", "肩"],
  ["フロントレイズ", "肩"], ["サイドレイズ", "肩"], ["ケーブルサイドレイズ", "肩"],
  ["インクラインサイドレイズ", "肩"], ["リアデルトフライ", "肩"], ["フェイスプル", "肩"],
  ["バーベルカール", "二頭"], ["EZバーカール", "二頭"], ["ダンベルカール", "二頭"],
  ["インクラインダンベルカール", "二頭"], ["コンセントレーションカール", "二頭"],
  ["ハンマーカール", "二頭"], ["ケーブルカール", "二頭"],
  ["ケーブルプレスダウン", "三頭"], ["スカルクラッシャー", "三頭"], ["フレンチプレス", "三頭"],
  ["ケーブルオーバーヘッドエクステンション", "三頭"],
  ["クランチ", "腹"], ["アブローラー", "腹"], ["レッグレイズ", "腹"],
  ["ハンギングレッグレイズ", "腹"], ["ケーブルクランチ", "腹"], ["アブドミナル", "腹"],
  ["プランク", "腹"], ["サイドベント", "腹"],
];
const CARDIO = ["ウォーキング", "ランニング", "サイクリング", "クロストレーナー", "ローイング", "ステアクライマー", "HIIT"];
const CATEGORIES = ["胸", "背中", "脚", "肩", "二頭", "三頭", "腹", "有酸素", "他"];
const CATALOG = [
  ...STRENGTH.map(([name, category]) => ({ name, category, cardio: false })),
  ...CARDIO.map(name => ({ name, category: "有酸素", cardio: true })),
];
const CATALOG_BY_NAME = new Map(CATALOG.map(item => [item.name, item]));
const CARDIO_NAMES = new Set(CARDIO);

const ENGLISH_EXERCISE_ALIASES = new Map(Object.entries({
  "bench press": "ベンチプレス",
  "barbell bench press": "ベンチプレス",
  "incline bench press": "インクラインベンチプレス",
  "dumbbell bench press": "ダンベルプレス",
  "dumbbell press": "ダンベルプレス",
  "dumbbell fly": "ダンベルフライ",
  "chest press": "チェストプレス（マシン）",
  "push up": "プッシュアップ",
  "push-up": "プッシュアップ",
  "deadlift": "デッドリフト",
  "romanian deadlift": "ルーマニアンデッドリフト",
  "pull up": "懸垂（チンニング）",
  "pull-up": "懸垂（チンニング）",
  "lat pulldown": "ラットプルダウン",
  "bent over row": "ベントオーバーロー",
  "seated row": "シーテッドロー",
  "one arm row": "ワンハンドロー",
  "squat": "スクワット",
  "barbell squat": "スクワット",
  "bulgarian split squat": "ブルガリアンスクワット",
  "leg press": "レッグプレス",
  "hip thrust": "ヒップスラスト",
  "leg curl": "レッグカール",
  "leg extension": "レッグエクステンション",
  "calf raise": "カーフレイズ",
  "overhead press": "オーバーヘッドプレス（OHP）",
  "shoulder press": "ダンベルショルダープレス",
  "lateral raise": "サイドレイズ",
  "face pull": "フェイスプル",
  "barbell curl": "バーベルカール",
  "dumbbell curl": "ダンベルカール",
  "hammer curl": "ハンマーカール",
  "tricep pushdown": "ケーブルプレスダウン",
  "crunch": "クランチ",
  "plank": "プランク",
  "walking": "ウォーキング",
  "running": "ランニング",
  "cycling": "サイクリング",
  "rowing": "ローイング",
}));

const FIELD_DEFS = [
  ["", "使用しない"],
  ["date", "日付（必須）"],
  ["exercise", "種目名（必須）"],
  ["reps", "回数"],
  ["weight", "重量"],
  ["unit", "重量単位（kg / lb）"],
  ["side", "左右"],
  ["memo", "メモ"],
  ["category", "部位"],
  ["type", "運動タイプ"],
  ["duration", "有酸素：時間（分）"],
  ["durationSeconds", "有酸素：時間（秒）"],
  ["distance", "有酸素：距離（km）"],
  ["distanceMeters", "有酸素：距離（m）"],
  ["distanceUnit", "有酸素：距離単位"],
  ["speed", "有酸素：速度（km/h）"],
  ["incline", "有酸素：傾斜（%）"],
];

const HEADER_ALIASES = {
  date: ["date", "datetime", "workoutdate", "startdate", "starttime", "startedat", "日付", "実施日", "トレーニング日", "年月日"],
  exercise: ["exercise", "exercisename", "exercisetitle", "movement", "activity", "name", "種目", "種目名", "運動", "運動名"],
  reps: ["reps", "rep", "repetitions", "repetition", "回数", "レップ", "レップ数"],
  weight: ["weight", "weightkg", "weightlbs", "load", "負荷", "重量", "重量kg", "重量lb"],
  unit: ["unit", "weightunit", "単位", "重量単位"],
  side: ["side", "左右", "左／右", "左/右"],
  memo: ["memo", "note", "notes", "comment", "メモ", "ノート", "備考"],
  category: ["category", "bodypart", "musclegroup", "部位", "カテゴリ", "カテゴリー"],
  type: ["type", "exercisetype", "activitytype", "運動タイプ", "種別"],
  duration: ["duration", "durationmin", "minutes", "time", "時間", "運動時間", "分"],
  durationSeconds: ["durationseconds", "seconds", "秒"],
  distance: ["distance", "distancekm", "距離", "距離km"],
  distanceMeters: ["distancemeters", "distancem", "距離m"],
  distanceUnit: ["distanceunit", "距離単位"],
  speed: ["speed", "speedkmh", "速度", "速度kmh"],
  incline: ["incline", "inclinepct", "傾斜", "傾斜率"],
};

const state = {
  screen: 1,
  fileName: "",
  encoding: "",
  delimiter: ",",
  headers: [],
  rows: [],
  mapping: [],
  exerciseMappings: new Map(),
  exerciseKeys: [],
  records: [],
  errors: [],
  warnings: [],
  payload: null,
  outputFile: null,
};

const byId = id => document.getElementById(id);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

function normalizedToken(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[（(].*?[）)]/g, "")
    .replace(/[\s_\-./\\・:：]+/g, "");
}

function setScreen(number) {
  state.screen = number;
  document.body.classList.toggle("is-in-flow", number > 1);
  document.querySelectorAll("[data-screen]").forEach(element => {
    element.classList.toggle("is-hidden", Number(element.dataset.screen) !== number);
  });
  document.querySelectorAll("[data-step-marker]").forEach(element => {
    const step = Number(element.dataset.stepMarker);
    element.classList.toggle("is-current", step === number);
    element.classList.toggle("is-done", step < number);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function restart() {
  Object.assign(state, {
    screen: 1,
    fileName: "",
    encoding: "",
    delimiter: ",",
    headers: [],
    rows: [],
    mapping: [],
    exerciseMappings: new Map(),
    exerciseKeys: [],
    records: [],
    errors: [],
    warnings: [],
    payload: null,
    outputFile: null,
  });
  byId("csv-file").value = "";
  byId("paste-input").value = "";
  byId("load-error").textContent = "";
  byId("mapping-error").textContent = "";
  setScreen(1);
}

function parseDelimited(text, delimiter) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === delimiter) {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell.length || row.length) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  return rows;
}

function delimiterScore(rows) {
  const meaningful = rows.slice(0, 20).filter(row => row.some(cell => String(cell).trim() !== ""));
  if (!meaningful.length) return -1;
  const widths = meaningful.map(row => row.length);
  const mode = widths.reduce((best, width) => {
    const count = widths.filter(value => value === width).length;
    return count > best.count ? { width, count } : best;
  }, { width: 1, count: 0 });
  return mode.width * 10 + mode.count - widths.filter(width => width !== mode.width).length * 3;
}

function detectAndParse(text) {
  const candidates = [",", "\t", ";"].map(delimiter => {
    const rows = parseDelimited(text, delimiter);
    return { delimiter, rows, score: delimiterScore(rows) };
  });
  return candidates.sort((a, b) => b.score - a.score)[0];
}

async function decodeFile(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    return { text: new TextDecoder("utf-16le").decode(buffer), encoding: "UTF-16LE" };
  }
  if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    const swapped = new Uint8Array(bytes.length - 2);
    for (let i = 2; i + 1 < bytes.length; i += 2) {
      swapped[i - 2] = bytes[i + 1];
      swapped[i - 1] = bytes[i];
    }
    return { text: new TextDecoder("utf-16le").decode(swapped), encoding: "UTF-16BE" };
  }
  try {
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(buffer), encoding: "UTF-8" };
  } catch {
    return { text: new TextDecoder("shift_jis").decode(buffer), encoding: "Shift_JIS" };
  }
}

function autoField(header) {
  const token = normalizedToken(header);
  for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
    if (aliases.some(alias => normalizedToken(alias) === token)) return field;
  }
  if (/date|日付/.test(token)) return "date";
  if (/exercise|種目/.test(token)) return "exercise";
  if (/reps?|回数/.test(token)) return "reps";
  if (/weight|重量|load/.test(token)) return "weight";
  return "";
}

function loadText(text, fileName, encoding = "貼り付け") {
  byId("load-error").textContent = "";
  const cleaned = text.replace(/^\uFEFF/, "");
  const parsed = detectAndParse(cleaned);
  let rows = parsed.rows.filter(row => row.some(cell => String(cell).trim() !== ""));
  if (rows.length < 2) throw new Error("見出しとデータ行を含むCSVを選択してください。");

  const maxColumns = Math.max(...rows.map(row => row.length));
  rows = rows.map(row => Array.from({ length: maxColumns }, (_, index) => String(row[index] ?? "").trim()));
  const usedColumns = Array.from({ length: maxColumns }, (_, index) => index)
    .filter(index => rows.some(row => row[index] !== ""));
  const compactRows = rows.map(row => usedColumns.map(index => row[index]));

  state.fileName = fileName || "貼り付けた表";
  state.encoding = encoding;
  state.delimiter = parsed.delimiter;
  state.headers = compactRows[0].map((header, index) => header || `列${index + 1}`);
  state.rows = compactRows.slice(1);
  state.mapping = state.headers.map(autoField);
  if (state.headers.some(header => /(?:^|[^a-z])(?:lb|lbs|pounds?)(?:$|[^a-z])/i.test(header))) {
    byId("default-unit").value = "lb";
  } else if (state.headers.some(header => /(?:^|[^a-z])kg(?:$|[^a-z])/i.test(header))) {
    byId("default-unit").value = "kg";
  }
  deduplicateAutoMapping();
  state.exerciseMappings = new Map();
  renderMapping();
  setScreen(2);
}

function deduplicateAutoMapping() {
  const seen = new Set();
  state.mapping = state.mapping.map(field => {
    if (!field || !seen.has(field)) {
      if (field) seen.add(field);
      return field;
    }
    return "";
  });
}

function renderMapping() {
  const delimiterName = state.delimiter === "\t" ? "タブ区切り" : state.delimiter === ";" ? "セミコロン区切り" : "カンマ区切り";
  byId("file-summary").textContent = `${state.fileName}・${state.rows.length}行・${state.encoding}・${delimiterName}`;

  byId("mapping-list").innerHTML = state.headers.map((header, index) => {
    const samples = state.rows.slice(0, 2).map(row => row[index]).filter(Boolean).join(" / ");
    const options = FIELD_DEFS.map(([value, label]) =>
      `<option value="${value}" ${state.mapping[index] === value ? "selected" : ""}>${label}</option>`
    ).join("");
    return `<label class="mapping-row">
      <span class="column-sample">
        <strong>${escapeHTML(header)}</strong>
        <small>${escapeHTML(samples || "空欄")}</small>
      </span>
      <select data-map-index="${index}" aria-label="${escapeHTML(header)}の割り当て">${options}</select>
    </label>`;
  }).join("");

  const previewRows = state.rows.slice(0, 3);
  byId("source-preview").innerHTML =
    `<thead><tr>${state.headers.map(header => `<th>${escapeHTML(header)}</th>`).join("")}</tr></thead>` +
    `<tbody>${previewRows.map(row => `<tr>${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

function fieldIndexes() {
  const result = {};
  state.mapping.forEach((field, index) => {
    if (field) result[field] = index;
  });
  return result;
}

function rawValue(row, indexes, field) {
  const index = indexes[field];
  return index === undefined ? "" : String(row[index] ?? "").trim();
}

function validDateParts(year, month, day) {
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const value = new Date(Date.UTC(year, month - 1, day));
  if (value.getUTCFullYear() !== year || value.getUTCMonth() !== month - 1 || value.getUTCDate() !== day) return null;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseDateValue(raw) {
  const value = String(raw ?? "").normalize("NFKC").trim();
  if (!value) return null;

  if (/^\d{5}(?:\.0+)?$/.test(value)) {
    const serial = Number(value);
    if (serial >= 20000 && serial <= 80000) {
      const date = new Date(Date.UTC(1899, 11, 30) + serial * 86400000);
      return validDateParts(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
    }
  }

  const normalized = value
    .replace(/[年月.]/g, "/")
    .replace(/日/g, "")
    .split(/[T ]/)[0];
  const parts = normalized.split(/[/-]/).map(part => Number(part));
  if (parts.length !== 3 || parts.some(part => !Number.isInteger(part))) return null;

  const order = byId("date-order").value;
  if (parts[0] >= 1000 || order === "ymd") return validDateParts(parts[0], parts[1], parts[2]);
  if (parts[2] >= 1000) {
    if (order === "dmy") return validDateParts(parts[2], parts[1], parts[0]);
    if (order === "mdy") return validDateParts(parts[2], parts[0], parts[1]);
    if (parts[0] > 12) return validDateParts(parts[2], parts[1], parts[0]);
    return validDateParts(parts[2], parts[0], parts[1]);
  }
  return null;
}

function parseNumberValue(raw) {
  let value = String(raw ?? "").normalize("NFKC").trim();
  if (!value) return null;
  value = value.replace(/[^\d,.\-]/g, "");
  if (/^-?\d+,\d{1,2}$/.test(value) && !value.includes(".")) value = value.replace(",", ".");
  else value = value.replace(/,/g, "");
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function parseDurationMinutes(raw, secondsRaw) {
  const value = String(raw ?? "").normalize("NFKC").trim();
  if (value.includes(":")) {
    const parts = value.split(":").map(Number);
    if (parts.some(part => !Number.isFinite(part) || part < 0)) return null;
    if (parts.length === 3) return parts[0] * 60 + parts[1] + parts[2] / 60;
    if (parts.length === 2) return parts[0] + parts[1] / 60;
    return null;
  }
  const minutes = parseNumberValue(value);
  if (minutes !== null) return minutes;
  const seconds = parseNumberValue(secondsRaw);
  return seconds === null ? null : seconds / 60;
}

function parseDistanceKm(raw, metersRaw, unitRaw) {
  const direct = parseNumberValue(raw);
  if (direct !== null) {
    const unit = normalizedToken(unitRaw);
    if (["mi", "mile", "miles"].includes(unit)) return direct * 1.609344;
    if (["m", "meter", "meters", "メートル"].includes(unit)) return direct / 1000;
    return direct;
  }
  const meters = parseNumberValue(metersRaw);
  return meters === null ? null : meters / 1000;
}

function normalizeCategory(value) {
  const token = normalizedToken(value);
  const aliases = {
    chest: "胸", "胸": "胸",
    back: "背中", "背中": "背中",
    legs: "脚", leg: "脚", lowerbody: "脚", "脚": "脚",
    shoulders: "肩", shoulder: "肩", "肩": "肩",
    biceps: "二頭", "二頭": "二頭", "二頭筋": "二頭",
    triceps: "三頭", "三頭": "三頭", "三頭筋": "三頭",
    abs: "腹", core: "腹", "腹": "腹", "腹筋": "腹",
  };
  return aliases[token] || "他";
}

function normalizeSide(value) {
  const token = normalizedToken(value);
  if (["l", "left", "左"].includes(token)) return "L";
  if (["r", "right", "右"].includes(token)) return "R";
  return null;
}

function canonicalSuggestion(source) {
  if (CATALOG_BY_NAME.has(source)) return source;
  const lower = source.normalize("NFKC").trim().toLowerCase();
  return ENGLISH_EXERCISE_ALIASES.get(lower) || source;
}

function isCardioType(typeValue, exerciseName, repsRaw, cardioValues) {
  const token = normalizedToken(typeValue);
  if (/cardio|aerobic|有酸素|run|walk|cycle/.test(token)) return true;
  if (/strength|weight|筋トレ|ウェイト/.test(token)) return false;
  if (CARDIO_NAMES.has(exerciseName)) return true;
  return !String(repsRaw).trim() && cardioValues.some(value => value !== null);
}

function buildConversion() {
  const indexes = fieldIndexes();
  const errors = [];
  const warnings = [];
  const draftRecords = [];

  state.rows.forEach((row, rowIndex) => {
    const rowNumber = rowIndex + 2;
    if (row.every(cell => !String(cell).trim())) return;

    const rawDate = rawValue(row, indexes, "date");
    const date = parseDateValue(rawDate);
    const sourceExercise = rawValue(row, indexes, "exercise").trim();
    const rawReps = rawValue(row, indexes, "reps");
    const weightValue = parseNumberValue(rawValue(row, indexes, "weight"));
    const cardioValues = [
      parseDurationMinutes(
        rawValue(row, indexes, "duration"),
        rawValue(row, indexes, "durationSeconds")
      ),
      parseDistanceKm(
        rawValue(row, indexes, "distance"),
        rawValue(row, indexes, "distanceMeters"),
        rawValue(row, indexes, "distanceUnit")
      ),
      parseNumberValue(rawValue(row, indexes, "speed")),
      parseNumberValue(rawValue(row, indexes, "incline")),
    ];

    if (!date) errors.push({ rowNumber, message: `日付「${rawDate || "空欄"}」を判定できません`, row });
    if (!sourceExercise) errors.push({ rowNumber, message: "種目名が空欄です", row });
    if (!date || !sourceExercise) return;

    if (!state.exerciseMappings.has(sourceExercise)) {
      const suggested = canonicalSuggestion(sourceExercise);
      const catalogItem = CATALOG_BY_NAME.get(suggested);
      state.exerciseMappings.set(sourceExercise, {
        target: suggested,
        category: catalogItem?.category || normalizeCategory(rawValue(row, indexes, "category")),
      });
    }

    const exerciseMapping = state.exerciseMappings.get(sourceExercise);
    const exercise = exerciseMapping?.target.trim();
    if (!exercise) {
      errors.push({ rowNumber, message: `「${sourceExercise}」の変換後の種目名が空欄です`, row });
      return;
    }

    const cardio = isCardioType(
      rawValue(row, indexes, "type"),
      exercise,
      rawReps,
      cardioValues
    );

    const base = {
      rowNumber,
      date,
      sourceExercise,
      exercise,
      category: exerciseMapping.category || "他",
      memo: rawValue(row, indexes, "memo"),
      row,
    };

    if (cardio) {
      const [durationMin, distanceKm, speedKmh, inclinePct] = cardioValues;
      const values = [durationMin, distanceKm, speedKmh, inclinePct];
      if (!values.some(value => value !== null && value >= 0)) {
        errors.push({ rowNumber, message: "有酸素の時間・距離・速度・傾斜がすべて空欄です", row });
        return;
      }
      if (values.some(value => value !== null && value < 0)) {
        errors.push({ rowNumber, message: "有酸素の数値にマイナス値があります", row });
        return;
      }
      draftRecords.push({ ...base, kind: "cardio", durationMin, distanceKm, speedKmh, inclinePct });
      return;
    }

    const reps = parseNumberValue(rawReps);
    if (!Number.isInteger(reps) || reps <= 0) {
      errors.push({ rowNumber, message: `回数「${rawReps || "空欄"}」は1以上の整数にしてください`, row });
      return;
    }
    if (weightValue !== null && weightValue < 0) {
      errors.push({ rowNumber, message: "重量にマイナス値があります", row });
      return;
    }

    const unitRaw = rawValue(row, indexes, "unit").toLowerCase();
    const unit = /lb|lbs|pound/.test(unitRaw) ? "lb" : /kg/.test(unitRaw) ? "kg" : byId("default-unit").value;
    const originalWeight = weightValue ?? 0;
    const weight = unit === "lb" ? originalWeight / 2.20462 : originalWeight;
    if (weightValue === null) warnings.push({ rowNumber, message: "重量が空欄のため0kgとして取り込みます", row });

    draftRecords.push({
      ...base,
      kind: "strength",
      reps,
      weight: Math.round(weight * 10000) / 10000,
      side: normalizeSide(rawValue(row, indexes, "side")),
    });
  });

  const cardioKeys = new Set();
  draftRecords.filter(record => record.kind === "cardio").forEach(record => {
    const key = `${record.date}\u0001${record.exercise}`;
    if (cardioKeys.has(key)) {
      warnings.push({
        rowNumber: record.rowNumber,
        message: `${record.date}「${record.exercise}」が複数行あります。後の行の値で同じ記録を更新します`,
        row: record.row,
      });
    }
    cardioKeys.add(key);
  });

  state.records = draftRecords;
  state.errors = errors;
  state.warnings = warnings;
  state.exerciseKeys = [...new Set(draftRecords.map(record => record.sourceExercise))].sort((a, b) => a.localeCompare(b, "ja"));
}

function summaryData() {
  const valid = state.records;
  const dates = [...new Set(valid.map(record => record.date))].sort();
  const strength = valid.filter(record => record.kind === "strength");
  const cardio = valid.filter(record => record.kind === "cardio");
  const exercises = new Set(strength.map(record => `${record.date}\u0001${record.exercise}`));
  return {
    dates,
    days: dates.length,
    exerciseCount: exercises.size,
    sets: strength.length,
    cardio: cardio.length,
  };
}

function renderSummary() {
  const summary = summaryData();
  const cards = [
    [summary.days, "トレーニング日"],
    [summary.sets, "筋トレセット"],
    [summary.cardio, "有酸素記録"],
    [state.errors.length, "修正が必要", state.errors.length ? "is-error" : ""],
  ];
  byId("summary-grid").innerHTML = cards.map(([value, label, className = ""]) =>
    `<div class="summary-card ${className}"><strong>${value.toLocaleString("ja-JP")}</strong><span>${label}</span></div>`
  ).join("");
}

function renderExerciseMap() {
  byId("exercise-catalog").innerHTML = CATALOG.map(item => `<option value="${escapeHTML(item.name)}"></option>`).join("");
  byId("exercise-map").innerHTML = state.exerciseKeys.map((source, index) => {
    const mapping = state.exerciseMappings.get(source);
    const categories = CATEGORIES.map(category =>
      `<option ${mapping.category === category ? "selected" : ""}>${category}</option>`
    ).join("");
    return `<div class="exercise-row">
      <span class="exercise-source" title="${escapeHTML(source)}">${escapeHTML(source)}</span>
      <span class="arrow">→</span>
      <input type="text" list="exercise-catalog" value="${escapeHTML(mapping.target)}" data-exercise-index="${index}" aria-label="${escapeHTML(source)}の変換後の名前">
      <select data-category-index="${index}" aria-label="${escapeHTML(source)}の部位">${categories}</select>
    </div>`;
  }).join("");
  byId("exercise-section").classList.toggle("is-hidden", state.exerciseKeys.length === 0);
}

function renderIssues() {
  const render = items => items.slice(0, 100).map(issue =>
    `<div class="issue"><strong>${issue.rowNumber}行目</strong>${escapeHTML(issue.message)}</div>`
  ).join("") + (items.length > 100 ? `<div class="issue">ほか${items.length - 100}件</div>` : "");

  byId("error-section").classList.toggle("is-hidden", state.errors.length === 0);
  byId("warning-section").classList.toggle("is-hidden", state.warnings.length === 0);
  byId("error-list").innerHTML = render(state.errors);
  byId("warning-list").innerHTML = render(state.warnings);
}

function renderNormalizedPreview() {
  const visible = state.records.slice(0, 50);
  byId("normalized-preview").innerHTML = `<thead><tr>
    <th>日付</th><th>種目</th><th>種類</th><th>重量</th><th>回数</th><th>有酸素</th>
  </tr></thead><tbody>${visible.map(record => `<tr>
    <td>${escapeHTML(record.date)}</td>
    <td>${escapeHTML(record.exercise)}</td>
    <td>${record.kind === "strength" ? "筋トレ" : "有酸素"}</td>
    <td>${record.kind === "strength" ? `${record.weight} kg` : "—"}</td>
    <td>${record.kind === "strength" ? record.reps : "—"}</td>
    <td>${record.kind === "cardio" ? escapeHTML([
      record.durationMin !== null ? `${record.durationMin}分` : "",
      record.distanceKm !== null ? `${record.distanceKm}km` : "",
    ].filter(Boolean).join(" / ")) : "—"}</td>
  </tr>`).join("")}</tbody>`;
  byId("preview-caption").textContent = state.records.length > visible.length
    ? `先頭${visible.length}件を表示しています（全${state.records.length}件）`
    : `全${state.records.length}件`;
}

function refreshReview({ renderExercises = true } = {}) {
  buildConversion();
  renderSummary();
  if (renderExercises) renderExerciseMap();
  renderIssues();
  renderNormalizedPreview();
  byId("create-file").disabled = state.errors.length > 0 || state.records.length === 0;
}

function openReview() {
  const fields = new Set(state.mapping.filter(Boolean));
  if (!fields.has("date") || !fields.has("exercise")) {
    byId("mapping-error").textContent = "「日付」と「種目名」の列を選択してください。";
    return;
  }
  byId("mapping-error").textContent = "";
  refreshReview();
  setScreen(3);
}

function buildPayload() {
  const workoutDates = new Map();
  const cardioByKey = new Map();

  state.records.forEach(record => {
    if (record.kind === "strength") {
      if (!workoutDates.has(record.date)) workoutDates.set(record.date, new Map());
      const exercises = workoutDates.get(record.date);
      if (!exercises.has(record.exercise)) {
        exercises.set(record.exercise, {
          name: record.exercise,
          category: record.category || "他",
          memoParts: new Set(),
          sets: [],
        });
      }
      const exercise = exercises.get(record.exercise);
      if (record.memo) exercise.memoParts.add(record.memo);
      exercise.sets.push({ reps: record.reps, weight: record.weight, side: record.side });
    } else {
      const key = `${record.date}\u0001${record.exercise}`;
      const existing = cardioByKey.get(key) || {
        date: record.date,
        name: record.exercise,
        durationMin: null,
        speedKmh: null,
        inclinePct: null,
        distanceKm: null,
      };
      ["durationMin", "speedKmh", "inclinePct", "distanceKm"].forEach(field => {
        if (record[field] !== null) existing[field] = record[field];
      });
      cardioByKey.set(key, existing);
    }
  });

  const workouts = [...workoutDates.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, exercises]) => ({
      date,
      exercises: [...exercises.values()].map(exercise => ({
        name: exercise.name,
        category: exercise.category,
        memo: [...exercise.memoParts].join(" / "),
        sets: exercise.sets,
      })),
    }));

  return {
    schema: "zootre-import",
    version: 2,
    source: {
      fileName: state.fileName,
      rowCount: state.rows.length,
      generatedAt: new Date().toISOString(),
    },
    unit: "kg",
    workouts,
    cardio: [...cardioByKey.values()].sort((a, b) =>
      a.date.localeCompare(b.date) || a.name.localeCompare(b.name, "ja")
    ),
  };
}

function createOutputFile() {
  refreshReview({ renderExercises: false });
  if (state.errors.length || !state.records.length) return;

  state.payload = buildPayload();
  const json = JSON.stringify(state.payload);
  const date = new Date();
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  state.outputFile = new File(
    [json],
    `zootre-import-${stamp}.ztreimport`,
    { type: "application/vnd.zootre.import+json" }
  );

  const summary = summaryData();
  const period = summary.dates.length
    ? `${summary.dates[0]} 〜 ${summary.dates[summary.dates.length - 1]}`
    : "";
  byId("complete-summary").textContent =
    `${period}・${summary.days}日・筋トレ${summary.sets}セット・有酸素${summary.cardio}件`;
  byId("share-file").classList.toggle("is-hidden", !navigator.share);
  setScreen(4);
}

function downloadFile(file) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function shareOutput() {
  if (!state.outputFile) return;
  try {
    if (navigator.canShare && !navigator.canShare({ files: [state.outputFile] })) {
      downloadFile(state.outputFile);
      byId("share-help").textContent = "このブラウザではファイル共有が利用できないため、ファイルへ保存しました。ズットレから選択してください。";
      return;
    }
    await navigator.share({
      files: [state.outputFile],
      title: "ズットレへ記録を取り込む",
    });
  } catch (error) {
    if (error?.name !== "AbortError") {
      downloadFile(state.outputFile);
      byId("share-help").textContent = "共有できなかったため、ファイルへ保存しました。ズットレから選択してください。";
    }
  }
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function downloadErrors() {
  const rows = [
    [...state.headers, "エラー内容"],
    ...state.errors.map(issue => [...issue.row, issue.message]),
  ];
  const blob = new File(
    ["\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n")],
    "zootre-import-errors.csv",
    { type: "text/csv;charset=utf-8" }
  );
  downloadFile(blob);
}

function downloadTemplate() {
  const rows = [
    ["日付", "種目名", "重量", "回数", "重量単位", "左右", "部位", "メモ", "運動タイプ", "時間（分）", "距離（km）"],
    ["2024-01-10", "ベンチプレス", "60", "10", "kg", "", "胸", "", "筋トレ", "", ""],
    ["2024-01-10", "ランニング", "", "", "", "", "", "", "有酸素", "30", "5"],
  ];
  const file = new File(
    ["\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n")],
    "zootre-import-template.csv",
    { type: "text/csv;charset=utf-8" }
  );
  downloadFile(file);
}

byId("csv-file").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const decoded = await decodeFile(file);
    loadText(decoded.text, file.name, decoded.encoding);
  } catch (error) {
    byId("load-error").textContent = error.message || "CSVを読み込めませんでした。";
  }
});

const dropZone = byId("drop-zone");
["dragenter", "dragover"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault();
  dropZone.classList.add("is-over");
}));
["dragleave", "drop"].forEach(name => dropZone.addEventListener(name, event => {
  event.preventDefault();
  dropZone.classList.remove("is-over");
}));
dropZone.addEventListener("drop", async event => {
  const file = event.dataTransfer?.files?.[0];
  if (!file) return;
  try {
    const decoded = await decodeFile(file);
    loadText(decoded.text, file.name, decoded.encoding);
  } catch (error) {
    byId("load-error").textContent = error.message || "CSVを読み込めませんでした。";
  }
});

byId("parse-paste").addEventListener("click", () => {
  try {
    const text = byId("paste-input").value;
    if (!text.trim()) throw new Error("表を貼り付けてください。");
    loadText(text, "貼り付けた表", "貼り付け");
  } catch (error) {
    byId("load-error").textContent = error.message;
  }
});

byId("mapping-list").addEventListener("change", event => {
  const index = Number(event.target.dataset.mapIndex);
  if (!Number.isInteger(index)) return;
  const selected = event.target.value;
  if (selected) {
    state.mapping = state.mapping.map((field, fieldIndex) =>
      field === selected && fieldIndex !== index ? "" : field
    );
  }
  state.mapping[index] = selected;
  renderMapping();
});

byId("exercise-map").addEventListener("change", event => {
  const nameIndex = Number(event.target.dataset.exerciseIndex);
  const categoryIndex = Number(event.target.dataset.categoryIndex);
  const index = Number.isInteger(nameIndex) ? nameIndex : categoryIndex;
  if (!Number.isInteger(index)) return;
  const source = state.exerciseKeys[index];
  const mapping = state.exerciseMappings.get(source);
  if (Number.isInteger(nameIndex)) {
    mapping.target = event.target.value.trim();
    const catalog = CATALOG_BY_NAME.get(mapping.target);
    if (catalog) mapping.category = catalog.category;
  } else {
    mapping.category = event.target.value;
  }
  state.exerciseMappings.set(source, mapping);
  refreshReview();
});

byId("date-order").addEventListener("change", () => {
  state.exerciseMappings = new Map();
});
byId("default-unit").addEventListener("change", () => {
  state.exerciseMappings = new Map();
});
byId("review-button").addEventListener("click", openReview);
byId("create-file").addEventListener("click", createOutputFile);
byId("share-file").addEventListener("click", shareOutput);
byId("save-file").addEventListener("click", () => state.outputFile && downloadFile(state.outputFile));
byId("download-errors").addEventListener("click", downloadErrors);
byId("download-template").addEventListener("click", downloadTemplate);

document.querySelectorAll('[data-action="restart"]').forEach(button => button.addEventListener("click", restart));
document.querySelectorAll('[data-action="back"]').forEach(button => button.addEventListener("click", () => {
  setScreen(Math.max(1, state.screen - 1));
}));
