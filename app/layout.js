export const metadata = {
  title: 'Vietnam Clock',
  description: 'ICT & PDT dual world clock',
  manifest: '/manifest.json',
  themeColor: '#0f0d0a',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Vietnam Clock' },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body style={{ margin: 0, background: '#0f0d0a' }}>{children}</body>
    </html>
  );
}
