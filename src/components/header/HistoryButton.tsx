import { cn } from "@/lib/utils/cn";
import UndoIcon from "../icons/UndoIcon";
import RedoIcon from "../icons/RedoIcon";
export type HistoryButtonProps = {
	className?: string;
	type: "redo" | "undo";
	hasHistory: boolean;
	onClick: () => void;
};
const HistoryButton = ({ className, type, hasHistory, onClick }: HistoryButtonProps) => {
	return (
		<button
			aria-label={`${type}`}
			type="button"
			onClick={onClick}
			disabled={!hasHistory}
			className={cn(
				"flex items-center justify-center w-10 h-10 rounded-full focus-visible:focus-ring enabled:hover:bg-surface-alt disabled:opacity-40 enabled:cursor-pointer",
				className,
			)}>
			{type === "undo" ? <UndoIcon /> : <RedoIcon />}
		</button>
	);
};

export default HistoryButton;
