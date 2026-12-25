// Vite supplies the repository prefix on Pages. Local development uses '/'.
const base=import.meta.env?.BASE_URL || '/'
export const offline=typeof location!=='undefined' && location.protocol==='file:'
export const localPath=()=>'/'+location.pathname.slice(base.length)
export const offlineDesign=offline ? new URLSearchParams(location.search).get('design') : null

export function route(path){
  const relative=path.replace(/^\/+/,'')
  return base+relative+(base!=='/' && relative && !relative.endsWith('/') ? '/' : '')
}

// The original one-page layouts use the URL fragment for their section links.
// File copies select these layouts by query, leaving their fragment available.
export function originalHref(id,en){
  const query=new URLSearchParams()
  if(offline && id)query.set('design',id)
  if(en)query.set('lang','en')
  const path=offline?location.pathname:route(id?String(id):'')
  return path+(query.size?'?'+query:'')
}

const files=new Map()
export function resource(path){
  if(!offline)return base+path.replace(/^\/+/,'')
  const asset=window.__PAX_FILES__?.[path]
  if(!asset)return path
  if(!files.has(path)){
    const [type,encoded]=asset
    const raw=atob(encoded), bytes=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
    files.set(path,URL.createObjectURL(new Blob([bytes],{type})))
  }
  return files.get(path)
}
