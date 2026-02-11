import App from "./app";
import { createRoot } from "react-dom/client";

const container = document.getElementById("sourav-root");
if (container == null) {
  throw new Error("Root element missing in index.html");
}

const root = createRoot(container);
root.render(<App />);
