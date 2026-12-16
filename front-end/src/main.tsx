import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./pages/App.tsx";
import { obtenerProductosServidor } from "./api/productos.ts";
import CobroPagina from "./pages/cobro.tsx";
import GestionPagina from "./pages/gestion.tsx";
import RecibosPagina from "./pages/recibos.tsx";

if ("Notification" in window) {
  Notification.requestPermission().then((permission) => {
    if (permission === "granted") {
      new Notification("Hello from Android!");
    } else {
      console.log("Notification permission denied.");
    }
  });
} else {
  console.log("Notifications not supported.");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/cobro"
          element={<CobroPagina productosLista={obtenerProductosServidor()} />}
        />
        <Route path="/productos" element={<GestionPagina />} />
        <Route path="/recibos" element={<RecibosPagina />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
