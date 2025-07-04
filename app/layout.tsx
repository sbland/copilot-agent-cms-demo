import './globals.css'

export const metadata = {
  title: '📰 News CMS',
  description: 'A modern content management system for news articles',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
