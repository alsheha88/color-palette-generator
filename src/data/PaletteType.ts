import type { ComponentType } from "react";
import AnalogousIcon from "../components/icons/AnalogousIcon";
import ComplementaryIcon from "../components/icons/ComplementaryIcon";
import MonochromeIcon from "../components/icons/MonochromeIcon";
import RandomIcon from "../components/icons/RandomIcon";
import TriadicIcon from "../components/icons/TriadicIcon";
import type { IconProps } from "../components/icons/types";
import type { PaletteType } from "../types";
import data from "@/data/data.json";

export type PaletteOption = {
	id: PaletteType;
	name: string;
	description: string;
	icon: ComponentType<IconProps>;
};

const icons: Record<PaletteType, ComponentType<IconProps>> = {
	random: RandomIcon,
	monochrome: MonochromeIcon,
	triadic: TriadicIcon,
	complementary: ComplementaryIcon,
	analogous: AnalogousIcon,
};

export const paletteTypes = data.modes.map((mode) => {
	const id = mode.id as PaletteType;
	return {
		id: id,
		name: mode.name,
		description: mode.description,
		icon: icons[id],
	};
});
