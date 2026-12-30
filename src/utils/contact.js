// src/utils/contact.js
import { useState } from "react";

// The address is stored in parts and joined only in the browser, so the
// pre-rendered HTML never contains it in plain text (keeps spam bots away).
const EMAIL_USER = "codewithshivamupadhyay";
const EMAIL_DOMAIN = "gmail.com";

export function getEmail() {
    return `${EMAIL_USER}@${EMAIL_DOMAIN}`;
}

// Returns an empty string while pre-rendering and the full address in the browser.
export function useEmail() {
    const [email] = useState(() => (typeof window === "undefined" ? "" : getEmail()));
    return email;
}
