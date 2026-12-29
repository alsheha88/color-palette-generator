import { cn } from "@/lib/utils/cn";
import LockCloseIcon from "../icons/LockCloseIcon";
import LockOpenIcon from "../icons/LockOpenIcon";
import { inkVariants } from "./variants";
import type { Ink } from "@/types";

export type LockButtonProps = {
	showLabel?: boolean;
	ink: Ink;
	size: "pill" | "compact" | "compactSmall";
	isLocked?: boolean;
	className?: string;
	onClick: () => void;
};

const sizeVariant = {
	pill: {
		button:
			"px-4 h-10 gap-2 rounded-full border-2 border-(--ink) aria-pressed:bg-(--ink)",
		dot: "",
		icon: "",
		label: "",
	},
	compact: {
		button: "w-16 h-14 rounded-12",
		dot: "size-8 group-aria-pressed:bg-(--ink)",
		icon: "",
		label: "",
	},
	compactSmall: {
		button: "w-16 h-14 rounded-12",
		dot: "size-5 group-aria-pressed:bg-(--ink)",
		icon: "size-4",
		label: "",
	},
} as const;

const LockButton = ({
	ink,
	size,
	showLabel = false,
	isLocked,
	className,
	onClick,
}: LockButtonProps) => {
	const CurrentIcon = isLocked ? LockCloseIcon : LockOpenIcon;
	const NextIcon = CurrentIcon === LockCloseIcon ? LockOpenIcon : LockCloseIcon;
	return (
		<button
			type="button"
			aria-pressed={isLocked}
			onClick={onClick}
			className={cn(
				"text-(--ink) not-aria-pressed:hover:bg-(--hover) group aria-pressed:text-(--opposite) flex items-center justify-center text-preset-6-bold focus-visible:focus-ring-swatch cursor-pointer transition",
				sizeVariant[size].button,
				inkVariants[ink],
				size === "pill" && !showLabel && "px-0 size-10",
				className,
			)}>
			<span
				className={cn(
					"flex rounded-full justify-center items-center",
					sizeVariant[size].dot,
				)}>
				<CurrentIcon
					className={cn("group-hover:hidden", sizeVariant[size].icon)}
				/>
				<NextIcon
					className={cn("hidden group-hover:block", sizeVariant[size].icon)}
				/>
			</span>

			<span className={cn((!showLabel || size !== "pill") && "sr-only")}>
				{isLocked ? "Locked" : "Lock"}
			</span>
		</button>
	);
};

export default LockButton;
