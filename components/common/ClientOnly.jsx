"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

// Renders its children only in the browser, never on the server.
export default function ClientOnly({ children }) {
  const inBrowser = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false
  );
  return inBrowser ? children : null;
}
