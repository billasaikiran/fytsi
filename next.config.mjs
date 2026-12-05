/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',        // `npm run build` writes a plain static site to out/ (upload it to any host)
    reactStrictMode: false,  // section scripts change the page directly, so they must run exactly once
    images: { unoptimized: true },
    // `npm run dev` only: also allow opening the site from another device on your Wi-Fi (e.g. http://192.168.0.106:3000)
    allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
};
export default nextConfig;
