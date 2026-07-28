/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@labourera/types",
    "@labourera/config",
    "@labourera/utils",
  ],
};

export default nextConfig;
