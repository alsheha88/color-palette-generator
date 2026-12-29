import PaletteScreen from "./screens/PaletteScreen";
import { useState } from "react";
import type { PaletteType } from "./types";
function App() {
	const [view, setView] = useState<"preview" | "palette">("palette");
	const [paletteType, setPaletteType] = useState<PaletteType>("analogous");

	return (
		<>
			<PaletteScreen
				view={view}
				setView={setView}
				paletteType={paletteType}
				setPaletteType={setPaletteType}
			/>
		</>
	);
}

export default App;
