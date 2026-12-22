import type { ThemeMetadata } from "@openrin/contracts/lite";
import { themeZiyouSettingsSchema } from "./settings.ts";

export const themeZiyouMeta: ThemeMetadata = {
  id: "ziyou",
  name: "Ziyou",
  version: "1.0.0",
  description:
    "Minimalist serif personal-site theme inspired by xiaoten.com: narrow reading column, author hero, date-aligned post list, poetic page headers, and rich footer.",
  i18n: {
    "zh-CN": {
      name: "自留地",
      description:
        "参考小十博客的极简宋体主题：窄栏阅读、作者名片、日期对齐文章列表、诗意页头与完整页脚，为「叽叽歪歪」定制。",
    },
    "zh-TW": {
      name: "自留地",
      description:
        "參考小十博客的極簡宋體主題：窄欄閱讀、作者名片、日期對齊文章列表、詩意頁頭與完整頁腳，為「嘰嘰歪歪」定製。",
    },
  },
  author: "jjww.cc",
  builtInThemeToggle: true,
  settingsSchema: themeZiyouSettingsSchema,
};

export default themeZiyouMeta;
