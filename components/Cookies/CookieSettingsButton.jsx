"use client";

import { openCookieSettings } from "./consent";

const CookieSettingsButton = () => (
  <button type="button" onClick={openCookieSettings}>
    Setări cookie
  </button>
);

export default CookieSettingsButton;
