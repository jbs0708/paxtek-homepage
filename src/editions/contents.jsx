import {useState} from 'react'
import {ArrowRight,Download,ArrowUpRight,Minus,Plus} from 'lucide-react'
import {history,credentials,esg,processSteps,products,number} from '../data'
import {Link,img,usePage,resource} from './navigation'
import {Reach} from './shared'
import {Parts} from './parts'

export function DocumentLink({type='pdf',file,label,filename}){
  const {t}=usePage()
  const download=type==='pptx'
  return <a className="px-doc" href={resource('/docs/'+file+'.'+type)} download={download?'PAXTEK-'+filename+'.pptx':undefined} target={download?undefined:'_blank'} rel="noreferrer">
    <span>{t(label)}</span><small>{type.toUpperCase()} · {download?'EN':'KO'}</small>{download?<Download size={18}/>:<ArrowUpRight size={18}/>}
  </a>
}
export function Records({cert=false}){
  const {t}=usePage()
  const TITLE=cert?t('인증과 특허','Certifications & patents'):t('주요 연혁','Milestones')
  return <details className="px-records">
    <summary>{TITLE}<Plus size={21}/><Minus size={21}/></summary>
    <dl>{(cert?credentials:history).map(([id,ko,en])=><div key={id}><dt>{id}</dt><dd>{t(ko,en)}</dd></div>)}</dl>
  </details>
}
function Company(){
  const {t}=usePage()
  return <article className="px-article">
    <div className="px-story">
      <div>
        <h2>{t('밀양에서 설계하고\n직접 만듭니다.','Designed and made\nin Miryang.')}</h2>
        <p>{t('팍스텍은 2000년 9월 설립한 유압 밸브 전문기업입니다. 굴착기와 트럭 크레인, 특장차의 동작에 맞춰 작동유의 방향과 유량을 조절하는 밸브를 개발합니다.','PAXTEK was founded in September 2000. We develop valves that control the direction and flow of hydraulic fluid in excavators, truck cranes and special-purpose vehicles.')}</p>
        <p>{t('밀양 사포산업단지에 설계와 가공, 측정, 조립, 시험 설비를 갖췄습니다. 기업부설연구소에서는 건설기계의 제어 성능을 높이고 에너지를 회수하는 기술을 연구합니다.','Our Miryang site brings machining, metrology, assembly and testing together. Our in-house research team develops hydraulic controls and energy recovery technology for construction machinery.')}</p>
        <Link className="px-inline" to="technology">{t('생산 공정 보기','Explore manufacturing')}<ArrowRight size={19}/></Link>
      </div>
      <figure><img src={img('building')} alt={t('밀양 사업장 전경','Miryang plant')}/><figcaption>{t('경남 밀양 본사 및 공장','Head office and plant in Miryang, Korea')}</figcaption></figure>
    </div>
    <Records/><Records cert/>
  </article>
}
export function Process(){
  const {t}=usePage()
  const [step,setStep]=useState(0)
  const item=processSteps[step]
  return <div className="px-process">
    <div className="px-switch">{processSteps.map((s,i)=><button key={i} aria-pressed={i===step} onClick={()=>setStep(i)}><span>{number(i+1)}</span>{t(s.name)}</button>)}</div>
    <div className="px-story" key={item.photo}>
      <figure><img src={img(item.photo)} alt={t(item.name)}/></figure>
      <div aria-live="polite"><h2>{t(item.title)}</h2><p>{t(item.text)}</p><p>{t('팍스텍의 ISO 9001:2015 인증 범위는 유압 밸브 설계, 개발, 가공, 조립 및 시험입니다.','Our ISO 9001:2015 quality certification covers the design, development, machining, assembly and testing of hydraulic valves.')}</p></div>
    </div>
    <Records cert/>
  </div>
}
export function PolicyList(){
  const {t}=usePage()
  return <div className="px-policy">
    <DocumentLink file="esg" label={['ESG 경영 선언문','ESG declaration']}/>
    {esg.map(row=><article key={row.letter}><h3>{t(row.name)}</h3><div><p>{t(row.text)}</p><DocumentLink file={row.file} label={row.doc}/></div></article>)}
  </div>
}
function Library(){
  const {t}=usePage()
  return <div className="px-library">
    <h2>{t('제품 카탈로그','Product catalogs')}</h2>
    {products.filter(p=>p.file).map(p=><DocumentLink type="pptx" file={p.file} label={p.model+'  /  '+t(p.name)} filename={p.model} key={p.id}/>)}
    <h2>{t('경영 방침','Policies')}</h2>
    <DocumentLink file="esg" label={['ESG 경영 선언문','ESG declaration']}/>
    {esg.map(s=><DocumentLink key={s.file} file={s.file} label={s.doc}/>)}
  </div>
}
export function Enquiries(){
  const {t}=usePage()
  return <div className="px-story px-enquire">
    <div><h2>{t('제품 선정과 기술 상담','Product and engineering inquiries')}</h2>
      <p>{t('제품 모델명 또는 사용 장비와 필요한 압력, 유량을 알려 주세요. 적용 조건에 맞춰 밸브 구성을 안내해 드립니다.','Tell us the model, the type of equipment or the operating pressure and flow you require. We can help you select a suitable valve.')}</p>
      <Reach/>
    </div>
    <figure><img src={img('building')} alt={t('팍스텍 본사','PAXTEK headquarters')}/><Link className="px-inline" to="library">{t('자료실에서 카탈로그 받기','Download catalogs')}<ArrowRight size={18}/></Link></figure>
  </div>
}
export function Contents(){
  const {section}=usePage()
  const View={company:Company,technology:Process,products:Parts,esg:PolicyList,contact:Enquiries,library:Library}[section]
  return View ? <View/> : null
}
