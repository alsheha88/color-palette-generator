import { getRandomInt } from "../utils/getRandomInt";

export const getHSL = (position: number, h: number) => {
	const band = colorBands.find((item) => item.position === position);
	if (!band) throw new Error(`No color band for position ${position}`);
	const l = getRandomInt(band.lightness.min, band.lightness.max);
	const s = getRandomInt(band.saturation.min, band.saturation.max);

	return { h, s, l };
};

export const colorBands = [
	{
		position: 0,
		lightness: { min: 85, max: 91 },
		saturation: { min: 22, max: 50 },
	},
	{
		position: 1,
		lightness: { min: 68, max: 76 },
		saturation: { min: 34, max: 70 },
	},
	{
		position: 2,
		lightness: { min: 46, max: 54 },
		saturation: { min: 42, max: 72 },
	},
	{
		position: 3,
		lightness: { min: 32, max: 40 },
		saturation: { min: 42, max: 80 },
	},
	{
		position: 4,
		lightness: { min: 17, max: 25 },
		saturation: { min: 30, max: 66 },
	},
];
