/** @type {import('next').NextConfig} */
const repositoryName = 'erwan-lemire.github.io';
const isUserPagesRepository = repositoryName.endsWith('.github.io');

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isUserPagesRepository
    ? {}
    : {
        basePath: `/${repositoryName}`,
        assetPrefix: `/${repositoryName}/`,
      }),
};

export default nextConfig;