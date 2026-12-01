// app.json'u temel alır. Web sitesi bir alt adreste yayınlanırsa (ör. GitHub Pages:
// kullanici.github.io/arteleisuregroup) EXPO_BASE_URL ile o yol eklenir.
module.exports = ({ config }) => {
  const baseUrl = process.env.EXPO_BASE_URL;
  if (!baseUrl) return config;
  return { ...config, experiments: { ...(config.experiments || {}), baseUrl } };
};
