"use client";

import { useEffect } from "react";
import { goToStore, OPEN_APP_PARAM, storeForThisDevice } from "@/config/links";

/** A phone arriving from the desktop QR code (?open=app) goes on to the app or its store. */
export default function OpenAppFromQr() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get(OPEN_APP_PARAM) !== "app") return;
    // Dropped first, so coming back from the store shows the page instead of bouncing again
    url.searchParams.delete(OPEN_APP_PARAM);
    window.history.replaceState(null, "", url);
    if (storeForThisDevice()) goToStore();
  }, []);

  return null;
}
