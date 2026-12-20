/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/blog", destination: "/", permanent: true }];
  },
  i18n: {
    locales: ['ja'],
    defaultLocale: 'ja',
  },
}
