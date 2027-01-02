import { useState, useEffect, useRef } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Plus, Minus, Pause, Play, Leaf, ScanLine, Box, MoveUpRight, Maximize2 } from 'lucide-react'
import { useSite } from './context'
import { byId, number, photo, processSteps } from './data'

function useSwipe(next,prev){
  const start=useRef()
  return {
    onTouchStart:e=>{start.current=e.touches[0]},
    onTouchEnd:e=>{
      if(!start.current) return
      const dx=e.changedTouches[0].clientX-start.current.clientX
      const dy=e.changedTouches[0].clientY-start.current.clientY
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) dx<0?next():prev()
      start.current=null
    }
  }
}
const banners = [
  { image:'field', label:'Hydraulic Solutions', title:['세상을 움직이는\n정밀 유압 기술','Precision\nhydraulics'], sub:['팍스텍은 건설기계와 특장차용 유압 밸브를 만듭니다.','We make control valves for construction machinery and special-purpose vehicles.'], link:'products',action:['제품 살펴보기','Explore products'] },
  { image:'machining', label:'Manufacturing', title:['설계부터 시험까지\n한곳에서','From design\nto testing'], sub:['밀양 사업장에서 유압 밸브를 가공하고 조립해 성능을 검증합니다.','We machine, assemble and test hydraulic valves at our plant in Miryang.'],link:'technology',action:['생산 기술 보기','Our capabilities'] },
  { image:'river', label:'Sustainability', title:['에너지를 다시 쓰는\n유압 기술','Recovering energy\nin motion'], sub:['유압 장비가 움직일 때 생기는 에너지를 회수하는 기술을 연구합니다.','We research ways to recover energy as hydraulic equipment moves.'],link:'esg',action:['지속가능경영 보기','Sustainability'] }
]

const mainValve=byId('cmj160')
const valveCover={...banners[0], image:'workbench', link:'company', action:['회사 소개','About PAXTEK']}

function ValveOnBench(){
  const {t}=useSite()
  return <div className="valve-stage">
    {/* The catalog render stays intact. Knock out its white matte only on this cover. */}
    <svg className="filter-svg" width="0" height="0" aria-hidden="true">
      <filter id="valve-matte" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 -6 -6 0 17.6" result="matte"/>
        <feMorphology in="matte" operator="erode" radius=".65" result="edge"/>
        <feComponentTransfer in="SourceGraphic">
          <feFuncR type="linear" slope="1.09"/><feFuncG type="linear" slope="1.12"/><feFuncB type="linear" slope="1.17"/>
        </feComponentTransfer>
        <feComposite in2="edge" operator="in"/>
      </filter>
    </svg>
    <div className="valve-shadow"/>
    <img src={photo(mainValve.id)} width="1179" height="832" fetchPriority="high" alt={'PAXTEK CMJ160 '+t(mainValve.name)}/>
  </div>
}

function CompanyHero() {
  const {t,story,open}=useSite()
  const [index,setIndex]=useState(0)
  const [play,setPlay]=useState(false)
  const showValve=story==='valve' && index===0
  const item=showValve?valveCover:banners[index]
  const step=delta=>setIndex(i=>(i+delta+banners.length)%banners.length)
  const swipe=useSwipe(()=>step(1),()=>step(-1))
  useEffect(()=>{
    if(!play) return
    const timer=setTimeout(()=>step(1),7000)
    return ()=>clearTimeout(timer)
  },[play,index])
  return <section className={'film hero'+(showValve?' valve-cover':'')} {...swipe} aria-label={t('팍스텍 주요 소식','PAXTEK highlights')}>
    <div className={'film-bg '+item.image} key={item.image}><img src={photo(item.image)} fetchPriority="high" alt=""/></div>
    <div className="wrap film-inner">
      <div className="film-content" key={item.label} aria-live={play?'off':'polite'}>
        <div className="eyebrow">{item.label}</div>
        <h1>{t(item.title)}<i/></h1>
        <p>{t(item.sub)}</p>
        <a className="cta" href={'#'+item.link}>{t(item.action)}<ArrowRight size={21}/></a>
      </div>
      {showValve&&<ValveOnBench/>}
      <div className="film-foot">
        <div className="film-controls">
          <button onClick={()=>step(-1)} aria-label={t('이전 슬라이드','Previous slide')}><ChevronLeft/></button>
          <button onClick={()=>step(1)} aria-label={t('다음 슬라이드','Next slide')}><ChevronRight/></button>
          <span>{number(index+1)}</span>
          <div className="progress"><i style={{width:(index+1)*100/banners.length+'%'}}/></div>
          <span>{number(banners.length)}</span>
          <button className="play" aria-label={play?t('슬라이드 정지','Pause slideshow'):t('슬라이드 자동 재생','Play slideshow')} onClick={()=>setPlay(v=>!v)}>{play?<Pause size={14} fill="currentColor"/>:<Play size={13} fill="currentColor"/>}</button>
        </div>
        {showValve?<button className="valve-credit" onClick={()=>open('product',mainValve)}>
          <strong>{mainValve.model}</strong><span>{t(mainValve.name)}</span><ArrowUpRight size={18}/>
        </button>:<a href="#company" className="scroll-link">Scroll down<ArrowDown size={18} strokeWidth={1.5}/></a>}
      </div>
    </div>
  </section>
}

