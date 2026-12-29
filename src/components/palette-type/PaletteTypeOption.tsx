import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type PaletteTypeOptionProps = {
	isChecked: boolean;
	label: string;
	children: ReactNode;
	onClick: () => void;
};

const PaletteTypeOption = ({
	label,
	children,
	isChecked,
	onClick,
}: PaletteTypeOptionProps) => {
	return (
		<button
			role="radio"
			aria-checked={isChecked}
			tabIndex={isChecked ? 0 : -1}
			onClick={onClick}
			type="button"
			className={cn(
				"lg:w-auto md:w-34.5 md:flex md:flex-col gap-1 md:items-center md:justify-center md:px-2.5 md:py-1.5 rounded-16 text-text focus-visible:focus-ring border-2 border-transparent hover:border-divider aria-checked:bg-surface-alt aria-checked:border-text-muted cursor-pointer",
			)}>
			{children}
			<span className="text-preset-9">{label}</span>
		</button>
	);
};

export default PaletteTypeOption;
