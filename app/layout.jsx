import './globals.css';
import './system.css';
import {site,indexable,businessSchema} from '../lib/seo.js';
import JsonLd from '../components/JsonLd.jsx';
import MotionEngine from '../components/MotionEngine.jsx';
import Preloader from '../components/Preloader.jsx';

export const metadata={metadataBase:new URL(site),title:{default:'Private Chauffeur Service NYC & Long Island | All Comfort Limousine',template:'%s | All Comfort Limousine'},description:'Private chauffeur service in New York City and Long Island. Family-run since 2013. 12 vehicles from $80/hr with 24/7 live dispatch.',robots:{index:indexable,follow:indexable},applicationName:'All Comfort Limousine'};
export const viewport={width:'device-width',initialScale:1,themeColor:'#111315'};

export default function RootLayout({children}){
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link rel="dns-prefetch" href="https://maps.google.com"/>
        <link rel="dns-prefetch" href="https://allcomfortlimo.com"/>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"/>
      </head>
      <body>
        <JsonLd data={businessSchema}/>
        <Preloader/>
        {children}
        <MotionEngine/>
      </body>
    </html>
  );
}
