import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const MonochromeIcon = ({ className }: IconProps) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			className={cn("lg:size-8 size-6", className)}
			fill="none"
			viewBox="0 0 32 32">
			<path
				stroke="#7a828b"
				strokeWidth="2"
				d="M16 28c6.627 0 12-5.373 12-12S22.627 4 16 4 4 9.373 4 16s5.373 12 12 12Z"
			/>
			<path
				fill="#a7c4fe"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 6.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#7ba0ed"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 12.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#5b7ec8"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 18.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#3d5da4"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 24.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#203d81"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 30.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
		</svg>
	);
};

export default MonochromeIcon;
