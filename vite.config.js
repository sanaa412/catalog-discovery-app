import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // استدعاء البلاجن الجديد

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()], // ضيفناه هنا جمب الـ react
});
