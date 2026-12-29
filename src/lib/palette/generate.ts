import type { Color } from "@/types";
import { HSLtoHex } from "../color/colorsHelpers";
import { getRandomInt } from "../utils/getRandomInt";
import { getHSL } from "./colorBands";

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
