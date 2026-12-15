
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var REPO = "EPODONIOSz/ARISTON";
var RAW = "https://raw.githubusercontent.com/" + REPO + "/data/";
var CDN = "https://cdn.jsdelivr.net/gh/" + REPO + "@data/";
var PAGES = "https://epodoniosz.github.io/ARISTON/";
var FILE_TTL_SEC = 600;
var STATS_TTL_SEC = 120;
var SUB_MAX_LINES = 300;
var SUB_MIN_OP_LINES = 10;
var API_RATE_LIMIT = 120;
var INLINE_MAX = 20;
var SUB_ALLOCATION = 10;
var BRAND = "Ariston";
var CHANNEL_USER = "Ariston_CH";
var REF_BASE = SUB_ALLOCATION;
var REF_CAP = 20;
var LANG_META = {
  fa: "\u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}",
  en: "English \u{1F1EC}\u{1F1E7}",
  ru: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u{1F1F7}\u{1F1FA}",
  tr: "T\xFCrk\xE7e \u{1F1F9}\u{1F1F7}",
  zh: "\u4E2D\u6587 \u{1F1E8}\u{1F1F3}"
};
var ISP_META = {
  irancell: { fa: "\u0627\u06CC\u0631\u0627\u0646\u0633\u0644", en: "Irancell" },
  mci: { fa: "\u0647\u0645\u0631\u0627\u0647 \u0627\u0648\u0644", en: "MCI (Hamrah Aval)" },
  rightel: { fa: "\u0631\u0627\u06CC\u062A\u0644", en: "Rightel" },
  shatel: { fa: "\u0634\u0627\u062A\u0644", en: "Shatel" },
  asiatech: { fa: "\u0622\u0633\u06CC\u0627\u062A\u06A9", en: "Asiatech" },
  tci: { fa: "\u0645\u062E\u0627\u0628\u0631\u0627\u062A (TCI)", en: "TCI" },
  other: { fa: "\u{1F30D} \u0633\u0627\u06CC\u0631 / \u0647\u0645\u0647", en: "\u{1F30D} Other / All" }
};
var CLIENT_META = {
  v2rayng: { fa: "v2rayNG", en: "v2rayNG" },
  hiddify: { fa: "Hiddify", en: "Hiddify" },
  streisand: { fa: "Streisand (iOS)", en: "Streisand (iOS)" },
  singbox: { fa: "sing-box / NekoBox", en: "sing-box / NekoBox" },
  other: { fa: "\u0633\u0627\u06CC\u0631", en: "Other" }
};
var ISP_ORDER = ["irancell", "mci", "rightel", "shatel", "asiatech", "tci", "other"];
var CLIENT_ORDER = ["v2rayng", "hiddify", "streisand", "singbox", "other"];
var HOWTO = {
  v2rayng: {
    fa: "\u062A\u0648\u06CC v2rayNG \u0628\u0631\u0648 \u0628\u0647 \xAB\u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627\xBB \u2190 + \u2190 \xAB\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0627\u0632 \u06A9\u0644\u06CC\u067E\u200C\u0628\u0648\u0631\u062F\xBB (\u06CC\u0627 URL) \u2190 \u0644\u06CC\u0646\u06A9 \u0631\u0648 \u067E\u06CC\u0633\u062A \u06A9\u0646 \u2190 \u0630\u062E\u06CC\u0631\u0647. \u0622\u062E\u0631\u0634\u0645 \xAB\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\xBB \u0631\u0648 \u0628\u0632\u0646.",
    en: "v2rayNG \u2192 Subscriptions \u2192 + \u2192 Import from clipboard/URL \u2192 paste the link \u2192 Save \u2192 Update subscription.",
    ru: "v2rayNG \u2192 \u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0438 \u2192 + \u2192 \u0418\u043C\u043F\u043E\u0440\u0442 \u0438\u0437 \u0431\u0443\u0444\u0435\u0440\u0430/URL \u2192 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u2192 \u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u2192 \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443.",
    tr: "v2rayNG \u2192 Abonelikler \u2192 + \u2192 Panodan/URL'den i\xE7e aktar \u2192 ba\u011Flant\u0131y\u0131 yap\u0131\u015Ft\u0131r \u2192 Kaydet \u2192 Aboneli\u011Fi g\xFCncelle.",
    zh: "v2rayNG \u2192 \u8BA2\u9605\u5206\u7EC4 \u2192 + \u2192 \u4ECE\u526A\u8D34\u677F/URL \u5BFC\u5165 \u2192 \u7C98\u8D34\u94FE\u63A5 \u2192 \u4FDD\u5B58 \u2192 \u66F4\u65B0\u8BA2\u9605\u3002"
  },
  hiddify: {
    fa: "\u062A\u0648\u06CC Hiddify \u0631\u0648\u06CC \xAB\u0627\u0641\u0632\u0648\u062F\u0646 \u067E\u0631\u0648\u0641\u0627\u06CC\u0644\xBB \u0628\u0632\u0646 \u2190 \u0627\u0632 \u06A9\u0644\u06CC\u067E\u200C\u0628\u0648\u0631\u062F \u06CC\u0627 \u0644\u06CC\u0646\u06A9 \u2190 \u0644\u06CC\u0646\u06A9 \u0631\u0648 \u067E\u06CC\u0633\u062A \u06A9\u0646 \u2190 \u0630\u062E\u06CC\u0631\u0647.",
    en: "Hiddify \u2192 Add profile \u2192 From clipboard / URL \u2192 paste the link \u2192 Save.",
    ru: "Hiddify \u2192 \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u2192 \u0418\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 / URL \u2192 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u2192 \u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C.",
    tr: "Hiddify \u2192 Profil ekle \u2192 Panodan / URL'den \u2192 ba\u011Flant\u0131y\u0131 yap\u0131\u015Ft\u0131r \u2192 Kaydet.",
    zh: "Hiddify \u2192 \u6DFB\u52A0\u914D\u7F6E \u2192 \u4ECE\u526A\u8D34\u677F / URL \u2192 \u7C98\u8D34\u94FE\u63A5 \u2192 \u4FDD\u5B58\u3002"
  },
  streisand: {
    fa: "\u062A\u0648\u06CC Streisand \u0631\u0648\u06CC + \u0628\u0632\u0646 \u2190 \xAB\u0627\u0641\u0632\u0648\u062F\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9\xBB \u2190 \u0644\u06CC\u0646\u06A9 \u0631\u0648 \u067E\u06CC\u0633\u062A \u06A9\u0646 \u2190 \u0630\u062E\u06CC\u0631\u0647.",
    en: "Streisand \u2192 + \u2192 Add subscription \u2192 paste the link \u2192 Save.",
    ru: "Streisand \u2192 + \u2192 \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443 \u2192 \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u2192 \u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C.",
    tr: "Streisand \u2192 + \u2192 Abonelik ekle \u2192 ba\u011Flant\u0131y\u0131 yap\u0131\u015Ft\u0131r \u2192 Kaydet.",
    zh: "Streisand \u2192 + \u2192 \u6DFB\u52A0\u8BA2\u9605 \u2192 \u7C98\u8D34\u94FE\u63A5 \u2192 \u4FDD\u5B58\u3002"
  },
  singbox: {
    fa: "sing-box \u062E\u0627\u0644\u0635 \u0641\u0642\u0637 \u0641\u0627\u06CC\u0644 JSON \u0642\u0628\u0648\u0644 \u0645\u06CC\u200C\u06A9\u0646\u0647. \u0633\u0627\u062F\u0647\u200C\u062A\u0631\u06CC\u0646 \u0631\u0627\u0647 \u0627\u06CC\u0646\u0647 \u06A9\u0647 \u0627\u0632 Hiddify \u06CC\u0627 NekoBox \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC (\u0647\u0631 \u062F\u0648 \u0647\u0633\u062A\u0647\u0654 sing-box \u062F\u0627\u0631\u0646) \u0648 \u0647\u0645\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0648 \u062A\u0648\u0634\u0648\u0646 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC.",
    en: "Plain sing-box only accepts JSON files; easiest path: Hiddify or NekoBox (both run the sing-box core) with this same subscription link.",
    ru: "\u0427\u0438\u0441\u0442\u044B\u0439 sing-box \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E JSON; \u043F\u0440\u043E\u0449\u0435 \u0432\u0441\u0435\u0433\u043E: Hiddify \u0438\u043B\u0438 NekoBox (\u044F\u0434\u0440\u043E sing-box) \u0441 \u044D\u0442\u043E\u0439 \u0436\u0435 \u0441\u0441\u044B\u043B\u043A\u043E\u0439.",
    tr: "Saf sing-box yaln\u0131zca JSON kabul eder; en kolay yol: Hiddify veya NekoBox (sing-box \xE7ekirde\u011Fi) ve ayn\u0131 abonelik ba\u011Flant\u0131s\u0131.",
    zh: "\u539F\u751F sing-box \u53EA\u63A5\u53D7 JSON\uFF1B\u6700\u7B80\u5355\u7684\u65B9\u5F0F\uFF1A\u4F7F\u7528 Hiddify \u6216 NekoBox\uFF08sing-box \u5185\u6838\uFF09\u5BFC\u5165\u540C\u4E00\u8BA2\u9605\u94FE\u63A5\u3002"
  },
  other: {
    fa: "\u0644\u06CC\u0646\u06A9 \u0631\u0648 \u062A\u0648\u06CC \u0628\u062E\u0634 Subscription (\u0627\u0634\u062A\u0631\u0627\u06A9) \u06CC\u0627 Profile \u0627\u067E\u062A \u067E\u06CC\u0633\u062A \u06A9\u0646.",
    en: "Paste the link into your client's Subscription / profile section.",
    ru: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B \xAB\u041F\u043E\u0434\u043F\u0438\u0441\u043A\u0430\xBB \u0432\u0430\u0448\u0435\u0433\u043E \u043A\u043B\u0438\u0435\u043D\u0442\u0430.",
    tr: "Ba\u011Flant\u0131y\u0131 istemcinizin Abonelik / profil b\xF6l\xFCm\xFCne yap\u0131\u015Ft\u0131r\u0131n.",
    zh: "\u5C06\u94FE\u63A5\u7C98\u8D34\u5230\u5BA2\u6237\u7AEF\u7684\u300C\u8BA2\u9605 / \u914D\u7F6E\u300D\u533A\u57DF\u3002"
  }
};
var T = {
  fa: {
    start_new: "\u{1F451} \u0633\u0644\u0627\u0645! \u0628\u0647 \u0622\u0631\u06CC\u0633\u062A\u0648\u0646 \u062E\u0648\u0634 \u0627\u0648\u0645\u062F\u06CC\n\n\u0622\u0631\u06CC\u0633\u062A\u0648\u0646 \u0647\u0631 \u0646\u06CC\u0645\u200C\u0633\u0627\u0639\u062A \u0647\u0632\u0627\u0631\u0627\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0639\u0645\u0648\u0645\u06CC \u062C\u0645\u0639 \u0645\u06CC\u200C\u06A9\u0646\u0647\u060C \u0628\u0627 \u062F\u0648 \u0645\u0648\u062A\u0648\u0631 xray-core \u0648 sing-box \u0627\u0645\u062A\u062D\u0627\u0646\u0634\u0648\u0646 \u0645\u06CC\u200C\u06A9\u0646\u0647 \u0648 \u0641\u0642\u0637 \u0627\u0648\u0646\u0627\u06CC\u06CC \u06A9\u0647 \u0648\u0627\u0642\u0639\u0627\u064B \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0646 \u0631\u0648 \u0628\u0647\u062A \u0645\u06CC\u200C\u062F\u0647.\n\n\u2B07\uFE0F \u0642\u0628\u0644 \u0627\u0632 \u0634\u0631\u0648\u0639\u060C \u0686\u0646\u062F\u062A\u0627 \u0633\u0624\u0627\u0644 \u06A9\u0648\u062A\u0627\u0647:",
    pick_lang: "\u{1F310} \u0632\u0628\u0627\u0646\u062A \u0631\u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646:",
    pick_isp: "\u{1F4E1} \u0627\u06CC\u0646\u062A\u0631\u0646\u062A\u062A \u0627\u0632 \u06A9\u062F\u0648\u0645 \u0627\u067E\u0631\u0627\u062A\u0648\u0631\u0647\u061F\n\u0627\u0634\u062A\u0631\u0627\u06A9\u062A \u0631\u0648 \u0628\u0631 \u0647\u0645\u06CC\u0646 \u0627\u0633\u0627\u0633 \u0641\u06CC\u0644\u062A\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0645.",
    pick_client: "\u{1F4F1} \u0628\u0627 \u06A9\u062F\u0648\u0645 \u0627\u067E \u0648\u0635\u0644 \u0645\u06CC\u200C\u0634\u06CC\u061F\n\u0645\u06CC\u200C\u067E\u0631\u0633\u0645 \u06A9\u0647 \u0628\u062A\u0648\u0646\u0645 \u062F\u0642\u06CC\u0642 \u0628\u06AF\u0645 \u0686\u0637\u0648\u0631 \u0648\u0627\u0631\u062F\u0634 \u06A9\u0646\u06CC.",
    setup_done: "\u2705 \u0647\u0645\u0647\u200C\u0686\u06CC \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u062A! \u062A\u0646\u0638\u06CC\u0645\u0627\u062A\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.\n\n\u0627\u0632 \u0645\u0646\u0648 \u06CC\u0647 \u0633\u0631 \u0628\u0647 \xAB\u{1F3C6} \u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627\xBB \u0628\u0632\u0646.",
    menu_title: "\u0686\u06CC \u0644\u0627\u0632\u0645 \u062F\u0627\u0631\u06CC\u061F \u0627\u0632 \u0645\u0646\u0648 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u{1F447}",
    menu_fallback: "\u0645\u062A\u0648\u062C\u0647 \u0646\u0634\u062F\u0645 \u{1F648} \u0627\u0632 \u0645\u0646\u0648\u06CC \u067E\u0627\u06CC\u06CC\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646:",
    gold_page: "\u{1F3C6} <b>\u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627 {a}\u2013{b}</b> \u0627\u0632 {n} \u2014 \u0628\u0647\u062A\u0631\u06CC\u0646\u200C\u0647\u0627\u06CC \u0622\u062E\u0631\u06CC\u0646 \u062F\u0648\u0631 \u062A\u0633\u062A",
    gold_empty: "\u0644\u06CC\u0633\u062A \u0637\u0644\u0627\u06CC\u06CC \u0627\u0644\u0627\u0646 \u062E\u0627\u0644\u06CC\u0647 \u23F3\n\u062F\u0648\u0631 \u062C\u062F\u06CC\u062F \u062A\u0633\u062A \u062F\u0631 \u062C\u0631\u06CC\u0627\u0646\u0647\u061B \u0686\u0646\u062F \u062F\u0642\u06CC\u0642\u0647 \u062F\u06CC\u06AF\u0647 \u062F\u0648\u0628\u0627\u0631\u0647 \u0633\u0631 \u0628\u0632\u0646.",
    gold_hint: "\u{1F4A1} \u0628\u0631\u0627\u06CC \u06A9\u067E\u06CC: \u0631\u0648\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u0632\u0646 \u0648 \u0646\u06AF\u0647 \u062F\u0627\u0631\u060C \u0628\u0639\u062F \xABCopy\xBB \u0631\u0648 \u0628\u0632\u0646",
    more: "\u{1F504} \u0633\u0647\u200C\u062A\u0627\u06CC \u0628\u0639\u062F\u06CC",
    stats_fail: "\u0627\u0644\u0627\u0646 \u0646\u062A\u0648\u0646\u0633\u062A\u0645 \u0622\u0645\u0627\u0631 \u0631\u0648 \u0628\u06AF\u06CC\u0631\u0645 \u23F3 \u06CC\u0647 \u06A9\u0645 \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646.",
    stats_head: "\u{1F4CA} <b>\u0648\u0636\u0639\u06CC\u062A \u0644\u062D\u0638\u0647\u200C\u0627\u06CC \u0634\u0628\u06A9\u0647</b>",
    last_run: "\u{1F550} \u0622\u062E\u0631\u06CC\u0646 \u062A\u0633\u062A: {t}",
    sources: "\u{1F4E1} \u0645\u0646\u0627\u0628\u0639 \u0633\u0627\u0644\u0645: {ok} \u0627\u0632 {total}",
    unique_n: "\u{1F4E5} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u063A\u06CC\u0631\u062A\u06A9\u0631\u0627\u0631\u06CC: {n}",
    probed_n: "\u{1F9EA} \u062A\u0633\u062A\u200C\u0634\u062F\u0647: {a} | \u2764\uFE0F \u0633\u0627\u0644\u0645: {b}",
    latency: "\u26A1 \u067E\u06CC\u0646\u06AF p50: {p50}ms | \u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646: {avg}ms",
    sub_title: "\u{1F517} <b>\u0627\u0634\u062A\u0631\u0627\u06A9 \u0634\u062E\u0635\u06CC \u062A\u0648</b>",
    sub_note: "\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u0641\u0642\u0637 \u0645\u0627\u0644 \u062E\u0648\u062F\u062A\u0647\u060C \u0628\u0647 \u06A9\u0633\u06CC \u0646\u062F\u0647 \u{1F92B}\n\u0647\u0631 \u0628\u0627\u0631 \u0627\u067E\u062A \u0631\u0648 \u0622\u067E\u062F\u06CC\u062A \u06A9\u0646\u06CC\u060C \u062A\u0627\u0632\u0647\u200C\u062A\u0631\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0633\u0627\u0644\u0645\u0650 \u0645\u062E\u0635\u0648\u0635 \u0627\u067E\u0631\u0627\u062A\u0648\u0631\u062A \u0645\u06CC\u200C\u0631\u0633\u0647.",
    sub_howto: "\u{1F4E5} \u0637\u0631\u0632 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0631\u062F\u0646 \u0628\u0647 \u0627\u067E:",
    sub_fallback_note: "\u2139\uFE0F \u0628\u0631\u0627\u06CC \u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062A\u0648 \u0647\u0646\u0648\u0632 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u062E\u0635\u0648\u0635\u0650 \u06A9\u0627\u0641\u06CC \u0646\u062F\u0627\u0631\u06CC\u0645\u061B \u0628\u0631\u0627\u06CC \u0647\u0645\u06CC\u0646 \u0641\u0639\u0644\u0627\u064B \u06A9\u0644 \u0644\u06CC\u0633\u062A\u0650 \u062A\u0633\u062A\u200C\u0634\u062F\u0647\u200C\u0647\u0627 \u0631\u0648 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u06CC.",
    sub_open: "\u{1F4E5} \u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0644\u06CC\u0646\u06A9",
    help_text: "\u2753 <b>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0622\u0631\u06CC\u0633\u062A\u0648\u0646</b>\n\n/start \u2014 \u0634\u0631\u0648\u0639 \u0648 \u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC\n/gold \u2014 \u0628\u0647\u062A\u0631\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0637\u0644\u0627\u06CC\u06CC\n/best \u2014 \u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0633\u0627\u0644\u0645 (\u0628\u0644\u06CC\u062A \u0637\u0644\u0627\u06CC\u06CC)\n/stats \u2014 \u0622\u0645\u0627\u0631 \u0632\u0646\u062F\u0647\u0654 \u0622\u062E\u0631\u06CC\u0646 \u062F\u0648\u0631 \u062A\u0633\u062A\n/sub \u2014 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0634\u062E\u0635\u06CC\n/ref \u2014 \u062F\u0639\u0648\u062A \u0627\u0632 \u062F\u0648\u0633\u062A\u0627\u0646 \u0648 \u06AF\u0631\u0641\u062A\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u06CC\u0634\u062A\u0631 (\u062A\u0627 \u06F2\u06F0 \u062A\u0627)\n/settings \u2014 \u0639\u0648\u0636 \u06A9\u0631\u062F\u0646 \u0627\u067E\u0631\u0627\u062A\u0648\u0631 / \u0627\u067E\n/lang \u2014 \u0639\u0648\u0636 \u06A9\u0631\u062F\u0646 \u0632\u0628\u0627\u0646\n\n\u{1F451} \u0647\u0631 \u0646\u06CC\u0645\u200C\u0633\u0627\u0639\u062A \u06CC\u0647 \u062F\u0648\u0631 \u06A9\u0627\u0645\u0644 \u0645\u06CC\u200C\u0632\u0646\u0645: \u062C\u0645\u0639\u200C\u0622\u0648\u0631\u06CC \u2190 \u062A\u0645\u06CC\u0632\u06A9\u0627\u0631\u06CC \u2190 \u062A\u0633\u062A \u2190 \u0627\u0645\u062A\u06CC\u0627\u0632\u062F\u0647\u06CC \u2190 \u0627\u0646\u062A\u0634\u0627\u0631.",
    set_pick: "\u2699\uFE0F \u0686\u06CC \u0631\u0648 \u0639\u0648\u0636 \u06A9\u0646\u0645\u061F",
    saved: "\u2705 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F",
    err_generic: "\u0627\u06CC \u0648\u0627\u06CC\u060C \u06CC\u0647 \u0645\u0634\u06A9\u0644\u06CC \u067E\u06CC\u0634 \u0627\u0648\u0645\u062F \u26A0\uFE0F \u0686\u0646\u062F \u0644\u062D\u0638\u0647 \u062F\u06CC\u06AF\u0647 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646.",
    rel_min: "{n} \u062F\u0642\u06CC\u0642\u0647 \u067E\u06CC\u0634",
    rel_hour: "{n} \u0633\u0627\u0639\u062A \u067E\u06CC\u0634",
    rel_day: "{n} \u0631\u0648\u0632 \u067E\u06CC\u0634",
    btn_gold: "\u{1F3C6} \u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627",
    btn_stats: "\u{1F4CA} \u0622\u0645\u0627\u0631",
    btn_sub: "\u{1F517} \u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u0646",
    btn_settings: "\u2699\uFE0F \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",
    btn_help: "\u2753 \u0631\u0627\u0647\u0646\u0645\u0627",
    btn_lang: "\u{1F310} \u0632\u0628\u0627\u0646",
    btn_isp: "\u{1F4E1} \u0627\u067E\u0631\u0627\u062A\u0648\u0631",
    btn_client: "\u{1F4F1} \u0627\u067E",
    btn_menu: "\u21A9\uFE0F \u0645\u0646\u0648",
    btn_best: "\u26A1 \u0628\u0644\u06CC\u062A \u0637\u0644\u0627\u06CC\u06CC",
    btn_app: "\u{1F451} \u062F\u0627\u0634\u0628\u0648\u0631\u062F",
    best_title: "\u26A1 \u0628\u0644\u06CC\u062A \u0637\u0644\u0627\u06CC\u06CC \u2014 \u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0633\u0627\u0644\u0645\u0650 \u0627\u0644\u0627\u0646",
    watchtower: "\u{1F514} <b>\u062A\u0633\u062A \u062C\u062F\u06CC\u062F \u062A\u0645\u0648\u0645 \u0634\u062F!</b>\n\n\u{1F947} \u0637\u0644\u0627\u06CC\u06CC: {gold}\n\u2764\uFE0F \u0633\u0627\u0644\u0645: {alive}\n\u26A1 \u067E\u06CC\u0646\u06AF p50: {p50}ms",
    fav_dead: "\u{1F494} <b>\u0645\u062D\u0628\u0648\u0628\u062A \u0627\u0632 \u0628\u0627\u0646\u06A9 \u0627\u0641\u062A\u0627\u062F</b>\n\n\u2B50 \u06CC\u06A9\u06CC \u0627\u0632 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0633\u062A\u0627\u0631\u0647\u200C\u062F\u0627\u0631\u0650 \u062A\u0648 \u062A\u0648\u06CC \u062A\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632 \u0632\u0646\u062F\u0647 \u0646\u0628\u0648\u062F.\n\u{1F52E} \u0634\u0628\u06CC\u0647\u200C\u062A\u0631\u06CC\u0646 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u062A\u0648\u06CC \u0645\u06CC\u0646\u06CC\u200C\u0627\u067E \u0645\u0646\u062A\u0638\u0631\u062A\u0647 \u2014 \u0628\u0631\u0648 \u062A\u0648\u06CC \xAB\u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627\xBB \u0628\u0631\u062F\u0627\u0631\u0634:",
    inline_foot: "\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647 \u0647\u0631 \u0646\u06CC\u0645\u200C\u0633\u0627\u0639\u062A \u2192 {bot}",
    inline_none: "\u0631\u0628\u0627\u062A \u0631\u0648 \u0628\u0627\u0632 \u06A9\u0646",
    help_inline: "\u{1F4A1} \u062A\u0648\u06CC \u0647\u0631 \u0686\u062A\u06CC \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u0628\u0646\u0648\u06CC\u0633\u06CC: {bot} irancell vless",
    daily_title: "\u{1F451} <b>\u06A9\u0627\u0631\u062A\u0650 \u0627\u0645\u0631\u0648\u0632 \u0622\u0631\u06CC\u0633\u062A\u0648\u0646</b>",
    daily_best: "\u26A1 \u0628\u0647\u062A\u0631\u06CC\u0646\u0650 \u0627\u0645\u0631\u0648\u0632:",
    daily_svg: "\u{1F6F0} \u06A9\u0627\u0631\u062A \u0627\u0645\u0631\u0648\u0632 (SVG)",
    join_wall: "\u{1F514} \u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0622\u0631\u06CC\u0633\u062A\u0648\u0646\u060C \u0627\u0648\u0644 \u0628\u0627\u06CC\u062F \u0639\u0636\u0648 \u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC\u0634 \u0628\u0634\u06CC.\n\n\u0628\u0639\u062F\u0634 \u062F\u06A9\u0645\u0647\u0654 \xAB\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645\xBB \u0631\u0648 \u0628\u0632\u0646.",
    join_done: "\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645",
    join_ok: "\u2705 \u0639\u0636\u0648\u06CC\u062A\u062A \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F\u060C \u062E\u0648\u0634 \u0627\u0648\u0645\u062F\u06CC!",
    join_still: "\u0647\u0646\u0648\u0632 \u0639\u0636\u0648 \u06A9\u0627\u0646\u0627\u0644 \u0646\u0634\u062F\u06CC \u{1F648} \u0627\u0648\u0644 \u0639\u0636\u0648 \u0634\u0648\u060C \u0628\u0639\u062F \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646",
    btn_ref: "\u{1F465} \u062F\u0639\u0648\u062A \u062F\u0648\u0633\u062A\u0627\u0646",
    ref_title: "\u{1F465} <b>\u062F\u0648\u0633\u062A\u0627\u062A\u0648 \u062F\u0639\u0648\u062A \u06A9\u0646\u060C \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u06CC\u0634\u062A\u0631 \u0628\u06AF\u06CC\u0631</b>",
    ref_stat: "\u{1F4C8} \u062F\u0648\u0633\u062A\u0627\u0646\u0650 \u062A\u0623\u06CC\u06CC\u062F\u0634\u062F\u0647: {n}\n\u{1F381} \u0633\u0647\u0645\u06CC\u0647\u200C\u0627\u062A \u0627\u0644\u0627\u0646 {q} \u0627\u0632 {cap} \u06A9\u0627\u0646\u0641\u06CC\u06AF\u0647",
    ref_rule: "\u0647\u0631 \u062F\u0648\u0633\u062A\u06CC \u06A9\u0647 \u0628\u0627 \u0644\u06CC\u0646\u06A9 \u062A\u0648 \u0628\u06CC\u0627\u062F\u060C \u0639\u0636\u0648 \u06A9\u0627\u0646\u0627\u0644 \u0628\u0634\u0647 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A\u0634 \u0631\u0648 \u06A9\u0627\u0645\u0644 \u06A9\u0646\u0647\u060C \u0628\u0647 \u0633\u0647\u0645\u06CC\u0647\u200C\u0627\u062A \u0627\u0636\u0627\u0641\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0647:\n\u2022 \u062F\u0648\u0633\u062A \u0627\u0648\u0644 \u0648 \u062F\u0648\u0645 \u2192 \u0647\u0631\u06A9\u062F\u0648\u0645 \u06F1 \u06A9\u0627\u0646\u0641\u06CC\u06AF\n\u2022 \u062F\u0648\u0633\u062A \u0633\u0648\u0645 \u062A\u0627 \u067E\u0646\u062C\u0645 \u2192 \u0647\u0631\u06A9\u062F\u0648\u0645 \u06F2 \u06A9\u0627\u0646\u0641\u06CC\u06AF\n\u2022 \u0627\u0632 \u062F\u0648\u0633\u062A \u0634\u0634\u0645 \u0628\u0647 \u0628\u0639\u062F \u2192 \u0647\u0631\u06A9\u062F\u0648\u0645 \u06F3 \u06A9\u0627\u0646\u0641\u06CC\u06AF\n\u{1F3AF} \u0633\u0642\u0641: \u06F2\u06F0 \u06A9\u0627\u0646\u0641\u06CC\u06AF",
    ref_share: "\u{1F4E4} \u0641\u0631\u0633\u062A\u0627\u062F\u0646 \u0644\u06CC\u0646\u06A9 \u062F\u0639\u0648\u062A",
    ref_share_text: "\u26A1 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0633\u0627\u0644\u0645 \u0648 \u062A\u0633\u062A\u200C\u0634\u062F\u0647\u0654 \u0631\u0627\u06CC\u06AF\u0627\u0646\u060C \u0628\u0627 \u0622\u067E\u062F\u06CC\u062A \u0647\u0631 \u0646\u06CC\u0645\u200C\u0633\u0627\u0639\u062A \u2014 \u0631\u0628\u0627\u062A \u0622\u0631\u06CC\u0633\u062A\u0648\u0646:",
    ref_credited: "\u{1F389} {name} \u0628\u0627 \u0644\u06CC\u0646\u06A9 \u062A\u0648 \u0627\u0648\u0645\u062F!\n\u{1F381} \u0633\u0647\u0645\u06CC\u0647\u200C\u0627\u062A \u0634\u062F {q} \u0627\u0632 {cap} \u06A9\u0627\u0646\u0641\u06CC\u06AF",
    pick_name: "\u270D\uFE0F \u0627\u0633\u0645\u062A \u0631\u0648 \u0628\u0646\u0648\u06CC\u0633 \u062A\u0627 \u0631\u0648\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0645\u062E\u0635\u0648\u0635\u062A \u0628\u06CC\u0641\u062A\u0647:\n(\u0645\u062B\u0644\u0627\u064B Ali)",
    name_skip: "\u23ED \u0628\u062F\u0648\u0646 \u0627\u0633\u0645",
    name_saved: "\u2705 \u0645\u0645\u0646\u0648\u0646 {name}! \u0627\u0633\u0645\u062A \u0631\u0648\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u062A \u0645\u06CC\u200C\u0627\u0641\u062A\u0647.",
    set_name: "\u270D\uFE0F \u0627\u0633\u0645",
    set_rot: "\u{1F501} \u062A\u0639\u0648\u06CC\u0636 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627: {mode}",
    rot_day: "\u0631\u0648\u0632\u0627\u0646\u0647",
    rot_run: "\u0647\u0631 \u062F\u0648\u0631 \u062A\u0633\u062A",
    rot_hint: "\u{1F501} \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F: {mode} \u2014 \u062F\u0641\u0639\u0647\u0654 \u0628\u0639\u062F \u06A9\u0647 \u0627\u067E\u062A \u0631\u0648 \u0622\u067E\u062F\u06CC\u062A \u06A9\u0646\u06CC\u060C \u062F\u0633\u062A\u0647\u0654 \u062A\u0627\u0632\u0647 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u06CC.",
    name_now: "\u270D\uFE0F \u0627\u0633\u0645: {name}",
    name_hint: "\u270D\uFE0F \u0627\u0633\u0645 \u062C\u062F\u06CC\u062F\u062A \u0631\u0648 \u0628\u0641\u0631\u0633\u062A (\u06CC\u0627 \xAB\u0628\u062F\u0648\u0646 \u0627\u0633\u0645\xBB \u0631\u0648 \u0628\u0632\u0646):",
    sub_rot_line: "\u{1F501} \u062A\u0639\u0648\u06CC\u0636: {mode} \xB7 \u{1F4E6} {n} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u062E\u0635\u0648\u0635 \u062A\u0648",
    sub_mode_line: "\u{1F39B} \u062D\u0627\u0644\u062A \u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9: {mode} \u2014 \u0627\u0632 \u062F\u0627\u062E\u0644 \u0627\u067E (\u06A9\u0627\u0631\u062A \u0627\u0634\u062A\u0631\u0627\u06A9) \u0642\u0627\u0628\u0644 \u062A\u063A\u06CC\u06CC\u0631\u0647",
    mode_mine: "\u0641\u0642\u0637 \u0645\u062E\u0635\u0648\u0635 \u0645\u0646",
    mode_gold: "\u0641\u0642\u0637 \u0628\u0631\u062A\u0631\u06CC\u0646\u200C\u0647\u0627",
    mode_mix: "\u062A\u0631\u06A9\u06CC\u0628\u06CC (\u0634\u062E\u0635\u06CC + \u0628\u0631\u062A\u0631\u06CC\u0646\u200C\u0647\u0627)",
    digest_title: "\u{1F4CA} <b>\u0622\u0631\u06CC\u0633\u062A\u0648\u0646 \u2014 \u0648\u0636\u0639\u06CC\u062A \u0644\u062D\u0638\u0647\u200C\u0627\u06CC</b>",
    freq_now: "\u23F1 \u06AF\u0632\u0627\u0631\u0634 \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u06A9\u0627\u0646\u0627\u0644: \u0647\u0631 {n} \u0633\u0627\u0639\u062A \u06CC\u0647\u200C\u0628\u0627\u0631\n\u0628\u0631\u0627\u06CC \u062A\u063A\u06CC\u06CC\u0631: <code>/freq 4</code> (\u0628\u06CC\u0646 \u06F1 \u062A\u0627 \u06F2\u06F4 \u0633\u0627\u0639\u062A)",
    freq_set: "\u2705 \u0627\u0646\u062C\u0627\u0645 \u0634\u062F! \u0627\u0632 \u0627\u0644\u0627\u0646 \u0647\u0631 {n} \u0633\u0627\u0639\u062A \u06CC\u0647 \u06AF\u0632\u0627\u0631\u0634 \u0632\u0646\u062F\u0647 \u062A\u0648\u06CC \u06A9\u0627\u0646\u0627\u0644 \u0645\u06CC\u200C\u0630\u0627\u0631\u0645.",
    freq_bad: "\u26A0\uFE0F \u06CC\u0647 \u0639\u062F\u062F \u0628\u06CC\u0646 \u06F1 \u062A\u0627 \u06F2\u06F4 \u0628\u0641\u0631\u0633\u062A\u060C \u0645\u062B\u0644\u0627\u064B: <code>/freq 4</code>",
    freq_denied: "\u26D4 \u0627\u06CC\u0646 \u062F\u0633\u062A\u0648\u0631 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0635\u0627\u062D\u0628 \u0631\u0628\u0627\u062A\u0647.",
    btn_panel: "\u{1F6E0} \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A",
    panel_denied: "\u26D4 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u0647\u0627\u06CC \u0631\u0628\u0627\u062A \u0628\u0627\u0632 \u0645\u06CC\u200C\u0634\u0647.",
    bank_line: "\u{1F3E6} \u0628\u0627\u0646\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF: {n} \u062E\u0648\u0634\u200C\u0633\u0627\u0628\u0642\u0647 \xB7 \u0628\u0627\u0632\u06AF\u0634\u062A {hit}\u066A \xB7 \u0633\u0627\u0628\u0642\u0647\u0654 \u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 {streak} \u062F\u0648\u0631",
    bank_p2: "\u{1F6DF} \u062F\u0648\u0631 \u062F\u0648\u0645: {r} \u0646\u062C\u0627\u062A \u0627\u0632 {a} \u062A\u0644\u0627\u0634",
    bank_src: "\u{1FA7A} \u0645\u0646\u0627\u0628\u0639: \u0633\u0627\u0644\u0645 {h} \xB7 \u0645\u0634\u06A9\u0648\u06A9 {s} \xB7 \u0642\u0631\u0646\u0637\u06CC\u0646\u0647 {q}",
    /* D10/U3 — invite tiers + weekly summary + run-late */
    tier_bronze: "\u{1F949} \u0628\u0631\u0646\u0632\u06CC",
    tier_silver: "\u{1F948} \u0646\u0642\u0631\u0647\u200C\u0627\u06CC",
    tier_gold: "\u{1F947} \u0637\u0644\u0627\u06CC\u06CC",
    ref_tier: "\u{1F3C5} \u0633\u0637\u062D \u0641\u0639\u0644\u06CC: {tier} \u2014 \u062A\u0627 \u0633\u0637\u062D {next} \u0641\u0642\u0637 {n} \u062F\u0639\u0648\u062A \u062F\u06CC\u06AF\u0631!",
    ref_tier_max: "\u{1F3C5} \u0633\u0637\u062D \u0641\u0639\u0644\u06CC: {tier} \u2014 \u0628\u0627\u0644\u0627\u062A\u0631\u06CC\u0646 \u0633\u0637\u062D! \u0622\u0641\u0631\u06CC\u0646",
    wk_title: "\u{1F5D3} \u062E\u0644\u0627\u0635\u0647\u0654 \u0647\u0641\u062A\u06AF\u06CC \u062A\u0648 \u0627\u0632 \u0622\u0631\u06CC\u0633\u062A\u0648\u0646",
    wk_tried: "\u{1F9EA} \u0627\u06CC\u0646 \u0647\u0641\u062A\u0647 {n} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0631\u062F\u06CC.",
    wk_quota: "\u{1F3AF} \u0633\u0647\u0645\u06CC\u0647\u0654 \u0641\u0639\u0644\u06CC: {q} \xB7 \u0633\u0637\u062D: {tier}",
    wk_gold: "\u{1F947} \u0627\u0644\u0627\u0646 {gold} \u0637\u0644\u0627\u06CC\u06CC \u0648 {alive} \u0633\u0627\u0644\u0645 \u062F\u0631 \u0628\u0627\u0646\u06A9 \u0647\u0633\u062A \u2014 \u0628\u0641\u0631\u0645\u0627 \u062A\u0627\u0632\u0647\u200C\u0647\u0627!",
    late_run: "\u23F0 \xAB\u0631\u0627\u0646 \u062F\u06CC\u0631 \u0634\u062F\xBB \u2014 \u0627\u0632 \u0622\u062E\u0631\u06CC\u0646 \u062F\u0648\u0631\u0650 \u0645\u0648\u0641\u0642 {min} \u062F\u0642\u06CC\u0642\u0647 \u06AF\u0630\u0634\u062A\u0647 (\u062F\u0648\u0631 {run}). \u0627\u062D\u062A\u0645\u0627\u0644\u0627\u064B Actions \u062E\u0637\u0627 \u062F\u0627\u062F\u0647 \u06CC\u0627 \u0631\u062F \u0634\u062F\u0647.",
    late_recovered: "⏱ دورها دوباره به روال برگشتند — آخرین انتشار: {t}",
  },
  en: {
    start_new: "\u{1F451} Welcome to Ariston!\n\nEvery 30 minutes Ariston collects thousands of public configs, tests them with the xray-core and sing-box engines, and delivers only the alive ones.\n\n\u2B07\uFE0F Quick setup first:",
    pick_lang: "\u{1F310} Choose your language:",
    pick_isp: "\u{1F4E1} Which ISP do you use?\nYour personal subscription is filtered by it.",
    pick_client: "\u{1F4F1} Which client do you connect with?\nI ask to give you exact import steps.",
    setup_done: '\u2705 All set! Your preferences are saved.\n\nTry "\u{1F3C6} Gold" from the menu.',
    menu_title: "Pick something from the menu:",
    menu_fallback: "I don't get that \u{1F648} Use the menu:",
    gold_page: "\u{1F3C6} <b>Gold {a}\u2013{b}</b> of {n} \u2014 best of the latest run",
    gold_empty: "The gold list is empty right now \u23F3\nTry again in a few minutes once the new run finishes.",
    gold_hint: "\u{1F4A1} To copy: tap & hold the text \u2192 Copy",
    more: "\u{1F504} Next 3",
    stats_fail: "Data is unavailable right now \u23F3 Try again in a moment.",
    stats_head: "\u{1F4CA} <b>Live network status</b>",
    last_run: "\u{1F550} Last run: {t}",
    sources: "\u{1F4E1} Healthy sources: {ok} of {total}",
    unique_n: "\u{1F4E5} Unique configs: {n}",
    probed_n: "\u{1F9EA} Probed: {a} | \u2764\uFE0F Alive: {b}",
    latency: "\u26A1 Latency p50: {p50}ms | avg: {avg}ms",
    sub_title: "\u{1F517} <b>Your personal subscription</b>",
    sub_note: "This link is yours alone \u2014 don't share it.\nEvery time your client refreshes it, you get the latest alive configs filtered for your ISP.",
    sub_howto: "\u{1F4E5} How to import:",
    sub_fallback_note: "\u2139\uFE0F Not enough on-shore configs for this ISP yet; the full tested list is enabled for you instead.",
    sub_open: "\u{1F4E5} Open link",
    help_text: "\u2753 <b>Ariston guide</b>\n\n/start \u2014 start & main menu\n/gold \u2014 top 3 gold configs\n/best \u2014 gold ticket: lowest-latency alive\n/stats \u2014 live stats of the last run\n/sub \u2014 personal subscription link\n/ref \u2014 invite friends, quota up to 20 configs\n/settings \u2014 change ISP / client\n/lang \u2014 change language\n\n\u{1F451} Every 30 min: collect \u2192 normalize \u2192 validate \u2192 score \u2192 publish.",
    set_pick: "\u2699\uFE0F What should I change?",
    saved: "\u2705 Saved",
    err_generic: "Oops, something went wrong \u26A0\uFE0F Please try again in a moment.",
    rel_min: "{n} min ago",
    rel_hour: "{n} h ago",
    rel_day: "{n} d ago",
    btn_gold: "\u{1F3C6} Gold",
    btn_stats: "\u{1F4CA} Stats",
    btn_sub: "\u{1F517} My sub",
    btn_settings: "\u2699\uFE0F Settings",
    btn_help: "\u2753 Help",
    btn_lang: "\u{1F310} Language",
    btn_isp: "\u{1F4E1} ISP",
    btn_client: "\u{1F4F1} Client",
    btn_menu: "\u21A9\uFE0F Menu",
    btn_best: "\u26A1 Gold ticket",
    btn_app: "\u{1F451} Dashboard",
    best_title: "Gold ticket \u2014 lowest-latency alive config",
    watchtower: "\u{1F514} <b>New run finished!</b>\n\n\u{1F947} Gold: {gold}\n\u2764\uFE0F Alive: {alive}\n\u26A1 p50: {p50}ms",
    fav_dead: "\u{1F494} <b>Your favorite dropped out</b>\n\n\u2B50 One of your starred configs did not survive today's tests.\n\u{1F52E} The closest look-alike is waiting in the mini-app \u2014 grab it from \u201CGold\u201D:",
    inline_foot: "fresh configs every 30 min \u2192 {bot}",
    inline_none: "Open the bot",
    help_inline: "inline in any chat: {bot} irancell vless",
    daily_title: "\u{1F451} <b>Ariston \u2014 card of the day</b>",
    daily_best: "\u26A1 Best of the day:",
    daily_svg: "\u{1F6F0} Card of the day (SVG)",
    join_wall: "\u{1F514} To use Ariston you must join the official channel first.\n\nAfter joining, tap \u201C\u2705 I joined\u201D.",
    join_done: "\u2705 I joined",
    join_ok: "\u2705 Membership confirmed \u2014 welcome!",
    join_still: "You haven't joined the channel yet \u{1F648}",
    btn_ref: "\u{1F465} Referrals",
    ref_title: "\u{1F465} <b>Invite friends = more configs</b>",
    ref_stat: "\u{1F4C8} Confirmed referrals: {n}\n\u{1F381} Your quota: {q} of {cap} configs",
    ref_rule: "For every friend who joins via your link, joins the channel and finishes setup:\n\u2022 referrals 1\u20132 \u2192 +1 each\n\u2022 referrals 3\u20135 \u2192 +2 each\n\u2022 from the 6th \u2192 +3 each\n\u{1F3AF} Cap: 20 configs",
    ref_share: "\u{1F4E4} Share invite link",
    ref_share_text: "\u26A1 Engine-tested configs, free, refreshed every 30 minutes \u2014 Ariston bot:",
    ref_credited: "\u{1F389} {name} joined via your link!\n\u{1F381} Your quota: {q} of {cap} configs",
    pick_name: "\u270D\uFE0F Type your name \u2014 it will be stamped on your personal configs:\n(e.g. Ali)",
    name_skip: "\u23ED Skip",
    name_saved: "\u2705 Thanks, {name}! Your configs will carry your name.",
    set_name: "\u270D\uFE0F Name",
    set_rot: "\u{1F501} Rotation: {mode}",
    rot_day: "daily",
    rot_run: "per run",
    rot_hint: "\u{1F501} Rotation changed: {mode} \u2014 your next client refresh delivers a fresh set.",
    name_now: "\u270D\uFE0F Name: {name}",
    name_hint: "\u270D\uFE0F Send the new name (or press skip):",
    sub_rot_line: "\u{1F501} Rotation: {mode} \xB7 \u{1F4E6} {n} personal picks",
    sub_mode_line: "\u{1F39B} This link's mode: {mode} \u2014 switchable inside the mini app (subscription card)",
    mode_mine: "only mine",
    mode_gold: "only best",
    mode_mix: "mixed (personal + best)",
    digest_title: "\u{1F4CA} <b>Ariston \u2014 live status</b>",
    freq_now: "\u23F1 Channel digest interval: every {n} h\nTo change: <code>/freq 4</code> (1\u201324 hours)",
    freq_set: "\u2705 Done! A live digest will be posted to the channel every {n} h.",
    freq_bad: "\u26A0\uFE0F Send a number between 1 and 24, like: <code>/freq 4</code>",
    freq_denied: "\u26D4 This command is for the bot owner only.",
    btn_panel: "\u{1F6E0} Admin panel",
    panel_denied: "\u26D4 The admin panel is open to bot admins only.",
    bank_line: "\u{1F3E6} Config bank: {n} known-good \xB7 hit {hit}% \xB7 avg streak {streak}",
    bank_p2: "\u{1F6DF} Pass-2: {r} rescued of {a} attempts",
    bank_src: "\u{1FA7A} Sources: healthy {h} \xB7 suspect {s} \xB7 quarantined {q}",
    /* D10/U3 — invite tiers + weekly summary + run-late */
    tier_bronze: "\u{1F949} Bronze",
    tier_silver: "\u{1F948} Silver",
    tier_gold: "\u{1F947} Gold",
    ref_tier: "\u{1F3C5} Current tier: {tier} \u2014 only {n} more invites to {next}!",
    ref_tier_max: "\u{1F3C5} Current tier: {tier} \u2014 the top tier, nice!",
    wk_title: "\u{1F5D3} Your weekly Ariston recap",
    wk_tried: "\u{1F9EA} You tried {n} configs this week.",
    wk_quota: "\u{1F3AF} Current quota: {q} \xB7 tier: {tier}",
    wk_gold: "\u{1F947} {gold} gold & {alive} alive configs are in the bank right now \u2014 come get the fresh ones!",
    late_run: '\u23F0 "Run is late" \u2014 {min} minutes since the last successful run ({run}). The Actions run likely failed or was skipped.',
    late_recovered: '⏱ «Run late» resolved — runs are back on schedule (last publish: {t}).',
  },
  ru: {
    start_new: "\u{1F451} \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 Ariston!\n\n\u041A\u0430\u0436\u0434\u044B\u0435 30 \u043C\u0438\u043D\u0443\u0442 Ariston \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u044B\u0441\u044F\u0447\u0438 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0438\u0445 \u0434\u0432\u0438\u0436\u043A\u0430\u043C\u0438 xray-core \u0438 sing-box \u0438 \u043E\u0442\u0434\u0430\u0451\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0436\u0438\u0432\u044B\u0435.\n\n\u2B07\uFE0F \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0431\u044B\u0441\u0442\u0440\u0430\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430:",
    pick_lang: "\u{1F310} \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A:",
    pick_isp: "\u{1F4E1} \u041A\u0430\u043A\u043E\u0439 \u0443 \u0432\u0430\u0441 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440?\n\u041B\u0438\u0447\u043D\u0430\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u0444\u0438\u043B\u044C\u0442\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u043E \u043D\u0435\u043C\u0443.",
    pick_client: "\u{1F4F1} \u041A\u0430\u043A\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0432\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0435?\n\u0421\u043F\u0440\u043E\u0448\u0443, \u0447\u0442\u043E\u0431\u044B \u0434\u0430\u0442\u044C \u0442\u043E\u0447\u043D\u0443\u044E \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.",
    setup_done: "\u2705 \u0413\u043E\u0442\u043E\u0432\u043E! \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.\n\n\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \xAB\u{1F3C6} Gold\xBB \u0432 \u043C\u0435\u043D\u044E.",
    menu_title: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432 \u043C\u0435\u043D\u044E:",
    menu_fallback: "\u041D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E \u{1F648} \u0412\u043E\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435\u0441\u044C \u043C\u0435\u043D\u044E:",
    gold_page: "\u{1F3C6} <b>Gold {a}\u2013{b}</b> \u0438\u0437 {n} \u2014 \u043B\u0443\u0447\u0448\u0438\u0435 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043F\u0440\u043E\u0433\u043E\u043D\u0430",
    gold_empty: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0439\u0447\u0430\u0441 \u043F\u0443\u0441\u0442 \u23F3\n\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0443\u0442, \u043A\u043E\u0433\u0434\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D.",
    gold_hint: "\u{1F4A1} \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C: \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u2192 \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
    more: "\u{1F504} \u0415\u0449\u0451 3",
    stats_fail: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u23F3 \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.",
    stats_head: "\u{1F4CA} <b>\u0416\u0438\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u0443\u0441 \u0441\u0435\u0442\u0438</b>",
    last_run: "\u{1F550} \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u043E\u0433\u043E\u043D: {t}",
    sources: "\u{1F4E1} \u0420\u0430\u0431\u043E\u0447\u0438\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432: {ok} \u0438\u0437 {total}",
    unique_n: "\u{1F4E5} \u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432: {n}",
    probed_n: "\u{1F9EA} \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E: {a} | \u2764\uFE0F \u0416\u0438\u0432\u044B\u0445: {b}",
    latency: "\u26A1 \u0417\u0430\u0434\u0435\u0440\u0436\u043A\u0430 p50: {p50}ms | \u0441\u0440\u0435\u0434\u043D\u044F\u044F: {avg}ms",
    sub_title: "\u{1F517} <b>\u0412\u0430\u0448\u0430 \u043B\u0438\u0447\u043D\u0430\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430</b>",
    sub_note: "\u042D\u0442\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0448\u0430 \u2014 \u043D\u0435 \u0434\u0435\u043B\u0438\u0442\u0435\u0441\u044C \u0435\u044E.\n\u041F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u043A\u043B\u0438\u0435\u043D\u0442 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0441\u0432\u0435\u0436\u0438\u0435 \u0436\u0438\u0432\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438, \u043E\u0442\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0443.",
    sub_howto: "\u{1F4E5} \u041A\u0430\u043A \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C:",
    sub_fallback_note: "\u2139\uFE0F \u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430 \u043F\u043E\u043A\u0430 \u043C\u0430\u043B\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432; \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u043F\u043E\u043B\u043D\u044B\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A.",
    sub_open: "\u{1F4E5} \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443",
    help_text: "\u2753 <b>\u0413\u0438\u0434 \u043F\u043E Ariston</b>\n\n/start \u2014 \u0441\u0442\u0430\u0440\u0442 \u0438 \u043C\u0435\u043D\u044E\n/gold \u2014 \u0442\u043E\u043F-3 \u0437\u043E\u043B\u043E\u0442\u044B\u0445\n/best \u2014 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u0431\u0438\u043B\u0435\u0442: \u0441\u0430\u043C\u044B\u0439 \u0431\u044B\u0441\u0442\u0440\u044B\u0439\n/stats \u2014 \u0436\u0438\u0432\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430\n/sub \u2014 \u043B\u0438\u0447\u043D\u0430\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430\n/ref \u2014 \u043F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u044C \u0434\u0440\u0443\u0437\u0435\u0439: \u043A\u0432\u043E\u0442\u0430 \u0434\u043E 20 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432\n/settings \u2014 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430 / \u043A\u043B\u0438\u0435\u043D\u0442\n/lang \u2014 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u044F\u0437\u044B\u043A\n\n\u{1F451} \u041A\u0430\u0436\u0434\u044B\u0435 30 \u043C\u0438\u043D\u0443\u0442: \u0441\u0431\u043E\u0440 \u2192 \u043D\u043E\u0440\u043C\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u2192 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u2192 \u043E\u0446\u0435\u043D\u043A\u0430 \u2192 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F.",
    set_pick: "\u2699\uFE0F \u0427\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C?",
    saved: "\u2705 \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    err_generic: "\u0423\u043F\u0441, \u0447\u0442\u043E-\u0442\u043E \u043F\u043E\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A \u26A0\uFE0F \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0443\u0442\u044C \u043F\u043E\u0437\u0436\u0435.",
    rel_min: "{n} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434",
    rel_hour: "{n} \u0447 \u043D\u0430\u0437\u0430\u0434",
    rel_day: "{n} \u0434\u043D \u043D\u0430\u0437\u0430\u0434",
    btn_gold: "\u{1F3C6} Gold",
    btn_stats: "\u{1F4CA} \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    btn_sub: "\u{1F517} \u041C\u043E\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430",
    btn_settings: "\u2699\uFE0F \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    btn_help: "\u2753 \u041F\u043E\u043C\u043E\u0449\u044C",
    btn_lang: "\u{1F310} \u042F\u0437\u044B\u043A",
    btn_isp: "\u{1F4E1} \u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440",
    btn_client: "\u{1F4F1} \u041A\u043B\u0438\u0435\u043D\u0442",
    btn_menu: "\u21A9\uFE0F \u041C\u0435\u043D\u044E",
    btn_best: "\u26A1 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0431\u0438\u043B\u0435\u0442",
    btn_app: "\u{1F451} \u041F\u0430\u043D\u0435\u043B\u044C",
    best_title: "\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0431\u0438\u043B\u0435\u0442 \u2014 \u0441\u0430\u043C\u044B\u0439 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u0436\u0438\u0432\u043E\u0439 \u043A\u043E\u043D\u0444\u0438\u0433",
    watchtower: "\u{1F514} <b>\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D!</b>\n\n\u{1F947} Gold: {gold}\n\u2764\uFE0F \u0416\u0438\u0432\u044B\u0445: {alive}\n\u26A1 p50: {p50}ms",
    fav_dead: "\u{1F494} <b>\u0412\u0430\u0448 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u043F\u0430\u043B</b>\n\n\u2B50 \u041E\u0434\u043D\u0430 \u0438\u0437 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0439 \u0441\u043E \u0437\u0432\u0435\u0437\u0434\u043E\u0439 \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u0435 \u0442\u0435\u0441\u0442\u044B.\n\u{1F52E} \u0421\u0430\u043C\u0430\u044F \u043F\u043E\u0445\u043E\u0436\u0430\u044F \u0437\u0430\u043C\u0435\u043D\u0430 \u0436\u0434\u0451\u0442 \u0432 \u043C\u0438\u043D\u0438-\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u2014 \u0437\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \u0435\u0451 \u0432 \xABGold\xBB:",
    inline_foot: "\u0441\u0432\u0435\u0436\u0438\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438 \u043A\u0430\u0436\u0434\u044B\u0435 30 \u043C\u0438\u043D \u2192 {bot}",
    inline_none: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430",
    help_inline: "\u0438\u043D\u043B\u0430\u0439\u043D \u0432 \u043B\u044E\u0431\u043E\u043C \u0447\u0430\u0442\u0435: {bot} irancell vless",
    daily_title: "\u{1F451} <b>Ariston \u2014 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0434\u043D\u044F</b>",
    daily_best: "\u26A1 \u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0434\u0435\u043D\u044C:",
    daily_svg: "\u{1F6F0} \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0434\u043D\u044F (SVG)",
    join_wall: "\u{1F514} \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F Ariston, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0441\u0442\u0443\u043F\u0438\u0442\u0435 \u0432 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B.\n\n\u041F\u043E\u0441\u043B\u0435 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u2705 \u042F \u0432\u0441\u0442\u0443\u043F\u0438\u043B\xBB.",
    join_done: "\u2705 \u042F \u0432\u0441\u0442\u0443\u043F\u0438\u043B",
    join_ok: "\u2705 \u0412\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E \u2014 \u0434\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C!",
    join_still: "\u0412\u044B \u0435\u0449\u0451 \u043D\u0435 \u0432\u0441\u0442\u0443\u043F\u0438\u043B\u0438 \u0432 \u043A\u0430\u043D\u0430\u043B \u{1F648}",
    btn_ref: "\u{1F465} \u0420\u0435\u0444\u0435\u0440\u0430\u043B\u044B",
    ref_title: "\u{1F465} <b>\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0439\u0442\u0435 \u0434\u0440\u0443\u0437\u0435\u0439 = \u0431\u043E\u043B\u044C\u0448\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432</b>",
    ref_stat: "\u{1F4C8} \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u0440\u0435\u0444\u0435\u0440\u0430\u043B\u044B: {n}\n\u{1F381} \u0412\u0430\u0448\u0430 \u043A\u0432\u043E\u0442\u0430: {q} \u0438\u0437 {cap} \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432",
    ref_rule: "\u0417\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0434\u0440\u0443\u0433\u0430, \u043F\u0440\u0438\u0448\u0435\u0434\u0448\u0435\u0433\u043E \u043F\u043E \u0432\u0430\u0448\u0435\u0439 \u0441\u0441\u044B\u043B\u043A\u0435, \u0432\u0441\u0442\u0443\u043F\u0438\u0432\u0448\u0435\u0433\u043E \u0432 \u043A\u0430\u043D\u0430\u043B \u0438 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0432\u0448\u0435\u0433\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443:\n\u2022 \u0440\u0435\u0444\u0435\u0440\u0430\u043B\u044B 1\u20132 \u2192 +1 \u043A\u0430\u0436\u0434\u044B\u0439\n\u2022 \u0440\u0435\u0444\u0435\u0440\u0430\u043B\u044B 3\u20135 \u2192 +2 \u043A\u0430\u0436\u0434\u044B\u0439\n\u2022 \u0441 6-\u0433\u043E \u2192 +3 \u043A\u0430\u0436\u0434\u044B\u0439\n\u{1F3AF} \u041B\u0438\u043C\u0438\u0442: 20 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432",
    ref_share: "\u{1F4E4} \u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0441\u0441\u044B\u043B\u043A\u043E\u0439",
    ref_share_text: "\u26A1 \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E, \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u0436\u0434\u044B\u0435 30 \u043C\u0438\u043D\u0443\u0442 \u2014 \u0431\u043E\u0442 Ariston:",
    ref_credited: "\u{1F389} {name} \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u043B\u0441\u044F \u043F\u043E \u0432\u0430\u0448\u0435\u0439 \u0441\u0441\u044B\u043B\u043A\u0435!\n\u{1F381} \u0412\u0430\u0448\u0430 \u043A\u0432\u043E\u0442\u0430: {q} \u0438\u0437 {cap} \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432",
    pick_name: "\u270D\uFE0F \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0438\u043C\u044F \u2014 \u043E\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043D\u0430 \u0432\u0430\u0448\u0438\u0445 \u043B\u0438\u0447\u043D\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u0430\u0445:\n(\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: Ali)",
    name_skip: "\u23ED \u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C",
    name_saved: "\u2705 \u0421\u043F\u0430\u0441\u0438\u0431\u043E, {name}! \u0418\u043C\u044F \u0431\u0443\u0434\u0435\u0442 \u043D\u0430 \u0432\u0430\u0448\u0438\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u0430\u0445.",
    set_name: "\u270D\uFE0F \u0418\u043C\u044F",
    set_rot: "\u{1F501} \u0420\u043E\u0442\u0430\u0446\u0438\u044F: {mode}",
    rot_day: "\u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E",
    rot_run: "\u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D",
    rot_hint: "\u{1F501} \u0420\u043E\u0442\u0430\u0446\u0438\u044F \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430: {mode} \u2014 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0434\u0430\u0441\u0442 \u043D\u043E\u0432\u044B\u0439 \u043D\u0430\u0431\u043E\u0440.",
    name_now: "\u270D\uFE0F \u0418\u043C\u044F: {name}",
    name_hint: "\u270D\uFE0F \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u0438\u043C\u044F (\u0438\u043B\u0438 \xAB\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C\xBB):",
    sub_rot_line: "\u{1F501} \u0420\u043E\u0442\u0430\u0446\u0438\u044F: {mode} \xB7 \u{1F4E6} {n} \u043B\u0438\u0447\u043D\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432",
    sub_mode_line: "\u{1F39B} \u0420\u0435\u0436\u0438\u043C \u0441\u0441\u044B\u043B\u043A\u0438: {mode} \u2014 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0432 \u043C\u0438\u043D\u0438-\u0430\u043F\u043F\u0435 (\u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438)",
    mode_mine: "\u0442\u043E\u043B\u044C\u043A\u043E \u043C\u043E\u0438",
    mode_gold: "\u0442\u043E\u043B\u044C\u043A\u043E \u043B\u0443\u0447\u0448\u0438\u0435",
    mode_mix: "\u0441\u043C\u0435\u0448\u0430\u043D\u043D\u044B\u0439 (\u043B\u0438\u0447\u043D\u044B\u0435 + \u043B\u0443\u0447\u0448\u0438\u0435)",
    digest_title: "\u{1F4CA} <b>Ariston \u2014 \u0436\u0438\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u0443\u0441</b>",
    freq_now: "\u23F1 \u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u043F\u043E\u0441\u0442\u043E\u0432 \u0432 \u043A\u0430\u043D\u0430\u043B: \u043A\u0430\u0436\u0434\u044B\u0435 {n} \u0447\n\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C: <code>/freq 4</code> (1\u201324 \u0447\u0430\u0441\u0430)",
    freq_set: "\u2705 \u0413\u043E\u0442\u043E\u0432\u043E! \u0416\u0438\u0432\u043E\u0439 \u043E\u0442\u0447\u0451\u0442 \u0431\u0443\u0434\u0435\u0442 \u0432 \u043A\u0430\u043D\u0430\u043B\u0435 \u043A\u0430\u0436\u0434\u044B\u0435 {n} \u0447.",
    freq_bad: "\u26A0\uFE0F \u041F\u0440\u0438\u0448\u043B\u0438\u0442\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E 24, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440: <code>/freq 4</code>",
    freq_denied: "\u26D4 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430 \u0431\u043E\u0442\u0430.",
    btn_panel: "\u{1F6E0} \u041F\u0430\u043D\u0435\u043B\u044C \u0430\u0434\u043C\u0438\u043D\u0430",
    panel_denied: "\u26D4 \u041F\u0430\u043D\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D\u0430\u043C \u0431\u043E\u0442\u0430.",
    bank_line: "\u{1F3E6} \u0411\u0430\u043D\u043A \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432: {n} \u043D\u0430\u0434\u0451\u0436\u043D\u044B\u0445 \xB7 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 {hit}% \xB7 \u0441\u0440. \u0441\u0435\u0440\u0438\u044F {streak}",
    bank_p2: "\u{1F6DF} \u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434: {r} \u0441\u043F\u0430\u0441\u0435\u043D\u043E \u0438\u0437 {a}",
    bank_src: "\u{1FA7A} \u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: \u0437\u0434\u043E\u0440\u043E\u0432\u044B\u0445 {h} \xB7 \u043F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 {s} \xB7 \u043A\u0430\u0440\u0430\u043D\u0442\u0438\u043D {q}",
    /* D10/U3 — invite tiers + weekly summary + run-late */
    tier_bronze: "\u{1F949} \u0411\u0440\u043E\u043D\u0437\u0430",
    tier_silver: "\u{1F948} \u0421\u0435\u0440\u0435\u0431\u0440\u043E",
    tier_gold: "\u{1F947} \u0417\u043E\u043B\u043E\u0442\u043E",
    ref_tier: "\u{1F3C5} \u0423\u0440\u043E\u0432\u0435\u043D\u044C: {tier} \u2014 \u0434\u043E {next} \u0432\u0441\u0435\u0433\u043E {n} \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0439!",
    ref_tier_max: "\u{1F3C5} \u0423\u0440\u043E\u0432\u0435\u043D\u044C: {tier} \u2014 \u0432\u044B\u0441\u0448\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C, \u0431\u0440\u0430\u0432\u043E!",
    wk_title: "\u{1F5D3} \u0412\u0430\u0448 \u043D\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043E\u0442\u0447\u0451\u0442 Ariston",
    wk_tried: "\u{1F9EA} \u041D\u0430 \u044D\u0442\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435 \u0432\u044B \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u043B\u0438 {n} \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432.",
    wk_quota: "\u{1F3AF} \u041A\u0432\u043E\u0442\u0430: {q} \xB7 \u0443\u0440\u043E\u0432\u0435\u043D\u044C: {tier}",
    wk_gold: "\u{1F947} \u0412 \u0431\u0430\u043D\u043A\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 {gold} \u0437\u043E\u043B\u043E\u0442\u044B\u0445 \u0438 {alive} \u0436\u0438\u0432\u044B\u0445 \u2014 \u0437\u0430\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u0441\u0432\u0435\u0436\u0438\u0435!",
    late_run: "\u23F0 \xAB\u0417\u0430\u043F\u0443\u0441\u043A \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F\xBB \u2014 {min} \u043C\u0438\u043D\u0443\u0442 \u0441 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0433\u043E\u043D\u0430 ({run}). \u0412\u0435\u0440\u043E\u044F\u0442\u043D\u043E, Actions \u0443\u043F\u0430\u043B \u0438\u043B\u0438 \u0431\u044B\u043B \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D.",
    late_recovered: "⏱ «Запуск задерживается» снято — всё снова по графику, последняя публикация: {t}.",
  },
  tr: {
    start_new: "\u{1F451} Ariston'a ho\u015F geldin!\n\nAriston her 30 dakikada binlerce genel yap\u0131land\u0131rmay\u0131 toplar, xray-core ve sing-box motorlar\u0131yla test eder ve yaln\u0131zca \xE7al\u0131\u015Fanlar\u0131 teslim eder.\n\n\u2B07\uFE0F \xD6nce h\u0131zl\u0131 kurulum:",
    pick_lang: "\u{1F310} Dilini se\xE7:",
    pick_isp: "\u{1F4E1} Hangi internet sa\u011Flay\u0131c\u0131s\u0131n\u0131 kullan\u0131yorsun?\nKi\u015Fisel aboneli\u011Fin ona g\xF6re filtrelenir.",
    pick_client: "\u{1F4F1} Hangi istemciyle ba\u011Flan\u0131yorsun?\nDo\u011Fru i\xE7e aktarma ad\u0131mlar\u0131 i\xE7in soruyorum.",
    setup_done: '\u2705 Haz\u0131r! Tercihlerin kaydedildi.\n\nMen\xFCden "\u{1F3C6} Gold"u dene.',
    menu_title: "Men\xFCden bir \u015Fey se\xE7:",
    menu_fallback: "Bunu anlamad\u0131m \u{1F648} Men\xFCy\xFC kullan:",
    gold_page: "\u{1F3C6} <b>Gold {a}\u2013{b}</b> / {n} \u2014 son \xE7al\u0131\u015Fman\u0131n en iyileri",
    gold_empty: "Alt\u0131n liste \u015Fu an bo\u015F \u23F3\nYeni \xE7al\u0131\u015Fma bitince birka\xE7 dakika i\xE7inde tekrar dene.",
    gold_hint: "\u{1F4A1} Kopyalamak i\xE7in: metne bas\u0131l\u0131 tut \u2192 Kopyala",
    more: "\u{1F504} Sonraki 3",
    stats_fail: "Veriler \u015Fu an eri\u015Filebilir de\u011Fil \u23F3 Birazdan tekrar dene.",
    stats_head: "\u{1F4CA} <b>Canl\u0131 a\u011F durumu</b>",
    last_run: "\u{1F550} Son \xE7al\u0131\u015Fma: {t}",
    sources: "\u{1F4E1} Sa\u011Fl\u0131kl\u0131 kaynak: {total} i\xE7inde {ok}",
    unique_n: "\u{1F4E5} Benzersiz yap\u0131land\u0131rma: {n}",
    probed_n: "\u{1F9EA} Test edilen: {a} | \u2764\uFE0F \xC7al\u0131\u015Fan: {b}",
    latency: "\u26A1 Gecikme p50: {p50}ms | ort: {avg}ms",
    sub_title: "\u{1F517} <b>Ki\u015Fisel aboneli\u011Fin</b>",
    sub_note: "Bu ba\u011Flant\u0131 sadece senin \u2014 kimseyle payla\u015Fma.\n\u0130stemcin her yeniledi\u011Finde, sa\u011Flay\u0131c\u0131na g\xF6re filtrelenmi\u015F en g\xFCncel \xE7al\u0131\u015Fan yap\u0131land\u0131rmalar\u0131 al\u0131rs\u0131n.",
    sub_howto: "\u{1F4E5} \u0130\xE7e aktarma:",
    sub_fallback_note: "\u2139\uFE0F Bu sa\u011Flay\u0131c\u0131 i\xE7in hen\xFCz yeterli yerel yap\u0131land\u0131rma yok; test edilmi\u015F tam liste etkinle\u015Ftirildi.",
    sub_open: "\u{1F4E5} Ba\u011Flant\u0131y\u0131 a\xE7",
    help_text: "\u2753 <b>Ariston rehberi</b>\n\n/start \u2014 ba\u015Flang\u0131\xE7 ve ana men\xFC\n/gold \u2014 ilk 3 alt\u0131n\n/best \u2014 alt\u0131n bilet: en h\u0131zl\u0131\n/stats \u2014 canl\u0131 istatistik\n/sub \u2014 ki\u015Fisel abonelik\n/ref \u2014 arkada\u015F davet et, tavan 20\n/settings \u2014 sa\u011Flay\u0131c\u0131 / istemci de\u011Fi\u015Ftir\n/lang \u2014 dil de\u011Fi\u015Ftir\n\n\u{1F451} Her 30 dakika: topla \u2192 normalize et \u2192 do\u011Frula \u2192 puanla \u2192 yay\u0131nla.",
    set_pick: "\u2699\uFE0F Neyi de\u011Fi\u015Ftireyim?",
    saved: "\u2705 Kaydedildi",
    err_generic: "Hops, bir \u015Feyler ters gitti \u26A0\uFE0F L\xFCtfen birazdan tekrar dene.",
    rel_min: "{n} dk \xF6nce",
    rel_hour: "{n} sa \xF6nce",
    rel_day: "{n} g\xFCn \xF6nce",
    btn_gold: "\u{1F3C6} Gold",
    btn_stats: "\u{1F4CA} \u0130statistik",
    btn_sub: "\u{1F517} Aboneli\u011Fim",
    btn_settings: "\u2699\uFE0F Ayarlar",
    btn_help: "\u2753 Yard\u0131m",
    btn_lang: "\u{1F310} Dil",
    btn_isp: "\u{1F4E1} Sa\u011Flay\u0131c\u0131",
    btn_client: "\u{1F4F1} \u0130stemci",
    btn_menu: "\u21A9\uFE0F Men\xFC",
    btn_best: "\u26A1 Alt\u0131n bilet",
    btn_app: "\u{1F451} Panel",
    best_title: "Alt\u0131n bilet \u2014 en d\xFC\u015F\xFCk gecikmeli \xE7al\u0131\u015Fan yap\u0131land\u0131rma",
    watchtower: "\u{1F514} <b>Yeni \xE7al\u0131\u015Fma tamamland\u0131!</b>\n\n\u{1F947} Gold: {gold}\n\u2764\uFE0F \xC7al\u0131\u015Fan: {alive}\n\u26A1 p50: {p50}ms",
    fav_dead: "\u{1F494} <b>Favorin d\xFC\u015Ft\xFC</b>\n\n\u2B50 Y\u0131ld\u0131zl\u0131 yap\u0131land\u0131rmalar\u0131ndan biri bug\xFCn\xFCn testlerini ge\xE7emedi.\n\u{1F52E} En benzer alternatif mini uygulamada sizi bekliyor \u2014 \u201CGold\u201D b\xF6l\xFCm\xFCnden al\u0131n:",
    inline_foot: "g\xFCncel yap\u0131land\u0131rmalar her 30 dakika \u2192 {bot}",
    inline_none: "Botu a\xE7",
    help_inline: "herhangi bir sohbette inline: {bot} irancell vless",
    daily_title: "\u{1F451} <b>Ariston \u2014 g\xFCn\xFCn kart\u0131</b>",
    daily_best: "\u26A1 G\xFCn\xFCn en iyisi:",
    daily_svg: "\u{1F6F0} G\xFCn\xFCn kart\u0131 (SVG)",
    join_wall: "\u{1F514} Ariston'u kullanmak i\xE7in \xF6nce resm\xEE kanala kat\u0131lman gerekiyor.\n\nKat\u0131ld\u0131ktan sonra \xAB\u2705 Kat\u0131ld\u0131m\xBB d\xFC\u011Fmesine bas.",
    join_done: "\u2705 Kat\u0131ld\u0131m",
    join_ok: "\u2705 \xDCyeli\u011Fin onayland\u0131 \u2014 ho\u015F geldin!",
    join_still: "Hen\xFCz kanala kat\u0131lmad\u0131n \u{1F648}",
    btn_ref: "\u{1F465} Davetler",
    ref_title: "\u{1F465} <b>Arkada\u015F davet et = daha fazla yap\u0131land\u0131rma</b>",
    ref_stat: "\u{1F4C8} Onaylanan davetler: {n}\n\u{1F381} Kotan: {cap} yap\u0131land\u0131rmadan {q}",
    ref_rule: "Linkinle gelen, kanala kat\u0131lan ve kurulumu bitiren her arkada\u015F i\xE7in:\n\u2022 1\u20132. davet \u2192 her biri +1\n\u2022 3\u20135. davet \u2192 her biri +2\n\u2022 6'dan itibaren \u2192 her biri +3\n\u{1F3AF} Tavan: 20 yap\u0131land\u0131rma",
    ref_share: "\u{1F4E4} Davet linkini payla\u015F",
    ref_share_text: "\u26A1 Test edilmi\u015F sa\u011Fl\u0131kl\u0131 yap\u0131land\u0131rmalar, \xFCcretsiz, 30 dakikada bir g\xFCncel \u2014 Ariston botu:",
    ref_credited: "\u{1F389} {name} linkinle kat\u0131ld\u0131!\n\u{1F381} Kotan: {cap} yap\u0131land\u0131rmadan {q}",
    pick_name: "\u270D\uFE0F Ad\u0131n\u0131 yaz \u2014 ki\u015Fisel yap\u0131land\u0131rmalar\u0131nda g\xF6r\xFCnecek:\n(\xF6rn. Ali)",
    name_skip: "\u23ED Atla",
    name_saved: "\u2705 Sa\u011Fol, {name}! Yap\u0131land\u0131rmalar\u0131nda ad\u0131n g\xF6r\xFCnecek.",
    set_name: "\u270D\uFE0F \u0130sim",
    set_rot: "\u{1F501} Rotasyon: {mode}",
    rot_day: "g\xFCnl\xFCk",
    rot_run: "her \xE7al\u0131\u015Fma",
    rot_hint: "\u{1F501} Rotasyon de\u011Fi\u015Fti: {mode} \u2014 bir sonraki istemci yenilemesi yeni set verir.",
    name_now: "\u270D\uFE0F \u0130sim: {name}",
    name_hint: "\u270D\uFE0F Yeni ismi g\xF6nder (veya \xABAtla\xBB):",
    sub_rot_line: "\u{1F501} Rotasyon: {mode} \xB7 \u{1F4E6} {n} ki\u015Fisel se\xE7ki",
    sub_mode_line: "\u{1F39B} Bu ba\u011Flant\u0131n\u0131n modu: {mode} \u2014 mini uygulamadan de\u011Fi\u015Ftirilir (abonelik kart\u0131)",
    mode_mine: "sadece benim",
    mode_gold: "sadece en iyiler",
    mode_mix: "kar\u0131\u015F\u0131k (ki\u015Fisel + en iyiler)",
    digest_title: "\u{1F4CA} <b>Ariston \u2014 canl\u0131 durum</b>",
    freq_now: "\u23F1 Kanal \xF6zet aral\u0131\u011F\u0131: her {n} sa\nDe\u011Fi\u015Ftirmek i\xE7in: <code>/freq 4</code> (1\u201324 saat)",
    freq_set: "\u2705 Tamam! Kanala her {n} saatte bir canl\u0131 \xF6zet d\xFC\u015Fecek.",
    freq_bad: "\u26A0\uFE0F 1 ile 24 aras\u0131nda bir say\u0131 g\xF6nder, \xF6rn.: <code>/freq 4</code>",
    freq_denied: "\u26D4 Bu komut yaln\u0131zca bot sahibine ait.",
    btn_panel: "\u{1F6E0} Y\xF6netim paneli",
    panel_denied: "\u26D4 Y\xF6netim paneli yaln\u0131zca bot y\xF6neticilerine a\xE7\u0131k.",
    bank_line: "\u{1F3E6} Yap\u0131land\u0131rma bankas\u0131: {n} g\xFCvenilir \xB7 isabet {hit}% \xB7 ort. seri {streak}",
    bank_p2: "\u{1F6DF} \u0130kinci tur: {a} denemede {r} kurtar\u0131ld\u0131",
    bank_src: "\u{1FA7A} Kaynaklar: sa\u011Fl\u0131kl\u0131 {h} \xB7 \u015F\xFCpheli {s} \xB7 karantina {q}",
    /* D10/U3 — invite tiers + weekly summary + run-late */
    tier_bronze: "\u{1F949} Bronz",
    tier_silver: "\u{1F948} G\xFCm\xFC\u015F",
    tier_gold: "\u{1F947} Alt\u0131n",
    ref_tier: "\u{1F3C5} Seviye: {tier} \u2014 {next} i\xE7in sadece {n} davet kald\u0131!",
    ref_tier_max: "\u{1F3C5} Seviye: {tier} \u2014 en \xFCst seviye, harika!",
    wk_title: "\u{1F5D3} Haftal\u0131k Ariston \xF6zetin",
    wk_tried: "\u{1F9EA} Bu hafta {n} yap\u0131land\u0131rma denedin.",
    wk_quota: "\u{1F3AF} Kota: {q} \xB7 seviye: {tier}",
    wk_gold: "\u{1F947} Bankada \u015Fu an {gold} alt\u0131n ve {alive} \xE7al\u0131\u015Fan var \u2014 yeniler seni bekliyor!",
    late_run: '\u23F0 "\xC7al\u0131\u015Fma gecikti" \u2014 son ba\u015Far\u0131l\u0131 \xE7al\u0131\u015Fmadan beri {min} dakika ge\xE7ti ({run}). Actions muhtemelen ba\u015Far\u0131s\u0131z oldu veya atland\u0131.',
    late_recovered: '⏱ «Çalışma gecikti» çözüldü — her şey yeniden plana döndü, son yayın: {t}.',
  },
  zh: {
    start_new: "\u{1F451} \u6B22\u8FCE\u4F7F\u7528 Ariston\uFF01\n\nAriston \u6BCF 30 \u5206\u949F\u6536\u96C6\u6570\u5343\u4E2A\u516C\u5171\u914D\u7F6E\uFF0C\u7528 xray-core \u4E0E sing-box \u53CC\u5F15\u64CE\u6D4B\u8BD5\uFF0C\u53EA\u4EA4\u4ED8\u53EF\u7528\u7684\u3002\n\n\u2B07\uFE0F \u5148\u505A\u51E0\u4E2A\u5FEB\u901F\u8BBE\u7F6E\uFF1A",
    pick_lang: "\u{1F310} \u9009\u62E9\u8BED\u8A00\uFF1A",
    pick_isp: "\u{1F4E1} \u4F60\u4F7F\u7528\u54EA\u5BB6\u8FD0\u8425\u5546\uFF1F\n\u4E2A\u4EBA\u8BA2\u9605\u4F1A\u6309\u5B83\u8FC7\u6EE4\u3002",
    pick_client: "\u{1F4F1} \u4F60\u7528\u54EA\u4E2A\u5BA2\u6237\u7AEF\u8FDE\u63A5\uFF1F\n\u95EE\u4F60\u4EE5\u4FBF\u7ED9\u51FA\u51C6\u786E\u7684\u5BFC\u5165\u6B65\u9AA4\u3002",
    setup_done: "\u2705 \u8BBE\u7F6E\u5B8C\u6210\uFF01\n\n\u53BB\u83DC\u5355\u91CC\u8BD5\u8BD5\u300C\u{1F3C6} \u91D1\u724C\u300D\u3002",
    menu_title: "\u4ECE\u83DC\u5355\u4E2D\u9009\u62E9\uFF1A",
    menu_fallback: "\u6211\u6CA1\u770B\u61C2 \u{1F648} \u8BF7\u4F7F\u7528\u83DC\u5355\uFF1A",
    gold_page: "\u{1F3C6} <b>\u91D1\u724C {a}\u2013{b}</b>\uFF0F\u5171 {n} \u2014 \u6700\u65B0\u4E00\u8F6E\u7684\u6700\u4F73",
    gold_empty: "\u91D1\u724C\u5217\u8868\u6682\u65F6\u4E3A\u7A7A \u23F3\n\u7B49\u65B0\u4E00\u8F6E\u8FD0\u884C\u7ED3\u675F\uFF08\u51E0\u5206\u949F\uFF09\u540E\u518D\u6765\u3002",
    gold_hint: "\u{1F4A1} \u590D\u5236\uFF1A\u957F\u6309\u6587\u672C \u2192 \u590D\u5236",
    more: "\u{1F504} \u518D\u6765 3 \u4E2A",
    stats_fail: "\u6570\u636E\u6682\u65F6\u4E0D\u53EF\u7528 \u23F3 \u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    stats_head: "\u{1F4CA} <b>\u7F51\u7EDC\u5B9E\u65F6\u72B6\u6001</b>",
    last_run: "\u{1F550} \u6700\u8FD1\u4E00\u8F6E\uFF1A{t}",
    sources: "\u{1F4E1} \u53EF\u7528\u6E90\uFF1A{ok} / {total}",
    unique_n: "\u{1F4E5} \u53BB\u91CD\u914D\u7F6E\uFF1A{n}",
    probed_n: "\u{1F9EA} \u5DF2\u63A2\u6D4B\uFF1A{a} | \u2764\uFE0F \u53EF\u7528\uFF1A{b}",
    latency: "\u26A1 \u5EF6\u8FDF p50\uFF1A{p50}ms | \u5E73\u5747\uFF1A{avg}ms",
    sub_title: "\u{1F517} <b>\u4F60\u7684\u4E2A\u4EBA\u8BA2\u9605</b>",
    sub_note: "\u6B64\u94FE\u63A5\u4EC5\u5C5E\u4E8E\u4F60\u2014\u2014\u8BF7\u52FF\u5206\u4EAB\u3002\n\u5BA2\u6237\u7AEF\u6BCF\u6B21\u5237\u65B0\u90FD\u4F1A\u62FF\u5230\u6309\u4F60\u7684\u8FD0\u8425\u5546\u8FC7\u6EE4\u7684\u6700\u65B0\u53EF\u7528\u914D\u7F6E\u3002",
    sub_howto: "\u{1F4E5} \u5BFC\u5165\u65B9\u6CD5\uFF1A",
    sub_fallback_note: "\u2139\uFE0F \u8BE5\u8FD0\u8425\u5546\u7684\u672C\u5730\u914D\u7F6E\u8FD8\u4E0D\u591F\uFF1B\u5DF2\u4E3A\u4F60\u542F\u7528\u5B8C\u6574\u5DF2\u6D4B\u8BD5\u5217\u8868\u3002",
    sub_open: "\u{1F4E5} \u6253\u5F00\u94FE\u63A5",
    help_text: "\u2753 <b>Ariston \u6307\u5357</b>\n\n/start \u2014 \u542F\u52A8\u4E0E\u4E3B\u83DC\u5355\n/gold \u2014 \u524D\u4E09\u540D\u91D1\u724C\n/best \u2014 \u91D1\u724C\u7968\uFF1A\u5EF6\u8FDF\u6700\u4F4E\n/stats \u2014 \u6700\u65B0\u4E00\u8F6E\u5B9E\u65F6\u7EDF\u8BA1\n/sub \u2014 \u4E2A\u4EBA\u8BA2\u9605\u94FE\u63A5\n/ref \u2014 \u9080\u8BF7\u597D\u53CB\uFF0C\u914D\u989D\u6700\u9AD8 20\n/settings \u2014 \u66F4\u6362\u8FD0\u8425\u5546 / \u5BA2\u6237\u7AEF\n/lang \u2014 \u66F4\u6362\u8BED\u8A00\n\n\u{1F451} \u6BCF 30 \u5206\u949F\uFF1A\u6536\u96C6 \u2192 \u89C4\u8303\u5316 \u2192 \u9A8C\u8BC1 \u2192 \u8BC4\u5206 \u2192 \u53D1\u5E03\u3002",
    set_pick: "\u2699\uFE0F \u8981\u66F4\u6539\u4EC0\u4E48\uFF1F",
    saved: "\u2705 \u5DF2\u4FDD\u5B58",
    err_generic: "\u54CE\u5440\uFF0C\u51FA\u9519\u4E86 \u26A0\uFE0F \u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    rel_min: "{n} \u5206\u949F\u524D",
    rel_hour: "{n} \u5C0F\u65F6\u524D",
    rel_day: "{n} \u5929\u524D",
    btn_gold: "\u{1F3C6} \u91D1\u724C",
    btn_stats: "\u{1F4CA} \u7EDF\u8BA1",
    btn_sub: "\u{1F517} \u6211\u7684\u8BA2\u9605",
    btn_settings: "\u2699\uFE0F \u8BBE\u7F6E",
    btn_help: "\u2753 \u5E2E\u52A9",
    btn_lang: "\u{1F310} \u8BED\u8A00",
    btn_isp: "\u{1F4E1} \u8FD0\u8425\u5546",
    btn_client: "\u{1F4F1} \u5BA2\u6237\u7AEF",
    btn_menu: "\u21A9\uFE0F \u83DC\u5355",
    btn_best: "\u26A1 \u91D1\u724C\u7968",
    btn_app: "\u{1F451} \u4EEA\u8868\u76D8",
    best_title: "\u91D1\u724C\u7968 \u2014 \u5EF6\u8FDF\u6700\u4F4E\u7684\u53EF\u7528\u914D\u7F6E",
    watchtower: "\u{1F514} <b>\u65B0\u4E00\u8F6E\u8FD0\u884C\u5B8C\u6210\uFF01</b>\n\n\u{1F947} \u91D1\u724C\uFF1A{gold}\n\u2764\uFE0F \u53EF\u7528\uFF1A{alive}\n\u26A1 p50\uFF1A{p50}ms",
    fav_dead: "\u{1F494} <b>\u4F60\u7684\u6536\u85CF\u6389\u961F\u4E86</b>\n\n\u2B50 \u4F60\u6536\u85CF\u7684\u67D0\u4E2A\u914D\u7F6E\u6CA1\u80FD\u901A\u8FC7\u4ECA\u5929\u7684\u6D4B\u8BD5\u3002\n\u{1F52E} \u6700\u76F8\u4F3C\u7684\u66FF\u4EE3\u54C1\u5DF2\u5728\u5C0F\u7A0B\u5E8F\u91CC\u7B49\u7740\u2014\u2014\u53BB\u300C\u91D1\u724C\u300D\u91CC\u9886\u53D6\uFF1A",
    inline_foot: "\u6BCF 30 \u5206\u949F\u66F4\u65B0\u53EF\u7528\u914D\u7F6E \u2192 {bot}",
    inline_none: "\u6253\u5F00\u673A\u5668\u4EBA",
    help_inline: "\u4EFB\u610F\u804A\u5929\u5185\u8054\u4F7F\u7528\uFF1A{bot} irancell vless",
    daily_title: "\u{1F451} <b>Ariston \u6BCF\u65E5\u5361\u7247</b>",
    daily_best: "\u26A1 \u4ECA\u65E5\u6700\u4F73\uFF1A",
    daily_svg: "\u{1F6F0} \u4ECA\u65E5\u5361\u7247 (SVG)",
    join_wall: "\u{1F514} \u4F7F\u7528 Ariston \u524D\u8BF7\u5148\u52A0\u5165\u5B98\u65B9\u9891\u9053\u3002\n\n\u52A0\u5165\u540E\u70B9\u51FB\u300C\u2705 \u5DF2\u52A0\u5165\u300D\u3002",
    join_done: "\u2705 \u5DF2\u52A0\u5165",
    join_ok: "\u2705 \u5DF2\u786E\u8BA4\u52A0\u5165\u2014\u2014\u6B22\u8FCE\uFF01",
    join_still: "\u4F60\u8FD8\u6CA1\u52A0\u5165\u9891\u9053 \u{1F648}",
    btn_ref: "\u{1F465} \u9080\u8BF7",
    ref_title: "\u{1F465} <b>\u9080\u8BF7\u597D\u53CB = \u66F4\u591A\u914D\u7F6E</b>",
    ref_stat: "\u{1F4C8} \u5DF2\u786E\u8BA4\u9080\u8BF7\uFF1A{n}\n\u{1F381} \u4F60\u7684\u914D\u989D\uFF1A{q} / {cap} \u4E2A\u914D\u7F6E",
    ref_rule: "\u6BCF\u4F4D\u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u52A0\u5165\u3001\u8FDB\u5165\u9891\u9053\u5E76\u5B8C\u6210\u8BBE\u7F6E\u7684\u597D\u53CB\uFF1A\n\u2022 \u7B2C 1\u20132 \u4F4D \u2192 \u5404 +1\n\u2022 \u7B2C 3\u20135 \u4F4D \u2192 \u5404 +2\n\u2022 \u7B2C 6 \u4F4D\u8D77 \u2192 \u5404 +3\n\u{1F3AF} \u4E0A\u9650\uFF1A20 \u4E2A\u914D\u7F6E",
    ref_share: "\u{1F4E4} \u5206\u4EAB\u9080\u8BF7\u94FE\u63A5",
    ref_share_text: "\u26A1 \u5F15\u64CE\u5B9E\u6D4B\u7684\u53EF\u7528\u914D\u7F6E\uFF0C\u514D\u8D39\uFF0C\u6BCF 30 \u5206\u949F\u66F4\u65B0\u2014\u2014Ariston \u673A\u5668\u4EBA\uFF1A",
    ref_credited: "\u{1F389} {name} \u901A\u8FC7\u4F60\u7684\u94FE\u63A5\u52A0\u5165\u4E86\uFF01\n\u{1F381} \u4F60\u7684\u914D\u989D\uFF1A{q} / {cap} \u4E2A\u914D\u7F6E",
    pick_name: "\u270D\uFE0F \u8F93\u5165\u4F60\u7684\u540D\u5B57\u2014\u2014\u4F1A\u663E\u793A\u5728\u4F60\u7684\u4E13\u5C5E\u914D\u7F6E\u4E0A\uFF1A\n\uFF08\u4F8B\u5982\uFF1AAli\uFF09",
    name_skip: "\u23ED \u8DF3\u8FC7",
    name_saved: "\u2705 \u8C22\u8C22\uFF0C{name}\uFF01\u4F60\u7684\u914D\u7F6E\u5C06\u5E26\u4E0A\u4F60\u7684\u540D\u5B57\u3002",
    set_name: "\u270D\uFE0F \u540D\u5B57",
    set_rot: "\u{1F501} \u8F6E\u6362\uFF1A{mode}",
    rot_day: "\u6BCF\u5929",
    rot_run: "\u6BCF\u8F6E\u8FD0\u884C",
    rot_hint: "\u{1F501} \u8F6E\u6362\u5DF2\u66F4\u6539\uFF1A{mode}\u2014\u2014\u4E0B\u6B21\u5BA2\u6237\u7AEF\u5237\u65B0\u4F1A\u62FF\u5230\u65B0\u7684\u4E00\u7EC4\u3002",
    name_now: "\u270D\uFE0F \u540D\u5B57\uFF1A{name}",
    name_hint: "\u270D\uFE0F \u53D1\u9001\u65B0\u540D\u5B57\uFF08\u6216\u70B9\u300C\u8DF3\u8FC7\u300D\uFF09\uFF1A",
    sub_rot_line: "\u{1F501} \u8F6E\u6362\uFF1A{mode} \xB7 \u{1F4E6} {n} \u4E2A\u4E13\u5C5E\u914D\u7F6E",
    sub_mode_line: "\u{1F39B} \u6B64\u94FE\u63A5\u6A21\u5F0F\uFF1A{mode} \u2014 \u53EF\u5728\u8FF7\u4F60\u5E94\u7528\uFF08\u8BA2\u9605\u5361\u7247\uFF09\u4E2D\u5207\u6362",
    mode_mine: "\u53EA\u770B\u6211\u7684",
    mode_gold: "\u53EA\u770B\u6700\u4F73",
    mode_mix: "\u6DF7\u5408\uFF08\u4E2A\u4EBA+\u6700\u4F73\uFF09",
    digest_title: "\u{1F4CA} <b>Ariston \u2014 \u5B9E\u65F6\u72B6\u6001</b>",
    freq_now: "\u23F1 \u9891\u9053\u5B9A\u65F6\u64AD\u62A5\u95F4\u9694\uFF1A\u6BCF {n} \u5C0F\u65F6\n\u4FEE\u6539\uFF1A<code>/freq 4</code>\uFF081\u201324 \u5C0F\u65F6\uFF09",
    freq_set: "\u2705 \u597D\u4E86\uFF01\u4EE5\u540E\u6BCF {n} \u5C0F\u65F6\u5411\u9891\u9053\u53D1\u9001\u4E00\u6B21\u5B9E\u65F6\u62A5\u544A\u3002",
    freq_bad: "\u26A0\uFE0F \u8BF7\u53D1\u9001 1\u201324 \u4E4B\u95F4\u7684\u6570\u5B57\uFF0C\u4F8B\u5982\uFF1A<code>/freq 4</code>",
    freq_denied: "\u26D4 \u8BE5\u547D\u4EE4\u4EC5\u9650\u673A\u5668\u4EBA\u6240\u6709\u8005\u4F7F\u7528\u3002",
    btn_panel: "\u{1F6E0} \u7BA1\u7406\u9762\u677F",
    panel_denied: "\u26D4 \u7BA1\u7406\u9762\u677F\u4EC5\u9650\u673A\u5668\u4EBA\u7BA1\u7406\u5458\u4F7F\u7528\u3002",
    bank_line: "\u{1F3E6} \u914D\u7F6E\u94F6\u884C\uFF1A{n} \u4E2A\u4F18\u7B49 \xB7 \u547D\u4E2D {hit}% \xB7 \u5E73\u5747\u8FDE\u51FB {streak} \u8F6E",
    bank_p2: "\u{1F6DF} \u7B2C\u4E8C\u8F6E\uFF1A{a} \u6B21\u5C1D\u8BD5\u6551\u56DE {r} \u4E2A",
    bank_src: "\u{1FA7A} \u6E90\uFF1A\u5065\u5EB7 {h} \xB7 \u53EF\u7591 {s} \xB7 \u9694\u79BB {q}",
    /* D10/U3 — invite tiers + weekly summary + run-late */
    tier_bronze: "\u{1F949} \u9752\u94DC",
    tier_silver: "\u{1F948} \u767D\u94F6",
    tier_gold: "\u{1F947} \u9EC4\u91D1",
    ref_tier: "\u{1F3C5} \u5F53\u524D\u7B49\u7EA7\uFF1A{tier} \u2014 \u518D\u9080\u8BF7 {n} \u4EBA\u5373\u53EF\u5347\u7EA7\u5230 {next}\uFF01",
    ref_tier_max: "\u{1F3C5} \u5F53\u524D\u7B49\u7EA7\uFF1A{tier} \u2014 \u5DF2\u662F\u6700\u9AD8\u7B49\u7EA7\uFF0C\u5389\u5BB3\uFF01",
    wk_title: "\u{1F5D3} \u4F60\u7684 Ariston \u5468\u62A5",
    wk_tried: "\u{1F9EA} \u672C\u5468\u4F60\u5C1D\u8BD5\u4E86 {n} \u4E2A\u914D\u7F6E\u3002",
    wk_quota: "\u{1F3AF} \u5F53\u524D\u914D\u989D\uFF1A{q} \xB7 \u7B49\u7EA7\uFF1A{tier}",
    wk_gold: "\u{1F947} \u94F6\u884C\u73B0\u6709 {gold} \u4E2A\u91D1\u724C\u548C {alive} \u4E2A\u53EF\u7528\u914D\u7F6E \u2014 \u5FEB\u6765\u53D6\u65B0\u9C9C\u7684\uFF01",
    late_run: "\u23F0 \u300C\u8FD0\u884C\u5EF6\u8FDF\u300D\u2014 \u8DDD\u4E0A\u6B21\u6210\u529F\u8FD0\u884C\u5DF2 {min} \u5206\u949F\uFF08{run}\uFF09\u3002Actions \u53EF\u80FD\u5931\u8D25\u6216\u88AB\u8DF3\u8FC7\u3002",
    late_recovered: "⏱ 「运行延迟」已解除 — 一切恢复正常，最后发布: {t}。",
  }
};
function t(lang, key, vars) {
  const d = T[lang] || T.en;
  let s = key in d ? d[key] : T.en[key] || key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split("{" + k + "}").join(String(v));
  return s;
}
__name(t, "t");
var ispName = /* @__PURE__ */ __name((slug, lang) => ISP_META[slug] && (ISP_META[slug][lang] || ISP_META[slug].en) || slug, "ispName");
var clName = /* @__PURE__ */ __name((slug, lang) => CLIENT_META[slug] && (CLIENT_META[slug][lang] || CLIENT_META[slug].en) || slug, "clName");
var esc = /* @__PURE__ */ __name((s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "esc");
var fmt = /* @__PURE__ */ __name((n) => (n ?? 0).toLocaleString("en-US"), "fmt");
function b64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  const CH = 32768;
  for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode(...bytes.subarray(i, i + CH));
  return btoa(bin);
}
__name(b64, "b64");
var toLines = /* @__PURE__ */ __name((txt) => txt ? txt.split("\n").map((s) => s.trim()).filter(Boolean) : [], "toLines");
function relTime(iso, lang) {
  const ms = Date.now() - new Date(iso).getTime();
  if (!isFinite(ms) || ms < 0) return "\u2014";
  const m = Math.max(1, Math.round(ms / 6e4));
  if (m < 60) return t(lang, "rel_min", { n: m });
  const h = Math.round(m / 60);
  if (h < 24) return t(lang, "rel_hour", { n: h });
  return t(lang, "rel_day", { n: Math.round(h / 24) });
}
__name(relTime, "relTime");
async function kvGet(env, key, type = "text") {
  try {
    return await env.KV.get(key, type);
  } catch (_) {
    return null;
  }
}
__name(kvGet, "kvGet");
async function kvPut(env, key, value, ttl) {
  try {
    await env.KV.put(key, value, ttl ? { expirationTtl: ttl } : void 0);
  } catch (_) {
  }
}
__name(kvPut, "kvPut");
async function kvDel(env, key) {
  try {
    await env.KV.delete(key);
  } catch (_) {
  }
}
__name(kvDel, "kvDel");
var tehranDate = /* @__PURE__ */ __name(() => {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date());
  } catch (_) {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
}, "tehranDate");
var fnv = /* @__PURE__ */ __name((s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}, "fnv");
function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a = a + 1831565813 | 0;
    let t2 = Math.imul(a ^ a >>> 15, 1 | a);
    t2 = t2 + Math.imul(t2 ^ t2 >>> 7, 61 | t2) ^ t2;
    return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
  };
}
__name(mulberry32, "mulberry32");
async function getUser(env, chatId) {
  return kvGet(env, "user:" + chatId, "json");
}
__name(getUser, "getUser");
async function saveUser(env, chatId, u) {
  await kvPut(env, "user:" + chatId, JSON.stringify(u));
}
__name(saveUser, "saveUser");
var statsBust = /* @__PURE__ */ __name(() => "?t=" + Math.floor(Date.now() / 12e4), "statsBust");
var runStamp = /* @__PURE__ */ __name((s) => s && (s.published_at || s.generated_at) || "", "runStamp");
async function fetchTextCached(env, name, ttlSec, bust) {
  const key = "file:" + name;
  const hit = await kvGet(env, key, "json");
  if (hit && hit.ts && Date.now() - hit.ts < ttlSec * 1e3 && typeof hit.text === "string" && hit.text !== "") return hit.text;
  const suffix = bust ? statsBust() : "";
  for (const base of [RAW, CDN]) {
    try {
      const r = await fetch(base + name + suffix, {
        headers: { "user-agent": "ariston-bot/1.0 (+https://github.com/" + REPO + ")" },
        cf: { cacheTtl: bust ? 60 : 300, cacheEverything: true }
      });
      if (!r.ok) continue;
      const text = await r.text();
      if (!text || !text.trim()) continue;
      await kvPut(env, key, JSON.stringify({ ts: Date.now(), text }), ttlSec * 2);
      return text;
    } catch (_) {
    }
  }
  return hit && typeof hit.text === "string" ? hit.text : null;
}
__name(fetchTextCached, "fetchTextCached");
var getStats = /* @__PURE__ */ __name(async (env, fresh) => {
  let lastKeptAt = null;
  const keep = /* @__PURE__ */ __name((j) => {
    if (j && j.generated_at) {
      if (j.generated_at !== lastKeptAt) {
        lastKeptAt = j.generated_at;
        kvPut(env, "stats:lastgood", JSON.stringify(j), 7 * 86400);
      }
      return j;
    }
    return null;
  }, "keep");
  if (fresh) {
    try {
      const r = await fetch(RAW + "stats.json" + statsBust(), { headers: { "user-agent": "ariston-bot/1.0 (+https://github.com/" + REPO + ")" }, cf: { cacheTtl: 60 } });
      if (r.ok) {
        const j = keep(await r.json());
        if (j) return j;
      }
    } catch (_) {
    }
  }
  return fetchTextCached(env, "stats.json", STATS_TTL_SEC, true).then((s) => {
    try {
      return s ? keep(JSON.parse(s)) : null;
    } catch (_) {
      return null;
    }
  });
}, "getStats");
async function sha16(s) {
  const base = String(s).split("#")[0];
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(base));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha16, "sha16");
async function verifyInitData(env, initData) {
  try {
    const params = new URLSearchParams(initData || "");
    const hash = params.get("hash");
    if (!hash) return null;
    params.delete("hash");
    params.delete("signature");
    const mkCheck = /* @__PURE__ */ __name((p) => [...p.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k2, v2]) => k2 + "=" + v2).join("\n"), "mkCheck");
    const enc = new TextEncoder();
    const midKey = await crypto.subtle.importKey("raw", enc.encode("WebAppData"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const secret = await crypto.subtle.sign("HMAC", midKey, enc.encode(env.BOT_TOKEN));
    const hmacKey = await crypto.subtle.importKey("raw", secret, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const matches = /* @__PURE__ */ __name(async (p) => {
      const sig2 = await crypto.subtle.sign("HMAC", hmacKey, enc.encode(mkCheck(p)));
      const hex2 = [...new Uint8Array(sig2)].map((b2) => b2.toString(16).padStart(2, "0")).join("");
      return hex2 === hash;
    }, "matches");
    const okA = await matches(params);
    let okB = false;
    if (!okA) {
      const p2 = new URLSearchParams(initData || "");
      p2.delete("hash");
      okB = await matches(p2);
    }
    if (!okA && !okB) return null;
    const user = JSON.parse(params.get("user") || "{}");
    return user && user.id ? user : null;
  } catch (_) {
    return null;
  }
}
__name(verifyInitData, "verifyInitData");
async function getEnrichedGold(env) {
  const rich = await kvGet(env, "rich:gold", "json");
  if (rich && rich.ts && Date.now() - rich.ts < 30 * 60 * 1e3 && Array.isArray(rich.items) && rich.items.length) return rich.items;
  const [goldRaw, resultsRaw] = await Promise.all([
    fetchTextCached(env, "gold.txt", FILE_TTL_SEC),
    fetchTextCached(env, "results.json", 1800)
  ]);
  const lines = toLines(goldRaw);
  if (!lines.length) return [];
  let res = {};
  try {
    res = resultsRaw ? JSON.parse(resultsRaw) : {};
  } catch (_) {
  }
  const items = [];
  for (const uri of lines) {
    const hash = await sha16(uri);
    const r = res[hash] || {};
    items.push({
      uri,
      hash,
      ema: typeof r.ema === "number" ? r.ema : null,
      ok: r.ok || 0,
      fail: r.fail || 0,
      latency_ms: typeof r.latency_ms === "number" ? r.latency_ms : null,
      last_ok: r.last_ok || null
    });
  }
  if (items.length) await kvPut(env, "rich:gold", JSON.stringify({ ts: Date.now(), items }), 3600);
  return items;
}
__name(getEnrichedGold, "getEnrichedGold");
async function feedbackGet(env, hash) {
  return await kvGet(env, "fb:" + hash, "json") || { up: 0, down: 0, users: {} };
}
__name(feedbackGet, "feedbackGet");
async function feedbackSet(env, hash, chatId, vote) {
  const cur = await feedbackGet(env, hash);
  cur.users = cur.users || {};
  cur.users[String(chatId)] = vote;
  const vals = Object.values(cur.users);
  cur.up = vals.filter((v) => v === 1).length;
  cur.down = vals.filter((v) => v === 2).length;
  await kvPut(env, "fb:" + hash, JSON.stringify(cur));
  return { up: cur.up, down: cur.down };
}
__name(feedbackSet, "feedbackSet");
var HIST_CAP = 20;
async function historyGet(env, uid) {
  const h = await kvGet(env, "hist:" + uid, "json");
  return Array.isArray(h) ? h : [];
}
__name(historyGet, "historyGet");
async function historyAdd(env, uid, item) {
  const items = await historyGet(env, uid);
  const clean = items.filter((x) => x && x.h !== item.h);
  clean.unshift({
    h: item.h,
    u: String(item.u || "").slice(0, 600),
    p: String(item.p || "").slice(0, 16),
    l: isFinite(item.l) ? Math.round(Number(item.l)) : null,
    ts: Date.now()
  });
  const next = clean.slice(0, HIST_CAP);
  await kvPut(env, "hist:" + uid, JSON.stringify(next), 180 * 86400);
  return next;
}
__name(historyAdd, "historyAdd");
var CFG_DEFAULT = {
  force_join: true,
  // gate the bot behind official-channel membership
  channel_user: CHANNEL_USER,
  card_enabled: true,
  // daily photo card in the channel
  digest_enabled: true,
  // periodic live digest in the channel (/freq)
  watchtower_enabled: true,
  // per-run alerts to opted-in users
  ref_base: REF_BASE,
  ref_cap: REF_CAP,
  /* D8/P6 — notifications & quiet hours (admin panel, phase 1) */
  watchtower_cap: 20,
  // max watchtower recipients per run (free-plan budget)
  quiet_enabled: false,
  // «ساعات سکوت» — no automated messages in the window
  quiet_start: 2,
  // Tehran local hour, inclusive
  quiet_end: 8,
  // Tehran local hour, exclusive
  admin_ids: [],
  // managed via /setup?admin=<id> and the panel
  /* D10/U3 — Friday personal weekly summary (quiet-hours + per-week guard) */
  weekly_enabled: true
};
function tehranHour() {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date()) * 1;
  } catch (_) {
    return ((/* @__PURE__ */ new Date()).getUTCHours() + 3 + Math.floor(((/* @__PURE__ */ new Date()).getUTCMinutes() + 30) / 60)) % 24;
  }
}
__name(tehranHour, "tehranHour");
/* D12.6 — Tehran wall-clock (fixed +03:30, no DST) for the daily channel post.
   Returns {h, m, day} — day is the Tehran calendar date (YYYY-MM-DD). */
function tehranNow() {
  const td = /* @__PURE__ */ new Date();
  const tt = new Date(td.getTime() + (3 * 60 + 30) * 6e4);
  return { h: tt.getUTCHours(), m: tt.getUTCMinutes(), day: tt.toISOString().slice(0, 10) };
}
__name(tehranNow, "tehranNow");
function inQuietHours(cfg) {
  if (!cfg || cfg.quiet_enabled !== true) return false;
  const h = tehranHour(), a = ((cfg.quiet_start ?? 2) % 24 + 24) % 24, b = ((cfg.quiet_end ?? 8) % 24 + 24) % 24;
  return a === b ? true : a < b ? h >= a && h < b : h >= a || h < b;
}
__name(inQuietHours, "inQuietHours");
async function getCfg(env) {
  const c = await kvGet(env, "cfg:admin", "json");
  return { ...CFG_DEFAULT, ...c && typeof c === "object" ? c : {} };
}
__name(getCfg, "getCfg");
var putCfg = /* @__PURE__ */ __name((env, c) => kvPut(env, "cfg:admin", JSON.stringify(c)), "putCfg");
var PCFG_DEFAULT = {
  bank_ttl_hours: 28,
  pass2_enabled: true,
  pass2_factor: 2,
  suspect_after: 2,
  quarantine_after: 3,
  quarantine_days: 7,
  min_streak_priority: 1,
  rescue_enabled: true,
  rescue_min_streak: 5,
  rescue_max: 1500,
  skip_test: false,
  force_full_scan: false,
  /* D9/G2 — panel phase 2: remark template · sub caps · export selection · smart TTL */
  remark_tpl: "Ariston{-GOLD}-{ping}ms",
  sub_max_lines: 300,
  sub_min_op_lines: 10,
  exports_mihomo: true,
  exports_singbox: true,
  exports_base64: true,
  smart_ttl: true,
  /* D10/G5 — panel phase 3: filters & strictness. Every list is a csv string,
     EMPTY = the feature is off (classic behavior — the fail-safe default). */
  gold_min: 80,
  silver_min: 55,
  strictness: 0,
  proto_allow: "",
  deny_kw: "",
  allow_kw: "",
  geo_allow: "",
  geo_deny: ""
};
var PCFG_RANGE = {
  bank_ttl_hours: [6, 72],
  pass2_factor: [1, 3],
  suspect_after: [1, 10],
  quarantine_after: [2, 20],
  quarantine_days: [1, 30],
  min_streak_priority: [1, 10],
  rescue_min_streak: [2, 20],
  rescue_max: [0, 5e3],
  sub_max_lines: [50, 500],
  sub_min_op_lines: [3, 50],
  gold_min: [50, 95],
  silver_min: [25, 79],
  strictness: [0, 2]
};
var PCFG_BOOLS = ["pass2_enabled", "rescue_enabled", "skip_test", "force_full_scan", "exports_mihomo", "exports_singbox", "exports_base64", "smart_ttl"];
var PCFG_STRINGS = ["remark_tpl"];
var PCFG_CSVS = ["proto_allow", "deny_kw", "allow_kw", "geo_allow", "geo_deny"];
var sanitizeTpl = /* @__PURE__ */ __name((v) => String(v == null ? "" : v).replace(/[#\r\n\t]/g, " ").trim().slice(0, 48), "sanitizeTpl");
var sanitizeCsv = /* @__PURE__ */ __name((v) => {
  const words = String(v == null ? "" : v).toLowerCase().replace(/[^a-z0-9:._*-]/g, " ").split(/\s+/);
  const out = [];
  for (const w of words) if (w && !out.includes(w)) out.push(w);
  return out.join(",").slice(0, 400);
}, "sanitizeCsv");
var boolish = /* @__PURE__ */ __name((v) => v === true || v === 1 || typeof v === "string" && ["1", "true", "yes", "on"].includes(v.toLowerCase()), "boolish");
async function getPipelineCfg(env) {
  const out = { ...PCFG_DEFAULT };
  const c = await kvGet(env, "cfg:pipeline", "json");
  if (c && typeof c === "object") {
    for (const k of Object.keys(PCFG_DEFAULT)) {
      if (!(k in c)) continue;
      if (PCFG_BOOLS.includes(k)) {
        out[k] = boolish(c[k]);
        continue;
      }
      if (PCFG_STRINGS.includes(k)) {
        const s = sanitizeTpl(c[k]);
        if (s.length >= 3 && /[A-Za-z\u0600-\u06FF]/.test(s)) out[k] = s;
        continue;
      }
      if (PCFG_CSVS.includes(k)) {
        out[k] = sanitizeCsv(c[k]);
        continue;
      }
      const n = Number(c[k]);
      const r = PCFG_RANGE[k];
      if (isFinite(n)) out[k] = r ? Math.min(r[1], Math.max(r[0], n)) : n;
    }
  }
  return out;
}
__name(getPipelineCfg, "getPipelineCfg");
var putPipelineCfg = /* @__PURE__ */ __name((env, c) => kvPut(env, "cfg:pipeline", JSON.stringify(c)), "putPipelineCfg");
async function consumePipelineRequest(env) {
  try {
    const pc = await getPipelineCfg(env);
    if (pc.force_full_scan !== true) return;
    const s = await getStats(env, true);
    const req = s && s.pipeline_cfg && s.pipeline_cfg.requested;
    if (!s || !s.generated_at || !req || req.force_full_scan !== true) return;
    await putPipelineCfg(env, { ...pc, force_full_scan: false });
    const last = await kvGet(env, "pcfg:last_full_done");
    if (last === s.generated_at) return;
    await kvPut(env, "pcfg:last_full_done", s.generated_at);
    const cfg = await getCfg(env);
    const owner = await kvGet(env, "meta:owner");
    const ids = [...new Set([...(cfg.admin_ids || []).map(String), owner].filter(Boolean).map(String))];
    for (const id of ids) {
      const u = await getUser(env, id);
      await sendMessage(env, id, "\u{1F6E0} \u2699\uFE0F \u0627\u0633\u06A9\u0646 \u06A9\u0627\u0645\u0644 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u06CC\u0650 \u067E\u0646\u0644 \u062A\u0645\u0627\u0645 \u0634\u062F \u0648 \u062F\u0648\u0631 \u062C\u062F\u06CC\u062F \u0645\u0646\u062A\u0634\u0631 \u0634\u062F.\n\u{1F550} \u062F\u0648\u0631: " + runStamp(s) + "\n\u2705 \u0641\u0644\u06AF \xAB\u0627\u0633\u06A9\u0646 \u06A9\u0627\u0645\u0644 \u062F\u0633\u062A\u06CC\xBB \u0631\u06CC\u0633\u062A \u0634\u062F.").catch(() => null);
    }
  } catch (_) {
  }
}
__name(consumePipelineRequest, "consumePipelineRequest");
async function isAdmin(env, chatId, cfg) {
  const c = cfg || await getCfg(env);
  if ((c.admin_ids || []).map(String).includes(String(chatId))) return true;
  const owner = await kvGet(env, "meta:owner");
  return owner !== null && owner === String(chatId);
}
__name(isAdmin, "isAdmin");
async function isBlocked(env, chatId) {
  try {
    return Boolean(await kvGet(env, "blocked:" + chatId));
  } catch (_) {
    return false;
  }
}
__name(isBlocked, "isBlocked");
async function audit(env, tgUser, act, detail) {
  try {
    const log = await kvGet(env, "audit:log", "json") || [];
    if (!Array.isArray(log)) return;
    log.unshift({
      ts: (/* @__PURE__ */ new Date()).toISOString(),
      id: tgUser && tgUser.id ? tgUser.id : null,
      name: tgUser ? tgUser.first_name || tgUser.username || "" : "",
      act,
      d: String(detail == null ? "" : detail).slice(0, 120)
    });
    await kvPut(env, "audit:log", JSON.stringify(log.slice(0, 100)));
  } catch (_) {
  }
}
__name(audit, "audit");
var TPL_DEFAULT = { watchtower: "", card: "", digest: "", weekly: "" };
async function getTemplates(env) {
  const t2 = await kvGet(env, "cfg:templates", "json");
  const out = { ...TPL_DEFAULT };
  if (t2 && typeof t2 === "object") for (const k of Object.keys(TPL_DEFAULT)) {
    const s = String(t2[k] == null ? "" : t2[k]).slice(0, 900);
    if (s.trim()) out[k] = s;
  }
  return out;
}
__name(getTemplates, "getTemplates");
function renderTpl(tpl, vars) {
  if (!tpl || typeof tpl !== "string" || !tpl.trim()) return null;
  try {
    const out = tpl.replace(/\{([a-z_0-9]+)\}/g, (_, k) => vars && k in vars ? String(vars[k] ?? "") : "").trim();
    return out || null;
  } catch (_) {
    return null;
  }
}
__name(renderTpl, "renderTpl");
function refQuota(refs, cfg) {
  const base = cfg && cfg.ref_base || REF_BASE;
  const cap = cfg && cfg.ref_cap || REF_CAP;
  const bonus = Math.min(refs, 2) + Math.min(Math.max(refs - 2, 0), 3) * 2 + Math.max(refs - 5, 0) * 3;
  return Math.min(cap, base + bonus);
}
__name(refQuota, "refQuota");
function resolveQuota(user, cfg) {
  const ovr = user && user.quota_ovr;
  if (ovr == null || !isFinite(Number(ovr))) return refQuota(user && user.ref_count || 0, cfg);
  return Math.min(50, Math.max(0, Math.round(Number(ovr))));
}
__name(resolveQuota, "resolveQuota");
async function resolveChannel(env, cfg) {
  const user = cfg && cfg.channel_user || CHANNEL_USER;
  let id = await kvGet(env, "meta:channel");
  if (!id) {
    const g = await api(env, "getChat", { chat_id: "@" + user });
    if (g && g.ok && g.result && g.result.id) {
      id = String(g.result.id);
      await kvPut(env, "meta:channel", id);
    }
  }
  return id ? { id, user } : null;
}
__name(resolveChannel, "resolveChannel");
async function isMember(env, chatId, chan) {
  const r = await api(env, "getChatMember", { chat_id: chan.id, user_id: chatId });
  if (!r || !r.ok) return true;
  const st = r.result && r.result.status;
  return MEMBER_OK.has(st);
}
__name(isMember, "isMember");
var MEMBER_OK = /* @__PURE__ */ new Set(["member", "administrator", "creator", "restricted"]);
async function membership(env, chatId, cfg) {
  const key = "mem:" + chatId;
  const hit = await kvGet(env, key);
  if (hit === "in") return true;
  if (hit === "out") return false;
  const chan = await resolveChannel(env, cfg);
  if (!chan) return true;
  const r = await api(env, "getChatMember", { chat_id: chan.id, user_id: chatId });
  if (!r || !r.ok) return true;
  const ok = MEMBER_OK.has(r.result && r.result.status);
  await kvPut(env, key, ok ? "in" : "out", 60);
  return ok;
}
__name(membership, "membership");
async function gateUser(env, chatId, cfg) {
  if (!cfg || cfg.force_join === false) return true;
  if (await isAdmin(env, chatId, cfg)) return true;
  return membership(env, chatId, cfg);
}
__name(gateUser, "gateUser");
async function gateJoin(env, chatId, cfg, lang) {
  if (!cfg.force_join) return true;
  if (await isAdmin(env, chatId, cfg)) return true;
  const chan = await resolveChannel(env, cfg);
  if (!chan) return true;
  if (await membership(env, chatId, cfg)) return true;
  await sendMessage(env, chatId, t(lang, "join_wall"), {
    reply_markup: { inline_keyboard: [
      [{ text: "\u{1F514} @" + chan.user, url: "https://t.me/" + chan.user, style: "primary" }],
      [{ text: t(lang, "join_done"), callback_data: "join:check", style: "success" }]
    ] }
  });
  return false;
}
__name(gateJoin, "gateJoin");
async function creditReferral(env, chatId) {
  const user = await getUser(env, chatId);
  if (!user || !user.ref_by || user.ref_credited) return;
  const refId = String(user.ref_by);
  user.ref_credited = true;
  await saveUser(env, chatId, user);
  if (refId === String(chatId)) return;
  const cfg = await getCfg(env);
  const ru = await getUser(env, refId);
  if (!ru) return;
  ru.ref_count = (ru.ref_count || 0) + 1;
  await saveUser(env, refId, ru);
  const q = refQuota(ru.ref_count, cfg);
  const lang = ru.lang || "fa";
  await sendMessage(env, refId, t(lang, "ref_credited", { name: user.tg || user.name || "\u{1F464}", q, cap: cfg.ref_cap || REF_CAP }));
}
__name(creditReferral, "creditReferral");
var cleanName = /* @__PURE__ */ __name((s) => String(s || "").replace(/[#\r\n<>&|]/g, "").trim().slice(0, 24), "cleanName");
var brandRemark = /* @__PURE__ */ __name((name, ping) => [name ? cleanName(name) : null, BRAND, ping != null && isFinite(ping) ? Math.round(ping) + "ms" : null].filter(Boolean).join("-"), "brandRemark");
function remarkUri(uri, remark) {
  if (!remark || typeof uri !== "string") return uri;
  const base = uri.split("#")[0];
  if (base.startsWith("vmess://")) {
    try {
      const raw = atob(base.slice(8).replace(/-/g, "+").replace(/_/g, "/"));
      const json = JSON.parse(new TextDecoder().decode(Uint8Array.from(raw, (c) => c.charCodeAt(0))));
      json.ps = remark;
      const enc = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(json))));
      return "vmess://" + enc;
    } catch (_) {
      return uri;
    }
  }
  return base + "#" + encodeURIComponent(remark);
}
__name(remarkUri, "remarkUri");
async function getLatencyMap(env) {
  const cached = await kvGet(env, "rich:latmap", "json");
  if (cached && cached.ts && Date.now() - cached.ts < 30 * 60 * 1e3 && cached.map) return cached.map;
  const raw = await fetchTextCached(env, "results.json", 1800);
  let res = {};
  try {
    res = raw ? JSON.parse(raw) : {};
  } catch (_) {
  }
  const map = {};
  for (const [h, r] of Object.entries(res)) if (r && typeof r.latency_ms === "number") map[h] = r.latency_ms;
  if (Object.keys(map).length) await kvPut(env, "rich:latmap", JSON.stringify({ ts: Date.now(), map }), 3600);
  return map;
}
__name(getLatencyMap, "getLatencyMap");
async function getOperatorMap(env) {
  const cached = await kvGet(env, "rich:opmap", "json");
  if (cached && cached.ts && Date.now() - cached.ts < 30 * 60 * 1e3 && cached.map) return cached.map;
  const raw = await fetchTextCached(env, "operators.json", 1800);
  let map = {};
  try {
    map = raw ? JSON.parse(raw) : {};
  } catch (_) {
    map = {};
  }
  if (map && typeof map === "object" && Object.keys(map).length) {
    await kvPut(env, "rich:opmap", JSON.stringify({ ts: Date.now(), map }), 3600);
  }
  return map && typeof map === "object" ? map : {};
}
__name(getOperatorMap, "getOperatorMap");
async function buildPool(env, user, pcfg) {
  let lines = [], usedFallback = false;
  const minOp = Math.max(1, parseInt(pcfg && pcfg.sub_min_op_lines || SUB_MIN_OP_LINES, 10) || SUB_MIN_OP_LINES);
  if (user.isp && user.isp !== "other") {
    lines = toLines(await fetchTextCached(env, "by-operator/" + user.isp + ".txt", FILE_TTL_SEC));
  }
  if (lines.length < minOp) {
    const gold = toLines(await fetchTextCached(env, "gold.txt", FILE_TTL_SEC));
    const silver = toLines(await fetchTextCached(env, "silver.txt", FILE_TTL_SEC));
    lines = [.../* @__PURE__ */ new Set([...gold, ...silver])];
    if (!lines.length) lines = toLines(await fetchTextCached(env, "validated.txt", FILE_TTL_SEC));
    usedFallback = Boolean(user.isp && user.isp !== "other");
  }
  return { lines, usedFallback };
}
__name(buildPool, "buildPool");
async function allocateSub(env, user, chatId) {
  const rot = user.rotation === "run" ? "run" : "day";
  const cfg = await getCfg(env);
  const pcfg = await getPipelineCfg(env);
  const quota = resolveQuota(user, cfg);
  let period;
  if (rot === "run") {
    const s = await getStats(env);
    period = s && s.generated_at || tehranDate();
  } else period = tehranDate();
  const prev = await kvGet(env, "alloc:" + user.token, "json");
  if (prev && prev.period === period && Array.isArray(prev.items) && prev.items.length === quota) {
    return { ...prev, rotation: rot };
  }
  const { lines, usedFallback } = await buildPool(env, user, pcfg);
  if (!lines.length) return null;
  const latmap = await getLatencyMap(env);
  const scored = [];
  for (const uri of lines) {
    const hash = await sha16(uri);
    const ping = latmap[hash] != null ? latmap[hash] : null;
    scored.push({ uri, hash, ping });
  }
  const order = scored.map((_, i) => i);
  order.sort((a, b) => (scored[a].ping ?? 9e9) - (scored[b].ping ?? 9e9));
  const spread = Math.min(50, scored.length);
  const rnd = mulberry32(fnv(String(user.token) + "|" + period));
  const keyed = order.map((idx, rank) => ({ idx, key: rank + Math.floor(rnd() * spread) }));
  keyed.sort((a, b) => a.key - b.key);
  if (chatId != null) {
    const marks = await marksGet(env, chatId);
    if (marks && Object.keys(marks).length) {
      let touched = false;
      for (const k of keyed) {
        const m = marks[scored[k.idx].hash];
        if (m === 1) {
          k.key -= 14;
          touched = true;
        } else if (m === 2) {
          k.key += 14;
          touched = true;
        }
      }
      if (touched) keyed.sort((a, b) => a.key - b.key);
    }
  }
  const items = keyed.slice(0, quota).map((k) => scored[k.idx]);
  const out = { period, rotation: rot, created: (/* @__PURE__ */ new Date()).toISOString(), usedFallback, items };
  await kvPut(env, "alloc:" + user.token, JSON.stringify(out), 172800);
  return out;
}
__name(allocateSub, "allocateSub");
async function marksGet(env, chatId) {
  return await kvGet(env, "fbu:" + chatId, "json") || {};
}
__name(marksGet, "marksGet");
async function markSet(env, chatId, hash, mark) {
  const cur = await marksGet(env, chatId);
  if (mark) cur[hash] = mark;
  else delete cur[hash];
  await kvPut(env, "fbu:" + chatId, JSON.stringify(cur), 604800);
  return cur[hash] || 0;
}
__name(markSet, "markSet");
var FAV_CAP = 50;
async function favsGet(env, uid) {
  const f = await kvGet(env, "fav:" + uid, "json");
  return Array.isArray(f) ? f : [];
}
__name(favsGet, "favsGet");
async function favsSet(env, uid, items) {
  await kvPut(env, "fav:" + uid, JSON.stringify(items), 365 * 86400);
  return items;
}
__name(favsSet, "favsSet");
async function idxAdd(env, chatId) {
  const idx = await kvGet(env, "users:index", "json") || [];
  if (!Array.isArray(idx)) return;
  if (!idx.includes(chatId)) {
    idx.push(chatId);
    await kvPut(env, "users:index", JSON.stringify(idx.slice(-5e3)));
  }
}
__name(idxAdd, "idxAdd");
async function broadcastNewRun(env) {
  const cfg = await getCfg(env);
  if (cfg.watchtower_enabled === false) return;
  if (inQuietHours(cfg)) return;
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring || !s.generated_at) return;
  if (s.validation.skipped) return;
  const last = await kvGet(env, "watch:last_gen");
  if (last === s.generated_at) return;
  await kvPut(env, "watch:last_gen", s.generated_at);
  if (!last) return;
  const origin = await kvGet(env, "meta:origin");
  const cap = Math.min(100, Math.max(1, parseInt(cfg.watchtower_cap, 10) || 20));
  const idx = (await kvGet(env, "users:index", "json") || []).slice(-cap);
  const v = s.validation, p = v.latency_ms || {};
  const tpl = (await getTemplates(env)).watchtower;
  const custom = renderTpl(tpl, { gold: fmt(s.scoring.gold), alive: fmt(v.alive), p50: Math.round(p.p50 || 0) });
  for (const chatId of idx) {
    try {
      if (!await gateUser(env, chatId, cfg)) continue;
      const u = await getUser(env, chatId);
      const lang = u && u.lang || "fa";
      const body = (custom || t(lang, "watchtower", { gold: fmt(s.scoring.gold), alive: fmt(v.alive), p50: Math.round(p.p50 || 0) })) + "\n\u{1F550} " + t(lang, "last_run", { t: relTime(runStamp(s), lang) });
      const rows = [];
      if (origin) rows.push([{ text: "\u{1F451} " + t(lang, "btn_app"), web_app: { url: origin + "/app" } }]);
      rows.push([{ text: t(lang, "btn_gold"), callback_data: "menu:gold" }]);
      await sendMessage(env, chatId, body, { reply_markup: { inline_keyboard: rows } });
    } catch (_) {
    }
  }
}
__name(broadcastNewRun, "broadcastNewRun");
var FAVSCAN_CHUNK = 12;
async function favDeathScan(env) {
  const cfg = await getCfg(env);
  if (inQuietHours(cfg)) return;
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring || s.validation.skipped) return;
  const origin = await kvGet(env, "meta:origin");
  if (!origin) return;
  const gold = await getEnrichedGold(env);
  if (!gold.length) return;
  const goldHashes = new Set(gold.map((g) => g.hash));
  let res = {};
  try {
    res = JSON.parse(await fetchTextCached(env, "results.json", 1800) || "{}") || {};
  } catch (_) {
  }
  const isDead = /* @__PURE__ */ __name((h) => !goldHashes.has(h) && (!res[h] || !res[h].last_ok || Date.now() - Date.parse(res[h].last_ok) > 12 * 36e5), "isDead");
  const idx = await kvGet(env, "users:index", "json") || [];
  const total = idx.length;
  if (!total) return;
  let cursor = parseInt(await kvGet(env, "favscan:cursor") || "0", 10) || 0;
  if (cursor >= total) cursor = 0;
  let sent = 0;
  const end = Math.min(total, cursor + FAVSCAN_CHUNK);
  for (; cursor < end && sent < FAVSCAN_CHUNK; cursor++) {
    const chatId = idx[total - 1 - cursor];
    if (chatId == null) continue;
    try {
      if (await isBlocked(env, chatId)) continue;
      if (!await gateUser(env, chatId, cfg)) continue;
      const favs = await favsGet(env, chatId);
      if (!favs.length) continue;
      const dead = favs.find((f) => f && f.h && isDead(f.h));
      if (!dead) continue;
      const guard = "favdead:" + chatId + ":" + dead.h;
      if (await kvGet(env, guard)) continue;
      const pool = dead.p ? gold.filter((g) => String(g.uri).startsWith(dead.p + "://")) : [];
      const cand = (pool.length ? pool : gold).filter((g) => g.hash !== dead.h).sort((a, b) => (a.latency_ms ?? 9e9) - (b.latency_ms ?? 9e9))[0];
      if (!cand) continue;
      const u = await getUser(env, chatId);
      const lang = u && u.lang || "fa";
      const rows = [];
      if (origin) rows.push([{ text: "\u{1F451} " + t(lang, "btn_app"), web_app: { url: origin + "/app" } }]);
      rows.push([{ text: t(lang, "btn_gold"), callback_data: "menu:gold" }]);
      const lat = cand.latency_ms != null ? Math.round(cand.latency_ms) + "ms" : "\u2014";
      await sendMessage(
        env,
        chatId,
        t(lang, "fav_dead") + "\n\u26A1 " + t(lang, "btn_best") + ": ~" + lat,
        { reply_markup: { inline_keyboard: rows } }
      );
      await kvPut(env, guard, "1", 7 * 86400);
      sent++;
    } catch (_) {
    }
  }
  await kvPut(env, "favscan:cursor", String(cursor >= total ? 0 : cursor), 172800);
}
__name(favDeathScan, "favDeathScan");
async function logErr(env, where, message) {
  try {
    const log = await kvGet(env, "err:log", "json") || [];
    if (!Array.isArray(log)) return;
    log.unshift({ ts: (/* @__PURE__ */ new Date()).toISOString(), w: String(where || "").slice(0, 40), m: String(message || "").slice(0, 220) });
    await kvPut(env, "err:log", JSON.stringify(log.slice(0, 10)), 30 * 86400);
  } catch (_) {
  }
}
__name(logErr, "logErr");
var REF_TIERS = [
  { key: "gold", min: 6 },
  { key: "silver", min: 3 },
  { key: "bronze", min: 0 }
];
function userLevel(refs) {
  const r = Math.max(0, parseInt(refs, 10) || 0);
  const tier = REF_TIERS.find((x) => r >= x.min) || REF_TIERS[2];
  const next = REF_TIERS[REF_TIERS.indexOf(tier) - 1] || null;
  return { key: tier.key, refs: r, next: next ? next.key : null, need: next ? Math.max(0, next.min - r) : 0 };
}
__name(userLevel, "userLevel");
function tehranWeekday() {
  try {
    return new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date());
  } catch (_) {
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][(/* @__PURE__ */ new Date()).getUTCDay()];
  }
}
__name(tehranWeekday, "tehranWeekday");
function isoWeekKey(d) {
  const t2 = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t2.getUTCDay() || 7;
  t2.setUTCDate(t2.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t2.getUTCFullYear(), 0, 1));
  const wk = Math.ceil(((t2 - y0) / 864e5 + 1) / 7);
  return t2.getUTCFullYear() + "-W" + String(wk).padStart(2, "0");
}
__name(isoWeekKey, "isoWeekKey");
var WK_CHUNK = 10;
async function weeklyDigest(env) {
  const cfg = await getCfg(env);
  if (cfg.weekly_enabled === false) return;
  if (inQuietHours(cfg)) return;
  if (tehranWeekday() !== "Fri") return;
  const idx = await kvGet(env, "users:index", "json") || [];
  const total = Array.isArray(idx) ? idx.length : 0;
  if (!total) return;
  const wk = isoWeekKey(/* @__PURE__ */ new Date());
  if (await kvGet(env, "wk:done:" + wk) === "1") return;
  let cursor = parseInt(await kvGet(env, "wk:cursor") || "0", 10) || 0;
  if (cursor >= total) cursor = 0;
  const origin = await kvGet(env, "meta:origin");
  const s = await getStats(env);
  const gold = s && s.scoring ? s.scoring.gold : null;
  const alive = s && s.validation ? s.validation.alive : null;
  let sent = 0;
  const end = Math.min(total, cursor + WK_CHUNK);
  for (; cursor < end && sent < WK_CHUNK; cursor++) {
    const chatId = idx[total - 1 - cursor];
    if (chatId == null) continue;
    try {
      if (await isBlocked(env, chatId)) continue;
      if (!await gateUser(env, chatId, cfg)) continue;
      const guard = "wk:sent:" + chatId + ":" + wk;
      if (await kvGet(env, guard)) continue;
      const u = await getUser(env, chatId);
      const lang = u && u.lang || "fa";
      const hist = await historyGet(env, chatId);
      const marks = await marksGet(env, chatId);
      const cutoff = Date.now() - 7 * 864e5;
      const week = hist.filter((x) => x && x.ts && x.ts >= cutoff);
      const ok = week.filter((x) => marks[x.h] === 1).length;
      const fail = week.filter((x) => marks[x.h] === 2).length;
      const lvl = userLevel(u ? u.ref_count : 0);
      const rows = [];
      if (origin) rows.push([{ text: "\u{1F451} " + t(lang, "btn_app"), web_app: { url: origin + "/app" } }]);
      rows.push([{ text: t(lang, "btn_sub"), callback_data: "menu:sub" }]);
      const custom = renderTpl((await getTemplates(env)).weekly, {
        tried: fmt(week.length),
        ok: fmt(ok),
        fail: fmt(fail),
        quota: fmt(resolveQuota(u, cfg)),
        tier: t(lang, "tier_" + lvl.key),
        gold: gold != null ? fmt(gold) : "\u2014",
        alive: alive != null ? fmt(alive) : "\u2014"
      });
      const msg = custom || [
        t(lang, "wk_title"),
        "",
        t(lang, "wk_tried", { n: fmt(week.length) }),
        "\u2705 " + fmt(ok) + "  \xB7  \u274C " + fmt(fail),
        t(lang, "wk_quota", { q: fmt(resolveQuota(u, cfg)), tier: t(lang, "tier_" + lvl.key) }),
        t(lang, "wk_gold", { gold: gold != null ? fmt(gold) : "\u2014", alive: alive != null ? fmt(alive) : "\u2014" })
      ].join("\n");
      await sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: rows } });
      await kvPut(env, guard, "1", 9 * 86400);
      sent++;
    } catch (_) {
    }
  }
  await kvPut(env, "wk:cursor", String(cursor >= total ? 0 : cursor), 172800);
  if (cursor >= total) await kvPut(env, "wk:done:" + wk, "1", 9 * 86400);
}
__name(weeklyDigest, "weeklyDigest");
async function lateRunCheck(env) {
  const s = await getStats(env);
  const stamp = runStamp(s);
  if (!stamp) return;
  const ageMin = (Date.now() - Date.parse(stamp)) / 6e4;
  /* D12.6 — threshold is admin-tunable (KV alert:late_min, panel:
     اعلان‌ها → آلارم «دورِ دیر», default 45, range 10-720 minutes). */
  const cfgMin = Math.min(720, Math.max(10, parseInt(await kvGet(env, "alert:late_min") || "45", 10) || 45));
  if (!isFinite(ageMin) || ageMin <= cfgMin) {
    /* D12.6 — single-alarm episodes: once the runs catch up, clear the state
       and send ONE short recovery note. No hourly re-alerts — the old code
       re-warned every 60 min during a long outage, which felt like spam. */
    if (await kvGet(env, "late:active")) {
      await kvDel(env, "late:active");
      await kvDel(env, "late:gen");
      await kvDel(env, "late:alert");
      const ids = new Set([
        ...((await getCfg(env)).admin_ids || []).map(String),
        String(await kvGet(env, "meta:owner") || "")
      ].filter(Boolean));
      for (const id of ids) {
        const u = await getUser(env, id);
        const lang = u && u.lang || "fa";
        await sendMessage(env, id, t(lang, "late_recovered", { t: relTime(stamp, lang) })).catch(() => null);
      }
    }
    return;
  }
  /* ONE alarm per stale episode — silence until it recovers. */
  if (await kvGet(env, "late:active")) return;
  const gen = String(stamp);
  const ids = new Set([
    ...((await getCfg(env)).admin_ids || []).map(String),
    String(await kvGet(env, "meta:owner") || "")
  ].filter(Boolean));
  for (const id of ids) {
    const u = await getUser(env, id);
    const lang = u && u.lang || "fa";
    await sendMessage(env, id, t(lang, "late_run", { min: Math.round(ageMin), run: gen.slice(0, 16).replace("T", " ") }) + "\n\u{1F517} github.com/EPODONIOSz/ARISTON/actions").catch(() => null);
  }
  await kvPut(env, "late:active", "1", 172800);
  await kvPut(env, "late:gen", gen, 172800);
  await kvPut(env, "late:alert", (/* @__PURE__ */ new Date()).toISOString(), 172800);
  await logErr(env, "late-run", "stats age " + Math.round(ageMin) + "min (gen " + gen + ")");
}
__name(lateRunCheck, "lateRunCheck");
async function dailyChannelCard(env, force = false) {
  const cfg = await getCfg(env);
  if (cfg.card_enabled === false) return;
  const chan = env.CHANNEL_ID || await kvGet(env, "meta:channel");
  if (!chan) return;
  const now = /* @__PURE__ */ new Date();
  const today = now.toISOString().slice(0, 10);
  /* D12.6 — «daily_time» mode: exactly ONE branded post per Tehran day at the
     hour the admin picked (panel: کانال → زمان پیام روزانه). Replaces the old
     UTC>=9 gate AND the parallel digest cadence — the «two messages a few
     hours apart» bug. Quiet hours are bypassed here: the admin explicitly
     chose the hour. A missed tick (worker down at HH:MM) still sends on the
     next 30-min cron within the same Tehran day — still once per day. */
  const dailyTime = String(await kvGet(env, "ch:daily_time") || "").trim();
  const tn = tehranNow();
  if (dailyTime && /^([01]?\d|2[0-3]):[0-5]\d$/.test(dailyTime)) {
    /* force («پست فوری: کارت») always sends and marks today — the scheduled
       send for today is then naturally suppressed (one post per day). */
    if (!force) {
      if (await kvGet(env, "ch:last_daily_day") === tn.day) return;
      const dp = dailyTime.split(":").map((x) => parseInt(x, 10) || 0);
      if (tn.h * 60 + tn.m < dp[0] * 60 + dp[1]) return;
    }
  } else {
    if (inQuietHours(cfg)) return;
    if (!force) {
      if (await kvGet(env, "card:last") === today) return;
      if (now.getUTCHours() < 9) return;
    }
  }
  const s = await getStats(env, true);
  if (!s || !s.validation || !s.scoring) return;
  if (s.validation.skipped) return;
  const lang = await kvGet(env, "meta:channel_lang") || "fa";
  const v = s.validation, p = v.latency_ms || {};
  const dateStr = (() => {
    try {
      return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Tehran" }).format(now);
    } catch (_) {
      return today;
    }
  })();
  let bestLine = "";
  try {
    const items = await getEnrichedGold(env);
    const scored = items.filter((x) => x.ema !== null);
    const pool = scored.length ? scored : items;
    if (pool.length) {
      const best = [...pool].sort(
        (a, b) => (b.ema || 0) - (a.ema || 0) || (a.latency_ms === null ? 9e9 : a.latency_ms) - (b.latency_ms === null ? 9e9 : b.latency_ms)
      )[0];
      const lat = best.latency_ms !== null ? Math.round(best.latency_ms) + "ms" : "\u2014";
      bestLine = "\n\n" + t(lang, "daily_best") + "\n\u2705 " + (best.ema !== null ? Math.round(best.ema * 100) + "%" : "\u2014") + " \xB7 \u26A1 " + lat + "\n\u{1F451} " + t(lang, "btn_app");
    }
  } catch (_) {
  }
  const origin = await kvGet(env, "meta:origin");
  const bot = await kvGet(env, "meta:bot_username") || null;
  const tplV = {
    date: dateStr,
    gold: fmt(s.scoring.gold),
    alive: fmt(v.alive),
    p50: Math.round(p.p50 || 0),
    last_run: relTime(runStamp(s), lang),
    sources_ok: fmt(s.sources_ok),
    sources_total: fmt(s.sources_total),
    bank_size: s.bank && s.bank.size != null ? fmt(s.bank.size) : "\u2014",
    hit: s.bank && s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014",
    streak: s.bank && s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014"
  };
  const tplMsg = renderTpl((await getTemplates(env)).card, tplV);
  const msg = tplMsg || [
    t(lang, "daily_title"),
    "\u{1F5D3} " + dateStr,
    "",
    "\u{1F947} " + fmt(s.scoring.gold) + "  \xB7  \u2764\uFE0F " + fmt(v.alive) + "  \xB7  \u26A1 " + Math.round(p.p50 || 0) + "ms",
    "\u{1F550} " + t(lang, "last_run", { t: relTime(runStamp(s), lang) }),
    t(lang, "sources", { ok: fmt(s.sources_ok), total: fmt(s.sources_total) }),
    "\u{1F4C8} " + (Object.entries(v.by_protocol_alive || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => esc(k) + " " + fmt(n)).join(" \xB7 ") || "\u2014"),
    /* D7 — config bank line (matches the bank-card artwork on GitHub) */
    ...s.bank && s.bank.size != null ? [
      t(lang, "bank_line", { n: fmt(s.bank.size), hit: s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014", streak: s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014" })
    ] : [],
    bestLine
  ].join("\n");
  const rows = [];
  if (bot) rows.push([
    { text: "\u26A1 " + t(lang, "btn_best"), url: "https://t.me/" + bot + "?start=best", style: "primary" },
    { text: "\u{1F517} " + t(lang, "btn_sub"), url: "https://t.me/" + bot + "?start=sub", style: "success" }
  ]);
  const row2 = [];
  if (origin) row2.push({ text: "\u{1F451} " + t(lang, "btn_app"), url: origin + "/app" });
  if (bot) row2.push({ text: "\u{1F680} @" + bot, url: "https://t.me/" + bot });
  if (row2.length) rows.push(row2);
  let sent = null;
  try {
    const png = await fetchCardPng(env, s) || await renderCardPNG(s);
    sent = await sendPhotoFile(env, chan, png, "ariston-card.png", msg.slice(0, 1024), { reply_markup: { inline_keyboard: rows }, disable_notification: false });
  } catch (e) {
    console.error("card png error", e && e.message);
  }
  if (!sent || !sent.ok) sent = await sendMessage(env, chan, msg, { reply_markup: { inline_keyboard: rows }, disable_notification: false });
  if (sent && sent.ok) {
    await kvPut(env, "card:last", today, 172800);
    if (dailyTime && /^([01]?\d|2[0-3]):[0-5]\d$/.test(dailyTime)) await kvPut(env, "ch:last_daily_day", tn.day, 172800);
  }
}
__name(dailyChannelCard, "dailyChannelCard");
async function channelDigest(env, force = false) {
  const cfg = await getCfg(env);
  if (cfg.digest_enabled === false) return;
  /* D12.6 — in «daily_time» mode the digest cadence merges into the single
     daily card post (same channel, one message at the chosen hour). The
     «پست فوری: گزارش» button (force) and the test preview still send on demand. */
  if (!force && /^([01]?\d|2[0-3]):[0-5]\d$/.test(String(await kvGet(env, "ch:daily_time") || "").trim())) return;
  if (inQuietHours(cfg)) return;
  const chan = env.CHANNEL_ID || await kvGet(env, "meta:channel");
  if (!chan) return;
  const hours = Math.min(24, Math.max(1, parseInt(await kvGet(env, "ch:every_hours") || "6", 10) || 6));
  const last = await kvGet(env, "ch:last_post");
  if (last) {
    const lastMs = Date.parse(last);
    if (isFinite(lastMs) && Date.now() - lastMs < hours * 36e5) return;
  }
  const s = await getStats(env, true);
  if (!s || !s.validation || !s.scoring) return;
  if (s.validation.skipped) return;
  const lang = await kvGet(env, "meta:channel_lang") || "fa";
  const v = s.validation, p = v.latency_ms || {};
  const tplV = {
    gold: fmt(s.scoring.gold),
    alive: fmt(v.alive),
    p50: Math.round(p.p50 || 0),
    sources_ok: fmt(s.sources_ok),
    sources_total: fmt(s.sources_total),
    last_run: relTime(runStamp(s), lang),
    bank_size: s.bank && s.bank.size != null ? fmt(s.bank.size) : "\u2014",
    hit: s.bank && s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014",
    streak: s.bank && s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014"
  };
  const tplMsg = renderTpl((await getTemplates(env)).digest, tplV);
  const msg = tplMsg || [
    t(lang, "digest_title"),
    "\u{1F947} " + fmt(s.scoring.gold) + "  \xB7  \u2764\uFE0F " + fmt(v.alive) + "  \xB7  \u26A1 " + Math.round(p.p50 || 0) + "ms",
    t(lang, "sources", { ok: fmt(s.sources_ok), total: fmt(s.sources_total) }),
    t(lang, "last_run", { t: relTime(runStamp(s), lang) }),
    /* D7 — config bank line */
    ...s.bank && s.bank.size != null ? [
      t(lang, "bank_line", { n: fmt(s.bank.size), hit: s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014", streak: s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014" }),
      t(lang, "bank_src", { h: fmt(s.bank.sources && s.bank.sources.healthy || 0), s: fmt(s.bank.sources && s.bank.sources.suspect || 0), q: fmt(s.bank.sources && s.bank.sources.quarantined || 0) })
    ] : []
  ].join("\n");
  const origin = await kvGet(env, "meta:origin");
  const bot = await kvGet(env, "meta:bot_username") || null;
  const rows = [];
  if (bot) rows.push([
    { text: "\u26A1 " + t(lang, "btn_best"), url: "https://t.me/" + bot + "?start=best", style: "primary" },
    { text: "\u{1F517} " + t(lang, "btn_sub"), url: "https://t.me/" + bot + "?start=sub", style: "success" }
  ]);
  const row2 = [];
  if (origin) row2.push({ text: "\u{1F451} " + t(lang, "btn_app"), url: origin + "/app" });
  if (bot) row2.push({ text: "\u{1F680} @" + bot, url: "https://t.me/" + bot });
  if (row2.length) rows.push(row2);
  const markup = { reply_markup: { inline_keyboard: rows } };
  let sent = null;
  try {
    const png = await fetchCardPng(env, s) || await renderCardPNG(s);
    sent = await sendPhotoFile(env, chan, png, "ariston-card.png", msg.slice(0, 1024), markup);
  } catch (e) {
    console.error("digest png error", e && e.message);
  }
  if (!sent || !sent.ok) sent = await sendMessage(env, chan, msg, markup);
  if (!sent || !sent.ok) return;
  await kvPut(env, "ch:last_post", (/* @__PURE__ */ new Date()).toISOString(), 172800);
}
__name(channelDigest, "channelDigest");
var guessLang = /* @__PURE__ */ __name((code) => {
  const lc = String(code || "").toLowerCase();
  return lc.startsWith("fa") ? "fa" : lc.startsWith("ru") ? "ru" : lc.startsWith("tr") ? "tr" : lc.startsWith("zh") ? "zh" : "en";
}, "guessLang");
var INLINE_OP_WORDS = {
  irancell: ["irancell", "\u0627\u06CC\u0631\u0627\u0646\u0633\u0644"],
  mci: ["mci", "\u0647\u0645\u0631\u0627\u0647 \u0627\u0648\u0644", "hamrah"],
  rightel: ["rightel", "\u0631\u0627\u06CC\u062A\u0644"],
  shatel: ["shatel", "\u0634\u0627\u062A\u0644"],
  asiatech: ["asiatech", "\u0622\u0633\u06CC\u0627\u062A\u06A9"],
  tci: ["tci", "\u0645\u062E\u0627\u0628\u0631\u0627\u062A"]
};
var INLINE_PROTOS = { hysteria2: "hysteria2", vless: "vless", trojan: "trojan", vmess: "vmess", tuic: "tuic", hy2: "hysteria2" };
var hostOf = /* @__PURE__ */ __name((uri) => {
  const h = String(uri).split("://")[1] || "";
  return h.split(/[/?#]/)[0] || h.slice(0, 28) || "config";
}, "hostOf");
async function handleInline(env, iq) {
  const q = String(iq.query || "").trim().toLowerCase();
  const lang = guessLang(iq.from && iq.from.language_code);
  if (!await gateUser(env, iq.from && iq.from.id, await getCfg(env))) {
    return api(env, "answerInlineQuery", { inline_query_id: iq.id, results: [], cache_time: 30 });
  }
  const proto = Object.keys(INLINE_PROTOS).find((p) => q.includes(p)) || null;
  const scheme = proto ? INLINE_PROTOS[proto] : null;
  let op = null;
  for (const [slug, words] of Object.entries(INLINE_OP_WORDS)) {
    if (words.some((w) => q.includes(w))) {
      op = slug;
      break;
    }
  }
  let lines = [];
  if (op) {
    lines = toLines(await fetchTextCached(env, "by-operator/" + op + ".txt", FILE_TTL_SEC));
    if (lines.length < SUB_MIN_OP_LINES) lines = [];
  }
  if (!lines.length) {
    const gold = toLines(await fetchTextCached(env, "gold.txt", FILE_TTL_SEC));
    const silver = toLines(await fetchTextCached(env, "silver.txt", FILE_TTL_SEC));
    lines = [.../* @__PURE__ */ new Set([...gold, ...silver])];
  }
  if (scheme) lines = lines.filter((l) => l.toLowerCase().startsWith(scheme + "://"));
  lines = lines.slice(0, INLINE_MAX);
  const bot = await kvGet(env, "meta:bot_username") || "Ariston_vbot";
  const foot = "\n\n\u26A1 " + t(lang, "inline_foot", { bot: "@" + bot });
  const results = [];
  const seen = /* @__PURE__ */ new Set();
  for (let i = 0; i < lines.length; i++) {
    const uri = lines[i];
    if (seen.has(uri)) continue;
    seen.add(uri);
    const p = (uri.split("://")[0] || "config").toLowerCase();
    const medal = i === 0 ? "\u{1F947}" : i === 1 ? "\u{1F948}" : i === 2 ? "\u{1F949}" : "\u{1F517}";
    const title = medal + " " + p.toUpperCase() + (op ? " \xB7 " + ispName(op, lang) : "") + (scheme && scheme !== proto ? " (hy2)" : "");
    results.push({
      type: "article",
      id: await sha16(uri) + String(i).padStart(2, "0"),
      // unique even for dup lines
      title,
      description: hostOf(uri),
      input_message_content: {
        message_text: medal + " <b>ARISTON</b> \xB7 " + esc(p.toUpperCase()) + (op ? " \xB7 " + esc(ispName(op, lang)) : "") + "\n<code>" + esc(uri) + "</code>" + foot,
        parse_mode: "HTML"
      }
    });
  }
  return api(env, "answerInlineQuery", {
    inline_query_id: iq.id,
    results,
    cache_time: 60,
    is_personal: true,
    ...results.length ? {} : { switch_pm_text: t(lang, "inline_none"), switch_pm_parameter: "start" }
  });
}
__name(handleInline, "handleInline");
async function api(env, method, payload) {
  try {
    const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload || {})
    });
    return await r.json().catch(() => null);
  } catch (_) {
    return null;
  }
}
__name(api, "api");
function sendMessage(env, chatId, text, extra = {}) {
  return api(env, "sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    ...extra
  });
}
__name(sendMessage, "sendMessage");
async function sendPhotoFile(env, chatId, pngBytes, filename, caption, extra = {}) {
  try {
    const fd = new FormData();
    fd.append("chat_id", String(chatId));
    fd.append("photo", new File([pngBytes], filename, { type: "image/png" }));
    fd.append("caption", caption || "");
    fd.append("parse_mode", "HTML");
    if (extra.reply_markup) fd.append("reply_markup", JSON.stringify(extra.reply_markup));
    if (extra.disable_notification) fd.append("disable_notification", "true");
    const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/sendPhoto", { method: "POST", body: fd });
    return await r.json().catch(() => null);
  } catch (_) {
    return null;
  }
}
__name(sendPhotoFile, "sendPhotoFile");
var CARD_PNG_BASES = [
  "https://raw.githubusercontent.com/" + REPO + "/main/assets/card/",
  "https://cdn.jsdelivr.net/gh/" + REPO + "@main/assets/card/"
];
async function cardPngCommitAt(env) {
  const hit = await kvGet(env, "card:commit_at");
  if (hit) return hit;
  try {
    const r = await fetch(
      "https://github.com/" + REPO + "/commits/main/assets/card/card.png.atom",
      { headers: { "user-agent": "ariston-bot/1.0" }, cf: { cacheTtl: 600, cacheEverything: true } }
    );
    if (r.ok) {
      const m = (await r.text()).match(/<updated>([^<]+)<\/updated>/);
      if (m && Date.parse(m[1])) {
        await kvPut(env, "card:commit_at", m[1], 600);
        return m[1];
      }
    }
  } catch (_) {
  }
  return null;
}
__name(cardPngCommitAt, "cardPngCommitAt");
async function fetchCardPng(env, s) {
  if (env && s && runStamp(s)) {
    const commitAt = await cardPngCommitAt(env);
    if (commitAt) {
      const lagMin = (Date.parse(runStamp(s)) - Date.parse(commitAt)) / 6e4;
      if (isFinite(lagMin) && lagMin > 20) return null;
    }
  }
  const bust = Math.floor(Date.now() / 3e5);
  for (const base of CARD_PNG_BASES) {
    try {
      const r = await fetch(base + "card.png?v=" + bust, { cf: { cacheTtl: 300, cacheEverything: true } });
      if (!r.ok) continue;
      const buf = await r.arrayBuffer();
      if (buf && buf.byteLength > 2048) return buf;
    } catch (_) {
    }
  }
  return null;
}
__name(fetchCardPng, "fetchCardPng");
var langKb = /* @__PURE__ */ __name(() => {
  const names = Object.entries(LANG_META).map(([code, label]) => [{ text: label, callback_data: "lang:" + code, style: "primary" }]);
  return { inline_keyboard: [names[0], names[1], names[2]] };
}, "langKb");
function ispKb(lang) {
  const rows = [];
  for (let i = 0; i < ISP_ORDER.length - 1; i += 2) {
    rows.push(ISP_ORDER.slice(i, i + 2).map((s) => ({ text: ispName(s, lang), callback_data: "op:" + s, style: "primary" })));
  }
  rows.push([{ text: ispName("other", lang), callback_data: "op:other", style: "primary" }]);
  rows.push([{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]);
  return { inline_keyboard: rows };
}
__name(ispKb, "ispKb");
function clientKb(lang) {
  const rows = [];
  for (let i = 0; i < CLIENT_ORDER.length - 1; i += 2) {
    rows.push(CLIENT_ORDER.slice(i, i + 2).map((s) => ({ text: clName(s, lang), callback_data: "cl:" + s, style: "primary" })));
  }
  rows.push([{ text: clName("other", lang), callback_data: "cl:other", style: "primary" }]);
  rows.push([{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]);
  return { inline_keyboard: rows };
}
__name(clientKb, "clientKb");
var menuKb = /* @__PURE__ */ __name((lang, origin, chatId) => {
  const rows = [
    [{ text: t(lang, "btn_gold"), callback_data: "menu:gold", style: "primary" }, { text: t(lang, "btn_best"), callback_data: "menu:best", style: "primary" }],
    [{ text: t(lang, "btn_stats"), callback_data: "menu:stats" }, { text: t(lang, "btn_sub"), callback_data: "menu:sub", style: "success" }],
    [{ text: t(lang, "btn_ref"), callback_data: "menu:ref", style: "success" }, { text: t(lang, "btn_settings"), callback_data: "menu:settings" }],
    [{ text: t(lang, "btn_help"), callback_data: "menu:help" }, { text: t(lang, "btn_lang"), callback_data: "menu:lang" }]
  ];
  if (origin) rows.push([{ text: "\u{1F451} " + t(lang, "btn_app"), web_app: { url: origin + "/app" } }]);
  if (chatId === true || chatId != null && chatId !== false && chatId._adm) {
    rows.push([{ text: "\u{1F6E0} " + t(lang, "btn_panel"), callback_data: "menu:panel", style: "primary" }]);
  }
  return { inline_keyboard: rows };
}, "menuKb");
async function menuKbFor(env, chatId, lang, origin) {
  const adm = await isAdmin(env, chatId);
  const kb = menuKb(lang, origin, { _adm: adm });
  return kb.inline_keyboard;
}
__name(menuKbFor, "menuKbFor");
var settingsKb = /* @__PURE__ */ __name((lang, user) => {
  const rotMode = t(lang, user && user.rotation === "run" ? "rot_run" : "rot_day");
  const nameRow = [{ text: t(lang, "name_now", { name: user && user.name || "\u2014" }), callback_data: "set:name" }];
  return {
    inline_keyboard: [
      [{ text: t(lang, "btn_isp"), callback_data: "set:isp", style: "primary" }, { text: t(lang, "btn_client"), callback_data: "set:client", style: "primary" }],
      nameRow,
      [{ text: t(lang, "set_rot", { mode: rotMode }), callback_data: "set:rot" }],
      [{ text: t(lang, "btn_lang"), callback_data: "menu:lang" }],
      [{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]
    ]
  };
}, "settingsKb");
var nameKb = /* @__PURE__ */ __name((lang) => ({
  inline_keyboard: [[{ text: t(lang, "name_skip"), callback_data: "name:skip" }]]
}), "nameKb");
async function askName(env, chatId, lang, hint) {
  return sendMessage(env, chatId, hint || t(lang, "pick_name"), { reply_markup: nameKb(lang) });
}
__name(askName, "askName");
async function sendMenu(env, chatId, lang, text, origin) {
  const kb = await menuKbFor(env, chatId, lang, origin);
  return sendMessage(env, chatId, text || t(lang, "menu_title"), { reply_markup: { inline_keyboard: kb } });
}
__name(sendMenu, "sendMenu");
async function askLang(env, chatId) {
  return sendMessage(env, chatId, t("en", "pick_lang"), { reply_markup: langKb() });
}
__name(askLang, "askLang");
async function askIsp(env, chatId, lang) {
  return sendMessage(env, chatId, t(lang, "pick_isp"), { reply_markup: ispKb(lang) });
}
__name(askIsp, "askIsp");
async function askClient(env, chatId, lang) {
  return sendMessage(env, chatId, t(lang, "pick_client"), { reply_markup: clientKb(lang) });
}
__name(askClient, "askClient");
async function askSettings(env, chatId, lang) {
  const user = await getUser(env, chatId);
  const kb = settingsKb(lang, user);
  if (await isAdmin(env, chatId)) {
    kb.inline_keyboard.splice(kb.inline_keyboard.length - 1, 0, [{ text: t(lang, "btn_panel"), callback_data: "menu:panel" }]);
  }
  return sendMessage(env, chatId, t(lang, "set_pick"), { reply_markup: kb });
}
__name(askSettings, "askSettings");
async function cmdStart(env, chatId, msg, origin) {
  let user = await getUser(env, chatId);
  if (!await kvGet(env, "meta:owner")) await kvPut(env, "meta:owner", String(chatId));
  if (user && user.lang && user.isp && user.client) {
    await idxAdd(env, chatId);
    if (user.name === void 0) {
      user.await = "name";
      await saveUser(env, chatId, user);
      return askName(env, chatId, user.lang);
    }
    const pl = String(msg.text || "").trim().split(/\s+/)[1] || "";
    if (pl === "best") return cmdBest(env, chatId, user.lang, origin);
    if (pl === "sub") return cmdSub(env, chatId, user.lang, origin || "");
    if (pl === "gold") return cmdGold(env, chatId, user.lang, 0);
    return sendMenu(env, chatId, user.lang, null, origin);
  }
  const lc = String(msg.from && msg.from.language_code || "").toLowerCase();
  const guess = lc.startsWith("fa") ? "fa" : lc.startsWith("ru") ? "ru" : lc.startsWith("tr") ? "tr" : lc.startsWith("zh") ? "zh" : lc.startsWith("en") ? "en" : null;
  if (!user) user = { created: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) };
  if (msg.from && msg.from.first_name && !user.tg) user.tg = String(msg.from.first_name).slice(0, 64);
  const refPayload = String(msg.text || "").trim().split(/\s+/)[1] || "";
  const refm = refPayload.match(/^ref(\d{3,20})$/i);
  if (refm && refm[1] !== String(chatId) && !user.ref_by && !user.ref_credited) user.ref_by = refm[1];
  if (guess && !user.lang) user.lang = guess;
  await saveUser(env, chatId, user);
  if (!user.lang) return askLang(env, chatId);
  if (!user.isp) return askIsp(env, chatId, user.lang);
  return askClient(env, chatId, user.lang);
}
__name(cmdStart, "cmdStart");
async function cmdGold(env, chatId, lang, offset) {
  const raw = await fetchTextCached(env, "gold.txt", FILE_TTL_SEC);
  const lines = toLines(raw);
  if (!lines.length) return sendMessage(env, chatId, t(lang, "gold_empty"));
  const total = lines.length;
  const lastPage = Math.floor((total - 1) / 3) * 3;
  const off = Math.max(0, Math.min(offset || 0, lastPage));
  const page = lines.slice(off, off + 3);
  let msg = t(lang, "gold_page", { a: off + 1, b: off + page.length, n: total }) + "\n\n";
  page.forEach((cfg, i) => {
    msg += "<b>#" + (off + i + 1) + "</b>\n<code>" + esc(cfg) + "</code>\n\n";
  });
  msg += t(lang, "gold_hint");
  const rows = [];
  if (off + 3 < total) rows.push([{ text: t(lang, "more"), callback_data: "gold:" + (off + 3), style: "primary" }]);
  rows.push([{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]);
  return sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: rows } });
}
__name(cmdGold, "cmdGold");
async function cmdStats(env, chatId, lang, origin) {
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring) return sendMessage(env, chatId, t(lang, "stats_fail"));
  const v = s.validation, sc = s.scoring, p = v.latency_ms || {};
  const proto = Object.entries(v.by_protocol_alive || {}).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => esc(k) + " " + fmt(n)).join(" \xB7 ");
  const msg = [
    t(lang, "stats_head"),
    "",
    t(lang, "last_run", { t: relTime(runStamp(s), lang) }),
    t(lang, "sources", { ok: fmt(s.sources_ok), total: fmt(s.sources_total) }),
    t(lang, "unique_n", { n: fmt(s.unique) }),
    t(lang, "probed_n", { a: fmt(v.probed), b: fmt(v.alive) }),
    t(lang, "latency", { p50: Math.round(p.p50 || 0), avg: Math.round(p.avg || 0) }),
    "\u{1F4C8} " + (proto || "\u2014"),
    "",
    "\u{1F947} " + fmt(sc.gold) + "   \u{1F948} " + fmt(sc.silver) + "   \u{1F949} " + fmt(sc.bronze),
    "",
    /* D7 — config bank telemetry (engine-tested memory between runs) */
    ...s.bank && s.bank.size != null ? [
      "\u2014",
      t(lang, "bank_line", { n: fmt(s.bank.size), hit: s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014", streak: s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014" }),
      t(lang, "bank_p2", { r: fmt(s.bank.pass2 && s.bank.pass2.rescued || 0), a: fmt(s.bank.pass2 && s.bank.pass2.attempted || 0) }),
      t(lang, "bank_src", { h: fmt(s.bank.sources && s.bank.sources.healthy || 0), s: fmt(s.bank.sources && s.bank.sources.suspect || 0), q: fmt(s.bank.sources && s.bank.sources.quarantined || 0) }),
      ""
    ] : [],
    "\u{1F310} " + PAGES
  ].join("\n");
  return sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: await menuKbFor(env, chatId, lang, origin) } });
}
__name(cmdStats, "cmdStats");
async function cmdSub(env, chatId, lang, origin) {
  let user = await getUser(env, chatId);
  if (!user || !user.isp) return askIsp(env, chatId, lang);
  if (!user.token) {
    user.token = crypto.randomUUID();
    await saveUser(env, chatId, user);
    await kvPut(env, "sub:" + user.token, JSON.stringify({ chat_id: chatId }));
  }
  const url = origin + "/u/" + user.token;
  let note = "";
  if (user.isp !== "other") {
    const opText = await fetchTextCached(env, "by-operator/" + user.isp + ".txt", FILE_TTL_SEC);
    const n = toLines(opText).length;
    if (n < SUB_MIN_OP_LINES) note = "\n\n" + t(lang, "sub_fallback_note");
  }
  const how = HOWTO[user.client] ? HOWTO[user.client][lang] || HOWTO[user.client].en : HOWTO.other[lang] || HOWTO.other.en;
  const clientLine = user.client ? clName(user.client, lang) : "\u2014";
  const rotMode = t(lang, user.rotation === "run" ? "rot_run" : "rot_day");
  const quota = refQuota(user.ref_count || 0, await getCfg(env));
  const subMode = SUB_MODES.includes(user.sub_mode) ? user.sub_mode : "mix";
  const msg = [
    t(lang, "sub_title"),
    "",
    "<code>" + esc(url) + "</code>",
    "",
    t(lang, "sub_note"),
    "",
    t(lang, "sub_mode_line", { mode: t(lang, "mode_" + subMode) }),
    t(lang, "sub_rot_line", { mode: rotMode, n: quota }),
    "\u{1F4E1} " + ispName(user.isp, lang) + " \xB7 \u{1F4F1} " + clientLine + (user.name ? " \xB7 \u270D\uFE0F " + esc(cleanName(user.name)) : ""),
    note,
    "",
    t(lang, "ref_stat", { n: user.ref_count || 0, q: quota, cap: (await getCfg(env)).ref_cap || REF_CAP }),
    "",
    t(lang, "sub_howto"),
    how,
    "",
    "\u2699\uFE0F " + t(lang, "set_rot", { mode: rotMode }) + " \xB7 " + t(lang, "set_name")
  ].join("\n");
  return sendMessage(env, chatId, msg, {
    reply_markup: { inline_keyboard: [[{ text: t(lang, "sub_open"), url, style: "success" }], [{ text: t(lang, "btn_ref"), callback_data: "menu:ref", style: "success" }], [{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]] }
  });
}
__name(cmdSub, "cmdSub");
async function cmdRef(env, chatId, lang, origin) {
  const cfg = await getCfg(env);
  const user = await getUser(env, chatId) || {};
  const bot = await kvGet(env, "meta:bot_username") || "Ariston_vbot";
  const link = "https://t.me/" + bot + "?start=ref" + chatId;
  const refs = user.ref_count || 0;
  const lvl = userLevel(refs);
  const tierLine = lvl.next ? "\n" + t(lang, "ref_tier", { tier: t(lang, "tier_" + lvl.key), next: t(lang, "tier_" + lvl.next), n: fmt(lvl.need) }) : "\n" + t(lang, "ref_tier_max", { tier: t(lang, "tier_gold") });
  const msg = [
    t(lang, "ref_title"),
    "",
    "<code>" + esc(link) + "</code>",
    "",
    t(lang, "ref_stat", { n: refs, q: refQuota(refs, cfg), cap: cfg.ref_cap || REF_CAP }),
    tierLine,
    "",
    t(lang, "ref_rule")
  ].join("\n");
  const share = "https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(t(lang, "ref_share_text"));
  return sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: [
    [{ text: t(lang, "ref_share"), url: share, style: "primary" }],
    [{ text: t(lang, "btn_menu"), callback_data: "menu:main" }]
  ] } });
}
__name(cmdRef, "cmdRef");
async function cmdHelp(env, chatId, lang, origin) {
  const bot = await kvGet(env, "meta:bot_username");
  let msg = t(lang, "help_text");
  if (bot) msg += "\n\n\u{1F50E} " + t(lang, "help_inline", { bot: "@" + bot });
  if (origin) msg += "\n\u{1F6E0} API: " + origin + "/api";
  return sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: await menuKbFor(env, chatId, lang, origin) } });
}
__name(cmdHelp, "cmdHelp");
async function cmdFreq(env, chatId, lang, argText) {
  const owner = await kvGet(env, "meta:owner");
  if (!owner) {
    const idx = await kvGet(env, "users:index", "json") || [];
    if (idx.includes(chatId)) await kvPut(env, "meta:owner", String(chatId));
  } else if (owner !== String(chatId)) {
    return sendMessage(env, chatId, t(lang, "freq_denied"));
  }
  const n = parseInt(String(argText || "").trim(), 10);
  if (!n) {
    const cur = Math.min(24, Math.max(1, parseInt(await kvGet(env, "ch:every_hours") || "6", 10) || 6));
    return sendMessage(env, chatId, t(lang, "freq_now", { n: cur }));
  }
  if (n < 1 || n > 24) return sendMessage(env, chatId, t(lang, "freq_bad"));
  await kvPut(env, "ch:every_hours", String(n));
  await kvDel(env, "ch:last_post");
  return sendMessage(env, chatId, t(lang, "freq_set", { n }));
}
__name(cmdFreq, "cmdFreq");
async function cmdPanel(env, chatId, lang, origin) {
  if (!await isAdmin(env, chatId)) return sendMessage(env, chatId, t(lang, "panel_denied") + "\n\n\u{1FAAA} ID: " + chatId);
  if (!origin) return sendMessage(env, chatId, t(lang, "err_generic"));
  return sendMessage(env, chatId, t(lang, "btn_panel") + "\n\n" + t(lang, "menu_title"), {
    reply_markup: { inline_keyboard: [[{ text: "\u{1F6E0} " + t(lang, "btn_panel"), web_app: { url: origin + "/panel" } }]] }
  });
}
__name(cmdPanel, "cmdPanel");
async function cmdBest(env, chatId, lang, origin) {
  const items = await getEnrichedGold(env);
  if (!items.length) return sendMessage(env, chatId, t(lang, "gold_empty"));
  const scored = items.filter((x) => x.ema !== null);
  const pool = scored.length ? scored : items;
  const best = [...pool].sort(
    (a, b) => (b.ema || 0) - (a.ema || 0) || (a.latency_ms === null ? 9e9 : a.latency_ms) - (b.latency_ms === null ? 9e9 : b.latency_ms)
  )[0];
  const ema = best.ema !== null ? Math.round(best.ema * 100) + "%" : "\u2014";
  const lat = best.latency_ms !== null ? Math.round(best.latency_ms) + "ms" : "\u2014";
  const msg = [
    "<b>" + esc(t(lang, "best_title")) + "</b>",
    "",
    "<code>" + esc(best.uri) + "</code>",
    "",
    "\u2705 " + ema + "  \xB7  \u26A1 " + lat + "  \xB7  \u2714 " + (best.ok || 0) + " / \u2718 " + (best.fail || 0)
  ].join("\n");
  return sendMessage(env, chatId, msg, { reply_markup: { inline_keyboard: await menuKbFor(env, chatId, lang, origin) } });
}
__name(cmdBest, "cmdBest");
async function handleUpdate(env, update, origin) {
  const blkId = update.message && update.message.chat && update.message.chat.id || update.callback_query && update.callback_query.message && update.callback_query.message.chat && update.callback_query.message.chat.id || update.inline_query && update.inline_query.from && update.inline_query.from.id;
  if (blkId != null && await isBlocked(env, blkId)) return;
  const iq = update.inline_query;
  if (iq) {
    try {
      return await handleInline(env, iq);
    } catch (e) {
      console.error("inline error", e && e.message);
      return api(env, "answerInlineQuery", { inline_query_id: iq.id, results: [], cache_time: 5 });
    }
  }
  const msg = update.message;
  if (msg && msg.text && msg.chat) {
    const chatId = msg.chat.id;
    const cmd = msg.text.trim().split(/[\s@]/)[0].toLowerCase();
    const user = await getUser(env, chatId);
    const lang = user && user.lang || "fa";
    try {
      if (msg.chat.type === "private" && !await gateJoin(env, chatId, await getCfg(env), lang)) return;
      if (user && user.await === "name" && !msg.text.startsWith("/")) {
        const name = cleanName(msg.text.trim());
        delete user.await;
        if (name) {
          user.name = name;
          await saveUser(env, chatId, user);
          await creditReferral(env, chatId);
          return sendMenu(env, chatId, lang, t(lang, "name_saved", { name: esc(name) }), origin || "");
        }
        await saveUser(env, chatId, user);
        return askName(env, chatId, lang);
      }
      switch (cmd) {
        case "/start":
          return await cmdStart(env, chatId, msg, origin);
        case "/gold":
          return await cmdGold(env, chatId, lang, 0);
        case "/best":
          return await cmdBest(env, chatId, lang, origin);
        case "/stats":
          return await cmdStats(env, chatId, lang, origin);
        case "/sub":
          return await cmdSub(env, chatId, lang, origin || "");
        case "/ref":
          return await cmdRef(env, chatId, lang, origin);
        case "/help":
          return await cmdHelp(env, chatId, lang, origin);
        case "/lang":
          return await askLang(env, chatId);
        case "/settings":
          return await askSettings(env, chatId, lang);
        case "/panel":
          return await cmdPanel(env, chatId, lang, origin);
        case "/freq":
          return await cmdFreq(env, chatId, lang, msg.text.trim().split(/\s+/).slice(1).join(" "));
        default:
          return await sendMenu(env, chatId, lang, t(lang, "menu_fallback"), origin);
      }
    } catch (e) {
      console.error("command failed", cmd, e && e.message);
      return sendMessage(env, chatId, t(lang, "err_generic"));
    }
  }
  const cb = update.callback_query;
  if (cb && cb.data) {
    const chatId = cb.message && cb.message.chat && cb.message.chat.id;
    if (!chatId) {
      await api(env, "answerCallbackQuery", { callback_query_id: cb.id });
      return;
    }
    const [head, arg] = String(cb.data).split(":");
    const cbUser = await getUser(env, chatId);
    const lang = cbUser && cbUser.lang || "fa";
    try {
      if (head === "join") {
        const cfg = await getCfg(env);
        const chan = await resolveChannel(env, cfg);
        const ok = Boolean(chan) && await isMember(env, chatId, chan);
        await api(env, "answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, ok ? "join_ok" : "join_still") });
        if (ok) await kvDel(env, "mem:" + chatId);
        if (ok) {
          if (cbUser && cbUser.lang && cbUser.isp && cbUser.client) {
            if (cbUser.name === void 0) {
              cbUser.await = "name";
              await saveUser(env, chatId, cbUser);
              return askName(env, chatId, lang);
            }
            await sendMenu(env, chatId, lang, null, origin);
          } else if (!cbUser || !cbUser.lang) await askLang(env, chatId);
          else if (!cbUser.isp) await askIsp(env, chatId, cbUser.lang);
          else await askClient(env, chatId, cbUser.lang);
        }
        return;
      }
      await api(env, "answerCallbackQuery", { callback_query_id: cb.id });
      if (cb.message.chat.type === "private" && !await gateJoin(env, chatId, await getCfg(env), lang)) return;
      switch (head) {
        case "lang": {
          let user = await getUser(env, chatId) || { created: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) };
          user.lang = arg;
          await saveUser(env, chatId, user);
          if (user.isp) return sendMenu(env, chatId, arg, t(arg, "saved"), origin);
          return askIsp(env, chatId, arg);
        }
        case "op": {
          const user = await getUser(env, chatId);
          if (!user) return;
          const ispChanged = user.isp !== arg;
          user.isp = arg;
          await saveUser(env, chatId, user);
          if (ispChanged && user.token) await kvDel(env, "alloc:" + user.token);
          if (user.client) return sendMenu(env, chatId, user.lang || "fa", t(user.lang || "fa", "saved"), origin);
          return askClient(env, chatId, user.lang || "fa");
        }
        case "cl": {
          const user = await getUser(env, chatId);
          if (!user) return;
          user.client = arg;
          await saveUser(env, chatId, user);
          await idxAdd(env, chatId);
          if (!user.name) return askName(env, chatId, user.lang || "fa");
          await creditReferral(env, chatId);
          return sendMenu(env, chatId, user.lang || "fa", t(user.lang || "fa", "setup_done"), origin);
        }
        case "name": {
          const user = await getUser(env, chatId);
          if (!user) return;
          delete user.await;
          user.name = user.name || "";
          await saveUser(env, chatId, user);
          await creditReferral(env, chatId);
          const lg = user.lang || "fa";
          if (user.isp && user.client) return sendMenu(env, chatId, lg, t(lg, "setup_done"), origin);
          if (!user.isp) return askIsp(env, chatId, lg);
          return askClient(env, chatId, lg);
        }
        case "menu": {
          const user = await getUser(env, chatId);
          const lang2 = user && user.lang || "fa";
          switch (arg) {
            case "gold":
              return cmdGold(env, chatId, lang2, 0);
            case "best":
              return cmdBest(env, chatId, lang2, origin);
            case "stats":
              return cmdStats(env, chatId, lang2, origin);
            case "sub":
              return cmdSub(env, chatId, lang2, origin || "");
            case "ref":
              return cmdRef(env, chatId, lang2, origin);
            case "settings":
              return askSettings(env, chatId, lang2);
            case "panel":
              return cmdPanel(env, chatId, lang2, origin);
            case "help":
              return cmdHelp(env, chatId, lang2, origin);
            case "lang":
              return askLang(env, chatId);
            default:
              return sendMenu(env, chatId, lang2, null, origin);
          }
        }
        case "gold":
          return cmdGold(env, chatId, (await getUser(env, chatId) || {}).lang || "fa", parseInt(arg, 10) || 0);
        case "set": {
          const user = await getUser(env, chatId);
          const lang2 = user && user.lang || "fa";
          if (arg === "isp") return askIsp(env, chatId, lang2);
          if (arg === "client") return askClient(env, chatId, lang2);
          if (arg === "name") {
            if (user) {
              user.await = "name";
              await saveUser(env, chatId, user);
            }
            return askName(env, chatId, lang2, t(lang2, "name_hint"));
          }
          if (arg === "rot") {
            if (!user) return;
            user.rotation = user.rotation === "run" ? "day" : "run";
            await saveUser(env, chatId, user);
            if (user.token) await kvDel(env, "alloc:" + user.token);
            const mode = t(lang2, user.rotation === "run" ? "rot_run" : "rot_day");
            return sendMenu(env, chatId, lang2, t(lang2, "rot_hint", { mode }), origin);
          }
          return;
        }
        default:
          return;
      }
    } catch (e) {
      console.error("callback failed", cb.data, e && e.message);
      return sendMessage(env, chatId, t("fa", "err_generic"));
    }
  }
}
__name(handleUpdate, "handleUpdate");
var SUB_MODES = ["mine", "gold", "mix"];
async function buildSubscription(env, token, modeParam) {
  const rec = await kvGet(env, "sub:" + token, "json");
  if (!rec || !rec.chat_id) return null;
  const user = await getUser(env, rec.chat_id);
  if (!user) return null;
  if (!await gateUser(env, rec.chat_id, await getCfg(env))) return null;
  const lang = user.lang || "fa";
  const pcfg = await getPipelineCfg(env);
  const quota = resolveQuota(user, await getCfg(env));
  const maxLines = Math.min(quota, Math.max(10, parseInt(pcfg.sub_max_lines, 10) || SUB_MAX_LINES));
  const mode = SUB_MODES.includes(modeParam) ? modeParam : SUB_MODES.includes(user.sub_mode) ? user.sub_mode : "mix";
  const name = cleanName(user.name);
  const mkHeader = /* @__PURE__ */ __name((title2) => [
    "#profile-title: " + title2,
    "#profile-update-interval: 12",
    "#profile-web-page-url: " + PAGES
  ].join("\n"), "mkHeader");
  const goldOnly = /* @__PURE__ */ __name(async () => {
    const gold = toLines(await fetchTextCached(env, "gold.txt", FILE_TTL_SEC)).slice(0, maxLines);
    if (!gold.length) return null;
    const title2 = "ARISTON \u2B50 GOLD";
    return { body: b64(mkHeader(title2) + "\n" + gold.join("\n")), title: title2, count: gold.length, mode };
  }, "goldOnly");
  if (mode === "gold") return goldOnly();
  const alloc = await allocateSub(env, user, rec.chat_id);
  if (!alloc || !alloc.items || !alloc.items.length) {
    if (mode === "mine") return null;
    return goldOnly();
  }
  const title = "ARISTON " + (alloc.usedFallback ? "\u2B50" : "\u26A1") + " " + ispName(user.isp || "other", lang);
  const lines = alloc.items.map((it) => remarkUri(it.uri, brandRemark(name, it.ping)));
  let count = lines.length;
  if (mode === "mix") {
    const seen = new Set(lines.map((l) => l.split("#")[0]));
    for (const g of toLines(await fetchTextCached(env, "gold.txt", FILE_TTL_SEC))) {
      if (count >= maxLines) break;
      const base = g.split("#")[0];
      if (!base || seen.has(base)) continue;
      seen.add(base);
      lines.push(g);
      count++;
    }
  }
  return { body: b64(mkHeader(title) + "\n" + lines.join("\n")), title, count, mode };
}
__name(buildSubscription, "buildSubscription");
var EMBLEM_SVG = `<svg viewBox="0 0 1254 1254" width="330" height="330" xmlns="http://www.w3.org/2000/svg" aria-label="ARISTON">
  <rect width="1254" height="1254" fill="#14110C"/>
  <g>
    <path fill="#E8C872" d="M627 253 L608 362 L513 455 L537 519 L341 735 Z"/>
    <path fill="#E8C872" d="M627 253 L646 362 L741 455 L717 519 L913 735 Z"/>
    <path fill="#B87333" d="M513 455 L627 396 L741 455 L710 486 L627 444 L549 486 Z"/>
    <path fill="#C0C6CC" d="M554 508 L627 472 L700 508 L678 540 L627 513 L576 540 Z"/>
    <path fill="#C9A24A" d="M582 559 L627 541 L672 559 L627 644 Z"/>
    <path fill="#E8C872" d="M624 644 H630 V675 H624 Z"/>
    <circle cx="627" cy="693" r="19" fill="#E8C872"/>
  </g>
  <g fill="#F3ECDD" font-family="Cinzel, 'Times New Roman', Georgia, serif" font-size="86" letter-spacing="26" text-anchor="middle">
    <text x="646" y="864">ARISTON</text>
  </g>
  <g>
    <path fill="#E8C872" d="M397 940 L567 936 L567 944 Z"/>
    <path fill="#E8C872" d="M857 940 L687 936 L687 944 Z"/>
    <path d="M590 916 H659 V965 H590 V940 H636 V951 H612 V929 H647 V941 H624" fill="none" stroke="#E8C872" stroke-width="6"/>
  </g>
</svg>`;
function landingPage(botUsername) {
  const btn = botUsername ? '<a class="btn" href="https://t.me/' + botUsername + '">OPEN BOT \u2192</a>' : '<span class="soon">BOT COMING SOON</span>';
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ARISTON \u26A1 Bot</title><style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#14110C;color:#F3ECDD;text-align:center;font-family:Cinzel,Georgia,"Times New Roman",serif}.m{letter-spacing:.42em;text-indent:.42em;font-size:clamp(18px,4.5vw,26px);margin:6px 0 2px}.s{font-family:ui-monospace,Menlo,Consolas,monospace;color:#8d8262;font-size:11px;letter-spacing:.14em}a.btn,span.soon{display:inline-block;margin-top:24px;padding:12px 26px;border:1px solid rgba(232,200,114,.45);border-radius:999px;color:#E8C872;text-decoration:none;letter-spacing:.16em;font-size:13px}span.soon{color:#8d8262;border-style:dashed}a.btn:hover{background:rgba(232,200,114,.08)}.links{margin-top:26px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;letter-spacing:.18em}.links a{color:#8d8262;text-decoration:none;margin:0 10px}.links a:hover{color:#E8C872}</style></head><body><div>' + EMBLEM_SVG + '<div class="m">ARISTON</div><div class="s">COLLECT \xB7 VALIDATE \xB7 SCORE \xB7 PUBLISH</div>' + btn + '<div class="links"><a href="/api">API</a><a href="/card.svg">CARD</a><a href="/app">DASHBOARD</a></div></div></body></html>';
}
__name(landingPage, "landingPage");
async function appStats(env) {
  let s = await getStats(env);
  let stale = false;
  if (!s || !s.validation || !s.scoring) {
    s = await kvGet(env, "stats:lastgood", "json");
    stale = !!(s && s.validation && s.scoring);
  }
  if (!s || !s.validation || !s.scoring) return Response.json({ error: "no_data" }, { status: 503 });
  const v = s.validation, p = v.latency_ms || {};
  return Response.json({
    generated_at: s.generated_at,
    published_at: s.published_at || null,
    // D10.2/B2 — snapshot finalization stamp
    sources_ok: s.sources_ok || 0,
    sources_total: s.sources_total || 0,
    unique: s.unique || 0,
    probed: v.probed || 0,
    alive: v.alive || 0,
    p50: Math.round(p.p50 || 0),
    avg: Math.round(p.avg || 0),
    gold: s.scoring.gold || 0,
    silver: s.scoring.silver || 0,
    bronze: s.scoring.bronze || 0,
    /* D7 — config bank telemetry for the mini-app bank strip */
    bank: s.bank && s.bank.size != null ? {
      size: s.bank.size || 0,
      hit_rate: s.bank.hit_rate != null ? s.bank.hit_rate : null,
      avg_streak: s.bank.avg_streak != null ? s.bank.avg_streak : null,
      pass2: s.bank.pass2 || null,
      sources: s.bank.sources || null,
      full_scan: Boolean(s.bank.full_scan)
    } : null,
    /* D9/U2 — 7-day health log for the mini-app sparkline (absent → hidden) */
    health_7d: Array.isArray(s.health_7d) ? s.health_7d.slice(-8) : null,
    bot: await kvGet(env, "meta:bot_username") || null,
    stale
  });
}
__name(appStats, "appStats");
async function appGold(env, url, request) {
  const q = url.searchParams;
  let limit = Math.min(Math.max(parseInt(q.get("limit") || "8", 10) || 8, 1), 32);
  let offset = Math.max(parseInt(q.get("offset") || "0", 10) || 0, 0);
  let remarkName = null;
  let favs = [];
  if (request && request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    const tgUser = await verifyInitData(env, body.initData);
    if (tgUser && !await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
    if (tgUser) {
      const u = await getUser(env, tgUser.id);
      if (u && u.name) remarkName = cleanName(u.name);
      if (body.offset != null && isFinite(parseInt(body.offset, 10))) offset = Math.max(parseInt(body.offset, 10), 0);
      if (body.limit != null && isFinite(parseInt(body.limit, 10))) limit = Math.min(Math.max(parseInt(body.limit, 10), 1), 32);
      favs = (await favsGet(env, tgUser.id)).map((f) => f.h);
    }
  }
  const all = await getEnrichedGold(env);
  const slice = all.slice(offset, offset + limit);
  const opmap = await getOperatorMap(env);
  const items = [];
  for (const it of slice) {
    const fb = await feedbackGet(env, it.hash);
    items.push({
      ...it,
      up: fb.up || 0,
      down: fb.down || 0,
      fav: favs.includes(it.hash),
      op: opmap[it.hash] || null,
      uri: remarkName ? remarkUri(it.uri, brandRemark(remarkName, it.latency_ms)) : it.uri
    });
  }
  return Response.json({ total: all.length, offset, items });
}
__name(appGold, "appGold");
async function appSub(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const chatId = tgUser.id;
  let user = await getUser(env, chatId);
  if (!user) {
    const lc = String(tgUser.language_code || "").toLowerCase();
    const lang = lc.startsWith("fa") ? "fa" : lc.startsWith("ru") ? "ru" : lc.startsWith("tr") ? "tr" : lc.startsWith("zh") ? "zh" : "en";
    user = { created: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), lang, isp: "other", client: "other" };
    await saveUser(env, chatId, user);
    await idxAdd(env, chatId);
  }
  if (!user.isp) {
    user.isp = "other";
    await saveUser(env, chatId, user);
  }
  if (!user.token) {
    user.token = crypto.randomUUID();
    await saveUser(env, chatId, user);
    await kvPut(env, "sub:" + user.token, JSON.stringify({ chat_id: chatId }));
  }
  if (!user.name && tgUser.first_name) {
    user.name = cleanName(tgUser.first_name);
    await saveUser(env, chatId, user);
  }
  const origin = new URL(request.url).origin;
  const rotMode = user.rotation === "run" ? "run" : "day";
  const subMode = SUB_MODES.includes(user.sub_mode) ? user.sub_mode : "mix";
  const uname = cleanName(user.name);
  let items = [];
  try {
    const alloc = await allocateSub(env, user, chatId);
    if (alloc && Array.isArray(alloc.items)) {
      const marks = await marksGet(env, chatId);
      items = alloc.items.map((it) => ({
        uri: remarkUri(it.uri, brandRemark(uname, it.ping)),
        // personal brand remark on tap-to-copy
        hash: it.hash,
        ping: it.ping,
        mark: marks[it.hash] || 0
      }));
    }
  } catch (_) {
  }
  const bcfg = await getCfg(env);
  return Response.json({
    url: origin + "/u/" + user.token,
    isp: user.isp,
    client: user.client || "other",
    lang: user.lang || "fa",
    name: user.name || null,
    rotation: rotMode,
    sub_mode: subMode,
    n: items.length,
    quota: resolveQuota(user, bcfg),
    ref_n: user.ref_count || 0,
    ref_cap: bcfg.ref_cap || REF_CAP,
    items
    // [{uri, hash, ping, mark: 0|1|2}] — 1 = connected ✅, 2 = failed ❌
  });
}
__name(appSub, "appSub");
async function appSubMode(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const mode = String(body.mode || "");
  if (!SUB_MODES.includes(mode)) return Response.json({ error: "bad_mode" }, { status: 400 });
  const user = await getUser(env, tgUser.id);
  if (!user) return Response.json({ error: "no_user" }, { status: 404 });
  user.sub_mode = mode;
  await saveUser(env, tgUser.id, user);
  return Response.json({ ok: true, sub_mode: mode });
}
__name(appSubMode, "appSubMode");
async function appJoinCheck(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  const cfg = await getCfg(env);
  const chan = await resolveChannel(env, cfg);
  const ok = Boolean(chan) && !!await isMember(env, tgUser.id, chan);
  if (ok) await kvDel(env, "mem:" + tgUser.id);
  return Response.json({ ok: true, joined: ok });
}
__name(appJoinCheck, "appJoinCheck");
async function appPref(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const user = await getUser(env, tgUser.id);
  if (!user) return Response.json({ error: "no_user" }, { status: 404 });
  if (body.theme === "light" || body.theme === "dark") {
    user.theme = body.theme;
    await saveUser(env, tgUser.id, user);
  }
  return Response.json({ ok: true, theme: user.theme === "light" ? "light" : "dark", lang: user.lang && APP_LANGS[user.lang] ? user.lang : null });
}
__name(appPref, "appPref");
var APP_LANGS = { fa: 1, en: 1, ru: 1, tr: 1, zh: 1 };
async function appFavs(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const op = body.op === "add" ? "add" : body.op === "del" ? "del" : body.op === "clear" ? "clear" : "list";
  const items = await favsGet(env, tgUser.id);
  if (op === "clear") return Response.json({ ok: true, items: await favsSet(env, tgUser.id, []) });
  if (op === "del") {
    const hash = String(body.hash || "");
    if (!/^[a-f0-9]{16}$/.test(hash)) return Response.json({ error: "bad_item" }, { status: 400 });
    return Response.json({ ok: true, items: await favsSet(env, tgUser.id, items.filter((x) => x && x.h !== hash)) });
  }
  if (op === "add") {
    const hash = String(body.hash || "");
    if (!/^[a-f0-9]{16}$/.test(hash) || !body.uri) return Response.json({ error: "bad_item" }, { status: 400 });
    const clean = items.filter((x) => x && x.h !== hash);
    clean.unshift({
      h: hash,
      u: String(body.uri).slice(0, 600),
      p: String(body.proto || "").slice(0, 16),
      l: isFinite(body.lat) ? Math.round(Number(body.lat)) : null,
      ts: Date.now()
    });
    return Response.json({ ok: true, items: await favsSet(env, tgUser.id, clean.slice(0, FAV_CAP)) });
  }
  return Response.json({ ok: true, items });
}
__name(appFavs, "appFavs");
async function appMark(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const hash = String(body.hash || "");
  if (!/^[a-f0-9]{16}$/.test(hash)) return Response.json({ error: "bad_hash" }, { status: 400 });
  const mark = body.mark === "ok" ? 1 : body.mark === "fail" ? 2 : 0;
  const cur = await markSet(env, tgUser.id, hash, mark);
  return Response.json({ ok: true, mark: cur });
}
__name(appMark, "appMark");
async function appFeedback(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const hash = String(body.hash || "");
  if (!/^[a-f0-9]{16}$/.test(hash)) return Response.json({ error: "bad_hash" }, { status: 400 });
  const vote = body.vote === "up" ? 1 : body.vote === "down" ? 2 : 0;
  if (!vote) return Response.json({ error: "bad_vote" }, { status: 400 });
  const out = await feedbackSet(env, hash, tgUser.id, vote);
  return Response.json({ ok: true, ...out });
}
__name(appFeedback, "appFeedback");
async function appHistory(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const op = body.op === "add" ? "add" : body.op === "clear" ? "clear" : "list";
  if (op === "clear") {
    await kvDel(env, "hist:" + tgUser.id);
    return Response.json({ ok: true, items: [] });
  }
  if (op === "add") {
    const hash = String(body.hash || "");
    if (!/^[a-f0-9]{16}$/.test(hash) || !body.uri) return Response.json({ error: "bad_item" }, { status: 400 });
    const items = await historyAdd(env, tgUser.id, { h: hash, u: String(body.uri), p: body.proto, l: Number(body.lat) });
    return Response.json({ ok: true, items });
  }
  return Response.json({ ok: true, items: await historyGet(env, tgUser.id) });
}
__name(appHistory, "appHistory");
async function appMe(env, request) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  const u = await getUser(env, tgUser.id);
  return Response.json({
    ok: true,
    is_admin: await isAdmin(env, tgUser.id),
    hist: (await historyGet(env, tgUser.id)).length,
    favs: (await favsGet(env, tgUser.id)).length,
    // D8/U3
    theme: (u && u.theme) === "light" ? "light" : "dark"
    // D8/U4
  });
}
__name(appMe, "appMe");
async function guardAdmin(env, request, fn) {
  const body = await request.json().catch(() => ({}));
  const tgUser = await verifyInitData(env, body.initData);
  if (!tgUser) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!await gateUser(env, tgUser.id, await getCfg(env))) return Response.json({ error: "join_required" }, { status: 403 });
  if (!await isAdmin(env, tgUser.id)) return Response.json({ error: "forbidden" }, { status: 403 });
  return fn(env, body, tgUser);
}
__name(guardAdmin, "guardAdmin");
async function adminState(env) {
  const cfg = await getCfg(env);
  const s = await getStats(env);
  const idx = await kvGet(env, "users:index", "json") || [];
  const owner = await kvGet(env, "meta:owner");
  const admins = [];
  if (owner) admins.push({ id: Number(owner), owner: true });
  for (const a of (cfg.admin_ids || []).map(String)) if (a !== String(owner)) admins.push({ id: Number(a), owner: false });
  const bc = {
    total: parseInt(await kvGet(env, "bc:total") || "0", 10),
    cursor: parseInt(await kvGet(env, "bc:cursor") || "0", 10),
    fails: parseInt(await kvGet(env, "bc:fails") || "0", 10),
    active: await kvGet(env, "bc:active") === "1"
  };
  return Response.json({
    cfg,
    every_hours: Math.min(24, Math.max(1, parseInt(await kvGet(env, "ch:every_hours") || "6", 10) || 6)),
    /* D12.6 — daily post time + run-late alarm threshold for the panel */
    daily_time: (await kvGet(env, "ch:daily_time")) || "",
    late_min: Math.min(720, Math.max(10, parseInt(await kvGet(env, "alert:late_min") || "45", 10) || 45)),
    channel: await resolveChannel(env, cfg),
    users_total: Array.isArray(idx) ? idx.length : 0,
    owner: owner || null,
    admins,
    bc,
    /* D9/G2-4 — the editable message templates + the audit log size */
    tpl: await getTemplates(env),
    audit_n: (await kvGet(env, "audit:log", "json") || []).length || 0,
    /* D10/G7 — error ring size + last cron tick (health card) */
    err_n: (await kvGet(env, "err:log", "json") || []).length || 0,
    cron_last_tick: await kvGet(env, "cron:last_tick") || null,
    /* D8/P1 — the pipeline knobs, exactly what /api/pipeline-cfg serves */
    pcfg: await getPipelineCfg(env),
    now: (/* @__PURE__ */ new Date()).toISOString(),
    // client computes run-lag from this
    /* D7 — the config bank, straight from the latest stats.json */
    bank: s && s.bank ? {
      size: s.bank.size || 0,
      hit_rate: s.bank.hit_rate != null ? s.bank.hit_rate : null,
      avg_streak: s.bank.avg_streak != null ? s.bank.avg_streak : null,
      best_streak: s.bank.best_streak != null ? s.bank.best_streak : null,
      avg_ms: s.bank.avg_ms != null ? s.bank.avg_ms : null,
      alive_delta: s.bank.alive_delta != null ? s.bank.alive_delta : null,
      pass2: s.bank.pass2 || null,
      rescue: s.bank.rescue || null,
      sources: s.bank.sources || null,
      full_scan: Boolean(s.bank.full_scan)
    } : null,
    stats: s && s.validation && s.scoring ? {
      generated_at: s.generated_at,
      published_at: s.published_at || null,
      // D10.2/B2 — admin panel clock anchor
      gold: s.scoring.gold || 0,
      alive: s.validation.alive || 0,
      p50: Math.round((s.validation.latency_ms || {}).p50 || 0),
      sources_ok: s.sources_ok || 0,
      sources_total: s.sources_total || 0,
      unique: s.unique || 0
    } : null
  });
}
__name(adminState, "adminState");
var ADMIN_SET_KEYS = {
  force_join: "bool",
  card_enabled: "bool",
  digest_enabled: "bool",
  watchtower_enabled: "bool",
  ref_base: "int:5-50",
  ref_cap: "int:10-100",
  every_hours: "int:1-24",
  channel_user: "handle",
  /* D8/P6 — notifications & quiet hours */
  watchtower_cap: "int:5-100",
  quiet_enabled: "bool",
  quiet_start: "int:0-23",
  quiet_end: "int:0-23",
  /* D12.6 — daily channel post time (Tehran HH:MM; '' = legacy two-cadence
     mode) + run-late alarm threshold in minutes */
  daily_time: "time",
  late_min: "int:10-720",
  /* D10/U3 — Friday personal weekly summary */
  weekly_enabled: "bool",
  /* D11/U4-2 — «new run» webhook URL ('' = off). api_key/webhook_secret are
     NOT settable here — they rotate only via /app/api/admin/gen_api */
  webhook_url: "url"
};
var PCFG_SET_KEYS = {
  bank_ttl_hours: "num:6-72",
  pass2_enabled: "bool",
  pass2_factor: "num:1-3",
  suspect_after: "int:1-10",
  quarantine_after: "int:2-20",
  quarantine_days: "num:1-30",
  min_streak_priority: "int:1-10",
  rescue_enabled: "bool",
  rescue_min_streak: "int:2-20",
  rescue_max: "int:0-5000",
  skip_test: "bool",
  force_full_scan: "bool",
  /* D9/G2 — panel phase 2 */
  remark_tpl: "tpl",
  sub_max_lines: "int:50-500",
  sub_min_op_lines: "int:3-50",
  exports_mihomo: "bool",
  exports_singbox: "bool",
  exports_base64: "bool",
  smart_ttl: "bool",
  /* D10/G5 — panel phase 3: filters & strictness */
  gold_min: "int:50-95",
  silver_min: "int:25-79",
  strictness: "int:0-2",
  proto_allow: "csv",
  deny_kw: "csv",
  allow_kw: "csv",
  geo_allow: "csv",
  geo_deny: "csv"
};
function applySetSpec(spec, v) {
  if (spec === "bool") return Boolean(v);
  if (spec === "handle") {
    v = String(v || "").replace(/^@/, "").replace(/[^A-Za-z0-9_]/g, "");
    if (v.length < 4) throw new Error("bad_value");
    return v;
  }
  if (spec === "tpl") {
    v = sanitizeTpl(v);
    if (v.length < 3 || !/[A-Za-z\u0600-\u06FF]/.test(v)) throw new Error("bad_value");
    return v;
  }
  if (spec === "csv") return sanitizeCsv(v);
  if (spec === "time") {
    /* D12.6 — HH:MM (Tehran) or '' = off → legacy cadence */
    v = String(v == null ? "" : v).trim();
    if (!v) return "";
    if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(v)) throw new Error("bad_value");
    const pp = v.split(":");
    return String(parseInt(pp[0], 10)).padStart(2, "0") + ":" + pp[1];
  }
  if (spec === "url") {
    v = String(v || "").trim();
    if (v && (!/^https?:\/\/.+/i.test(v) || v.length > 300)) throw new Error("bad_value");
    return v;
  }
  if (v === "" || v == null) throw new Error("bad_value");
  const m = spec.match(/^(?:int|num):(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
  v = Number(v);
  if (!m || !isFinite(v)) throw new Error("bad_value");
  v = Math.min(parseFloat(m[2]), Math.max(parseFloat(m[1]), v));
  if (spec.startsWith("int:")) v = Math.round(v);
  return v;
}
__name(applySetSpec, "applySetSpec");
async function adminSet(env, body, tgUser) {
  const key = String(body.key || "");
  const spec = ADMIN_SET_KEYS[key] || PCFG_SET_KEYS[key];
  if (!spec) return Response.json({ error: "bad_key" }, { status: 400 });
  let v;
  try {
    v = applySetSpec(spec, body.value);
  } catch (_) {
    return Response.json({ error: "bad_value" }, { status: 400 });
  }
  if (key === "every_hours") {
    await kvPut(env, "ch:every_hours", String(v));
    await kvDel(env, "ch:last_post");
    return Response.json({ ok: true, key, value: v });
  }
  if (key === "daily_time") {
    /* D12.6 — '' clears the mode (legacy two-cadence resumes); a time starts
       the single daily post at that Tehran hour */
    if (v) {
      await kvPut(env, "ch:daily_time", String(v));
    } else {
      await kvDel(env, "ch:daily_time");
      await kvDel(env, "ch:last_daily_day");
    }
    await kvDel(env, "ch:last_post");
    return Response.json({ ok: true, key, value: v });
  }
  if (key === "late_min") {
    await kvPut(env, "alert:late_min", String(v));
    return Response.json({ ok: true, key, value: v });
  }
  if (key in PCFG_SET_KEYS) {
    const pc = await getPipelineCfg(env);
    pc[key] = v;
    await putPipelineCfg(env, pc);
    await audit(env, tgUser, "set:" + key, v);
    return Response.json({ ok: true, key, value: v });
  }
  const cfg = await getCfg(env);
  cfg[key] = v;
  await putCfg(env, cfg);
  if (key === "channel_user") await kvDel(env, "meta:channel");
  await audit(env, tgUser, "set:" + key, v);
  return Response.json({ ok: true, key, value: v });
}
__name(adminSet, "adminSet");
async function adminSetMulti(env, body, tgUser) {
  const keys = body && body.keys && typeof body.keys === "object" && !Array.isArray(body.keys) ? body.keys : null;
  if (!keys) return Response.json({ error: "bad_keys" }, { status: 400 });
  const names = Object.keys(keys).slice(0, 16);
  if (!names.length) return Response.json({ error: "bad_keys" }, { status: 400 });
  const vals = {};
  for (const k of names) {
    const spec = ADMIN_SET_KEYS[k] || PCFG_SET_KEYS[k];
    if (!spec) return Response.json({ error: "bad_key", key: k }, { status: 400 });
    try {
      vals[k] = applySetSpec(spec, keys[k]);
    } catch (_) {
      return Response.json({ error: "bad_value", key: k }, { status: 400 });
    }
  }
  const out = {};
  try {
    if ("every_hours" in vals) {
      await kvPut(env, "ch:every_hours", String(vals.every_hours));
      await kvDel(env, "ch:last_post");
    }
    if ("daily_time" in vals) {
      if (vals.daily_time) {
        await kvPut(env, "ch:daily_time", String(vals.daily_time));
      } else {
        await kvDel(env, "ch:daily_time");
        await kvDel(env, "ch:last_daily_day");
      }
      await kvDel(env, "ch:last_post");
    }
    if ("late_min" in vals) await kvPut(env, "alert:late_min", String(vals.late_min));
    const pcKeys = names.filter((k) => k in PCFG_SET_KEYS);
    if (pcKeys.length) {
      const pc = await getPipelineCfg(env);
      for (const k of pcKeys) pc[k] = vals[k];
      await putPipelineCfg(env, pc);
      out.pcfg = pc;
    }
    const cfgKeys = names.filter((k) => k in ADMIN_SET_KEYS && k !== "every_hours" && k !== "daily_time" && k !== "late_min");
    if (cfgKeys.length) {
      const cfg = await getCfg(env);
      for (const k of cfgKeys) cfg[k] = vals[k];
      if (cfgKeys.includes("channel_user")) await kvDel(env, "meta:channel");
      await putCfg(env, cfg);
      out.cfg = cfg;
    }
  } catch (_) {
    await logErr(env, "set_multi:kv", names.join(","));
    return Response.json({ error: "kv_write_failed" }, { status: 500 });
  }
  await audit(env, tgUser, "set_multi", names.join(","));
  return Response.json({ ok: true, keys: names, ...out });
}
__name(adminSetMulti, "adminSetMulti");
async function adminPostNow(env, body, tgUser) {
  const kind = body.kind === "digest" ? "digest" : "card";
  if (kind === "card") await dailyChannelCard(env, true);
  else {
    await kvDel(env, "ch:last_post");
    await channelDigest(env, true);
  }
  await audit(env, tgUser, "post_now", kind);
  return Response.json({ ok: true, kind });
}
__name(adminPostNow, "adminPostNow");
async function adminTestNotify(env, body, tgUser) {
  const chatId = tgUser.id;
  const kind = body.kind === "card" ? "card" : body.kind === "digest" ? "digest" : "watchtower";
  const s = await getStats(env, true);
  if (!s || !s.validation || !s.scoring) return Response.json({ error: "no_data" }, { status: 503 });
  await audit(env, tgUser, "test_notify", kind);
  const u = await getUser(env, chatId);
  const lang = u && u.lang || "fa";
  const v = s.validation, p = v.latency_ms || {};
  if (kind === "watchtower") {
    const origin = await kvGet(env, "meta:origin");
    const rows = [];
    if (origin) rows.push([{ text: "\u{1F451} " + t(lang, "btn_app"), web_app: { url: origin + "/app" } }]);
    rows.push([{ text: t(lang, "btn_gold"), callback_data: "menu:gold" }]);
    const custom2 = renderTpl((await getTemplates(env)).watchtower, { gold: fmt(s.scoring.gold), alive: fmt(v.alive), p50: Math.round(p.p50 || 0) });
    await sendMessage(env, chatId, "\u{1F9EA} " + (custom2 || t(lang, "watchtower", { gold: fmt(s.scoring.gold), alive: fmt(v.alive), p50: Math.round(p.p50 || 0) })), { reply_markup: { inline_keyboard: rows } });
    return Response.json({ ok: true, kind });
  }
  const bankLines = s.bank && s.bank.size != null ? [
    t(lang, "bank_line", { n: fmt(s.bank.size), hit: s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014", streak: s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014" }),
    t(lang, "bank_src", { h: fmt(s.bank.sources && s.bank.sources.healthy || 0), s: fmt(s.bank.sources && s.bank.sources.suspect || 0), q: fmt(s.bank.sources && s.bank.sources.quarantined || 0) })
  ] : [];
  const head = kind === "card" ? [t(lang, "daily_title"), "\u{1F9EA} " + (u && u.lang === "fa" ? "\u0646\u0645\u0648\u0646\u0647\u0654 \u062A\u0633\u062A\u06CC" : "test preview"), ""] : [t(lang, "digest_title"), "\u{1F9EA} " + (u && u.lang === "fa" ? "\u0646\u0645\u0648\u0646\u0647\u0654 \u062A\u0633\u062A\u06CC" : "test preview"), ""];
  const tpls = await getTemplates(env);
  const custom = renderTpl(kind === "card" ? tpls.card : tpls.digest, {
    date: (() => {
      try {
        return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date());
      } catch (_) {
        return "";
      }
    })(),
    gold: fmt(s.scoring.gold),
    alive: fmt(v.alive),
    p50: Math.round(p.p50 || 0),
    sources_ok: fmt(s.sources_ok),
    sources_total: fmt(s.sources_total),
    bank_size: s.bank && s.bank.size != null ? fmt(s.bank.size) : "\u2014",
    hit: s.bank && s.bank.hit_rate != null ? s.bank.hit_rate : "\u2014",
    streak: s.bank && s.bank.avg_streak != null ? s.bank.avg_streak : "\u2014",
    last_run: relTime(runStamp(s), lang)
  });
  const msg = custom ? "\u{1F9EA} " + custom : [
    ...head,
    "\u{1F947} " + fmt(s.scoring.gold) + "  \xB7  \u2764\uFE0F " + fmt(v.alive) + "  \xB7  \u26A1 " + Math.round(p.p50 || 0) + "ms",
    t(lang, "sources", { ok: fmt(s.sources_ok), total: fmt(s.sources_total) }),
    ...bankLines
  ].join("\n");
  try {
    const png = await fetchCardPng(env, s) || await renderCardPNG(s);
    const sent = await sendPhotoFile(env, chatId, png, "ariston-card.png", msg.slice(0, 1024));
    if (sent && sent.ok) return Response.json({ ok: true, kind });
  } catch (_) {
  }
  await sendMessage(env, chatId, msg);
  return Response.json({ ok: true, kind });
}
__name(adminTestNotify, "adminTestNotify");
async function hmacSha256Hex(secret, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(hmacSha256Hex, "hmacSha256Hex");
async function postWebhook(env, url, payload) {
  const secret = String((await getCfg(env)).webhook_secret || "");
  const sig = secret ? { "x-ariston-sign": "sha256=" + await hmacSha256Hex(secret, payload) } : {};
  return fetch(url, { method: "POST", headers: { "content-type": "application/json", ...sig }, body: payload, signal: AbortSignal.timeout(8e3) });
}
__name(postWebhook, "postWebhook");
async function newRunWebhook(env) {
  const cfg = await getCfg(env);
  const url = String(cfg.webhook_url || "");
  if (!url || !/^https?:\/\//i.test(url)) return;
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring || !s.generated_at) return;
  if (s.validation.skipped) return;
  const stamp = runStamp(s);
  const last = await kvGet(env, "hook:last_stamp");
  if (last === stamp) return;
  await kvPut(env, "hook:last_stamp", stamp, 7 * 86400);
  if (!last) return;
  const payload = JSON.stringify({
    event: "new_run",
    bot: "@" + (await kvGet(env, "meta:bot_username") || ""),
    generated_at: s.generated_at,
    published_at: s.published_at || null,
    gold: s.scoring.gold || 0,
    alive: s.validation.alive || 0,
    probed: s.validation.probed || 0,
    p50: Math.round((s.validation.latency_ms || {}).p50 || 0),
    bank: { size: s.bank && s.bank.size || 0, hit_rate: (s.bank && s.bank.hit_rate) != null ? s.bank.hit_rate : null },
    ts: (/* @__PURE__ */ new Date()).toISOString()
  });
  try {
    const r = await postWebhook(env, url, payload);
    if (!r.ok) await logErr(env, "webhook", "POST \u2192 HTTP " + r.status);
  } catch (e) {
    await logErr(env, "webhook", e && e.message || "fetch failed");
  }
}
__name(newRunWebhook, "newRunWebhook");
async function adminGenApi(env, body, tgUser) {
  const cfg = await getCfg(env);
  cfg.api_key = crypto.randomUUID();
  cfg.webhook_secret = crypto.randomUUID().replace(/-/g, "");
  await putCfg(env, cfg);
  await audit(env, tgUser, "gen_api", "api_key + webhook_secret rotated");
  return Response.json({ ok: true, api_key: cfg.api_key, webhook_secret: cfg.webhook_secret });
}
__name(adminGenApi, "adminGenApi");
async function adminTestWebhook(env, body, tgUser) {
  const cfg = await getCfg(env);
  const url = String(cfg.webhook_url || "");
  if (!url) return Response.json({ error: "no_webhook" }, { status: 400 });
  const payload = JSON.stringify({ event: "test", ts: (/* @__PURE__ */ new Date()).toISOString() });
  try {
    const r = await postWebhook(env, url, payload);
    await audit(env, tgUser, "test_webhook", "HTTP " + r.status);
    return Response.json({ ok: r.ok, status: r.status });
  } catch (e) {
    await audit(env, tgUser, "test_webhook", "ERR " + (e && e.message || "fetch"));
    return Response.json({ ok: false, error: e && e.message || "fetch_failed" });
  }
}
__name(adminTestWebhook, "adminTestWebhook");
async function adminUsers(env, body) {
  const idx = await kvGet(env, "users:index", "json") || [];
  const total = Array.isArray(idx) ? idx.length : 0;
  const q = String(body.q || "").trim().toLowerCase();
  const limit = Math.min(Math.max(parseInt(body.limit, 10) || 30, 1), 100);
  const mk = /* @__PURE__ */ __name((id, u) => ({
    chat_id: String(id),
    name: u && u.name || null,
    tg: u && u.tg || null,
    lang: u && u.lang || "\u2014",
    isp: u && u.isp || "\u2014",
    client: u && u.client || "\u2014",
    refs: u && u.ref_count || 0,
    since: u && u.created || null,
    blocked: Boolean(u && u.blocked),
    quota_ovr: u && u.quota_ovr != null ? u.quota_ovr : null
  }), "mk");
  if (q && /^\d+$/.test(q)) {
    const hits = idx.filter((id) => String(id).includes(q));
    const off2 = Math.max(parseInt(body.offset, 10) || 0, 0);
    const slice2 = hits.slice(off2, off2 + limit);
    const items2 = [];
    for (const id of slice2) items2.push(mk(id, await getUser(env, id)));
    return Response.json({ total: hits.length, offset: off2, items: items2, q });
  }
  if (q) {
    const from = Math.min(Math.max(parseInt(body.scan_from, 10) || total, 0), total);
    const scanN = Math.min(30, from);
    const items2 = [];
    let i = from - 1;
    for (; i >= from - scanN && i >= 0; i--) {
      const id = idx[i];
      const u = await getUser(env, id);
      const name = String(u && (u.name || u.tg) || "").toLowerCase();
      if (name.includes(q)) items2.push(mk(id, u));
      if (items2.length >= limit) break;
    }
    return Response.json({ total, offset: 0, items: items2, q, scanned_to: i + 1, next: i + 1 > 0 && items2.length < limit });
  }
  const off = Math.max(parseInt(body.offset, 10) || 0, 0);
  const slice = idx.slice(Math.max(0, total - off - limit), Math.max(0, total - off)).reverse();
  const items = [];
  for (const id of slice) {
    items.push(mk(id, await getUser(env, id)));
  }
  return Response.json({ total, offset: off, items });
}
__name(adminUsers, "adminUsers");
async function adminUserProfile(env, body) {
  const id = String(body.id || "").replace(/\D/g, "");
  if (!id) return Response.json({ error: "bad_id" }, { status: 400 });
  const u = await getUser(env, id);
  if (!u) return Response.json({ error: "no_user" }, { status: 404 });
  const cfg = await getCfg(env);
  const [marks, favs, hist, blocked] = await Promise.all([
    marksGet(env, id),
    favsGet(env, id),
    historyGet(env, id),
    kvGet(env, "blocked:" + id, "json")
  ]);
  const mvals = Object.values(marks || {});
  return Response.json({
    chat_id: id,
    name: u.name || null,
    tg: u.tg || null,
    lang: u.lang || "fa",
    isp: u.isp || "\u2014",
    client: u.client || "\u2014",
    ref_count: u.ref_count || 0,
    quota: resolveQuota(u, cfg),
    quota_ovr: u.quota_ovr != null ? u.quota_ovr : null,
    tier: userLevel(u.ref_count || 0).key,
    rotation: u.rotation === "run" ? "run" : "day",
    sub_mode: u.sub_mode || "mix",
    theme: u.theme || null,
    created: u.created || null,
    token: u.token || null,
    marks_ok: mvals.filter((v) => v === 1).length,
    marks_fail: mvals.filter((v) => v === 2).length,
    favs: Array.isArray(favs) ? favs.length : 0,
    hist: Array.isArray(hist) ? hist.length : 0,
    blocked: blocked ? { ts: blocked.ts || null, reason: blocked.reason || "" } : null,
    last_alloc: (u.token ? await kvGet(env, "alloc:" + u.token, "json") || null : null)?.created || null
  });
}
__name(adminUserProfile, "adminUserProfile");
async function adminUserBlock(env, body, tgUser) {
  const id = String(body.id || "").replace(/\D/g, "");
  if (!id) return Response.json({ error: "bad_id" }, { status: 400 });
  if (await isAdmin(env, id)) return Response.json({ error: "is_admin" }, { status: 400 });
  const on = body.on !== false;
  if (on) {
    await kvPut(env, "blocked:" + id, JSON.stringify({ ts: (/* @__PURE__ */ new Date()).toISOString(), by: tgUser ? tgUser.id : null, reason: String(body.reason || "").slice(0, 140) }));
  } else {
    await kvDel(env, "blocked:" + id);
  }
  const u = await getUser(env, id);
  if (u) {
    u.blocked = on;
    await saveUser(env, id, u);
  }
  await audit(env, tgUser, on ? "block" : "unblock", id);
  return Response.json({ ok: true, id, blocked: on });
}
__name(adminUserBlock, "adminUserBlock");
async function adminUserQuota(env, body, tgUser) {
  const id = String(body.id || "").replace(/\D/g, "");
  if (!id) return Response.json({ error: "bad_id" }, { status: 400 });
  const u = await getUser(env, id);
  if (!u) return Response.json({ error: "no_user" }, { status: 404 });
  if (body.value == null || body.value === "") delete u.quota_ovr;
  else {
    const n = Math.round(Number(body.value));
    if (!isFinite(n)) return Response.json({ error: "bad_value" }, { status: 400 });
    u.quota_ovr = Math.min(50, Math.max(0, n));
  }
  await saveUser(env, id, u);
  if (u.token) await kvDel(env, "alloc:" + u.token);
  await audit(env, tgUser, "quota", id + " \u2192 " + (u.quota_ovr != null ? u.quota_ovr : "auto"));
  return Response.json({ ok: true, id, quota_ovr: u.quota_ovr != null ? u.quota_ovr : null });
}
__name(adminUserQuota, "adminUserQuota");
async function adminQuotaReset(env, body, tgUser) {
  const op = String(body.op || "step");
  if (op === "cancel") {
    await kvDel(env, "qr:cursor");
    await kvPut(env, "qr:active", "0");
    return Response.json({ ok: true, active: false });
  }
  if (op === "status") return Response.json({ ok: true, active: await kvGet(env, "qr:active") === "1", cursor: parseInt(await kvGet(env, "qr:cursor") || "0", 10) });
  const idx = await kvGet(env, "users:index", "json") || [];
  const total = Array.isArray(idx) ? idx.length : 0;
  if (op === "start") {
    await kvPut(env, "qr:cursor", "0");
    await kvPut(env, "qr:active", "1");
    await audit(env, tgUser, "quota_reset", "start \xB7 " + total + " users");
  }
  if (await kvGet(env, "qr:active") !== "1") return Response.json({ ok: true, active: false, cursor: 0, total });
  let cursor = Math.max(parseInt(await kvGet(env, "qr:cursor") || "0", 10), 0);
  let cleared = 0, examined = 0;
  const CH = 30;
  while (cursor < total && examined < CH) {
    const id = idx[total - 1 - cursor];
    if (id != null) {
      const u = await getUser(env, id);
      if (u && u.quota_ovr != null) {
        delete u.quota_ovr;
        await saveUser(env, id, u);
        cleared++;
      }
    }
    cursor++;
    examined++;
  }
  await kvPut(env, "qr:cursor", String(cursor));
  if (cursor >= total) {
    await kvPut(env, "qr:active", "0");
    await audit(env, tgUser, "quota_reset", "done \xB7 " + total + " users");
  }
  return Response.json({ ok: true, active: cursor < total, cursor, total, cleared, examined });
}
__name(adminQuotaReset, "adminQuotaReset");
async function adminAudit(env, body) {
  const log = await kvGet(env, "audit:log", "json") || [];
  const n = Math.min(Math.max(parseInt(body.limit, 10) || 30, 1), 100);
  return Response.json({ ok: true, total: Array.isArray(log) ? log.length : 0, items: (Array.isArray(log) ? log : []).slice(0, n) });
}
__name(adminAudit, "adminAudit");
async function adminTemplates(env, body, tgUser) {
  const cur = await getTemplates(env);
  const next = { ...cur };
  for (const k of Object.keys(TPL_DEFAULT)) {
    if (k in body) {
      const s = String(body[k] == null ? "" : body[k]).slice(0, 900);
      next[k] = s.trim() ? s : "";
    }
  }
  await kvPut(env, "cfg:templates", JSON.stringify(next));
  await audit(env, tgUser, "templates", Object.keys(body).filter((k) => k in TPL_DEFAULT).join(","));
  return Response.json({ ok: true, tpl: await getTemplates(env) });
}
__name(adminTemplates, "adminTemplates");
async function adminSettingsExport(env) {
  const pc = await getPipelineCfg(env);
  return Response.json({
    ariston_settings_version: 1,
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    cfg_admin: await getCfg(env),
    cfg_pipeline: { ...pc, force_full_scan: false, skip_test: false },
    // one-shots never ride a backup
    cfg_templates: await getTemplates(env),
    every_hours: Math.min(24, Math.max(1, parseInt(await kvGet(env, "ch:every_hours") || "6", 10) || 6)),
    daily_time: (await kvGet(env, "ch:daily_time")) || "",
    late_min: Math.min(720, Math.max(10, parseInt(await kvGet(env, "alert:late_min") || "45", 10) || 45))
  }, { headers: { "content-disposition": 'attachment; filename="ariston-settings.json"' } });
}
__name(adminSettingsExport, "adminSettingsExport");
function clampBySpec(spec, v) {
  if (spec === "bool") return Boolean(v);
  if (spec === "handle") {
    const s = String(v || "").replace(/^@/, "").replace(/[^A-Za-z0-9_]/g, "");
    return s.length >= 4 ? s : null;
  }
  if (spec === "tpl") {
    const s = sanitizeTpl(v);
    return s.length >= 3 && /[A-Za-z\u0600-\u06FF]/.test(s) ? s : null;
  }
  if (spec === "csv") return sanitizeCsv(v);
  const m = String(spec).match(/^(?:int|num):(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const n = Number(v);
  if (!isFinite(n)) return null;
  const c = Math.min(parseFloat(m[2]), Math.max(parseFloat(m[1]), n));
  return String(spec).startsWith("int:") ? Math.round(c) : c;
}
__name(clampBySpec, "clampBySpec");
async function adminSettingsImport(env, body, tgUser) {
  const inc = body && body.settings;
  if (!inc || typeof inc !== "object") return Response.json({ error: "bad_json" }, { status: 400 });
  let applied = 0, skipped = 0;
  if (inc.cfg_admin && typeof inc.cfg_admin === "object") {
    const cfg = await getCfg(env);
    for (const [k, spec] of Object.entries(ADMIN_SET_KEYS)) {
      if (!(k in inc.cfg_admin) || k === "every_hours") {
        continue;
      }
      const v = clampBySpec(spec, inc.cfg_admin[k]);
      if (v == null) {
        skipped++;
        continue;
      }
      cfg[k] = v;
      applied++;
    }
    await putCfg(env, cfg);
  }
  if (inc.cfg_pipeline && typeof inc.cfg_pipeline === "object") {
    const pc = await getPipelineCfg(env);
    for (const [k, spec] of Object.entries(PCFG_SET_KEYS)) {
      if (!(k in inc.cfg_pipeline) || k === "force_full_scan" || k === "skip_test") {
        continue;
      }
      const v = clampBySpec(spec, inc.cfg_pipeline[k]);
      if (v == null) {
        skipped++;
        continue;
      }
      pc[k] = v;
      applied++;
    }
    await putPipelineCfg(env, pc);
  }
  if (inc.cfg_templates && typeof inc.cfg_templates === "object") {
    const cur = await getTemplates(env);
    const next = { ...cur };
    for (const k of Object.keys(TPL_DEFAULT)) {
      if (!(k in inc.cfg_templates)) continue;
      next[k] = String(inc.cfg_templates[k] == null ? "" : inc.cfg_templates[k]).slice(0, 900).trim() || "";
      applied++;
    }
    await kvPut(env, "cfg:templates", JSON.stringify(next));
  }
  if (inc.every_hours != null) {
    const n = Math.round(Number(inc.every_hours));
    if (isFinite(n) && n >= 1 && n <= 24) {
      await kvPut(env, "ch:every_hours", String(n));
      await kvDel(env, "ch:last_post");
      applied++;
    } else skipped++;
  }
  if (inc.daily_time != null) {
    const s2 = String(inc.daily_time == null ? "" : inc.daily_time).trim();
    if (!s2 || /^([01]?\d|2[0-3]):[0-5]\d$/.test(s2)) {
      if (s2) await kvPut(env, "ch:daily_time", s2);
      else {
        await kvDel(env, "ch:daily_time");
        await kvDel(env, "ch:last_daily_day");
      }
      await kvDel(env, "ch:last_post");
      applied++;
    } else skipped++;
  }
  if (inc.late_min != null) {
    const n = Math.round(Number(inc.late_min));
    if (isFinite(n) && n >= 10 && n <= 720) {
      await kvPut(env, "alert:late_min", String(n));
      applied++;
    } else skipped++;
  }
  await audit(env, tgUser, "settings_import", "applied " + applied + " \xB7 skipped " + skipped);
  return Response.json({ ok: true, applied, skipped });
}
__name(adminSettingsImport, "adminSettingsImport");
var KV_OPEN_PREFIXES = ["cfg:", "meta:", "ch:", "audit:", "err:", "stats:", "watch:", "favscan:", "pcfg:", "cron:", "late:", "alert:", "wk:", "card:", "bc:", "health:"];
var KV_META_PREFIXES = ["blocked:", "fb:", "fbu:", "fav:", "hist:", "sub:", "user:", "qr:", "alloc:", "rich:", "rl:", "sess:", "wb:"];
function kvPolicy(key) {
  const k = String(key || "");
  if (KV_OPEN_PREFIXES.some((p) => k.startsWith(p))) return "open";
  if (KV_META_PREFIXES.some((p) => k.startsWith(p))) return "meta";
  return "meta";
}
__name(kvPolicy, "kvPolicy");
async function adminKvBrowser(env, body) {
  const prefix = String(body.prefix || "").slice(0, 40);
  if (!/^[\w:.-]{0,40}$/.test(prefix)) return Response.json({ error: "bad_prefix" }, { status: 400 });
  const cursor = String(body.cursor || "");
  let page;
  try {
    page = await env.KV.list({ prefix, cursor: cursor || void 0, limit: 20 });
  } catch (e) {
    return Response.json({ error: "kv_list_failed" }, { status: 503 });
  }
  const items = [];
  let valueBudget = 6;
  for (const it of page.keys || []) {
    const pol = kvPolicy(it.name);
    const item = { key: it.name, pol, exp: it.expiration || null };
    if (pol === "open" && valueBudget > 0) {
      valueBudget--;
      const v = await kvGet(env, it.name, "text");
      item.size = v != null ? v.length : null;
      item.value = v != null ? v.slice(0, 400) : null;
    }
    items.push(item);
  }
  return Response.json({ ok: true, items, cursor: page.list_complete ? null : page.cursor || "", done: Boolean(page.list_complete) });
}
__name(adminKvBrowser, "adminKvBrowser");
var CLEANUP_KINDS = {
  errlog: { label: "err ring", single: "err:log" },
  audit: { label: "audit log", single: "audit:log" },
  favdead: { label: "fav-death guards", prefix: "favdead:" },
  wkguards: { label: "weekly guards", prefix: "wk:sent:" },
  cursors: { label: "scan cursors", keys: ["favscan:cursor", "wk:cursor", "qr:cursor", "clean:cursor"] },
  oneshots: { label: "one-shot flags", keys: ["watch:last_gen", "card:last", "pcfg:last_full_done", "late:gen", "late:alert", "ch:last_post"] }
};
async function adminCleanup(env, body, tgUser) {
  const kind = String(body.kind || "");
  const spec = CLEANUP_KINDS[kind];
  if (!spec) return Response.json({ error: "bad_kind" }, { status: 400 });
  const ck = "clean:cursor:" + kind;
  let deleted = 0;
  if (spec.single) {
    await kvDel(env, spec.single);
    deleted = 1;
  } else if (spec.keys) {
    for (const k of spec.keys) {
      await kvDel(env, k);
      deleted++;
    }
  } else if (spec.prefix) {
    let cursor = String(body.cursor || await kvGet(env, ck) || "");
    let page = null;
    try {
      page = await env.KV.list({ prefix: spec.prefix, cursor: cursor || void 0, limit: 50 });
    } catch (_) {
      return Response.json({ error: "kv_list_failed" }, { status: 503 });
    }
    for (const it of page.keys || []) {
      await kvDel(env, it.name);
      deleted++;
    }
    if (!page.list_complete) {
      await kvPut(env, ck, page.cursor || "", 86400);
      return Response.json({ ok: true, kind, deleted, done: false, cursor: page.cursor || "" });
    }
    await kvDel(env, ck);
  }
  await audit(env, tgUser, "cleanup", kind + " \xB7 " + deleted);
  return Response.json({ ok: true, kind, deleted, done: true });
}
__name(adminCleanup, "adminCleanup");
async function adminHealth(env) {
  const checks = [];
  const run = /* @__PURE__ */ __name(async (k, fn) => {
    const t0 = Date.now();
    try {
      const detail = await fn();
      checks.push({ k, ok: true, ms: Date.now() - t0, detail: detail || "" });
    } catch (e) {
      checks.push({ k, ok: false, ms: Date.now() - t0, detail: String(e && e.message || e).slice(0, 120) });
    }
  }, "run");
  const withTimeout = /* @__PURE__ */ __name((ms) => {
    const c = new AbortController();
    const t2 = setTimeout(() => c.abort(), ms);
    return { signal: c.signal, done: /* @__PURE__ */ __name(() => clearTimeout(t2), "done") };
  }, "withTimeout");
  await run("kv", async () => {
    const pk = "health:probe:" + Date.now().toString(36);
    await kvPut(env, pk, String(Date.now()), 120);
    const v = await kvGet(env, pk);
    await kvDel(env, pk);
    if (!v) throw new Error("read-back failed");
    return "write/read/delete ok";
  });
  await run("telegram", async () => {
    const r = await api(env, "getMe");
    if (!r || !r.ok) throw new Error(r && r.description || "getMe failed");
    return "@" + (r.result.username || "?");
  });
  await run("channel", async () => {
    const cfg = await getCfg(env);
    const chan = env.CHANNEL_ID || await kvGet(env, "meta:channel");
    if (!chan) return "not configured (skip)";
    const r = await api(env, "getChat", { chat_id: chan });
    if (!r || !r.ok) throw new Error(r && r.description || "getChat failed");
    return "@" + (r.result.username || r.result.id || "?");
  });
  await run("webhook", async () => {
    const r = await api(env, "getWebhookInfo");
    if (!r || !r.ok) throw new Error("getWebhookInfo failed");
    const w = r.result || {};
    const pending = w.pending_update_count || 0;
    if (w.last_error_message) throw new Error("last_error: " + w.last_error_message);
    if (pending > 50) throw new Error(pending + " pending updates");
    return (w.url || "no url") + " \xB7 pending " + pending;
  });
  let statsAge = null;
  await run("data", async () => {
    const t2 = withTimeout(8e3);
    try {
      const r = await fetch(RAW + "stats.json?t=" + Date.now(), { signal: t2.signal, headers: { "user-agent": "ariston-bot/1.0" }, cf: { cacheTtl: 0 } });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      if (!j || !(j.published_at || j.generated_at)) throw new Error("no generated_at");
      statsAge = Math.round((Date.now() - Date.parse(j.published_at || j.generated_at)) / 6e4);
      return "run " + statsAge + " min ago \xB7 " + ((j.validation || {}).alive ?? "?") + " alive";
    } finally {
      t2.done();
    }
  });
  await run("cron", async () => {
    const tick = await kvGet(env, "cron:last_tick");
    if (!tick) return "no tick recorded yet";
    const age = Math.round((Date.now() - Date.parse(tick)) / 6e4);
    if (!isFinite(age)) return "tick unparsable";
    if (age > 45) throw new Error("last tick " + age + " min ago (>45)");
    return "last tick " + age + " min ago";
  });
  const errors = await kvGet(env, "err:log", "json") || [];
  await audit(env, null, "health", checks.filter((c) => !c.ok).map((c) => c.k).join(",") || "all ok");
  return Response.json({ ok: true, checks, stats_age_min: statsAge, cron_last_tick: await kvGet(env, "cron:last_tick") || null, errors: Array.isArray(errors) ? errors : [] });
}
__name(adminHealth, "adminHealth");
var USER_COMMANDS = [
  { command: "start", description: "Start / main menu" },
  { command: "gold", description: "Top gold configs" },
  { command: "best", description: "Gold ticket \u2014 fastest alive" },
  { command: "stats", description: "Live run stats" },
  { command: "sub", description: "Personal subscription link" },
  { command: "ref", description: "Invite friends \u2014 quota up to 20" },
  { command: "settings", description: "ISP / client / name / rotation" },
  { command: "lang", description: "Change language" }
];
var ADMIN_COMMANDS = [
  ...USER_COMMANDS,
  { command: "panel", description: "Admin settings panel" },
  { command: "freq", description: "Channel digest interval (owner)" }
];
async function syncAdminCommands(env) {
  const cfg = await getCfg(env);
  const owner = await kvGet(env, "meta:owner");
  const ids = [...new Set([...(cfg.admin_ids || []).map(String), owner].filter(Boolean).map(String))];
  const glob = await api(env, "setMyCommands", { commands: USER_COMMANDS });
  let scopes = 0;
  for (const id of ids) {
    const r = await api(env, "setMyCommands", { commands: ADMIN_COMMANDS, scope: { type: "chat", chat_id: Number(id) } });
    if (r && r.ok) scopes++;
  }
  return { global: Boolean(glob && glob.ok), admins: scopes };
}
__name(syncAdminCommands, "syncAdminCommands");
async function adminAdmins(env, body, tgUser) {
  const cfg = await getCfg(env);
  const owner = await kvGet(env, "meta:owner");
  const id = String(body.id || "").trim();
  if (body.op === "remove") {
    if (id === String(owner)) return Response.json({ error: "owner" }, { status: 400 });
    cfg.admin_ids = (cfg.admin_ids || []).filter((x) => String(x) !== id);
    await putCfg(env, cfg);
    await audit(env, tgUser, "admin_remove", id);
  } else {
    if (!/^\d{3,20}$/.test(id)) return Response.json({ error: "bad_id" }, { status: 400 });
    cfg.admin_ids = cfg.admin_ids || [];
    if (!cfg.admin_ids.map(String).includes(id)) {
      cfg.admin_ids.push(Number(id));
      await putCfg(env, cfg);
      await audit(env, tgUser, "admin_add", id);
    }
  }
  await syncAdminCommands(env);
  const admins = [];
  if (owner) admins.push({ id: Number(owner), owner: true });
  for (const a of (cfg.admin_ids || []).map(String)) if (a !== String(owner)) admins.push({ id: Number(a), owner: false });
  return Response.json({ ok: true, admins });
}
__name(adminAdmins, "adminAdmins");
var BC_CHUNK = 25;
async function adminBroadcast(env, body, tgUser) {
  const op = body.op === "start" ? "start" : body.op === "cancel" ? "cancel" : body.op === "status" ? "status" : "step";
  if (op === "cancel") {
    await kvDel(env, "bc:active");
    await kvDel(env, "bc:text");
    await audit(env, tgUser, "broadcast", "cancel");
    const total = parseInt(await kvGet(env, "bc:total") || "0", 10);
    const cursor2 = parseInt(await kvGet(env, "bc:cursor") || "0", 10);
    const fails2 = parseInt(await kvGet(env, "bc:fails") || "0", 10);
    return Response.json({ ok: true, total, cursor: cursor2, fails: fails2, remaining: Math.max(0, total - cursor2), active: false });
  }
  if (op === "start") {
    const text2 = String(body.text || "").trim();
    if (!text2) return Response.json({ error: "empty" }, { status: 400 });
    if (text2.length > 2e3) return Response.json({ error: "big" }, { status: 400 });
    const idx2 = await kvGet(env, "users:index", "json") || [];
    await kvPut(env, "bc:text", text2);
    await kvPut(env, "bc:total", String(idx2.length), 86400);
    await kvPut(env, "bc:cursor", "0", 86400);
    await kvPut(env, "bc:fails", "0", 86400);
    await kvPut(env, "bc:active", "1", 86400);
    await audit(env, tgUser, "broadcast", "start \xB7 " + text2.length + " chars");
  }
  if (op === "status") {
    const total = parseInt(await kvGet(env, "bc:total") || "0", 10);
    const cursor2 = parseInt(await kvGet(env, "bc:cursor") || "0", 10);
    const fails2 = parseInt(await kvGet(env, "bc:fails") || "0", 10);
    return Response.json({ ok: true, total, cursor: cursor2, fails: fails2, remaining: Math.max(0, total - cursor2), active: await kvGet(env, "bc:active") === "1" });
  }
  const idx = await kvGet(env, "users:index", "json") || [];
  const text = await kvGet(env, "bc:text");
  let cursor = parseInt(await kvGet(env, "bc:cursor") || "0", 10);
  let fails = parseInt(await kvGet(env, "bc:fails") || "0", 10);
  if (!text || cursor >= idx.length) {
    await kvDel(env, "bc:active");
    return Response.json({ ok: true, total: idx.length, cursor, fails, remaining: Math.max(0, idx.length - cursor), active: false });
  }
  const end = Math.min(idx.length, cursor + BC_CHUNK);
  for (let i = cursor; i < end; i++) {
    const r = await sendMessage(env, idx[i], text).catch(() => null);
    if (!r || !r.ok) fails++;
  }
  cursor = end;
  await kvPut(env, "bc:cursor", String(cursor), 86400);
  await kvPut(env, "bc:fails", String(fails), 86400);
  const active = cursor < idx.length;
  if (!active) await kvDel(env, "bc:active");
  return Response.json({ ok: true, total: idx.length, cursor, fails, remaining: Math.max(0, idx.length - cursor), active });
}
__name(adminBroadcast, "adminBroadcast");
async function adminPurge(env, body, tgUser) {
  let purged = 0;
  try {
    for (const prefix of ["file:", "rich:"]) {
      let cursor;
      do {
        const page = await env.KV.list({ prefix, cursor, limit: 100 });
        for (const k of page.keys || []) {
          await kvDel(env, k.name);
          purged++;
        }
        cursor = page.list_complete ? void 0 : page.cursor;
      } while (cursor && purged < 500);
    }
  } catch (_) {
  }
  await audit(env, tgUser, "purge", purged + " keys");
  return Response.json({ ok: true, purged });
}
__name(adminPurge, "adminPurge");
async function adminSyncCmds(env, body, tgUser) {
  const r = await syncAdminCommands(env);
  await audit(env, tgUser, "sync_cmds", r && r.admins != null ? r.admins + " scopes" : "");
  return Response.json({ ok: true, ...r });
}
__name(adminSyncCmds, "adminSyncCmds");
async function adminFeedback(env, body) {
  const out = [];
  try {
    let cursor;
    do {
      const page = await env.KV.list({ prefix: "fb:", cursor, limit: 100 });
      for (const k of page.keys || []) {
        const v = await kvGet(env, k.name, "json");
        if (v && (v.up || v.down)) out.push({ hash: k.name.slice(3), up: v.up || 0, down: v.down || 0 });
      }
      cursor = page.list_complete ? void 0 : page.cursor;
    } while (cursor && out.length < 500);
  } catch (_) {
  }
  out.sort((a, b) => b.up - b.down - (a.up - a.down));
  return Response.json({ ok: true, total: out.length, items: body.raw ? out : out.slice(0, 30) });
}
__name(adminFeedback, "adminFeedback");
var CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type",
  "access-control-max-age": "86400"
};
var jsonRes = /* @__PURE__ */ __name((obj, status = 200, extra = {}) => Response.json(obj, { status, headers: { ...CORS_HEADERS, "cache-control": "public, max-age=120", ...extra } }), "jsonRes");
async function rateLimit(env, request) {
  const ip = request.headers.get("cf-connecting-ip") || "anon";
  const win = Math.floor(Date.now() / 6e4);
  const key = "rl:" + ip + ":" + win;
  const n = parseInt(await kvGet(env, key) || "0", 10) + 1;
  await kvPut(env, key, String(n), 120);
  return n <= API_RATE_LIMIT;
}
__name(rateLimit, "rateLimit");
async function apiV1Intel(env, url, request) {
  const cfg = await getCfg(env);
  if (!cfg.api_key) return jsonRes({ error: "api_disabled" }, 403);
  const key = String(url.searchParams.get("key") || (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "")).trim();
  if (!key || key !== cfg.api_key) return jsonRes({ error: "unauthorized" }, 401);
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring) return jsonRes({ error: "no_data" }, 503);
  const v = s.validation, p = v.latency_ms || {};
  return jsonRes({
    generated_at: s.generated_at || null,
    published_at: s.published_at || null,
    bot: await kvGet(env, "meta:bot_username") || "" || null,
    channel_user: cfg.channel_user || null,
    sources: { ok: s.sources_ok || 0, total: s.sources_total || 0, failed: s.sources_failed || {} },
    unique: s.unique || 0,
    validation: {
      probed: v.probed || 0,
      alive: v.alive || 0,
      dead: v.dead || 0,
      unsupported: v.unsupported || 0,
      skipped: Boolean(v.skipped),
      latency_ms: { p50: Math.round(p.p50 || 0), avg: Math.round(p.avg || 0) },
      by_protocol_alive: v.by_protocol_alive || {}
    },
    scoring: s.scoring || {},
    bank: {
      size: s.bank && s.bank.size || 0,
      hit_rate: (s.bank && s.bank.hit_rate) != null ? s.bank.hit_rate : null,
      avg_streak: (s.bank && s.bank.avg_streak) != null ? s.bank.avg_streak : null,
      best_streak: (s.bank && s.bank.best_streak) != null ? s.bank.best_streak : null,
      avg_ms: (s.bank && s.bank.avg_ms) != null ? s.bank.avg_ms : null,
      rescue: s.bank && s.bank.rescue || null
    },
    operators: s.operators || {},
    health_7d: s.health_7d || [],
    pipeline_cfg: await getPipelineCfg(env) || {},
    cron_last_tick: await kvGet(env, "cron:last_tick") || null,
    watch_last_run: await kvGet(env, "watch:last_gen") || null
  });
}
__name(apiV1Intel, "apiV1Intel");
async function apiV1Stats(env) {
  const s = await getStats(env);
  if (!s || !s.validation || !s.scoring) return jsonRes({ error: "no_data" }, 503);
  const v = s.validation, p = v.latency_ms || {};
  return jsonRes({
    generated_at: s.generated_at || null,
    published_at: s.published_at || null,
    // D10.2/B2
    sources: { ok: s.sources_ok || 0, total: s.sources_total || 0 },
    unique: s.unique || 0,
    validation: {
      probed: v.probed || 0,
      alive: v.alive || 0,
      latency_ms: { p50: Math.round(p.p50 || 0), avg: Math.round(p.avg || 0) },
      by_protocol_alive: v.by_protocol_alive || {}
    },
    scoring: { gold: s.scoring.gold || 0, silver: s.scoring.silver || 0, bronze: s.scoring.bronze || 0 }
  });
}
__name(apiV1Stats, "apiV1Stats");
var API_TIERS = { gold: "gold.txt", silver: "silver.txt", all: null, validated: "validated.txt" };
async function apiConfigs(env, url) {
  const q = url.searchParams;
  const tier = q.get("tier") in API_TIERS ? q.get("tier") : "gold";
  const format = q.get("format") === "txt" ? "txt" : "json";
  const protoIn = (q.get("protocol") || "").toLowerCase().trim();
  const scheme = INLINE_PROTOS[protoIn] || protoIn;
  const op = (q.get("operator") || "").toLowerCase().trim();
  const limit = Math.min(Math.max(parseInt(q.get("limit") || "100", 10) || 100, 1), SUB_MAX_LINES);
  let lines = [], operatorFallback = false;
  if (op && op !== "other") {
    lines = toLines(await fetchTextCached(env, "by-operator/" + op + ".txt", FILE_TTL_SEC));
    if (lines.length < SUB_MIN_OP_LINES) {
      lines = [];
      operatorFallback = true;
    }
  }
  if (!lines.length) {
    if (tier === "all") {
      const g = toLines(await fetchTextCached(env, "gold.txt", FILE_TTL_SEC));
      const sv = toLines(await fetchTextCached(env, "silver.txt", FILE_TTL_SEC));
      lines = [.../* @__PURE__ */ new Set([...g, ...sv])];
    } else {
      lines = toLines(await fetchTextCached(env, API_TIERS[tier], FILE_TTL_SEC));
    }
  }
  if (scheme) lines = lines.filter((l) => l.toLowerCase().startsWith(scheme + "://"));
  lines = lines.slice(0, limit);
  if (format === "txt") {
    return new Response(lines.join("\n") + "\n", {
      status: 200,
      headers: { ...CORS_HEADERS, "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" }
    });
  }
  return jsonRes({
    tier,
    protocol: protoIn || null,
    operator: op || null,
    operator_fallback: operatorFallback,
    count: lines.length,
    limit,
    items: lines.map((uri) => ({ uri, protocol: uri.split("://")[0] || null }))
  });
}
__name(apiConfigs, "apiConfigs");
var API_DOCS_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>ARISTON \xB7 API v1</title><style>
body{margin:0;background:#14110C;color:#F3ECDD;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;line-height:1.7}
main{max-width:860px;margin:0 auto;padding:48px 22px 80px}
h1{font-family:Cinzel,Georgia,serif;font-weight:700;letter-spacing:.34em;font-size:24px;color:#E8C872;margin:0 0 4px}
h2{font-family:Cinzel,Georgia,serif;color:#E8C872;letter-spacing:.12em;font-size:15px;margin:44px 0 12px;border-bottom:1px solid rgba(232,200,114,.18);padding-bottom:8px}
.sub{color:#8d8262;font-size:12px;letter-spacing:.18em;margin-bottom:36px}
code,p{word-break:break-word}
pre{background:rgba(232,200,114,.06);border:1px solid rgba(232,200,114,.16);border-radius:12px;padding:14px 16px;overflow-x:auto;font-size:12.5px;color:#F3ECDD}
b.k{color:#E8C872}
table{border-collapse:collapse;width:100%;font-size:12.5px}
td,th{border:1px solid rgba(232,200,114,.16);padding:8px 12px;text-align:left;vertical-align:top}
th{color:#E8C872;font-weight:600;letter-spacing:.08em}
a{color:#C9A24A;text-decoration:none}a:hover{text-decoration:underline}
.note{color:#8d8262;font-size:12px}
</style></head><body><main>
<h1>ARISTON</h1><div class="sub">PUBLIC API \xB7 V1 \xB7 READ-ONLY</div>
<p>Live access to the Ariston pipeline: every 30 minutes thousands of public proxy
configs are collected, normalized, validated by the xray-core &amp; sing-box engines,
then scored. <b class="k">Only engine-tested configs are served \u2014 never dead ones.</b></p>

<h2>GET /api/v1/stats</h2>
<p>Latest run summary \u2014 sources, validation latency, scoring tiers.</p>
<pre>curl https://ariston-bot.ariston-vbot.workers.dev/api/v1/stats</pre>

    <h2>GET /api/v1/configs</h2>
<table>
<tr><th>param</th><th>values</th><th>default</th></tr>
<tr><td><b class="k">tier</b></td><td>gold \xB7 silver \xB7 all \xB7 validated</td><td>gold</td></tr>
<tr><td><b class="k">protocol</b></td><td>vless \xB7 trojan \xB7 vmess \xB7 hysteria2/hy2 \xB7 tuic</td><td>\u2014</td></tr>
<tr><td><b class="k">operator</b></td><td>irancell \xB7 mci \xB7 rightel \xB7 shatel \xB7 asiatech \xB7 tci</td><td>\u2014</td></tr>
<tr><td><b class="k">format</b></td><td>json \xB7 txt (txt = one URI per line \u2192 usable as a subscription URL)</td><td>json</td></tr>
<tr><td><b class="k">limit</b></td><td>1\u2013300</td><td>100</td></tr>
</table>
<pre>curl '.../api/v1/configs?tier=gold&amp;protocol=vless&amp;limit=5'
curl '.../api/v1/configs?operator=irancell&amp;format=txt'   # paste into any client</pre>
<p class="note">If the operator pool is too thin (&lt;10 alive), the response falls back to the
tier pool and says so with <code>operator_fallback: true</code>.</p>

<h2>GET /api/v1/intel <span class="k">keyed \xB7 off by default</span></h2>
<p>Full non-PII snapshot (run stamps, bank telemetry, health 7d, pipeline knobs, cron tick)
for your own automation. Enabled from the admin panel (Generate key); key via
<code>?key=\u2026</code> or <code>Authorization: Bearer \u2026</code>.</p>
<pre>curl '.../api/v1/intel?key=\u2026'</pre>
<p class="note">Webhook: after every publish the worker POSTs <code>{event:'new_run',\u2026}</code> to the
panel-configured URL, signed with <code>x-ariston-sign: sha256=HMAC(secret, body)</code>.</p>

<h2>GET /card.svg</h2>
<p>Brand \u201Ccard of the day\u201D (1200\xD7630 SVG) \u2014 embed it anywhere.</p>

<h2>Etiquette</h2>
<p class="note">CORS: <code>*</code> \xB7 Cache-friendly \xB7 Best-effort limit ${API_RATE_LIMIT} req/IP/min
(exceed \u2192 HTTP 429). Data \xA9 Ariston pipeline \u2014 attribution appreciated:
<a href="https://github.com/EPODONIOSz/ARISTON">github.com/EPODONIOSz/ARISTON</a></p>
</main></body></html>`;
var PNG_W = 1200;
var PNG_H = 630;
var FONT57 = {
  A: [126, 17, 17, 17, 126],
  B: [127, 73, 73, 73, 54],
  C: [62, 65, 65, 65, 34],
  D: [127, 65, 65, 34, 28],
  E: [127, 73, 73, 73, 65],
  F: [127, 9, 9, 9, 1],
  G: [62, 65, 73, 73, 122],
  H: [127, 8, 8, 8, 127],
  I: [0, 65, 127, 65, 0],
  J: [32, 64, 65, 63, 1],
  K: [127, 8, 20, 34, 65],
  L: [127, 64, 64, 64, 64],
  M: [127, 2, 12, 2, 127],
  N: [127, 4, 8, 16, 127],
  O: [62, 65, 65, 65, 62],
  P: [127, 9, 9, 9, 6],
  Q: [62, 65, 81, 33, 94],
  R: [127, 9, 25, 41, 70],
  S: [70, 73, 73, 73, 49],
  T: [1, 1, 127, 1, 1],
  U: [63, 64, 64, 64, 63],
  V: [31, 32, 64, 32, 31],
  W: [63, 64, 56, 64, 63],
  X: [99, 20, 8, 20, 99],
  Y: [7, 8, 112, 8, 7],
  Z: [97, 81, 73, 69, 67],
  0: [62, 81, 73, 69, 62],
  1: [0, 66, 127, 64, 0],
  2: [66, 97, 81, 73, 70],
  3: [33, 65, 69, 75, 49],
  4: [24, 20, 18, 127, 16],
  5: [39, 69, 69, 69, 57],
  6: [60, 74, 73, 73, 48],
  7: [1, 113, 9, 5, 3],
  8: [54, 73, 73, 73, 54],
  9: [6, 73, 73, 41, 30],
  " ": [0, 0, 0, 0, 0],
  "-": [8, 8, 8, 8, 8],
  ".": [0, 96, 96, 0, 0],
  ",": [0, 80, 48, 0, 0],
  ":": [0, 54, 54, 0, 0],
  "/": [32, 16, 8, 4, 2],
  "\xB7": [0, 0, 24, 24, 0],
  "%": [35, 19, 8, 100, 98]
};
var EMBLEM_POLYS = [
  { c: [232, 200, 114], pts: [[627, 253], [608, 362], [513, 455], [537, 519], [341, 735]] },
  { c: [232, 200, 114], pts: [[627, 253], [646, 362], [741, 455], [717, 519], [913, 735]] },
  { c: [184, 115, 51], pts: [[513, 455], [627, 396], [741, 455], [710, 486], [627, 444], [549, 486]] },
  { c: [192, 198, 204], pts: [[554, 508], [627, 472], [700, 508], [678, 540], [627, 513], [576, 540]] },
  { c: [201, 162, 74], pts: [[582, 559], [627, 541], [672, 559], [627, 644]] },
  { c: [232, 200, 114], pts: [[624, 644], [630, 644], [630, 675], [624, 675]] }
];
var EMBLEM_CIRCLE = { x: 627, y: 693, r: 19, c: [232, 200, 114] };
function makeCanvas(w, h) {
  const px = new Uint8ClampedArray(w * h * 4);
  const set = /* @__PURE__ */ __name((x, y, c) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const o = (y * w + x) * 4;
    px[o] = c[0];
    px[o + 1] = c[1];
    px[o + 2] = c[2];
    px[o + 3] = 255;
  }, "set");
  const hex = /* @__PURE__ */ __name((v) => [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)], "hex");
  const rect = /* @__PURE__ */ __name((x, y, ww, hh, c) => {
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) set(x + i, y + j, c);
  }, "rect");
  const circle = /* @__PURE__ */ __name((cx, cy, r, c) => {
    for (let j = -r; j <= r; j++) {
      const half = Math.floor(Math.sqrt(r * r - j * j));
      for (let i = -half; i <= half; i++) set(cx + i, cy + j, c);
    }
  }, "circle");
  const poly = /* @__PURE__ */ __name((pts, c) => {
    let minY = Infinity, maxY = -Infinity;
    for (const p of pts) {
      minY = Math.min(minY, p[1]);
      maxY = Math.max(maxY, p[1]);
    }
    for (let y = Math.ceil(minY); y <= Math.floor(maxY); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
        if (y1 <= y && y2 > y || y2 <= y && y1 > y) xs.push(x1 + (y - y1) / (y2 - y1) * (x2 - x1));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const a = Math.round(xs[k]), b = Math.round(xs[k + 1]);
        for (let x = a; x <= b; x++) set(x, y, c);
      }
    }
  }, "poly");
  const textW = /* @__PURE__ */ __name((str, sc, ls) => str.length * (5 * sc + (ls || 0)) - (ls || 0), "textW");
  const text = /* @__PURE__ */ __name((str, x, y, sc, c, ls, align) => {
    str = String(str).toUpperCase();
    if (align === "right") x -= textW(str, sc, ls);
    if (align === "center") x -= Math.floor(textW(str, sc, ls) / 2);
    for (let n = 0; n < str.length; n++) {
      const g = FONT57[str[n]] || FONT57[" "];
      for (let col = 0; col < 5; col++) for (let row = 0; row < 7; row++) {
        if (g[col] & 1 << row) rect(x + n * (5 * sc + (ls || 0)) + col * sc, y + row * sc, sc, sc, c);
      }
    }
    return textW(str, sc, ls);
  }, "text");
  return { px, set, hex, rect, circle, poly, text, textW };
}
__name(makeCanvas, "makeCanvas");
async function encodePNG(cv) {
  const w = PNG_W, h = PNG_H;
  const raw = new Uint8Array((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    raw.set(cv.px.subarray(y * w * 4, (y + 1) * w * 4), y * (w * 4 + 1) + 1);
  }
  const stream = new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"));
  const idat = new Uint8Array(await new Response(stream).arrayBuffer());
  const CRC = (() => {
    const t2 = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      t2[n] = c >>> 0;
    }
    return (buf) => {
      let c = 4294967295;
      for (let i = 0; i < buf.length; i++) c = t2[(c ^ buf[i]) & 255] ^ c >>> 8;
      return (c ^ 4294967295) >>> 0;
    };
  })();
  const be32 = /* @__PURE__ */ __name((v) => new Uint8Array([v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255]), "be32");
  const chunk = /* @__PURE__ */ __name((type, data) => {
    const out = new Uint8Array(12 + data.length);
    out.set(be32(data.length), 0);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    const crcBuf = out.subarray(4, 8 + data.length);
    out.set(be32(CRC(crcBuf)), 8 + data.length);
    return out;
  }, "chunk");
  const ihdr = new Uint8Array(13);
  ihdr.set(be32(w), 0);
  ihdr.set(be32(h), 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const parts = [chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", new Uint8Array(0))];
  const total = parts.reduce((a, p) => a + p.length, 8);
  const png = new Uint8Array(total);
  png.set(new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), 0);
  let off = 8;
  for (const p of parts) {
    png.set(p, off);
    off += p.length;
  }
  return png;
}
__name(encodePNG, "encodePNG");
async function renderCardPNG(s) {
  const cv = makeCanvas(PNG_W, PNG_H);
  const bg = cv.hex("#14110C"), gold = cv.hex("#E8C872"), deep = cv.hex("#C9A24A"), silver = cv.hex("#C0C6CC"), cream = cv.hex("#F3ECDD"), dim = cv.hex("#8d8262");
  cv.rect(0, 0, PNG_W, PNG_H, bg);
  cv.rect(24, 24, PNG_W - 48, PNG_H - 48, gold);
  cv.rect(26, 26, PNG_W - 52, PNG_H - 52, bg);
  cv.rect(34, 34, PNG_W - 68, PNG_H - 68, deep);
  cv.rect(35, 35, PNG_W - 70, PNG_H - 70, bg);
  const ex = /* @__PURE__ */ __name((x) => Math.round(70 + (x - 327) * 0.52), "ex"), ey = /* @__PURE__ */ __name((y) => Math.round(150 + (y - 239) * 0.52), "ey");
  for (const sh of EMBLEM_POLYS) cv.poly(sh.pts.map(([x, y]) => [ex(x), ey(y)]), sh.c);
  cv.circle(ex(EMBLEM_CIRCLE.x), ey(EMBLEM_CIRCLE.y), Math.round(EMBLEM_CIRCLE.r * 0.52), EMBLEM_CIRCLE.c);
  const goldN = s && s.scoring ? s.scoring.gold : null;
  const alive = s && s.validation ? s.validation.alive : null;
  const p50 = s && s.validation && s.validation.latency_ms ? Math.round(s.validation.latency_ms.p50 || 0) : null;
  const srcOk = s ? s.sources_ok : null, srcAll = s ? s.sources_total : null;
  const nf = /* @__PURE__ */ __name((n) => n === null || n === void 0 ? "\u2014" : Number(n).toLocaleString("en-US"), "nf");
  const date = (() => {
    try {
      return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date());
    } catch (_) {
      return tehranDate();
    }
  })();
  cv.text("ARISTON", 70, 508, 8, gold, 14);
  cv.text("COLLECT \xB7 VALIDATE \xB7 SCORE \xB7 PUBLISH", 72, 576, 2, dim, 4);
  cv.text("CONFIGS OF THE DAY", 1120, 74, 3, deep, 6, "right");
  cv.text(nf(goldN), 1120, 128, 22, gold, 10, "right");
  cv.text("GOLD-TIER \xB7 ENGINE-TESTED", 1120, 300, 2, dim, 5, "right");
  const row = /* @__PURE__ */ __name((label, value, y, lc) => {
    const vw = cv.text(value, 1120, y, 3, cream, 4, "right");
    cv.text(label, 1120 - vw - 26, y, 3, lc, 4, "right");
  }, "row");
  row("ALIVE", nf(alive), 372, silver);
  row("P50 LATENCY", p50 === null ? "\u2014" : nf(p50) + " MS", 424, deep);
  row("SOURCES", (srcOk === null ? "\u2014" : nf(srcOk)) + "/" + (srcAll === null ? "\u2014" : nf(srcAll)), 476, silver);
  cv.text(date + " \xB7 TEHRAN", 1120, 560, 2, dim, 4, "right");
  return encodePNG(cv);
}
__name(renderCardPNG, "renderCardPNG");
function cardSVG(s) {
  const gold = s && s.scoring ? s.scoring.gold : null;
  const alive = s && s.validation ? s.validation.alive : null;
  const p50 = s && s.validation && s.validation.latency_ms ? Math.round(s.validation.latency_ms.p50 || 0) : null;
  const srcOk = s ? s.sources_ok : null, srcAll = s ? s.sources_total : null;
  const nf = /* @__PURE__ */ __name((n) => n === null || n === void 0 ? "\u2014" : Number(n).toLocaleString("en-US"), "nf");
  const date = (() => {
    try {
      return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Tehran" }).format(/* @__PURE__ */ new Date());
    } catch (_) {
      return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    }
  })();
  const MONO_W = 19;
  const row = /* @__PURE__ */ __name((label, value, y, color) => {
    const labelX = 1120 - String(value).length * MONO_W - 26;
    return '<text x="' + labelX + '" y="' + y + '" text-anchor="end" font-family="Cinzel, Georgia, serif" font-size="30" letter-spacing="6" fill="' + (color || "#C0C6CC") + '">' + label + '</text><text x="1120" y="' + y + '" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="30" letter-spacing="1" fill="#F3ECDD">' + value + "</text>";
  }, "row");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="ARISTON card of the day">
<rect width="1200" height="630" fill="#14110C"/>
<rect x="24" y="24" width="1152" height="582" fill="none" stroke="rgba(232,200,114,.28)" stroke-width="1.5"/>
<rect x="34" y="34" width="1132" height="562" fill="none" stroke="rgba(232,200,114,.12)" stroke-width="1"/>
<g transform="translate(70,150) scale(0.52) translate(-327,-239)">
  <path fill="#E8C872" d="M627 253 L608 362 L513 455 L537 519 L341 735 Z"/>
  <path fill="#E8C872" d="M627 253 L646 362 L741 455 L717 519 L913 735 Z"/>
  <path fill="#B87333" d="M513 455 L627 396 L741 455 L710 486 L627 444 L549 486 Z"/>
  <path fill="#C0C6CC" d="M554 508 L627 472 L700 508 L678 540 L627 513 L576 540 Z"/>
  <path fill="#C9A24A" d="M582 559 L627 541 L672 559 L627 644 Z"/>
  <path fill="#E8C872" d="M624 644 H630 V675 H624 Z"/>
  <circle cx="627" cy="693" r="19" fill="#E8C872"/>
</g>
<text x="70" y="560" font-family="Cinzel, Georgia, serif" font-size="34" letter-spacing="22" fill="#E8C872">ARISTON</text>
<text x="72" y="590" font-family="ui-monospace, Menlo, monospace" font-size="13" letter-spacing="4" fill="#8d8262">COLLECT \xB7 VALIDATE \xB7 SCORE \xB7 PUBLISH</text>
<text x="1120" y="96" text-anchor="end" font-family="Cinzel, Georgia, serif" font-size="22" letter-spacing="10" fill="#C9A24A">CONFIGS OF THE DAY</text>
<text x="1118" y="238" text-anchor="end" font-family="Cinzel, Georgia, serif" font-size="150" fill="#E8C872">${nf(gold)}</text>
<text x="1120" y="278" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="15" letter-spacing="6" fill="#8d8262">GOLD-TIER \xB7 ENGINE-TESTED</text>
${row("ALIVE", nf(alive), 350)}
${row("P50 LATENCY", p50 === null ? "\u2014" : nf(p50) + " ms", 400, "#C9A24A")}
${row("SOURCES", (srcOk === null ? "\u2014" : nf(srcOk)) + " / " + (srcAll === null ? "\u2014" : nf(srcAll)), 450)}
<text x="1120" y="560" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="16" letter-spacing="4" fill="#8d8262">${esc(date)} \xB7 TEHRAN</text>
</svg>`;
}
__name(cardSVG, "cardSVG");
var MINI_APP_HTML = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>ARISTON \u26A1</title>
<!-- app build: D10.1 \u2014 single-sub mode switch \xB7 QR \xB7 filters \xB7 favorites \xB7 light/dark \xB7 operator chips -->
<script src="https://telegram.org/js/telegram-web-app.js" async><\/script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Vazirmatn:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Vazirmatn:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet"></noscript>
<style>
:root{--bg:#0C0A07;--bg2:#14110C;--card:rgba(232,200,114,.055);--card2:rgba(232,200,114,.12);
--line:rgba(232,200,114,.16);--line2:rgba(232,200,114,.38);
--gold:#E8C872;--gold2:#F5DFA0;--deep:#C9A24A;--silver:#C0C6CC;--bronze:#B87333;
--ok:#7ec97e;--bad:#e06c5a;--txt:#F3ECDD;--dim:#8d8262;--mono:'JetBrains Mono',ui-monospace,Menlo,monospace;
--cin:'Cinzel',serif}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--txt);font-family:'Vazirmatn',system-ui,sans-serif;font-size:15px;line-height:1.65}
body{min-height:100vh;background:
radial-gradient(700px 340px at 50% -90px,rgba(232,200,114,.17),transparent 70%),
radial-gradient(420px 260px at 8% 22%,rgba(201,162,74,.05),transparent 70%),
radial-gradient(420px 260px at 92% 60%,rgba(201,162,74,.045),transparent 70%);overflow-x:hidden}
.wrap{max-width:540px;margin:0 auto;padding:12px 16px calc(34px + env(safe-area-inset-bottom))}
/* \u2500\u2500\u2500\u2500\u2500 header \u2500\u2500\u2500\u2500\u2500 */
header{display:flex;align-items:center;gap:10px;padding:10px 2px 16px;animation:up .55s ease both}
.emblem{width:40px;height:34px;flex:0 0 auto;filter:drop-shadow(0 0 10px rgba(232,200,114,.35))}
.brandbox{display:flex;flex-direction:column;gap:1px}
.brand{font-family:var(--cin);font-weight:900;letter-spacing:.3em;font-size:16.5px;text-indent:.3em;
background:linear-gradient(180deg,#F7E5AF,#E8C872 55%,#B98F3E);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.brandsub{font-family:var(--mono);font-size:8.5px;letter-spacing:.3em;color:var(--dim);direction:ltr;text-align:left}
.hlive{margin-inline-start:auto;display:flex;align-items:center;gap:9px}
.livewrap{display:flex;align-items:center;gap:6px;font-family:var(--mono);font-size:9.5px;color:var(--gold);letter-spacing:.2em;
border:1px solid var(--line);border-radius:999px;padding:4px 10px;background:rgba(232,200,114,.05)}
.dot{width:6px;height:6px;border-radius:50%;background:var(--gold);animation:pulse 2.2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(232,200,114,.55)}70%{box-shadow:0 0 0 7px rgba(232,200,114,0)}100%{box-shadow:0 0 0 0 rgba(232,200,114,0)}}
.admchip{display:none;align-items:center;background:rgba(232,200,114,.1);border:1px solid var(--line2);color:var(--gold);
border-radius:999px;font-size:12px;padding:4px 10px;cursor:pointer;font-family:inherit;font-weight:700}
.admchip:active{transform:scale(.93)}
.refresh{background:rgba(232,200,114,.05);border:1px solid var(--line);color:var(--gold);width:32px;height:32px;border-radius:50%;font-size:14px;cursor:pointer;line-height:1;transition:transform .5s ease}
.refresh:active{transform:rotate(180deg)}
/* \u2500\u2500\u2500\u2500\u2500 hero \u2500\u2500\u2500\u2500\u2500 */
.hero{position:relative;border:1px solid var(--line2);border-radius:24px;padding:24px 20px 16px;overflow:hidden;text-align:center;
background:linear-gradient(168deg,rgba(232,200,114,.16),rgba(232,200,114,.035) 46%,rgba(232,200,114,.08));
box-shadow:0 18px 50px -22px rgba(232,200,114,.28);animation:up .55s .05s ease both}
.hero::before{content:'';position:absolute;inset:-40% -30% auto;height:200%;
background:conic-gradient(from 0deg,transparent 0 84%,rgba(232,200,114,.10) 91%,transparent 97%);
animation:orbit 9s linear infinite;pointer-events:none}
@keyframes orbit{to{transform:rotate(360deg)}}
.hero .kbar{position:absolute;top:0;inset-inline:0;height:2px;overflow:hidden}
.hero .kbar::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,var(--gold),transparent);
animation:kbar 2.8s ease-in-out infinite}
@keyframes kbar{0%{transform:translateX(-100%)}55%{transform:translateX(100%)}100%{transform:translateX(100%)}}
.hbadge{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line2);color:var(--gold);border-radius:999px;
padding:4px 14px;font-size:11.5px;font-weight:700;background:rgba(20,17,12,.55);animation:up .5s .12s ease both}
.hnum{font-family:var(--cin);font-weight:900;font-size:74px;line-height:1.02;margin-top:10px;color:var(--gold);direction:ltr;
text-shadow:0 0 34px rgba(232,200,114,.4);animation:up .5s .18s ease both}
.hlbl{font-weight:800;font-size:16px;margin-top:2px;animation:up .5s .24s ease both}
.hlbl .fire{display:inline-block;animation:flick 1.6s ease-in-out infinite}
@keyframes flick{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.14) rotate(4deg)}}
.hpill{display:flex;align-items:center;gap:0;margin:15px auto 4px;border:1px dashed var(--line2);border-radius:14px;overflow:hidden;
background:rgba(20,17,12,.5);max-width:420px;animation:up .5s .3s ease both}
.hpill>div{flex:1;padding:8px 10px;font-size:11px;color:var(--txt);min-width:0}
.hpill b{color:var(--gold);font-family:var(--mono);font-weight:700;direction:ltr;unicode-bidi:embed}
.hpill .sep{flex:0 0 1px;background:var(--line2);padding:0}
.heroerr{width:100%;margin-top:12px;background:rgba(232,200,114,.06);border:1px dashed rgba(232,200,114,.35);color:var(--dim);border-radius:12px;padding:9px 12px;font-size:12px;cursor:pointer;font-family:inherit}
.retrybtn{margin-top:10px;background:none;border:1px solid var(--line);color:var(--gold);border-radius:10px;padding:6px 16px;cursor:pointer;font-family:inherit;font-size:13px}
/* \u2500\u2500\u2500\u2500\u2500 stat grid \u2500\u2500\u2500\u2500\u2500 */
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.stat{position:relative;border:1px solid var(--line);border-radius:18px;background:linear-gradient(160deg,rgba(232,200,114,.07),rgba(232,200,114,.02));
padding:13px 14px 11px;overflow:hidden;animation:up .5s ease both;transition:transform .15s ease,border-color .25s ease}
.stat:nth-child(1){animation-delay:.36s}.stat:nth-child(2){animation-delay:.42s}
.stat:nth-child(3){animation-delay:.48s}.stat:nth-child(4){animation-delay:.54s}
.stat:active{transform:scale(.97);border-color:var(--line2)}
.stat .ic{position:absolute;top:11px;inset-inline-end:11px;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;
font-size:15px;background:rgba(232,200,114,.09);border:1px solid var(--line)}
.stat .badge{position:absolute;top:12px;inset-inline-start:12px;font-family:var(--mono);font-size:8.5px;letter-spacing:.14em;color:var(--bg);
background:var(--gold);border-radius:6px;padding:2.5px 7px;font-weight:700}
.stat .badge.alt{background:var(--silver)}.stat .badge.warm{background:var(--bronze);color:#14110C}
.stat .v{margin-top:34px;font-family:var(--mono);font-weight:700;font-size:22px;direction:ltr;text-align:start;color:var(--txt)}
.stat .v small{font-size:11px;color:var(--dim);font-weight:400}
.stat .k{font-size:11.5px;color:var(--dim);margin-top:1px;font-weight:500}
/* \u2500\u2500\u2500\u2500\u2500 bank strip \u2500\u2500\u2500\u2500\u2500 */
.bank{display:none;align-items:center;gap:10px;margin-top:10px;border:1px solid var(--line);border-radius:16px;
background:linear-gradient(120deg,rgba(232,200,114,.09),rgba(201,162,74,.03));padding:11px 14px;animation:up .5s .6s ease both}
.bank .bic{width:34px;height:34px;flex:0 0 auto;display:grid;place-items:center;font-size:16px;border-radius:11px;background:rgba(232,200,114,.1);border:1px solid var(--line)}
.bank .bt{flex:1;min-width:0}
.bank .bt .b1{font-size:12.5px;font-weight:700}
.bank .bt .b2{font-size:10.5px;color:var(--dim);font-family:var(--mono);direction:ltr;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bank .bdots{display:flex;gap:5px;flex:0 0 auto}
.bdot{width:9px;height:9px;border-radius:50%}
.bdot.h{background:var(--ok);box-shadow:0 0 7px rgba(126,201,126,.7);animation:pulse2 2.6s infinite}
.bdot.s{background:var(--bronze)}
.bdot.q{background:var(--bad)}
/* D9/U2 \u2014 7-day health sparkline */
.hstrip{margin:10px 2px 0;padding:10px 12px;border:1px solid rgba(232,200,114,.14);border-radius:14px;background:rgba(0,0,0,.22);animation:up .5s ease both}
.hstrip .ht{font-size:11.5px;color:var(--dim);margin-bottom:8px}
.hbars{display:flex;gap:6px;align-items:flex-end;height:56px}
.hbar{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end}
.hbar i{display:block;width:100%;max-width:26px;background:linear-gradient(180deg,#F5DFA0,#C9A24A);border-radius:4px 4px 2px 2px;min-height:5px}
.hbar i.na{background:rgba(232,200,114,.15)}
.hbar span{font-size:8.5px;color:var(--dim);font-family:var(--mono)}
@keyframes pulse2{0%,100%{opacity:1}50%{opacity:.45}}
/* \u2500\u2500\u2500\u2500\u2500 sections \u2500\u2500\u2500\u2500\u2500 */
.sec{display:flex;align-items:center;gap:10px;margin:26px 2px 4px;animation:up .5s .14s ease both}
.sec h2{font-size:14px;font-weight:800;margin:0;color:var(--gold);white-space:nowrap}
.sec .rule{flex:1;height:1px;background:linear-gradient(90deg,var(--line),transparent)}
.sec .stitle{font-size:10.5px;color:var(--dim);font-weight:400;white-space:nowrap}
.hint{font-size:11px;color:var(--dim);margin:5px 2px 10px}
/* \u2500\u2500\u2500\u2500\u2500 sort chips \u2500\u2500\u2500\u2500\u2500 */
.chips{display:flex;gap:7px;margin:10px 0 12px;animation:up .5s .1s ease both}
.schip{flex:1;border:1px solid var(--line);background:rgba(232,200,114,.04);color:var(--dim);border-radius:999px;
padding:7px 6px;font-size:11px;cursor:pointer;font-family:inherit;font-weight:600;transition:all .22s ease;white-space:nowrap}
.schip.on{background:var(--gold);color:#14110C;border-color:var(--gold);box-shadow:0 4px 18px -6px rgba(232,200,114,.55)}
.schip:active{transform:scale(.95)}
/* \u2500\u2500\u2500\u2500\u2500 gold cards \u2500\u2500\u2500\u2500\u2500 */
.gcard{border:1px solid var(--line);border-radius:16px;background:linear-gradient(150deg,rgba(232,200,114,.07),rgba(232,200,114,.025));
padding:12px 14px;margin-bottom:9px;cursor:pointer;position:relative;transition:transform .13s ease,border-color .2s ease}
.gcard:active{transform:scale(.975);border-color:var(--line2)}
.gtop{display:flex;align-items:center;gap:9px}
.rank{font-size:16px;width:28px;text-align:center;flex:0 0 auto}
.rank.num{font-family:var(--mono);font-size:12px;color:var(--dim);font-weight:700}
.chip{font-family:var(--mono);font-size:9.5px;letter-spacing:.06em;border:1px solid;border-radius:7px;padding:2.5px 8px;flex:0 0 auto;font-weight:700}
.chip.vless{color:var(--gold);border-color:rgba(232,200,114,.45);background:rgba(232,200,114,.06)}
.chip.trojan{color:var(--silver);border-color:rgba(192,198,204,.45)}
.chip.hysteria2,.chip.hy2,.chip.tuic{color:var(--bronze);border-color:rgba(184,115,51,.5)}
.chip.vmess,.chip.ss,.chip.other{color:var(--txt);border-color:rgba(243,236,221,.35)}
.host{font-family:var(--mono);font-size:11.5px;color:var(--txt);opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:ltr;flex:1;text-align:left}
.livedot{width:8px;height:8px;border-radius:50%;background:var(--ok);flex:0 0 auto;box-shadow:0 0 8px rgba(126,201,126,.75);animation:pulse2 2.4s infinite}
.metrics{display:flex;gap:6px;align-items:center;flex:0 0 auto;margin-inline-start:auto}
.ema{font-family:var(--mono);font-size:11.5px;font-weight:700}
.ema.g{color:var(--gold)}.ema.s{color:var(--silver)}.ema.b{color:var(--bronze)}
.lat{font-family:var(--mono);font-size:10.5px;color:var(--dim);border:1px solid var(--line);border-radius:7px;padding:1.5px 7px}
.gfoot{display:flex;align-items:center;gap:12px;margin-top:9px;padding-top:9px;border-top:1px dashed rgba(232,200,114,.13)}
.fb{background:none;border:none;color:var(--dim);font-size:12.5px;cursor:pointer;padding:0 2px;font-family:inherit;display:inline-flex;align-items:center;gap:4px;transition:color .2s}
.fb.on{color:var(--gold)}
.fb:disabled{opacity:.45;cursor:default}
.fb.pop{animation:pop .35s ease}
@keyframes pop{0%{transform:scale(1)}45%{transform:scale(1.35)}100%{transform:scale(1)}}
.gfoot .ok{font-family:var(--mono);font-size:10px;color:var(--dim);margin-inline-start:auto;direction:ltr}
/* \u2500\u2500\u2500\u2500\u2500 history + sub cards \u2500\u2500\u2500\u2500\u2500 */
.scard{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:14px;background:rgba(232,200,114,.04);
padding:10px 12px;margin-top:8px;cursor:pointer;transition:transform .13s ease,border-color .2s ease;animation:up .4s ease both}
.scard:active{transform:scale(.98);border-color:var(--line2)}
.scard .host{font-family:var(--mono);font-size:11px;opacity:.85}
.scard .ping{font-family:var(--mono);font-size:10px;color:var(--dim);border:1px solid var(--line);border-radius:7px;padding:1.5px 7px;flex:0 0 auto}
.mk{background:none;border:1px solid var(--line);border-radius:9px;font-size:12px;width:31px;height:27px;cursor:pointer;line-height:1;flex:0 0 auto;padding:0;transition:all .2s}
.mk.ok.on{border-color:rgba(232,200,114,.6);background:rgba(232,200,114,.16)}
.mk.bad.on{border-color:rgba(224,108,90,.55);background:rgba(224,108,90,.16)}
.rot{font-family:var(--mono);font-size:10px;color:var(--gold);border:1px dashed var(--line2);border-radius:8px;padding:2px 8px;flex:0 0 auto;font-weight:700}
.hclear{display:none;background:none;border:1px solid var(--line);border-radius:9px;color:var(--dim);font-size:11px;padding:3px 9px;cursor:pointer;font-family:inherit}
.hclear:active{transform:scale(.94)}
/* \u2500\u2500\u2500\u2500\u2500 subscription CTA \u2500\u2500\u2500\u2500\u2500 */
.sub{border:1px solid var(--line2);border-radius:20px;padding:18px 16px;overflow:hidden;position:relative;
background:linear-gradient(165deg,rgba(232,200,114,.2),rgba(232,200,114,.05) 55%,rgba(232,200,114,.1));
animation:up .5s .2s ease both;box-shadow:0 16px 44px -22px rgba(232,200,114,.35)}
.sub .t{font-weight:800;font-size:15px;color:var(--gold2)}
.sub .url{font-family:var(--mono);font-size:10.5px;color:var(--dim);direction:ltr;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:10px 0 12px;border:1px dashed var(--line2);border-radius:11px;padding:10px 12px;background:rgba(12,10,7,.5)}
.sub .meta{font-size:11.5px;color:var(--dim);margin-top:9px}
.btn{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--gold);color:#14110C;background:linear-gradient(180deg,#F5DFA0,#E8C872);
border-radius:999px;padding:9px 20px;font-size:12.5px;cursor:pointer;font-family:inherit;font-weight:800;
box-shadow:0 8px 22px -8px rgba(232,200,114,.6);transition:transform .15s ease}
.btn:active{transform:scale(.96)}
.more{width:100%;border:1px dashed var(--line2);background:none;color:var(--gold);border-radius:13px;padding:11px;font-size:12.5px;cursor:pointer;font-family:inherit;font-weight:700}
footer{margin-top:30px;display:flex;justify-content:center;gap:16px;font-family:var(--mono);font-size:9.5px;color:var(--dim);letter-spacing:.12em;animation:up .5s ease both}
footer a{color:var(--dim);text-decoration:none}
footer a:hover{color:var(--gold)}
/* \u2500\u2500\u2500\u2500\u2500 fx \u2500\u2500\u2500\u2500\u2500 */
.toast{position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(18px);opacity:0;transition:.25s ease;
background:rgba(30,26,19,.95);border:1px solid var(--line2);color:var(--txt);border-radius:999px;padding:9px 18px;font-size:12.5px;pointer-events:none;z-index:9}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
.sk{height:58px;border-radius:16px;border:1px solid var(--line);margin-bottom:9px;background:linear-gradient(90deg,var(--card) 25%,var(--card2) 50%,var(--card) 75%);background-size:200% 100%;animation:sh 1.3s infinite}
@keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.err{border:1px dashed rgba(224,108,90,.5);color:#d8a18c;border-radius:14px;padding:14px;font-size:12.5px;text-align:center}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}}
/* \u2500\u2500\u2500\u2500\u2500 D8/U4 \u2014 light theme (same golden palette on cream) \u2500\u2500\u2500\u2500\u2500 */
body.light{--bg:#F4EEDF;--bg2:#FBF7EC;--card:rgba(184,115,51,.07);--card2:rgba(184,115,51,.14);
--line:rgba(146,102,42,.22);--line2:rgba(146,102,42,.45);
--gold:#B8860B;--gold2:#8a6a14;--deep:#9A6B1F;--txt:#2A2113;--dim:#7d6f52}
body.light{background:
radial-gradient(700px 340px at 50% -90px,rgba(184,134,11,.14),transparent 70%),
radial-gradient(420px 260px at 8% 22%,rgba(154,107,31,.06),transparent 70%),
radial-gradient(420px 260px at 92% 60%,rgba(154,107,31,.05),transparent 70%)}
body.light .stat,body.light .gcard,body.light .scard{background:linear-gradient(160deg,rgba(184,115,51,.08),rgba(184,115,51,.03))}
body.light .toast{background:rgba(251,247,236,.97);color:#2A2113;border-color:var(--line2)}
body.light .sub .url,body.light .hpill{background:rgba(255,253,246,.7)}
body.light .hbadge,body.light .livewrap{background:rgba(251,247,236,.75)}
body.light .brand{background:linear-gradient(180deg,#8a6a14,#B8860B 55%,#6e520a);-webkit-background-clip:text;background-clip:text}
body.light .hnum{color:#B8860B;text-shadow:0 0 24px rgba(184,134,11,.25)}
body.light .chip.vless{background:rgba(184,134,11,.07)}
body.light .sk{background:linear-gradient(90deg,var(--card) 25%,var(--card2) 50%,var(--card) 75%);background-size:200% 100%}
/* \u2500\u2500\u2500\u2500\u2500 D8/S \u2014 sub mode switch + advanced links \u2500\u2500\u2500\u2500\u2500 */
.msw{display:flex;gap:0;margin:12px 0 4px;border:1px solid var(--line2);border-radius:13px;overflow:hidden;background:rgba(12,10,7,.45)}
body.light .msw{background:rgba(255,253,246,.7)}
.msw button{flex:1;border:none;background:none;color:var(--dim);font-family:inherit;font-size:11.5px;font-weight:700;padding:9px 4px;cursor:pointer;transition:all .2s}
.msw button+button{border-inline-start:1px solid var(--line)}
.msw button.on{background:var(--gold);color:#14110C}
.msw button:active{transform:scale(.95)}
.mswnote{font-size:10.5px;color:var(--dim);margin-top:7px}
.adv{margin-top:12px;border:1px dashed var(--line);border-radius:13px;overflow:hidden}
.adv>summary{cursor:pointer;list-style:none;padding:9px 13px;font-size:11.5px;color:var(--dim);font-weight:700;user-select:none}
.adv>summary::-webkit-details-marker{display:none}
.adv>summary::after{content:' \u2304';float:left}
.adv[open]>summary::after{content:' \u2303'}
.adv .arow{display:flex;align-items:center;gap:8px;padding:8px 13px;border-top:1px solid var(--line)}
.adv .arow .url{flex:1;min-width:0;font-family:var(--mono);font-size:9.5px;color:var(--dim);direction:ltr;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.adv .arow .tag{font-size:10px;color:var(--gold);flex:0 0 auto;font-weight:700}
.mini2{background:none;border:1px solid var(--line);color:var(--gold);border-radius:8px;font-size:10.5px;padding:4px 10px;cursor:pointer;font-family:inherit;font-weight:700;flex:0 0 auto}
.mini2:active{transform:scale(.94)}
/* \u2500\u2500\u2500\u2500\u2500 D8/U1 \u2014 QR modal \u2500\u2500\u2500\u2500\u2500 */
.qmodal{position:fixed;inset:0;display:none;align-items:center;justify-content:center;z-index:99;background:rgba(8,6,3,.78);backdrop-filter:blur(3px)}
.qmodal.show{display:flex}
.qbox{background:var(--bg2);border:1px solid var(--line2);border-radius:22px;padding:20px 18px 16px;text-align:center;max-width:86vw;animation:up .3s ease both}
.qbox .qt{font-weight:800;font-size:14px;color:var(--gold);margin-bottom:4px}
.qbox .qh{font-size:10.5px;color:var(--dim);margin-top:9px;max-width:250px}
.qbox canvas{border-radius:14px;width:232px;height:232px;display:block;margin:10px auto 0;background:#FFFDF6;padding:10px;box-sizing:content-box}
.qbox .qclose{margin-top:13px;background:none;border:1px solid var(--line2);color:var(--txt);border-radius:999px;padding:7px 22px;font-family:inherit;font-size:12px;cursor:pointer}
/* \u2500\u2500\u2500\u2500\u2500 D8/U2 \u2014 gold filters \u2500\u2500\u2500\u2500\u2500 */
.frow{display:flex;gap:6px;margin:9px 0 0;flex-wrap:wrap;align-items:center}
.fchip{border:1px solid var(--line);background:rgba(232,200,114,.04);color:var(--dim);border-radius:999px;padding:5px 11px;font-size:10.5px;cursor:pointer;font-family:var(--mono);font-weight:600;transition:all .18s}
.fchip.on{background:var(--gold);color:#14110C;border-color:var(--gold)}
.fchip:active{transform:scale(.94)}
.fsearch{flex:1;min-width:120px;background:rgba(12,10,7,.4);border:1px solid var(--line);color:var(--txt);border-radius:999px;padding:6px 12px;font-family:var(--mono);font-size:11px;direction:ltr}
body.light .fsearch{background:rgba(255,253,246,.8)}
.fsearch::placeholder{color:var(--dim)}
.fmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 2px 0}
.fcount{font-family:var(--mono);font-size:10px;color:var(--dim);direction:ltr}
.copyall{background:none;border:1px solid var(--line2);color:var(--gold);border-radius:9px;font-size:10.5px;padding:4px 11px;cursor:pointer;font-family:inherit;font-weight:700}
.copyall:active{transform:scale(.94)}
/* \u2500\u2500\u2500\u2500\u2500 D8/U3 \u2014 favorites star \u2500\u2500\u2500\u2500\u2500 */
.star{background:none;border:none;color:var(--dim);font-size:14px;cursor:pointer;padding:0 1px;line-height:1;transition:color .2s,transform .15s}
.star.on{color:var(--gold);text-shadow:0 0 9px rgba(232,200,114,.55)}
.star.pop{animation:pop .35s ease}
.favclear{display:none;background:none;border:1px solid var(--line);border-radius:9px;color:var(--dim);font-size:11px;padding:3px 9px;cursor:pointer;font-family:inherit}
.opchip{font-family:var(--mono);font-size:9px;border:1px solid rgba(126,201,126,.4);color:var(--ok);border-radius:6px;padding:1.5px 6px;flex:0 0 auto;font-weight:700;white-space:nowrap}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <svg class="emblem" viewBox="327 239 600 510" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#E8C872" d="M627 253 L608 362 L513 455 L537 519 L341 735 Z"/>
      <path fill="#E8C872" d="M627 253 L646 362 L741 455 L717 519 L913 735 Z"/>
      <path fill="#B87333" d="M513 455 L627 396 L741 455 L710 486 L627 444 L549 486 Z"/>
      <path fill="#C0C6CC" d="M554 508 L627 472 L700 508 L678 540 L627 513 L576 540 Z"/>
      <path fill="#C9A24A" d="M582 559 L627 541 L672 559 L627 644 Z"/>
      <path fill="#E8C872" d="M624 644 H630 V675 H624 Z"/>
      <circle cx="627" cy="693" r="19" fill="#E8C872"/>
    </svg>
    <div class="brandbox">
      <div class="brand">ARISTON</div>
      <div class="brandsub">TELEGRAM PROTOCOL \xB7 v5.0</div>
    </div>
    <div class="hlive">
      <button class="admchip" id="admChip" style="display:none" aria-label="admin">\u{1F6E0} \u067E\u0646\u0644</button>
      <div class="livewrap"><span class="dot"></span><span>LIVE</span></div>
      <button class="refresh" id="themeBtn" aria-label="theme" style="font-size:13px">\u{1F319}</button>
      <button class="refresh" id="refresh" aria-label="refresh">\u27F3</button>
    </div>
  </header>

  <section class="hero">
    <div class="kbar"></div>
    <div class="hbadge">\u2728 <span id="heroBadge">\u2026</span></div>
    <div class="hnum" id="heroNum">\u2014</div>
    <div class="hlbl"><span id="heroLbl">\u2026</span> <span class="fire">\u{1F525}</span></div>
    <div class="hpill">
      <div><span id="heroSubA">\u2026</span></div>
      <div class="sep"></div>
      <div><b id="heroSubB">\u2026</b></div>
    </div>
    <button class="heroerr" id="heroErr" style="display:none">\u26A0 <span id="heroErrTx"></span></button>
  </section>

  <div class="grid">
    <div class="stat"><span class="badge" id="stAliveB">ONLINE</span><div class="ic">\u2714\uFE0F</div><div class="v" id="stAlive">\u2014</div><div class="k" id="stAliveK">\u2026</div></div>
    <div class="stat"><span class="badge alt" id="stP50B">FAST</span><div class="ic">\u26A1</div><div class="v" id="stP50">\u2014</div><div class="k" id="stP50K">\u2026</div></div>
    <div class="stat"><span class="badge warm" id="stSrcB">\u2014</span><div class="ic">\u{1F4E1}</div><div class="v" id="stSrc">\u2014</div><div class="k" id="stSrcK">\u2026</div></div>
    <div class="stat"><span class="badge" id="stRunB">\u2014</span><div class="ic">\u23F1\uFE0F</div><div class="v" id="stRun">\u2014</div><div class="k" id="stRunK">\u2026</div></div>
  </div>

  <div class="bank" id="bankStrip">
    <div class="bic">\u{1F3E6}</div>
    <div class="bt">
      <div class="b1" id="bankT1">\u2026</div>
      <div class="b2" id="bankT2">\u2014</div>
    </div>
    <div class="bdots"><span class="bdot h"></span><span class="bdot s"></span><span class="bdot q"></span></div>
  </div>

  <div class="hstrip" id="healthStrip" style="display:none">
    <div class="ht" id="healthTitle">\u2026</div>
    <div class="hbars" id="healthBars"></div>
  </div>

  <div class="sec" id="histSec" style="display:none"><h2 id="histTitle">\u2026</h2><div class="rule"></div><button class="hclear" id="histClear">\u{1F5D1}</button></div>
  <div class="hint" id="histHint" style="display:none"></div>
  <div id="histList"></div>

  <div class="sec" id="favSec" style="display:none"><h2 id="favTitle">\u2026</h2><div class="rule"></div><button class="favclear" id="favClear">\u{1F5D1}</button></div>
  <div class="hint" id="favHint" style="display:none"></div>
  <div id="favList"></div>

  <div class="sec"><h2 id="subTitle">\u2026</h2><div class="rule"></div></div>
  <div class="hint" id="subHint">\u2026</div>
  <div class="sub" id="subCard">\u2026</div>

  <footer>
    <a href="https://epodoniosz.github.io/ARISTON/" target="_blank" id="ftSite">PAGES</a>
    <a href="https://github.com/EPODONIOSz/ARISTON" target="_blank">GITHUB</a>
    <span>D12.0 \xB7 V5.0</span>
  </footer>
</div>
<div class="toast" id="toast"></div>
<div class="qmodal" id="qmodal"><div class="qbox"><div class="qt" id="qTitle">QR</div><canvas id="qCanvas" width="264" height="264"></canvas><div class="qh" id="qHint"></div><button class="qclose" id="qClose">\u2715</button></div></div>

<script>
var I18N = {
  fa: {hero_badge:'\u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u0644\u062D\u0638\u0647\u200C\u0627\u06CC', hero_lbl:'\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0637\u0644\u0627\u06CC\u06CC',
    hero_a:'\u0628\u0631\u06AF\u0632\u06CC\u062F\u0647 \u0627\u0632 \u0628\u06CC\u0646 {alive} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0633\u0627\u0644\u0645', hero_b:'\u062F\u0648\u0631 {run}',
    st_online:'ONLINE', st_fast:'FAST', st_alive:'\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0633\u0627\u0644\u0645 \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F\u0647', st_p50:'\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u067E\u06CC\u0646\u06AF \u0634\u0628\u06A9\u0647',
    st_src:'\u0645\u0646\u0627\u0628\u0639 \u0641\u0639\u0627\u0644 \u0648 \u0627\u0633\u06A9\u0646\u200C\u0634\u062F\u0647', st_run:'\u0622\u062E\u0631\u06CC\u0646 \u067E\u0627\u06CC\u0634 \u0648 \u062A\u0633\u062A',
    bank_t1:'\u0628\u0627\u0646\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF: {n} \u062E\u0648\u0634\u200C\u0633\u0627\u0628\u0642\u0647', bank_t2:'HIT {hit}% \xB7 PASS2 +{p2} \xB7 \u0633\u0627\u0628\u0642\u0647 {streak}x',
    health_t:'\u{1F4C8} \u0633\u0644\u0627\u0645\u062A \u06F7 \u0631\u0648\u0632 \u0627\u062E\u06CC\u0631 \u2014 \u0646\u0631\u062E \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0627\u0646\u06A9',
    sort_fast:'\u26A1 \u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646 \u067E\u06CC\u0646\u06AF', sort_ok:'\u2705 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0646\u0631\u062E', sort_vote:'\u{1F44D} \u0645\u062D\u0628\u0648\u0628\u200C\u062A\u0631\u06CC\u0646',
    rel_min:'{n} \u062F\u0642\u06CC\u0642\u0647 \u067E\u06CC\u0634', rel_hour:'{n} \u0633\u0627\u0639\u062A \u067E\u06CC\u0634', rel_day:'{n} \u0631\u0648\u0632 \u067E\u06CC\u0634',
    gold_t:'\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0637\u0644\u0627\u06CC\u06CC', gold_st:'\u0628\u0631\u062A\u0631\u06CC\u0646\u200C\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u067E\u06CC\u0646\u06AF \u0648 \u062A\u0633\u062A\u200C\u0647\u0627', gold_hint:'\u0631\u0648\u06CC \u06A9\u0627\u0631\u062A \u0628\u0632\u0646 \u062A\u0627 \u06A9\u067E\u06CC \u0628\u0634\u0647 \xB7 \u{1F44D} \u06CC\u0639\u0646\u06CC \u0628\u0631\u0627\u062A \u06A9\u0627\u0631 \u06A9\u0631\u062F',
    more:'\u0646\u0645\u0627\u06CC\u0634 \u0628\u06CC\u0634\u062A\u0631', copied:'\u06A9\u067E\u06CC \u0634\u062F \u2705', voted:'\u0645\u0645\u0646\u0648\u0646! \u062B\u0628\u062A \u0634\u062F \u{1F64F}',
    hist_t:'\u062A\u0627\u0631\u06CC\u062E\u0686\u0647 \u0645\u0646', hist_hint:'\u0622\u062E\u0631\u06CC\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u06A9\u067E\u06CC \u06A9\u0631\u062F\u06CC \u2014 \u062A\u0627 \u06F2\u06F0 \u0645\u0648\u0631\u062F\u060C \u0647\u0645\u06CC\u0634\u0647 \u0647\u0645\u06CC\u0646\u200C\u062C\u0627\u0646', hist_empty:'\u0647\u0646\u0648\u0632 \u0686\u06CC\u0632\u06CC \u06A9\u067E\u06CC \u0646\u06A9\u0631\u062F\u06CC \u2014 \u0627\u0632 \xAB\u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627\u06CC \u0645\u0646\xBB \u0634\u0631\u0648\u0639 \u06A9\u0646', hist_cleared:'\u062A\u0627\u0631\u06CC\u062E\u0686\u0647 \u067E\u0627\u06A9 \u0634\u062F',
    sub_t:'\u0637\u0644\u0627\u06CC\u06CC\u200C\u0647\u0627\u06CC \u0645\u0646', sub_note:'\u0647\u0631 \u0628\u0627\u0631 \u0627\u067E\u062A \u0631\u0648 \u0622\u067E\u062F\u06CC\u062A \u06A9\u0646\u06CC\u060C \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0645\u062E\u0635\u0648\u0635 \u062E\u0648\u062F\u062A \u0645\u06CC\u200C\u0631\u0633\u0647 (\u062A\u0639\u0648\u06CC\u0636 \u0631\u0648\u0632\u0627\u0646\u0647 \u06CC\u0627 \u0647\u0631 \u062F\u0648\u0631 \u062A\u0633\u062A)', sub_st:'\u0633\u0627\u0628 \u0634\u062E\u0635\u06CC + \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0637\u0644\u0627\u06CC\u06CC \u062E\u0648\u062F\u062A \u2014 \u06CC\u06A9 \u0644\u06CC\u0646\u06A9\u060C \u0647\u0645\u06CC\u0634\u0647 \u062A\u0627\u0632\u0647', sub_quota:'{n} \u0627\u0632 {q} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0641\u0639\u0627\u0644', sub_ref_hint:'\u0644\u06CC\u0646\u06A9 \u0647\u06CC\u0686\u200C\u0648\u0642\u062A \u0639\u0648\u0636 \u0646\u0645\u06CC\u200C\u0634\u0647\u061B \u0645\u062D\u062A\u0648\u0627\u0634 \u0647\u0631 \u062F\u0648\u0631 \u062A\u0633\u062A \u062A\u0627\u0632\u0647 \u0645\u06CC\u200C\u0634\u0647. \u0628\u0627 \u062F\u0639\u0648\u062A \u062F\u0648\u0633\u062A\u0627\u0646\u060C \u0633\u0647\u0645\u06CC\u0647\u200C\u0627\u062A \u062A\u0627 {cap} \u062A\u0627 \u0645\u06CC\u200C\u0634\u0647.', sub_copy:'\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9',
    sub_meta:'\u0627\u067E\u0631\u0627\u062A\u0648\u0631: {o} \xB7 \u0627\u067E: {c}', sub_need:'\u0627\u0648\u0644 \u062A\u0648\u06CC \u0631\u0628\u0627\u062A /start \u0631\u0648 \u0628\u0632\u0646', open_tg:'\u062C\u0647\u062A \u062F\u0631\u06CC\u0627\u0641\u062A \u0627\u0634\u062A\u0631\u0627\u06A9 \u0634\u062E\u0635\u06CC\u060C \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0631\u0648 \u062F\u0627\u062E\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0627\u0632 \u06A9\u0646',
    mk_ok:'\u0648\u0635\u0644 \u0634\u062F', mk_fail:'\u0648\u0635\u0644 \u0646\u0634\u062F', my10:'\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0645\u062E\u0635\u0648\u0635 \u0645\u0646', rot_day:'\u062A\u0639\u0648\u06CC\u0636: \u0631\u0648\u0632\u0627\u0646\u0647', rot_run:'\u062A\u0639\u0648\u06CC\u0636: \u0647\u0631 \u062F\u0648\u0631 \u062A\u0633\u062A',
    marked:'\u062B\u0628\u062A \u0634\u062F', fail:'\u0646\u062A\u0648\u0646\u0633\u062A\u0645 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0648 \u0628\u06AF\u06CC\u0631\u0645 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0645\u062A\u062D\u0627\u0646 \u06A9\u0646', isp_other:'\u0647\u0645\u0647', cl_other:'\u0633\u0627\u06CC\u0631',
    qr_t:'\u0627\u0634\u062A\u0631\u0627\u06A9 \u0645\u0646 \xB7 QR', qr_hint:'\u062A\u0648\u06CC \u0627\u067E \u062F\u0648\u0645 (\u06CC\u0627 \u062F\u0633\u06A9\u062A\u0627\u067E) \u0627\u0632 \u062D\u0627\u0644\u062A \xAB\u0627\u0633\u06A9\u0646 QR\xBB \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646 \u2014 \u0644\u06CC\u0646\u06A9 \u0628\u062F\u0648\u0646 \u06A9\u067E\u06CC\u200C\u067E\u06CC\u0633\u062A \u0648\u0627\u0631\u062F \u0645\u06CC\u200C\u0634\u0647',
    fav_t:'\u067E\u0633\u0646\u062F\u06CC\u062F\u0647\u200C\u0647\u0627\u06CC \u0645\u0646', fav_hint:'\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u0633\u062A\u0627\u0631\u0647\u200C\u0632\u062F\u06CC \u2014 \u062A\u0627 \u06F5\u06F0 \u0645\u0648\u0631\u062F\u060C \u0647\u0645\u06CC\u0634\u0647 \u0647\u0645\u06CC\u0646\u200C\u062C\u0627\u0646', fav_empty:'\u0647\u0646\u0648\u0632 \u0686\u06CC\u0632\u06CC \u0633\u062A\u0627\u0631\u0647 \u0646\u0632\u062F\u06CC \u2014 \u0631\u0648\u06CC \u2B50 \u06A9\u0627\u0631\u062A\u200C\u0647\u0627 \u0628\u0632\u0646',
    fav_saved:'\u2B50 \u0633\u062A\u0627\u0631\u0647 \u062E\u0648\u0631\u062F', fav_gone:'\u0627\u0632 \u067E\u0633\u0646\u062F\u06CC\u062F\u0647\u200C\u0647\u0627 \u062D\u0630\u0641 \u0634\u062F', fav_only:'\u2B50 \u0641\u0642\u0637 \u0633\u062A\u0627\u0631\u0647\u200C\u062F\u0627\u0631\u0647\u0627',
    search_ph:'\u062C\u0633\u062A\u062C\u0648\u06CC \u0647\u0627\u0633\u062A\u2026', copy_all:'\u06A9\u067E\u06CC \u0647\u0645\u0647 ({n})', copied_n:'{n} \u06A9\u0627\u0646\u0641\u06CC\u06AF \u06A9\u067E\u06CC \u0634\u062F \u2705',
    msw_mine:'\u0641\u0642\u0637 \u0645\u062E\u0635\u0648\u0635 \u0645\u0646', msw_gold:'\u0641\u0642\u0637 \u0628\u0631\u062A\u0631\u06CC\u0646\u200C\u0647\u0627', msw_mix:'\u062A\u0631\u06A9\u06CC\u0628\u06CC',
    msw_note:'\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u0647\u06CC\u0686\u200C\u0648\u0642\u062A \u0639\u0648\u0636 \u0646\u0645\u06CC\u200C\u0634\u0647\u061B \u0641\u0642\u0637 \u0645\u062D\u062A\u0648\u0627\u0634 \u0628\u0627 \u0647\u0645\u06CC\u0646 \u0633\u0648\u06CC\u06CC\u0686 \u0639\u0648\u0636 \u0645\u06CC\u200C\u0634\u0647. \u0628\u0639\u062F \u0627\u0632 \u062A\u063A\u06CC\u06CC\u0631\u060C \xAB\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\xBB \u0627\u067E\u062A \u0631\u0648 \u0628\u0632\u0646.',
    msw_saved:'\u062D\u0627\u0644\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2705', adv_t:'\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 (\u0628\u0631\u0627\u06CC \u062D\u0631\u0641\u0647\u200C\u0627\u06CC\u200C\u0647\u0627)',
    tag_mine:'\u0634\u062E\u0635\u06CC', tag_gold:'\u0628\u0631\u062A\u0631\u06CC\u0646\u200C\u0647\u0627', tag_mix:'\u062A\u0631\u06A9\u06CC\u0628\u06CC', qr_btn:'QR', copy_btn:'\u06A9\u067E\u06CC',
    wall_t:'\u0639\u0636\u0648\u06CC\u062A \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644 \u0644\u0627\u0632\u0645 \u0627\u0633\u062A', wall_d:'\u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0622\u0631\u06CC\u0633\u062A\u0648\u0646 \u0628\u0627\u06CC\u062F \u0639\u0636\u0648 \u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC \u0628\u0627\u0634\u06CC. \u0639\u0636\u0648 \u0634\u0648 \u0648 \u062F\u06A9\u0645\u0647\u0654 \u0628\u0631\u0631\u0633\u06CC \u0631\u0648 \u0628\u0632\u0646.', wall_btn:'\u0639\u0636\u0648\u06CC\u062A \u062F\u0631 @Ariston_CH', wall_check:'\u2705 \u0639\u0636\u0648 \u0634\u062F\u0645 \u2014 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646', wall_ok:'\u062E\u0648\u0634 \u0628\u0631\u06AF\u0634\u062A\u06CC! \u0647\u0645\u0647\u200C\u0686\u06CC\u0632 \u0641\u0639\u0627\u0644 \u0634\u062F \u2705', wall_still:'\u0647\u0646\u0648\u0632 \u0639\u0636\u0648 \u06A9\u0627\u0646\u0627\u0644 \u0646\u0634\u062F\u06CC \u{1F615}'},
  en: {hero_badge:'Smart live selection', hero_lbl:'gold configs',
    hero_a:'refined from {alive} alive configs', hero_b:'run {run}',
    st_online:'ONLINE', st_fast:'FAST', st_alive:'Alive configs verified', st_p50:'Network avg ping',
    st_src:'Active scanned sources', st_run:'Last scan & test',
    bank_t1:'Config bank: {n} known-good', bank_t2:'HIT {hit}% \xB7 PASS2 +{p2} \xB7 streak {streak}x',
    health_t:'\u{1F4C8} Last 7 days \u2014 bank hit rate',
    sort_fast:'\u26A1 Fastest ping', sort_ok:'\u2705 Best rate', sort_vote:'\u{1F44D} Most voted',
    rel_min:'{n} min ago', rel_hour:'{n} h ago', rel_day:'{n} d ago',
    gold_t:'Gold configs', gold_st:'ranked by ping & test results', gold_hint:'tap a card to copy \xB7 \u{1F44D} = it worked for you',
    more:'Show more', copied:'Copied \u2705', voted:'Recorded \u{1F64F}',
    hist_t:'My history', hist_hint:'the configs you copied \u2014 last 20, always here', hist_empty:'nothing copied yet \u2014 start from My golden picks', hist_cleared:'history cleared',
    sub_t:'My golden picks', sub_note:'every client refresh delivers your personal picks (daily or per-run rotation)', sub_st:'your personal sub + your golden configs \u2014 one link, always fresh', sub_quota:'{n} of {q} active configs', sub_ref_hint:'the link never changes; its content refreshes every run. Invite friends to grow your quota up to {cap}.', sub_copy:'Copy link',
    sub_meta:'ISP: {o} \xB7 Client: {c}', sub_need:'press /start in the bot first', open_tg:'open this page inside Telegram for your personal sub',
    mk_ok:'connected', mk_fail:'failed', my10:'My personal picks', rot_day:'rotation: daily', rot_run:'rotation: per run',
    marked:'Recorded', fail:'failed to load \u2014 try again', isp_other:'All', cl_other:'Other',
    qr_t:'My subscription \xB7 QR', qr_hint:'use \u201CScan QR\u201D in a second device / desktop client \u2014 imports the link without copy-paste',
    fav_t:'My favorites', fav_hint:'the configs you starred \u2014 up to 50, always here', fav_empty:'nothing starred yet \u2014 tap \u2B50 on any card',
    fav_saved:'\u2B50 starred', fav_gone:'removed from favorites', fav_only:'\u2B50 starred only',
    search_ph:'search host\u2026', copy_all:'Copy all ({n})', copied_n:'{n} configs copied \u2705',
    msw_mine:'Only mine', msw_gold:'Only best', msw_mix:'Mixed',
    msw_note:'this link never changes \u2014 only its content does. After switching, hit \u201Cupdate subscription\u201D in your client.',
    msw_saved:'Mode saved \u2705', adv_t:'Advanced links (for power users)',
    tag_mine:'personal', tag_gold:'best', tag_mix:'mixed', qr_btn:'QR', copy_btn:'Copy',
    wall_t:'Channel membership required', wall_d:'To use Ariston you must join the official channel. Join, then tap the check button.', wall_btn:'Join @Ariston_CH', wall_check:'\u2705 I joined \u2014 check now', wall_ok:'Welcome back! Everything is unlocked \u2705', wall_still:'You have not joined the channel yet \u{1F615}'},
  ru: {hero_badge:'\u0423\u043C\u043D\u044B\u0439 \u0432\u044B\u0431\u043E\u0440 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438', hero_lbl:'\u0437\u043E\u043B\u043E\u0442\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432',
    hero_a:'\u043E\u0442\u043E\u0431\u0440\u0430\u043D\u043E \u0438\u0437 {alive} \u0436\u0438\u0432\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432', hero_b:'\u043F\u0440\u043E\u0433\u043E\u043D {run}',
    st_online:'ONLINE', st_fast:'FAST', st_alive:'\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432', st_p50:'\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0438\u043D\u0433 \u0441\u0435\u0442\u0438',
    st_src:'\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432', st_run:'\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430',
    bank_t1:'\u0411\u0430\u043D\u043A \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432: {n} \u043D\u0430\u0434\u0451\u0436\u043D\u044B\u0445', bank_t2:'HIT {hit}% \xB7 PASS2 +{p2} \xB7 \u0441\u0435\u0440\u0438\u044F {streak}x',
    health_t:'\u{1F4C8} \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 7 \u0434\u043D\u0435\u0439 \u2014 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0431\u0430\u043D\u043A\u0430',
    sort_fast:'\u26A1 \u0411\u044B\u0441\u0442\u0440\u0435\u0439\u0448\u0438\u0439 \u043F\u0438\u043D\u0433', sort_ok:'\u2705 \u041B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433', sort_vote:'\u{1F44D} \u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435',
    rel_min:'{n} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434', rel_hour:'{n} \u0447 \u043D\u0430\u0437\u0430\u0434', rel_day:'{n} \u0434\u043D \u043D\u0430\u0437\u0430\u0434',
    gold_t:'\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438', gold_st:'\u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u043F\u043E \u043F\u0438\u043D\u0433\u0443 \u0438 \u0442\u0435\u0441\u0442\u0430\u043C', gold_hint:'\u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u2014 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \xB7 \u{1F44D} = \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442',
    more:'\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451', copied:'\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u2705', voted:'\u0417\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u{1F64F}',
    hist_t:'\u041C\u043E\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F', hist_hint:'\u043A\u043E\u043D\u0444\u0438\u0433\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0442\u044B \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043B \u2014 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 20, \u0432\u0441\u0435\u0433\u0434\u0430 \u0437\u0434\u0435\u0441\u044C', hist_empty:'\u043F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u2014 \u043D\u0430\u0447\u043D\u0438 \u0441 \xAB\u041C\u043E\u0438 \u0437\u043E\u043B\u043E\u0442\u044B\u0435\xBB', hist_cleared:'\u0438\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0447\u0438\u0449\u0435\u043D\u0430',
    sub_t:'\u041C\u043E\u0438 \u0437\u043E\u043B\u043E\u0442\u044B\u0435', sub_note:'\u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u2014 \u0442\u0432\u043E\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 (\u0434\u0435\u043D\u044C \u0438\u043B\u0438 \u043F\u0440\u043E\u0433\u043E\u043D)', sub_st:'\u043B\u0438\u0447\u043D\u0430\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 + \u0437\u043E\u043B\u043E\u0442\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438 \u2014 \u043E\u0434\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430, \u0432\u0441\u0435\u0433\u0434\u0430 \u0441\u0432\u0435\u0436\u0430\u044F', sub_quota:'{n} \u0438\u0437 {q} \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445', sub_ref_hint:'\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u2014 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D. \u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0439 \u0434\u0440\u0443\u0437\u0435\u0439: \u043A\u0432\u043E\u0442\u0430 \u0440\u0430\u0441\u0442\u0451\u0442 \u0434\u043E {cap}.', sub_copy:'\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443',
    sub_meta:'\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440: {o} \xB7 \u041A\u043B\u0438\u0435\u043D\u0442: {c}', sub_need:'\u0441\u043D\u0430\u0447\u0430\u043B\u0430 /start \u0432 \u0431\u043E\u0442\u0435', open_tg:'\u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 Telegram \u0434\u043B\u044F \u043B\u0438\u0447\u043D\u043E\u0439 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438',
    mk_ok:'\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u043B\u043E\u0441\u044C', mk_fail:'\u043D\u0435 \u0432\u044B\u0448\u043B\u043E', my10:'\u041C\u043E\u0438 \u043B\u0438\u0447\u043D\u044B\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0438', rot_day:'\u0440\u043E\u0442\u0430\u0446\u0438\u044F: \u0434\u0435\u043D\u044C', rot_run:'\u0440\u043E\u0442\u0430\u0446\u0438\u044F: \u043F\u0440\u043E\u0433\u043E\u043D',
    marked:'\u0417\u0430\u043F\u0438\u0441\u0430\u043D\u043E', fail:'\u043E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u2014 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430', isp_other:'\u0412\u0441\u0435', cl_other:'\u0414\u0440\u0443\u0433\u043E\u0435',
    qr_t:'\u041C\u043E\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \xB7 QR', qr_hint:'\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \xAB\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C QR\xBB \u043D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 / \u0432 \u0434\u0435\u0441\u043A\u0442\u043E\u043F-\u043A\u043B\u0438\u0435\u043D\u0442\u0435 \u2014 \u0441\u0441\u044B\u043B\u043A\u0430 \u0431\u0435\u0437 \u043A\u043E\u043F\u0438\u043F\u0430\u0441\u0442\u0430',
    fav_t:'\u041C\u043E\u0438 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0435', fav_hint:'\u043A\u043E\u043D\u0444\u0438\u0433\u0438 \u0441\u043E \u0437\u0432\u0435\u0437\u0434\u043E\u0439 \u2014 \u0434\u043E 50, \u0432\u0441\u0435\u0433\u0434\u0430 \u0437\u0434\u0435\u0441\u044C', fav_empty:'\u043F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u2014 \u043D\u0430\u0436\u043C\u0438 \u2B50 \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435',
    fav_saved:'\u2B50 \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C', fav_gone:'\u0443\u0434\u0430\u043B\u0435\u043D\u043E \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E', fav_only:'\u2B50 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u044B\u0435',
    search_ph:'\u043F\u043E\u0438\u0441\u043A \u0445\u043E\u0441\u0442\u0430\u2026', copy_all:'\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0441\u0435 ({n})', copied_n:'{n} \u043A\u043E\u043D\u0444\u0438\u0433\u043E\u0432 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u2705',
    msw_mine:'\u0422\u043E\u043B\u044C\u043A\u043E \u043C\u043E\u0438', msw_gold:'\u0422\u043E\u043B\u044C\u043A\u043E \u043B\u0443\u0447\u0448\u0438\u0435', msw_mix:'\u0421\u043C\u0435\u0448\u0430\u043D\u043D\u044B\u0439',
    msw_note:'\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u2014 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435. \u041F\u043E\u0441\u043B\u0435 \u0441\u043C\u0435\u043D\u044B \u043D\u0430\u0436\u043C\u0438 \xAB\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443\xBB.',
    msw_saved:'\u0420\u0435\u0436\u0438\u043C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u2705', adv_t:'\u041F\u0440\u043E\u0434\u0432\u0438\u043D\u0443\u0442\u044B\u0435 \u0441\u0441\u044B\u043B\u043A\u0438 (\u0434\u043B\u044F \u043F\u0440\u043E\u0444\u0438)',
    tag_mine:'\u043B\u0438\u0447\u043D\u044B\u0435', tag_gold:'\u043B\u0443\u0447\u0448\u0438\u0435', tag_mix:'\u043C\u0438\u043A\u0441', qr_btn:'QR', copy_btn:'\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C',
    wall_t:'\u041D\u0443\u0436\u043D\u0430 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0430 \u043D\u0430 \u043A\u0430\u043D\u0430\u043B', wall_d:'\u0427\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F Ariston, \u0432\u0441\u0442\u0443\u043F\u0438 \u0432 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B, \u0437\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.', wall_btn:'\u0412\u0441\u0442\u0443\u043F\u0438\u0442\u044C \u0432 @Ariston_CH', wall_check:'\u2705 \u042F \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C', wall_ok:'\u0421 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C! \u0412\u0441\u0451 \u0440\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u2705', wall_still:'\u0422\u044B \u0435\u0449\u0451 \u043D\u0435 \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u0432 \u043A\u0430\u043D\u0430\u043B \u{1F615}'},
  tr: {hero_badge:'Ak\u0131ll\u0131 anl\u0131k se\xE7ki', hero_lbl:'alt\u0131n yap\u0131land\u0131rma',
    hero_a:'{alive} \xE7al\u0131\u015Fan i\xE7inden se\xE7ildi', hero_b:'tur {run}',
    st_online:'ONLINE', st_fast:'FAST', st_alive:'Onaylanan \xE7al\u0131\u015Fan yap\u0131land\u0131rma', st_p50:'A\u011F ortalama ping',
    st_src:'Aktif taranan kaynak', st_run:'Son tarama ve test',
    bank_t1:'Yap\u0131land\u0131rma bankas\u0131: {n} g\xFCvenilir', bank_t2:'HIT {hit}% \xB7 PASS2 +{p2} \xB7 seri {streak}x',
    health_t:'\u{1F4C8} Son 7 g\xFCn \u2014 banka isabet oran\u0131',
    sort_fast:'\u26A1 En h\u0131zl\u0131 ping', sort_ok:'\u2705 En iyi oran', sort_vote:'\u{1F44D} En pop\xFCler',
    rel_min:'{n} dk \xF6nce', rel_hour:'{n} sa \xF6nce', rel_day:'{n} g\xFCn \xF6nce',
    gold_t:'Alt\u0131n yap\u0131land\u0131rmalar', gold_st:'ping ve test sonu\xE7lar\u0131na g\xF6re', gold_hint:'kopyalamak i\xE7in karta dokun \xB7 \u{1F44D} = i\u015Fime yarad\u0131',
    more:'Daha fazla', copied:'Kopyaland\u0131 \u2705', voted:'Kaydedildi \u{1F64F}',
    hist_t:'Ge\xE7mi\u015Fim', hist_hint:'kopyalad\u0131\u011F\u0131n yap\u0131land\u0131rmalar \u2014 son 20, hep burada', hist_empty:'hen\xFCz bir \u015Fey kopyalanmad\u0131 \u2014 Alt\u0131n se\xE7kilerim\u2019den ba\u015Fla', hist_cleared:'ge\xE7mi\u015F temizlendi',
    sub_t:'Alt\u0131n se\xE7kilerim', sub_note:'her yenilemede ki\u015Fisel se\xE7kinlerin gelir (g\xFCnl\xFCk veya her tur)', sub_st:'ki\u015Fisel aboneli\u011Fin + alt\u0131n yap\u0131land\u0131rmalar\u0131n \u2014 tek ba\u011Flant\u0131, hep taze', sub_quota:'{n} / {q} aktif yap\u0131land\u0131rma', sub_ref_hint:'ba\u011Flant\u0131 hi\xE7 de\u011Fi\u015Fmez; i\xE7eri\u011Fi her turda yenilenir. Arkada\u015Flar\u0131n\u0131 davet et \u2014 kota {cap}\u2019e kadar \xE7\u0131kar.', sub_copy:'Ba\u011Flant\u0131y\u0131 kopyala',
    sub_meta:'Sa\u011Flay\u0131c\u0131: {o} \xB7 \u0130stemci: {c}', sub_need:'\xF6nce botta /start g\xF6nder', open_tg:'ki\u015Fisel abonelik i\xE7in bu sayfay\u0131 Telegram i\xE7inde a\xE7',
    mk_ok:'ba\u011Fland\u0131', mk_fail:'olmad\u0131', my10:'Ki\u015Fisel se\xE7kilerim', rot_day:'rotasyon: g\xFCnl\xFCk', rot_run:'rotasyon: her tur',
    marked:'Kaydedildi', fail:'y\xFCkleme hatas\u0131 \u2014 tekrar dene', isp_other:'T\xFCm\xFC', cl_other:'Di\u011Fer',
    qr_t:'Aboneli\u011Fim \xB7 QR', qr_hint:'ikinci cihazda / masa\xFCst\xFC istemcide \u201CQR Tara\u201D kullan \u2014 kopyala-yap\u0131\u015Ft\u0131r olmadan i\xE7e girer',
    fav_t:'Favorilerim', fav_hint:'y\u0131ld\u0131zlad\u0131\u011F\u0131n yap\u0131land\u0131rmalar \u2014 50\u2019e kadar, hep burada', fav_empty:'hen\xFCz yok \u2014 bir kartta \u2B50\u2019ya dokun',
    fav_saved:'\u2B50 favorilere eklendi', fav_gone:'favorilerden \xE7\u0131kar\u0131ld\u0131', fav_only:'\u2B50 sadece favoriler',
    search_ph:'host ara\u2026', copy_all:'T\xFCm\xFCn\xFC kopyala ({n})', copied_n:'{n} yap\u0131land\u0131rma kopyaland\u0131 \u2705',
    msw_mine:'Sadece benim', msw_gold:'Sadece en iyiler', msw_mix:'Kar\u0131\u015F\u0131k',
    msw_note:'bu ba\u011Flant\u0131 hi\xE7 de\u011Fi\u015Fmez \u2014 sadece i\xE7eri\u011Fi de\u011Fi\u015Fir. Sonra istemcide \u201Caboneli\u011Fi g\xFCncelle\u201Dye bas.',
    msw_saved:'Mod kaydedildi \u2705', adv_t:'Geli\u015Fmi\u015F ba\u011Flant\u0131lar (profesyoneller i\xE7in)',
    tag_mine:'ki\u015Fisel', tag_gold:'en iyiler', tag_mix:'kar\u0131\u015F\u0131k', qr_btn:'QR', copy_btn:'Kopyala',
    wall_t:'Kanala kat\u0131l\u0131m gerekli', wall_d:'Ariston\\'u kullanmak i\xE7in resm\xEE kanala kat\u0131l, sonra kontrol d\xFC\u011Fmesine bas.', wall_btn:'@Ariston_CH kanal\u0131na kat\u0131l', wall_check:'\u2705 Kat\u0131ld\u0131m \u2014 kontrol et', wall_ok:'Tekrar ho\u015F geldin! Her \u015Fey a\xE7\u0131ld\u0131 \u2705', wall_still:'Kanala hen\xFCz kat\u0131lmad\u0131n \u{1F615}'},
  zh: {hero_badge:'\u5B9E\u65F6\u667A\u80FD\u7CBE\u9009', hero_lbl:'\u91D1\u724C\u914D\u7F6E',
    hero_a:'\u4ECE {alive} \u4E2A\u53EF\u7528\u914D\u7F6E\u4E2D\u7CBE\u9009', hero_b:'\u7B2C {run} \u8F6E',
    st_online:'ONLINE', st_fast:'FAST', st_alive:'\u5DF2\u9A8C\u8BC1\u53EF\u7528\u914D\u7F6E', st_p50:'\u7F51\u7EDC\u5E73\u5747\u5EF6\u8FDF',
    st_src:'\u6D3B\u8DC3\u626B\u63CF\u6E90', st_run:'\u6700\u8FD1\u626B\u63CF\u6D4B\u8BD5',
    bank_t1:'\u914D\u7F6E\u94F6\u884C\uFF1A{n} \u4E2A\u4F18\u7B49', bank_t2:'HIT {hit}% \xB7 PASS2 +{p2} \xB7 \u8FDE\u51FB {streak}x',
    health_t:'\u{1F4C8} \u8FD17\u5929 \u2014 \u94F6\u884C\u547D\u4E2D\u7387',
    sort_fast:'\u26A1 \u6700\u5FEB\u5EF6\u8FDF', sort_ok:'\u2705 \u6700\u4F73\u6210\u529F\u7387', sort_vote:'\u{1F44D} \u6700\u591A\u597D\u8BC4',
    rel_min:'{n} \u5206\u949F\u524D', rel_hour:'{n} \u5C0F\u65F6\u524D', rel_day:'{n} \u5929\u524D',
    gold_t:'\u91D1\u724C\u914D\u7F6E', gold_st:'\u6309\u5EF6\u8FDF\u4E0E\u6D4B\u8BD5\u7ED3\u679C\u6392\u540D', gold_hint:'\u70B9\u5361\u7247\u5373\u590D\u5236 \xB7 \u{1F44D} = \u5BF9\u6211\u6709\u7528',
    more:'\u663E\u793A\u66F4\u591A', copied:'\u5DF2\u590D\u5236 \u2705', voted:'\u5DF2\u8BB0\u5F55 \u{1F64F}',
    hist_t:'\u6211\u7684\u5386\u53F2', hist_hint:'\u4F60\u590D\u5236\u8FC7\u7684\u914D\u7F6E \u2014 \u6700\u8FD1 20 \u6761\uFF0C\u4E00\u76F4\u90FD\u5728', hist_empty:'\u8FD8\u6CA1\u6709\u590D\u5236\u8FC7 \u2014 \u4ECE\u300C\u6211\u7684\u91D1\u724C\u7CBE\u9009\u300D\u5F00\u59CB', hist_cleared:'\u5386\u53F2\u5DF2\u6E05\u9664',
    sub_t:'\u6211\u7684\u91D1\u724C\u7CBE\u9009', sub_note:'\u5BA2\u6237\u7AEF\u6BCF\u6B21\u5237\u65B0\u62FF\u5230\u4F60\u7684\u4E13\u5C5E\u914D\u7F6E\uFF08\u6309\u5929\u6216\u6BCF\u8F6E\u8F6E\u6362\uFF09', sub_st:'\u4E2A\u4EBA\u8BA2\u9605 + \u91D1\u724C\u914D\u7F6E \u2014 \u4E00\u6761\u94FE\u63A5\uFF0C\u59CB\u7EC8\u65B0\u9C9C', sub_quota:'{n} / {q} \u6761\u751F\u6548', sub_ref_hint:'\u94FE\u63A5\u6C38\u4E0D\u6539\u53D8\uFF1B\u5185\u5BB9\u6BCF\u8F6E\u81EA\u52A8\u66F4\u65B0\u3002\u9080\u8BF7\u597D\u53CB\uFF0C\u914D\u989D\u6700\u9AD8 {cap} \u6761\u3002', sub_copy:'\u590D\u5236\u94FE\u63A5',
    sub_meta:'\u8FD0\u8425\u5546\uFF1A{o} \xB7 \u5BA2\u6237\u7AEF\uFF1A{c}', sub_need:'\u8BF7\u5148\u5728\u673A\u5668\u4EBA\u91CC /start', open_tg:'\u5728 Telegram \u5185\u6253\u5F00\u6B64\u9875\u9762\u4EE5\u83B7\u53D6\u4E2A\u4EBA\u8BA2\u9605',
    mk_ok:'\u8FDE\u4E0A\u4E86', mk_fail:'\u8FDE\u4E0D\u4E0A', my10:'\u6211\u7684\u4E13\u5C5E\u914D\u7F6E', rot_day:'\u8F6E\u6362\uFF1A\u6BCF\u5929', rot_run:'\u8F6E\u6362\uFF1A\u6BCF\u8F6E',
    marked:'\u5DF2\u8BB0\u5F55', fail:'\u52A0\u8F7D\u5931\u8D25 \u2014 \u8BF7\u91CD\u8BD5', isp_other:'\u5168\u90E8', cl_other:'\u5176\u4ED6',
    qr_t:'\u6211\u7684\u8BA2\u9605 \xB7 QR', qr_hint:'\u5728\u7B2C\u4E8C\u53F0\u8BBE\u5907\u6216\u684C\u9762\u5BA2\u6237\u7AEF\u7528\u201C\u626B\u63CF\u4E8C\u7EF4\u7801\u201D \u2014 \u65E0\u9700\u590D\u5236\u7C98\u8D34',
    fav_t:'\u6211\u7684\u6536\u85CF', fav_hint:'\u4F60\u52A0\u661F\u6807\u7684\u914D\u7F6E \u2014 \u6700\u591A 50 \u6761\uFF0C\u4E00\u76F4\u90FD\u5728', fav_empty:'\u8FD8\u6CA1\u6709\u6536\u85CF \u2014 \u70B9\u5361\u7247\u4E0A\u7684 \u2B50',
    fav_saved:'\u2B50 \u5DF2\u6536\u85CF', fav_gone:'\u5DF2\u53D6\u6D88\u6536\u85CF', fav_only:'\u2B50 \u53EA\u770B\u6536\u85CF',
    search_ph:'\u641C\u7D22\u4E3B\u673A\u2026', copy_all:'\u590D\u5236\u5168\u90E8 ({n})', copied_n:'\u5DF2\u590D\u5236 {n} \u4E2A\u914D\u7F6E \u2705',
    msw_mine:'\u53EA\u770B\u6211\u7684', msw_gold:'\u53EA\u770B\u6700\u4F73', msw_mix:'\u6DF7\u5408',
    msw_note:'\u94FE\u63A5\u6C38\u4E0D\u6539\u53D8 \u2014 \u53EA\u53D8\u5185\u5BB9\u3002\u5207\u6362\u540E\u5728\u5BA2\u6237\u7AEF\u70B9\u201C\u66F4\u65B0\u8BA2\u9605\u201D\u3002',
    msw_saved:'\u6A21\u5F0F\u5DF2\u4FDD\u5B58 \u2705', adv_t:'\u9AD8\u7EA7\u94FE\u63A5\uFF08\u8FDB\u9636\u7528\u6237\uFF09',
    tag_mine:'\u4E2A\u4EBA', tag_gold:'\u6700\u4F73', tag_mix:'\u6DF7\u5408', qr_btn:'QR', copy_btn:'\u590D\u5236',
    wall_t:'\u9700\u8981\u52A0\u5165\u9891\u9053', wall_d:'\u4F7F\u7528 Ariston \u524D\u8BF7\u5148\u52A0\u5165\u5B98\u65B9\u9891\u9053\uFF0C\u52A0\u5165\u540E\u70B9\u51FB\u68C0\u67E5\u6309\u94AE\u3002', wall_btn:'\u52A0\u5165 @Ariston_CH', wall_check:'\u2705 \u5DF2\u52A0\u5165 \u2014 \u68C0\u67E5', wall_ok:'\u6B22\u8FCE\u56DE\u6765\uFF01\u4E00\u5207\u5DF2\u89E3\u9501 \u2705', wall_still:'\u4F60\u8FD8\u6CA1\u6709\u52A0\u5165\u9891\u9053 \u{1F615}'}
};
var MEDALS = ['\u{1F947}', '\u{1F948}', '\u{1F949}'];
var ISPN = {irancell:'Irancell', mci:'MCI', rightel:'Rightel', shatel:'Shatel', asiatech:'Asiatech', tci:'TCI'};
var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
var initData = tg ? (tg.initData || '') : '';
/* D12.3 \u2014 initData must never be lost to timing: every Telegram client signs
   the launch into the URL fragment (#tgWebAppData=\u2026) as well. Read it straight
   from the hash so identity resolves even if telegram-web-app.js never loads
   (telegram.org is slow or blocked on some Iranian ISPs \u2014 sub card then froze
   on \xABopen inside Telegram\xBB forever). Same signed string the server validates. */
if (!initData){ try { var _h = (location.hash || '').match(/tgWebAppData=([^&]+)/); if (_h) initData = decodeURIComponent(_h[1]); } catch (e){} }
var tgu = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user : null;
if (!tgu && initData){ try { var _u = new URLSearchParams(initData).get('user'); if (_u) tgu = JSON.parse(_u); } catch (e){} }
var lang = 'fa';
var lcx = ((tgu && tgu.language_code) || 'fa').toLowerCase();
if (lcx.indexOf('en') === 0) lang = 'en'; else if (lcx.indexOf('ru') === 0) lang = 'ru';
else if (lcx.indexOf('tr') === 0) lang = 'tr'; else if (lcx.indexOf('zh') === 0) lang = 'zh';
document.documentElement.lang = lang;
document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';
var dict = I18N[lang] || I18N.fa;
function T(k, vars){ var s = dict[k] || I18N.fa[k] || k;
  if (vars){ for (var key in vars){ s = s.split('{' + key + '}').join(vars[key]); } } return s; }
function fmtN(n){ return (n || 0).toLocaleString('en-US'); }
function haptic(m){ if (tg && tg.HapticFeedback){ try { tg.HapticFeedback.impactOccurred(m || 'light'); } catch (e){} } }
var toastEl = document.getElementById('toast'), toastT = null;
function toast(m){ toastEl.textContent = m; toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(function(){ toastEl.classList.remove('show'); }, 1900); }
function copyText(s){
  var done = function(){ haptic('light'); toast(T('copied')); };
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(s).then(done, function(){ legacy(s); done(); });
  } else { legacy(s); done(); }
}
function legacy(s){ var ta = document.createElement('textarea'); ta.value = s;
  ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta);
  ta.select(); try { document.execCommand('copy'); } catch (e){} document.body.removeChild(ta); }
function rel(iso){ var ms = Date.now() - new Date(iso).getTime();
  if (!isFinite(ms) || ms < 0) return '\u2014';
  var m = Math.max(1, Math.round(ms / 60000));
  if (m < 60) return T('rel_min', {n:m});
  var h = Math.round(m / 60);
  if (h < 24) return T('rel_hour', {n:h});
  return T('rel_day', {n: Math.round(h / 24)}); }
function countUp(el, to, dur){ dur = dur || 1100; var t0 = null;
  function step(ts){ if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / dur); k = 1 - Math.pow(1 - k, 3);
    el.textContent = fmtN(Math.round(to * k)); if (k < 1) requestAnimationFrame(step); }
  requestAnimationFrame(step); }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function hostOf(uri){
  var hp = String(uri).split('://')[1] || '';
  return hp.split(/[\\/?#]/)[0] || String(uri).replace(/^[a-z0-9+.-]+:\\/\\//i, '').slice(0, 26) || '\u2014';
}
function applyTexts(){
  document.getElementById('heroBadge').textContent = T('hero_badge');
  document.getElementById('heroLbl').textContent = T('hero_lbl');
  document.getElementById('heroErrTx').textContent = T('fail');
  document.getElementById('stAliveK').textContent = T('st_alive');
  document.getElementById('stP50K').textContent = T('st_p50');
  document.getElementById('stSrcK').textContent = T('st_src');
  document.getElementById('stRunK').textContent = T('st_run');
  document.getElementById('histTitle').textContent = '\u{1F558} ' + T('hist_t');
  document.getElementById('subTitle').textContent = '\u{1F3C6} ' + T('sub_t');
  document.getElementById('subHint').textContent = T('sub_st');
  document.getElementById('favTitle').textContent = '\u2B50 ' + T('fav_t');
}
var lastStats = null, statRetry = 0;
/* D8 \u2014 UX state: filters \xB7 favorites \xB7 theme \xB7 sub mode */
var favSet = {}, favItems = [], subUrlCur = '';

/* \u2500\u2500 D8/U4 theme \u2500\u2500 */
function applyTheme(mode){
  var light = mode === 'light';
  document.body.classList.toggle('light', light);
  var btn = document.getElementById('themeBtn'); if (btn) btn.textContent = light ? '\u2600\uFE0F' : '\u{1F319}';
  try { if (tg) { tg.setHeaderColor(light ? '#F4EEDF' : '#0C0A07'); tg.setBackgroundColor(light ? '#F4EEDF' : '#0C0A07'); } } catch (e){}
}
function initTheme(){
  var saved = null;
  try { saved = localStorage.getItem('ariston_theme'); } catch (e){}
  applyTheme(saved === 'light' ? 'light' : 'dark');
}
function saveThemePref(mode){
  try { localStorage.setItem('ariston_theme', mode); } catch (e){}
  if (initData) fetch('/app/api/pref', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, theme: mode }) }).catch(function(){});
}

/* \u2500\u2500 D8/U3 favorites \u2500\u2500 */
function favRender(items){
  favItems = Array.isArray(items) ? items : [];
  favSet = {};
  for (var i = 0; i < favItems.length; i++) favSet[favItems[i].h] = true;
  var sec = document.getElementById('favSec'), hint = document.getElementById('favHint'),
      list = document.getElementById('favList'), clr = document.getElementById('favClear');
  if (!sec) return;
  if (!initData){ sec.style.display = 'none'; hint.style.display = 'none'; return; }
  sec.style.display = 'flex';
  hint.style.display = 'block';
  var has = favItems.length > 0;
  hint.textContent = has ? T('fav_hint') : T('fav_empty');
  clr.style.display = has ? 'inline-flex' : 'none';
  var html = '';
  for (var j = 0; j < favItems.length; j++){
    var it = favItems[j], uri = it.u || '';
    var proto = (uri.split('://')[0] || 'other').toLowerCase();
    var latTx = (it.l != null && isFinite(it.l)) ? Math.round(it.l) + 'ms' : '\u2014';
    html += '<div class="scard" data-uri="' + esc(uri) + '" data-hash="' + esc(it.h || '') + '">' +
      '<span class="chip ' + esc(proto) + '">' + esc(proto) + '</span>' +
      '<div class="host">' + esc(hostOf(uri)) + '</div>' +
      '<span class="ping">' + esc(latTx) + '</span>' +
      '<button class="star on" data-hash="' + esc(it.h || '') + '" data-uri="' + esc(uri) + '" data-p="' + esc(it.p || '') + '" data-l="' + (it.l == null ? '' : it.l) + '">\u2B50</button>' +
      '</div>';
  }
  list.innerHTML = html;
  Array.prototype.forEach.call(list.querySelectorAll('.scard'), function(card){
    if (card._bound) return; card._bound = true;
    card.addEventListener('click', function(ev){
      if (ev.target.closest && ev.target.closest('.star')) return;
      copyText(card.getAttribute('data-uri'));
    });
  });
  Array.prototype.forEach.call(list.querySelectorAll('.star'), function(btn){
    if (btn._bound) return; btn._bound = true;
    btn.addEventListener('click', function(ev){
      ev.stopPropagation();
      favToggle(btn.getAttribute('data-hash'), btn.getAttribute('data-uri'), btn.getAttribute('data-p'), btn.getAttribute('data-l'));
    });
  });
}
function favToggle(hash, uri, proto, lat){
  if (!initData || !hash) return;
  var wasOn = !!favSet[hash];
  haptic('medium');
  var op = wasOn ? 'del' : 'add';
  fetch('/app/api/fav', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: op, hash: hash, uri: uri, proto: proto, lat: lat === '' ? null : Number(lat) }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok){ toast(T(wasOn ? 'fav_gone' : 'fav_saved')); favRender(d.items); } })
    .catch(function(){ toast(T('fail')); });
}
function loadFavs(){
  if (!initData){ favRender([]); return; }
  fetch('/app/api/fav', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: 'list' }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok) favRender(d.items); }).catch(function(){});
}

/* \u2500\u2500 D8/U1 QR (self-contained encoder \u2014 the sub link never leaves the device) \u2500\u2500
   Byte-mode QR, versions 1\u201310, ECC M then L, spec-faithful mask penalty. */
var QR = (function(){
  var ECC_FMT = { L: 1, M: 0 };
  /* [ecc][version-1] \u2192 [codewords-per-block, blocks] (versions 1..10) */
  var ECC_TAB = {
    L: { cw: [7,10,15,20,26,18,20,24,30,18],  bl: [1,1,1,1,1,2,2,2,2,4] },
    M: { cw: [10,16,26,18,24,16,18,22,22,26], bl: [1,1,1,2,2,4,4,4,5,5] },
  };
  function rawDataModules(v){
    var r = (16*v + 128)*v + 64;
    if (v >= 2){ var n = Math.floor(v/7) + 2; r -= (25*n - 10)*n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v, e){ return Math.floor(rawDataModules(v)/8) - ECC_TAB[e].cw[v-1]*ECC_TAB[e].bl[v-1]; }
  function alignPos(v){
    if (v === 1) return [];
    var n = Math.floor(v/7) + 2, st = Math.ceil((v*4 + 4)/(n*2 - 2))*2, r = [6];
    for (var p = v*4 + 10; r.length < n; p -= st) r.splice(1, 0, p);
    return r;
  }
  function formatBits(e, mask){
    var d = (ECC_FMT[e] << 3) | mask, rem = d;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    return ((d << 10) | rem) ^ 0x5412;
  }
  function versionBits(v){
    var rem = v;
    for (var i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
    return (v << 12) | rem;
  }
  function gmul(x, y){
    var z = 0;
    for (var i = 7; i >= 0; i--){ z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 0xFF;
  }
  function rsDivisor(deg){
    var res = []; for (var i = 0; i < deg - 1; i++) res.push(0); res.push(1);
    var root = 1;
    for (var i2 = 0; i2 < deg; i2++){
      for (var j = 0; j < res.length; j++){
        res[j] = gmul(res[j], root);
        if (j + 1 < res.length) res[j] ^= res[j + 1];
      }
      root = gmul(root, 2);
    }
    return res;
  }
  function rsRemainder(data, div){
    var res = div.map(function(){ return 0; });
    for (var k = 0; k < data.length; k++){
      var factor = data[k] ^ res.shift(); res.push(0);
      for (var i = 0; i < div.length; i++) res[i] ^= gmul(div[i], factor);
    }
    return res;
  }
  function make(text){
    var bytes;
    try { bytes = Array.prototype.slice.call(new TextEncoder().encode(String(text))); }
    catch (e){ bytes = []; for (var q = 0; q < String(text).length; q++) bytes.push(String(text).charCodeAt(q) & 0xFF); }
    var ver = 0, ecc = null;
    outer:
    for (var ei = 0; ei < 2; ei++){
      var e = ei === 0 ? 'M' : 'L';
      for (var v = 1; v <= 10; v++){
        var cap = dataCodewords(v, e)*8 - 4 - (v < 10 ? 8 : 16);
        if (bytes.length*8 <= cap){ ver = v; ecc = e; break outer; }
      }
    }
    if (!ver) return null;
    var total = dataCodewords(ver, ecc), bits = [];
    function push(val, n){ for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    push(4, 4); push(bytes.length, ver < 10 ? 8 : 16);
    for (var b = 0; b < bytes.length; b++) push(bytes[b], 8);
    push(0, Math.min(4, total*8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    var data = [];
    for (var d = 0; d < bits.length; d += 8){ var by = 0; for (var b2 = 0; b2 < 8; b2++) by = (by << 1) | bits[d + b2]; data.push(by); }
    var flip = false;
    for (var pd = data.length; pd < total; pd++){ data.push(flip ? 0x11 : 0xEC); flip = !flip; }  // pads alternate EC,11,\u2026 starting EC
    var nb = ECC_TAB[ecc].bl[ver - 1], deg = ECC_TAB[ecc].cw[ver - 1];
    var div = rsDivisor(deg);
    /* block layout: rawCount = data + all ecc codewords; blocks split rawCount
       into shortLen / shortLen+1 DATA bytes (+ deg ecc each), short blocks first */
    var rawCount = total + deg * nb;
    var numShort = nb - (rawCount % nb);
    var shortLen = Math.floor(rawCount / nb);
    var blocks = [], eccs = [], off = 0;
    for (var bi = 0; bi < nb; bi++){
      var len = shortLen - deg + (bi < numShort ? 0 : 1);
      blocks.push(data.slice(off, off + len)); off += len;
      eccs.push(rsRemainder(blocks[bi], div));
    }
    var cw = [];
    var maxData = blocks[nb - 1].length;
    for (var i3 = 0; i3 < maxData; i3++) for (var b3 = 0; b3 < nb; b3++) if (i3 < blocks[b3].length) cw.push(blocks[b3][i3]);
    for (var i4 = 0; i4 < deg; i4++) for (var b4 = 0; b4 < nb; b4++) cw.push(eccs[b4][i4]);
    return draw(ver, ecc, cw);
  }
  function draw(ver, ecc, cw){
    var size = ver*4 + 17, mod = [], fn = [];
    for (var i = 0; i < size; i++){ mod.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    function setF(x, y, dark){ fn[y][x] = true; mod[y][x] = dark; }
    function finder(cx, cy){
      for (var dy = -1; dy <= 7; dy++) for (var dx = -1; dx <= 7; dx++){
        var x = cx + dx, y = cy + dy;
        if (x < 0 || x >= size || y < 0 || y >= size) continue;
        var dark = (dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6) &&
          (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
        setF(x, y, dark);
      }
    }
    finder(0, 0); finder(size - 7, 0); finder(0, size - 7);
    for (var t = 8; t < size - 8; t++){ setF(t, 6, t % 2 === 0); setF(6, t, t % 2 === 0); }
    var ap = alignPos(ver);
    for (var ai = 0; ai < ap.length; ai++) for (var aj = 0; aj < ap.length; aj++){
      /* spec: skip ONLY the three finder corners \u2014 patterns that cross the
         timing lines are drawn too (they replace that timing segment) */
      if ((ai === 0 && aj === 0) || (ai === 0 && aj === ap.length - 1) ||
          (ai === ap.length - 1 && aj === 0)) continue;
      var ax = ap[ai], ay = ap[aj];
      for (var dy2 = -2; dy2 <= 2; dy2++) for (var dx2 = -2; dx2 <= 2; dx2++)
        setF(ax + dx2, ay + dy2, Math.max(Math.abs(dx2), Math.abs(dy2)) !== 1);
    }
    function drawFormat(mask){
      var fb = formatBits(ecc, mask);
      for (var i = 0; i <= 5; i++) setF(8, i, ((fb >> i) & 1) === 1);
      setF(8, 7, ((fb >> 6) & 1) === 1);
      setF(8, 8, ((fb >> 7) & 1) === 1);
      setF(7, 8, ((fb >> 8) & 1) === 1);
      for (var i2 = 9; i2 < 15; i2++) setF(14 - i2, 8, ((fb >> i2) & 1) === 1);
      for (var i3 = 0; i3 < 8; i3++) setF(size - 1 - i3, 8, ((fb >> i3) & 1) === 1);
      for (var i4 = 8; i4 < 15; i4++) setF(8, size - 15 + i4, ((fb >> i4) & 1) === 1);
      setF(8, size - 8, true); /* the ever-dark module (x=8, y=size-8) */
    }
    drawFormat(0);
    if (ver >= 7){
      var vb = versionBits(ver);
      for (var i5 = 0; i5 < 18; i5++){
        var bit = ((vb >> i5) & 1) === 1, a = size - 11 + (i5 % 3), b = Math.floor(i5/3);
        setF(a, b, bit); setF(b, a, bit);
      }
    }
    /* zig-zag data placement */
    var di = 0, len = cw.length;
    for (var right = size - 1; right >= 1; right -= 2){
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++){
        for (var j = 0; j < 2; j++){
          var x = right - j, upward = ((right + 1) & 2) === 0;
          var y = upward ? size - 1 - vert : vert;
          if (!fn[y][x] && di < len*8){
            mod[y][x] = ((cw[di >>> 3] >>> (7 - (di & 7))) & 1) === 1;
            di++;
          }
        }
      }
    }
    /* mask selection (spec penalty rules) */
    function maskBit(m, x, y){
      switch (m){
        case 0: return (x + y) % 2 === 0;
        case 1: return y % 2 === 0;
        case 2: return x % 3 === 0;
        case 3: return (x + y) % 3 === 0;
        case 4: return (Math.floor(x/3) + Math.floor(y/2)) % 2 === 0;
        case 5: return ((x*y) % 2 + (x*y) % 3) === 0;
        case 6: return (((x*y) % 2 + (x*y) % 3) % 2) === 0;
        default: return (((x + y) % 2 + (x*y) % 3) % 2) === 0;
      }
    }
    function penaltyOf(mask){
      var res = [], pen = 0;
      for (var y = 0; y < size; y++){
        res.push(new Array(size));
        for (var x = 0; x < size; x++){
          var v = fn[y][x] ? mod[y][x] : (mod[y][x] !== maskBit(mask, x, y));
          res[y][x] = v;
        }
      }
      var PAT = [true,false,true,true,true,false,true,false,false,false,false];
      for (var a = 0; a < 2; a++){
        for (var i = 0; i < size; i++){
          var run = 1;
          for (var j = 1; j < size; j++){
            var c1 = a === 0 ? res[i][j] : res[j][i];
            var c0 = a === 0 ? res[i][j-1] : res[j-1][i];
            if (c1 === c0){ run++; if (j === size - 1 && run >= 5) pen += 3 + (run - 5); }
            else { if (run >= 5) pen += 3 + (run - 5); run = 1; }
          }
        }
        for (var i2 = 0; i2 < size; i2++){
          for (var j2 = 0; j2 <= size - 11; j2++){
            var ok1 = true, ok2 = true;
            for (var k = 0; k < 11; k++){
              var c = a === 0 ? res[i2][j2 + k] : res[j2 + k][i2];
              if (c !== PAT[k]) ok1 = false;
              if (c !== PAT[10 - k]) ok2 = false;
            }
            if (ok1 || ok2) pen += 40;
          }
        }
      }
      for (var y2 = 0; y2 < size - 1; y2++) for (var x2 = 0; x2 < size - 1; x2++)
        if (res[y2][x2] === res[y2][x2+1] && res[y2][x2] === res[y2+1][x2] && res[y2][x2] === res[y2+1][x2+1]) pen += 3;
      var dark = 0;
      for (var y3 = 0; y3 < size; y3++) for (var x3 = 0; x3 < size; x3++) if (res[y3][x3]) dark++;
      var k4 = Math.ceil(Math.abs(dark*20 - size*size*10) / (size*size)) - 1;
      pen += Math.max(0, k4) * 10;
      return pen;
    }
    var bestMask = 0, bestPen = Infinity;
    for (var m = 0; m < 8; m++){ var p = penaltyOf(m); if (p < bestPen){ bestPen = p; bestMask = m; } }
    for (var y4 = 0; y4 < size; y4++) for (var x4 = 0; x4 < size; x4++)
      if (!fn[y4][x4]) mod[y4][x4] = mod[y4][x4] !== maskBit(bestMask, x4, y4);
    drawFormat(bestMask);
    return { size: size, get: function(x, y){ return mod[y][x]; } };
  }
  return { make: make };
})();
function showQR(url){
  var q = QR.make(url);
  if (!q){ toast(T('fail')); return; }
  var cv = document.getElementById('qCanvas'), ctx = cv.getContext('2d');
  var quiet = 2, cells = q.size + quiet*2, scale = Math.floor(264/cells) || 1, off = Math.floor((264 - cells*scale)/2);
  ctx.fillStyle = '#FFFDF6'; ctx.fillRect(0,0,264,264);
  ctx.fillStyle = '#1A150C';
  for (var y=0;y<q.size;y++) for (var x=0;x<q.size;x++)
    if (q.get(x,y)) ctx.fillRect(off+(x+quiet)*scale, off+(y+quiet)*scale, scale, scale);
  document.getElementById('qTitle').textContent = T('qr_t');
  document.getElementById('qHint').textContent = T('qr_hint');
  document.getElementById('qmodal').classList.add('show');
  haptic('light');
}
function loadStats(){
  fetch('/app/api/stats').then(function(r){ return r.json(); }).then(function(s){
    /* D5.1: every failure is visible and retried \u2014 never a silent \xAB\u2014\xBB */
    if (s.error || (!s.generated_at && !s.published_at)){ throw new Error('no_data'); }
    statRetry = 0;
    var he = document.getElementById('heroErr'); if (he) he.style.display = 'none';
    lastStats = s;
    countUp(document.getElementById('heroNum'), s.gold);
    document.getElementById('heroSubA').textContent = T('hero_a', {alive: fmtN(s.alive)});
    document.getElementById('heroSubB').textContent = T('hero_b', {run: rel(s.published_at || s.generated_at)}); // D10.2/B2
    document.getElementById('stAlive').textContent = fmtN(s.alive);
    document.getElementById('stP50').innerHTML = fmtN(s.p50) + '<small> ms</small>';
    document.getElementById('stSrc').innerHTML = fmtN(s.sources_ok) + '<small> / ' + fmtN(s.sources_total) + '</small>';
    document.getElementById('stRun').textContent = rel(s.published_at || s.generated_at); // D10.2/B2
    var pct = s.sources_total ? Math.round(100 * s.sources_ok / s.sources_total * 10) / 10 : 0;
    document.getElementById('stSrcB').textContent = pct + '%';
    document.getElementById('stRunB').textContent = rel(s.published_at || s.generated_at); // D10.2/B2
    var bank = document.getElementById('bankStrip');
    if (s.bank && s.bank.size != null){
      bank.style.display = 'flex';
      document.getElementById('bankT1').textContent = T('bank_t1', {n: fmtN(s.bank.size)});
      var p2 = (s.bank.pass2 && s.bank.pass2.rescued) || 0;
      document.getElementById('bankT2').textContent = T('bank_t2', {
        hit: (s.bank.hit_rate != null ? s.bank.hit_rate : '\u2014'),
        p2: fmtN(p2), streak: (s.bank.avg_streak != null ? s.bank.avg_streak : '\u2014')});
    } else { bank.style.display = 'none'; }
    /* D9/U2 \u2014 7-day health sparkline (absent data \u2192 section stays hidden) */
    var hs = document.getElementById('healthStrip');
    if (hs && Array.isArray(s.health_7d) && s.health_7d.length){
      hs.style.display = 'block';
      document.getElementById('healthTitle').textContent = T('health_t');
      var data = s.health_7d.slice(-7), bars = '';
      for (var hi = 0; hi < data.length; hi++){
        var d = data[hi];
        var hit = (d.hit == null) ? null : Math.max(0, Math.min(100, Number(d.hit)));
        var hgt = hit == null ? 7 : Math.max(7, Math.round(hit * 0.42));
        bars += '<div class="hbar"><i style="height:' + hgt + 'px"' + (hit == null ? ' class="na"' : '') +
          '></i><span>' + esc(String(d.d || '').slice(8)) + '</span></div>';
      }
      document.getElementById('healthBars').innerHTML = bars;
    } else if (hs){ hs.style.display = 'none'; }
  }).catch(function(){
    var he = document.getElementById('heroErr'); if (he) he.style.display = 'block';
    toast(T('fail'));
    statRetry = Math.min(statRetry + 1, 6);
    setTimeout(loadStats, [5000, 15000, 40000, 90000, 180000, 300000][statRetry - 1]);
  });
}
function subRow(it, idx){
  var proto = (it.uri.split('://')[0] || 'other').toLowerCase();
  var pingTx = it.ping != null ? Math.round(it.ping) + 'ms' : '\u2014';
  var okOn = it.mark === 1 ? ' on' : '', badOn = it.mark === 2 ? ' on' : '';
  var starred = favSet[it.hash] ? ' on' : '';
  return '<div class="scard" data-uri="' + esc(it.uri) + '" data-hash="' + esc(it.hash || '') + '" style="animation-delay:' + (idx * 0.04) + 's">' +
    '<span class="chip ' + esc(proto) + '">' + esc(proto) + '</span>' +
    '<div class="host">' + esc(hostOf(it.uri)) + '</div>' +
    '<span class="ping">' + esc(pingTx) + '</span>' +
    '<button class="star' + starred + '" data-hash="' + esc(it.hash || '') + '" data-uri="' + esc(it.uri) + '" data-p="' + esc(proto) + '" data-l="' + (it.ping == null ? '' : Math.round(it.ping)) + '">\u2B50</button>' +
    '<button class="mk ok' + okOn + '" data-hash="' + esc(it.hash) + '" data-v="ok" title="' + T('mk_ok') + '">\u2705</button>' +
    '<button class="mk bad' + badOn + '" data-hash="' + esc(it.hash) + '" data-v="fail" title="' + T('mk_fail') + '">\u274C</button>' +
    '</div>';
}
function bindSubMarks(){
  Array.prototype.forEach.call(document.querySelectorAll('#subCard .scard'), function(card){
    if (card._bound) return; card._bound = true;
    card.addEventListener('click', function(ev){
      if (ev.target.closest && (ev.target.closest('.mk') || ev.target.closest('.star'))) return;
      copyText(card.getAttribute('data-uri'));
      histAdd(card.getAttribute('data-uri'), card.getAttribute('data-hash'));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#subCard .star'), function(btn){
    if (btn._bound) return; btn._bound = true;
    btn.addEventListener('click', function(ev){
      ev.stopPropagation();
      if (!initData) return;
      favToggle(btn.getAttribute('data-hash'), btn.getAttribute('data-uri'), btn.getAttribute('data-p'), btn.getAttribute('data-l'));
      btn.classList.toggle('on', !btn.classList.contains('on'));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#subCard .mk'), function(btn){
    if (btn._bound) return; btn._bound = true;
    btn.addEventListener('click', function(ev){
      ev.stopPropagation();
      if (!initData) return; /* silent for anonymous users */
      var v = btn.getAttribute('data-v'), hash = btn.getAttribute('data-hash');
      var wasOn = btn.classList.contains('on');
      var mark = wasOn ? 'clear' : v;
      haptic('medium');
      fetch('/app/api/mark', {method:'POST', headers:{'content-type':'application/json'},
        body: JSON.stringify({initData: initData, hash: hash, mark: mark})})
        .then(function(r){ return r.json(); })
        .then(function(res){
          if (res.ok){ toast(T('marked'));
            var card = btn.closest('.scard');
            Array.prototype.forEach.call(card.querySelectorAll('.mk'), function(b){ b.classList.remove('on'); });
            if (!wasOn) btn.classList.add('on');
          } /* server refused \u2014 stay silent */
        }).catch(function(){ toast(T('fail')); });
    });
  });
}
function loadSub(){
  var card = document.getElementById('subCard');
  if (!initData){
    card.innerHTML = '<div class="t">' + T('sub_t') + '</div><div class="meta">' + T('open_tg') + '</div>';
    return;
  }
  fetch('/app/api/sub', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({initData: initData})})
    .then(function(r){ return r.json(); })
    .then(function(d){
      if (d.error){ card.innerHTML = '<div class="t">' + T('sub_t') + '</div><div class="meta">' + T('sub_need') + '</div>'; return; }
      var isp = ISPN[d.isp] || T('isp_other');
      var cl = d.client === 'other' ? T('cl_other') : d.client;
      var rotChip = '<span class="rot">' + T(d.rotation === 'run' ? 'rot_run' : 'rot_day') + '</span>';
      var nameTag = d.name ? ' \xB7 \u270D\uFE0F ' + esc(d.name) : '';
      subUrlCur = d.url;
      /* D12.0 \u2014 one merged section: link + live quota + the personal picks.
         The mine/gold/mix switch is retired from the UI (legacy ?m= links work). */
      var html = '<div class="t">' + T('sub_t') + ' ' + rotChip + '</div>' +
        '<div class="url">' + esc(d.url) + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn" id="copySub">\u{1F4CB} ' + T('sub_copy') + '</button>' +
        '<button class="btn" id="qrSub" style="background:none;color:var(--gold)">\u{1F532} ' + T('qr_btn') + '</button>' +
        '</div>' +
        '<div class="mswnote" style="color:var(--gold);font-weight:800">\u{1F4E6} ' + T('sub_quota', {n: d.n, q: d.quota || d.n}) + '</div>' +
        '<div class="mswnote">' + T('sub_ref_hint', {cap: d.ref_cap || 20}) + '</div>' +
        '<div class="meta">' + T('sub_meta', {o: isp, c: cl}) + nameTag + '</div>';
      if (d.items && d.items.length){
        html += '<div class="meta" style="margin-top:14px;font-weight:800;color:var(--gold)">\u{1F4E6} ' + T('my10') + ' \xB7 ' + d.items.length + '</div>';
        for (var i = 0; i < d.items.length; i++){ html += subRow(d.items[i], i); }
        html += '<div class="meta" style="margin-top:8px">\u2705 ' + T('mk_ok') + ' \xB7 \u274C ' + T('mk_fail') + '</div>';
      }
      card.innerHTML = html;
      document.getElementById('copySub').addEventListener('click', function(){ copyText(d.url); });
      document.getElementById('qrSub').addEventListener('click', function(){ showQR(d.url); });
      bindSubMarks();
    }).catch(function(){ card.innerHTML = '<div class="err">' + T('fail') + '</div>'; });
}
/* D6 \u2014 personal history: persistent \u226420, rendered BEFORE the global gold list */
var histLoaded = false;
function histCard(it, idx){
  var uri = it.u || '';
  var proto = (uri.split('://')[0] || 'other').toLowerCase();
  var latTx = (it.l != null && isFinite(it.l)) ? Math.round(it.l) + 'ms' : '\u2014';
  var ago = '\u2014';
  try { ago = rel(new Date(it.ts || Date.now()).toISOString()); } catch (e){}
  return '<div class="scard" data-uri="' + esc(uri) + '" style="animation-delay:' + (idx * 0.04) + 's">' +
    '<span class="chip ' + esc(proto) + '">' + esc(proto) + '</span>' +
    '<div class="host">' + esc(hostOf(uri)) + '</div>' +
    '<span class="ping">' + esc(latTx) + '</span>' +
    '<span class="ping">' + esc(ago) + '</span></div>';
}
function histRender(items){
  var sec = document.getElementById('histSec'), hint = document.getElementById('histHint'),
      list = document.getElementById('histList'), clr = document.getElementById('histClear');
  if (!sec) return;
  if (!initData){ sec.style.display = 'none'; hint.style.display = 'none'; return; }
  sec.style.display = 'flex';
  hint.style.display = 'block';
  var has = items && items.length;
  hint.textContent = has ? T('hist_hint') : T('hist_empty');
  clr.style.display = has ? 'inline-flex' : 'none';
  var html = '';
  for (var i = 0; i < (items || []).length; i++) html += histCard(items[i], i);
  list.innerHTML = html;
  Array.prototype.forEach.call(list.querySelectorAll('.scard'), function(card){
    if (card._bound) return; card._bound = true;
    card.addEventListener('click', function(){ copyText(card.getAttribute('data-uri')); });
  });
}
function histAdd(uri, hash){
  if (!initData || !hash) return; /* anonymous copies are not tracked \u2014 by design */
  var proto = (String(uri).split('://')[0] || '').toLowerCase();
  fetch('/app/api/history', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: 'add', hash: hash, uri: uri, proto: proto }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok) histRender(d.items); }).catch(function(){});
}
function loadHist(){
  if (!initData){ histRender(null); return; }
  if (histLoaded) return;
  fetch('/app/api/history', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: 'list' }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok){ histLoaded = true; histRender(d.items); } })
    .catch(function(){});
}
function loadMe(){
  if (!initData) return;
  fetch('/app/api/me', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData }) })
    .then(function(r){ return r.json(); })
    .then(function(d){
      if (d && d.ok && d.theme) applyTheme(d.theme); // D8/U4 \u2014 profile theme wins
      if (!(d && d.ok && d.is_admin)) return;
      var c = document.getElementById('admChip');
      if (!c) return;
      c.style.display = 'inline-flex';
      if (!c._bound){ c._bound = true;
        c.addEventListener('click', function(){
          var u = location.origin + '/panel';
          if (tg && tg.openLink) tg.openLink(u); else location.href = u;
        });
      }
    }).catch(function(){});
}
document.getElementById('histClear').addEventListener('click', function(ev){
  ev.stopPropagation();
  if (!initData) return;
  haptic('light');
  fetch('/app/api/history', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: 'clear' }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok){ toast(T('hist_cleared')); histRender([]); } }).catch(function(){});
});
applyTexts();
initTheme();
/* D11/U4-4 \u2014 the bot's /lang choice (server user.lang) drives the mini app:
   one boot pref read returns {theme, lang}; the server choice wins over the
   Telegram client guess, and data loads wait for it so nothing renders in
   two languages. Fail-open: any error boots exactly like before. */
var booted = false;
function finishBoot(){ if (booted) return; booted = true;
  loadStats(); loadSub(); loadMe(); loadHist(); loadFavs(); }
if (initData){
  fetch('/app/api/pref', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ initData: initData }) })
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(p){
      if (p && p.ok){
        if (p.theme === 'light' || p.theme === 'dark'){ try { localStorage.setItem('ariston_theme', p.theme); } catch (e2){} applyTheme(p.theme); }
        if (p.lang && I18N[p.lang] && p.lang !== lang){
          lang = p.lang; dict = I18N[p.lang];
          document.documentElement.lang = p.lang;
          document.documentElement.dir = (p.lang === 'fa') ? 'rtl' : 'ltr';
          applyTexts();
        }
      }
    })
    .catch(function(){})
    .then(finishBoot);
} else finishBoot();
setTimeout(finishBoot, 2500); // hard fail-open: the app never hangs on the pref read
document.getElementById('refresh').addEventListener('click', function(){ haptic('light'); loadStats(); });
document.getElementById('heroErr').addEventListener('click', loadStats);
document.getElementById('themeBtn').addEventListener('click', function(){
  haptic('light');
  var next = document.body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(next); saveThemePref(next);
});
document.getElementById('favClear').addEventListener('click', function(ev){
  ev.stopPropagation();
  if (!initData) return;
  haptic('light');
  fetch('/app/api/fav', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ initData: initData, op: 'clear' }) })
    .then(function(r){ return r.json(); })
    .then(function(d){ if (d && d.ok){ toast(T('fav_gone')); favRender([]); } }).catch(function(){});
});
document.getElementById('qClose').addEventListener('click', function(){ document.getElementById('qmodal').classList.remove('show'); });
document.getElementById('qmodal').addEventListener('click', function(ev){ if (ev.target.id === 'qmodal') document.getElementById('qmodal').classList.remove('show'); });
setInterval(loadStats, 5 * 60 * 1000);
/* D10.1/B3 \u2014 members-only wall: the first 403 \xABjoin_required\xBB covers the app.
   The bot, the feeds and the mini app all stop for leavers \u2014 server-side. */
var JOIN_WALL_SHOWN = false;
function showJoinWall(){
  if (JOIN_WALL_SHOWN) return; JOIN_WALL_SHOWN = true;
  var d = document.createElement('div');
  d.id = 'joinWall';
  d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(10,8,4,.96);backdrop-filter:blur(8px);text-align:center;padding:24px';
  d.innerHTML = '<div style="font-size:44px">\u{1F512}</div>'
    + '<div style="font-size:17px;font-weight:700;color:#E8C872">' + T('wall_t') + '</div>'
    + '<div style="font-size:13px;color:#b8ad93">' + T('wall_d') + '</div>'
    + '<a href="https://t.me/Ariston_CH" style="display:block;padding:12px 22px;border-radius:12px;background:#E8C872;color:#14110C;font-weight:700;text-decoration:none">\u{1F514} ' + T('wall_btn') + '</a>'
    + '<button id="jcheck" style="padding:10px 18px;border-radius:12px;border:1px solid #E8C872;background:transparent;color:#E8C872;font-weight:600">' + T('wall_check') + '</button>';
  document.body.appendChild(d);
  /* D12.0 \u2014 the check is live: a fresh server-side getChatMember (cache
     busted), and on success the wall drops and every section reloads in place \u2014
     no page reload, no TTL waiting (the \xABjoined but still blocked\xBB bug). */
  document.getElementById('jcheck').addEventListener('click', function(){
    var b = this; b.disabled = true; b.textContent = '\u2026';
    fetch('/app/api/joincheck', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ initData: initData }) })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.ok && j.joined){
          var w = document.getElementById('joinWall'); if (w) w.remove();
          JOIN_WALL_SHOWN = false;
          toast(T('wall_ok'));
          loadStats(); loadSub(); loadMe(); loadHist(); loadFavs();
        } else {
          toast(T('wall_still'));
          b.disabled = false; b.textContent = T('wall_check');
        }
      })
      .catch(function(){ b.disabled = false; b.textContent = T('wall_check'); toast(T('fail')); });
  });
}
(function(){
  var _f = window.fetch;
  if (!_f) return;
  window.fetch = function(){
    var args = arguments;
    return _f.apply(this, args).then(function(r){
      if (r && r.status === 403){
        try { r.clone().json().then(function(j){ if (j && j.error === 'join_required') showJoinWall(); }).catch(function(){}); } catch (e){}
      }
      return r;
    });
  };
})();
/* D5.2 hotfix \u2014 the Telegram script is async now: first paint never waits for
   telegram.org. Attach TG features whenever it arrives, then refresh personal parts.
   D12.3 \u2014 two timing holes closed (sub card froze on \xABopen inside Telegram\xBB):
   (a) a WebApp object whose initData is not populated yet no longer stops the
       poll (bridge-populate race on mobile clients) \u2014 keep polling until
       initData actually appears (\u2264 15 s), only then load personal parts;
   (b) identity already came from the URL fragment at boot (above), so the
       personal sections render even if the SDK never arrives. */
var personalLoaded = false;
function loadPersonal(){ if (personalLoaded || !initData) return; personalLoaded = true;
  loadSub(); loadHist(); loadMe(); loadFavs(); }
function tgAttach(){
  tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  initData = (tg && tg.initData) || initData || '';
  if (tg){
    try { tg.ready(); tg.expand(); tg.setHeaderColor(document.body.classList.contains('light') ? '#F4EEDF' : '#0C0A07'); tg.setBackgroundColor(document.body.classList.contains('light') ? '#F4EEDF' : '#0C0A07'); } catch (e){}
  }
  if (initData){ loadPersonal(); return true; }
  return false;
}
if (!tgAttach()){
  var tgN = 0;
  var tgIv = setInterval(function(){ if (tgAttach() || ++tgN > 150) clearInterval(tgIv); }, 100);
}
<\/script>
</body>
</html>`;
var ADMIN_PANEL_HTML = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">
<title>ARISTON \xB7 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A</title>
<!-- panel build: D12.0 \u2014 phase 3: pipeline filters (tier/protocol/blackwhite/geo/strictness) \xB7 settings export-restore \xB7 read-only KV browser \xB7 selective cleanup \xB7 health test \xB7 error ring \xB7 weekly summary \xB7 run-late alert \xB7 invite tiers -->
<script src="https://telegram.org/js/telegram-web-app.js" async><\/script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Vazirmatn:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Vazirmatn:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet"></noscript>
<style>
:root{--bg:#0C0A07;--card:rgba(232,200,114,.06);--line:rgba(232,200,114,.18);
--gold:#E8C872;--gold2:#F5DFA0;--deep:#C9A24A;--txt:#F3ECDD;--dim:#8d8262;--bad:#e06c5a;--ok:#7ec97e;
--mono:'JetBrains Mono',ui-monospace,Menlo,monospace;--cin:'Cinzel',serif}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--txt);font-family:'Vazirmatn',system-ui,sans-serif;font-size:15px;line-height:1.7}
body{min-height:100vh;background:
radial-gradient(700px 340px at 50% -90px,rgba(232,200,114,.15),transparent 70%),
radial-gradient(420px 240px at 90% 30%,rgba(201,162,74,.05),transparent 70%)}
.wrap{max-width:540px;margin:0 auto;padding:14px 16px calc(34px + env(safe-area-inset-bottom))}
header{display:flex;align-items:center;gap:10px;padding:8px 2px 14px;animation:up .5s ease both}
.brand{font-family:var(--cin);font-weight:900;letter-spacing:.3em;font-size:15px;text-indent:.3em;
background:linear-gradient(180deg,#F7E5AF,#E8C872 55%,#B98F3E);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.sub{color:var(--dim);font-size:12px}
.h2{font-size:13.5px;color:var(--deep);margin:24px 2px 8px;letter-spacing:.04em;display:flex;align-items:center;gap:8px;font-weight:800;animation:up .5s ease both}
.h2::after{content:'';flex:1;height:1px;background:var(--line)}
.h2 .n{font-family:var(--mono);font-size:10.5px;color:var(--dim);font-weight:400}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px 14px;margin-bottom:10px;animation:up .5s ease both}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px dashed rgba(232,200,114,.1)}
.row:last-child{border-bottom:none}
.k{font-size:13.5px;font-weight:600}
.hint{color:var(--dim);font-size:11.5px;margin-top:2px}
.tg{font-family:var(--mono);direction:ltr}
.chips{display:flex;flex-wrap:wrap;gap:7px;justify-content:flex-end}
.chip{border:1px solid var(--line);background:none;color:var(--txt);border-radius:999px;padding:6px 13px;font-family:var(--mono);font-size:12.5px;cursor:pointer;transition:all .2s ease}
.chip.on{background:var(--gold);color:#14110C;border-color:var(--gold);font-weight:700}
.chip:active{transform:scale(.94)}
.tgl{border:1px solid var(--line);background:none;color:var(--txt);border-radius:999px;padding:5px 12px;font-size:12px;cursor:pointer;font-family:inherit;flex:0 0 auto;transition:all .2s ease}
.tgl.on{background:rgba(126,201,126,.14);color:var(--ok);border-color:rgba(126,201,126,.5)}
.tgl.off{background:rgba(224,108,90,.1);color:var(--bad);border-color:rgba(224,108,90,.45)}
.tgl:active{transform:scale(.94)}
.btn{flex:1;border:1px solid var(--gold);background:linear-gradient(180deg,#F5DFA0,#E8C872);color:#14110C;font-weight:800;font-family:inherit;font-size:13px;border-radius:12px;padding:11px;cursor:pointer;transition:transform .15s ease}
.btn:active{transform:scale(.96)}
.btn.ghost{background:none;color:var(--gold)}
.btn.warn{background:rgba(224,108,90,.12);color:var(--bad);border-color:rgba(224,108,90,.45)}
input,textarea{background:rgba(0,0,0,.25);border:1px solid var(--line);color:var(--txt);border-radius:10px;padding:8px 10px;font-family:var(--mono);font-size:13px;direction:ltr;text-align:center}
input{width:92px}
textarea{width:100%;min-height:84px;direction:rtl;text-align:right;font-family:'Vazirmatn',sans-serif;resize:vertical;line-height:1.6}
.stat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 0}
.stat div{background:rgba(0,0,0,.22);border:1px solid var(--line);border-radius:12px;padding:9px 4px;text-align:center;transition:border-color .2s}
.stat div:hover{border-color:rgba(232,200,114,.4)}
.stat b{display:block;font-family:var(--mono);font-size:15px;color:var(--gold);direction:ltr}
.stat span{font-size:10px;color:var(--dim)}
.bgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 0}
.bgrid div{background:rgba(0,0,0,.22);border:1px solid var(--line);border-radius:12px;padding:9px 4px;text-align:center}
.bgrid b{display:block;font-family:var(--mono);font-size:14px;color:var(--gold2);direction:ltr}
.bgrid span{font-size:9.5px;color:var(--dim)}
.srcdots{display:flex;flex-wrap:wrap;gap:7px;padding:2px 0 10px}
.sdot{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;padding:4px 11px;font-family:var(--mono);font-size:11px;direction:ltr}
.sdot i{width:7px;height:7px;border-radius:50%}
.sdot.h i{background:var(--ok);box-shadow:0 0 7px rgba(126,201,126,.7)}
.sdot.s i{background:var(--deep)}
.sdot.q i{background:var(--bad)}
#users .u,#votes .u,#admins .u{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:7px 0;border-bottom:1px dashed rgba(232,200,114,.08)}
#users .u:last-child,#votes .u:last-child,#admins .u:last-child{border-bottom:none}
.pager{display:flex;gap:8px;padding:10px 0 8px}
.mono{font-family:var(--mono);direction:ltr}
.mini{border:1px solid var(--line);background:none;color:var(--gold);border-radius:9px;font-size:11px;padding:3px 10px;cursor:pointer;font-family:inherit}
.mini:active{transform:scale(.94)}
.toast{position:fixed;inset-inline:0;bottom:18px;margin:auto;width:max-content;max-width:88vw;background:var(--gold);color:#14110C;font-weight:800;font-size:13px;border-radius:999px;padding:9px 18px;opacity:0;pointer-events:none;transition:.25s;z-index:9;box-shadow:0 10px 30px -10px rgba(232,200,114,.5)}
.toast.show{opacity:1}
.lock{text-align:center;padding:60px 10px;color:var(--dim)}
.bar{height:7px;border-radius:999px;background:rgba(0,0,0,.3);overflow:hidden;margin:8px 0 4px}
.bar>i{display:block;height:100%;width:0%;background:linear-gradient(90deg,#C9A24A,#F5DFA0);border-radius:999px;transition:width .4s ease}
.foot{margin-top:26px;text-align:center;font-family:var(--mono);font-size:9.5px;color:var(--dim);letter-spacing:.12em}
@keyframes up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms !important;transition-duration:.01ms !important}}
</style>
</head>
<body><div class="wrap">
<header>
  <span class="brand">ARISTON</span><span class="sub">\u{1F6E0} \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \xB7 D12.0</span>
</header>
<div id="lock" class="lock" hidden>\u26D4 \u0627\u06CC\u0646 \u067E\u0646\u0644 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u0647\u0627\u06CC \u0631\u0628\u0627\u062A \u0628\u0627\u0632 \u0645\u06CC\u200C\u0634\u0647.</div>
<div id="panel" hidden>
  <div class="h2">\u0648\u0636\u0639\u06CC\u062A \u0644\u062D\u0638\u0647\u200C\u0627\u06CC</div>
  <div class="card"><div class="stat" id="stat"></div><div class="hint" id="statTime" style="padding:0 2px 2px"></div><div class="hint" id="runStatus" style="padding:0 2px 8px;font-weight:700">\u2014</div></div>

  <div class="h2">\u0628\u0627\u0646\u06A9 \u06A9\u0627\u0646\u0641\u06CC\u06AF <span class="n" id="bankFlag"></span></div>
  <div class="card">
    <div class="bgrid" id="bankGrid"></div>
    <div class="srcdots" id="bankSrc"></div>
    <div class="hint" id="bankPass2" style="padding-bottom:10px"></div>
    <div class="hint" id="bankRescue" style="padding:0 0 10px;display:none"></div>
  </div>

  <div class="h2">\u0628\u0627\u0646\u06A9 \u0648 \u067E\u0627\u06CC\u067E\u200C\u0644\u0627\u06CC\u0646 \u2014 \u0641\u0627\u0632 \u06F1 <span class="n">\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0632\u0646\u062F\u0647\u0654 \u062F\u0648\u0631 \u0628\u0639\u062F</span></div>
  <div class="card">
    <div class="row"><div><div class="k">TTL \u0628\u0627\u0646\u06A9 (\u0633\u0627\u0639\u062A)</div><div class="hint">\u0645\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u067E\u0627\u0633 \u0628\u0639\u062F \u0627\u0632 \u0627\u06CC\u0646 \u0645\u062F\u062A \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u062F (\u06F6 \u062A\u0627 \u06F7\u06F2)</div></div><input id="pTtl" type="number" min="6" max="72"></div>
    <div class="row"><div><div class="k">\u062F\u0648\u0631 \u062F\u0648\u0645 \u0646\u062C\u0627\u062A (Pass-2)</div><div class="hint">\u062A\u0633\u062A \u062F\u0648\u0628\u0627\u0631\u0647\u0654 \u0631\u062F\u0634\u062F\u06AF\u0627\u0646 \u0645\u0631\u0632\u06CC \u0628\u0627 \u062A\u0627\u06CC\u0645\u200C\u0627\u0648\u062A \u0628\u06CC\u0634\u062A\u0631</div></div><button class="tgl" id="tglPass2"></button></div>
    <div class="row"><div><div class="k">\u0636\u0631\u06CC\u0628 \u062A\u0627\u06CC\u0645\u200C\u0627\u0648\u062A \u062F\u0648\u0631 \u062F\u0648\u0645</div><div class="hint">\u06F4\u066B\u06F5 \u062B\u0627\u0646\u06CC\u0647 \xD7 \u0627\u06CC\u0646 \u0636\u0631\u06CC\u0628</div></div><div class="chips" id="p2Chips"></div></div>
    <div class="row"><div><div class="k">\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \xAB\u0645\u0634\u06A9\u0648\u06A9\xBB</div><div class="hint">\u062A\u0639\u062F\u0627\u062F \u062E\u0637\u0627\u06CC \u067E\u0634\u062A\u200C\u0633\u0631\u0647\u0645 \u0645\u0646\u0628\u0639</div></div><input id="pSuspect" type="number" min="1" max="10"></div>
    <div class="row"><div><div class="k">\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \xAB\u0642\u0631\u0646\u0637\u06CC\u0646\u0647\xBB</div><div class="hint">\u0628\u0639\u062F \u0627\u0632 \u0627\u06CC\u0646 \u062A\u0639\u062F\u0627\u062F\u060C \u0645\u0646\u0628\u0639 \u06A9\u0646\u0627\u0631 \u0645\u06CC\u200C\u0631\u0648\u062F</div></div><input id="pQuar" type="number" min="2" max="20"></div>
    <div class="row"><div><div class="k">\u0645\u062F\u062A \u0642\u0631\u0646\u0637\u06CC\u0646\u0647 (\u0631\u0648\u0632)</div><div class="hint">\u0627\u0633\u06A9\u0646 \u06A9\u0627\u0645\u0644 \u0634\u0646\u0628\u0647 \u0631\u0627\u0647 \u0628\u0627\u0632\u06AF\u0634\u062A \u0627\u0633\u062A</div></div><input id="pQdays" type="number" min="1" max="30"></div>
    <div class="row"><div><div class="k">\u062D\u062F\u0627\u0642\u0644 \u0633\u0627\u0628\u0642\u0647\u0654 \xAB\u062E\u0648\u0634\u200C\u0633\u0627\u0628\u0642\u0647\xBB</div><div class="hint">\u0628\u0631\u0627\u06CC \u0627\u0648\u0644 \u0635\u0641 \u062A\u0633\u062A \u0634\u062F\u0646 (\u06F1 \u062A\u0627 \u06F1\u06F0)</div></div><input id="pMinStreak" type="number" min="1" max="10"></div>
    <div class="row"><div><div class="k">\u0627\u062D\u06CC\u0627\u06CC \u0628\u0627\u0646\u06A9 (Rescue)</div><div class="hint">\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0633\u0627\u0628\u0642\u0647\u200C\u062F\u0627\u0631 \u0628\u06CC\u200C\u0645\u0646\u0628\u0639\u060C \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0633\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F</div></div><button class="tgl" id="tglRescue"></button></div>
    <div class="row"><div><div class="k">\u062D\u062F\u0627\u0642\u0644 \u0633\u0627\u0628\u0642\u0647\u0654 \u0627\u062D\u06CC\u0627</div><div class="hint">\u0627\u0632 \u0627\u06CC\u0646 streak \u0628\u0647 \u0628\u0639\u062F URI \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F (\u06F2 \u062A\u0627 \u06F2\u06F0)</div></div><input id="pRmin" type="number" min="2" max="20"></div>
    <div class="row"><div><div class="k">\u0633\u0642\u0641 \u0627\u062D\u06CC\u0627 \u062F\u0631 \u0647\u0631 \u062F\u0648\u0631</div><div class="hint">\u0628\u0648\u062F\u062C\u0647\u0654 \u062A\u0633\u062A \u06A9\u0627\u0646\u062F\u06CC\u062F\u0647\u0627\u06CC \u0627\u062D\u06CC\u0627 (\u06F0 \u062A\u0627 \u06F5\u06F0\u06F0\u06F0)</div></div><input id="pRmax" type="number" min="0" max="5000"></div>
    <div style="padding:10px 0 8px"><button class="btn" id="savePipe">\u0630\u062E\u06CC\u0631\u0647\u0654 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u0627\u06CC\u067E\u200C\u0644\u0627\u06CC\u0646</button></div>
  </div>
  <div class="card">
    <div class="row"><div><div class="k">\u{1F6E0} \u0627\u0633\u06A9\u0646 \u06A9\u0627\u0645\u0644 \u062F\u0633\u062A\u06CC</div><div class="hint">\u0645\u0639\u0627\u062F\u0644 \u062F\u0648\u0631 \u0634\u0646\u0628\u0647\u200C\u0634\u0628 \u2014 \u0641\u0644\u06AF \u0628\u0631\u0627\u06CC \u0631\u0627\u0646\u0650 \u0628\u0639\u062F\u06CC\u061B \u0628\u0639\u062F \u0627\u0632 \u0627\u062C\u0631\u0627 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0631\u06CC\u0633\u062A \u0645\u06CC\u200C\u0634\u0648\u062F</div></div><button class="btn warn" id="fullScanBtn" style="flex:0 0 auto;padding:9px 14px">\u{1F680} \u0627\u062C\u0631\u0627</button></div>
    <div class="row"><div><div class="k">\u26A0 \u0641\u0642\u0637 \u062C\u0645\u0639\u200C\u0622\u0648\u0631\u06CC\u060C \u0628\u062F\u0648\u0646 \u062A\u0633\u062A</div><div class="hint">\u06A9\u0644\u06CC\u062F \u0627\u0636\u0637\u0631\u0627\u0631\u06CC: \u062E\u0631\u0648\u062C\u06CC\u200C\u0647\u0627 \u0645\u0646\u062C\u0645\u062F \u0645\u06CC\u200C\u0645\u0627\u0646\u0646\u062F\u060C \u0628\u0627\u0646\u06A9 \u062F\u0633\u062A\u200C\u0646\u062E\u0648\u0631\u062F\u0647</div></div><button class="tgl" id="tglSkip"></button></div>
  </div>

  <div class="h2">\u062E\u0631\u0648\u062C\u06CC\u200C\u0647\u0627 \u0648 \u0633\u0627\u0628 \u2014 \u0641\u0627\u0632 \u06F2 <span class="n">\u062F\u0648\u0631 \u0628\u0639\u062F \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F</span></div>
  <div class="card">
    <div class="row"><div><div class="k">\u0642\u0627\u0644\u0628 \u0631\u06CC\u0645\u0627\u0631\u06A9</div><div class="hint">{ping} = \u067E\u06CC\u0646\u06AF \xB7 {-GOLD} = \u0641\u0642\u0637 \u0637\u0644\u0627\u06CC\u06CC \u2014 \u0645\u062B\u0627\u0644: <span class="mono">Ariston{-GOLD}-{ping}ms</span></div></div>
      <input id="pRemark" style="width:150px;text-align:left" maxlength="48" placeholder="Ariston{-GOLD}-{ping}ms"></div>
    <div class="row"><div><div class="k">\u0633\u0642\u0641 \u062E\u0637\u0648\u0637 \u0633\u0627\u0628</div><div class="hint">\u062D\u062F\u0627\u06A9\u062B\u0631 \u062E\u0637 \u0647\u0631 \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628 (\u06F5\u06F0 \u062A\u0627 \u06F5\u06F0\u06F0)</div></div><input id="pSubMax" type="number" min="50" max="500"></div>
    <div class="row"><div><div class="k">\u062D\u062F\u0627\u0642\u0644 \u062E\u0637 \u0641\u0627\u06CC\u0644 \u0627\u067E\u0631\u0627\u062A\u0648\u0631</div><div class="hint">\u06A9\u0645\u062A\u0631 \u0627\u0632 \u0627\u06CC\u0646 \u2192 \u0628\u0631\u06AF\u0634\u062A \u0628\u0647 \u0637\u0644\u0627\u06CC\u06CC+\u0646\u0642\u0631\u0647\u200C\u0627\u06CC (\u06F3 \u062A\u0627 \u06F5\u06F0)</div></div><input id="pSubMin" type="number" min="3" max="50"></div>
    <div class="row"><div><div class="k">\u062E\u0631\u0648\u062C\u06CC mihomo.yaml</div><div class="hint">\u0627\u06AF\u0647 \u062E\u0627\u0645\u0648\u0634 \u0628\u0634\u0647 \u0644\u06CC\u0646\u06A9\u0634 \u06F4\u06F0\u06F4 \u0645\u06CC\u200C\u0634\u0647</div></div><button class="tgl" id="tglExpMih"></button></div>
    <div class="row"><div><div class="k">\u062E\u0631\u0648\u062C\u06CC singbox.json</div><div class="hint">\u0627\u06AF\u0647 \u062E\u0627\u0645\u0648\u0634 \u0628\u0634\u0647 \u0644\u06CC\u0646\u06A9\u0634 \u06F4\u06F0\u06F4 \u0645\u06CC\u200C\u0634\u0647</div></div><button class="tgl" id="tglExpSb"></button></div>
    <div class="row"><div><div class="k">\u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC Base64</div><div class="hint">\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC .b64 \u06A9\u0646\u0627\u0631 .txt \u0647\u0631 \u0644\u06CC\u0633\u062A</div></div><button class="tgl" id="tglExpB64"></button></div>
    <div class="row"><div><div class="k">TTL \u0647\u0648\u0634\u0645\u0646\u062F \u0628\u0627\u0646\u06A9</div><div class="hint">\u0633\u0627\u0628\u0642\u0647\u0654 \u0628\u0627\u0644\u0627 \u2192 \u0639\u0645\u0631 \u0637\u0648\u0644\u0627\u0646\u06CC\u200C\u062A\u0631 (\u062A\u0627 \u0633\u0642\u0641 \u06F7\u06F2 \u0633\u0627\u0639\u062A)</div></div><button class="tgl" id="tglSmartTtl"></button></div>
    <div style="padding:10px 0 8px"><button class="btn" id="savePipe2">\u0630\u062E\u06CC\u0631\u0647\u0654 \u0641\u0627\u0632 \u06F2</button></div>
  </div>

  <div class="h2">\u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u0648 \u0633\u062E\u062A\u200C\u06AF\u06CC\u0631\u06CC \u2014 \u0641\u0627\u0632 \u06F3 <span class="n">\u062F\u0648\u0631 \u0628\u0639\u062F \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F</span></div>
  <div class="card">
    <div class="row"><div><div class="k">\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \u0637\u0644\u0627\u06CC\u06CC</div><div class="hint">\u062D\u062F\u0627\u0642\u0644 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0631\u0627\u06CC \u062A\u06CC\u0631 \u0637\u0644\u0627\u06CC\u06CC (\u06F5\u06F0 \u062A\u0627 \u06F9\u06F5 \xB7 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u06F8\u06F0)</div></div><input id="pGold" type="number" min="50" max="95"></div>
    <div class="row"><div><div class="k">\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \u0646\u0642\u0631\u0647\u200C\u0627\u06CC</div><div class="hint">\u062D\u062F\u0627\u0642\u0644 \u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0631\u0627\u06CC \u0646\u0642\u0631\u0647\u200C\u0627\u06CC (\u06F2\u06F5 \u062A\u0627 \u06F7\u06F9 \xB7 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u06F5\u06F5)</div></div><input id="pSilver" type="number" min="25" max="79"></div>
    <div class="row"><div><div class="k">\u067E\u0631\u0648\u062A\u06A9\u0644\u200C\u0647\u0627\u06CC \u0645\u062C\u0627\u0632</div><div class="hint">\u062E\u0627\u0644\u06CC = \u0647\u0645\u0647 \xB7 \u0645\u062B\u0627\u0644: <span class="mono">vless,vmess,hysteria2</span></div></div><input id="pProto" style="width:150px;text-align:left" placeholder="\u062E\u0627\u0644\u06CC = \u0647\u0645\u0647"></div>
    <div class="row"><div><div class="k">\u0644\u06CC\u0633\u062A \u0633\u06CC\u0627\u0647 \u06A9\u0644\u0645\u0627\u062A</div><div class="hint">\u0647\u0631 URI \u06A9\u0647 \u0627\u06CC\u0646 \u06A9\u0644\u0645\u0647\u200C\u0647\u0627 \u0631\u0627 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u062F</div></div><input id="pDeny" style="width:150px;text-align:left" placeholder="\u062E\u0627\u0644\u06CC = \u062E\u0627\u0645\u0648\u0634"></div>
    <div class="row"><div><div class="k">\u0644\u06CC\u0633\u062A \u0633\u0641\u06CC\u062F \u06A9\u0644\u0645\u0627\u062A</div><div class="hint">\u0641\u0642\u0637 URI\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u0627\u06CC\u0646 \u06A9\u0644\u0645\u0647\u200C\u0647\u0627 \u0631\u0627 \u062F\u0627\u0631\u0646\u062F \u0645\u06CC\u200C\u0645\u0627\u0646\u0646\u062F</div></div><input id="pAllow" style="width:150px;text-align:left" placeholder="\u062E\u0627\u0644\u06CC = \u062E\u0627\u0645\u0648\u0634"></div>
    <div class="row"><div><div class="k">\u0641\u06CC\u0644\u062A\u0631 \u062C\u063A\u0631\u0627\u0641\u06CC\u0627\u06CC\u06CC</div><div class="hint">\u062D\u0630\u0641 \u0628\u0631 \u0627\u0633\u0627\u0633 \u06A9\u0634\u0648\u0631\u0650 IP \xB7 \u0645\u062B\u0627\u0644: <span class="mono">deny: cn,ru</span> \u06CC\u0627 <span class="mono">allow: ir,de</span></div></div>
      <div style="display:flex;gap:6px;align-items:center"><input id="pGeoA" placeholder="allow" style="width:74px"><input id="pGeoD" placeholder="deny" style="width:74px"></div></div>
    <div class="row"><div><div class="k">\u0633\u062E\u062A\u06CC\u200C\u06AF\u06CC\u0631\u06CC \u062A\u0633\u062A</div><div class="hint">\u06F0 \u0639\u0627\u062F\u06CC \xB7 \u06F1 \u062F\u0648\u0631 \u062F\u0648\u0645 \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u062A\u0627\u06CC\u0645\u200C\u0627\u0648\u062A \xB7 \u06F2 \u0628\u062F\u0648\u0646 \u062F\u0648\u0631 \u062F\u0648\u0645</div></div>
      <div class="chips" id="strictChips"></div></div>
    <div style="padding:10px 0 8px"><button class="btn" id="savePipe3">\u0630\u062E\u06CC\u0631\u0647\u0654 \u0641\u0627\u0632 \u06F3</button></div>
    <div class="hint" style="padding:0 2px 6px">\u0641\u06CC\u0644\u062A\u0631\u0647\u0627 \u0641\u0642\u0637 \u0644\u06CC\u0633\u062A \u0627\u0645\u0631\u0648\u0632 \u0631\u0627 \u06A9\u0648\u0686\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F \u2014 \u0647\u0631 \u062E\u0637\u0627 \u06CC\u0639\u0646\u06CC \u0628\u0631\u06AF\u0634\u062A \u0628\u0647 \u0631\u0641\u062A\u0627\u0631 \u0639\u0627\u062F\u06CC.</div>
  </div>

  <div class="h2">\u0633\u0644\u0627\u0645\u062A \u0633\u06CC\u0633\u062A\u0645 \u2014 \u0641\u0627\u0632 \u06F3 <span class="n" id="cronAge"></span></div>
  <div class="card">
    <div class="row"><div><div class="k">\u062A\u0633\u062A \u0633\u0644\u0627\u0645\u062A \u06CC\u06A9\u200C\u06A9\u0644\u06CC\u06A9\u06CC</div><div class="hint">KV \xB7 \u062A\u0644\u06AF\u0631\u0627\u0645 \xB7 \u06A9\u0627\u0646\u0627\u0644 \xB7 \u0648\u0628\u200C\u0647\u0648\u06A9 \xB7 \u062F\u06CC\u062A\u0627 \xB7 \u06A9\u0631\u0648\u0646</div></div>
      <button class="btn" id="healthBtn" style="flex:0 0 auto;padding:9px 14px">\u{1FA7A} \u0627\u062C\u0631\u0627</button></div>
    <div id="healthOut" style="display:none;padding:8px 0 2px"></div>
    <div class="row" style="border-top:1px dashed rgba(232,200,114,.1)"><div><div class="k">\u06F1\u06F0 \u062E\u0637\u0627\u06CC \u0627\u062E\u06CC\u0631 \u0648\u0631\u06A9\u0631</div><div class="hint" id="errN">\u062D\u0644\u0642\u0647\u0654 \u062E\u0637\u0627\u0647\u0627 \u062F\u0631 KV</div></div>
      <button class="mini" id="errBtn">\u062F\u06CC\u062F\u0646</button></div>
    <div id="errOut" style="display:none;padding:4px 0 8px"></div>
  </div>

  <div class="h2">\u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0648 \u0645\u0631\u0648\u0631\u06AF\u0631 \u2014 \u0641\u0627\u0632 \u06F3 <span class="n">G6</span></div>
  <div class="card">
    <div style="display:flex;gap:8px;padding:10px 0 6px">
      <button class="btn ghost" id="expBtn">\u2B07 \u062E\u0631\u0648\u062C\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A</button>
      <button class="btn ghost" id="impBtn">\u2B06 \u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u06CC</button>
    </div>
    <input type="file" id="impFile" accept="application/json,.json" style="display:none">
    <div class="hint" style="padding:0 0 8px">\u0647\u0631 \u0633\u0647 \u06A9\u0644\u06CC\u062F cfg + \u0641\u0627\u0635\u0644\u0647\u0654 \u06AF\u0632\u0627\u0631\u0634 \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \xB7 \u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u06CC \u0647\u0645\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 clamp \u0645\u06CC\u200C\u06A9\u0646\u062F \xB7 \u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC \u06CC\u06A9\u200C\u0628\u0627\u0631\u0645\u0635\u0631\u0641 \u0645\u0646\u062A\u0642\u0644 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</div>
    <div class="row" style="border-top:1px dashed rgba(232,200,114,.1)"><div><div class="k">\u0645\u0631\u0648\u0631\u06AF\u0631 KV (\u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC)</div><div class="hint">\u0645\u0642\u0627\u062F\u06CC\u0631 \u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u06CC \u0647\u0631\u06AF\u0632 \u0646\u0634\u0627\u0646 \u062F\u0627\u062F\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F</div></div>
      <div style="display:flex;gap:6px;align-items:center"><input id="kvPrefix" placeholder="\u067E\u06CC\u0634\u0648\u0646\u062F \u0645\u062B\u0644 cfg:" style="width:110px"><button class="mini" id="kvGo">\u062F\u06CC\u062F\u0646</button></div></div>
    <div id="kvOut" style="display:none;padding:4px 0 8px"></div>
  </div>

  <div class="h2">\u067E\u0627\u06A9\u200C\u0633\u0627\u0632\u06CC \u0627\u0646\u062A\u062E\u0627\u0628\u06CC <span class="n">G6 \xB7 \u0628\u0627 \u062A\u0627\u06CC\u06CC\u062F \u062F\u0648\u0645\u0631\u062D\u0644\u0647\u200C\u0627\u06CC</span></div>
  <div class="card">
    <div class="chips" id="cleanChips" style="justify-content:flex-start;padding:10px 0"></div>
    <div class="hint" style="padding:0 0 8px">\u0647\u06CC\u0686\u200C\u06A9\u062F\u0627\u0645 \u062F\u0627\u062F\u0647\u0654 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u067E\u0627\u06A9 \u0646\u0645\u06CC\u200C\u06A9\u0646\u0646\u062F \u2014 \u0641\u0642\u0637 \u0644\u0627\u06AF\u200C\u0647\u0627\u060C \u06AF\u0627\u0631\u062F\u0647\u0627\u060C \u0646\u0634\u0627\u0646\u06AF\u0631\u0647\u0627\u06CC \u0627\u0633\u06A9\u0646 \u0648 \u0641\u0644\u06AF\u200C\u0647\u0627\u06CC \u06CC\u06A9\u200C\u0628\u0627\u0631\u0645\u0635\u0631\u0641.</div>
  </div>

  <div class="h2">\u06A9\u0627\u0646\u0627\u0644</div>
  <div class="card">
    <div class="row"><div><div class="k">\u06A9\u0627\u0646\u0627\u0644 \u0631\u0633\u0645\u06CC</div><div class="hint tg" id="chName">\u2014</div></div></div>
    <div class="row"><div><div class="k">\u0641\u0627\u0635\u0644\u0647\u0654 \u06AF\u0632\u0627\u0631\u0634 \u062F\u0648\u0631\u0647\u200C\u0627\u06CC</div><div class="hint">\u0647\u0631 \u0686\u0646\u062F \u0633\u0627\u0639\u062A \u06CC\u0647 \u067E\u0633\u062A \u0632\u0646\u062F\u0647 \u062A\u0648\u06CC \u06A9\u0627\u0646\u0627\u0644</div></div>
      <div class="chips" id="freqChips"></div></div>
    <div class="row"><div><div class="k">⏰ زمان پیام روزانه</div><div class="hint">یک پیام برند در روز، دقیقاً این ساعت تهران — جایگزین دو پیام جداگانه (کارت + گزارش) و رفع پیام تکراری. خالی = حالت قدیمی</div></div>
      <input id="dailyTime" type="time" style="width:110px"></div>
    <div style="display:flex;gap:8px;padding:8px 0 2px"><button class="btn" id="saveDaily">ذخیرهٔ زمان روزانه</button></div>
    <div class="row"><div class="k">\u06A9\u0627\u0631\u062A \u0631\u0648\u0632\u0627\u0646\u0647 (\u0639\u06A9\u0633 \u0628\u0631\u0646\u062F)</div><button class="tgl" id="tglCard"></button></div>
    <div class="row"><div class="k">\u06AF\u0632\u0627\u0631\u0634 \u062F\u0648\u0631\u0647\u200C\u0627\u06CC</div><button class="tgl" id="tglDigest"></button></div>
    <div class="row"><div class="k">\u0647\u0634\u062F\u0627\u0631 \xAB\u062A\u0633\u062A \u062C\u062F\u06CC\u062F\xBB \u0628\u0647 \u06A9\u0627\u0631\u0628\u0631\u0647\u0627</div><button class="tgl" id="tglWatch"></button></div>
    <div style="display:flex;gap:8px;padding:10px 0 8px">
      <button class="btn ghost" id="postCard">\u{1F5BC} \u067E\u0633\u062A \u0641\u0648\u0631\u06CC: \u06A9\u0627\u0631\u062A</button>
      <button class="btn ghost" id="postDigest">\u{1F4CA} \u067E\u0633\u062A \u0641\u0648\u0631\u06CC: \u06AF\u0632\u0627\u0631\u0634</button>
    </div>
  </div>

  <div class="h2">\u0627\u0639\u0644\u0627\u0646\u200C\u0647\u0627 \u0648 \u0633\u06A9\u0648\u062A</div>
  <div class="card">
    <div class="row"><div><div class="k">\u0633\u0642\u0641 \u06AF\u06CC\u0631\u0646\u062F\u06AF\u0627\u0646 \xAB\u062A\u0633\u062A \u062C\u062F\u06CC\u062F\xBB</div><div class="hint">\u062F\u0631 \u0647\u0631 \u062F\u0648\u0631 \u0628\u0647 \u0622\u062E\u0631\u06CC\u0646 N \u06A9\u0627\u0631\u0628\u0631 (\u06F5 \u062A\u0627 \u06F1\u06F0\u06F0)</div></div><input id="wtCap" type="number" min="5" max="100"></div>
    <div class="row"><div><div class="k">\u0633\u0627\u0639\u0627\u062A \u0633\u06A9\u0648\u062A</div><div class="hint">\u062F\u0631 \u0627\u06CC\u0646 \u0628\u0627\u0632\u0647\u0654 \u062A\u0647\u0631\u0627\u0646 \u0647\u06CC\u0686 \u067E\u06CC\u0627\u0645 \u062E\u0648\u062F\u06A9\u0627\u0631\u06CC \u0646\u0645\u06CC\u200C\u0631\u0648\u062F</div></div><button class="tgl" id="tglQuiet"></button></div>
    <div class="row"><div><div class="k">\u062E\u0644\u0627\u0635\u0647\u0654 \u0647\u0641\u062A\u06AF\u06CC \u062C\u0645\u0639\u0647</div><div class="hint">\u0647\u0631 \u062C\u0645\u0639\u0647 \u06CC\u0647 \u06AF\u0632\u0627\u0631\u0634 \u0634\u062E\u0635\u06CC \u0627\u0632 \u062A\u0633\u062A\u200C\u0647\u0627 \u0648 \u0645\u0627\u0631\u06A9\u200C\u0647\u0627\u06CC \u0647\u0641\u062A\u0647 (D10/U3)</div></div><button class="tgl" id="tglWeekly"></button></div>
    <div class="row"><div><div class="k">\u0627\u0632 \u0633\u0627\u0639\u062A / \u062A\u0627 \u0633\u0627\u0639\u062A</div><div class="hint">\u0633\u0627\u0639\u062A \u062A\u0647\u0631\u0627\u0646 \u2014 \u0634\u0631\u0648\u0639inclusive\u060C \u067E\u0627\u06CC\u0627\u0646 exclusive</div></div>
      <div style="display:flex;gap:6px;align-items:center"><input id="qStart" type="number" min="0" max="23" style="width:64px"><span style="color:var(--dim)">\u062A\u0627</span><input id="qEnd" type="number" min="0" max="23" style="width:64px"></div></div>
    <div class="row"><div><div class="k">⏱ آلارم «دورِ دیر»</div><div class="hint">اگر از آخرین دورِ موفق بیش از این دقیقه‌ها بگذرد، فقط «یک‌بار» به ادمین‌ها خبر می‌دهد — بدون تکرار و اسپم؛ با به‌روال‌برگشتن هم یک پیام ریکاوری تک‌بار می‌آید</div></div>
      <input id="lateMin" type="number" min="10" max="720" style="width:80px"></div>
    <div style="padding:10px 0 4px"><button class="btn" id="saveNotify">\u0630\u062E\u06CC\u0631\u0647\u0654 \u0627\u0639\u0644\u0627\u0646\u200C\u0647\u0627</button></div>
    <div class="hint" style="padding:2px 2px 6px">\u{1F9EA} \u0646\u0645\u0648\u0646\u0647\u0654 \u0632\u0646\u062F\u0647\u0654 \u0647\u0631 \u067E\u06CC\u0627\u0645 \u062E\u0648\u062F\u06A9\u0627\u0631\u060C \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u062A \u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F:</div>
    <div style="display:flex;gap:8px;padding:0 0 10px">
      <button class="btn ghost" id="testWatch">\u{1F514} \u0648\u0627\u0686\u200C\u062A\u0627\u0648\u0631</button>
      <button class="btn ghost" id="testCard">\u{1F5BC} \u06A9\u0627\u0631\u062A</button>
      <button class="btn ghost" id="testDigest">\u{1F4CA} \u06AF\u0632\u0627\u0631\u0634</button>
    </div>
  </div>

  <div class="h2">API \u06A9\u0644\u06CC\u062F\u062F\u0627\u0631 \u0648 \u0648\u0628\u200C\u0647\u0648\u06A9 \u2014 U4 <span class="n">\u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u062E\u0627\u0645\u0648\u0634</span></div>
  <div class="card">
    <div class="row"><div><div class="k">\u06A9\u0644\u06CC\u062F API</div><div class="hint mono" id="apiKeyView" style="direction:ltr;text-align:left;word-break:break-all">\u2014</div></div>
      <div style="display:flex;gap:6px"><button class="mini" id="genApiBtn">\u062A\u0648\u0644\u06CC\u062F</button><button class="mini" id="copyApiBtn">\u06A9\u067E\u06CC</button></div></div>
    <div class="row"><div><div class="k">\u0648\u0628\u200C\u0647\u0648\u06A9 \xAB\u0631\u0627\u0646 \u062C\u062F\u06CC\u062F\xBB</div><div class="hint">\u0628\u0639\u062F \u0627\u0632 \u0647\u0631 \u0627\u0646\u062A\u0634\u0627\u0631 POST \u0628\u0627 \u0627\u0645\u0636\u0627\u06CC HMAC \u0628\u0647 \u0627\u06CC\u0646 URL \u2014 \u062E\u0627\u0644\u06CC = \u062E\u0627\u0645\u0648\u0634</div></div>
      <input id="hookUrl" style="width:180px;text-align:left;direction:ltr" placeholder="https://example.com/hook"></div>
    <div style="display:flex;gap:8px;padding:10px 0 2px">
      <button class="btn" id="saveHook">\u0630\u062E\u06CC\u0631\u0647\u0654 \u0648\u0628\u200C\u0647\u0648\u06A9</button>
      <button class="btn ghost" id="testHook">\u0627\u0631\u0633\u0627\u0644 \u062A\u0633\u062A</button>
    </div>
    <div class="hint" style="padding:4px 2px 0">\u0627\u0645\u0636\u0627: \u0647\u062F\u0631 <span class="mono">x-ariston-sign: sha256=HMAC(secret, body)</span> \xB7 \xAB\u062A\u0648\u0644\u06CC\u062F\xBB \u06A9\u0644\u06CC\u062F \u0648 \u0631\u0645\u0632 \u0631\u0627 \u0628\u0627\u0647\u0645 \u0639\u0648\u0636 \u0645\u06CC\u200C\u06A9\u0646\u062F \xB7 \u0633\u0627\u0639\u0627\u062A \u0633\u06A9\u0648\u062A \u0631\u0648\u06CC \u0648\u0628\u200C\u0647\u0648\u06A9 \u0627\u0639\u0645\u0627\u0644 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F. \u06A9\u0644\u06CC\u062F\u062F\u0627\u0631: <span class="mono">/api/v1/intel?key=\u2026</span></div>
  </div>

  <div class="h2">\u0642\u0627\u0644\u0628 \u067E\u06CC\u0627\u0645\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 <span class="n">G2-4</span></div>
  <div class="card">
    <div class="hint" style="padding:8px 0 2px">\u062E\u0627\u0644\u06CC = \u0645\u062A\u0646\u0650 \u062F\u0627\u062E\u0644\u06CC \u067E\u06CC\u0634\u200C\u0641\u0631\u0636. \u0645\u062A\u063A\u06CC\u0631\u0647\u0627: <span class="mono">{gold} {alive} {p50} {sources_ok} {sources_total} {bank_size} {hit} {streak} {date} {last_run}</span> \u2014 HTML \u0645\u062C\u0627\u0632\u0647.</div>
    <div class="k" style="padding:8px 0 2px">\u{1F514} \u0648\u0627\u0686\u200C\u062A\u0627\u0648\u0631 (\u067E\u06CC\u0627\u0645 \xAB\u062A\u0633\u062A \u062C\u062F\u06CC\u062F\xBB)</div>
    <textarea id="tplWatch" style="min-height:64px" maxlength="900" placeholder="\u062E\u0627\u0644\u06CC = \u067E\u06CC\u0634\u200C\u0641\u0631\u0636"></textarea>
    <div class="k" style="padding:8px 0 2px">\u{1F5BC} \u06A9\u067E\u0634\u0646 \u06A9\u0627\u0631\u062A \u0631\u0648\u0632\u0627\u0646\u0647</div>
    <textarea id="tplCard" style="min-height:64px" maxlength="900" placeholder="\u062E\u0627\u0644\u06CC = \u067E\u06CC\u0634\u200C\u0641\u0631\u0636"></textarea>
    <div class="k" style="padding:8px 0 2px">\u{1F4CA} \u06AF\u0632\u0627\u0631\u0634 \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u06A9\u0627\u0646\u0627\u0644</div>
    <textarea id="tplDigest" style="min-height:64px" maxlength="900" placeholder="\u062E\u0627\u0644\u06CC = \u067E\u06CC\u0634\u200C\u0641\u0631\u0636"></textarea>
    <div class="k" style="padding:8px 0 2px">\u{1F5D3} \u062E\u0644\u0627\u0635\u0647\u0654 \u0647\u0641\u062A\u06AF\u06CC \u0634\u062E\u0635\u06CC <span class="n">\u0645\u062A\u063A\u06CC\u0631\u0647\u0627: {tried} {ok} {fail} {quota} {tier} {gold} {alive}</span></div>
    <textarea id="tplWeekly" style="min-height:64px" maxlength="900" placeholder="\u062E\u0627\u0644\u06CC = \u067E\u06CC\u0634\u200C\u0641\u0631\u0636"></textarea>
    <div style="display:flex;gap:8px;padding:10px 0 10px">
      <button class="btn" id="saveTpl">\u{1F4BE} \u0630\u062E\u06CC\u0631\u0647\u0654 \u0642\u0627\u0644\u0628\u200C\u0647\u0627</button>
      <button class="btn ghost" id="resetTpl">\u21BA \u067E\u0627\u06A9\u200C\u06A9\u0631\u062F\u0646 \u0647\u0645\u0647</button>
    </div>
    <div class="hint" style="padding:0 0 8px">\u0628\u0639\u062F \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647\u060C \xAB\u0627\u0631\u0633\u0627\u0644 \u062A\u0633\u062A\u06CC\xBB \u0628\u0627\u0644\u0627 \u0646\u0645\u0648\u0646\u0647\u0654 \u0648\u0627\u0642\u0639\u06CC\u0650 \u0647\u0645\u06CC\u0646 \u0642\u0627\u0644\u0628\u200C\u0647\u0627 \u0631\u0627 \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u062A \u0645\u06CC\u200C\u0641\u0631\u0633\u062A\u062F.</div>
  </div>

  <div class="h2">\u0631\u0641\u062A\u0627\u0631 \u0631\u0628\u0627\u062A</div>
  <div class="card">
    <div class="row"><div><div class="k">\u0639\u0636\u0648\u06CC\u062A \u0627\u062C\u0628\u0627\u0631\u06CC \u062F\u0631 \u06A9\u0627\u0646\u0627\u0644</div><div class="hint">\u0628\u062F\u0648\u0646 \u0639\u0636\u0648\u06CC\u062A\u060C \u0631\u0628\u0627\u062A \u0628\u0647 \u06A9\u0633\u06CC \u0686\u06CC\u0632\u06CC \u0646\u0645\u06CC\u200C\u062F\u0647</div></div><button class="tgl" id="tglJoin"></button></div>
    <div class="row"><div><div class="k">\u06A9\u0627\u0646\u0627\u0644 \u0627\u062C\u0628\u0627\u0631\u06CC</div><div class="hint tg" id="chUser">@Ariston_CH</div></div>
      <div style="display:flex;gap:6px;align-items:center"><input id="chUserIn" placeholder="@name" style="width:120px"><button class="tgl" id="saveCh">\u062B\u0628\u062A</button></div></div>
  </div>

  <div class="h2">\u062F\u0639\u0648\u062A \u062F\u0648\u0633\u062A\u0627\u0646</div>
  <div class="card">
    <div class="row"><div><div class="k">\u0633\u0637\u062D\u200C\u0628\u0646\u062F\u06CC \u062F\u0639\u0648\u062A\u200C\u0647\u0627</div><div class="hint">\u{1F949} \u0628\u0631\u0646\u0632\u06CC \u06F0-\u06F2 \u062F\u0639\u0648\u062A \xB7 \u{1F948} \u0646\u0642\u0631\u0647\u200C\u0627\u06CC \u06F3-\u06F5 \xB7 \u{1F947} \u0637\u0644\u0627\u06CC\u06CC \u06F6+ \u2014 \u0633\u0647\u0645\u06CC\u0647 \u0628\u0627 \u0641\u0631\u0645\u0648\u0644 \u067E\u0644\u0647\u200C\u0627\u06CC \u062A\u0627 \u0633\u0642\u0641 \u0628\u0627\u0644\u0627 \u0645\u06CC\u200C\u0631\u0648\u062F (D10/U3)</div></div></div>
    <div class="row"><div><div class="k">\u0633\u0647\u0645\u06CC\u0647\u0654 \u067E\u0627\u06CC\u0647</div><div class="hint">\u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u062A\u0627\u0632\u0647 \u0628\u0627 /start</div></div><input id="refBase" type="number" min="5" max="50"></div>
    <div class="row"><div><div class="k">\u0633\u0642\u0641 \u0633\u0647\u0645\u06CC\u0647</div><div class="hint">\u0628\u0627 \u062F\u0639\u0648\u062A \u062F\u0648\u0633\u062A\u0627\u0646 \u062A\u0627 \u0627\u06CC\u0646 \u0639\u062F\u062F</div></div><input id="refCap" type="number" min="10" max="100"></div>
    <div style="padding:10px 0 8px"><button class="btn" id="saveRef">\u0630\u062E\u06CC\u0631\u0647</button></div>
  </div>

  <div class="h2">\u0645\u062F\u06CC\u0631\u0647\u0627 <span class="n" id="admTotal"></span></div>
  <div class="card">
    <div id="admins"><div class="hint">\u2014</div></div>
    <div class="row" style="border-bottom:none"><input id="admIn" placeholder="chat id" style="flex:1;text-align:left">
      <button class="tgl" id="admAdd">\u2795 \u0627\u0641\u0632\u0648\u062F\u0646</button></div>
    <div class="hint" style="padding-bottom:10px">\u062F\u0633\u062A\u0648\u0631\u0647\u0627\u06CC /panel \u0648 /freq \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0647\u0645\u06CC\u0646 \u0644\u06CC\u0633\u062A \u062A\u0648\u06CC \u0645\u0646\u0648\u06CC \u0631\u0628\u0627\u062A \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0647 (\u062F\u06A9\u0645\u0647\u0654 \xAB\u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0645\u0646\u0648\xBB \u067E\u0627\u06CC\u06CC\u0646 \u0635\u0641\u062D\u0647).</div>
  </div>

  <div class="h2">\u067E\u06CC\u0627\u0645 \u0647\u0645\u06AF\u0627\u0646\u06CC <span class="n" id="bcTotal"></span></div>
  <div class="card">
    <div style="padding:10px 0 4px"><textarea id="bcText" placeholder="\u0645\u062A\u0646 \u067E\u06CC\u0627\u0645 \u0628\u0631\u0627\u06CC \u0647\u0645\u0647\u0654 \u06A9\u0627\u0631\u0628\u0631\u0647\u0627\u2026 (HTML \u0645\u062C\u0627\u0632\u0647\u060C \u0645\u062B\u0644\u0627\u064B <b>\u0628\u0648\u0644\u062F</b>)"></textarea></div>
    <div class="bar" id="bcBarWrap" style="display:none"><i id="bcBar"></i></div>
    <div class="hint" id="bcStat" style="padding-bottom:6px"></div>
    <div style="display:flex;gap:8px;padding:4px 0 10px">
      <button class="btn" id="bcSend">\u{1F4E3} \u0627\u0631\u0633\u0627\u0644</button>
      <button class="btn warn" id="bcStop" style="flex:0 0 auto">\u23F9 \u062A\u0648\u0642\u0641</button>
    </div>
  </div>

  <div class="h2">\u06A9\u0627\u0631\u0628\u0631\u0647\u0627 <span class="n" id="uTotal"></span></div>
  <div class="card">
    <div class="row" style="border-bottom:none">
      <input id="uSearch" placeholder="\u062C\u0633\u062A\u062C\u0648: id \u06CC\u0627 \u0627\u0633\u0645\u2026" style="flex:1;text-align:left;direction:ltr">
      <button class="tgl" id="uFind">\u{1F50D} \u062C\u0633\u062A\u062C\u0648</button>
    </div>
    <div class="hint" id="uSearchStat" style="padding:0 2px 8px;display:none"></div>
  </div>
  <div class="card" id="users"><div class="hint">\u2014</div></div>
  <div class="pager">
    <button class="btn ghost" id="uPrev">\u2192 \u0642\u0628\u0644\u06CC</button>
    <button class="btn ghost" id="uNext">\u0628\u0639\u062F\u06CC \u2190</button>
  </div>

  <div class="card" id="uprof" style="display:none">
    <div class="row" style="border-bottom:none"><div class="k mono" id="upTitle">\u2014</div><button class="mini" id="upClose">\u2715 \u0628\u0633\u062A\u0646</button></div>
    <div class="hint" id="upBody" style="line-height:2;padding-bottom:6px">\u2014</div>
    <div class="row"><div><div class="k">\u0633\u0647\u0645\u06CC\u0647\u0654 \u062F\u0633\u062A\u06CC</div><div class="hint">\u062E\u0627\u0644\u06CC = \u0641\u0631\u0645\u0648\u0644 \u062F\u0639\u0648\u062A\u200C\u0647\u0627 \xB7 \u06F0 \u062A\u0627 \u06F5\u06F0</div></div>
      <div style="display:flex;gap:6px;align-items:center"><input id="upQuota" type="number" min="0" max="50" style="width:70px"><button class="tgl" id="upQuotaSet">\u062B\u0628\u062A</button><button class="mini" id="upQuotaClear">\u067E\u0627\u06A9</button></div></div>
    <div style="display:flex;gap:8px;padding:10px 0 6px">
      <button class="btn warn" id="upBlock">\u{1F6AB} \u0645\u0633\u062F\u0648\u062F\u0633\u0627\u0632\u06CC</button>
      <button class="btn ghost" id="upUnblock">\u267B\uFE0F \u0631\u0641\u0639 \u0645\u0633\u062F\u0648\u062F\u06CC</button>
    </div>
  </div>

  <div class="h2">\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u06AF\u0631\u0648\u0647\u06CC <span class="n">G4-4</span></div>
  <div class="card">
    <div class="row"><div><div class="k">\u062D\u0630\u0641 \u0647\u0645\u0647\u0654 \u0633\u0647\u0645\u06CC\u0647\u200C\u0647\u0627\u06CC \u062F\u0633\u062A\u06CC</div><div class="hint">\u0647\u0645\u0647 \u0628\u0631\u06AF\u0631\u062F\u0646\u062F \u0628\u0647 \u0641\u0631\u0645\u0648\u0644 \u062F\u0639\u0648\u062A \u2014 \u062A\u0631\u062A\u06CC\u0628\u06CC \u0648 \u0628\u06CC\u200C\u0648\u0642\u0641\u0647</div></div>
      <button class="btn warn" id="qrBtn" style="flex:0 0 auto;padding:9px 14px">\u{1F9F9} \u0627\u062C\u0631\u0627</button></div>
    <div class="bar" id="qrBarWrap" style="display:none"><i id="qrBar"></i></div>
    <div class="hint" id="qrStat" style="padding-bottom:4px"></div>
  </div>

  <div class="h2">\u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A <span class="n" id="auTotal"></span></div>
  <div class="card">
    <div id="audit"><div class="hint">\u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646\u060C \u062F\u06A9\u0645\u0647 \u0631\u0627 \u0628\u0632\u0646</div></div>
    <div style="display:flex;gap:8px;padding:10px 0 8px">
      <button class="btn ghost" id="loadAudit">\u{1F4DC} \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC</button>
    </div>
  </div>

  <div class="h2">\u0631\u0623\u06CC \u06A9\u0627\u0631\u0628\u0631\u0647\u0627 <span class="n" id="fbTotal"></span></div>
  <div class="card">
    <div id="votes"><div class="hint">\u0628\u0631\u0627\u06CC \u062F\u06CC\u062F\u0646\u060C \u062F\u06A9\u0645\u0647 \u0631\u0627 \u0628\u0632\u0646</div></div>
    <div style="display:flex;gap:8px;padding:10px 0 8px">
      <button class="btn ghost" id="loadVotes">\u{1F4CA} \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC</button>
      <button class="btn ghost" id="dlVotes">\u2B07 JSON</button>
    </div>
  </div>

  <div class="h2">\u0646\u06AF\u0647\u062F\u0627\u0631\u06CC</div>
  <div class="card">
    <div class="row"><div><div class="k">\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u06A9\u0634 \u062F\u0627\u062F\u0647\u200C\u0647\u0627</div><div class="hint">\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC data \u0628\u0631\u0646\u062F \u0648 \u0622\u0645\u0627\u0631 \u0627\u0632 \u0646\u0648 \u062E\u0648\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u0646</div></div><button class="tgl" id="purgeBtn">\u{1F9F9} \u067E\u0627\u06A9\u200C\u0633\u0627\u0632\u06CC</button></div>
    <div class="row"><div><div class="k">\u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0645\u0646\u0648\u06CC \u0631\u0628\u0627\u062A</div><div class="hint">\u062F\u06A9\u0645\u0647\u0654 /panel \u0641\u0642\u0637 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u0647\u0627 \u0633\u062A \u0645\u06CC\u200C\u0634\u0647</div></div><button class="tgl" id="cmdsBtn">\u{1F504} \u0647\u0645\u06AF\u0627\u0645</button></div>
    <div class="row"><div><div class="k">\u06A9\u0627\u0646\u0627\u0644 \u0641\u0639\u0644\u06CC</div><div class="hint tg" id="chId">\u2014</div></div><div class="hint tg" id="bcStatus">\u2014</div></div>
  </div>

  <div class="foot">ARISTON WORKER \xB7 D12.0 \xB7 V5.0</div>
</div>
<div class="toast" id="toast"></div>
<script>
var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
var initData = tg ? (tg.initData || '') : '';
function $(id){ return document.getElementById(id); }
var toastT = null;
function toast(m){ var el = $('toast'); el.textContent = m; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(function(){ el.classList.remove('show'); }, 1800); }
function post(path, body){
  return fetch('/app/api/admin/' + path, { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify(Object.assign({ initData: initData }, body || {})) }).then(function(r){ return r.json(); }); }
function fmt(n){ return (n || 0).toLocaleString('en-US'); }
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
/* D10.3/B4 \u2014 runStamp lives only in the server scope (defined near line 574);
   the panel clock (drawStats) calls it client-side. Without this copy the
   try/catch in drawStats throws a ReferenceError twice and draw() aborts \u2014
   stat tiles render but bank/pipeline/templates/cron sections stay skeleton. */
function runStamp(s){ return (s && (s.published_at || s.generated_at)) || ''; }
function drawTgl(el, on){ el.textContent = on ? '\u2705 \u0631\u0648\u0634\u0646' : '\u26D4 \u062E\u0627\u0645\u0648\u0634';
  el.classList.toggle('on', !!on); el.classList.toggle('off', !on); }
function countUp(el, to){ var t0 = null, dur = 800;
  function step(ts){ if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / dur); k = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(to * k)); if (k < 1) requestAnimationFrame(step); }
  requestAnimationFrame(step); }
var FREQS = [1, 2, 3, 6, 12, 24], S = null, uOffset = 0;
var P2_FACTORS = [1.5, 2, 3];
/* D10.3/B4 \u2014 one broken renderer must never freeze the sections after it:
   each drawX runs isolated; a throw is logged and the rest continues. */
function safe(fn){ try { fn(); } catch (e) { if (window.console && console.error) console.error('panel section error', e); } }
function draw(){
  safe(function(){
    drawTgl($('tglCard'), S.cfg.card_enabled !== false);
    drawTgl($('tglDigest'), S.cfg.digest_enabled !== false);
    drawTgl($('tglWatch'), S.cfg.watchtower_enabled !== false);
    drawTgl($('tglJoin'), S.cfg.force_join !== false);
    /* D11/U4-2 \u2014 keyed API + webhook */
    $('apiKeyView').textContent = S.cfg.api_key || '\u062A\u0648\u0644\u06CC\u062F \u0646\u0634\u062F\u0647';
    $('hookUrl').value = S.cfg.webhook_url || '';
    $('refBase').value = S.cfg.ref_base || 10; $('refCap').value = S.cfg.ref_cap || 20;
    $('chName').textContent = S.channel ? ('@' + S.channel.user + ' \xB7 id ' + S.channel.id) : '\u2014 \u0647\u0646\u0648\u0632 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u2014';
    $('chUserIn').value = '@' + (S.cfg.channel_user || 'Ariston_CH');
    $('chId').textContent = S.channel ? ('id ' + S.channel.id) : '\u2014';
    var ch = '';
    for (var i = 0; i < FREQS.length; i++){ var h = FREQS[i];
      ch += '<button class="chip' + (h === S.every_hours ? ' on' : '') + '" data-h="' + h + '">' + h + 'h</button>'; }
    $('freqChips').innerHTML = ch;
    Array.prototype.forEach.call($('freqChips').querySelectorAll('.chip'), function(b){
      b.onclick = function(){ set('every_hours', parseInt(b.getAttribute('data-h'), 10)); }; });
    $('dailyTime').value = S.daily_time || '';
  });
  safe(drawStats); safe(drawBank); safe(drawAdmins); safe(drawBc);
  safe(drawPipe); safe(drawPipe2); safe(drawPipe3); safe(drawNotify);
  safe(drawTpl); safe(drawCronAge);
}
/* D10.1/B2 \u2014 the status block owns its own draw so an open panel can refresh
   it silently every 2 minutes (the old panel stayed frozen on \xAB70 minutes
   ago\xBB while the bot had already announced the new run). No inputs touched. */
function drawStats(){
  if (S.stats){ var st = S.stats;
    $('stat').innerHTML = '<div><b data-n="' + st.gold + '">0</b><span>\u0637\u0644\u0627\u06CC\u06CC</span></div>' +
      '<div><b data-n="' + st.alive + '">0</b><span>\u0633\u0627\u0644\u0645</span></div>' +
      '<div><b data-n="' + st.p50 + '">0</b><span>p50 ms</span></div>' +
      '<div><b data-n="' + st.sources_ok + '" data-suf="/' + fmt(st.sources_total) + '">0</b><span>\u0645\u0646\u0627\u0628\u0639</span></div>';
    Array.prototype.forEach.call($('stat').querySelectorAll('b'), function(b){
      countUp(b, parseInt(b.getAttribute('data-n'), 10) || 0);
      var suf = b.getAttribute('data-suf'); if (suf) setTimeout(function(){ b.textContent += suf; }, 820);
    });
    /* D10.2/B2 \u2014 \xAB\u0622\u062E\u0631\u06CC\u0646 \u062A\u0633\u062A\xBB = when the snapshot was finalized (published_at),
       not when the run started; right after the bot's \xAB\u062A\u0645\u0648\u0645 \u0634\u062F\xBB the panel now
       reads minutes, not \xABrun duration + queue drift\xBB */
    try { $('statTime').textContent = '\u0622\u062E\u0631\u06CC\u0646 \u062A\u0633\u062A: ' + new Date(runStamp(st)).toLocaleString('fa-IR'); }
    catch (e){ $('statTime').textContent = (st && (st.published_at || st.generated_at)) || ''; }
    /* D8/P5 + D10.1/B2 \u2014 run-lag thresholds sized for the half-hour Actions cadence
       (30 min cron + ~15 min run + jitter \u2192 50 min before \xABcheck Actions\xBB);
       D10.2/B2: the lag counts from PUBLISH, so a normal cycle stays < 40 min */
    var lagMin = 0;
    try { lagMin = Math.max(0, (Date.now() - new Date(runStamp(st)).getTime()) / 60000); } catch (e2){}
    var rs = $('runStatus');
    if (lagMin < 12){ rs.textContent = '\u{1F7E2} \u062F\u0648\u0631 \u0627\u062E\u06CC\u0631\u0627\u064B \u062A\u0645\u0627\u0645 \u0634\u062F \u2014 \u0647\u0645\u0647\u200C\u0686\u06CC\u0632 \u0633\u0631 \u062C\u0627\u0634'; rs.style.color = 'var(--ok)'; }
    else if (lagMin < 50){ rs.textContent = '\u{1F535} \u062F\u0648\u0631 \u0628\u0639\u062F\u06CC \u0627\u062D\u062A\u0645\u0627\u0644\u0627\u064B \u062F\u0631 \u062D\u0627\u0644 \u0627\u062C\u0631\u0627\u0633\u062A'; rs.style.color = 'var(--gold)'; }
    else { rs.textContent = '\u{1F534} \u0627\u0632 \u0622\u062E\u0631\u06CC\u0646 \u062F\u0648\u0631 ' + Math.round(lagMin) + ' \u062F\u0642\u06CC\u0642\u0647 \u06AF\u0630\u0634\u062A\u0647 \u2014 Actions \u0631\u0627 \u0686\u06A9 \u06A9\u0646'; rs.style.color = 'var(--bad)'; }
  } else { $('stat').innerHTML = '<div style="grid-column:1/-1;color:var(--dim);text-align:center;padding:6px 0">\u0622\u0645\u0627\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A</div>'; $('statTime').textContent = ''; $('runStatus').textContent = '\u2014'; }
}
setInterval(function(){
  if (!S) return;
  post('state', {}).then(function(r){
    if (r && r.stats){ S.stats = r.stats; drawStats(); }
  }).catch(function(){});
}, 120000);
/* D8/P2 \u2014 pipeline knobs (cfg:pipeline) */
function drawPipe(){
  var p = S.pcfg || {};
  $('pTtl').value = p.bank_ttl_hours != null ? p.bank_ttl_hours : 28;
  $('pSuspect').value = p.suspect_after != null ? p.suspect_after : 2;
  $('pQuar').value = p.quarantine_after != null ? p.quarantine_after : 3;
  $('pQdays').value = p.quarantine_days != null ? p.quarantine_days : 7;
  $('pMinStreak').value = p.min_streak_priority != null ? p.min_streak_priority : 1;
  $('pRmin').value = p.rescue_min_streak != null ? p.rescue_min_streak : 5;
  $('pRmax').value = p.rescue_max != null ? p.rescue_max : 1500;
  drawTgl($('tglPass2'), p.pass2_enabled !== false);
  drawTgl($('tglRescue'), p.rescue_enabled !== false);
  drawTgl($('tglSkip'), p.skip_test === true);
  var chips = '';
  for (var i = 0; i < P2_FACTORS.length; i++){
    var f = P2_FACTORS[i];
    chips += '<button class="chip' + (Number(p.pass2_factor) === f ? ' on' : '') + '" data-f="' + f + '">' + f + '\xD7</button>';
  }
  $('p2Chips').innerHTML = chips;
  Array.prototype.forEach.call($('p2Chips').querySelectorAll('.chip'), function(b){
    b.onclick = function(){ set('pass2_factor', parseFloat(b.getAttribute('data-f'))); }; });
  $('fullScanBtn').textContent = (p.force_full_scan === true) ? '\u23F3 \u062F\u0631 \u0635\u0641 \u0627\u062C\u0631\u0627\u2026' : '\u{1F680} \u0627\u062C\u0631\u0627';
}
/* D8/P6 \u2014 notifications & quiet hours (cfg:admin) */
function drawNotify(){
  $('wtCap').value = S.cfg.watchtower_cap != null ? S.cfg.watchtower_cap : 20;
  $('qStart').value = S.cfg.quiet_start != null ? S.cfg.quiet_start : 2;
  $('qEnd').value = S.cfg.quiet_end != null ? S.cfg.quiet_end : 8;
  $('lateMin').value = S.late_min != null ? S.late_min : 45;
  drawTgl($('tglQuiet'), S.cfg.quiet_enabled === true);
}
/* D9/G2 \u2014 phase 2: remark template \xB7 sub caps \xB7 export selection \xB7 smart TTL (cfg:pipeline) */
function drawPipe2(){
  var p = S.pcfg || {};
  $('pRemark').value = p.remark_tpl || 'Ariston{-GOLD}-{ping}ms';
  $('pSubMax').value = p.sub_max_lines != null ? p.sub_max_lines : 300;
  $('pSubMin').value = p.sub_min_op_lines != null ? p.sub_min_op_lines : 10;
  drawTgl($('tglExpMih'), p.exports_mihomo !== false);
  drawTgl($('tglExpSb'), p.exports_singbox !== false);
  drawTgl($('tglExpB64'), p.exports_base64 !== false);
  drawTgl($('tglSmartTtl'), p.smart_ttl !== false);
}
/* D9/G2-4 \u2014 editable message templates (cfg:templates) */
function drawTpl(){
  var t = S.tpl || {};
  $('tplWatch').value = t.watchtower || '';
  $('tplCard').value = t.card || '';
  $('tplDigest').value = t.digest || '';
  $('tplWeekly').value = t.weekly || '';
}
/* D10/G5 \u2014 phase 3: filters & strictness (cfg:pipeline) */
var STRICT_LEVELS = [0, 1, 2], STRICT_LABELS = ['\u06F0 \u0639\u0627\u062F\u06CC', '\u06F1 \u0633\u062E\u062A\u200C\u06AF\u06CC\u0631', '\u06F2 \u062E\u06CC\u0644\u06CC \u0633\u062E\u062A'];
function drawPipe3(){
  var p = S.pcfg || {};
  $('pGold').value = p.gold_min != null ? p.gold_min : 80;
  $('pSilver').value = p.silver_min != null ? p.silver_min : 55;
  $('pProto').value = p.proto_allow || '';
  $('pDeny').value = p.deny_kw || '';
  $('pAllow').value = p.allow_kw || '';
  $('pGeoA').value = p.geo_allow || '';
  $('pGeoD').value = p.geo_deny || '';
  var st = parseInt(p.strictness, 10) || 0;
  var chips = '';
  for (var i = 0; i < STRICT_LEVELS.length; i++){
    var lv = STRICT_LEVELS[i];
    chips += '<button class="chip' + (st === lv ? ' on' : '') + '" data-s="' + lv + '">' + STRICT_LABELS[i] + '</button>';
  }
  $('strictChips').innerHTML = chips;
  Array.prototype.forEach.call($('strictChips').querySelectorAll('.chip'), function(b){
    b.onclick = function(){ set('strictness', parseInt(b.getAttribute('data-s'), 10)); }; });
}
/* D10/G7 \u2014 last cron tick age next to the health heading */
function drawCronAge(){
  var el = $('cronAge');
  if (!S.cron_last_tick){ el.textContent = '\xB7 \u06A9\u0631\u0648\u0646 \u0647\u0646\u0648\u0632 \u062A\u06CC\u06A9 \u062B\u0628\u062A \u0646\u06A9\u0631\u062F\u0647'; return; }
  var age = Math.round((Date.now() - new Date(S.cron_last_tick).getTime()) / 60000);
  el.textContent = '\xB7 \u0622\u062E\u0631\u06CC\u0646 \u062A\u06CC\u06A9 \u06A9\u0631\u0648\u0646 ' + (isFinite(age) ? age : '\u061F') + ' \u062F\u0642\u06CC\u0642\u0647 \u067E\u06CC\u0634';
  el.style.color = (isFinite(age) && age > 45) ? 'var(--bad)' : '';
}
function drawBank(){
  var b = S.bank, g = $('bankGrid'), src = $('bankSrc'), p2 = $('bankPass2'), fl = $('bankFlag');
  if (!b || b.size == null){ g.innerHTML = '<div style="grid-column:1/-1;color:var(--dim);text-align:center;padding:8px 0">\u0628\u0627\u0646\u06A9 \u0647\u0646\u0648\u0632 \u0634\u06A9\u0644 \u0646\u06AF\u0631\u0641\u062A\u0647 \u2014 \u0628\u0639\u062F \u0627\u0632 \u062F\u0648\u0631 \u0628\u0639\u062F\u06CC \u067E\u0627\u06CC\u067E\u200C\u0644\u0627\u06CC\u0646 \u067E\u0631 \u0645\u06CC\u200C\u0634\u0647</div>';
    src.innerHTML = ''; p2.textContent = ''; fl.textContent = ''; return; }
  fl.textContent = b.full_scan ? '\xB7 \u0627\u0633\u06A9\u0646 \u06A9\u0627\u0645\u0644 \u0634\u0646\u0628\u0647' : '';
  var tiles = [
    [fmt(b.size), '\u062E\u0648\u0634\u200C\u0633\u0627\u0628\u0642\u0647'],
    [b.hit_rate != null ? b.hit_rate + '%' : '\u2014', '\u0646\u0631\u062E \u0628\u0627\u0632\u06AF\u0634\u062A'],
    [(b.avg_streak != null ? b.avg_streak : '\u2014') + 'x', '\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0633\u0627\u0628\u0642\u0647'],
    [(b.best_streak != null ? b.best_streak : '\u2014') + 'x', '\u0628\u0647\u062A\u0631\u06CC\u0646 \u0633\u0627\u0628\u0642\u0647'],
    [b.avg_ms != null ? fmt(b.avg_ms) + 'ms' : '\u2014', '\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u067E\u06CC\u0646\u06AF \u0628\u0627\u0646\u06A9'],
    [(b.alive_delta != null ? (b.alive_delta > 0 ? '+' : '') + fmt(b.alive_delta) : '\u2014'), '\u062F\u0644\u062A\u0627\u06CC \u0633\u0627\u0644\u0645\u200C\u0647\u0627'],
  ];
  g.innerHTML = tiles.map(function(t){
    return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join('');
  var bs = b.sources || {};
  src.innerHTML =
    '<span class="sdot h"><i></i>' + fmt(bs.healthy || 0) + ' \u0633\u0627\u0644\u0645</span>' +
    '<span class="sdot s"><i></i>' + fmt(bs.suspect || 0) + ' \u0645\u0634\u06A9\u0648\u06A9</span>' +
    '<span class="sdot q"><i></i>' + fmt(bs.quarantined || 0) + ' \u0642\u0631\u0646\u0637\u06CC\u0646\u0647</span>' +
    (bs.skipped_this_run ? '<span class="sdot"><i></i>' + fmt(bs.skipped_this_run) + ' \u06A9\u0646\u0627\u0631\u06AF\u0630\u0627\u0634\u062A\u0647</span>' : '');
  var pp = b.pass2 || {};
  p2.textContent = '\u062F\u0648\u0631 \u062F\u0648\u0645: ' + fmt(pp.attempted || 0) + ' \u062A\u0644\u0627\u0634 \xB7 ' + fmt(pp.rescued || 0) + ' \u0646\u062C\u0627\u062A' +
    (pp.timeout_s ? ' \xB7 \u062A\u0627\u06CC\u0645\u200C\u0627\u0648\u062A ' + pp.timeout_s + 's' : '');
  /* D8/E \u2014 resurrection telemetry */
  var rc = b.rescue;
  var rEl = $('bankRescue');
  if (rc){
    rEl.style.display = 'block';
    rEl.textContent = '\u{1F6DF} \u0627\u062D\u06CC\u0627\u06CC \u0628\u0627\u0646\u06A9: ' + fmt(rc.picked || 0) + ' \u0627\u0632 ' + fmt(rc.candidates || 0) + ' \u06A9\u0627\u0646\u062F\u06CC\u062F \u062A\u0633\u062A \u0634\u062F' +
      (rc.alive != null ? ' \xB7 ' + fmt(rc.alive) + ' \u0632\u0646\u062F\u0647 \u0628\u0631\u06AF\u0634\u062A' : '');
  } else rEl.style.display = 'none';
}
function drawAdmins(){
  var list = S.admins || [];
  $('admTotal').textContent = '\xB7 ' + list.length + ' \u0646\u0641\u0631';
  var h = '';
  for (var i = 0; i < list.length; i++){ var a = list[i];
    h += '<div class="u"><span class="mono">' + a.id + (a.owner ? ' \u{1F451} <span style="color:var(--dim);font-family:inherit">\u0645\u0627\u0644\u06A9</span>' : '') + '</span>' +
      (a.owner ? '<span></span>' : '<button class="mini" data-id="' + a.id + '">\u062D\u0630\u0641</button>') + '</div>'; }
  $('admins').innerHTML = h || '<div class="hint">\u0645\u062F\u06CC\u0631\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647</div>';
  Array.prototype.forEach.call($('admins').querySelectorAll('button.mini'), function(b){
    b.onclick = function(){ adminOp('remove', b.getAttribute('data-id')); }; });
}
function drawBc(){
  var bc = S.bc || {};
  var total = bc.total || 0, cur = bc.cursor || 0;
  $('bcTotal').textContent = total ? '\xB7 ' + fmt(total) + ' \u06A9\u0627\u0631\u0628\u0631' : '';
  if (total){
    $('bcBarWrap').style.display = 'block';
    $('bcBar').style.width = Math.round(100 * cur / total) + '%';
    $('bcStat').textContent = (bc.active ? '\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644\u2026 ' : '') + fmt(cur) + ' \u0627\u0632 ' + fmt(total) +
      (bc.fails ? ' \xB7 ' + fmt(bc.fails) + ' \u062E\u0637\u0627' : '');
  } else {
    $('bcBarWrap').style.display = 'none';
    $('bcStat').textContent = '';
  }
}
function set(key, value){
  post('set', { key: key, value: value }).then(function(r){
    if (r && r.ok){ toast('\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2713');
      if (key === 'every_hours') S.every_hours = r.value;
      else if (key in S.cfg) S.cfg[key] = r.value;
      else if (S.pcfg) S.pcfg[key] = r.value;
      draw(); } else toast('\u062E\u0637\u0627 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
/* D12.5 \u2014 batch save: every field of a phase goes in ONE request \u2192 ONE atomic
   KV write. The old staggered per-key calls raced each other on the same blob
   (a stale read-modify-write shipped an older blob back over a newer one \u2192
   saved values silently reverted on reload) and tripped the KV ~1 write/sec
   per-key limit mid-burst (silent failures, keys missing from the audit log).
   The server returns the resulting cfg/pcfg \u2014 the panel then shows the exact
   stored truth (clamps included), not what the browser hoped it was. */
function setMulti(keys){
  post('set_multi', { keys: keys }).then(function(r){
    if (r && r.ok){
      if (r.pcfg) S.pcfg = r.pcfg;
      if (r.cfg) S.cfg = r.cfg;
      toast('\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2713'); draw();
    } else if (r && r.error === 'bad_value') toast('\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 (' + (r.key || '?') + ') \u2014 \u0686\u06A9 \u06A9\u0646 \u0648 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646');
    else toast('\u062E\u0637\u0627 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
/* D8/P7 \u2014 two-step confirm: first tap arms the button for 3s, second tap fires */
function confirm2(btn, fn){
  if (btn._armed){ btn._armed = false; clearTimeout(btn._t); btn.textContent = btn._label; fn(); return; }
  btn._armed = true; btn._label = btn.textContent; btn.textContent = '\u26A0\uFE0F \u0645\u0637\u0645\u0626\u0646\u06CC\u061F \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646';
  btn._t = setTimeout(function(){ btn._armed = false; btn.textContent = btn._label; }, 3000);
}
function loadUsers(){
  post('users', { offset: uOffset, limit: 30 }).then(function(d){
    if (!d || d.error) return;
    $('uTotal').textContent = '\xB7 ' + fmt(d.total) + ' \u0646\u0641\u0631';
    if (!d.items.length){ $('users').innerHTML = '<div class="hint">\u0647\u0646\u0648\u0632 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647</div>'; return; }
    var h = '';
    for (var i = 0; i < d.items.length; i++){ var u = d.items[i];
      h += '<div class="u" data-id="' + u.chat_id + '" style="cursor:pointer" onclick="openProfile(\\'' + u.chat_id + '\\')"><span>' +
        (u.blocked ? '\u{1F6AB} ' : '') + (u.quota_ovr != null ? '\u{1F3AF} ' : '') + (u.name ? '\u270D\uFE0F ' + u.name : (u.tg || '\u{1F464}')) +
        ' <span style="color:var(--dim);font-family:var(--mono);font-size:10.5px">' + u.lang + '</span></span>' +
        '<span style="color:var(--dim);font-family:var(--mono);font-size:10.5px;direction:ltr">' + u.chat_id + ' \xB7 ' + u.isp + ' \xB7 \u{1F465}' + u.refs +
        (u.quota_ovr != null ? ' \xB7 \u26A1' + u.quota_ovr : '') + '</span></div>'; }
    $('users').innerHTML = h;
  }).catch(function(){});
}
/* \u2500\u2500\u2500 D9/G4 \u2014 user search \xB7 profile \xB7 block \xB7 quota \xB7 group reset \xB7 audit \u2500\u2500\u2500 */
var upId = null;
function openProfile(id){
  post('user', { id: id }).then(function(p){
    if (!p || p.error){ toast(p && p.error === 'no_user' ? '\u06A9\u0627\u0631\u0628\u0631 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F' : '\u062E\u0637\u0627'); return; }
    upId = String(p.chat_id);
    $('upTitle').textContent = '\u{1F464} ' + upId;
    $('upBody').innerHTML =
      '\u0646\u0627\u0645: ' + (p.name ? esc(p.name) : '\u2014') + ' \xB7 \u06CC\u0648\u0632\u0631\u0646\u06CC\u0645: ' + (p.tg ? '@' + esc(p.tg) : '\u2014') + ' \xB7 \u0632\u0628\u0627\u0646: ' + p.lang +
      '<br>\u0627\u067E\u0631\u0627\u062A\u0648\u0631: ' + esc(p.isp) + ' \xB7 \u0627\u067E: ' + esc(p.client) + ' \xB7 \u0627\u0632: ' + esc(p.created || '\u2014') +
      '<br>\u0633\u0647\u0645\u06CC\u0647: <b>' + p.quota + '</b>' + (p.quota_ovr != null ? ' (\u062F\u0633\u062A\u06CC ' + p.quota_ovr + ')' : ' (\u0641\u0631\u0645\u0648\u0644 \u062F\u0639\u0648\u062A)') +
      ' \xB7 \u062F\u0639\u0648\u062A\u200C\u0647\u0627: ' + p.ref_count + ' \xB7 \u0686\u0631\u062E\u0634: ' + (p.rotation === 'run' ? '\u0647\u0631 \u0631\u0627\u0646' : '\u0631\u0648\u0632\u0627\u0646\u0647') + ' \xB7 \u062D\u0627\u0644\u062A \u0633\u0627\u0628: ' + p.sub_mode +
      '<br>\u2705 ' + p.marks_ok + ' \xB7 \u274C ' + p.marks_fail + ' \xB7 \u2B50 ' + p.favs + ' \xB7 \u{1F558} ' + p.hist +
      (p.token ? '<br><span class="mono" style="font-size:10px">sub: ' + p.token.slice(0, 8) + '\u2026</span>' : '') +
      (p.blocked ? '<br><span style="color:var(--bad)">\u{1F6AB} \u0645\u0633\u062F\u0648\u062F' + (p.blocked.ts ? ' \xB7 ' + esc(p.blocked.ts).slice(0, 10) : '') + '</span>' : '');
    $('upQuota').value = p.quota_ovr != null ? p.quota_ovr : '';
    $('upBlock').style.display = p.blocked ? 'none' : '';
    $('upUnblock').style.display = p.blocked ? '' : 'none';
    $('uprof').style.display = 'block';
    try { $('uprof').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2){}
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
$('upClose').onclick = function(){ $('uprof').style.display = 'none'; upId = null; };
$('upBlock').onclick = function(){
  if (!upId) return;
  confirm2($('upBlock'), function(){
    post('user_block', { id: upId, on: true }).then(function(r){
      if (r && r.ok){ toast('\u0645\u0633\u062F\u0648\u062F \u0634\u062F \u{1F6AB}'); openProfile(upId); loadUsers(); } else toast((r && r.error === 'is_admin') ? '\u0645\u062F\u06CC\u0631 \u0645\u0633\u062F\u0648\u062F \u0646\u0645\u06CC\u200C\u0634\u0647' : '\u062E\u0637\u0627');
    }).catch(function(){ toast('\u062E\u0637\u0627'); });
  });
};
$('upUnblock').onclick = function(){
  if (!upId) return;
  post('user_block', { id: upId, on: false }).then(function(r){
    if (r && r.ok){ toast('\u0631\u0641\u0639 \u0645\u0633\u062F\u0648\u062F\u06CC \u2713'); openProfile(upId); loadUsers(); } else toast('\u062E\u0637\u0627');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('upQuotaSet').onclick = function(){
  if (!upId) return;
  var v = parseInt($('upQuota').value, 10);
  if (!isFinite(v)){ toast('\u06CC\u0647 \u0639\u062F\u062F \u0628\u06CC\u0646 \u06F0 \u062A\u0627 \u06F5\u06F0 \u0628\u062F\u0647'); return; }
  post('user_quota', { id: upId, value: v }).then(function(r){
    if (r && r.ok){ toast('\u062B\u0628\u062A \u0634\u062F \u2713'); openProfile(upId); loadUsers(); } else toast('\u062E\u0637\u0627');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('upQuotaClear').onclick = function(){
  if (!upId) return;
  post('user_quota', { id: upId, value: null }).then(function(r){
    if (r && r.ok){ toast('\u0628\u0631\u06AF\u0634\u062A \u0628\u0647 \u0641\u0631\u0645\u0648\u0644 \u062F\u0639\u0648\u062A \u2713'); openProfile(upId); loadUsers(); } else toast('\u062E\u0637\u0627');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
/* G4-1 \u2014 search: numeric = id match, text = cursor scan (auto-continues) */
var uSearchTimer = null;
function uSearchRun(q, scanFrom, found, scanned){
  post('users', { q: q, scan_from: scanFrom, limit: 30 }).then(function(d){
    if (!d || d.error){ toast('\u062E\u0637\u0627'); return; }
    found = (found || []).concat(d.items || []);
    scanned = scanned || 0;
    if (d.scanned_to != null) scanned = Math.max(scanned, d.total - (d.scanned_to || 0));
    $('uTotal').textContent = '\xB7 ' + fmt(found.length) + ' \u0646\u062A\u06CC\u062C\u0647';
    $('uSearchStat').style.display = 'block';
    $('uSearchStat').textContent = '\u062C\u0633\u062A\u062C\u0648\u2026 ' + fmt(scanned) + ' \u0628\u0631\u0631\u0633\u06CC\u200C\u0634\u062F\u0647';
    renderUserHits(found);
    if (d.next && found.length < 50){
      uSearchTimer = setTimeout(function(){ uSearchRun(q, d.scanned_to, found, scanned); }, 250);
    } else {
      $('uSearchStat').textContent = '\u062A\u0645\u0627\u0645 \u2014 ' + fmt(found.length) + ' \u0646\u062A\u06CC\u062C\u0647 \u0627\u0632 ' + fmt(scanned) + ' \u0628\u0631\u0631\u0633\u06CC';
      if (!found.length) $('users').innerHTML = '<div class="hint">\u0686\u06CC\u0632\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F</div>';
    }
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
function renderUserHits(items){
  if (!items.length) return;
  var h = '';
  for (var i = 0; i < items.length; i++){ var u = items[i];
    h += '<div class="u" style="cursor:pointer" onclick="openProfile(\\'' + u.chat_id + '\\')"><span>' +
      (u.blocked ? '\u{1F6AB} ' : '') + (u.name ? '\u270D\uFE0F ' + u.name : (u.tg || '\u{1F464}')) +
      '</span><span style="color:var(--dim);font-family:var(--mono);font-size:10.5px;direction:ltr">' + u.chat_id + ' \xB7 ' + u.isp + '</span></div>'; }
  $('users').innerHTML = h;
}
$('uFind').onclick = function(){
  clearTimeout(uSearchTimer);
  var q = ($('uSearch').value || '').trim().toLowerCase();
  if (!q){ $('uSearchStat').style.display = 'none'; uOffset = 0; loadUsers(); return; }
  toast('\u062F\u0627\u0631\u0645 \u0645\u06CC\u200C\u06AF\u0631\u062F\u0645\u2026');
  uSearchRun(q, null, [], 0);
};
/* G4-4 \u2014 group quota reset (chunked like the broadcast) */
var qrTimer = null;
function qrStep(op){
  return post('quota_reset', { op: op || 'step' }).then(function(r){
    if (!r || !r.ok){ toast('\u062E\u0637\u0627'); return; }
    if (r.total){
      $('qrBarWrap').style.display = 'block';
      $('qrBar').style.width = Math.round(100 * (r.cursor || 0) / r.total) + '%';
      $('qrStat').textContent = (r.active ? '\u062F\u0631 \u062D\u0627\u0644 \u0627\u062C\u0631\u0627\u2026 ' : '\u062A\u0645\u0627\u0645 \u2014 ') + fmt(r.cursor) + ' \u0627\u0632 ' + fmt(r.total) +
        (r.cleared ? ' \xB7 ' + fmt(r.cleared) + ' \u0633\u0647\u0645\u06CC\u0647\u0654 \u062F\u0633\u062A\u06CC \u067E\u0627\u06A9 \u0634\u062F' : '');
    }
    if (r.active){ qrTimer = setTimeout(function(){ qrStep('step'); }, 350); }
    else if (op !== 'status' && op !== 'cancel'){ toast('\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u06AF\u0631\u0648\u0647\u06CC \u062A\u0645\u0627\u0645 \u0634\u062F \u2713'); loadUsers(); }
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
$('qrBtn').onclick = function(){
  clearTimeout(qrTimer);
  confirm2($('qrBtn'), function(){ toast('\u0634\u0631\u0648\u0639\u2026'); qrStep('start'); });
};
/* G4-5 \u2014 audit log */
$('loadAudit').onclick = function(){ toast('\u062F\u0627\u0631\u0645 \u0645\u06CC\u0627\u0631\u0645\u2026');
  post('audit', { limit: 30 }).then(function(d){
    if (!d || !d.ok){ toast('\u062E\u0637\u0627'); return; }
    $('auTotal').textContent = '\xB7 ' + fmt(d.total) + ' \u0631\u0648\u06CC\u062F\u0627\u062F';
    var h = '';
    for (var i = 0; i < d.items.length; i++){ var a = d.items[i];
      h += '<div class="u"><span style="font-family:var(--mono);direction:ltr;font-size:10.5px">' + esc((a.ts || '').slice(5, 16).replace('T', ' ')) + ' \xB7 ' + esc(a.act) + '</span>' +
        '<span style="color:var(--dim);font-family:var(--mono);font-size:10.5px;direction:ltr">' + (a.id || '\u2014') + (a.d ? ' \xB7 ' + esc(String(a.d).slice(0, 24)) : '') + '</span></div>'; }
    $('audit').innerHTML = h || '<div class="hint">\u0647\u0646\u0648\u0632 \u0631\u0648\u06CC\u062F\u0627\u062F\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647</div>';
    toast('\u0622\u0645\u0627\u062F\u0647 \u2713');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
/* G2-4 \u2014 template save / reset */
$('saveTpl').onclick = function(){
  toast('\u062F\u0627\u0631\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  post('templates', { watchtower: $('tplWatch').value, card: $('tplCard').value, digest: $('tplDigest').value, weekly: $('tplWeekly').value }).then(function(r){
    if (r && r.ok){ S.tpl = r.tpl; drawTpl(); toast('\u0642\u0627\u0644\u0628\u200C\u0647\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2713 \u2014 \u062D\u0627\u0644\u0627 \xAB\u0627\u0631\u0633\u0627\u0644 \u062A\u0633\u062A\u06CC\xBB \u0628\u0632\u0646'); } else toast('\u062E\u0637\u0627');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('resetTpl').onclick = function(){
  $('tplWatch').value = ''; $('tplCard').value = ''; $('tplDigest').value = ''; $('tplWeekly').value = '';
  post('templates', { watchtower: '', card: '', digest: '', weekly: '' }).then(function(r){
    if (r && r.ok){ S.tpl = r.tpl; toast('\u0628\u0631\u06AF\u0634\u062A \u0628\u0647 \u0645\u062A\u0646 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u2713'); } else toast('\u062E\u0637\u0627');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
/* D7 \u2014 crowd votes: ranked view + raw JSON export */
function drawVotes(items){
  var el = $('votes');
  if (!items || !items.length){ el.innerHTML = '<div class="hint">\u0647\u0646\u0648\u0632 \u0631\u0623\u06CC\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647</div>'; return; }
  var h = '';
  for (var i = 0; i < items.length; i++){ var v = items[i];
    h += '<div class="u"><span style="font-family:var(--mono);direction:ltr;font-size:11px">' + v.hash + '</span>' +
      '<span style="font-family:var(--mono);direction:ltr">\u{1F44D} ' + v.up + ' \xB7 \u{1F44E} ' + v.down + '</span></div>'; }
  el.innerHTML = h;
}
$('loadVotes').onclick = function(){ toast('\u062F\u0627\u0631\u0645 \u0645\u06CC\u0627\u0631\u0645\u2026');
  post('feedback', {}).then(function(d){ if (d && d.ok){
    $('fbTotal').textContent = '\xB7 ' + fmt(d.total) + ' \u06A9\u0627\u0646\u0641\u06CC\u06AF';
    drawVotes(d.items); toast('\u0622\u0645\u0627\u062F\u0647 \u2713'); } else toast('\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
$('dlVotes').onclick = function(){
  post('feedback', { raw: true }).then(function(d){ if (d && d.ok){
    try {
      var blob = new Blob([JSON.stringify(d.items || [], null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'ariston-feedback.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      toast('\u062F\u0627\u0646\u0644\u0648\u062F \u0634\u062F \u2713');
    } catch (e){ toast('\u062E\u0637\u0627'); }
  } else toast('\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
/* D7 \u2014 admins management (two-step confirm on remove) */
function adminOp(op, id){
  if (op === 'add'){
    id = String($('admIn').value || '').trim();
    if (!/^d{3,20}$/.test(id)){ toast('\u06CC\u0647 chat id \u0639\u062F\u062F\u06CC \u0628\u0641\u0631\u0633\u062A'); return; }
  }
  var run = function(){
    post('admins', { op: op, id: id }).then(function(r){
      if (r && r.ok){ toast(op === 'add' ? '\u0627\u0636\u0627\u0641\u0647 \u0634\u062F \u2713' : '\u062D\u0630\u0641 \u0634\u062F \u2713');
        if (op === 'add') $('admIn').value = '';
        S.admins = r.admins || S.admins; drawAdmins(); }
      else toast((r && r.error === 'owner') ? '\u0645\u0627\u0644\u06A9 \u062D\u0630\u0641 \u0646\u0645\u06CC\u200C\u0634\u0647' : '\u062E\u0637\u0627');
    }).catch(function(){ toast('\u062E\u0637\u0627'); });
  };
  if (op === 'remove'){
    var btns = $('admins').querySelectorAll('button.mini');
    var btn = null;
    for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute('data-id') === String(id)) btn = btns[i];
    if (btn) confirm2(btn, run); else run();
  } else run();
}
$('admAdd').onclick = function(){ adminOp('add'); };
/* D7 \u2014 broadcast: chunked sender with live progress */
var bcTimer = null;
function bcStep(op){
  return post('broadcast', { op: op || 'step', text: op === 'start' ? $('bcText').value : undefined })
    .then(function(r){
      if (!r || !r.ok){ toast((r && r.error === 'big') ? '\u0645\u062A\u0646 \u0637\u0648\u0644\u0627\u0646\u06CC\u0647 (\u062D\u062F\u0627\u06A9\u062B\u0631 \u06F2\u06F0\u06F0\u06F0 \u062D\u0631\u0641)' : '\u062E\u0637\u0627'); return; }
      S.bc = r; drawBc();
      if (r.remaining > 0){ bcTimer = setTimeout(function(){ bcStep('step'); }, 400); }
      else if (op !== 'status' && op !== 'cancel'){ toast('\u067E\u06CC\u0627\u0645 \u0647\u0645\u06AF\u0627\u0646\u06CC \u062A\u0645\u0627\u0645 \u0634\u062F \u2713'); $('bcText').value = ''; }
    }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
$('bcSend').onclick = function(){
  if (!($('bcText').value || '').trim()){ toast('\u0645\u062A\u0646 \u067E\u06CC\u0627\u0645 \u0631\u0648 \u0628\u0646\u0648\u06CC\u0633'); return; }
  if (!confirm('\u067E\u06CC\u0627\u0645 \u0628\u0631\u0627\u06CC \u0647\u0645\u0647\u0654 \u06A9\u0627\u0631\u0628\u0631\u0647\u0627 \u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0628\u0634\u0647\u061F')) return;
  clearTimeout(bcTimer);
  toast('\u0634\u0631\u0648\u0639 \u0627\u0631\u0633\u0627\u0644\u2026');
  bcStep('start');
};
$('bcStop').onclick = function(){
  clearTimeout(bcTimer);
  post('broadcast', { op: 'cancel' }).then(function(r){
    if (r && r.ok){ S.bc = r; drawBc(); toast('\u0645\u062A\u0648\u0642\u0641 \u0634\u062F'); } else toast('\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
/* D7 \u2014 maintenance */
$('purgeBtn').onclick = function(){
  confirm2($('purgeBtn'), function(){
    toast('\u062F\u0627\u0631\u0645 \u067E\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
    post('purge', {}).then(function(r){
      toast(r && r.ok ? fmt(r.purged) + ' \u06A9\u0644\u06CC\u062F \u06A9\u0634 \u067E\u0627\u06A9 \u0634\u062F \u2713' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); });
  });
};
$('cmdsBtn').onclick = function(){
  toast('\u062F\u0627\u0631\u0645 \u0647\u0645\u06AF\u0627\u0645 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  post('sync_cmds', {}).then(function(r){
    toast(r && r.ok ? '\u0645\u0646\u0648\u06CC \u0631\u0628\u0627\u062A \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u0647\u0627 \u0633\u062A \u0634\u062F \u2713' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('uPrev').onclick = function(){ uOffset = Math.max(0, uOffset - 30); loadUsers(); };
$('uNext').onclick = function(){ uOffset += 30; loadUsers(); };
$('tglCard').onclick = function(){ if (S) set('card_enabled', S.cfg.card_enabled === false); };
$('tglDigest').onclick = function(){ if (S) set('digest_enabled', S.cfg.digest_enabled === false); };
$('tglWatch').onclick = function(){ if (S) set('watchtower_enabled', S.cfg.watchtower_enabled === false); };
$('tglJoin').onclick = function(){ if (S) set('force_join', S.cfg.force_join === false); };
/* D11/U4-2 \u2014 keyed API + \xABnew run\xBB webhook */
$('genApiBtn').onclick = function(){ post('gen_api', {}).then(function(r){
  if (r && r.ok){ S.cfg.api_key = r.api_key; S.cfg.webhook_secret = r.webhook_secret; draw(); toast('\u06A9\u0644\u06CC\u062F \u0648 \u0631\u0645\u0632 \u0648\u0628\u200C\u0647\u0648\u06A9 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F \u2713'); }
  else toast('\u062E\u0637\u0627 \u062F\u0631 \u062A\u0648\u0644\u06CC\u062F \u06A9\u0644\u06CC\u062F'); }).catch(function(){ toast('\u062E\u0637\u0627 \u062F\u0631 \u062A\u0648\u0644\u06CC\u062F \u06A9\u0644\u06CC\u062F'); }); };
$('copyApiBtn').onclick = function(){ var k = S && S.cfg && S.cfg.api_key; if (!k) return toast('\u0627\u0648\u0644 \u06A9\u0644\u06CC\u062F \u0628\u0633\u0627\u0632');
  try { navigator.clipboard.writeText(k).then(function(){ toast('\u06A9\u0644\u06CC\u062F \u06A9\u067E\u06CC \u0634\u062F \u2713'); }, function(){ toast('\u06A9\u067E\u06CC \u0646\u0634\u062F'); }); } catch (e){ toast('\u06A9\u067E\u06CC \u0646\u0634\u062F'); } };
$('saveHook').onclick = function(){ if (!S) return; var u = $('hookUrl').value.trim();
  set('webhook_url', u); toast(u ? '\u0648\u0628\u200C\u0647\u0648\u06A9 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F \u2014 \u0627\u0632 \u0631\u0627\u0646 \u0628\u0639\u062F \u0641\u0639\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F' : '\u0648\u0628\u200C\u0647\u0648\u06A9 \u062E\u0627\u0645\u0648\u0634 \u0634\u062F'); };
$('testHook').onclick = function(){ post('test_webhook', {}).then(function(r){
  if (r && r.ok && r.status) toast('\u0648\u0628\u200C\u0647\u0648\u06A9 \u067E\u0627\u0633\u062E \u062F\u0627\u062F: HTTP ' + r.status + ' \u2713');
  else if (r && r.status) toast('\u067E\u0627\u0633\u062E HTTP ' + r.status + ' \u2014 \u0645\u0642\u0635\u062F \u0631\u0627 \u0686\u06A9 \u06A9\u0646');
  else if (r && r.error === 'no_webhook') toast('\u0627\u0648\u0644 URL \u0648\u0628\u200C\u0647\u0648\u06A9 \u0631\u0627 \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0646');
  else toast('\u0648\u0628\u200C\u0647\u0648\u06A9 \u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F \u2014 URL \u0631\u0627 \u0686\u06A9 \u06A9\u0646'); }).catch(function(){ toast('\u0648\u0628\u200C\u0647\u0648\u06A9 \u062C\u0648\u0627\u0628 \u0646\u062F\u0627\u062F'); }); };
$('saveRef').onclick = function(){ if (!S) return;
  setMulti({ ref_base: parseInt($('refBase').value, 10), ref_cap: parseInt($('refCap').value, 10) }); };
$('saveCh').onclick = function(){ if (S) set('channel_user', $('chUserIn').value); };
$('postCard').onclick = function(){ toast('\u062F\u0627\u0631\u0645 \u0645\u06CC\u200C\u0641\u0631\u0633\u062A\u0645\u2026');
  post('post_now', { kind: 'card' }).then(function(r){ toast(r && r.ok ? '\u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F \u2713' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
$('postDigest').onclick = function(){ toast('\u062F\u0627\u0631\u0645 \u0645\u06CC\u200C\u0641\u0631\u0633\u062A\u0645\u2026');
  post('post_now', { kind: 'digest' }).then(function(r){ toast(r && r.ok ? '\u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F \u2713' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
/* \u2500\u2500\u2500 D8/P \u2014 phase 1 bindings: pipeline \xB7 notifications \xB7 test-send \xB7 confirm2 \u2500\u2500\u2500 */
/* D12.5 \u2014 all fields in one atomic save (was 7 staggered /set calls that
   raced each other and tripped the KV write-rate limit mid-burst) */
$('savePipe').onclick = function(){ if (!S) return;
  toast('\u062F\u0627\u0631\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  setMulti({ bank_ttl_hours: parseFloat($('pTtl').value), suspect_after: parseFloat($('pSuspect').value),
             quarantine_after: parseFloat($('pQuar').value), quarantine_days: parseFloat($('pQdays').value),
             min_streak_priority: parseFloat($('pMinStreak').value), rescue_min_streak: parseFloat($('pRmin').value),
             rescue_max: parseFloat($('pRmax').value) });
};
/* \u2500\u2500\u2500 D9/G2 \u2014 phase 2 bindings (D12.5: one atomic save) \u2500\u2500\u2500 */
$('savePipe2').onclick = function(){ if (!S) return;
  var tpl = ($('pRemark').value || '').trim();
  if (tpl && tpl.length < 3){ toast('\u0642\u0627\u0644\u0628 \u0631\u06CC\u0645\u0627\u0631\u06A9 \u062E\u06CC\u0644\u06CC \u06A9\u0648\u062A\u0627\u0647\u0647'); return; }
  toast('\u062F\u0627\u0631\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  setMulti({ sub_max_lines: parseFloat($('pSubMax').value), sub_min_op_lines: parseFloat($('pSubMin').value),
             remark_tpl: tpl || 'Ariston{-GOLD}-{ping}ms' });
};
$('tglExpMih').onclick = function(){ if (S) set('exports_mihomo', S.pcfg.exports_mihomo === false); };
$('tglExpSb').onclick = function(){ if (S) set('exports_singbox', S.pcfg.exports_singbox === false); };
/* \u2500\u2500\u2500 D10 \u2014 phase 3 bindings: filters \xB7 health \xB7 backup \xB7 KV browser \xB7 cleanup \u2500\u2500\u2500 */
/* D12.5 \u2014 all 7 filter fields in one atomic save (was 7 staggered /set calls:
   gold_min=80 was provably written and then clobbered back to 50 by a stale
   read-modify-write from the same burst) */
$('savePipe3').onclick = function(){ if (!S) return;
  var g = parseInt($('pGold').value, 10), sv = parseInt($('pSilver').value, 10);
  if (isFinite(g) && isFinite(sv) && sv >= g){ toast('\u0622\u0633\u062A\u0627\u0646\u0647\u0654 \u0646\u0642\u0631\u0647\u200C\u0627\u06CC \u0628\u0627\u06CC\u062F \u06A9\u0645\u062A\u0631 \u0627\u0632 \u0637\u0644\u0627\u06CC\u06CC \u0628\u0627\u0634\u062F'); return; }
  toast('\u062F\u0627\u0631\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  setMulti({ gold_min: parseInt($('pGold').value, 10), silver_min: parseInt($('pSilver').value, 10),
             proto_allow: $('pProto').value, deny_kw: $('pDeny').value, allow_kw: $('pAllow').value,
             geo_allow: $('pGeoA').value, geo_deny: $('pGeoD').value });
};
$('tglWeekly').onclick = function(){ if (S) set('weekly_enabled', S.cfg.weekly_enabled === false); };
/* G7 \u2014 one-click health test */
$('healthBtn').onclick = function(){
  toast('\u062F\u0627\u0631\u0645 \u0633\u0644\u0627\u0645\u062A \u0631\u0627 \u0645\u06CC\u200C\u0633\u0646\u062C\u0645\u2026');
  post('health', {}).then(function(r){
    if (!r || !r.ok){ toast('\u062E\u0637\u0627'); return; }
    var out = $('healthOut');
    var icons = { kv: '\u{1F5C3}', telegram: '\u2708\uFE0F', channel: '\u{1F4E2}', webhook: '\u{1FA9D}', data: '\u{1F4E6}', cron: '\u23F0' };
    var h = '';
    for (var i = 0; i < r.checks.length; i++){ var c = r.checks[i];
      h += '<div class="u"><span>' + (icons[c.k] || '\xB7') + ' ' + c.k + (c.ok ? ' <span style="color:var(--ok)">\u0633\u0628\u0632</span>' : ' <span style="color:var(--bad)">\u0642\u0631\u0645\u0632</span>') + '</span>' +
        '<span style="font-family:var(--mono);direction:ltr;font-size:10px;color:var(--dim)">' + c.ms + 'ms \xB7 ' + esc(String(c.detail).slice(0, 60)) + '</span></div>'; }
    out.innerHTML = h;
    out.style.display = 'block';
    $('errN').textContent = r.errors.length ? '\u06F1\u06F0 \u062E\u0637\u0627\u06CC \u0627\u062E\u06CC\u0631 \xB7 ' + fmt(r.errors.length) + ' \u062B\u0628\u062A\u200C\u0634\u062F\u0647' : '\u062D\u0644\u0642\u0647\u0654 \u062E\u0637\u0627\u0647\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A';
    toast(r.checks.every(function(c){ return c.ok; }) ? '\u0647\u0645\u0647\u200C\u0686\u06CC\u0632 \u0633\u0628\u0632 \u2713' : '\u0628\u0639\u0636\u06CC \u0686\u06A9\u200C\u0647\u0627 \u0642\u0631\u0645\u0632\u0646\u062F \u26A0');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('errBtn').onclick = function(){
  post('health', {}).then(function(r){
    if (!r || !r.ok){ toast('\u062E\u0637\u0627'); return; }
    var out = $('errOut');
    if (!r.errors.length){ out.innerHTML = '<div class="hint">\u0647\u06CC\u0686 \u062E\u0637\u0627\u06CC\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u2014 \u0639\u0627\u0644\u06CC</div>'; }
    else { var h = '';
      for (var i = 0; i < r.errors.length; i++){ var e = r.errors[i];
        h += '<div class="u"><span style="font-family:var(--mono);direction:ltr;font-size:10.5px">' + esc((e.ts || '').slice(5, 16).replace('T', ' ')) + ' \xB7 ' + esc(e.w || '') + '</span>' +
          '<span style="color:var(--dim);font-size:10.5px;direction:ltr;font-family:var(--mono)">' + esc(String(e.m || '').slice(0, 48)) + '</span></div>'; }
      out.innerHTML = h; }
    out.style.display = 'block';
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
/* G6 \u2014 settings export / restore */
$('expBtn').onclick = function(){
  post('settings_export', {}).then(function(d){
    try {
      var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'ariston-settings.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      toast('\u062F\u0627\u0646\u0644\u0648\u062F \u0634\u062F \u2713');
    } catch (e){ toast('\u062E\u0637\u0627'); }
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
};
$('impBtn').onclick = function(){ $('impFile').click(); };
$('impFile').onchange = function(){
  var f = $('impFile').files && $('impFile').files[0];
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function(){
    var obj = null;
    try { obj = JSON.parse(String(rd.result || '{}')); } catch (e){ toast('\u0641\u0627\u06CC\u0644 JSON \u0646\u06CC\u0633\u062A'); return; }
    confirm2($('impBtn'), function(){
      toast('\u062F\u0627\u0631\u0645 \u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
      post('settings_import', { settings: obj }).then(function(r){
        if (r && r.ok){ toast('\u0627\u0639\u0645\u0627\u0644 \u0634\u062F: ' + fmt(r.applied) + ' \u06A9\u0644\u06CC\u062F \xB7 ' + fmt(r.skipped) + ' \u0631\u062F\u0634\u062F'); bootPanel(); }
        else toast('\u062E\u0637\u0627');
      }).catch(function(){ toast('\u062E\u0637\u0627'); });
    });
  };
  rd.readAsText(f);
  $('impFile').value = '';
};
/* G6 \u2014 read-only KV browser (click again = next page when the prefix is unchanged) */
var kvCursor = null, kvLastPrefix = null;
function kvShow(prefix, cur){
  post('kv', { prefix: prefix, cursor: cur || '' }).then(function(r){
    if (!r || !r.ok){ toast((r && r.error === 'bad_prefix') ? '\u067E\u06CC\u0634\u0648\u0646\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631' : '\u062E\u0637\u0627'); return; }
    var out = $('kvOut');
    var h = out.style.display === 'block' ? (cur ? out.innerHTML : '') : '';
    for (var i = 0; i < r.items.length; i++){ var it = r.items[i];
      h += '<div class="u"><span style="font-family:var(--mono);direction:ltr;font-size:10.5px">' + esc(it.key) + (it.pol === 'meta' ? ' <span style="color:var(--dim)">(\u0645\u062D\u0627\u0641\u0638\u062A\u200C\u0634\u062F\u0647)</span>' : '') + '</span>' +
        '<span style="color:var(--dim);font-family:var(--mono);font-size:10px;direction:ltr">' + (it.value != null ? esc(String(it.value).slice(0, 44)) : (it.size != null ? fmt(it.size) + 'B' : '\u2014')) + '</span></div>'; }
    if (!r.items.length && !cur) h += '<div class="hint">\u0686\u06CC\u0632\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u067E\u06CC\u0634\u0648\u0646\u062F \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F</div>';
    out.innerHTML = h;
    out.style.display = 'block';
    kvCursor = r.cursor;
    if (r.cursor) toast('\u0627\u062F\u0627\u0645\u0647 \u062F\u0627\u0631\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646');
    else toast('\u062A\u0645\u0627\u0645 \u2713');
  }).catch(function(){ toast('\u062E\u0637\u0627'); });
}
$('kvGo').onclick = function(){
  var pfx = ($('kvPrefix').value || '').trim();
  if (pfx !== kvLastPrefix){ kvCursor = null; kvLastPrefix = pfx; }
  kvShow(pfx, kvCursor);
};
/* G6 \u2014 selective cleanup (fixed categories, two-step confirm) */
var CLEANUP_LABELS = [['errlog', '\u{1F9EF} \u062D\u0644\u0642\u0647\u0654 \u062E\u0637\u0627\u0647\u0627'], ['audit', '\u{1F4DC} \u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A'], ['favdead', '\u{1FAA6} \u06AF\u0627\u0631\u062F\u0647\u0627\u06CC \u0645\u0631\u06AF \u0641\u0627\u0648'], ['wkguards', '\u{1F5D3} \u06AF\u0627\u0631\u062F\u0647\u0627\u06CC \u0647\u0641\u062A\u06AF\u06CC'], ['cursors', '\u{1F4CD} \u0646\u0634\u0627\u0646\u06AF\u0631\u0647\u0627\u06CC \u0627\u0633\u06A9\u0646'], ['oneshots', '\u{1F3AF} \u0641\u0644\u06AF\u200C\u0647\u0627\u06CC \u06CC\u06A9\u200C\u0628\u0627\u0631\u0645\u0635\u0631\u0641']];
function drawCleanup(){
  var h = '';
  for (var i = 0; i < CLEANUP_LABELS.length; i++){
    h += '<button class="mini" data-k="' + CLEANUP_LABELS[i][0] + '">' + CLEANUP_LABELS[i][1] + '</button>';
  }
  $('cleanChips').innerHTML = h;
  Array.prototype.forEach.call($('cleanChips').querySelectorAll('button.mini'), function(b){
    b.onclick = function(){
      confirm2(b, function(){
        post('cleanup', { kind: b.getAttribute('data-k') }).then(function(r){
          if (r && r.ok){ toast(r.done ? fmt(r.deleted) + ' \u06A9\u0644\u06CC\u062F \u067E\u0627\u06A9 \u0634\u062F \u2713' : fmt(r.deleted) + ' \u067E\u0627\u06A9 \u0634\u062F \u2014 \u0627\u062F\u0627\u0645\u0647 \u062F\u0627\u0631\u062F\u060C \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0632\u0646'); }
          else toast((r && r.error === 'bad_kind') ? '\u0646\u0648\u0639 \u0646\u0627\u0645\u0639\u062A\u0628\u0631' : '\u062E\u0637\u0627');
        }).catch(function(){ toast('\u062E\u0637\u0627'); });
      });
    };
  });
}
drawCleanup();
$('tglExpB64').onclick = function(){ if (S) set('exports_base64', S.pcfg.exports_base64 === false); };
$('tglSmartTtl').onclick = function(){ if (S) set('smart_ttl', S.pcfg.smart_ttl === false); };
$('tglPass2').onclick = function(){ if (S) set('pass2_enabled', S.pcfg.pass2_enabled === false); };
$('tglRescue').onclick = function(){ if (S) set('rescue_enabled', S.pcfg.rescue_enabled === false); };
$('tglSkip').onclick = function(){
  if (!S) return;
  var enabling = S.pcfg.skip_test !== true;
  var apply = function(){ set('skip_test', enabling); };
  if (enabling) confirm2($('tglSkip'), apply); else apply();
};
$('fullScanBtn').onclick = function(){
  if (!S) return;
  if (S.pcfg.force_full_scan === true){ toast('\u0642\u0628\u0644\u0627\u064B \u062F\u0631 \u0635\u0641 \u0627\u062C\u0631\u0627\u0633\u062A \u2014 \u0628\u0639\u062F \u0627\u0632 \u062F\u0648\u0631 \u0628\u0639\u062F \u0631\u06CC\u0633\u062A \u0645\u06CC\u200C\u0634\u0648\u062F'); return; }
  confirm2($('fullScanBtn'), function(){ set('force_full_scan', true); toast('\u0641\u0644\u06AF \u062B\u0628\u062A \u0634\u062F \u2014 \u0631\u0627\u0646 \u0628\u0639\u062F\u06CC (\u062A\u0627 \u06F3\u06F0 \u062F\u0642\u06CC\u0642\u0647 \u062F\u06CC\u06AF\u0631) \u06A9\u0627\u0645\u0644 \u0627\u0633\u06A9\u0646 \u0645\u06CC\u200C\u06A9\u0646\u062F'); });
};
$('saveNotify').onclick = function(){ if (!S) return;
  toast('\u062F\u0627\u0631\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0645\u2026');
  setMulti({ watchtower_cap: parseInt($('wtCap').value, 10), quiet_start: parseInt($('qStart').value, 10),
             quiet_end: parseInt($('qEnd').value, 10), late_min: parseInt($('lateMin').value, 10) || 45 });
};
$('saveDaily').onclick = function(){ if (!S) return;
  set('daily_time', $('dailyTime').value || '');
};
$('tglQuiet').onclick = function(){ if (S) set('quiet_enabled', S.cfg.quiet_enabled !== true); };
$('testWatch').onclick = function(){ toast('\u0646\u0645\u0648\u0646\u0647 \u0645\u06CC\u200C\u0622\u0648\u0631\u0645\u2026');
  post('test_notify', { kind: 'watchtower' }).then(function(r){ toast(r && r.ok ? '\u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F \u2713' : (r && r.error === 'no_data') ? '\u0622\u0645\u0627\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
$('testCard').onclick = function(){ toast('\u0646\u0645\u0648\u0646\u0647 \u0645\u06CC\u200C\u0622\u0648\u0631\u0645\u2026');
  post('test_notify', { kind: 'card' }).then(function(r){ toast(r && r.ok ? '\u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F \u2713' : (r && r.error === 'no_data') ? '\u0622\u0645\u0627\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
$('testDigest').onclick = function(){ toast('\u0646\u0645\u0648\u0646\u0647 \u0645\u06CC\u200C\u0622\u0648\u0631\u0645\u2026');
  post('test_notify', { kind: 'digest' }).then(function(r){ toast(r && r.ok ? '\u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0634\u062F \u2713' : (r && r.error === 'no_data') ? '\u0622\u0645\u0627\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A' : '\u062E\u0637\u0627'); }).catch(function(){ toast('\u062E\u0637\u0627'); }); };
/* D5.2 hotfix \u2014 boot after Telegram attaches (async script), not before */
function bootPanel(){
  if (!initData){ $('lock').hidden = false; $('lock').textContent = '\u0628\u0631\u0627\u06CC \u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u067E\u0646\u0644\u060C \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u0631\u0648 \u062F\u0627\u062E\u0644 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0627\u0632 \u06A9\u0646.'; return false; }
  post('state').then(function(d){
    if (!d || d.error){ $('lock').hidden = false; return; }
    S = d; $('panel').hidden = false; draw(); loadUsers();
    if (S.bc && S.bc.total && S.bc.active) bcStep('status');
  }).catch(function(){ $('lock').hidden = false; });
  return true;
}
/* D12.3 \u2014 same timing armor as the mini app: URL-fragment fallback + keep
   polling until initData really appears (a WebApp object without initData no
   longer stops the poll \u2014 bridge-populate race). bootPanel fires exactly once,
   the moment identity exists; the lock only stays if Telegram truly never
   provides identity. */
var panelBooted = false;
function tgAttach(){
  tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  initData = (tg && tg.initData) || initData || '';
  if (!initData){ try { var _h = (location.hash || '').match(/tgWebAppData=([^&]+)/); if (_h) initData = decodeURIComponent(_h[1]); } catch (e){} }
  if (!initData) return false;
  if (tg){ try { tg.ready(); tg.expand(); tg.setHeaderColor('#0C0A07'); tg.setBackgroundColor('#0C0A07'); } catch (e){} }
  $('lock').hidden = true;
  if (!panelBooted){ panelBooted = true; bootPanel(); }
  return true;
}
if (!tgAttach()){
  var tgN = 0;
  var tgIv = setInterval(function(){ if (tgAttach() || ++tgN > 150) clearInterval(tgIv); }, 100);
}
<\/script>
</div></body>
</html>`;
var ROUTES = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = url.origin;
    if (request.method === "POST" && url.pathname.startsWith("/webhook/")) {
      const m = url.pathname.match(/^\/webhook\/(.+)$/);
      if (!m || m[1] !== env.WEBHOOK_SECRET) return new Response("forbidden", { status: 403 });
      if (request.headers.get("x-telegram-bot-api-secret-token") !== env.WEBHOOK_SECRET) {
        return new Response("forbidden", { status: 403 });
      }
      const known = await kvGet(env, "meta:origin");
      if (known !== origin) await kvPut(env, "meta:origin", origin);
      let update = null;
      try {
        update = await request.json();
      } catch (_) {
        return new Response("bad request", { status: 400 });
      }
      ctx.waitUntil(handleUpdate(env, update, origin).catch((e) => {
        console.error("update error", e && e.message);
        return logErr(env, "update", e && e.message);
      }));
      return new Response("ok");
    }
    if (url.pathname === "/setup") {
      if (url.searchParams.get("key") !== env.WEBHOOK_SECRET) return new Response("forbidden", { status: 403 });
      const set = await api(env, "setWebhook", {
        url: origin + "/webhook/" + env.WEBHOOK_SECRET,
        secret_token: env.WEBHOOK_SECRET,
        allowed_updates: ["message", "callback_query", "inline_query"],
        drop_pending_updates: false
      });
      const me = await api(env, "getMe");
      if (me && me.ok) await kvPut(env, "meta:bot_username", me.result.username, 604800);
      const menuBtn = await api(env, "setChatMenuButton", {
        menu_button: { type: "web_app", text: "\u{1F451} ARISTON", web_app: { url: origin + "/app" } }
      });
      const cmds = await api(env, "setMyCommands", { commands: USER_COMMANDS });
      const cmdScopes = await syncAdminCommands(env);
      let channel = null;
      const ch = url.searchParams.get("channel");
      if (ch) {
        const g = await api(env, "getChat", { chat_id: ch });
        if (g && g.ok) {
          await kvPut(env, "meta:channel", String(g.result.id));
          channel = { ok: true, id: g.result.id, title: g.result.title || null, type: g.result.type || null };
        } else {
          channel = { ok: false, error: g && g.description || "getChat failed \u2014 is the bot an admin there?" };
        }
      }
      const cl = url.searchParams.get("lang");
      if (cl && ["fa", "en", "ru", "tr", "zh"].includes(cl)) await kvPut(env, "meta:channel_lang", cl);
      const adm = url.searchParams.get("admin");
      if (adm && /^\d{3,20}$/.test(adm)) {
        const cfg = await getCfg(env);
        if (!(cfg.admin_ids || []).map(String).includes(adm)) {
          cfg.admin_ids = [...cfg.admin_ids || [], Number(adm)];
          await putCfg(env, cfg);
        }
      }
      let test_card = null;
      if (url.searchParams.get("test_card") === "1") {
        try {
          await dailyChannelCard(env, true);
          test_card = { card: "sent" };
        } catch (e) {
          test_card = { card: "failed", error: String(e && e.message) };
        }
      }
      if (url.searchParams.get("test_card") === "2") {
        try {
          await kvDel(env, "ch:last_post");
          await channelDigest(env);
          test_card = { digest: "sent" };
        } catch (e) {
          test_card = { digest: "failed", error: String(e && e.message) };
        }
      }
      const info = await api(env, "getWebhookInfo");
      return new Response(JSON.stringify({
        webhook_registered: Boolean(set && set.ok),
        bot: me && me.ok ? "@" + me.result.username : null,
        inline_hint: "enable inline mode once via @BotFather \u2192 /setinline",
        menu_button: Boolean(menuBtn && menuBtn.ok),
        commands: Boolean(cmds && cmds.ok),
        admin_command_scopes: cmdScopes.admins,
        channel,
        test_card,
        webhook_info: info && info.ok ? info.result : null
      }, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    const um = url.pathname.match(/^\/u\/([A-Za-z0-9-]{8,})\/?$/);
    if (um) {
      let sub = null;
      try {
        sub = await buildSubscription(env, um[1], url.searchParams.get("m"));
      } catch (e) {
        console.error("sub error", e && e.message);
      }
      if (!sub) return new Response("not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
      return new Response(sub.body, {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "no-store",
          // percent-encoded: header values must stay ASCII (title can be فارسی)
          "x-ariston-profile": encodeURIComponent(sub.title),
          "x-ariston-count": String(sub.count)
        }
      });
    }
    if (url.pathname === "/app" || url.pathname === "/app/") {
      const knownOrigin = await kvGet(env, "meta:origin");
      if (knownOrigin !== origin) await kvPut(env, "meta:origin", origin);
      return new Response(MINI_APP_HTML, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
      });
    }
    if (url.pathname === "/app/api/stats") return appStats(env);
    if (url.pathname === "/app/api/gold") return appGold(env, url, request);
    if (url.pathname === "/app/api/sub" && request.method === "POST") return appSub(env, request);
    if (url.pathname === "/app/api/submode" && request.method === "POST") return appSubMode(env, request);
    if (url.pathname === "/app/api/joincheck" && request.method === "POST") return appJoinCheck(env, request);
    if (url.pathname === "/app/api/pref" && request.method === "POST") return appPref(env, request);
    if (url.pathname === "/app/api/fav" && request.method === "POST") return appFavs(env, request);
    if (url.pathname === "/app/api/mark" && request.method === "POST") return appMark(env, request);
    if (url.pathname === "/app/api/feedback" && request.method === "POST") return appFeedback(env, request);
    if (url.pathname === "/app/api/history" && request.method === "POST") return appHistory(env, request);
    if (url.pathname === "/app/api/me" && request.method === "POST") return appMe(env, request);
    if (url.pathname === "/panel" || url.pathname === "/panel/") {
      return new Response(ADMIN_PANEL_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (url.pathname === "/app/api/admin/state" && request.method === "POST") return guardAdmin(env, request, adminState);
    if (url.pathname === "/app/api/admin/set" && request.method === "POST") return guardAdmin(env, request, adminSet);
    if (url.pathname === "/app/api/admin/set_multi" && request.method === "POST") return guardAdmin(env, request, adminSetMulti);
    if (url.pathname === "/app/api/admin/post_now" && request.method === "POST") return guardAdmin(env, request, adminPostNow);
    if (url.pathname === "/app/api/admin/gen_api" && request.method === "POST") return guardAdmin(env, request, adminGenApi);
    if (url.pathname === "/app/api/admin/test_webhook" && request.method === "POST") return guardAdmin(env, request, adminTestWebhook);
    if (url.pathname === "/app/api/admin/users" && request.method === "POST") return guardAdmin(env, request, adminUsers);
    if (url.pathname === "/app/api/admin/feedback" && request.method === "POST") return guardAdmin(env, request, adminFeedback);
    if (url.pathname === "/app/api/admin/admins" && request.method === "POST") return guardAdmin(env, request, adminAdmins);
    if (url.pathname === "/app/api/admin/broadcast" && request.method === "POST") return guardAdmin(env, request, adminBroadcast);
    if (url.pathname === "/app/api/admin/purge" && request.method === "POST") return guardAdmin(env, request, adminPurge);
    if (url.pathname === "/app/api/admin/sync_cmds" && request.method === "POST") return guardAdmin(env, request, adminSyncCmds);
    if (url.pathname === "/app/api/admin/test_notify" && request.method === "POST") return guardAdmin(env, request, adminTestNotify);
    if (url.pathname === "/app/api/admin/user" && request.method === "POST") return guardAdmin(env, request, adminUserProfile);
    if (url.pathname === "/app/api/admin/user_block" && request.method === "POST") return guardAdmin(env, request, adminUserBlock);
    if (url.pathname === "/app/api/admin/user_quota" && request.method === "POST") return guardAdmin(env, request, adminUserQuota);
    if (url.pathname === "/app/api/admin/quota_reset" && request.method === "POST") return guardAdmin(env, request, adminQuotaReset);
    if (url.pathname === "/app/api/admin/audit" && request.method === "POST") return guardAdmin(env, request, adminAudit);
    if (url.pathname === "/app/api/admin/templates" && request.method === "POST") return guardAdmin(env, request, adminTemplates);
    if (url.pathname === "/app/api/admin/settings_export" && request.method === "POST") return guardAdmin(env, request, (env2, b, u) => adminSettingsExport(env2));
    if (url.pathname === "/app/api/admin/settings_import" && request.method === "POST") return guardAdmin(env, request, adminSettingsImport);
    if (url.pathname === "/app/api/admin/kv" && request.method === "POST") return guardAdmin(env, request, adminKvBrowser);
    if (url.pathname === "/app/api/admin/cleanup" && request.method === "POST") return guardAdmin(env, request, adminCleanup);
    if (url.pathname === "/app/api/admin/health" && request.method === "POST") return guardAdmin(env, request, (env2) => adminHealth(env2));
    if (url.pathname === "/api/pipeline-cfg") {
      const pc = await getPipelineCfg(env);
      return new Response(JSON.stringify({ pipeline: pc, updated_at: (/* @__PURE__ */ new Date()).toISOString() }), {
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", ...CORS_HEADERS }
      });
    }
    if (request.method === "OPTIONS" && (url.pathname.startsWith("/api/") || url.pathname === "/card.svg" || url.pathname === "/card.png")) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (url.pathname === "/api" || url.pathname === "/api/") {
      return new Response(API_DOCS_HTML, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" }
      });
    }
    if (url.pathname === "/api/v1/stats") {
      if (!await rateLimit(env, request)) return jsonRes({ error: "rate_limited" }, 429, { "retry-after": "60" });
      return apiV1Stats(env);
    }
    if (url.pathname === "/api/v1/configs") {
      if (!await rateLimit(env, request)) return jsonRes({ error: "rate_limited" }, 429, { "retry-after": "60" });
      return apiConfigs(env, url);
    }
    if (url.pathname === "/api/v1/intel") {
      if (!await rateLimit(env, request)) return jsonRes({ error: "rate_limited" }, 429, { "retry-after": "60" });
      return apiV1Intel(env, url, request);
    }
    if (url.pathname === "/card.svg") {
      const s = await getStats(env, url.searchParams.has("fresh"));
      return new Response(cardSVG(s), {
        headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=600", ...CORS_HEADERS }
      });
    }
    if (url.pathname === "/card.png") {
      const s = await getStats(env);
      try {
        const png = await renderCardPNG(s);
        return new Response(png, {
          headers: { "content-type": "image/png", "cache-control": "public, max-age=600", ...CORS_HEADERS }
        });
      } catch (e) {
        console.error("card png render error", e && e.message);
        return new Response("render failed", { status: 500 });
      }
    }
    if (url.pathname === "/" || url.pathname === "") {
      const username = await kvGet(env, "meta:bot_username");
      return new Response(landingPage(username), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" }
      });
    }
    return new Response("not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  },
  /* cron — Watchtower + daily card + periodic digest (D4) — D4.2 adds cfg toggles */
  async scheduled(event, env, ctx) {
    const cfg = await getCfg(env);
    ctx.waitUntil((async () => {
      try {
        await kvPut(env, "cron:last_tick", (/* @__PURE__ */ new Date()).toISOString(), 172800);
      } catch (_) {
      }
    })());
    if (cfg.watchtower_enabled !== false) ctx.waitUntil(broadcastNewRun(env).catch((e) => {
      console.error("cron error", e && e.message);
      return logErr(env, "cron:watch", e && e.message);
    }));
    ctx.waitUntil(newRunWebhook(env).catch((e) => {
      console.error("hook error", e && e.message);
      return logErr(env, "cron:hook", e && e.message);
    }));
    ctx.waitUntil(dailyChannelCard(env).catch((e) => {
      console.error("card error", e && e.message);
      return logErr(env, "cron:card", e && e.message);
    }));
    ctx.waitUntil(channelDigest(env).catch((e) => {
      console.error("digest error", e && e.message);
      return logErr(env, "cron:digest", e && e.message);
    }));
    ctx.waitUntil(consumePipelineRequest(env).catch((e) => {
      console.error("pcfg error", e && e.message);
      return logErr(env, "cron:pcfg", e && e.message);
    }));
    ctx.waitUntil(favDeathScan(env).catch((e) => {
      console.error("favscan error", e && e.message);
      return logErr(env, "cron:favscan", e && e.message);
    }));
    ctx.waitUntil(lateRunCheck(env).catch((e) => {
      console.error("late error", e && e.message);
      return logErr(env, "cron:late", e && e.message);
    }));
    ctx.waitUntil(weeklyDigest(env).catch((e) => {
      console.error("weekly error", e && e.message);
      return logErr(env, "cron:weekly", e && e.message);
    }));
    ctx.waitUntil((async () => {
      try {
        if (await kvGet(env, "meta:cmds_synced") !== "2") {
          const r = await syncAdminCommands(env);
          if (r.global) await kvPut(env, "meta:cmds_synced", "2");
        }
      } catch (e) {
        console.error("cmds sync error", e && e.message);
      }
    })());
  }
};
var worker_default = {
  async fetch(request, env, ctx) {
    try {
      return await ROUTES.fetch(request, env, ctx);
    } catch (e) {
      console.error("fetch error", e && e.message);
      let path = "";
      try {
        path = new URL(request.url).pathname;
      } catch (_) {
      }
      await logErr(env, "fetch", path + " \xB7 " + (e && e.message));
      return new Response("internal error\n", { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  },
  async scheduled(event, env, ctx) {
    return ROUTES.scheduled(event, env, ctx);
  }
};
export {
  allocateSub,
  brandRemark,
  buildPool,
  buildSubscription,
  clampBySpec,
  cleanName,
  worker_default as default,
  favDeathScan,
  getPipelineCfg,
  getTemplates,
  inQuietHours,
  isBlocked,
  isoWeekKey,
  kvPolicy,
  lateRunCheck,
  logErr,
  refQuota,
  remarkUri,
  renderCardPNG,
  renderTpl,
  resolveQuota,
  sanitizeCsv,
  tehranWeekday,
  userLevel,
  weeklyDigest
};
//# sourceMappingURL=worker.js.map

