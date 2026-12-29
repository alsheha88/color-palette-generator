import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type TabButtonProps = {
	className?: string;
	isSelected: boolean;
	children: ReactNode;
	setSelected: () => void;
};

const TabButton = ({
	className,
	isSelected,
	children,
	setSelected,
}: TabButtonProps) => {
	return (
		<button
			type="button"
			role="tab"
			aria-selected={isSelected}
			tabIndex={isSelected ? 0 : -1}
			onClick={setSelected}
			className={cn(
				"flex items-center gap-2 sm:px-4 px-3 h-10 rounded-full text-preset-8-bold border-2 border-transparent hover:border-divider focus-visible:focus-ring cursor-pointer",
				isSelected && "bg-surface-alt border-2 border-text-muted",
				className,
			)}>
			{children}
		</button>
	);
};

export default TabButton;
