"use client";

export function getTg() {
  if (typeof window === "undefined") return null as any;
  // @ts-ignore
  return window.Telegram?.WebApp ?? null;
}

export function tgReady() {
  const tg = getTg();
  tg?.ready?.();
  tg?.expand?.();
}

export function getTgUser() {
  const tg = getTg();
  const user = tg?.initDataUnsafe?.user;

  if (!user) return { id: "guest", username: null as string | null, name: "Guest" };

  return {
    id: String(user.id),
    username: user.username ? `@${user.username}` : null,
    name: [user.first_name, user.last_name].filter(Boolean).join(" ")
  };
}

export function openTelegramChat(usernameOrId: string) {
  const tg = getTg();
  const url = usernameOrId.startsWith("@")
    ? `https://t.me/${usernameOrId.slice(1)}`
    : `tg://user?id=${usernameOrId}`;

  if (tg?.openTelegramLink) tg.openTelegramLink(url);
  else window.open(url, "_blank");
}
