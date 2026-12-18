import './globals.css';

export const metadata = {
  title: 'Newmark Celebrates Christmas 2026',
  description: 'A very Newmark Christmas — brought to you by the Newmark IT Team.',
  icons: { icon: '/newmark-icon.png' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#06122b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Mountains+of+Christmas:wght@400;700&family=Poppins:wght@300;400;600;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
