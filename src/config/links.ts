/**
 * Outbound links for the landing page. Leave a value empty until the real link exists:
 * the page then falls back to scrolling to / highlighting the store badges.
 */
export const LINKS = {
  // YallaGo Pro: the app the gift is activated in
  appStore: "https://apps.apple.com/us/app/yallago-pro/id6499431159",
  googlePlay: "https://play.google.com/store/apps/details?id=com.yallagopro.app",
  /** wa.me link for questions (+963 965 200 200) */
  whatsapp: "https://wa.me/963965200200",
} as const;

/**
 * Opening the app itself, on the gift, when it is already installed. Both values come from
 * the app team: the app's URL scheme (e.g. "yallagopro", without "://") and the gift screen's
 * path in it. While `scheme` is empty the buttons go straight to the store, as before.
 */
export const APP_LINK = {
  scheme: "",
  giftPath: "gift",
  androidPackage: "com.yallagopro.app",
} as const;

/** Fired to make the store badges pulse ("اختر متجرك"). */
export const PICK_STORE_EVENT = "yallago:pick-store";

/** Added to the page URL in the desktop QR code: the phone that scans it heads for the app. */
export const OPEN_APP_PARAM = "open";

/** The store link for the visitor's phone, or "" on desktop / when not configured. Client-only. */
export function storeForThisDevice() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return LINKS.appStore;
  if (/Android/i.test(ua)) return LINKS.googlePlay;
  return "";
}

/** How long iOS gets to switch to the app before we decide it isn't installed */
const APP_SWITCH_MS = 1500;

/** Tries the app (on the gift), falling back to the store when it isn't installed. */
function openApp(store: string) {
  const { scheme, giftPath, androidPackage } = APP_LINK;
  if (/Android/i.test(navigator.userAgent)) {
    // Chrome opens the app if it's there, otherwise goes to the fallback URL by itself
    window.location.href = `intent://${giftPath}#Intent;scheme=${scheme};package=${androidPackage};S.browser_fallback_url=${encodeURIComponent(store)};end`;
    return;
  }
  // iOS: if the page is still showing once the switch had time to happen, there's no app
  const timer = window.setTimeout(() => {
    if (!document.hidden) window.location.href = store;
  }, APP_SWITCH_MS);
  const cancel = () => window.clearTimeout(timer);
  window.addEventListener("pagehide", cancel, { once: true });
  document.addEventListener("visibilitychange", cancel, { once: true });
  window.location.href = `${scheme}://${giftPath}`;
}

/** Sends the visitor to the app or their store, or asks the page to show the store badges. Client-only. */
export function goToStore() {
  const store = storeForThisDevice();
  if (!store) window.dispatchEvent(new Event(PICK_STORE_EVENT));
  else if (APP_LINK.scheme) openApp(store);
  else window.location.href = store;
}
