export type PaletteType =
	| "random"
	| "monochrome"
	| "analogous"
	| "complementary"
	| "triadic";

export type Color = {
	hex: string;
	isLocked: boolean;
};

export type View = "preview" | "palette";

export type Ink = "light" | "dark";
