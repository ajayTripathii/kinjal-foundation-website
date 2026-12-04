import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { GALLERY_IMAGES } from '../../data/siteData';
import './GalleryPage.css';
export default function GalleryPage({mode='images'}) {
 const [selected,setSelected]=useState(null);
 const videos=mode==='videos';
 return <main className="gallery-page"><PageBanner title={videos?'Our Videos':'Our Gallery'} subtitle={videos?'Inspiring Moments & Stories':'Moments of Hope & Support'} breadcrumbs={[{label:'Home',path:'/'},{label:videos?'Video Gallery':'Images Gallery'}]}/>
 <section className="gallery-section"><div className="container"><div className="kb-gallery-intro"><span className="section-eyebrow">{videos?'Our Videos':'Our Gallery'}</span><h2 className="section-heading">{videos?'Inspiring Moments & Stories':'Moments of Hope & Support'}</h2><p>{videos?'Watch our mission in action and see how your support changes lives, spreads happiness, and creates hope for families and children.':'Together we create smiles, spread happiness, and build a better future for children and families through love and support.'}</p></div>
 {videos ? <div className="kb-video-empty"><i className="las la-video"/><p>Video stories will be added here.</p></div> : <div className="kb-gallery-grid">{GALLERY_IMAGES.slice(0,6).map((item)=><button type="button" className="kb-gallery-item" key={item.id} onClick={()=>setSelected(item)}><img src={item.src} alt={item.title}/><span className="kb-gallery-zoom"><i className="las la-search-plus"/></span></button>)}</div>}
 </div></section>{selected&&<div className="kb-lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button aria-label="Close image" onClick={()=>setSelected(null)}>×</button><img src={selected.src.replace("/img/web/","/img/hd/")} alt={selected.title}/></div>}</main>
}
