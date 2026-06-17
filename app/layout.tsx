import './globals.css'

export const metadata = {
  title: 'Data Entry App',
  description: 'Save to Google Sheets and Print PDF',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}