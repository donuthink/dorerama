import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 정적 내보내기에서는 cacheComponents와 partialPrefetching을 켤 수 없다(빌드 실패: "PPR cannot be enabled in export mode").
  output: "export",
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
