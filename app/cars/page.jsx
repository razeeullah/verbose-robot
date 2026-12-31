import InnerLayout from '../../components/InnerLayout.jsx';
import FleetCatalog from '../../components/FleetCatalog.jsx';
import JsonLd from '../../components/JsonLd.jsx';
import {pageMetadata,breadcrumbSchema} from '../../lib/seo.js';
export const metadata=pageMetadata('Luxury Limousine Fleet & Hourly Rates','Explore all twelve All Comfort chauffeur vehicles. Filter by group size, hourly rate and type, compare and estimate your private journey.','/cars/');
export default function Page(){return <><JsonLd data={breadcrumbSchema('Fleet','/cars/')}/><InnerLayout name="Fleet" wide><FleetCatalog/></InnerLayout></>}
