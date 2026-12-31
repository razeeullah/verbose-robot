import './globals.css';
import './system.css';
import {site,indexable,businessSchema} from '../lib/seo.js';
import JsonLd from '../components/JsonLd.jsx';
import MotionEngine from '../components/MotionEngine.jsx';
export const metadata={metadataBase:new URL(site),title:{default:'NYC & Long Island Private Chauffeur | All Comfort Limousine',template:'%s | All Comfort Limousine'},description:'Private chauffeur service in New York City and Long Island. Explore luxury SUVs, sedans, limousine and group transportation.',robots:{index:indexable,follow:indexable},applicationName:'All Comfort Limousine'};
export const viewport={width:'device-width',initialScale:1,themeColor:'#0d221b'};
export default function RootLayout({children}){return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="dns-prefetch" href="https://maps.google.com"/><link rel="dns-prefetch" href="https://allcomfortlimo.com"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;600;700&display=swap"/></head><body><JsonLd data={businessSchema}/>{children}<MotionEngine/></body></html>}
