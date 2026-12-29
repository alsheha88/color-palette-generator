import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const ChevronUp = ({ className }: IconProps) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			className={cn("size-5", className)}
			fill="none"
			viewBox="0 0 20 20">
			<path
				stroke="#1b1f24"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="1.667"
				d="m5 12.5 5-5 5 5"
			/>
		</svg>
	);
};

export default ChevronUp;
