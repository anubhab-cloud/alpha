export type BotMood = "idle" | "happy" | "think" | "wow";

export interface BotTheme {
  name: string;
  body: string;
}

export const BOT_THEMES: BotTheme[] = [
  { name: "Neutral", body: "#FFFFFF" },
  { name: "Energy", body: "#FF5C00" },
  { name: "Sky", body: "#5B9BFF" },
  { name: "Mint", body: "#3DCB9A" },
  { name: "Sunny", body: "#F7C948" },
  { name: "Cool", body: "#B8C9FF" },
];

export const X_MIN = -3.4;
export const X_MAX = 3.4;
export const Y_MIN = 0;
export const Y_MAX = 2.6;
