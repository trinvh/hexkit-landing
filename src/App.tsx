import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Demo } from "./pages/Demo";
import { Tools } from "./pages/Tools";
import { ToolPage } from "./pages/ToolPage";

/**
 * Route table, shared by the client (`BrowserRouter` in main.tsx) and the
 * prerender (`StaticRouter` in entry-server.tsx). Keep the list of prerendered
 * paths in scripts/prerender.mjs in sync with the routes declared here.
 */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/:slug" element={<ToolPage />} />
        <Route path="/demo" element={<Demo />} />
        {/* Anything else falls back to home so SPA-style refreshes don't 404. */}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
