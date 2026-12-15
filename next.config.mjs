/** @type {import('next').NextConfig} */
const nextConfig = {
  // Kurumsal site (ana sayfa, Biz Kimiz) public/ altında düz HTML olarak
  // duruyor; Kazabildir uygulaması ise app/ altında Next.js sayfaları.
  // Temiz adresleri statik dosyalara yönlendiriyoruz.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/biz-kimiz", destination: "/biz-kimiz.html" },
        { source: "/hizmetler/:slug", destination: "/hizmetler/:slug.html" },
        { source: "/basin/:slug", destination: "/basin/:slug.html" },
        { source: "/guncel/:slug", destination: "/guncel/:slug.html" },
      ],
    };
  },
};

export default nextConfig;
