module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/input',
        permanent: true,
      },
    ];
  },
};
