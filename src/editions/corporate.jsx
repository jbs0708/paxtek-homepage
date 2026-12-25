import {useState} from 'react'
import {ArrowRight, ArrowUpRight, ChevronRight, ChevronLeft, House, Download} from 'lucide-react'
import {email,phone,number,byId} from '../data'
import {img,Link,labels,usePage} from './navigation'
import {Logo,Language,MenuButton,Compare} from './shared'
import {Contents} from './contents'

const stages=[
  {image:'boom',heading:['중장비의 움직임을\n정밀하게 제어합니다.','Precise control for\nheavy equipment.'],text:['팍스텍은 건설기계와 특장차에 쓰이는 유압 밸브를 만듭니다.','We make hydraulic valves for construction machinery and special-purpose vehicles.'],to:'company',action:['팍스텍 소개','About PAXTEK']},
  {image:'machining',heading:['설계부터 시험까지\n밀양에서 만듭니다.','Designed and tested\nin Miryang.'],text:['밸브의 유로를 가공하고 부품의 치수와 성능을 확인합니다.','We machine the flow paths, measure each component and test valve performance.'],to:'technology',action:['생산 공정 보기','Explore production']},
  {image:'river',heading:['장비의 움직임에서\n에너지를 회수합니다.','Recovering energy\nfrom movement.'],text:['팍스텍 기술연구소는 유압 장비의 에너지 회수 기술을 연구합니다.','Our research center develops energy recovery technology for hydraulic equipment.'],to:'esg',action:['지속가능경영','Sustainability']}
]
const menu=['company','products','technology','esg','library']
function Welcome(){
  const [current,set]=useState(0)
  const {t}=usePage()
  const stage=stages[current]
  const shift=n=>set(i=>(i+n+stages.length)%stages.length)
  return <>
    <section className={'corp-feature corp-s'+current} aria-label={t('사업 소개','Business highlights')}>
      <img className="corp-cover" src={img(stage.image)} key={stage.image} alt="" fetchPriority="high"/>
      <div className="corp-width">
        <div className="corp-copy" aria-live="polite" key={current}>
          <h1>{t(stage.heading)}</h1><p>{t(stage.text)}</p>
          <Link className="corp-cta" to={stage.to}>{t(stage.action)}<ArrowRight size={20}/></Link>
        </div>
        <div className="corp-controls">
          <button onClick={()=>shift(-1)} aria-label={t('이전 사진','Previous slide')}><ChevronLeft/></button>
          <b>{number(current+1)}</b>
          <div className="corp-track">{stages.map((s,i)=><button key={i} onClick={()=>set(i)} aria-label={t(s.action)} aria-pressed={i===current}/>)}</div>
          <span>03</span>
          <button onClick={()=>shift(1)} aria-label={t('다음 사진','Next slide')}><ChevronRight/></button>
        </div>
      </div>
    </section>
    <section className="corp-width corp-featured">
      <div className="corp-featured-title"><h2>{t('주요 제품','Products')}</h2><Link to="products">{t('전체 제품','All products')}<ChevronRight size={16}/></Link></div>
      {['cmj160','rcs200','cbv60'].map(code=>{
        const p=byId(code)
        return <Link key={code} className="corp-part" to={'products/'+code}>
          <img src={img(code)} alt=""/><span><small>{p.family}</small><strong>{t(p.name)}</strong></span><ChevronRight size={19}/>
        </Link>
      })}
    </section>
    <section className="corp-resources"><div className="corp-width">
      <div><h2>{t('기술 자료','Technical resources')}</h2><p>{t('모델별 도면과 작동 조건은 제품 카탈로그에서 확인하세요.','Find dimensions and operating conditions in our product catalogs.')}</p></div>
      <Link to="library"><Download size={20}/>{t('카탈로그 자료실','Downloads')}<ArrowRight size={18}/></Link>
    </div></section>
  </>
}

export function Corporate(){
  const {t,en,section,product,path}=usePage()
  return <div className="corp">
    <div className="corp-mast"><div className="corp-width">
      <Logo/>
      <nav>{menu.map(k=><Link key={k} to={k} aria-current={section===k?'page':undefined}>{t(labels[k])}</Link>)}</nav>
      <div><Language/><Link className="corp-contact" to="contact">{t('제품 문의','Contact')}<ArrowUpRight size={17}/></Link>
      <MenuButton order={[...menu,'contact']}/></div>
    </div></div>
    <main key={path} tabIndex={-1}>{section==='home'?<Welcome/>:<>
      <div className="corp-crumb"><div className="corp-width">
        <Link to="home" aria-label={t(labels.home)}><House size={16}/></Link>
        <ChevronRight size={15}/><Link to={section}>{t(labels[section])}</Link>
        {product&&<><ChevronRight size={15}/>{product.model}</>}
      </div></div>
      <div className="corp-width corp-content">
        {!product&&<h1>{t(labels[section])}</h1>}
        <Contents/>
      </div>
    </>}</main>
    <div className="corp-bottom"><div className="corp-width"><Logo/><span>© PAXTEK</span><a href={'tel:'+phone}>{en?'+82 55 355 7830':'055-355-7830'}</a><a href={'mailto:'+email}>{email}</a><Compare/></div></div>
  </div>
}
