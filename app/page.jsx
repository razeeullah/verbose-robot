import HomeMarkup from '../components/HomeMarkup.jsx';
import HomeInteractions from '../components/HomeInteractions.jsx';
import {pageMetadata} from '../lib/seo.js';
import './home.css';
export const metadata=pageMetadata('Private Chauffeur Service NYC & Long Island | All Comfort Limousine','Family-run since 2013. 12 vehicles from $80/hr. JFK, LGA, EWR and private FBO pickups with 24/7 live dispatch.','/');
export const viewport={width:'device-width',initialScale:1,themeColor:'#0d221b'};
export default function Home(){return <div className="acl-home"><HomeMarkup/><HomeInteractions/></div>}
