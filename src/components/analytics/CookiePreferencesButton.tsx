"use client";

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("omkar:open-consent"))}
      className="hover:text-pure-white transition-colors"
    >
      Cookie Preferences
    </button>
  );
}
