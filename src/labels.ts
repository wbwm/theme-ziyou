import type { SupportedLocale } from "@openrin/contracts/lite";

export interface ZiyouLabels {
  skipToContent: string;
  menuOpen: string;
  menuClose: string;
  navMore: string;
  searchPlaceholder: string;
  searchSubmit: string;
  searchHint: string;
  searchClose: string;
  searchShortcut: string;
  themeAuto: string;
  themeLight: string;
  themeDark: string;
  backToTop: string;
  adminDashboard: string;
  recentPosts: string;
  viewAllPosts: string;
  emptyPosts: string;
  momentsTitle: string;
  momentsSubtitle: string;
  archiveTitle: string;
  archiveSubtitle: string;
  tagsTitle: string;
  tagsSubtitle: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  friendsTitle: string;
  friendsSubtitle: string;
  friendsSectionHeading: string;
  galleryTitle: string;
  gallerySubtitle: string;
  activityTitle: string;
  activitySubtitle: string;
  footprintsTitle: string;
  footprintsSubtitle: string;
  guestbookTitle: string;
  guestbookSubtitle: string;
  searchTitle: string;
  searchSubtitle: string;
  siteInfo: string;
  exchangeLinks: string;
  siteNameLabel: string;
  siteDescLabel: string;
  siteUrlLabel: string;
  siteRssLabel: string;
  avatarLabel: string;
  friendsCount: (count: number) => string;
  tagsCount: (count: number) => string;
  categoriesCount: (count: number) => string;
  postCount: (count: number) => string;
  momentCount: (count: number) => string;
  browseArchive: string;
  allCategories: string;
  awayHeading: string;
  tocLabel: string;
  tocShortLabel: string;
  tocExpand: string;
  tocCollapse: string;
  tocClose: string;
  friendsFeedTitle: string;
  friendsFeedLoading: string;
  friendsFeedError: string;
  friendsFeedRetry: string;
  friendsFeedLoadMore: string;
  friendsFeedUpdated: (time: string) => string;
  protectedBadge: string;
  protectedTitle: string;
  protectedDesc: string;
  passwordHintLabel: string;
  passwordPlaceholder: string;
  showPassword: string;
  hidePassword: string;
  unlockButton: string;
  poweredBy: string;
  runningTime: (days: number) => string;
  prevPage: string;
  nextPage: string;
  notFoundTitle: string;
  backHome: string;
  galleryOnlyImages: string;
}

