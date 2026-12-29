import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const ComplementaryIcon = ({ className }: IconProps) => {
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
				fill="#088ac2"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M10.4 8a2.667 2.667 0 1 0 0-5.333A2.667 2.667 0 0 0 10.4 8Z"
			/>
			<path
				fill="#4e7bdf"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M16 6.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#846ad7"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M21.6 8a2.667 2.667 0 1 0 0-5.333A2.667 2.667 0 0 0 21.6 8Z"
			/>
			<path
				fill="#948000"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M13.067 30.267a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#b17000"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M18.933 30.267a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
		</svg>
	);
};

export default ComplementaryIcon;
