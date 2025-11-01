export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
    ],
    sitemap: 'https://nova-front.example.com/sitemap.xml',
  };
}