const featured=['cmj160','cmj80','rcs200','rlv32'].map(byId)
export function ProductShowcase({embedded=false,toggleCatalog,catalogOpen}){
  const [current,setCurrent]=useState(0)
  const ModelTitle=embedded?'h2':'h1'
  const {t,open}=useSite()
  const p=featured[current]
  const step=n=>setCurrent(i=>(i+n+featured.length)%featured.length)
  const swipe=useSwipe(()=>step(1),()=>step(-1))
  const specs=()=>open('product',p)
  const details=<button className="cta" onClick={specs}>{t('제품 상세보기',embedded?'View details':'View specifications')}<ArrowUpRight size={20}/></button>
  return <section id={embedded?'products':undefined} className={embedded?'showroom embedded-showroom':'showroom hero'} aria-label={t('대표 제품','Featured products')}>
    <div className="wrap">
      <div className="show-stage" {...swipe}>
        <div className="show-copy" key={p.id} aria-live="polite">
          <div className="eyebrow">{p.family} <span/> {p.name[1]}</div>
          <ModelTitle>{p.model}</ModelTitle>
          <p>{t(p.name[0],p.desc[1].split('.')[0]+'.')}</p>
          <dl className="spec-row">{p.specs.slice(0,2).map(([label,n])=><div key={t(label)}><dt>{t(label)}</dt><dd>{n.split(' ')[0]} <small>{n.split(' ')[1]}</small></dd></div>)}</dl>
          {embedded ? <div className="show-actions">
            {details}
            {toggleCatalog?<button className="show-catalog" aria-expanded={catalogOpen} aria-controls="catalog" onClick={toggleCatalog}>
              {catalogOpen?t('목록 접기','Hide catalog'):t('전체 제품','All products')}{catalogOpen?<Minus size={17}/>:<Plus size={17}/>}
            </button>:<a href="#catalog">{t('전체 제품','All products')}<ArrowDown size={17}/></a>}
          </div> : details}
        </div>
        <div className="show-visual">
          <div className="orbit"/><div className="orbit outer"/>
          <div className="show-shadow"/>
          <img className="show-asset" key={p.id} src={photo(p.id)} alt={p.model} fetchPriority={embedded?'auto':'high'}/>
          <button className="zoom" onClick={specs} aria-label={t('제품 확대 보기','Inspect product')}><Plus size={22}/></button>
        </div>
      </div>
      <div className="show-controls">
        <button className="round" onClick={()=>step(-1)} aria-label={t('이전 제품','Previous product')}><ArrowLeft/></button>
        <div className="show-list">{featured.map((item,i)=><button key={item.id} aria-pressed={i===current} onClick={()=>setCurrent(i)}>
          <img src={photo(item.id)} alt=""/><span>{item.model}<small>{t(item.name)}</small></span>
        </button>)}</div>
        <button className="round" onClick={()=>step(1)} aria-label={t('다음 제품','Next product')}><ArrowRight/></button>
      </div>
    </div>
  </section>
}

