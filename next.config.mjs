/** @type {import('next').NextConfig} */

const appEnv = process.env.APP_ENV;
const buildNumber = process.env.BUILD_NUMBER || '19000101.0';
const projectName = process.env.PROJECT_NAME || 'app1';
const assetPath = `/${projectName}/${buildNumber}`;

let assetPrefix = '';

if (appEnv === 'nginx') {
  assetPrefix = `https://next.dev:8888${assetPath}`;
}

process.env.NEXT_PUBLIC_ASSET_PREFIX = assetPrefix;

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'next.dev',
            port: '8888',
            pathname: `${assetPath}/**`
        }
    ]
  },
  allowedDevOrigins: [
    '127.0.0.1',
    'next.dev'
  ],
  assetPrefix
};


export default nextConfig;
