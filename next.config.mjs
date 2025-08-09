import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin('./src/i18n.tsx');
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your other Next.js config ...
};
 
export default withNextIntl(nextConfig);
