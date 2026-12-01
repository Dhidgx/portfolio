// Shared button styles. Every button is a pill.
// "brand" is the one main action in a block: the aqua-to-indigo gradient with a soft glow.
// "ghost" is the secondary action: a quiet outline on the dark background.

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-tight motion-safe:transition-[box-shadow,background-color,border-color,filter] motion-safe:duration-200";

const sizes = {
  md: "min-h-12 px-6",
  sm: "min-h-11 px-5 text-small",
};

const variants = {
  brand:
    "brand-fill text-ink shadow-[0_0_32px_-6px_rgb(56_189_248/0.55)] hover:shadow-[0_0_44px_-4px_rgb(56_189_248/0.75)] hover:brightness-110",
  ghost: "border border-white/15 bg-white/[0.03] text-white hover:border-white/35 hover:bg-white/[0.07]",
};

export function button(variant: keyof typeof variants, size: keyof typeof sizes = "md") {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}
