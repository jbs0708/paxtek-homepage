import {useState,useEffect} from 'react'
import {ArrowRight,ArrowUpRight,Grid2X2,X} from 'lucide-react'
import {number} from '../data'
import {Link,usePage,labels,img} from './navigation'
import {Compare,Logo,Language,MenuButton} from './shared'
import {Contents} from './contents'

const panels=[
  {key:'products',photo:'spools',en:'Products',summary:['제어 밸브부터 에너지 회수 밸브까지','From main control to energy recovery valves']},
  {key:'technology',photo:'machining',en:'Manufacturing',summary:['밀양 공장의 가공, 측정, 조립과 시험','Machining, inspection, assembly and testing']},
  {key:'company',photo:'field',en:'Company',summary:['2000년부터 이어온 유압 기술','Hydraulic engineering since 2000']},
  {key:'esg',photo:'river',en:'Sustainability',summary:['환경, 안전과 인권, 윤리경영','Environment, people and governance']},
  {key:'contact',photo:'mct',en:'Contact',summary:['제품 상담과 밀양 본사 위치','Product inquiries and plant location']}
]
const downloads={key:'library',photo:'craft',en:'Downloads'}
export function Panels(){
  const {section,path,go,product,t,en}=usePage()
  const [active,setActive]=useState(0)
  const i=panels.findIndex(p=>p.key===section)
  const item=panels[i]||downloads
  const next=panels[(i+1)%panels.length]
  useEffect(()=>{
    const close=e=>{
      if(e.key==='Escape'&&section!=='home'&&!e.target.closest('dialog,input')&&!document.querySelector('dialog[open]'))go(product?'products':'home')
    }
    window.addEventListener('keydown',close)
    return ()=>window.removeEventListener('keydown',close)
  })
  return <div className="photo-site">
    <div className="photos-head">
      <Logo/>
      <div>{section!=='home'&&<Link className="photos-return" to="home"><Grid2X2 size={17}/>{t('전체 보기','Overview')}</Link>}
        <Link className="photos-docs" to="library">{t('자료실','Downloads')}</Link>
        <Language/><MenuButton order={[...panels.map(p=>p.key),'library']}/>
      </div>
    </div>
    <main key={path} tabIndex={-1} className={section==='home'?'photos-root':'photos-open'}>
      {section==='home'?<>
        <h1 className="px-sr">{t('팍스텍 유압 기술과 제품','PAXTEK products and hydraulic engineering')}</h1>
        <nav className="photos-nav" aria-label={t('주요 메뉴','Explore PAXTEK')}>
          {panels.map(({photo,key,en:caption,summary},j)=><Link to={key} key={key} className={'photos-item slot-'+key+(active===j?' is-open':'')} onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(j)}} onFocus={()=>setActive(j)}>
            <img src={img(photo)} alt=""/>
            <div className="photos-marker"><span>{number(j+1)}</span></div>
            <div className="photos-label">
              {!en&&<span>{caption}</span>}
              <strong>{t(labels[key])}</strong>
              <div><p>{t(summary)}</p></div>
            </div>
            <ArrowUpRight className="photos-arrow" size={34} strokeWidth={1.45}/>
          </Link>)}
        </nav>
      </>:<>
        <div className={'photos-left slot-'+section}>
          <img src={img(item.photo)} alt=""/>
          <Link to="home" aria-label={t('전체 메뉴로 돌아가기','Return to index')}><X size={24}/></Link>
          <div>{!en&&<span>{item.en}</span>}{product?<strong>{t(labels[section])}</strong>:<h1>{t(labels[section])}</h1>}</div>
        </div>
        <div className="photos-right"><Contents/>
          <Link className="photos-next" to={next.key}><span>{t('다음','Next')}</span>{t(labels[next.key])}<ArrowRight size={22}/></Link>
        </div>
      </>}
    </main>
    <div className="photos-base"><span>© PAXTEK</span><Compare/></div>
  </div>
}
