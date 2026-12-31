import './globals.css';
import './system.css';
import {site,indexable,businessSchema} from '../lib/seo.js';
import JsonLd from '../components/JsonLd.jsx';
import MotionEngine from '../components/MotionEngine.jsx';
import {Cormorant_Garamond, Montserrat} from 'next/font/google';
import Script from 'next/script';

const displayFont=Cormorant_Garamond({subsets:['latin'],weight:['500','600','700'],style:['normal','italic'],variable:'--font-display',display:'swap'});
const bodyFont=Montserrat({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-sans',display:'swap'});
const gaId=process.env.NEXT_PUBLIC_GA_ID;

export const metadata={metadataBase:new URL(site),title:{default:'Private Chauffeur Service NYC & Long Island | All Comfort Limousine',template:'%s | All Comfort Limousine'},description:'Private chauffeur service in New York City and Long Island. Family-run since 2013. 12 vehicles from $80/hr with 24/7 live dispatch.',robots:{index:indexable,follow:indexable},applicationName:'All Comfort Limousine'};
export const viewport={width:'device-width',initialScale:1,themeColor:'#111315'};

export default function RootLayout({children}){
  return (
    <html lang="en" className={displayFont.variable+' '+bodyFont.variable}>
      <head>
        <link rel="dns-prefetch" href="https://maps.google.com"/>
        <link rel="dns-prefetch" href="https://allcomfortlimo.com"/>
      </head>
      <body>
        <JsonLd data={businessSchema}/>
        {children}
        <MotionEngine/>
        {gaId&&<><Script src={'https://www.googletagmanager.com/gtag/js?id='+gaId} strategy="afterInteractive"/><Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}</Script></>}
      </body>
    </html>
  );
}
