import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function navbarSection(a, b) {
  if ((a).includes(b)) return true;
  return false;
}