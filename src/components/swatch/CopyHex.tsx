import { cn } from "@/lib/utils/cn";
import CheckIcon from "../icons/CheckIcon";
import CopyIcon from "../icons/CopyIcon";
import { inkVariants } from "./variants";
import type { Ink } from "@/types";

export type CopyHexProps = {
	size?: "large" | "small";
	ink: Ink;
	label: string;
	state: "copied" | "copy";
	className?: string;
	showIcon: boolean;
};

const sizeVariant = {
	large: {
		wrapper: "px-2",
		hex: "text-preset-4",
		button: "size-9",
	},
	small: {
		wrapper: "px-1",
		hex: "text-preset-5",
		button: "size-7",
	},
} as const;

const CopyHex = ({
	label,
	state,
	size = "large",
	ink,
	className,
	showIcon,
}: CopyHexProps) => {
	return (
		<button
			className={cn(
				"h-10 flex items-center gap-1 group rounded-full text-(--ink) focus-visible:focus-ring-swatch cursor-pointer",
				sizeVariant[size].wrapper,
				inkVariants[ink],
				className,
			)}
			aria-label={`Copy ${label}`}>
			<span className={cn("group-hover:underline", sizeVariant[size].hex)}>
				{label}
			</span>
			{showIcon && (
				<span
					className={cn(
						"flex items-center justify-center rounded-full group-hover:bg-(--hover) text-(--ink)",
						sizeVariant[size].button,
					)}>
					{state === "copied" ? <CheckIcon /> : <CopyIcon />}
				</span>
			)}
		</button>
	);
};

export default CopyHex;
