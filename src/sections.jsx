import {useEffect, useState} from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, MapPin, Plus, Minus, Factory, Leaf, HeartHandshake, Scale, BadgeCheck, Microscope, Lightbulb, FileText } from 'lucide-react'
import {useSite} from './context'
import {resource} from './urls'
import {Catalog} from './catalog'
import {ProductShowcase} from './heroes'
import {CustomerSupport} from './customer'
import {address, processSteps, esg, number, photo} from './data'
export {ProductDialog} from './catalog'

function Facts(){
  const {t}=useSite()
  const rows=[['2000',t('설립 연도','Year established')],['24',t('머시닝센터','Machining centers')],['5',t('CNC 선반','CNC lathes')],['6',t('성능 시험기','Test benches')]]
  return <dl className="facts">
    {rows.map(([value,label],i)=><div key={value}><dt>{label}</dt><dd>{value}{i!==0&& <small>{t('대','')}</small>}</dd></div>)}
  </dl>
}

function CompanyLinks(){
  const {t,open}=useSite()
  return <div className="button-row">
    <button className="text-link" onClick={()=>open('history')}>{t('회사 연혁','Our history')}<ArrowUpRight size={18}/></button>
    <button className="text-link" onClick={()=>open('credentials')}>{t('인증과 특허','Certifications & patents')}<ArrowUpRight size={18}/></button>
  </div>
}

function Company(){
  const {t,design,story}=useSite()
  if(story==='valve')return <div className="wrap">
    <div className="company-grid">
      <div className="section-heading">
        <div className="eyebrow">About PAXTEK</div>
        <h2>{t('장비의 움직임에 맞춰\n밸브를 설계합니다','Valves designed for\nthe way machines move')}</h2>
        <p>{t('팍스텍은 2000년 설립한 유압 밸브 전문기업입니다. 트럭 크레인이 무거운 짐을 들어 올리고 부드럽게 내려놓을 수 있도록, 장비의 동작에 맞춰 작동유의 방향과 유량을 조절하는 밸브를 만듭니다.','Founded in 2000, PAXTEK specializes in hydraulic valves. When a truck crane lifts a heavy load and gently lowers it into place, our valves control the direction and flow of the oil driving that motion.')}</p>
        <CompanyLinks/>
        <a className="cta" href="#products">{t('제품 살펴보기','Explore products')}<ArrowDown size={18}/></a>
      </div>
      <figure><img loading="lazy" src={photo('mct')} alt={t('팍스텍의 밸브 가공 설비','Machining equipment at PAXTEK')}/></figure>
    </div>
  </div>
  return <div className="wrap">
    <div className="company-grid">
      <div className="section-heading">
        <div className="eyebrow">About PAXTEK</div>
        <h2>{t('밀양에서 만드는\n정밀 유압 밸브','Precision valves,\nmade in Miryang')}</h2>
        <p>{t('팍스텍은 2000년 설립 이래 건설기계와 특장차에 쓰이는 유압 부품을 개발해 왔습니다. 경남 밀양 사업장에 설계부터 가공, 측정, 조립, 성능 시험까지 필요한 설비를 갖추고 있습니다.','Since 2000, PAXTEK has developed hydraulic components for construction machinery and special-purpose vehicles. Our Miryang site brings design, machining, metrology, assembly and testing together.')}</p>
        <CompanyLinks/>
      </div>
      <figure><img loading="lazy" src={photo('building')} width="772" height="374" alt={t('팍스텍 밀양 공장 전경','Exterior of the Miryang plant')}/><figcaption><Factory size={15}/>{t('팍스텍 밀양 본사·공장','Miryang headquarters and plant')}</figcaption></figure>
    </div>
    {design!==3 && <Facts/>}
  </div>
}

function Plant(){
  const {t,en,story}=useSite()
  const map=(en?'https://www.google.com/maps/search/?api=1&query=':'https://map.naver.com/p/search/')+encodeURIComponent(address[0])
  return <div className="wrap">
    <div className="company-grid">
      <div className="section-heading">
        <div className="eyebrow">{story==='flow'?'About PAXTEK / Miryang Plant':'Miryang Plant'}</div>
        <h2>{t('경남 밀양에서 만듭니다','Made in Miryang, Korea')}</h2>
        <p>{story==='flow'
          ? t('팍스텍은 2000년 설립한 유압밸브 전문기업입니다. 2011년 밀양 사포산업단지로 이전해 본사와 공장에서 설계부터 가공, 조립, 성능 시험까지 진행합니다.','Founded in 2000, PAXTEK specializes in hydraulic valves. Since 2011, we have designed, machined, assembled and tested valves at our headquarters and plant in Miryang.')
          : t('팍스텍은 2011년 밀양 사포산업단지로 이전했습니다. 본사와 공장이 한곳에 있어 설계한 밸브를 직접 가공하고 조립한 뒤 성능을 확인합니다.','PAXTEK moved to the Sapo Industrial Complex in 2011. Our headquarters and factory share one site, where we design, machine, assemble and test our valves.')}</p>
        {story==='flow'&&<h3 className="location-label">{t('사업장 위치','Location')}</h3>}
        <a className="plant-map" href={map} target="_blank" rel="noreferrer">
          <MapPin size={20}/><span>{t(address)}</span><strong>{t('지도 보기','View map')}<ArrowUpRight size={16}/></strong>
        </a>
        {story==='flow'&&<CompanyLinks/>}
      </div>
      <figure><img loading="lazy" src={photo('building')} width="772" height="374" alt={t('팍스텍 밀양 본사와 공장 전경','PAXTEK headquarters and factory in Miryang')}/><figcaption><Factory size={15}/>{t('팍스텍 밀양 본사·공장','Miryang headquarters and plant')}</figcaption></figure>
    </div>
    <Facts/>
  </div>
}

