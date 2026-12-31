import fs from 'node:fs';
import path from 'node:path';
const data=JSON.parse(fs.readFileSync('lib/site-data.json','utf8'));
const fleet=JSON.parse(fs.readFileSync('lib/fleet-data.json','utf8'));
const expected=[...new Set(['/',...data.services.map(s=>new URL(s.url).pathname),'/who-we-are/','/cars/','/gallery/','/contact-us/','/cities-we-serve/','/category/blog/','/services/','/ride-estimator/','/ride-options/','/compare/','/faq/','/trip-planner/','/privacy-policy/','/terms/','/cancellation-policy/',...fleet.map(v=>'/cars/'+v.id+'/')])];
const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
const sitemapPaths=new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
const errors=[];
for(const p of expected){
 const f=path.join('out',p.replace(/^\//,''),'index.html');
 if(!fs.existsSync(f)){errors.push('Missing route '+p);continue}
 const html=fs.readFileSync(f,'utf8');
 if((html.match(/<h1[\s>]/g)||[]).length!==1)errors.push('Expected one H1 '+p);
 if(!/rel="canonical"/.test(html))errors.push('Missing canonical '+p);
 if(!sitemapPaths.has(p))errors.push('Missing sitemap path '+p);
 if(!/application\/ld\+json/.test(html))errors.push('Missing JSON-LD '+p);
 for(const [,href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"/][^"]*|\/)"/g)){
  const target=href.split(/[?#]/)[0];
  if(target&&!fs.existsSync(path.join('out',target))&&!fs.existsSync(path.join('out',target,'index.html')))errors.push('Broken link '+p+' -> '+target);
 }
}
if(sitemapPaths.size!==expected.length)errors.push('Sitemap route count mismatch: '+sitemapPaths.size+' vs '+expected.length);
for(const v of fleet)if(!fs.existsSync(path.join('out',v.photo)))errors.push('Missing vehicle image '+v.name);
if(errors.length){console.error([...new Set(errors)]);process.exit(1)}
console.log('Verified '+expected.length+' unique prerendered routes, sitemap entries, H1, canonical, JSON-LD, local links and '+fleet.length+' bundled fleet images.');
