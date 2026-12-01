// The ebook's details, used by the home launch section and /book. Once the book is live on Amazon, fill in amazonUrl
// (and asin) here: both pages switch from the "coming" button to the link.
export const BOOK = {
  title: 'Trader from Novice to Pro',
  subtitle: 'Part 1: Design Your Trading System',
  author: 'Thiranat Ngamchitcharoen',
  blurb:
    'For beginners and self-taught traders who want a method of their own: read the chart, choose the tools, size the risk and write the plan.',
  pages: 266,
  priceUSD: 4.99, // not shown: Amazon sets the price each reader sees
  amazonUrl: '',
  asin: '',
  // Both files live in public/.
  coverPath: '/book/cover-v3.14.jpg',
  ogImagePath: '/book/og-v3.14.png',
};
