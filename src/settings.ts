import type { ThemeSettingsSchema } from "@openrin/contracts/lite";

export const themeZiyouSettingsSchema = [
  {
    key: "accentColor",
    label: "Accent Color",
    description: "Link, active state, and cursor accent color",
    i18n: {
      "zh-CN": {
        label: "强调色",
        description:
          "用于链接悬浮、当前导航项、标题前缀、打字机光标与页脚点缀；下方开启「恢复默认强调色」时忽略此项",
      },
    },
    type: "color",
    defaultValue: "#17685b",
  },
  {
    key: "resetAccent",
    label: "Restore Default Accent",
    description:
      "Enable and save to ignore the custom accent color above and restore the theme default teal (#17685b); disable to use the custom color again",
    i18n: {
      "zh-CN": {
        label: "恢复默认强调色",
        description:
          "开启并保存后忽略上方自定义颜色，恢复主题默认的青绿色 #17685b；关闭后重新使用上方的自定义颜色",
      },
    },
    type: "boolean",
    defaultValue: false,
  },
  {
    key: "loadWebFonts",
    label: "Load Web Fonts",
    description: "Load Noto Serif SC and Maple Mono from CDN; disable to use system fonts only",
    i18n: {
      "zh-CN": {
        label: "加载网络字体",
        description: "加载思源宋体与等宽字体；若访问 CDN 不稳可关闭，改用本机宋体",
      },
    },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showAuthorHero",
    label: "Show Author Hero",
    description: "Display avatar, site name and typed bio on the homepage",
    i18n: {
      "zh-CN": { label: "显示首页作者名片", description: "在首页顶部显示头像、站点名与打字机简介" },
    },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "authorBioZh",
    label: "Author Bio (Chinese)",
    description: "Typed on the homepage; leave empty to use the site description",
    i18n: {
      "zh-CN": { label: "作者签名（中文）", description: "首页打字机中文文案；留空时使用站点简介" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "authorBioEn",
    label: "Author Bio (English)",
    description: "Optional alternating English bio for the typing effect",
    i18n: {
      "zh-CN": { label: "作者签名（英文）", description: "可选，与中文签名交替打字展示" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "homeMode",
    label: "Homepage List Mode",
    i18n: { "zh-CN": { label: "首页文章列表模式" } },
    type: "select",
    defaultValue: "recent",
    options: [
      {
        label: "Recent posts + archive link",
        value: "recent",
        i18n: { "zh-CN": "最近 N 篇 + 查看所有文章" },
      },
      {
        label: "Paginated full list",
        value: "paginated",
        i18n: { "zh-CN": "完整列表 + 分页" },
      },
    ],
  },
  {
    key: "homePostLimit",
    label: "Recent Posts Count",
    description: "Number of posts shown on the homepage in recent mode",
    i18n: { "zh-CN": { label: "首页最近文章篇数", description: "「最近 N 篇」模式下展示的文章数量" } },
    type: "number",
    defaultValue: 5,
    min: 1,
    max: 30,
    step: 1,
  },
  {
    key: "showTagsInList",
    label: "Show Tags in Post List",
    i18n: { "zh-CN": { label: "文章列表显示标签" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showSummaryInList",
    label: "Show Summary in Post List",
    i18n: { "zh-CN": { label: "文章列表显示摘要", description: "默认关闭，还原小十博客的纯标题+日期列表" } },
    type: "boolean",
    defaultValue: false,
  },
  {
    key: "showCoverInList",
    label: "Show Cover in Post List",
    i18n: { "zh-CN": { label: "文章列表显示封面图" } },
    type: "boolean",
    defaultValue: false,
  },
  {
    key: "showToc",
    label: "Show Table of Contents",
    i18n: { "zh-CN": { label: "文章页显示目录" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showSearchOverlay",
    label: "Show Search Overlay",
    description: "Click the search icon in the header to open a compact search panel",
    i18n: {
      "zh-CN": { label: "启用站内搜索浮层", description: "点击导航栏搜索图标时展开快捷搜索面板" },
    },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showFloatingButtons",
    label: "Show Floating Buttons",
    description: "Show the floating theme switch and back-to-top buttons",
    i18n: { "zh-CN": { label: "显示悬浮按钮", description: "显示右下角明暗切换与回到顶部按钮" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showLoadingProgress",
    label: "Show Loading Progress",
    i18n: { "zh-CN": { label: "显示顶部加载进度条" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showAdminEntry",
    label: "Show Admin Entry",
    i18n: { "zh-CN": { label: "显示管理后台入口" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showRunningTime",
    label: "Show Running Time",
    description: "Display the number of days since the launch year in the footer",
    i18n: { "zh-CN": { label: "显示本站运行天数" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "footerSince",
    label: "Site Launch Year",
    description: "Used for running-time counting and copyright range",
    i18n: { "zh-CN": { label: "建站年份", description: "用于页脚运行天数与版权年份区间" } },
    type: "text",
    defaultValue: "2026",
  },
  {
    key: "socialLinks",
    label: "Social Links",
    description: "One per line in Name|URL format, e.g. GitHub|https://github.com/yourname",
    i18n: {
      "zh-CN": {
        label: "页脚社交链接",
        description: "每行一条，格式为「名称|链接」，如 GitHub|https://github.com/yourname",
      },
    },
    type: "textarea",
    defaultValue: "",
  },
] as const satisfies ThemeSettingsSchema;
