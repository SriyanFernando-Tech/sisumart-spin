import '@fontsource-variable/outfit/index.css'
import './globals.css'

const title = 'SisuMart Spin & Win – Your Daily Rewards'
const description = 'Spin once a day for a 1.5GB mobile data demo reward. No login needed. Reward delivery requires verification.'
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title, description,
  openGraph: { title, description, type: 'website', url: '/spin-and-win/',
    images: [{ url: '/preview.jpg', width: 1200, height: 630, alt: title }] }
}
export default function Layout({children}) {
  return <html lang="en"><body>{children}</body></html>
}
