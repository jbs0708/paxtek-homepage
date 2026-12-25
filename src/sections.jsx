import {useState} from 'react'
import { ArrowUpRight, Plus, Minus, Factory, Leaf, HeartHandshake, Scale, BadgeCheck, Microscope, Lightbulb, FileText } from 'lucide-react'
import {useSite} from './context'
import {resource} from './urls'
import {Catalog} from './catalog'
import {ProductShowcase} from './heroes'
import {processSteps, esg, number, photo} from './data'
export {ProductDialog} from './catalog'

function Facts(){
  const {t}=useSite()
  const rows=[['2000',t('설립 연도','Year established')],['24',t('머시닝센터','Machining centers')],['5',t('CNC 선반','CNC lathes')],['6',t('성능 시험기','Test benches')]]
  return <dl className="facts">
    {rows.map(([value,label],i)=><div key={value}><dt>{label}</dt><dd>{value}{i!==0&& <small>{t('대','')}</small>}</dd></div>)}
  </dl>
}

function Company(){
  const {t,design,open}=useSite()
  return <div className="wrap">
    <div className="company-grid">
      <div className="section-heading">
        <div className="eyebrow">About PAXTEK</div>
        <h2>{t('밀양에서 만드는\n정밀 유압 밸브','Precision valves,\nmade in Miryang')}</h2>
        <p>{t('팍스텍은 2000년 설립 이래 건설기계와 특장차에 쓰이는 유압 부품을 개발해 왔습니다. 경남 밀양 사업장에 설계부터 가공, 측정, 조립, 성능 시험까지 필요한 설비를 갖추고 있습니다.','Since 2000, PAXTEK has developed hydraulic components for construction machinery and special-purpose vehicles. Our Miryang site brings design, machining, metrology, assembly and testing together.')}</p>
        <div className="button-row">
          <button className="text-link" onClick={()=>open('history')}>{t('회사 연혁','Our history')}<ArrowUpRight size={18}/></button>
          <button className="text-link" onClick={()=>open('credentials')}>{t('인증과 특허','Certifications & patents')}<ArrowUpRight size={18}/></button>
        </div>
      </div>
      <figure><img loading="lazy" src={photo('building')} width="772" height="374" alt={t('팍스텍 밀양 공장 전경','Exterior of the Miryang plant')}/><figcaption><Factory size={15}/>{t('팍스텍 밀양 본사·공장','Miryang headquarters and plant')}</figcaption></figure>
    </div>
    {design!==3 && <Facts/>}
  </div>
}

function Technology(){
  const {design,t,open}=useSite()
  const [active,setActive]=useState(0)
  const isLab=design===5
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
        <h2>{t('설계에서 성능 시험까지','From design to testing')}</h2>
        <div className="steps">
          {processSteps.map((step,i)=><div className={i===active?'selected':''} key={i}>
            <button onClick={()=>setActive(i)} aria-pressed={active===i}><small>{number(i+1)}</small>{t(step.name)}{active===i?<Minus size={19}/>:<Plus size={19}/>}</button>
            {i===active && <div className="step-text"><b>{t(step.title)}</b><p>{t(step.text)}</p></div>}
          </div>)}
        </div>
        <button className="text-link" onClick={()=>open('credentials')}><BadgeCheck size={19}/>ISO 9001:2015<ArrowUpRight size={18}/></button>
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
  const {t,design}=useSite()
  const [active,setActive]=useState(0)
  const icons=[Leaf,HeartHandshake,Scale]
  const selected=esg[active]
  return <div className="wrap">
    <div className="esg-head">
      <div className="section-heading"><div className="eyebrow">Sustainability</div><h2>{t('지속가능경영','Sustainability')}</h2></div>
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

export function Section({id}) {
  const {productShowcase}=useSite()
  if(id==='products' && productShowcase) return <>
    <ProductShowcase embedded/>
    <section id="catalog" className="products section reveal"><Catalog/></section>
  </>
  const Content={company:Company,products:Catalog,technology:Technology,esg:Sustainability}[id]
  return <section id={id} className={id+' section reveal'}><Content/></section>
}
