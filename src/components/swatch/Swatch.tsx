import { cn } from "@/lib/utils/cn";
import CopyHex from "./CopyHex";
import LockButton from "./LockButton";
import type { View } from "@/types";
import { getInk } from "@/lib/color/colorsHelpers";

export type SwatchProps = {
	color: string;
	isLocked: boolean;
	view: View;
	onClick: () => void;
};

const viewVariant = {
	palette: {
		container:
			"lg:flex-col lg:justify-end lg:items-start lg:py-4 lg:pr-4 lg:pl-2 py-3 pr-3 pl-1 items-center justify-between flex-row-reverse phone-landscape:py-2 phone-landscape:pl-2 phone-landscape:pr-3",
		lock: [
			{
				size: "pill",
				showLabel: true,
				className: "lg:self-start hidden lg:flex",
			},
			{
				size: "pill",
				showLabel: false,
				className: "lg:hidden",
			},
		],
		hex: "",
		hexSize: "large",
	},
	preview: {
		container:
			"items-center lg:px-2 lg:py-2 lg:justify-between md:px-3 md:py-3 md:w-auto md:h-auto w-16 h-14 justify-center phone-landscape:h-[29.4px]",
		lock: [
			{
				size: "pill",
				showLabel: false,
				className: "hidden md:flex phone-landscape:hidden",
			},
			{
				size: "compact",
				showLabel: false,
				className: "md:hidden phone-landscape:hidden flex",
			},
			{
				size: "compactSmall",
				showLabel: false,
				className: "hidden phone-landscape:flex",
			},
		],
		hex: "hidden lg:flex",
		hexSize: "small",
	},
} as const;

const Swatch = ({ color, isLocked, view, onClick }: SwatchProps) => {
	const ink = getInk(color);
	return (
		<div
			className={cn(
				"flex gap-2 rounded-12 border-2 border-swatch-edge transition",
				viewVariant[view].container,
			)}
			style={{ backgroundColor: color }}>
			{viewVariant[view].lock.map((item, index) => (
				<LockButton
					key={index}
					ink={ink}
					isLocked={isLocked}
					size={item.size}
					showLabel={item.showLabel}
					className={item.className}
					onClick={onClick}
				/>
			))}
			<CopyHex
				ink={ink}
				state={"copied"}
				label={color}
				className={viewVariant[view].hex}
				showIcon={view === "palette"}
				size={viewVariant[view].hexSize}
			/>
		</div>
	);
};

export default Swatch;
