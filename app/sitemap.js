import {site,serviceSlugs,coreSlugs,additionalPaths} from '../lib/seo.js';
import {vehicles,vehicleURL} from '../lib/vehicles.js';
export const dynamic='force-static';
export default function sitemap(){return ['/',...serviceSlugs.map(s=>'/'+s+'/'),...coreSlugs.map(s=>'/'+s+'/'),'/category/blog/',...additionalPaths,...vehicles.map(vehicleURL)].map(path=>({url:site+path}));}
