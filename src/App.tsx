import PaletteScreen from "./screens/PaletteScreen";
import { useState } from "react";
import type { PaletteType, View } from "./types";
function App() {
	const [view, setView] = useState<View>("palette");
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
