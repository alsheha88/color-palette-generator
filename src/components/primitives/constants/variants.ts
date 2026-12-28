export const inkVariants = {
	light:
		"[--ink:var(--color-on-swatch-light)] [--opposite:var(--color-on-swatch-dark)] [--hover:var(--color-on-swatch-light-hover)]",

	dark: "[--ink:var(--color-on-swatch-dark)] [--opposite:var(--color-on-swatch-light)] [--hover:var(--color-on-swatch-dark-hover)]",
} as const;