const scenes = [
  {title:['Precision','in motion'],ko:'유압 밸브의 성능을 결정하는 정밀 가공 기술',en:'Precision machining for hydraulic control valves.',bg:'machining'},
  {title:['Every detail','measured'],ko:'3차원 측정과 형상 검사로 확인하는 가공 정밀도',en:'Dimensional inspection in our metrology lab.',bg:'cmm'},
  {title:['Tested for','the field'],ko:'실제 사용 조건을 고려한 유압 밸브 성능 시험',en:'Valve performance testing under operating conditions.',bg:'test'}
]
function ManufacturingHero(){
  const {t} = useSite()
  const [i,setI]=useState(0)
  const scene=scenes[i]
  const swipe=useSwipe(()=>setI((i+1)%3),()=>setI((i+2)%3))
  return <section className="production hero" {...swipe} aria-label={t('생산 공정','Production processes')}>
    <div key={scene.bg} className={'mill-bg scene-'+i}><img src={photo(scene.bg)} alt="" fetchPriority="high"/></div>
    <div className="production-body wrap" key={i} aria-live="polite">
      <div className="eyebrow"><i/>PAXTEK Manufacturing</div>
      <h1 lang="en">{scene.title[0]}<br/>{scene.title[1]}<em>.</em></h1>
      <p>{t(scene.ko,scene.en)}</p>
      <a href="#technology" className="mach-link"><span><ArrowDown size={22}/></span>{t('생산 역량 보기','Explore our facilities')}</a>
    </div>
    <div className="process-select wrap">
      {processSteps.map((item,j)=><button key={j} aria-pressed={i===j} onClick={()=>setI(j)}>
        <small>{number(j+1)}</small>{t(item.name)}<ArrowUpRight size={19}/>
      </button>)}
    </div>
  </section>
}

function EarthHero() {
  const {t,open}=useSite()
  return <section className="earth hero">
    <div className="earth-inner">
      <div className="earth-copy">
        <div className="eyebrow"><Leaf size={20} strokeWidth={1.6}/> Sustainable Hydraulics</div>
        <h1>{t('에너지를 되찾는','Recovering energy')}<br/><em>{t('유압 기술','in motion')}</em></h1>
        <p>{t('팍스텍은 유압 장비가 움직일 때 발생하는 에너지를 회수하고 다시 쓸 수 있도록 밸브를 개발합니다.','PAXTEK develops hydraulic valves that capture energy from moving machinery so it can be used again.')}</p>
        <button className="cta" onClick={()=>open('product',byId('recovery'))}>{t('에너지 회수 밸브','Energy recovery valve')}<MoveUpRight size={19}/></button>
      </div>
      <div className="earth-photo">
        <img fetchPriority="high" src={photo('river')} alt={t('숲 사이로 흐르는 강','A winding river through a forest')} />
        <a href="#esg" aria-label={t('지속가능경영 보기','Explore sustainability')}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="round-text" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs>
            <text><textPath href="#round-text" textLength="281">PAXTEK・SUSTAINABILITY・PAXTEK・ESG・</textPath></text>
          </svg>
          <ArrowDown strokeWidth={1.4}/>
        </a>
      </div>
    </div>
  </section>
}

const drawings=['dpcf','dpcr','hrdv'].map(byId)
const flowValves=['cme100','rcs200','dpcf'].map(byId)
const cycleMs=5000

function FlowDrawing(){
  const {t,open}=useSite()
  const frame=useRef(null)
  const [index,setIndex]=useState(0)
  const [play,setPlay]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible,setVisible]=useState(false)
  const item=flowValves[index]
  const running=play&&visible

  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
    observer.observe(frame.current)
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    if(!running) return
    const timer=setTimeout(()=>setIndex(i=>(i+1)%flowValves.length),cycleMs)
    return ()=>clearTimeout(timer)
  },[running,index])

  function choose(i){
    setPlay(false)
    setIndex((i+flowValves.length)%flowValves.length)
  }
  const swipe=useSwipe(()=>choose(index+1),()=>choose(index-1))
  const inspect=()=>{setPlay(false);open('product',item)}
  const detailLabel=item.model+' '+t('제품 상세보기','product details')
  return <div className="drawing flow-drawing" ref={frame} role="group" aria-label={t('제품군별 대표 밸브','Featured valve families')}>
    <div className="drawing-head" aria-live={running?'off':'polite'} aria-atomic="true">
      <span>FIG. {number(index+1)} &nbsp; / &nbsp; {item.model}</span>
      <strong>{t(item.name)}</strong>
    </div>
    <div className="drawing-art" {...swipe}>
      <span className="ticks"/><span className="ticks lower"/>
      {flowValves.map((valve,i)=><img key={valve.id} data-model={valve.id} hidden={index!==i} src={photo(valve.views[0])}
        alt={valve.model+' '+t('외형','exterior')} fetchPriority={i===0?'high':'low'}/>)}
      <button aria-label={detailLabel} title={detailLabel} onClick={inspect}><Maximize2 size={20}/></button>
    </div>
    <div className="drawing-controls">
      <div className="drawing-select">
        {flowValves.map((valve,i)=><button key={valve.id} onClick={()=>choose(i)}
          aria-pressed={index===i} aria-label={valve.family+' · '+valve.model}>{valve.family}</button>)}
      </div>
      <button className="drawing-play" aria-label={play?t('자동 전환 일시정지','Pause slideshow'):t('자동 전환 재생','Play slideshow')}
        onClick={()=>setPlay(v=>!v)}>
        <span aria-hidden="true">{running&&<i key={index} style={{animationDuration:cycleMs+'ms'}}/>}</span>
        {play?<Pause size={15} fill="currentColor"/>:<Play size={14} fill="currentColor"/>}
      </button>
    </div>
  </div>
}

