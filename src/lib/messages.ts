import { LANGUAGES, RECIPIENTS, STORIES, TARIFFS } from "./catalog";
import { formatSom, type Order } from "./order";

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const label = <T extends readonly { id: string; title: string }[]>(
  items: T,
  id: string,
) => items.find((i) => i.id === id)?.title ?? id;

export function waLink(phone: string, text: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export function confirmationText(code: string): string {
  return `Здравствуйте! Оплата по заказу ${code} получена ✅ Скоро пришлём сценарий вашего новогоднего фильма на утверждение.`;
}

export function orderMessage(order: Order): string {
  const names = order.names
    ? esc(order.names)
    : "<i>не указаны — уточнить в WhatsApp</i>";
  return [
    `🎬 <b>Новый заказ ${order.code}</b>`,
    `К оплате: <b>${formatSom(order.amount)}</b> (тариф ${label(TARIFFS, order.tariff)}, ${formatSom(order.basePrice)})`,
    `Для кого: ${label(RECIPIENTS, order.recipient)}`,
    `Имена: ${names}`,
    `Сюжет: ${label(STORIES, order.story)}`,
    order.note ? `Пожелания: ${esc(order.note)}` : "",
    `Язык: ${label(LANGUAGES, order.language)}`,
    `WhatsApp: ${order.whatsapp}`,
    `Статус: ⏳ ждём оплату`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function paidMessage(p: {
  code: string;
  amount: number;
  whatsapp: string;
}): string {
  return [
    `💰 <b>Клиент нажал «Я оплатил» — ${p.code}</b>`,
    `Проверь в банке поступление ровно <b>${formatSom(p.amount)}</b> — сверь сумму, комментарий <code>${p.code}</code> и время.`,
    `Деньги пришли → <a href="${waLink(p.whatsapp, confirmationText(p.code))}">написать клиенту ✅</a>`,
    `Не пришли → <a href="${waLink(p.whatsapp, `Здравствуйте! Пока не видим оплату по заказу ${p.code} на ${formatSom(p.amount)}. Пришлите, пожалуйста, чек 🙏`)}">уточнить</a>`,
  ].join("\n");
}
