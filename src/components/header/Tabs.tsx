import TabButton from "./TabButton";
import PaletteIcon from "../icons/PaletteIcon";
import PreviewIcon from "../icons/PreviewIcon";
import type { View } from "@/types";

type TabsProps = {
	selected: View;
	setSelected: (selected: View) => void;
};
const Tabs = ({ selected, setSelected }: TabsProps) => {
	return (
		<div
			className="flex items-center gap-2"
			role="tablist"
			onKeyDown={(e) => {
				const tabs =
					e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
				if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
					if (selected === "palette") {
						setSelected("preview");
						tabs[1].focus();
					} else {
						setSelected("palette");
						tabs[0].focus();
					}
					e.preventDefault();
				}
			}}>
			<TabButton
				isSelected={selected === "palette"}
				onClick={() => setSelected("palette")}>
				<PaletteIcon />
				Palette
			</TabButton>
			<TabButton
				isSelected={selected === "preview"}
				onClick={() => setSelected("preview")}>
				<PreviewIcon />
				Preview
			</TabButton>
		</div>
	);
};

export default Tabs;
