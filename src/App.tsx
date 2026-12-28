import DefaultPaletteScreen from "./pages/DefaultPaletteScreen";
import { useState } from "react";
import type { PaletteType } from "./pages/types";
function App() {
	const [view, setView] = useState<"preview" | "palette">("palette");
	const [paletteType, setPaletteType] = useState<PaletteType>("analogous");

	return (
		<>
			<DefaultPaletteScreen
				view={view}
				setView={setView}
				paletteType={paletteType}
				setPaletteType={setPaletteType}
			/>
		</>
	);
}

export default App;
