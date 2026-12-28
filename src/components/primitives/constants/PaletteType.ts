import type { ComponentType } from "react";
import AnalogousIcon from "../../icons/AnalogousIcon";
import ComplementaryIcon from "../../icons/ComplementaryIcon";
import MonochromeIcon from "../../icons/MonochromeIcon";
import RandomIcon from "../../icons/RandomIcon";
import TriadicIcon from "../../icons/TriadicIcon";
import type { PaletteType } from "../../../pages/types";
import type { IconProps } from "../../icons/types";

export const paletteTypes = [
	{
		id: "random",
		name: "Random",
		description: "Anything goes, a surprise every time",
		icon: RandomIcon,
	},
	{
		id: "monochrome",
		name: "Monochrome",
		description: "One colour, from light to dark",
		icon: MonochromeIcon,
	},
	{
		id: "analogous",
		name: "Analogous",
		description: "Calm colours that sit side by side",
		icon: AnalogousIcon,
	},
	{
		id: "complementary",
		name: "Complementary",
		description: "A colour and its opposite, for strong contrast",
		icon: ComplementaryIcon,
	},
	{
		id: "triadic",
		name: "Triadic",
		description: "A bold mix built from three far‑apart colours",
		icon: TriadicIcon,
	},
] as const;

export type PaletteOption = {
	id: PaletteType;
	name: string;
	description: string;
	icon: ComponentType<IconProps>;
};
