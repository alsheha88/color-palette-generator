import type { Color } from "@/types";
import { hexToHSL, HSLtoHex } from "../color/colorsHelpers";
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
			const hex = HSLtoHex(hsl.h, hsl.s, hsl.l);
			colorsArray.push({
				hex,
				isLocked: false,
			});
		}
	}
	return colorsArray;
};

export const getStartingHue = (color: Color[]) => {
	const index = color.findIndex((item) => item.isLocked);
	if (index === -1) {
		return {
			hue: getRandomInt(0, 359),
			position: 0,
		};
	}
	const hue = hexToHSL(color[index].hex).h;
	return { hue, position: index };
};
