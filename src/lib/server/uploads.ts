import "server-only";

export const MAX_PHOTOS = 6;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const SIGNATURES: Record<string, (b: Uint8Array) => boolean> = {
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": (b) =>
    b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  "image/webp": (b) =>
    String.fromCharCode(...b.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...b.slice(8, 12)) === "WEBP",
};

/** Pulls image files out of a FormData, checking count, size, declared type and magic bytes. */
export async function readPhotos(
  form: FormData,
  key = "photos",
  max = MAX_PHOTOS,
): Promise<File[]> {
  const files = form.getAll(key).filter((v): v is File => v instanceof File);
  if (files.length > max)
    throw new Error(`Слишком много фото (максимум ${max})`);
  for (const f of files) {
    const check = SIGNATURES[f.type];
    if (!check) throw new Error("Подходят только фото JPG, PNG или WEBP");
    if (f.size > MAX_PHOTO_BYTES)
      throw new Error("Фото слишком большое (максимум 4 МБ)");
    const head = new Uint8Array(await f.slice(0, 12).arrayBuffer());
    if (!check(head))
      throw new Error("Файл не похож на фото — выберите другое");
  }
  return files;
}
