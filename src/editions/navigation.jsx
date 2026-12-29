import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { nav, byId } from '../data'
import { editions, topics } from './routes'
import { localPath, offline, offlineDesign, resource, route } from '../urls'
import { singlePage } from '../designs'
export {resource} from '../urls'

export const labels = {
  ...nav, home:['홈','Home'], company:['회사 소개','Company'], products:['제품 소개','Products'],
  technology:['생산과 품질','Manufacturing'], library:['자료실','Downloads']
}
export const img = name => resource('/images/'+name+'.webp')
const current=()=>offline ? location.hash.slice(1)||'/'+location.search : localPath()+location.search
export const isEdition=offline ? !offlineDesign : !singlePage(localPath().replace(/\/index\.html$/,'').replace(/\/$/,''))

const Pages=createContext(null)
export const usePage=()=>useContext(Pages)

export function Navigation({children}){
  const [address,setAddress]=useState(current)
  const url=new URL(address,'http://localhost')
  const path=url.pathname.replace(/\/index\.html$/,'').replace(/\/$/,'')||'/'
  const [,id,key,slug]=path.split('/')
  const edition=editions.find(e=>String(e.id)===id)
  const section=[...topics,'library'].includes(key) ? key : id==='8'?'products':'home'
  const product=section==='products' && byId(slug)
  const params=url.searchParams
  const category=params.get('cat')
  const en=params.get('lang')==='en'
  const t=(ko,eng)=>Array.isArray(ko)?ko[Number(en)]:(en?(eng??ko):ko)
  function href(to,changes={}){
    const target=to==null?path:to.startsWith('/')?to:'/'+id+(to==='home'?'':'/'+to)
    const next=to==null?new URLSearchParams(params):new URLSearchParams()
    if(en) next.set('lang','en')
    for(const [k,v] of Object.entries(changes)){
      if(v===''||v==null) next.delete(k)
      else next.set(k,v)
    }
    return (offline?'#'+target:route(target))+(next.size?'?'+next.toString():'')
  }
  function go(to,changes,replace=false){
    const next=href(to,changes)
    if(next===(offline?location.hash:location.pathname+location.search)) return
    window.history[replace?'replaceState':'pushState'](null,'',next)
    setAddress(current())
  }
  useEffect(()=>{
    const pop=()=>setAddress(current())
    window.addEventListener('popstate',pop)
    window.addEventListener('hashchange',pop)
    return ()=>{window.removeEventListener('popstate',pop);window.removeEventListener('hashchange',pop)}
  },[])
  useLayoutEffect(()=>{
    document.documentElement.lang=en?'en':'ko'
    const theme={8:'#f3f3ef',9:'#f8f5ed',10:'#101315'}[id]||'#ffffff'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme)
    document.title=edition? (product?.model || t(section==='home'?edition.label:labels[section]))+' | PAXTEK' : t('팍스텍 홈페이지 시안','PAXTEK design review')
  },[en,path])
  useLayoutEffect(()=>{
    window.scrollTo({top:0,behavior:'instant'})
    document.querySelector('.px-page main')?.focus({preventScroll:true})
  },[path,category])
  return <Pages.Provider value={{id:Number(id),edition,section,product,path,params,en,t,go,href}}>
    {children}
  </Pages.Provider>
}
export function Link({to,query,children,onClick,...props}){
  const {go,href}=usePage()
  return <a {...props} href={href(to,query)} onClick={e=>{
    onClick?.(e)
    if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button!==0) return
    e.preventDefault()
    go(to,query)
  }}>{children}</a>
}
