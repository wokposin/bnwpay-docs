import { Navigate, Route, Routes } from "react-router-dom";
import DocsLayout from "./layouts/DocsLayout";
import DocsPage from "./pages/DocsPage";
import "./index.css";
import Login from "./pages/Index";

export default function App() {
  return <Routes>
    {/* <Route path="/" element={<Navigate to="/docs/overview" replace />} /> */}
    <Route path="/" element={<Login />} />
    <Route path="/docs" element={<DocsLayout />}>
      <Route index element={<Navigate to="/docs/overview" replace />} />
      <Route path=":slug" element={<DocsPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/docs/overview" replace />} />
  </Routes>;
}