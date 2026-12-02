import ReactDOM from "react-dom/client";
import "./base.css";
import "./app.css";
import App from "./App";
import { StoreProvider } from "./lib/store";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <StoreProvider>
    <App />
  </StoreProvider>,
);

// The offline cache only works on http(s), not when the file is opened from disk.
if (import.meta.env.PROD && location.protocol.startsWith("http") && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => undefined);
  });
}
