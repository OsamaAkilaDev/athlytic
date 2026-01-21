import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.fitness_osama.app",
  appName: "Fitness",
  webDir: "out",
  server: {
    url: "http://172.24.236.68:3000",
    cleartext: true,
  },
  plugins: {
    Keyboard: {
      resize: "native", // "native" is smoother for 2025 Android 15 layouts
      style: "light",
      // FIX: Setting this to false prevents the "double resize"
      // that creates the gray bar on Android 15.
      resizeOnFullScreen: false,
    },

    EdgeToEdge: {
      backgroundColor: "#000000", // Matches your app's background
    },
  },
};

export default config;
