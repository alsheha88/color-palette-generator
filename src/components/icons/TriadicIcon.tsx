import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const TriadicIcon = ({ className }: IconProps) => {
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
				fill="#1883db"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M13.067 7.067a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#6d72dd"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M18.933 7.067a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#cc4f6a"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M27.6 22a2.667 2.667 0 1 0 0-5.333 2.667 2.667 0 0 0 0 5.333Z"
			/>
			<path
				fill="#cd562f"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M24.667 27.067a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
			<path
				fill="#35983a"
				stroke="#1b1f24"
				strokeOpacity=".14"
				d="M5.6 24.667a2.667 2.667 0 1 0 0-5.334 2.667 2.667 0 0 0 0 5.334Z"
			/>
		</svg>
	);
};

export default TriadicIcon;
