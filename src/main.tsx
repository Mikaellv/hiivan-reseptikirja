import { useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./base.css";
import "./app.css";
import App from "./App";
import { StoreProvider } from "./lib/store";

/** Takes away the "loading, or open in a browser" note once the app has drawn itself. */
function BootDone() {
  useEffect(() => {
    document.getElementById("boot-note")?.remove();
  }, []);
  return null;
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <StoreProvider>
    <App />
    <BootDone />
  </StoreProvider>,
);

// The offline cache only works on http(s), not when the file is opened from disk.
if (import.meta.env.PROD && location.protocol.startsWith("http") && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => undefined);
  });
}
