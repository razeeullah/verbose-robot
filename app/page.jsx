import HomeMarkup from '../components/HomeMarkup.jsx';
import HomeInteractions from '../components/HomeInteractions.jsx';
import HolidayPopup from '../components/HolidayPopup.jsx';
import {pageMetadata} from '../lib/seo.js';
import './home.css';
export const metadata=pageMetadata('Luxury Limo Service NYC & Long Island | All Comfort Limousine','All Comfort Limousine offers 24/7 private chauffeur service, airport transfers, corporate travel, weddings and a twelve-vehicle luxury fleet from $80/hr. View rates and reserve online.','/');
export const viewport={width:'device-width',initialScale:1,themeColor:'#0d221b'};
export default function Home(){return <div className="acl-home"><HomeMarkup/><HomeInteractions/><HolidayPopup/></div>}
