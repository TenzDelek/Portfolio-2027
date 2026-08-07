import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
};

const withMDX = createMDX({
  // `.md` as well as `.mdx` — posts are plain markdown.
  extension: /\.(md|mdx)$/,
  options: {
    // Turbopack passes plugins by name, so they must be strings with
    // serializable options — functions can't cross into Rust.
    remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
