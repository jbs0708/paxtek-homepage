import {useState} from 'react'
import {ArrowDown, ArrowUpRight, ChevronDown, Download, Mail, Plus} from 'lucide-react'
import {useSite} from './context'
import {byId, email, number, products} from './data'
import {resource} from './urls'

const topics=[
  ['news','공지사항','Notices'],
  ['qa','Q&A','Q&A'],
  ['library','기술자료','Catalogs'],
  ['cases','적용사례','Applications'],
  ['careers','채용정보','Careers']
]

export function FlowMenu({items,mobile=false}){
  const {t,nav,open,close,selectSupport}=useSite()
  const [menu,setMenu]=useState(null)
  function follow(){
    setMenu(null)
    if(mobile)close()
  }
  function record(kind){
    setMenu(null)
    open(kind)
  }
  return items.map((id,i)=>{
    const label=<>{mobile&&<small>{number(i+1)}</small>}{t(nav[id])}</>
    if(id!=='company'&&id!=='support')return <a key={id} href={'#'+id} onClick={follow}>{label}{mobile&&<ArrowDown/>}</a>
    const expanded=menu?.id===id
    const panel=(mobile?'mobile-':'desktop-')+id
    return <div key={id} className="nav-group"
      onPointerEnter={e=>{if(!mobile&&e.pointerType==='mouse')setMenu({id,preview:true})}}
      onPointerLeave={e=>{if(!mobile&&e.pointerType==='mouse')setMenu(null)}}
      onBlur={e=>{if(!mobile&&!e.currentTarget.contains(e.relatedTarget))setMenu(null)}}
      onKeyDown={e=>{
        if(e.key==='Escape'&&expanded){
          e.preventDefault()
          e.currentTarget.querySelector('.nav-trigger').focus()
          setMenu(null)
        }
      }}>
      <button className="nav-trigger" aria-expanded={expanded} aria-controls={panel}
        onClick={()=>setMenu(expanded&&!menu.preview?null:{id})}>{label}<ChevronDown size={15}/></button>
      <div className="nav-sub" hidden={!expanded} id={panel}>
        {id==='company'?<>
          <a href="#company" onClick={follow}>{t('회사 개요','Overview')}</a>
          <button onClick={()=>record('history')}>{t('회사 연혁','Company history')}</button>
          <button onClick={()=>record('credentials')}>{t('인증과 특허','Certifications & patents')}</button>
          <a href="#plant" onClick={follow}>{t(nav.plant)}</a>
        </>:topics.map(([key,ko,en])=><a key={key} href="#support" onClick={()=>{selectSupport(key);follow()}}>{t(ko,en)}</a>)}
      </div>
    </div>
  })
}

function Answer({title,children}){
  return <details>
    <summary>{title}<Plus size={19} strokeWidth={1.6}/></summary>
    <div>{children}</div>
  </details>
}

