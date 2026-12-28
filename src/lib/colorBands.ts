export function getRandomInt(min: number, max: number) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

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
