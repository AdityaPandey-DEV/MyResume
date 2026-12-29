/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: no server, no database, nothing to break or pay for.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
