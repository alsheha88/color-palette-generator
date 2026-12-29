import Logo from "../components/icons/Logo";
import Tabs from "../components/header/Tabs";
import data from "../data/data.json";
import { cn } from "../lib/utils/cn";
import { paletteTypes } from "../data/PaletteType";
import PaletteTypeOption from "../components/palette-type/PaletteTypeOption";
import type { PaletteType, View } from "../types";
import HistoryButton from "../components/header/HistoryButton";
import CopyPaletteButton from "../components/header/CopyPaletteButton";
import Swatch from "../components/swatch/Swatch";
import GenerateButton from "../components/generate/GenerateButton";
import { usePalette } from "@/hooks/usePalette";

const viewVariant = {
	palette: "lg:grid-palette grid-cols-1 flex-1",
	preview: "grid-palette",
};
type PaletteScreenProps = {
	view: View;
	setView: (view: View) => void;
	paletteType: PaletteType;
	setPaletteType: (paletteType: PaletteType) => void;
};
const PaletteScreen = ({
	view,
	setView,
	paletteType,
	setPaletteType,
}: PaletteScreenProps) => {
	const { present, toggleLock, canRedo, canUndo, undo, redo, generate } =
		usePalette();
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
					<HistoryButton
						type="undo"
						hasHistory={canUndo}
						onClick={() => undo()}
					/>
					<HistoryButton
						type="redo"
						hasHistory={canRedo}
						onClick={() => redo()}
					/>
					<CopyPaletteButton isMenuOpen={false} />
				</div>
			</header>
			<main className={cn("grid gap-gutter", viewVariant[view])}>
				{present.palette.map((color, i) => (
					<Swatch
						key={i}
						color={color.hex}
						isLocked={color.isLocked}
						view={view}
						onClick={() => toggleLock(i)}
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
								isChecked={paletteType === item.id}
								onClick={() => setPaletteType(item.id)}>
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
						generate(paletteType);
					}}
				/>
			</div>
		</div>
	);
};

export default PaletteScreen;
