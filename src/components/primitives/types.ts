import type { ReactNode } from "react";
import type { PaletteType } from "../../pages/types";
import type { PaletteOption } from "./constants/PaletteType";

export type HistoryButtonProps = {
	className?: string;
	type: "redo" | "undo";
	hasHistory: boolean;
};

export type LockButtonProps = {
	showLabel?: boolean;
	ink: "light" | "dark";
	size: "pill" | "compact" | "compactSmall";
	state?: "locked" | "unlocked";
	className?: string;
};

export type SwatchProps = {
	color: string;
	state: "locked" | "unlocked";
	ink: "dark" | "light";
	label?: string;
	size?: string;
	view: "palette" | "preview";
};

export type TabButtonProps = {
	className?: string;
	isSelected: boolean;
	children: ReactNode;
	setSelected: () => void;
};

export type CopyHexProps = {
	size?: "large" | "small";
	ink: "light" | "dark";
	label?: string;
	state: "copied" | "copy";
	className: string;
	showIcon: boolean;
};
export type GenerateButtonProps = {};

export type CopyPaletteButtonProps = {
	isMenuOpen: boolean;
};

export type PaletteTypeOptionProps = {
	isPressed: boolean;
	label: string;
	children: ReactNode;
	setPaletteType: () => void;
};

export type PaletteTypeButtonProps = {
	isWaiting: boolean;
	currentType: PaletteOption;
	setPaletteType: () => void;
	className?: string;
	isMenuOpen: boolean;
	setIsMenuOpen: () => void;
};
