import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, ArrowUp, X, Globe2, LayoutGrid, Menu, Files, Check, Mail, Phone, MapPin } from 'lucide-react'
import 'pretendard/dist/web/variable/pretendardvariable.css'
import '@fontsource-variable/space-grotesk'
import '@fontsource/barlow-condensed/latin-700.css'
import { Site, useSite } from './context'
import { orders, nav as defaultNav, email, phone, address, number, history, credentials } from './data'
import { designs, singlePage } from './designs'
import { Hero } from './heroes'
import { Section, ProductDialog } from './sections'
import { FlowMenu } from './customer'
import './base.css'
import './heroes.css'
import './sections.css'
import './stories.css'
import './customer.css'
import { isEdition } from './editions/navigation'
import { NewApp } from './editions/entry'
import { localPath, offlineDesign, originalHref, resource } from './urls'

const path = offlineDesign ? '/'+offlineDesign : localPath().replace(/\/index\.html$/, '').replace(/\/$/, '')
const {id:design, theme, productShowcase, story} = singlePage(path) || designs[0]
const nav = story==='flow' ? {
  ...defaultNav,
  plant: ['사업장 위치', 'Location'],
  support: ['고객지원', 'Customer support'],
  esg: ['ESG경영', defaultNav.esg[1]]
} : defaultNav
const flow=story==='flow'
const sections = story ? ['company','products','technology',flow?'support':'plant','esg'] : orders[theme-1]
// The cover introduces PAXTEK. Location stays in the tour and under Company in the menu.
const bodySections = flow ? ['products','technology','plant','support','esg'] : sections

// Keep real links for copying and opening in another tab, but scroll in place on a normal click.
function scrollToSection(event) {
  if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  const link=event.target.closest('a[href^="#"]')
  if(!link) return
  const target=document.getElementById(link.hash.slice(1))
  if(!target) return
  event.preventDefault()
  // Wait for the mobile menu to close before moving keyboard focus.
  requestAnimationFrame(()=>{
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView()
  })
}

function openSharedSection() {
  const target=document.getElementById(location.hash.slice(1))
  if(!target) return
  requestAnimationFrame(()=>{
    if(story==='flow' && location.hash==='#'+target.id) {
      const url=new URL(location.href)
      url.hash=''
      window.history.replaceState(window.history.state,'',url)
    }
    target.scrollIntoView({behavior:'instant'})
  })
}

function Brand({ home = false }) {
  const mark = <span className="wordmark"><img src={resource('/images/paxtek.png')} alt="PAXTEK" width="573" height="170" /></span>
  return home ? <a className="home" href="#top" aria-label="PAXTEK Home">{mark}</a> : mark
}

function Language() {
  const {en, setEn} = useSite()
  return <button className="lang" type="button" aria-label={en ? '한국어로 전환' : 'Switch to English'} onClick={() => setEn(!en)}>
    <Globe2 size={17} strokeWidth={1.65}/><span>{en ? 'KO' : 'EN'}</span>
  </button>
}

function Header() {
  const {t, open} = useSite()
  const [stuck,setStuck] = useState(false)
  useEffect(() => {
    function scroll() { setStuck(scrollY > 32) }
    scroll()
    window.addEventListener('scroll', scroll, {passive:true})
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  return <header className={'mast' + (stuck ? ' stuck' : '')}>
    <div className="mast-inner">
      <Brand home />
      <nav aria-label={t('주요 메뉴','Main navigation')}>
        {flow?<FlowMenu items={sections}/>:sections.map(id => <a key={id} href={'#'+id}>{t(nav[id])}</a>)}
      </nav>
      <div className="tools">
        <Language/>
        <a className="contact-link" href="#contact">{t(nav.contact)}<ArrowUpRight size={17} /></a>
        <button className="menu-opener" aria-haspopup="dialog" aria-label={t('전체 메뉴','Menu')} onClick={()=>open('menu')}><Menu size={26} strokeWidth={1.6}/></button>
      </div>
    </div>
  </header>
}

function CompareLink() {
  const {t,en} = useSite()
  return <a className="compare" href={originalHref(null,en)}><LayoutGrid size={16}/>{t('시안 비교','Compare designs')}</a>
}

function Contact() {
  const { t, en } = useSite()
  const [copied,setCopied] = useState(false)
  const [fallback,setFallback] = useState(false)
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(()=>setCopied(false),1800)
    } catch { setFallback(true) }
  }
  return <footer id="contact">
    <div className="wrap">
      <div className="outreach">
        <div>
          <div className="eyebrow">Contact us</div>
          <h2>{t('제품 및 기술 문의','Talk to our team')}</h2>
          <p>{t('장비 종류와 필요한 압력, 유량을 알려주시면 알맞은 밸브를 안내해 드립니다.','Tell us your machine type, pressure and flow requirements. We’ll help you select a valve.')}</p>
        </div>
        <div className="details">
          <div><a href={'mailto:'+email}><Mail/>{email}</a><button className="copy" onClick={copyAddress} aria-label={t('이메일 주소 복사','Copy email address')}>{copied ? <Check size={17}/> : <Files size={17}/>}</button>
          <span role="status">{copied && t('복사됨','Copied')}{fallback && t('주소를 선택해 복사하세요','Select to copy')}</span></div>
          <a href={'tel:'+phone}><Phone/>{en?'+82 55 355 7830':'055-355-7830'}</a>
          <a className="address" target="_blank" rel="noreferrer" href={(en ? 'https://www.google.com/maps/search/?api=1&query=' : 'https://map.naver.com/p/search/') + encodeURIComponent(address[0])}><MapPin/>{t(address)}<ArrowUpRight size={17}/></a>
        </div>
      </div>
      <div className="footer-bar">
        <Brand home/>
        <span>© PAXTEK. All rights reserved.</span>
        <CompareLink/>
        <a href="#top" className="back-top" aria-label={t('맨 위로','Back to top')}><ArrowUp size={19}/></a>
      </div>
    </div>
  </footer>
}

