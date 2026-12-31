import CorporatePage from '../../components/CorporatePage.jsx';
import PrivateAviationPage from '../../components/PrivateAviationPage.jsx';
import {AboutPage,GalleryPage,ContactPage} from '../../components/CompanyPages.jsx';
import InnerLayout from '../../components/InnerLayout.jsx';
import ServicePage,{CarCard} from '../../components/ServicePage.jsx';
import JsonLd from '../../components/JsonLd.jsx';
import {business,services,fleet,cities,serviceSlugs,coreSlugs,slugOf,serviceSchema,breadcrumbSchema,pageMetadata,internalPath} from '../../lib/seo.js';
import {notFound} from 'next/navigation';
export const dynamicParams=false;
export function generateStaticParams(){return [...serviceSlugs,...coreSlugs].map(slug=>({slug}));}
const coreMeta={
 'who-we-are':['About All Comfort Limousine','Family-run luxury chauffeur service based in Floral Park, New York, in business since 2013.'],
 'cars':['Luxury Limousine Fleet & Hourly Rates','Compare the twelve published All Comfort vehicles, capacity and hourly rates.'],
 'gallery':['All Comfort Limousine Fleet Gallery','Explore official fleet photos and the signature starlight Escalade experience.'],
 'contact-us':['Contact All Comfort Limousine','Reach the All Comfort dispatch team for rides, vehicle requests and quotes.'],
 'cities-we-serve':['Chauffeur Service Destinations','Explore the twelve advertised All Comfort service markets and request a confirmed quote.']
};
export async function generateMetadata({params}){const {slug}=await params,s=services.find(x=>slugOf(x.url)===slug);const c=coreMeta[slug];return s?pageMetadata(s.name,s.description,'/'+slug+'/'):c?pageMetadata(c[0],c[1],'/'+slug+'/'):{}}
function Core({slug}){switch(slug){
 case 'who-we-are':return <AboutPage/>;
 case 'gallery':return <GalleryPage/>;
 case 'contact-us':return <ContactPage/>;
 case 'cities-we-serve':return <><div className="inner-hero"><p className="eyebrow">Destinations</p><h1>Chauffeur service beyond New York.</h1><p className="lead">All Comfort lists New York, Miami, Chicago and nine additional markets. Ask dispatch to confirm availability and local rates.</p><a className="button primary" href="tel:+16468399790">Request a quote</a></div><section className="inner-section"><div className="inner-links">{cities.map(c=><article className="inner-link" key={c.name}><b>{c.name}</b><p>{c.coverage}</p>{c.quote_required&&<p>Rate and vehicle by confirmed quote.</p>}</article>)}</div></section><p className="source-note">The New York hourly rates are not confirmed prices for other cities.</p></>;
 default:return null;
}}
export default async function Page({params}){const {slug}=await params,s=services.find(x=>slugOf(x.url)===slug),c=coreMeta[slug];if(!s&&!c)notFound();const name=s?s.name:c[0];return <><JsonLd data={breadcrumbSchema(name,'/'+slug+'/')}/>{s&&<JsonLd data={serviceSchema(s)}/>}<InnerLayout name={name}>{s?(slug==="corporate-travel"?<CorporatePage/>:s.category==="Private aviation"?<PrivateAviationPage service={s}/>:<ServicePage service={s}/>):<Core slug={slug}/>}</InnerLayout></>}
