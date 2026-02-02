import { PageBuilderProvider } from "./builder/context/PageBuilderContext";
import TopBar from "./app/layout/TopBar";
import LeftPanel from "./app/layout/LeftPanel";
import RightPanel from "./app/layout/RightPanel";
import Canvas from "./app/layout/Canvas";

export default function App() {
  return (
    <PageBuilderProvider>
      <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
        <TopBar />
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "260px 1fr 320px" }}>
          <LeftPanel />
          <Canvas />
          <RightPanel />
        </div>
      </div>
    </PageBuilderProvider>
  );
}
