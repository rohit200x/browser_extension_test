import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Extensions from "./pages/Extensions";
import Keywords from "./pages/Keywords";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "extensions", element: <Extensions /> },
      { path: "keywords", element: <Keywords /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
