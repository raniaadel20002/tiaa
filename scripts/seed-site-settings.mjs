import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const API_BASE_URL = "https://zabargeee.runasp.net/";
const PAGE_SIZE = 100;
const MAX_PAGES = 100;
const CATALOG_PATH = fileURLToPath(
  new URL("../site-settings.keys.json", import.meta.url),
);

function getErrorMessage(body, fallback) {
  if (typeof body === "string" && body.trim()) {
    return body.trim();
  }

  if (body && typeof body === "object") {
    const detail = body.detail ?? body.title ?? body.message;

    if (typeof detail === "string" && detail.trim()) {
      return detail.trim();
    }
  }

  return fallback;
}

function getTokenPayload(token) {
  const parts = token.split(".");

  if (parts.length !== 3) {
    throw new Error("The access token must be a JWT. No request was sent.");
  }

  try {
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8"),
    );

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error();
    }

    return payload;
  } catch {
    throw new Error("The access token has an invalid JWT payload.");
  }
}

function validateAccessToken(token) {
  const payload = getTokenPayload(token);

  if (
    typeof payload.token_type === "string" &&
    payload.token_type.toLowerCase() === "refresh"
  ) {
    throw new Error(
      'The supplied JWT declares token_type "refresh". Use a newly issued access token; no request was sent.',
    );
  }

  if (typeof payload.exp === "number" && payload.exp <= Date.now() / 1000) {
    throw new Error("The access token is expired. No request was sent.");
  }
}

async function requestJson(path, { token, method = "GET", body } = {}) {
  const response = await fetch(
    new URL(path.replace(/^\//, ""), API_BASE_URL),
    {
      method,
      headers: {
        Accept: "application/json, text/plain, */*",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    },
  );
  const text = await response.text();
  let responseBody = text;

  if (text) {
    try {
      responseBody = JSON.parse(text);
    } catch {
      if (response.ok) {
        throw new Error("The settings API returned invalid JSON.");
      }
    }
  }

  if (!response.ok) {
    throw new Error(
      `${method} ${path} failed with HTTP ${response.status}: ${getErrorMessage(
        responseBody,
        "The settings API request failed.",
      )}`,
    );
  }

  if (
    !responseBody ||
    typeof responseBody !== "object" ||
    responseBody.success !== true
  ) {
    throw new Error(`${method} ${path} returned an unsuccessful response.`);
  }

  return responseBody;
}

async function getExistingKeys(token) {
  const existingKeys = new Set();

  for (let pageNumber = 1; pageNumber <= MAX_PAGES; pageNumber += 1) {
    const params = new URLSearchParams({
      PageNumber: String(pageNumber),
      PageSize: String(PAGE_SIZE),
    });
    const response = await requestJson(
      `/api/Settings/GetAll?${params.toString()}`,
      { token },
    );

    if (!Array.isArray(response.data)) {
      throw new Error("The settings list response did not contain an array.");
    }

    for (const setting of response.data) {
      if (!setting || typeof setting.key !== "string") {
        throw new Error("The settings list contains an invalid entry.");
      }

      if (existingKeys.has(setting.key)) {
        throw new Error(
          `The settings list contains duplicate key "${setting.key}".`,
        );
      }

      existingKeys.add(setting.key);
    }

    if (response.data.length < PAGE_SIZE) {
      return existingKeys;
    }
  }

  throw new Error("Unable to read all settings: page limit exceeded.");
}

async function readCatalog() {
  const catalog = JSON.parse(await readFile(CATALOG_PATH, "utf8"));

  if (!Array.isArray(catalog) || catalog.length === 0) {
    throw new Error("The settings catalog is empty or invalid.");
  }

  const keys = new Set();

  for (const setting of catalog) {
    if (
      !setting ||
      typeof setting.key !== "string" ||
      !setting.key.trim() ||
      typeof setting.value !== "string"
    ) {
      throw new Error("The settings catalog contains an invalid entry.");
    }

    if (keys.has(setting.key)) {
      throw new Error(`The settings catalog repeats key "${setting.key}".`);
    }

    keys.add(setting.key);
  }

  return catalog;
}

async function main() {
  const args = process.argv.slice(2);
  const applyChanges = args.includes("--apply");

  if (args.some((arg) => arg !== "--apply") || args.length > 1) {
    throw new Error("Usage: node scripts/seed-site-settings.mjs [--apply]");
  }

  const catalog = await readCatalog();

  if (!applyChanges) {
    console.log(
      `Dry run: ${catalog.length} catalog entries found. No API request was made.`,
    );
    console.log(
      "Review the values in site-settings.keys.json, then use --apply to create only missing keys.",
    );
    return;
  }

  const token = process.env.SITE_SETTINGS_ACCESS_TOKEN?.trim();

  if (!token) {
    throw new Error(
      "Set SITE_SETTINGS_ACCESS_TOKEN to a valid access token before using --apply.",
    );
  }

  validateAccessToken(token);
  const existingKeys = await getExistingKeys(token);
  const missingSettings = catalog.filter(
    (setting) => !existingKeys.has(setting.key),
  );

  if (missingSettings.length === 0) {
    console.log("All catalog keys already exist. Nothing was created.");
    return;
  }

  console.log(
    `Creating ${missingSettings.length} missing settings. Existing values will not be changed.`,
  );
  console.log(
    "Values will be copied exactly from site-settings.keys.json; verify contact and social values before applying.",
  );

  let createdCount = 0;

  for (const setting of missingSettings) {
    const response = await requestJson("/api/Settings/Create", {
      token,
      method: "POST",
      body: setting,
    });

    if (response.data?.key !== setting.key) {
      throw new Error(
        `The create response did not confirm key "${setting.key}". ${createdCount} setting(s) were created before this error.`,
      );
    }

    createdCount += 1;
    console.log(`Created ${setting.key}`);
  }

  console.log(`Finished. Created ${createdCount} setting(s).`);
}

main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "Settings seeding failed.",
  );
  process.exitCode = 1;
});
