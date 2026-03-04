import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function extractCity(addressLine2: string): string {
  return addressLine2.replace(/^\d{4}\s*[A-Z]{2}\s+/, "").trim();
}
