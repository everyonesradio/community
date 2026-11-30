/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/products", permanent: true },
      { source: "/writings", destination: "/notes", permanent: true },
    ];
  },
};

export default nextConfig;