function Dialog({modal,close}) {
  const {t} = useSite()
  const ref=useRef(null)
  useEffect(()=>{
    const el=ref.current
    el.showModal()
    document.documentElement.classList.add('locked')
    return () => {
      el.close()
      document.documentElement.classList.remove('locked')
    }
  },[])
  const {kind,item,initialView} = modal
  const titles={
    menu:t('전체 메뉴','Menu'),
    history:t('회사 연혁','Company history'), credentials:t('인증과 특허','Certifications & patents'),
    product:item?.model
  }
  return <dialog ref={ref} aria-label={titles[kind]} className={'dialog dialog-'+kind} onClick={e=>{if(e.target===ref.current) close()}} onCancel={close}>
    <div className="dialog-pad">
      <div className="dialog-top">
        {kind==='menu' ? <Brand/> : <h2>{titles[kind]}</h2>}
        <button className="close" aria-label={t('닫기','Close')} onClick={close}><X size={24} strokeWidth={1.6}/></button>
      </div>
      {kind==='menu' && <>
        <nav>{flow?<FlowMenu items={[...sections,'contact']} mobile/>:
          [...sections,'contact'].map((id,i)=><a key={id} href={'#'+id} onClick={close}><small>{number(i+1)}</small>{t(nav[id])}<ArrowDown/></a>)}</nav>
        <div className="menu-end"><Language/><CompareLink/></div>
      </>}
      {kind==='product' && <ProductDialog item={item} initialView={initialView}/>}
      {kind==='history' && <ol className="records">{history.map(([y,k,e])=><li key={y}><b>{y}</b><span>{t(k,e)}</span></li>)}</ol>}
      {kind==='credentials' && <ul className="records">{credentials.map(([id,k,e])=><li key={id}><b>{id}</b><span>{t(k,e)}</span></li>)}</ul>}
    </div>
  </dialog>
}

function App() {
  const [en, setEn] = useState(()=>new URLSearchParams(location.search).get('lang')==='en')
  const [modal,setModal]=useState(null)
  const [supportTopic,selectSupport]=useState('news')
  const t=(a,b)=>Array.isArray(a)?a[+en]:en && b!==undefined?b:a
  const open=(kind,item,initialView=0)=>setModal({kind,item,initialView})
  const close=()=>setModal(null)
  useEffect(()=>{
    const url = new URL(location.href)
    url.searchParams.delete('compare')
    if(en) url.searchParams.set('lang','en')
    else url.searchParams.delete('lang')
    window.history.replaceState(null,'',url)
    document.documentElement.lang = en ? 'en' : 'ko'
    document.title = en ? 'PAXTEK | Hydraulic Solutions' : '팍스텍㈜ | 유압 솔루션 전문기업'
  },[en])
  useEffect(()=>{
    openSharedSection()
    if(story==='flow') window.addEventListener('hashchange',openSharedSection)
    const io = new IntersectionObserver(entries=>{
      for (const e of entries) if(e.isIntersecting){
        e.target.classList.add('in-view')
        io.unobserve(e.target)
      }
    },{rootMargin:'0px 0px 20px'})
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el))
    return ()=>{
      io.disconnect()
      window.removeEventListener('hashchange',openSharedSection)
    }
  },[])
  return <Site.Provider value={{design:theme,productShowcase,story,nav,t,en,setEn,open,close,supportTopic,selectSupport}}>
    <div id="top" className={'site theme-'+theme+(story?' story story-'+story:'')} data-design={design}
      onClick={story==='flow'?scrollToSection:undefined}>
      <a href="#main" className="skip">{t('본문 바로가기','Skip to content')}</a>
      <Header/>
      <main id="main">
        <Hero/>
        {bodySections.map(id=><Section id={id} key={id}/>)}
      </main>
      <Contact/>
      {modal && <Dialog key={modal.kind} modal={modal} close={close}/>}
    </div>
  </Site.Provider>
}

createRoot(document.getElementById('root')).render(isEdition ? <NewApp/> : <App/>)
