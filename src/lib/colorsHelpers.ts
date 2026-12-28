import { colorBands, getRandomInt } from "./colorBands";

export const hexToRGB = (hex: string) => {
	let cleanedHex: string = hex.replace("#", "");
	if (cleanedHex.length === 3) {
		cleanedHex = cleanedHex
			.split("")
			.map((char) => char + char)
			.join("");
	}
	const r = parseInt(cleanedHex.slice(0, 2), 16);
	const g = parseInt(cleanedHex.slice(2, 4), 16);
	const b = parseInt(cleanedHex.slice(4, 6), 16);

	return { r, g, b };
};

export const getRelativeLuminance = (r: number, g: number, b: number) => {
	const RsRGB = r / 255;
	const GsRGB = g / 255;
	const BsRGB = b / 255;
	if (RsRGB <= 0.03928) {
		r = RsRGB / 12.92;
	} else {
		r = ((RsRGB + 0.055) / 1.055) ** 2.4;
	}
	if (GsRGB <= 0.03928) {
		g = GsRGB / 12.92;
	} else {
		g = ((GsRGB + 0.055) / 1.055) ** 2.4;
	}
	if (BsRGB <= 0.03928) {
		b = BsRGB / 12.92;
	} else {
		b = ((BsRGB + 0.055) / 1.055) ** 2.4;
	}

	const relativeLuminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

	return relativeLuminance;
};

export const getContrastRatio = (L1: number, L2: number) => {
	let contrastRatio = 0;

	if (L1 > L2) {
		contrastRatio = (L1 + 0.05) / (L2 + 0.05);
	} else {
		contrastRatio = (L2 + 0.05) / (L1 + 0.05);
	}

	return contrastRatio;
};

export const getInk = (hex: string): "dark" | "light" => {
	const darkSwatchRGB = hexToRGB("#1b1f24");
	const darkSwatchLuminance = getRelativeLuminance(
		darkSwatchRGB.r,
		darkSwatchRGB.g,
		darkSwatchRGB.b,
	);
	const lightSwatchRGB = hexToRGB("#ffffff");
	const lightSwatchLuminance = getRelativeLuminance(
		lightSwatchRGB.r,
		lightSwatchRGB.g,
		lightSwatchRGB.b,
	);
	const swatchRGB = hexToRGB(hex);
	const swatchLuminance = getRelativeLuminance(
		swatchRGB.r,
		swatchRGB.g,
		swatchRGB.b,
	);

	const darkInk = getContrastRatio(swatchLuminance, darkSwatchLuminance);
	const lightInk = getContrastRatio(swatchLuminance, lightSwatchLuminance);

	if (darkInk > lightInk) {
		return "dark";
	} else {
		return "light";
	}
};

export const hexToHSL = (hex: string) => {
	const { r, g, b } = hexToRGB(hex);
	const R = r / 255;
	const G = g / 255;
	const B = b / 255;
	let H: number;
	let S: number;
	let L: number;

	const max = Math.max(R, G, B);
	const min = Math.min(R, G, B);
	const chroma = max - min;
	L = (max + min) / 2;
	if (chroma === 0) {
		S = 0;
		H = 0;
	} else {
		if (max === R) {
			H = 60 * ((G - B) / chroma);
		} else if (max === G) {
			H = 60 * ((B - R) / chroma + 2);
		} else {
			H = 60 * ((R - G) / chroma + 4);
		}
		S = chroma / (1 - Math.abs(2 * L - 1));
	}

	if (H < 0) {
		H += 360;
	}

	const h = H;
	const s = S * 100;
	const l = L * 100;
	return { h, s, l };
};

export const HSLtoHex = (h: number, s: number, l: number) => {
	const S = s / 100;
	const L = l / 100;
	let r: number;
	let g: number;
	let b: number;

	const C = (1 - Math.abs(2 * L - 1)) * S;
	const X = C * (1 - Math.abs(((h / 60) % 2) - 1));
	const m = L - C / 2;

	if (h > 0 && h < 60) {
		r = C;
		g = X;
		b = 0;
	} else if (h >= 60 && h < 120) {
		r = X;
		g = C;
		b = 0;
	} else if (h >= 120 && h < 180) {
		r = 0;
		g = C;
		b = X;
	} else if (h >= 180 && h < 240) {
		r = 0;
		g = X;
		b = C;
	} else if (h >= 240 && h < 300) {
		r = X;
		g = 0;
		b = C;
	} else if (h >= 300 && h < 360) {
		r = C;
		g = 0;
		b = X;
	} else {
		r = C;
		g = 0;
		b = X;
	}
	const R = Math.round((r + m) * 255)
		.toString(16)
		.padStart(2, "0");
	const G = Math.round((g + m) * 255)
		.toString(16)
		.padStart(2, "0");
	const B = Math.round((b + m) * 255)
		.toString(16)
		.padStart(2, "0");

	return `#${R}${G}${B}`;
};
export type Color = {
	hex: string;
	isLocked: boolean;
};
export const getHSL = (position: number, h: number) => {
	const band = colorBands.find((item) => item.position === position);
	if (!band) return undefined;
	const l = getRandomInt(band.lightness.min, band.lightness.max);
	const s = getRandomInt(band.saturation.min, band.saturation.max);

	return { h, s, l };
};

export const getRandomPalette = (colors: Color[]) => {
	let colorsArray: Color[] = [];
	const newHue = getRandomInt(0, 359);
	const newHues = [
		newHue,
		(newHue + 72) % 360,
		(newHue + 144) % 360,
		(newHue + 216) % 360,
		(newHue + 288) % 360,
	];
	for (let [index, color] of colors.entries()) {
		if (color.isLocked) {
			colorsArray.push(color);
		} else {
			const h = newHues[index];
			const hsl = getHSL(index, h);
			if (!hsl) return undefined;
			const hex = HSLtoHex(hsl.h, hsl.s, hsl.l);
			colorsArray.push({
				hex,
				isLocked: false,
			});
		}
	}
	return colorsArray;
};
