import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about the custom utilities in index.css. Without this it
// reads `text-preset-*` as a text colour and drops it next to e.g. `text-text-muted`.
const twMerge = extendTailwindMerge<"focus-ring">({
	extend: {
		classGroups: {
			"font-size": [
				{
					"text-preset": [
						"1",
						"2",
						"3",
						"4",
						"5",
						"6",
						"6-bold",
						"6-tight",
						"7",
						"7-bold",
						"8",
						"8-bold",
						"9",
						"9-hex",
					],
				},
			],
			duration: [{ duration: ["fast", "base", "slow"] }],
			delay: [{ delay: ["fast"] }],
			"focus-ring": ["focus-ring", "focus-ring-swatch"],
		},
	},
});

export const cn = (...inputs: ClassValue[]) => {
	return twMerge(clsx(inputs));
};
