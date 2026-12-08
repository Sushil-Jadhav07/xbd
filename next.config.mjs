/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger serves the generated static files from /out.
  output: 'export',
  trailingSlash: true,
  // Hostinger serves public/<dir>/<page>/index.html at /<dir>/<page>/; `next dev` does not, so mirror it locally.
  ...(process.env.NODE_ENV === 'development' && {
    async rewrites() {
      return [
        ...['studio', 'courses'].map((dir) => ({ source: `/${dir}/:path+/`, destination: `/${dir}/:path+/index.html` })),
        ...['/learning-hub/founding-members/', '/learning-hub/hyper-convergence/'].map((p) => ({ source: p, destination: `${p}index.html` })),
      ];
    },
  }),
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '/vi/**',
      },
    ],
  },
};

export default nextConfig;
