/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Send old links (/work, /cv, image URLs, ...) to the placeholder.
  // Temporary (307) so browsers and search engines don't cache it for the redesign.
  async redirects() {
    return [
      {
        source: "/:path((?!_next|favicon.ico).+)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
