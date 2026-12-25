import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react'
import {number,processSteps} from '../data'
import {usePage,Link,img,labels} from './navigation'
import {Logo,Compare,Language,MenuButton,Reach} from './shared'
import {Contents,PolicyList,Records} from './contents'

const chapters=['home','company','technology','products','esg','contact','library']
const chapterTitles={
  home:['표지','Cover'],company:['밀양의 유압 밸브 공장','Our Miryang factory'],technology:['가공에서 성능 시험까지','Making a valve'],
  products:['제품 안내','The product range'],esg:['에너지를 되찾는 일','Recovering energy'],contact:['연락처와 위치','Contact & location'],library:['자료실','Documents']
}
const art={home:'craft',company:'workshop',esg:'river',contact:'building'}
function Cover(){
  const {t}=usePage()
  return <div className="book-spread book-cover">
    <section><div className="book-coverline"><i/>{t('팍스텍 회사소개서','PAXTEK Company Profile')}</div>
      <h1>{t('유압 밸브를\n만드는 일','The making of\na hydraulic valve')}</h1>
      <p>{t('건설기계의 움직임을 조절하는 밸브 한 개가 완성되기까지, 밀양에서 팍스텍이 하는 일을 소개합니다.','Step inside our Miryang plant and follow the making of a valve that controls the movement of construction equipment.')}</p>
      <Link to="company" className="book-start">{t('첫 장 읽기','Start reading')}<ArrowRight size={22}/></Link>
    </section>
    <figure><img src={img(art.home)} alt={t('손에 든 유압 밸브 스풀','A hydraulic spool held for inspection')} fetchPriority="high"/></figure>
  </div>
}
function Chapter(){
  const {section,t}=usePage()
  const [step,setStep]=useState(0)
  const isProcess=section==='technology'
  const photo=isProcess?(step===0?'mct':processSteps[step].photo):art[section]
  const text={
    company:<>
      <p>{t('2000년 9월, 팍스텍은 유압 밸브를 만드는 회사로 출발했습니다. 2011년부터는 경남 밀양 사포산업단지에서 가공, 조립, 측정과 시험을 한곳에서 하고 있습니다.','PAXTEK began making hydraulic valves in September 2000. Since moving to the Sapo Industrial Complex in 2011, we have brought machining, metrology, assembly and testing together in Miryang.')}</p>
      <p>{t('크레인은 무거운 물체를 빠르게 들어 올리다가도 내려놓을 때는 천천히 움직여야 합니다. 팍스텍은 장비가 움직여야 할 속도와 방향을 고려해 밸브 안에 작동유가 지나는 길을 설계합니다.','A crane may lift a heavy load quickly, then lower it gently into place. We design the oil passages inside each valve to match the speed and direction of the machine’s movements.')}</p>
      <Records/><Records cert/>
    </>,
    technology:<>
      <div className="book-switch">{processSteps.map((s,i)=><button key={i} aria-pressed={i===step} onClick={()=>setStep(i)}>{t(s.name)}</button>)}</div>
      <div aria-live="polite"><h2>{t(processSteps[step].title)}</h2><p>{t(processSteps[step].text)}</p></div>
      <Records cert/>
    </>,
    esg:<>
      <p>{t('팍스텍은 장비가 움직일 때 발생하는 에너지를 회수하는 방법을 연구합니다. 2026년에는 에너지 회수 장치에 관한 특허 두 건을 등록했습니다.','Our research team studies how to recover energy when hydraulic equipment moves. We registered two patents for energy recovery devices in 2026.')}</p>
      <Link to="products/recovery" className="px-inline">{t('에너지 회수 밸브','Energy recovery valve')}<ArrowUpRight size={18}/></Link>
      <PolicyList/>
    </>,
    contact:<><p>{t('모델명과 적용 장비, 필요한 압력과 유량을 알려 주시면 제품 선정을 도와드립니다.','Tell us your machine, model, pressure and flow requirements. We will help you select a valve.')}</p><Reach/></>
  }
  return <div className={'book-spread book-inner book-'+section}>
    {photo&&<figure><img key={photo} src={img(photo)} alt={t(isProcess?processSteps[step].name:chapterTitles[section])}/></figure>}
    <section>
      <div className="book-coverline"><i/>{number(chapters.indexOf(section))}　{t(labels[section])}</div>
      <h1>{t(chapterTitles[section])}</h1>{text[section]}
    </section>
  </div>
}

export function Book(){
  const {section,product,t,path,go}=usePage()
  const i=chapters.indexOf(section)
  const start=useRef(null)
  function move(d){
    if(!product&&chapters[i+d]) go(chapters[i+d])
  }
  useEffect(()=>{
    const keys=e=>{
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,button,dialog,textarea,select')||document.querySelector('dialog[open]'))return
      if(e.key==='ArrowRight')move(1)
      if(e.key==='ArrowLeft')move(-1)
    }
    window.addEventListener('keydown',keys)
    return ()=>window.removeEventListener('keydown',keys)
  })
  const spread=['products','library'].includes(section)
  return <div className="book">
    <div className="book-head"><Logo/><div><Language/><MenuButton order={chapters} caption={t('목차','Contents')}/></div></div>
    <main tabIndex={-1} key={path} onTouchStart={e=>{start.current=e.touches.length===1&&!e.target.closest('button,a,input,dialog')?e.touches[0]:null}}
      onTouchEnd={e=>{
        if(!start.current)return
        const dx=e.changedTouches[0].clientX-start.current.clientX,dy=e.changedTouches[0].clientY-start.current.clientY
        if(Math.abs(dx)>72&&Math.abs(dy)<Math.abs(dx)*.45)move(dx<0?1:-1)
        start.current=null
      }}>
      {spread?<div className="book-directory">{!product&&<h1>{t(chapterTitles[section])}</h1>}<Contents/></div>:
        section==='home'?<Cover/>:<Chapter/>}
    </main>
    <div className="book-foot">
      <Compare/>
      <nav aria-label={t('장 선택','Select chapter')}>
        {chapters.map((k,j)=><Link key={k} to={k} aria-current={i===j?'page':undefined}>{j?t(labels[k]):t(chapterTitles.home)}</Link>)}
      </nav>
      <div className="book-paging">
        <button aria-label={t('이전 장','Previous chapter')} disabled={!i&&!product} onClick={()=>product?go('products'):move(-1)}><ArrowLeft/></button>
        <span>{number(i+1)} <em>/</em> {number(chapters.length)}</span>
        <button aria-label={t('다음 장','Next chapter')} disabled={i===chapters.length-1} onClick={()=>product?go('esg'):move(1)}><ArrowRight/></button>
      </div>
    </div>
  </div>
}
