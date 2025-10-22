import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * If you're using ngrok, set NGROK_HOST before running dev:
 *   PowerShell:
 *     $env:NGROK_HOST="unnationalistic-gale-vicious.ngrok-free.dev"; npm run dev
 *   bash:
 *     NGROK_HOST=unnationalistic-gale-vicious.ngrok-free.dev npm run dev
 */
const NGROK_HOST = process.env.NGROK_HOST; // e.g. "unnationalistic-gale-vicious.ngrok-free.dev"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,       // 0.0.0.0 → reachable from LAN
    port: 5173,
    strictPort: true,
    cors: true,

    // ✅ Unblock Host header checks (quickest fix)
    //  - Use ['*'] on older Vite, or true on newer versions
    //  - If you want to lock it down, replace with an array of allowed hosts
    allowedHosts: true,

    // ✅ HMR settings for reverse proxies like ngrok
    //    These ensure the client connects its websocket back via the public domain.
    hmr: NGROK_HOST
      ? {
          host: NGROK_HOST, // your ngrok domain
          protocol: "wss",
          clientPort: 443,
        }
      : undefined,
  },
});