function Technology(){
  const {design,t,open,story}=useSite()
  const [active,setActive]=useState(0)
  const isLab=design===5 && !story
  const item=processSteps[active]
  return <div className="wrap">
    {design===3 && <Facts/>}
    {isLab && <div className="research-band">
      <div className="section-heading">
        <div className="eyebrow">Research & development</div>
        <h2>{t('팍스텍 기술연구소','PAXTEK R&D center')}</h2>
      </div>
      <div className="lab-highlights">
        {[[Microscope,'2020',t('기업부설연구소 최초 인정','Recognized in-house R&D center')],[Lightbulb,'2024',t('RT 크레인용 제어 밸브 개발 국책과제','National project for rough-terrain crane valves')],[BadgeCheck,'2026',t('에너지 회수 장치 특허 2건 등록','Two patents for energy recovery devices')]].map(([Icon,year,label])=><div key={year}><Icon strokeWidth={1.4}/><b>{year}</b><p>{label}</p></div>)}
      </div>
    </div>}
    <div className="technology-grid">
      <figure>
        <img loading="lazy" key={item.photo} src={photo(item.photo)} alt={t(item.name)}/>
        <figcaption>{number(active+1)} &nbsp; / &nbsp; 03</figcaption>
      </figure>
      <div className="section-heading">
        <div className="eyebrow">Manufacturing & quality</div>
        <h2>{story?t('가공부터 성능 시험까지','From machining to testing'):t('설계에서 성능 시험까지','From design to testing')}</h2>
        <div className="steps">
          {processSteps.map((step,i)=><div className={i===active?'selected':''} key={i}>
            <button onClick={()=>setActive(i)} aria-pressed={active===i}><small>{number(i+1)}</small>{t(step.name)}{active===i?<Minus size={19}/>:<Plus size={19}/>}</button>
            {i===active && <div className="step-text"><b>{t(step.title)}</b><p>{t(step.text)}</p></div>}
          </div>)}
        </div>
        <button className="text-link" onClick={()=>open('credentials')}><BadgeCheck size={19}/>ISO 9001:2015<ArrowUpRight size={18}/></button>
        {story&&<a className="text-link to-plant" href="#plant">{t('밀양 사업장 보기','Visit our plant')}<ArrowDown size={18}/></a>}
      </div>
    </div>
  </div>
}

function Doc({item}){
  const {t,en}=useSite()
  return <a className="doc-link" target="_blank" rel="noreferrer" href={resource('/docs/'+(item?.file||'esg')+'.pdf')}>
    <FileText size={17}/>{t(item?.doc||['ESG 경영 선언문','ESG declaration'])}<small>{en?'PDF · KO':'PDF'}</small><ArrowUpRight size={16}/>
  </a>
}

function Sustainability(){
  const {t,design,nav}=useSite()
  const [active,setActive]=useState(0)
  const icons=[Leaf,HeartHandshake,Scale]
  const selected=esg[active]
  return <div className="wrap">
    <div className="esg-head">
      <div className="section-heading"><div className="eyebrow">Sustainability</div><h2>{t(nav.esg)}</h2></div>
      <Doc/>
    </div>
    <div className="esg-layout">
      {design!==4 && <img loading="lazy" className="forest" src={photo('river')} alt=""/>}
      <div className="values">
        <div className="value-select">{esg.map((item,i)=>{
          const Icon=icons[i]
          return <button key={i} onClick={()=>setActive(i)} aria-pressed={i===active}><Icon size={24} strokeWidth={1.6}/>{t(item.name)}</button>
        })}</div>
        <div className="value-info" key={active}><span aria-hidden="true">{selected.letter}</span><p>{t(selected.text)}</p><Doc item={selected}/></div>
      </div>
    </div>
  </div>
}

function FlowProducts(){
  const {t}=useSite()
  const [catalogOpen,setCatalogOpen]=useState(()=>location.hash==='#catalog')
  useEffect(()=>{
    const revisit=()=>{if(location.hash==='#catalog')setCatalogOpen(true)}
    window.addEventListener('hashchange',revisit)
    return ()=>window.removeEventListener('hashchange',revisit)
  },[])
  function toggle(){
    setCatalogOpen(!catalogOpen)
    const target=catalogOpen?'products':'catalog'
    requestAnimationFrame(()=>{
      document.getElementById(target)?.scrollIntoView()
      if(catalogOpen)document.querySelector('.show-catalog')?.focus({preventScroll:true})
      else document.getElementById(target)?.focus({preventScroll:true})
    })
  }
  return <>
    <ProductShowcase embedded toggleCatalog={toggle} catalogOpen={catalogOpen}/>
    <section hidden={!catalogOpen} id="catalog" tabIndex={-1} className="section products">
      {catalogOpen&&<><Catalog/><button className="text-link hide-catalog" onClick={toggle}>{t('목록 접기','Hide catalog')}<ArrowUp size={17}/></button></>}
    </section>
  </>
}

export function Section({id}) {
  const {productShowcase,story}=useSite()
  if(story==='flow'&&id==='products')return <FlowProducts/>
  if(id==='products' && productShowcase) return <>
    <ProductShowcase embedded/>
    <section id="catalog" className="products section reveal"><Catalog/></section>
  </>
  const Content={company:Company,products:Catalog,technology:Technology,plant:Plant,support:CustomerSupport,esg:Sustainability}[id]
  return <section id={id} className={id+' section reveal'}><Content/></section>
}
