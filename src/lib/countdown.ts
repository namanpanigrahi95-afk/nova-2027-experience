export const EVENT_START = Date.parse("2027-01-23T17:00:00+05:30");

export function timeLeft(now: number, target: number = EVENT_START) {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60, done: ms === 0 };
}
