import tailwindcss from "@tailwindcss/vite";
export default {
  plugins: [tailwindcss()],
  esbuild: { jsx: "automatic" },
  build: {
    assetsInlineLimit: 3000000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
};
