import { describe, expect, it } from "vitest";
import {
  confirmationText,
  orderMessage,
  paidMessage,
  waLink,
} from "./messages";
import type { Order } from "./order";

const order: Order = {
  recipient: "kids",
  names: "Алинур <3",
  story: "kindest-year",
  note: "",
  language: "ky",
  tariff: "standard",
  whatsapp: "+996700123456",
  code: "TS-4821",
  basePrice: 1990,
  amount: 1987,
};

describe("waLink", () => {
  it("builds a wa.me link with encoded text", () => {
    expect(waLink("+996700123456", "Салам!")).toBe(
      "https://wa.me/996700123456?text=%D0%A1%D0%B0%D0%BB%D0%B0%D0%BC!",
    );
  });
});

describe("orderMessage", () => {
  it("contains code, amount, readable labels and escapes HTML", () => {
    const msg = orderMessage(order);
    expect(msg).toContain("TS-4821");
    expect(msg).toContain("1 987 сом");
    expect(msg).toContain("Ребёнку");
    expect(msg).toContain("Кыргызча");
    expect(msg).toContain("Алинур &lt;3");
    expect(msg).not.toContain("<3");
  });

  it("marks empty names so the admin asks in chat", () => {
    expect(orderMessage({ ...order, names: "" })).toContain(
      "уточнить в WhatsApp",
    );
  });
});

describe("paidMessage", () => {
  it("tells the admin which exact sum to look for and links the customer", () => {
    const msg = paidMessage({
      code: "TS-4821",
      amount: 1987,
      whatsapp: "+996700123456",
    });
    expect(msg).toContain("1 987 сом");
    expect(msg).toContain("https://wa.me/996700123456");
  });
});

describe("confirmationText", () => {
  it("mentions the order code", () => {
    expect(confirmationText("TS-4821")).toContain("TS-4821");
  });
});
