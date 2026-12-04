import { createContext, useEffect, useLayoutEffect } from "react";

export const AssetBase = createContext(import.meta.env.BASE_URL);
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
