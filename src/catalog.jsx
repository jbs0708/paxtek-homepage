import { useState } from 'react'
import { ArrowUpRight, ArrowRight, Search, X, Plus, Minus, Download, Mail } from 'lucide-react'
import { email, categories, number, photo, products, viewLabels } from './data'
import { useSite } from './context'
import { resource } from './urls'

const display=6
export function Catalog(){
  const {t,open,design,productShowcase}=useSite()
  const afterShowcase=design===2 || productShowcase
  const [cat,setCat]=useState(0)
  const [search,setSearch]=useState('')
  const [expanded,setExpanded]=useState(false)
  const [focus,setFocus]=useState(products[0])
  const query=search.trim().toLowerCase().replaceAll(' ','')
  const found=products.filter(item=>(!cat || cat===item.cat) && [item.model,...item.name,item.family].join(' ').toLowerCase().replaceAll(' ','').includes(query))
  const all=expanded || query || cat
  const preview=found.includes(focus)?focus:found[0]
  const shown=all?found:found.slice(0,display)
  function filter(i){
    setCat(i)
    setExpanded(false)
  }
  const compact=design===3 || design===5
  return <div className="wrap">
    <div className="catalog-title">
      <div className="section-heading">
        <div className="eyebrow">Products</div>
        <h2>{afterShowcase?t('전체 제품','All products'):t('제품소개','Our valves')}</h2>
      </div>
      <label className="search">
        <Search size={20}/>
        <input aria-label={t('제품 검색','Search products')} placeholder={t('제품명 또는 모델명 검색','Find a product or model')} value={search} onChange={e=>setSearch(e.target.value)} />
        {search && <button aria-label={t('검색어 지우기','Clear search')} onClick={()=>setSearch('')}><X size={18}/></button>}
      </label>
    </div>
    <div className="filters">
      {categories.map((group,i)=><button key={i} onClick={()=>filter(i)} aria-pressed={cat===i}>{t(group)}</button>)}
    </div>
    <div className={compact?'compact-catalog':'card-catalog'}>
      {compact && preview && <div className="product-preview">
        <img src={photo(preview.id)} key={preview.id} alt={preview.model} loading="lazy" />
      </div>}
      {shown.length>0 ?
        <div className="product-list">
          {shown.map((item,i)=><button className={'product-item'+(compact && preview?.id===item.id?' current':'')} key={item.id}
            onMouseEnter={compact?()=>setFocus(item):undefined}
            onFocus={compact?()=>setFocus(item):undefined}
            onClick={()=>open('product',item)}>
            <span className="tile-code">{compact?number(i+1):item.family}</span>
            <span className="tile-img"><img loading="lazy" src={photo(item.id)} alt=""/></span>
            <span className="tile-info"><b>{item.model}</b><span>{t(item.name)}</span></span>
            <span className="tile-arrow"><ArrowUpRight size={21}/></span>
          </button>)}
        </div> :
        <div className="empty" role="status">
          <p>{t('조건에 맞는 제품이 없습니다.','No products match your search.')}</p>
          <button onClick={()=>{setSearch('');filter(0)}}>{t('전체 제품 보기','Show all products')}<ArrowRight size={17}/></button>
        </div>
      }
    </div>
    {!cat && !query && found.length>display && <div className="more">
      <button className="outline" aria-expanded={expanded} onClick={()=>{
        if(expanded) document.getElementById(productShowcase?'catalog':'products').scrollIntoView()
        setExpanded(v=>!v)
      }}>{expanded?t('간략히 보기','Show less'):t('제품 전체 보기','Show all products')}{expanded?<Minus size={18}/>:<Plus size={18}/>}</button>
    </div>}
  </div>
}

export function ProductDialog({item,initialView=0}){
  const {t}=useSite()
  const [view,setView]=useState(initialView)
  const [zoom,setZoom]=useState(false)
  const delivery=t('제품 문의','Product inquiry')
  return <div className={'modal-product'+(zoom?' zoomed':'')}>
    <div className="product-gallery">
      <button className="gallery-photo" onClick={()=>setZoom(v=>!v)} aria-label={zoom?t('축소','Zoom out'):t('확대','Zoom in')}>
        <span className="gallery-scroll" key={view}>
          <img src={photo(item.views[view])} alt={item.model+' '+t((item.labels||viewLabels)[view])}/>
        </span>
        {zoom?<Minus/>:<Plus/>}
      </button>
      {item.views.length>1 && <div className="views">{item.views.map((id,i)=><button key={id} onClick={()=>setView(i)} aria-pressed={view===i}>{t((item.labels||viewLabels)[i])}</button>)}</div>}
    </div>
    <div className="product-copy">
      <div className="eyebrow">{item.family}</div>
      <h3>{t(item.name)}</h3>
      <p>{t(item.desc)}</p>
      {item.specs && <dl>{item.specs.map(([k,v])=><div key={t(k)}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>}
      <a href={'mailto:'+email+'?subject='+encodeURIComponent('[PAXTEK] '+item.model+' '+delivery)} className="cta">{delivery}<Mail size={18}/></a>
      {item.file && <a className="outline" href={resource('/docs/'+item.file+'.pptx')} download={'PAXTEK-'+item.model+'.pptx'}>{t('카탈로그','Catalog')} <small>PPTX</small><Download size={17}/></a>}
    </div>
  </div>
}
