import { cn } from "@/lib/utils/cn";
import type { IconProps } from "./types";

const RedoIcon = ({ className }: IconProps) => {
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
				<path d="M12.5 11.667 16.667 7.5 12.5 3.333" />
				<path d="M16.666 7.5h-8.75a4.583 4.583 0 0 0 0 9.167h2.917" />
			</g>
		</svg>
	);
};

export default RedoIcon;