function SupportContent(){
  const {t,open,supportTopic,selectSupport}=useSite()
  switch(supportTopic){
    case 'news':return <>
      <Answer title={t('제품 카탈로그 다운로드 안내','Downloading product catalogs')}>
        <p>{t('CMJ80, RCS200, RLV32의 영문 카탈로그를 기술자료에서 내려받을 수 있습니다.','English catalogs for CMJ80, RCS200 and RLV32 are available in PowerPoint format.')}</p>
        <button className="text-link" onClick={()=>selectSupport('library')}>{t('기술자료 보기','View catalogs')}<Download size={16}/></button>
      </Answer>
      <Answer title={t('제품 선정과 기술 상담 안내','Product selection and technical inquiries')}>
        <p>{t('사용 장비와 필요한 동작, 압력, 유량을 알려 주시면 적합한 밸브 구성을 안내해 드립니다.','Please tell us about your machine, the required movements, pressure and flow so we can recommend a valve configuration.')}</p>
        <a className="text-link" href="#contact">{t('문의처 보기','Contact our team')}<ArrowDown size={16}/></a>
      </Answer>
      <Answer title={t('ESG 경영 선언문과 방침 안내','ESG declaration and policies')}>
        <p>{t('ESG경영에서 경영 선언문과 환경경영방침, 안전보건경영방침, 인권·윤리헌장을 확인할 수 있습니다.','Read our ESG declaration, environmental policy, health and safety policy, and human rights and ethics charter.')}</p>
        <a className="text-link" href="#esg">{t('ESG경영 보기','View ESG policies')}<ArrowDown size={16}/></a>
      </Answer>
    </>
    case 'qa':return <>
      <Answer title={t('CMJ80과 CMJ160의 차이는 무엇인가요?','How do CMJ80 and CMJ160 differ?')}>
        <p>{t('정격 압력과 유량이 다릅니다. CMJ80은 230 bar, 80 L/min이고 CMJ160은 300 bar, 160 L/min입니다. 두 모델 모두 파일럿 방식과 수동 방식을 지원합니다.','CMJ80 is rated at 230 bar and 80 L/min. CMJ160 is rated at 300 bar and 160 L/min. Both support pilot and manual operation.')}</p>
      </Answer>
      <Answer title={t('제품 단면도는 어디서 볼 수 있나요?','Where can I see valve cross sections?')}>
        <p>{t('제품 상세 화면에서 ‘단면’을 선택하세요. CMJ80, RCS200, DPCF 등 단면 자료가 있는 모델에 표시됩니다.','Select Section in the product details for models with cross sections, including CMJ80, RCS200 and DPCF.')}</p>
        <button className="text-link" onClick={()=>open('product',byId('dpcf'),1)}>{t('DPCF 단면 보기','View DPCF section')}<ArrowUpRight size={16}/></button>
      </Answer>
      <Answer title={t('모델명을 몰라도 제품을 문의할 수 있나요?','Can I inquire without a model number?')}>
        <p>{t('네. 장비 종류와 밸브로 제어할 동작을 알려 주세요. 사용 압력과 유량을 알고 계시면 함께 적어 주세요.','Yes. Describe the machine and the movement you want to control. Include the operating pressure and flow if known.')}</p>
        <a className="text-link" href={'mailto:'+email}>{email}<Mail size={16}/></a>
      </Answer>
    </>
    case 'library':return products.filter(p=>p.file).map(p=>
      <a className="support-row" key={p.id} href={resource('/docs/'+p.file+'.pptx')} download={'PAXTEK-'+p.model+'.pptx'}>
        <span><b>{p.model}</b> {t(p.name)}</span><small>PPTX · EN</small><Download size={18}/>
      </a>)
    case 'cases':return [
      ['cmj160','트럭 크레인과 특장차','Truck cranes and special-purpose vehicles','여러 동작을 동시에 수행할 때 병렬 회로로 각 구동부에 필요한 유량을 분배합니다.','A parallel circuit distributes flow between actuators during simultaneous movements.'],
      ['rcs200','건설기계와 농기계 조작부','Construction and agricultural equipment','단축 레버로 파일럿 압력을 조절합니다. 장비에 필요한 조작 수에 맞춰 최대 10개 섹션을 연결할 수 있습니다.','A single-axis lever controls pilot pressure. The unit accommodates up to ten sections to suit the machine controls.'],
      ['dpcf','유압 회로의 역류 방지','Preventing reverse flow','작동유의 역류를 막고 파일럿 압력이 가해지면 반대 방향으로도 흐르게 합니다.','The check valve blocks reverse flow until pilot pressure opens the return path.']
    ].map(([id,ko,en,description,english])=>{
      const p=byId(id)
      return <Answer key={id} title={t(ko,en)}>
        <p>{t(description,english)}</p>
        <button className="text-link" onClick={()=>open('product',p)}>{p.model} {t(p.name)}<ArrowUpRight size={16}/></button>
      </Answer>
    })
    case 'careers':return <div className="career-info">
      <h3>{t('밀양 사업장 채용 문의','Careers in Miryang')}</h3>
      <p>{t('팍스텍 밀양 사업장에서는 유압밸브를 설계하고 가공, 조립, 시험합니다. 채용 여부와 지원 방법이 궁금하시면 관심 직무를 적어 이메일로 문의해 주세요.','Our Miryang team designs, machines, assembles and tests hydraulic valves. To ask about openings and how to apply, email us with the role you are interested in.')}</p>
      <a className="text-link" href={'mailto:'+email+'?subject='+encodeURIComponent(t('[팍스텍] 채용 문의','[PAXTEK] Careers inquiry'))}>{email}<Mail size={17}/></a>
    </div>
  }
}

export function CustomerSupport(){
  const {t,nav,supportTopic,selectSupport}=useSite()
  return <div className="wrap support-layout">
    <div className="section-heading">
      <div className="eyebrow">Customer support</div>
      <h2>{t(nav.support)}</h2>
    </div>
    <div className="support-main">
      <div className="support-choices" role="group" aria-label={t('고객지원 항목','Support topics')}>
        {topics.map(([key,ko,en])=><button key={key} aria-pressed={key===supportTopic}
          onClick={()=>selectSupport(key)}>{t(ko,en)}</button>)}
      </div>
      <div className="support-content" key={supportTopic}><SupportContent/></div>
    </div>
  </div>
}
