"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { getTheme, subscribeTheme, type Theme } from "@/lib/theme";

export const themeOptions = [
  { value: "dark", label: "Gelap", icon: Moon },
  { value: "light", label: "Terang", icon: Sun },
  { value: "system", label: "Ikuti perangkat", icon: Monitor },
];

export const useTheme = () => useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "dark");
