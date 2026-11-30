/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/mission", permanent: true },
      { source: "/projects", destination: "/products", permanent: true },
    ];
  },
};

export default nextConfig;
