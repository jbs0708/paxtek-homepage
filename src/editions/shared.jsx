import {useEffect,useRef,useState} from 'react'
import {ArrowRight,ArrowUpRight,Check,Copy,Globe2,LayoutGrid,Menu,X} from 'lucide-react'
import {address,email,phone} from '../data'
import {Link,usePage,labels,resource} from './navigation'
import {topics} from './routes'

export function Logo(){
  return <Link to="home" className="px-logo" aria-label="PAXTEK"><span className="wordmark"><img src={resource('/images/paxtek.png')} alt="PAXTEK"/></span></Link>
}
export function Language(){
  const {t,en,go}=usePage()
  return <button className="px-lang" aria-label={t('Switch to English','한국어로 전환')} onClick={()=>go(null,{lang:en?null:'en'},true)}><Globe2 size={17} strokeWidth={1.55}/>{en?'KO':'EN'}</button>
}
export function Compare(){
  const {t}=usePage()
  return <Link className="px-compare" to="/"><LayoutGrid size={15}/>{t('시안 비교','Compare designs')}</Link>
}
export function Overlay({title,close,children,kind=''}){
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current
    el.showModal()
    document.documentElement.classList.add('locked')
    return ()=>{el.close();document.documentElement.classList.remove('locked')}
  },[])
  const {t}=usePage()
  return <dialog ref={ref} className={'px-overlay '+kind} aria-label={title} onClick={e=>{if(e.target===ref.current)close()}} onCancel={close}>
    <div className="px-over-inner"><div className="px-over-title"><strong>{title}</strong><button onClick={close} aria-label={t('닫기','Close')}><X strokeWidth={1.6}/></button></div>{children}</div>
  </dialog>
}
export function MenuButton({order=topics,caption,className=''}){
  const {t,path,section}=usePage()
  const [open,set]=useState(false)
  const title=caption||t('전체 메뉴','Menu')
  useEffect(()=>set(false),[path])
  return <>
    <button className={'px-menu '+className} aria-label={title} aria-expanded={open} onClick={()=>set(true)}>{caption}<Menu strokeWidth={1.55} size={25}/></button>
    {open && <Overlay title={title} close={()=>set(false)} kind="px-drawer">
      <nav>{order.map(k=><Link to={k} key={k} onClick={()=>set(false)} aria-current={k===section?'page':undefined}>{t(labels[k])}<ArrowRight size={20}/></Link>)}</nav>
      <div className="px-drawer-end"><Compare/><Language/></div>
    </Overlay>}
  </>
}
export function Reach(){
  const {t,en}=usePage()
  const [copied,setCopied]=useState('')
  async function copy(){
    try{
      await navigator.clipboard.writeText(email)
      setCopied(t('복사됨','Copied'))
    }catch{setCopied(t('주소를 선택해 복사하세요.','Select address to copy.'))}
    setTimeout(()=>setCopied(''),2200)
  }
  return <address className="px-reach">
    <dl>
      <div><dt>{t('전화','Phone')}</dt><dd><a href={'tel:'+phone}>{en?'+82 55 355 7830':'055-355-7830'}</a></dd></div>
      <div><dt>{t('이메일','Email')}</dt><dd><a href={'mailto:'+email}>{email}</a><button onClick={copy} aria-label={t('메일 주소 복사','Copy email')}>{copied?<Check size={16}/>:<Copy size={16}/>}</button><small role="status">{copied}</small></dd></div>
      <div><dt>{t('본사·공장','Office & plant')}</dt><dd>{t(address)}<a className="px-map" href={(en?'https://www.google.com/maps/search/?api=1&query=':'https://map.naver.com/p/search/')+encodeURIComponent(address[0])} target="_blank" rel="noreferrer">{t('지도 보기','View map')}<ArrowUpRight size={15}/></a></dd></div>
    </dl>
  </address>
}
export function ProductInquiry({p}){
  const {t}=usePage()
  return <a className="px-inquire" href={'mailto:'+email+'?subject='+encodeURIComponent('[PAXTEK] '+p.model+' '+t('제품 문의','Product inquiry'))}>{t('이 제품 문의하기','Inquire about this product')}<ArrowUpRight size={18}/></a>
}
