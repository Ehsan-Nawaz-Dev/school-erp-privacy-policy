/** Static site: `npm run build` writes plain HTML to ./out, ready for any host. */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // For GitHub Pages under /<repo>, build with NEXT_PUBLIC_BASE_PATH=/<repo>.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  trailingSlash: true,
};

export default nextConfig;
