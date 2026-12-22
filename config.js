/* ==========================================================
   Since 01:08 ♡  —  everything you might want to edit is here.
   ========================================================== */

window.SITE_CONFIG = {

  /* ---------- Password ----------
     NOTE: this is client-side only. Anyone who can open the site can read
     this file, so it is a gentle "knock on the door", NOT real security.
     Do not put anything truly private on a public site.

     Capital letters and spaces at the ends are ignored when checking.
     Option A (simplest): set `password` and leave `passwordHash` empty.
     Option B (slightly less obvious): set `passwordHash` to the SHA-256 hex
     of your password in lowercase (see README.md) and set `password` to "".
     Set both to "" to disable the password screen. */
  password: "change-me",
  passwordHash: "",

  /* ---------- The moment ----------
     16 December 2026, 1:08 PM IST (UTC+05:30). The +05:30 offset is what
     makes the counter correct for everyone, wherever they open the site. */
  momentISO: "2026-12-16T13:08:00+05:30",
  heroDate: "16 DECEMBER 2026 · 1:08 PM",
  heroText:
    "And just like that, an ordinary moment became one I'll always want to remember. This little website is for that moment — and every lovely one that comes after.",

  /* ---------- Letter (each string is one paragraph) ---------- */
  letter: [
    "The moment you said yes will always mean something special to me.",
    "I wanted to make you something that could keep this moment alive — not because a website can capture everything, but because 1:08 PM on 16 December will always mean something special to me.",
    "Thank you for saying yes. Here's to all the little memories still waiting for us."
  ],
  letterSignature: "— Someone who is really glad you said yes ♡",

  /* ---------- Memories ----------
     The memories themselves live in the memories/ folder, in memories.js.
     Just open that file and add a few lines (see README). Below is only the
     little "more coming" card shown at the end of the timeline. */
  moreMemoriesTitle: "More memories coming…",
  moreMemoriesText: "Every lovely one that comes after.",

  /* ---------- Surprise ---------- */
  surpriseButton: "Open your surprise ♡",
  surpriseText:
    "Out of all the moments life could have given me, I'm really happy this one became ours. If I could keep one timestamp close forever, it would be 01:08 PM. ♡"
};
