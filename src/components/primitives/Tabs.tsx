import TabButton from "./TabButton";
import PaletteIcon from "../icons/PaletteIcon";
import PreviewIcon from "../icons/PreviewIcon";

type TabsProps = {
	selected: "preview" | "palette";
	setSelected: (selected: "preview" | "palette") => void;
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
				setSelected={() => setSelected("palette")}>
				<PaletteIcon />
				Palette
			</TabButton>
			<TabButton
				isSelected={selected === "preview"}
				setSelected={() => setSelected("preview")}>
				<PreviewIcon />
				Preview
			</TabButton>
		</div>
	);
};

export default Tabs;
