import { cn } from "@/lib/utils/cn";
import GenerateIcon from "../icons/GenerateIcon";
import Shortcut from "./Shortcut";

type GenerateButtonProps = {
	onClick: () => void;
};

const GenerateButton = ({ onClick }: GenerateButtonProps) => {
	return (
		<button
			type="button"
			onClick={onClick}
			className={cn(
				"lg:px-8 px-5 h-12 bg-text text-surface flex items-center justify-center gap-2 rounded-full focus-visible:focus-ring hover:hover-ring-generate active:pressed-ring-generate cursor-pointer",
			)}>
			<GenerateIcon />
			<span className="flex items-center gap-3">
				<span className={cn("text-preset-7-bold")}>Generate</span>
				<Shortcut />
			</span>
		</button>
	);
};

export default GenerateButton;
