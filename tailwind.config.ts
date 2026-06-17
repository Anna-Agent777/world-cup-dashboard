import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: "#07111f",
        floodlight: "#eef4ff",
        trophy: "#d8b45c",
        neon: "#66f28d",
      },
    },
  },
} satisfies Config;