const LABELS: Record<SupportedLocale, ZiyouLabels> = {
  "zh-CN": {
    skipToContent: "跳至正文",
    menuOpen: "打开导航菜单",
    menuClose: "关闭导航菜单",
    navMore: "更多",
    searchPlaceholder: "搜索站内文章",
    searchSubmit: "搜索",
    searchHint: "输入关键词，回车检索",
    searchClose: "关闭搜索",
    searchShortcut: "按 / 快速搜索",
    themeAuto: "跟随系统",
    themeLight: "浅色模式",
    themeDark: "深色模式",
    backToTop: "回到顶部",
    adminDashboard: "管理后台",
    recentPosts: "最新文章",
    viewAllPosts: "查看所有文章",
    emptyPosts: "这里还没有文章，先坐一坐吧。",
    momentsTitle: "说说",
    momentsSubtitle: "片刻之念，依时而列。",
    archiveTitle: "归档",
    archiveSubtitle: "岁序成卷，逐篇可寻。",
    tagsTitle: "标签",
    tagsSubtitle: "以词为纬，串起碎片。",
    categoriesTitle: "分类",
    categoriesSubtitle: "分门别类，各归其位。",
    friendsTitle: "友圈",
    friendsSubtitle: "浮世相逢，互照微光。",
    friendsSectionHeading: "朋友们",
    galleryTitle: "画廊",
    gallerySubtitle: "光影入卷，须臾可藏。",
    activityTitle: "动态",
    activitySubtitle: "诸般所动，汇作一流。",
    footprintsTitle: "足迹",
    footprintsSubtitle: "山河有迹，步履成章。",
    guestbookTitle: "留言",
    guestbookSubtitle: "贤友既至，幸何如之。",
    searchTitle: "搜索",
    searchSubtitle: "寻一字一句，拾旧日片言。",
    siteInfo: "本站信息",
    exchangeLinks: "交换链接",
    siteNameLabel: "名称",
    siteDescLabel: "描述",
    siteUrlLabel: "URL",
    siteRssLabel: "RSS",
    avatarLabel: "头像",
    friendsCount: (count) => `${count} 位朋友`,
    tagsCount: (count) => `共 ${count} 个标签`,
    categoriesCount: (count) => `共 ${count} 个分类`,
    postCount: (count) => `${count} 篇`,
    momentCount: (count) => `共 ${count} 条`,
    browseArchive: "浏览归档 →",
    allCategories: "全部分类",
    awayHeading: "暂时离开",
    tocLabel: "文章目录",
    tocShortLabel: "目录",
    tocExpand: "[展开]",
    tocCollapse: "[折叠]",
    tocClose: "关闭目录",
    friendsFeedTitle: "朋友动态",
    friendsFeedLoading: "正在加载朋友动态...",
    friendsFeedError: "加载朋友动态失败，请稍后重试",
    friendsFeedRetry: "重新加载",
    friendsFeedLoadMore: "加载更多",
    friendsFeedUpdated: (time) => `最后更新: ${time}`,
    protectedBadge: "加密",
    protectedTitle: "此文章已加密",
    protectedDesc: "输入访问密码即可查看完整内容",
    passwordHintLabel: "密码提示",
    passwordPlaceholder: "输入访问密码",
    showPassword: "显示密码",
    hidePassword: "隐藏密码",
    unlockButton: "解锁阅读",
    poweredBy: "由 Rin 构建",
    runningTime: (days) => `本站已安静运行 ${days} 天`,
    prevPage: "上一页",
    nextPage: "下一页",
    notFoundTitle: "这里什么也没有",
    backHome: "回到首页",
    galleryOnlyImages: "只看有图",
  },
  "zh-TW": {
    skipToContent: "跳至正文",
    menuOpen: "開啟導航選單",
    menuClose: "關閉導航選單",
    navMore: "更多",
    searchPlaceholder: "搜尋站內文章",
    searchSubmit: "搜尋",
    searchHint: "輸入關鍵詞，回車檢索",
    searchClose: "關閉搜尋",
    searchShortcut: "按 / 快速搜尋",
    themeAuto: "跟隨系統",
    themeLight: "淺色模式",
    themeDark: "深色模式",
    backToTop: "回到頂部",
    adminDashboard: "管理後台",
    recentPosts: "最新文章",
    viewAllPosts: "查看所有文章",
    emptyPosts: "這裡還沒有文章，先坐一坐吧。",
    momentsTitle: "說說",
    momentsSubtitle: "片刻之念，依時而列。",
    archiveTitle: "歸檔",
    archiveSubtitle: "歲序成卷，逐篇可尋。",
    tagsTitle: "標籤",
    tagsSubtitle: "以詞為緯，串起碎片。",
    categoriesTitle: "分類",
    categoriesSubtitle: "分門別類，各歸其位。",
    friendsTitle: "友圈",
    friendsSubtitle: "浮世相逢，互照微光。",
    friendsSectionHeading: "朋友們",
    galleryTitle: "畫廊",
    gallerySubtitle: "光影入卷，須臾可藏。",
    activityTitle: "動態",
    activitySubtitle: "諸般所動，彙作一流。",
    footprintsTitle: "足跡",
    footprintsSubtitle: "山河有跡，步履成章。",
    guestbookTitle: "留言",
    guestbookSubtitle: "賢友既至，幸何如之。",
    searchTitle: "搜尋",
    searchSubtitle: "尋一字一句，拾舊日片言。",
    siteInfo: "本站資訊",
    exchangeLinks: "交換連結",
    siteNameLabel: "名稱",
    siteDescLabel: "描述",
    siteUrlLabel: "URL",
    siteRssLabel: "RSS",
    avatarLabel: "頭像",
    friendsCount: (count) => `${count} 位朋友`,
    tagsCount: (count) => `共 ${count} 個標籤`,
    categoriesCount: (count) => `共 ${count} 個分類`,
    postCount: (count) => `${count} 篇`,
    momentCount: (count) => `共 ${count} 條`,
    browseArchive: "瀏覽歸檔 →",
    allCategories: "全部分類",
    awayHeading: "暫時離開",
    tocLabel: "文章目錄",
    tocShortLabel: "目錄",
    tocExpand: "[展開]",
    tocCollapse: "[摺疊]",
    tocClose: "關閉目錄",
    friendsFeedTitle: "朋友動態",
    friendsFeedLoading: "正在載入朋友動態...",
    friendsFeedError: "載入朋友動態失敗，請稍後重試",
    friendsFeedRetry: "重新載入",
    friendsFeedLoadMore: "載入更多",
    friendsFeedUpdated: (time) => `最後更新: ${time}`,
    protectedBadge: "加密",
    protectedTitle: "此文章已加密",
    protectedDesc: "輸入存取密碼即可查看完整內容",
    passwordHintLabel: "密碼提示",
    passwordPlaceholder: "輸入存取密碼",
    showPassword: "顯示密碼",
    hidePassword: "隱藏密碼",
    unlockButton: "解鎖閱讀",
    poweredBy: "由 Rin 構建",
    runningTime: (days) => `本站已安靜運行 ${days} 天`,
    prevPage: "上一頁",
    nextPage: "下一頁",
    notFoundTitle: "這裡什麼也沒有",
    backHome: "回到首頁",
    galleryOnlyImages: "只看有圖",
  },
  en: {
    skipToContent: "Skip to content",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    navMore: "More",
    searchPlaceholder: "Search posts",
    searchSubmit: "Search",
    searchHint: "Type a keyword and press Enter",
    searchClose: "Close search",
    searchShortcut: "Press / to search",
    themeAuto: "System theme",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    backToTop: "Back to top",
    adminDashboard: "Admin Dashboard",
    recentPosts: "Recent Posts",
    viewAllPosts: "View all posts",
    emptyPosts: "No posts here yet. Pull up a chair.",
    momentsTitle: "Notes",
    momentsSubtitle: "Small thoughts, set in time.",
    archiveTitle: "Archive",
    archiveSubtitle: "Years bound into volumes, every page findable.",
    tagsTitle: "Tags",
    tagsSubtitle: "Threads that tie fragments together.",
    categoriesTitle: "Categories",
    categoriesSubtitle: "Everything in its own place.",
    friendsTitle: "Friends",
    friendsSubtitle: "Passing encounters, quiet mutual light.",
    friendsSectionHeading: "Friends",
    galleryTitle: "Gallery",
    gallerySubtitle: "Moments caught in light and shadow.",
    activityTitle: "Activity",
    activitySubtitle: "All movement gathered into one stream.",
    footprintsTitle: "Footprints",
    footprintsSubtitle: "Mountains and rivers, step by step.",
    guestbookTitle: "Guestbook",
    guestbookSubtitle: "Glad you stopped by. Leave a note.",
    searchTitle: "Search",
    searchSubtitle: "Find a word, recover a sentence.",
    siteInfo: "Site Info",
    exchangeLinks: "Exchange Links",
    siteNameLabel: "Name",
    siteDescLabel: "Description",
    siteUrlLabel: "URL",
    siteRssLabel: "RSS",
    avatarLabel: "Avatar",
    friendsCount: (count) => `${count} friends`,
    tagsCount: (count) => `${count} tags`,
    categoriesCount: (count) => `${count} categories`,
    postCount: (count) => `${count} posts`,
    momentCount: (count) => `${count} notes`,
    browseArchive: "Browse archive →",
    allCategories: "All categories",
    awayHeading: "Temporarily away",
    tocLabel: "Table of contents",
    tocShortLabel: "Contents",
    tocExpand: "[Show]",
    tocCollapse: "[Hide]",
    tocClose: "Close contents",
    friendsFeedTitle: "Friend Feed",
    friendsFeedLoading: "Loading friend feed...",
    friendsFeedError: "Failed to load friend feed. Please try again later.",
    friendsFeedRetry: "Retry",
    friendsFeedLoadMore: "Load more",
    friendsFeedUpdated: (time) => `Last updated: ${time}`,
    protectedBadge: "Protected",
    protectedTitle: "Password Protected",
    protectedDesc: "Enter the password to view the full post",
    passwordHintLabel: "Hint",
    passwordPlaceholder: "Enter password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    unlockButton: "Unlock",
    poweredBy: "Built with Rin",
    runningTime: (days) => `Running quietly for ${days} days`,
    prevPage: "Previous",
    nextPage: "Next",
    notFoundTitle: "Nothing here",
    backHome: "Back home",
    galleryOnlyImages: "With images only",
  },
  ja: {
    skipToContent: "本文へスキップ",
    menuOpen: "メニューを開く",
    menuClose: "メニューを閉じる",
    navMore: "その他",
    searchPlaceholder: "記事を検索",
    searchSubmit: "検索",
    searchHint: "キーワードを入力して Enter",
    searchClose: "検索を閉じる",
    searchShortcut: "/ キーで検索",
    themeAuto: "システム設定",
    themeLight: "ライトモード",
    themeDark: "ダークモード",
    backToTop: "ページ上部へ",
    adminDashboard: "管理画面",
    recentPosts: "最近の記事",
    viewAllPosts: "すべての記事を見る",
    emptyPosts: "まだ記事がありません。",
    momentsTitle: "つぶやき",
    momentsSubtitle: "その時の気持ちを、時順に。",
    archiveTitle: "アーカイブ",
    archiveSubtitle: "年月ごとに、記事をたどる。",
    tagsTitle: "タグ",
    tagsSubtitle: "言葉でつなぐ断片。",
    categoriesTitle: "カテゴリー",
    categoriesSubtitle: "それぞれの棚に収める。",
    friendsTitle: "友達",
    friendsSubtitle: "巡り逢い、静かに照らし合う。",
    friendsSectionHeading: "友達",
    galleryTitle: "ギャラリー",
    gallerySubtitle: "光と影の一瞬を残す。",
    activityTitle: "アクティビティ",
    activitySubtitle: "日々の動きを一つの流れに。",
    footprintsTitle: "足跡",
    footprintsSubtitle: "山河を、一歩ずつ。",
    guestbookTitle: "留言板",
    guestbookSubtitle: "立ち寄ってくださり、ありがとう。",
    searchTitle: "検索",
    searchSubtitle: "一言一句を探す。",
    siteInfo: "サイト情報",
    exchangeLinks: "リンク交換",
    siteNameLabel: "名前",
    siteDescLabel: "説明",
    siteUrlLabel: "URL",
    siteRssLabel: "RSS",
    avatarLabel: "アバター",
    friendsCount: (count) => `${count} 人の友達`,
    tagsCount: (count) => `${count} 個のタグ`,
    categoriesCount: (count) => `${count} 個のカテゴリー`,
    postCount: (count) => `${count} 件`,
    momentCount: (count) => `${count} 件`,
    browseArchive: "アーカイブを見る →",
    allCategories: "すべてのカテゴリー",
    awayHeading: "一時離脱中",
    tocLabel: "目次",
    tocShortLabel: "目次",
    tocExpand: "[開く]",
    tocCollapse: "[閉じる]",
    tocClose: "目次を閉じる",
    friendsFeedTitle: "フレンドフィード",
    friendsFeedLoading: "フレンドフィードを読み込み中...",
    friendsFeedError: "フレンドフィードの読み込みに失敗しました。後でもう一度お試しください。",
    friendsFeedRetry: "再読み込み",
    friendsFeedLoadMore: "もっと見る",
    friendsFeedUpdated: (time) => `最終更新: ${time}`,
    protectedBadge: "保護済み",
    protectedTitle: "パスワード保護された記事",
    protectedDesc: "パスワードを入力して全文を表示",
    passwordHintLabel: "ヒント",
    passwordPlaceholder: "パスワードを入力",
    showPassword: "表示",
    hidePassword: "隠す",
    unlockButton: "ロック解除",
    poweredBy: "Rin で構築",
    runningTime: (days) => `静かに運営して ${days} 日`,
    prevPage: "前へ",
    nextPage: "次へ",
    notFoundTitle: "何も見つかりませんでした",
    backHome: "ホームへ戻る",
    galleryOnlyImages: "画像のみ",
  },
};

export function getZiyouLabels(locale: SupportedLocale): ZiyouLabels {
  return LABELS[locale] ?? LABELS["zh-CN"];
}
