"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";

import { store } from "../index.js";
import { setApiAppName } from "../slices/api-slice.js";

export function StoreProvider({
  children,
  appName,
}: {
  children: ReactNode;
  appName?: string;
}) {
  setApiAppName(appName);

  return <Provider store={store}>{children}</Provider>;
}
