import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * Handles conditional classes and resolves conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number with suffix (e.g., 180000 -> "180K+")
 */
export function formatNumberWithSuffix(num: number, suffix: string = ""): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M${suffix}`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K${suffix}`;
  }
  return `${num}${suffix}`;
}

/**
 * Validate phone number (10 digits)
 */
export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate WhatsApp link with pre-filled message
 */
export function getWhatsAppLink(phoneNumber: string, message: string = ""): string {
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}${message ? `?text=${encodedMessage}` : ""}`;
}

/**
 * Generate phone call link
 */
export function getPhoneLink(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/\s/g, "")}`;
}
