import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/kopi-teras-rukun/", // <-- Sesuaikan dengan nama repo GitHub persis (diawali & diakhiri /)
});
