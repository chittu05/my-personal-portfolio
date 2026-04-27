import './globals.css'

export const metadata = {
  title: 'Chitta Padarabinda Behera | Portfolio',
  description: 'Portfolio of Chitta Padarabinda Behera, a B.Tech Computer Science student and aspiring MERN stack developer.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
