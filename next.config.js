/** @type {import('next').NextConfig} */
const nextConfig = {
  // The build stops when a link or the router leads to an address that does not
  // exist. Forms, requests and redirects are checked in links.test.ts.
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async headers() {
    return [
      {
        // Concierge embed widget is designed to be iframed by tenant
        // hotels. Explicitly allow any origin to frame it and drop
        // X-Frame-Options so platforms (Vercel, middleware) that default
        // to DENY don't block embedding. Every other route keeps the
        // default posture.
        source: '/concierge/embed/:slug*',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors *;" },
          { key: 'X-Frame-Options', value: 'ALLOWALL' },
        ],
      },
      // The browser stores no page for people who are signed in, so after
      // Sign Out the Back button has to ask the server again.
      ...['/app/:path*', '/admin/:path*', '/auth/onboarding'].map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      })),
      // Search engines leave the private areas alone. This also reaches redirects and "not found". Only the redirect
      // that Next itself makes for a slash too many (/app/ to /app) can come without it. Its target has it.
      ...['/app', '/admin', '/auth', '/concierge', '/api', '/j'].map((area) => ({
        source: `${area}/:path*`,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
    ];
  },
};

module.exports = nextConfig;
