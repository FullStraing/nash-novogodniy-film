type Fbq = (
  action: "track",
  event: string,
  params?: Record<string, unknown>,
) => void;

/** Fires a Meta Pixel standard event if the pixel is loaded; no-op otherwise. */
export function track(
  event: "Lead" | "InitiateCheckout" | "AddPaymentInfo",
  params?: Record<string, unknown>,
) {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", event, params);
}
