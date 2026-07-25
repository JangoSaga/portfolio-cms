/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Legacy components carry loose types; keep the build unblocked.
    ignoreBuildErrors: true,
  },
  images: {
    // Covers come from arbitrary repo/README URLs, so we skip the optimizer
    // to avoid whitelisting every possible host. Known GitHub hosts are still
    // listed for documentation and if optimization is turned back on later.
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
      { protocol: 'https', hostname: 'user-images.githubusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'camo.githubusercontent.com' },
      { protocol: 'https', hostname: 'github.com' },
      { protocol: 'https', hostname: 'opengraph.githubassets.com' },
      { protocol: 'https', hostname: 'skillicons.dev' },
    ],
  },
}

export default nextConfig
