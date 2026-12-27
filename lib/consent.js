// What the cookie banner asks for. Shared by the banner and /api/acord.
export const PURPOSES = ["statistici", "harti"];

// Change it together with the banner's text or purposes: every visitor is then
// asked again, and each stored proof says which text the visitor saw.
export const CONSENT_VERSION = "2026-12";

// For <head>, before the first paint: the banner is part of every page's HTML,
// and this mark keeps it hidden for a visitor who already answered.
export const MARK_ANSWERED = `if(/(^|; )acord_cookies=[^;]*~${CONSENT_VERSION}(~|;|$)/.test(document.cookie))document.documentElement.setAttribute("data-acord","")`;
