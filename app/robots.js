import {site,indexable} from '../lib/seo.js';
export const dynamic='force-static';
export default function robots(){return indexable?{rules:{userAgent:'*',allow:'/'},sitemap:site+'/sitemap.xml'}:{rules:{userAgent:'*',disallow:'/'}};}
