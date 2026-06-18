import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
const container = document.getElementById("root");
if (container) {
    createRoot(container).render(_jsx(App, {}));
}
