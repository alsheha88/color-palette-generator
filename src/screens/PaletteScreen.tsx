import Logo from "../components/icons/Logo";
import Tabs from "../components/header/Tabs";
import data from "../data/data.json";
import { cn } from "../lib/utils/cn";
import { getInk } from "../lib/color/colorsHelpers";
import { paletteTypes } from "../data/PaletteType";
import PaletteTypeOption from "../components/palette-type/PaletteTypeOption";
import { useState } from "react";
import type { Color, PaletteType } from "../types";
import HistoryButton from "../components/header/HistoryButton";
import CopyPaletteButton from "../components/header/CopyPaletteButton";
import Swatch from "../components/swatch/Swatch";
import GenerateButton from "../components/generate/GenerateButton";
import { getRandomPalette } from "@/lib/palette/generate";

const viewVariant = {
	palette: "lg:grid-palette grid-cols-1 flex-1",
	preview: "grid-palette",
};
type DefaultPaletteScreenProps = {
	view: "palette" | "preview";
	setView: (view: "palette" | "preview") => void;
	paletteType: PaletteType;
	setPaletteType: (paletteType: PaletteType) => void;
};
const PaletteScreen = ({
	view,
	setView,
	paletteType,
	setPaletteType,
}: DefaultPaletteScreenProps) => {
	const { firstPalette } = data;
	const colors: Color[] = firstPalette.colors.map((color) => {
		return {
			hex: color,
			isLocked: false,
		};
	});
	const [palette, setPalette] = useState<Color[]>(colors);
	const description = data.modes.find(
		(mode) => mode.id === paletteType,
	)?.description;

	return (
		<div className="h-dvh flex flex-col gap-6 lg:px-12 lg:py-8 md:px-8 md:pt-5 md:pb-3 px-3 pb-3 pt-5">
			<header className="w-full flex items-center justify-between">
				<div>
					<Logo />
				</div>
				<Tabs selected={view} setSelected={setView} />
				<div className="flex items-center gap-1">
					<HistoryButton type="redo" hasHistory={false} />
					<HistoryButton type="undo" hasHistory={true} />
					<CopyPaletteButton isMenuOpen={false} />
				</div>
			</header>
			<main className={cn("grid gap-gutter", viewVariant[view])}>
				{palette.map((color, i) => (
					<Swatch
						key={i}
						color={color.hex}
						state={"unlocked"}
						ink={getInk(color.hex)}
						view={view}
					/>
				))}
			</main>
			<div className="flex items-center gap-3">
				<div
					role="radiogroup"
					className="md:flex items-center gap-1 hidden"
					aria-label="Palette type">
					{paletteTypes.map((item) => {
						const Icon = item.icon;
						return (
							<PaletteTypeOption
								key={item.id}
								label={item.name}
								isPressed={paletteType === item.id}
								setPaletteType={() => setPaletteType(item.id)}>
								<Icon />
							</PaletteTypeOption>
						);
					})}
				</div>
				<p className="text-preset-7 text-text-muted text-start flex-1">
					{description}
				</p>
				<GenerateButton
					onClick={() => {
						const generatedPalette = getRandomPalette(palette);
						if (!generatedPalette) return undefined;
						setPalette(generatedPalette);
					}}
				/>
			</div>
		</div>
	);
};

export default PaletteScreen;
