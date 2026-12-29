import type { PaletteOption } from "@/data/PaletteType";
import { cn } from "@/lib/utils/cn";
import ChevronUp from "../icons/ChevronUp";

export type PaletteTypeButtonProps = {
	isWaiting: boolean;
	currentType: PaletteOption;
	setPaletteType: () => void;
	className?: string;
	isMenuOpen: boolean;
	setIsMenuOpen: () => void;
};

const PaletteTypeButton = ({
	isWaiting,
	currentType,
	className,
	isMenuOpen,
	setIsMenuOpen,
}: PaletteTypeButtonProps) => {
	const Icon = currentType.icon;
	return (
		<button
			type="button"
			aria-expanded={isMenuOpen}
			onClick={setIsMenuOpen}
			className={cn(
				"flex items-center gap-2 min-h-12 py-0.5 pl-3.5 pr-2.5 phone-landscape:pl-2.5 phone-landscape:pr-1.5 phone-landscape:gap-1 focus-visible:focus-ring hover:bg-divider bg-surface-alt rounded-full aria-expanded:border-text-muted border-2 border-transparent cursor-pointer",
				className,
			)}>
			<Icon />
			<span className="flex-1 flex flex-col text-start">
				<span
					className={cn(
						"text-preset-9 text-text-muted",
						isWaiting && "text-pending",
					)}>
					{isWaiting ? "Tap Generate" : "Palette type"}
				</span>
				<span className={cn("text-preset-8-bold")}>{currentType.name}</span>
			</span>
			<ChevronUp />
		</button>
	);
};

export default PaletteTypeButton;
