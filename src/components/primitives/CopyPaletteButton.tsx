import { cn } from "../../lib/cn";
import CopyAll from "../icons/CopyAll";
import type { CopyPaletteButtonProps } from "./types";

const CopyPaletteButton = ({ isMenuOpen }: CopyPaletteButtonProps) => {
	return (
		<button
			aria-expanded={isMenuOpen}
			type="button"
			className={cn(
				"min-w-10 h-10 flex items-center justify-center gap-2 lg:px-3 text-text hover:bg-surface-alt focus-visible:focus-ring border-2 border-transparent aria-expanded:bg-surface-alt aria-expanded:border-text-muted rounded-full cursor-pointer",
			)}>
			<CopyAll />
			<span className="text-preset-8-bold sr-only lg:not-sr-only">
				Copy palette
			</span>
		</button>
	);
};

export default CopyPaletteButton;