function BlueprintHero(){
  const {t,open,story}=useSite()
  const flow=story==='flow'
  const [p,setP]=useState(drawings[0])
  const [cut,setCut]=useState(true)
  const src=p.views[cut?1:0]
  return <section className="blueprint hero" id={flow?'company':undefined}>
    <svg className="filter-svg" width="0" height="0" aria-hidden="true">
      <filter id="blue-lines" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
        <feColorMatrix type="saturate" values="0" result="gray"/>
        <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="0.86" preserveAlpha="true" result="lines"/>
        <feComponentTransfer in="gray" result="shading"><feFuncR type="linear" slope="-.12" intercept=".12"/><feFuncG type="linear" slope={flow?'-.4':'-.25'} intercept={flow?'.4':'.25'}/><feFuncB type="linear" slope="-.48" intercept=".48"/></feComponentTransfer>
        <feBlend mode="screen" in="lines" in2="shading"/>
      </filter>
    </svg>
    <div className="drawing-grid"/>
    <div className="wrap drawing-inner">
      <div className="research-copy">
        <div className="eyebrow">PAXTEK &nbsp;/&nbsp; {flow?'Hydraulic Engineering':'Research & Development'}</div>
        {flow?<>
          <h1 lang="en">Hydraulic <br/>Valve Solution<span> !</span></h1>
          <strong className="flow-slogan">{t('유압유의 흐름을 설계합니다!', 'We design the flow of hydraulic fluid!')}</strong>
          <p>{t('팍스텍은 건설기계를 위한 유압밸브와 유압솔루션을 설계하고 만듭니다!', 'PAXTEK designs and manufactures hydraulic valves and develops hydraulic solutions for construction machinery.')}</p>
        </>:<>
          <h1>{t('유압의 흐름을\n설계합니다','Designing the\nflow of power')}</h1>
          <p>{t('팍스텍 기술연구소는 장비의 동작에 맞춰 밸브 내부의 유로와 제어 특성을 설계합니다.','Our R&D center designs valve flow paths and control characteristics around the movements of your machine.')}</p>
        </>}
        <a href={flow?'#products':'#technology'} className="cta">{flow?t('제품 살펴보기','Explore products'):t('연구개발 역량','Explore R&D')}<ArrowDown size={18}/></a>
      </div>
      {flow?<FlowDrawing/>:<div className="drawing">
        <div className="drawing-head"><span>FIG. {number(drawings.indexOf(p)+1)} &nbsp; / &nbsp; {p.model}</span>
          <div className="drawing-modes">
            <button onClick={()=>setCut(false)} aria-pressed={!cut}><Box size={16}/>{t('외형','Exterior')}</button>
            <button onClick={()=>setCut(true)} aria-pressed={cut}><ScanLine size={16}/>{t('단면','Section')}</button>
          </div>
        </div>
        <div className="drawing-art">
          <span className="ticks"/><span className="ticks lower"/>
          <img key={src} src={photo(src)} alt={p.model+' '+t(cut?['단면','Cross section']:['외형','Exterior'])} fetchPriority="high"/>
          <button aria-label={t('원본 제품 보기','Inspect original product')} onClick={()=>open('product',p,cut?1:0)}><Maximize2 size={20}/></button>
        </div>
        <div className="drawing-select">
          {drawings.map(item=><button key={item.id} onClick={()=>setP(item)} aria-pressed={p===item}>{item.model}</button>)}
        </div>
      </div>}
    </div>
  </section>
}

export function Hero() {
  const { design }=useSite()
  const View = [CompanyHero,ProductShowcase,ManufacturingHero,EarthHero,BlueprintHero][design-1]
  return <View/>
}
