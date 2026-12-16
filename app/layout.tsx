import type {Metadata} from 'next';
import Header from '@/components/Header';
import {profile} from '@/lib/portfolio';
import './globals.css';
export const metadata:Metadata={title:{default:`${profile.name} | ${profile.role}`,template:`%s | ${profile.name}`},description:profile.intro, ...(profile.website?{metadataBase:new URL(profile.website)}:{}),openGraph:{title:`${profile.name} | ${profile.role}`,description:profile.intro,type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<footer className="site-footer"><div className="wrap footer-inner"><div><span className="brand-mark">HK<span>.</span></span><p>Built with curiosity. Engineered with purpose.</p></div><span>© {new Date().getFullYear()} {profile.name}</span><a href="/#top">Back to top ↑</a></div></footer></body></html>}
