import InnerLayout from '../../components/InnerLayout.jsx';
import ServiceDirectory from '../../components/ServiceDirectory.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('All Chauffeur & Limousine Services','Browse 28 All Comfort services across airport transfers, business transportation, weddings, regional rides and other cities.','/services/');
export default function Page(){return <InnerLayout name="Services"><div className="inner-hero"><p className="eyebrow">Every kind of journey</p><h1>Wherever life takes you.</h1><p className="lead">Explore all All Comfort chauffeur service routes, from airport transportation to weddings, business travel and special events.</p></div><ServiceDirectory/></InnerLayout>}
