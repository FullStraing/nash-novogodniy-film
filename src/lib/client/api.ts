interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/** POSTs a FormData and unwraps the { success, data, error } envelope. */
export async function postForm<T>(url: string, form: FormData): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { method: "POST", body: form });
  } catch {
    throw new Error(
      "Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.",
    );
  }
  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !json?.success || json.data === undefined) {
    throw new Error(json?.error ?? "Что-то пошло не так. Попробуйте ещё раз.");
  }
  return json.data;
}
