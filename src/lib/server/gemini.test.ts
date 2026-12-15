import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { postForm } from "../client/api";
import { geminiConfigured, generatePoster, posterPrompt } from "./gemini";

const fetchMock = vi.fn();
const photo = new File(["img"], "a.jpg", { type: "image/jpeg" });

beforeEach(() => vi.stubGlobal("fetch", fetchMock));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("posterPrompt", () => {
  it("includes the story, Bishkek setting and forbids text", () => {
    const p = posterPrompt("magic-trip", 3);
    expect(p).toContain("Bishkek");
    expect(p).toContain("на санях");
    expect(p).toMatch(/no text/i);
    expect(p).toContain("people");
  });

  it("falls back to the first story for unknown ids", () => {
    expect(posterPrompt("unknown", 1)).toContain("person");
  });
});

describe("generatePoster", () => {
  it("throws when no API key is set", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    expect(geminiConfigured()).toBe(false);
    await expect(generatePoster([photo], "magic-trip")).rejects.toThrow(
      /not configured/,
    );
  });

  it("returns a data URL from the first inline image part", async () => {
    vi.stubEnv("GEMINI_API_KEY", "k");
    fetchMock.mockResolvedValue(
      Response.json({
        candidates: [
          {
            content: {
              parts: [
                { text: "hi" },
                { inlineData: { mimeType: "image/png", data: "QUJD" } },
              ],
            },
          },
        ],
      }),
    );
    await expect(generatePoster([photo], "magic-trip")).resolves.toBe(
      "data:image/png;base64,QUJD",
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain("gemini-2.5-flash-image:generateContent");
    expect(init.headers["x-goog-api-key"]).toBe("k");
    const body = JSON.parse(init.body);
    expect(body.contents[0].parts[1].inline_data.mime_type).toBe("image/jpeg");
  });

  it("throws on HTTP errors and on responses without an image", async () => {
    vi.stubEnv("GEMINI_API_KEY", "k");
    fetchMock.mockResolvedValueOnce(new Response("quota", { status: 429 }));
    await expect(generatePoster([photo], "magic-trip")).rejects.toThrow(
      /429: quota/,
    );
    fetchMock.mockResolvedValueOnce(Response.json({ candidates: [] }));
    await expect(generatePoster([photo], "magic-trip")).rejects.toThrow(
      /no image/,
    );
  });
});

describe("postForm", () => {
  it("unwraps successful responses", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ success: true, data: { code: "TS-1" } }),
    );
    await expect(postForm("/x", new FormData())).resolves.toEqual({
      code: "TS-1",
    });
  });

  it("surfaces the server error message", async () => {
    fetchMock.mockResolvedValue(
      Response.json(
        { success: false, error: "Добавьте фото" },
        { status: 400 },
      ),
    );
    await expect(postForm("/x", new FormData())).rejects.toThrow(
      "Добавьте фото",
    );
  });

  it("reports network failures in plain language", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(postForm("/x", new FormData())).rejects.toThrow(/Нет связи/);
  });
});
