import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendMessage, sendPhotos, telegramConfigured } from "./telegram";
import { readPhotos } from "./uploads";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("telegram", () => {
  it("does nothing when the bot is not configured", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    expect(telegramConfigured()).toBe(false);
    await sendMessage("hi");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends an HTML message to the configured chat", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "T");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    await sendMessage("<b>x</b>");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.telegram.org/botT/sendMessage");
    expect(JSON.parse(init.body)).toMatchObject({
      chat_id: "42",
      text: "<b>x</b>",
      parse_mode: "HTML",
    });
  });

  it("sends photos as one album with attach:// references", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "T");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    const file = new File(["x"], "a.jpg", { type: "image/jpeg" });
    await sendPhotos([file, file], "cap");
    const form = fetchMock.mock.calls[0][1].body as FormData;
    expect(JSON.parse(String(form.get("media")))).toEqual([
      { type: "photo", media: "attach://p0", caption: "cap" },
      { type: "photo", media: "attach://p1" },
    ]);
    expect(form.get("p1")).toBeInstanceOf(File);
  });

  it("sends a single photo with sendPhoto (media groups need 2-10 items)", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "T");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    await sendPhotos([new File(["x"], "a.jpg", { type: "image/jpeg" })], "cap");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.telegram.org/botT/sendPhoto");
    const form = init.body as FormData;
    expect(form.get("caption")).toBe("cap");
    expect(form.get("photo")).toBeInstanceOf(File);
  });

  it("throws with status details when Telegram rejects the call", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "T");
    vi.stubEnv("TELEGRAM_CHAT_ID", "42");
    fetchMock.mockResolvedValue(new Response("bad chat", { status: 400 }));
    await expect(sendMessage("x")).rejects.toThrow(/400 bad chat/);
  });
});

describe("readPhotos", () => {
  const form = (...files: File[]) => {
    const f = new FormData();
    files.forEach((file) => f.append("photos", file));
    return f;
  };

  const jpeg = () =>
    new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2])], "a.jpg", {
      type: "image/jpeg",
    });

  it("accepts real images", async () => {
    await expect(readPhotos(form(jpeg()))).resolves.toHaveLength(1);
  });

  it("rejects non-images, spoofed types, too many files and oversized files", async () => {
    await expect(
      readPhotos(form(new File(["x"], "a.pdf", { type: "application/pdf" }))),
    ).rejects.toThrow();
    await expect(
      readPhotos(form(new File(["<html>"], "a.jpg", { type: "image/jpeg" }))),
    ).rejects.toThrow(/не похож/);
    await expect(
      readPhotos(form(jpeg(), jpeg()), "photos", 1),
    ).rejects.toThrow();
    const big = new File([new Uint8Array(5 * 1024 * 1024)], "b.jpg", {
      type: "image/jpeg",
    });
    await expect(readPhotos(form(big))).rejects.toThrow();
  });
});
