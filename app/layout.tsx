import type {Metadata} from 'next';
import Header from '@/components/Header';
import {profile} from '@/lib/portfolio';
import './globals.css';
export const metadata: Metadata = {
  title: {
    default: 'Harit Krishan | Embedded Systems & Robotics Engineer',
    template: '%s | Harit Krishan',
  },

  description:
    'Embedded Systems and Robotics Engineer with 2.5 years of commercial engineering experience and a Master of Artificial Intelligence with Distinction from Monash University. Specialising in embedded firmware, electronics, robotics and intelligent systems.',

  authors: [{ name: 'Harit Krishan' }],

  creator: 'Harit Krishan',

  metadataBase: new URL('https://haritkrishan.com'),

  openGraph: {
    title: 'Harit Krishan | Embedded Systems & Robotics Engineer',
    description:
      'Engineering intelligent systems. From silicon to software. Explore my professional experience, technical expertise and engineering projects.',
    siteName: 'Harit Krishan — Engineering Portfolio',
    locale: 'en_AU',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Harit Krishan | Embedded Systems & Robotics Engineer',
    description:
      'Embedded firmware, electronics, robotics and intelligent systems.',
  },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<footer className="site-footer"><div className="wrap footer-inner"><div><span className="brand-mark">HK<span>.</span></span><p>Built with curiosity. Engineered with purpose.</p></div><span>© {new Date().getFullYear()} {profile.name}</span><a href="/#top">Back to top ↑</a></div></footer></body></html>}
