import data from './site-data.json';
export const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allcomfortlimo.com').replace(/\/$/,'');
export const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';
export const slugOf = value => new URL(value).pathname.replace(/^\/+|\/+$/g,'');
export const internalPath = url => '/' + slugOf(url) + '/';
export const business = data.business;
export const services = data.services;
export const fleet = data.fleet;
export const cities = data.cities;
export const posts = data.blog_inventory;
export const coreSlugs = ['who-we-are','gallery','contact-us','cities-we-serve'];
export const serviceSlugs = services.map(s => slugOf(s.url));
export function pageMetadata(title,description,path='/'){
 const canonical=site+path;
 return {title,description,alternates:{canonical},robots:{index:indexable,follow:indexable},openGraph:{title,description,url:canonical,siteName:'All Comfort Limousine',type:'website',locale:'en_US',images:[{url:site+'/images/hero-profile.webp',width:1672,height:941,alt:'All Comfort Limousine Cadillac Escalade in New York'}]},twitter:{card:'summary_large_image',title,description,images:[site+'/images/hero-profile.webp']}};
}
export const businessSchema={
 '@context':'https://schema.org','@type':'LocalBusiness','@id':site+'/#business',name:'All Comfort Limousine',url:site,telephone:'+1-646-839-9790',email:business.email,address:{'@type':'PostalAddress',streetAddress:'130 Charles Street',addressLocality:'Floral Park',addressRegion:'NY',postalCode:'11001',addressCountry:'US'},foundingDate:'2013',areaServed:[{'@type':'City',name:'New York'},{'@type':'AdministrativeArea',name:'Long Island'},{'@type':'State',name:'New Jersey'},{'@type':'State',name:'Connecticut'}],openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'00:00',closes:'23:59'}],logo:site+'/images/brand/icon-512.png',image:site+'/images/fleet-assets/photo-0.webp'
};
export const serviceSchema=s=>({'@context':'https://schema.org','@type':'Service',name:s.name,serviceType:s.name,description:s.description,provider:{'@id':site+'/#business'},url:site+internalPath(s.url)});
export const breadcrumbSchema=(name,path)=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:site+'/'},{'@type':'ListItem',position:2,name,item:site+path}]});

export const additionalPaths=["/cars/","/compare/","/ride-estimator/","/trip-planner/","/ride-options/","/services/","/faq/"];
