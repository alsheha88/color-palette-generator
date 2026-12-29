import type { Color, PaletteType } from "@/types";

export type PaletteEntry = {
	palette: Color[];
	madeWith: PaletteType;
};
export type ReducerState = {
	previousPalettes: PaletteEntry[];
	presentPalette: PaletteEntry;
	nextPalettes: PaletteEntry[];
};

type Action =
	| { type: "GENERATE"; output: PaletteEntry }
	| { type: "TOGGLE_LOCK"; index: number }
	| { type: "UNDO" }
	| { type: "REDO" };

export const reducer = (state: ReducerState, action: Action) => {
	switch (action.type) {
		case "GENERATE":
			return {
				previousPalettes: [...state.previousPalettes, state.presentPalette],
				presentPalette: action.output,
				nextPalettes: [],
			};
		case "TOGGLE_LOCK": {
			const presentPalette = state.presentPalette.palette.map(
				(color, index) => {
					if (index === action.index) {
						return {
							hex: color.hex,
							isLocked: !color.isLocked,
						};
					}
					return color;
				},
			);

			return {
				previousPalettes: state.previousPalettes,
				presentPalette: {
					palette: presentPalette,
					madeWith: state.presentPalette.madeWith,
				},
				nextPalettes: state.nextPalettes,
			};
		}
		case "UNDO": {
			if (state.previousPalettes.length === 0) {
				return state;
			}
			const lastEntry =
				state.previousPalettes[state.previousPalettes.length - 1];
			const unlockedColors = lastEntry.palette.map((item) => {
				return {
					hex: item.hex,
					isLocked: false,
				};
			});
			const presentPalette = {
				palette: unlockedColors,
				madeWith: lastEntry.madeWith,
			};

			return {
				previousPalettes: state.previousPalettes.slice(
					0,
					state.previousPalettes.length - 1,
				),
				presentPalette: presentPalette,
				nextPalettes: [...state.nextPalettes, state.presentPalette],
			};
		}
		case "REDO": {
			if (state.nextPalettes.length === 0) {
				return state;
			}
			const lastEntry = state.nextPalettes[state.nextPalettes.length - 1];
			const unlockedColors = lastEntry.palette.map((item) => {
				return {
					hex: item.hex,
					isLocked: false,
				};
			});
			const presentPalette = {
				palette: unlockedColors,
				madeWith: lastEntry.madeWith,
			};

			return {
				previousPalettes: [...state.previousPalettes, state.presentPalette],
				presentPalette: presentPalette,
				nextPalettes: state.nextPalettes.slice(
					0,
					state.nextPalettes.length - 1,
				),
			};
		}
		default:
			return state;
	}
};
