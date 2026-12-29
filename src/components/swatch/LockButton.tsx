import { cn } from "@/lib/utils/cn";
import LockCloseIcon from "../icons/LockCloseIcon";
import LockOpenIcon from "../icons/LockOpenIcon";

export type LockButtonProps = {
	showLabel?: boolean;
	ink: "light" | "dark";
	size: "pill" | "compact" | "compactSmall";
	state?: "locked" | "unlocked";
	className?: string;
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

const inkVariants = {
	light:
		"[--ink:var(--color-on-swatch-light)] [--opposite:var(--color-on-swatch-dark)] [--hover:var(--color-on-swatch-light-hover)]",

	dark: "[--ink:var(--color-on-swatch-dark)] [--opposite:var(--color-on-swatch-light)] [--hover:var(--color-on-swatch-dark-hover)]",
} as const;

const LockButton = ({
	ink,
	size,
	showLabel = false,
	state = "unlocked",
	className,
}: LockButtonProps) => {
	const CurrentIcon = state === "locked" ? LockCloseIcon : LockOpenIcon;
	const NextIcon = CurrentIcon === LockCloseIcon ? LockOpenIcon : LockCloseIcon;
	return (
		<button
			type="button"
			aria-pressed={state === "locked"}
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
				{state === "locked" ? "Locked" : "Lock"}
			</span>
		</button>
	);
};

export default LockButton;
