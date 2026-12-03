/**
 * Ritsar — yangi uslub
 * Ko'k rang, qilich, yaqin jang saqlanadi.
 * Effektlar yangi qahramonlar (Rohiba, Bo'ri) darajasida.
 */

export const KNIGHT_NEW = {
  theme: {
    accent: "#68cde4",
    accentDark: "#287faf",
    glow: "#c5e4ec",
    trail: "rgba(104,205,228,0.9)",
  },

  /** Oddiy hujum — qilich kesimi */
  slash: {
    core: "#68cde4",
    edge: "#ffffff",
    glow: "#c5e4ec",
    width: 4,
    length: 28,
    particles: 6,
    particleLife: 0.25,
  },

  /** Kuchli aylana zarba */
  circle: {
    core: "#68cde4",
    glow: "#ffffff",
    radius: 52,
    thickness: 3,
    particles: 14,
    wave: true,
  },

  /** Super — Ufq kesimi */
  super: {
    slashColor: "#68cde4",
    slashGlow: "#ffffff",
    width: 7,
    length: 140,
    flash: "#c5e4ec",
    afterimage: 3,
  },

  /** Dash izi */
  dash: {
    color: "rgba(104,205,228,0.7)",
    particles: 8,
    fade: 0.3,
  },
};
