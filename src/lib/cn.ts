import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Tanpa ini, `text-body` dikira warna dan ikut terhapus oleh `text-fg`.
const merge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["hero", "title", "section", "cardtitle", "body", "label"] }] } },
});

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs));
