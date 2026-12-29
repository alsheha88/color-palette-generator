import { reducer, type ReducerState } from "@/lib/palette/reducer";
import { useReducer } from "react";
import data from "@/data/data.json";
import type { PaletteType } from "@/types";
import { getRandomPalette } from "@/lib/palette/generate";

export const usePalette = () => {
	const palette = data.firstPalette.colors.map((item) => {
		return {
			hex: item,
			isLocked: false,
		};
	});
	const madeWith = data.firstPalette.mode as PaletteType;
	const initialState: ReducerState = {
		previousPalettes: [],
		presentPalette: {
			palette,
			madeWith,
		},
		nextPalettes: [],
	};
	const [state, dispatch] = useReducer(reducer, initialState);

	const toggleLock = (index: number) =>
		dispatch({ type: "TOGGLE_LOCK", index });

	const undo = () => dispatch({ type: "UNDO" });
	const redo = () => dispatch({ type: "REDO" });

	const generate = (madeWith: PaletteType) => {
		const newPalette = getRandomPalette(state.presentPalette.palette);
		dispatch({
			type: "GENERATE",
			output: {
				palette: newPalette,
				madeWith,
			},
		});
	};

	const canUndo = state.previousPalettes.length > 0;
	const canRedo = state.nextPalettes.length > 0;

	return {
		present: state.presentPalette,
		canUndo,
		canRedo,
		toggleLock,
		undo,
		redo,
		generate,
	};
};
