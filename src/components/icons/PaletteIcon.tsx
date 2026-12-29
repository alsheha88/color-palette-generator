import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const PaletteIcon = ({ className }: IconProps) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			className={cn("size-5", className)}
			fill="none"
			viewBox="0 0 20 20"
			aria-hidden="true">
			<path
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.667"
				d="M15.833 3.333H4.167C3.247 3.333 2.5 4.08 2.5 5v10c0 .92.746 1.667 1.667 1.667h11.666c.92 0 1.667-.747 1.667-1.667V5c0-.92-.746-1.667-1.667-1.667m-8.333 0v13.334m5-13.334v13.334"
			/>
		</svg>
	);
};

export default PaletteIcon;
