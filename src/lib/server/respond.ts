import "server-only";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const ok = <T>(data: T) =>
  Response.json({ success: true, data } satisfies ApiResponse<T>);

export const fail = (error: string, status = 400) =>
  Response.json({ success: false, error } satisfies ApiResponse<never>, {
    status,
  });
