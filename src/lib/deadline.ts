/** Last regular order: 29 Dec 2026, 23:59 Bishkek time (UTC+6). */
export const ORDER_DEADLINE = Date.UTC(2026, 11, 29, 17, 59, 0);

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  over: boolean;
}

export function timeLeft(deadline: number, now: number): TimeLeft {
  const ms = Math.max(0, deadline - now);
  const totalMinutes = Math.floor(ms / 60000);
  return {
    days: Math.floor(totalMinutes / 1440),
    hours: Math.floor((totalMinutes % 1440) / 60),
    minutes: totalMinutes % 60,
    over: ms === 0,
  };
}
