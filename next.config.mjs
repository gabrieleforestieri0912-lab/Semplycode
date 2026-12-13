/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // /pricing è una pagina vera (src/app/pricing): serve a chi ha fatto
  // l'accesso, che non vede più la home. Niente redirect verso /#prezzi.
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "lucide-react",
      "@fortawesome/react-fontawesome",
      "@fortawesome/free-brands-svg-icons",
      "lodash",
      "react-markdown",
      "remark-gfm",
    ],
  },
};

export default nextConfig;
