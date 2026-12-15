"use client";

import { useEffect, useRef, useState } from "react";

const hiddenStyle = {
  position: "absolute",
  left: "-10000px",
  width: 1,
  height: 1,
  overflow: "hidden",
};

// A hidden field only bots fill in, and how long the form has been open. The
// form API stores nothing when the field is filled or the form was sent
// faster than a person can fill it (lib/forms/submission.js).
export function useSpamGuard() {
  const openedAt = useRef(null);
  const [website, setWebsite] = useState("");

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const field = (
    <div aria-hidden="true" style={hiddenStyle}>
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </label>
    </div>
  );

  const payload = () => ({
    website,
    elapsedMs:
      openedAt.current === null ? 0 : Math.round(performance.now() - openedAt.current),
  });

  const reset = () => {
    openedAt.current = performance.now();
  };

  return { field, payload, reset };
}
