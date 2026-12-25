import {useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Search,Download,LayoutGrid,List,Maximize2,X} from 'lucide-react'
import {products,categories,viewLabels,number} from '../data'
import {img,Link,usePage,resource} from './navigation'
import {Overlay,ProductInquiry} from './shared'

export function useCatalog(){
  const {params}=usePage()
  const category=Number(params.get('cat'))||0
  const search=params.get('q')||''
  const rows=params.get('view')==='list'
  const normalize=s=>s.toLowerCase().replace(/[\s-]/g,'')
  const items=products.filter(p=>(!category||p.cat===category) && normalize([p.model,p.family,...p.name].join(' ')).includes(normalize(search)))
  return {category,search,rows,items,query:Object.fromEntries(params)}
}
export function Categories({sidebar=false}){
  const {t,section,product,params}=usePage()
  const {category}=useCatalog()
  return <nav className={sidebar?'px-cats side-cats':'px-cats'} aria-label={t('제품 분류','Product categories')}>
    {categories.map((name,i)=><Link key={i} to="products" query={{cat:i||null,view:params.get('view')}} aria-current={section==='products'&&(product?product.cat:category)===i?'page':undefined}>
      {i===0?t('전체 제품','All products'):t(name)}
      {sidebar && <small>{number(products.filter(p=>!i||p.cat===i).length)}</small>}
    </Link>)}
  </nav>
}
function SearchLine(){
  const {params,go,t}=usePage()
  const value=params.get('q')||''
  function set(v){go(null,{q:v},true)}
  return <div className="px-search">
    <Search size={19} strokeWidth={1.6}/>
    <input type="text" value={value} aria-label={t('제품 검색','Search products')} placeholder={t('제품명 또는 모델명 검색','Find a product or model')} onChange={e=>set(e.target.value)}/>
    {value&&<button aria-label={t('지우기','Clear')} onClick={()=>set('')}><X size={17}/></button>}
  </div>
}
function Gallery({item}){
  const {t}=usePage()
  const [view,setView]=useState(0)
  const [zoom,setZoom]=useState(false)
  const title=t((item.labels||viewLabels)[view])
  const source=img(item.views[view])
  return <div className="px-gallery">
    <button className="px-main-image" onClick={()=>setZoom(true)} aria-label={t('확대 보기','Enlarge image')}>
      <img src={source} alt={item.model+' '+title} key={source}/><Maximize2 size={21}/>
    </button>
    {item.views.length>1 && <div className="px-views">
      {item.views.map((src,i)=><button key={src} aria-pressed={view===i} onClick={()=>setView(i)}>{t((item.labels||viewLabels)[i])}</button>)}
    </div>}
    {zoom&&<Overlay title={item.model+' / '+title} close={()=>setZoom(false)} kind="px-enlarge">
      <div className="px-large-image"><img src={source} alt={title}/></div>
    </Overlay>}
  </div>
}
export function ProductPage(){
  const {product:p,t}=usePage()
  const {items,query}=useCatalog()
  const range=items.includes(p)?items:products
  const pos=range.indexOf(p)
  return <article className="px-detail">
    <Link to="products" query={query} className="px-back"><ArrowLeft size={17}/>{t('제품 목록','Product list')}</Link>
    <div className="px-part-body">
      <Gallery item={p}/>
      <div className="px-part-info">
        <span>{t(p.name)}</span><h1>{p.model}</h1><p>{t(p.desc)}</p>
        {p.specs&&<dl className="px-specs">{p.specs.map(([k,v])=><div key={t(k)}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>}
        {p.file&&<a className="px-doc" href={resource('/docs/'+p.file+'.pptx')} download={'PAXTEK-'+p.model+'.pptx'}><span>{t('영문 카탈로그','Product catalog')}</span><small>PPTX</small><Download size={18}/></a>}
        <ProductInquiry p={p}/>
      </div>
    </div>
    {range.length>1&&<div className="px-neighbours">{[-1,1].map(d=>{
      const other=range[(pos+d+range.length)%range.length]
      return <Link key={d} to={'products/'+other.id} query={query}>{d<0&&<ArrowLeft size={17}/>}{other.model}{d>0&&<ArrowRight size={17}/>}</Link>
    })}</div>}
  </article>
}
export function Parts(){
  const {id,t,product,go}=usePage()
  const {rows,items,query}=useCatalog()
  if(product)return <ProductPage key={product.id}/>
  const table=id===10 || id===9 || (id===8&&rows)
  return <div className="px-parts">
    <div className="px-parts-bar">
      <Categories/>
      {id===8&&<span className="px-found" role="status">{t('총 '+items.length+'개 제품',items.length+' products')}</span>}
      <SearchLine/>
      {id===8&&<div className="px-layouts">
        <button onClick={()=>go(null,{view:null},true)} aria-pressed={!rows} aria-label={t('사진으로 보기','Grid view')}><LayoutGrid size={20}/></button>
        <button onClick={()=>go(null,{view:'list'},true)} aria-pressed={rows} aria-label={t('목록으로 보기','List view')}><List size={21}/></button>
      </div>}
    </div>
    <div className={'px-results '+(table?'px-list':'px-grid')}>
      {items.map(p=><Link to={'products/'+p.id} query={query} key={p.id} className="px-model">
        <div className="px-model-pic"><img src={img(p.id)} alt=""/></div>
        <div className="px-model-title"><strong>{p.model}</strong><span>{t(p.name)}</span></div>
        {table&&<div className="px-model-meta">{p.specs?p.specs.slice(0,2).map(([k,v])=><span key={t(k)}><small>{t(k)}</small>{t(v)}</span>):p.family}</div>}
        <ArrowUpRight size={20} strokeWidth={1.6}/>
      </Link>)}
      {!table&&items.length>0&&<Link className="px-selection" to="contact">
        <strong>{t('제품 선정 상담','Product selection support')}</strong>
        <span>{t('적용 장비와 사양을 알려 주세요.','Tell us about your machine and its requirements.')}</span>
        <ArrowRight size={22}/>
      </Link>}
    </div>
    {!items.length&&<div className="px-empty">{t('검색 조건에 맞는 제품이 없습니다.','No products match your search.')}
      <Link to="products">{t('전체 제품 보기','Show all products')} <ArrowRight size={16}/></Link></div>}
  </div>
}
