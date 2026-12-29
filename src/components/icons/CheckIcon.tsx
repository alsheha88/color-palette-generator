import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const CheckIcon = ({ className }: IconProps) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			className={cn("size-5", className)}
			fill="none"
			viewBox="0 0 20 20">
			<path
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.667"
				d="m4.167 10.417 3.75 3.75 7.917-7.917"
			/>
		</svg>
	);
};

export default CheckIcon;
