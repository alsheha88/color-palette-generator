import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const UndoIcon = ({ className }: IconProps) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			className={cn("size-5", className)}
			fill="none"
			viewBox="0 0 20 20">
			<g
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.667">
				<path d="M7.5 11.667 3.333 7.5 7.5 3.333" />
				<path d="M3.333 7.5h8.75a4.583 4.583 0 1 1 0 9.167H9.166" />
			</g>
		</svg>
	);
};

export default UndoIcon;
