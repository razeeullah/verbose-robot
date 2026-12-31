import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
export default function InnerLayout({name,children,wide=false,hero=false}){return <><a className="skip" href="#main">Skip to content</a><SiteHeader/><main id="main" className={'inner-page'+(wide?' wide-page':'')+(hero?' integrated-hero':'')}><p className="crumb"><a href="/">Home</a> / {name}</p>{children}</main><SiteFooter/></>}
