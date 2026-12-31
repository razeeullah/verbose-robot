import InnerLayout from '../../components/InnerLayout.jsx';
import FleetCatalog from '../../components/FleetCatalog.jsx';
import JsonLd from '../../components/JsonLd.jsx';
import {pageMetadata,breadcrumbSchema} from '../../lib/seo.js';
export const metadata=pageMetadata('Fleet & Hourly Rates','Browse all twelve All Comfort vehicles from $80/hr to $450/hr across NYC and Long Island. GMC Denali $105/hr.','/cars/');
export default function Page(){return <><JsonLd data={breadcrumbSchema('Fleet','/cars/')}/><InnerLayout name="Fleet" wide><FleetCatalog/></InnerLayout></>}
