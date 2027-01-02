import {ArrowUpRight, Grid2X2, Scan} from 'lucide-react'
import {editions} from './routes'
import {designs} from '../designs'
import {originalHref} from '../urls'
import {number} from '../data'
import {Link, Navigation, resource, usePage} from './navigation'
import {Language} from './shared'
import {Corporate} from './corporate'
import {Indexed} from './indexed'
import {Book} from './book'
import {Panels} from './panels'
import './common.css'
import './catalog.css'
import './corporate.css'
import './indexed.css'
import './book.css'
import './panels.css'
import './gallery.css'

const descriptions=[
  ['건설 현장과 기술을 담은 전면 배너','Full-width industrial photography'],
  ['대표 밸브 4종의 사진과 사양','Four featured valves and their specs'],
  ['밀양 사업장의 공정과 보유 설비','Machines and production stages'],
  ['에너지 회수 기술과 환경 정책','Energy recovery and ESG policies'],
  ['도면과 단면으로 살펴보는 밸브','Valve drawings and cross sections'],
  ['기업 소개에 이어지는 제품 쇼케이스','Company profile with a product showcase'],
  ['메뉴별 기업 정보와 기술 자료','Company and technology by topic'],
  ['제품군별 검색과 사진·목록 전환','Filter models and switch views'],
  ['책장을 넘기며 읽는 공장 이야기','A factory story told in chapters'],
  ['다섯 장의 사진에서 고르는 주제','Five photos open five topics'],
  ['밸브 3종의 외형과 제조 공정','Three valve families and production'],
  ['CMJ160으로 시작하는 회사 이야기','Meet PAXTEK through the CMJ160']
]
const originals=designs.map(({id,name})=>({id,label:name,single:true}))
const allDesigns=[...originals,...editions].sort((a,b)=>a.id-b.id)
const groups=[
  {key:'',name:['전체','All'],items:allDesigns},
  {key:'single',name:['원페이지','Single page'],items:originals},
  {key:'multi',name:['다중 페이지','Multi-page'],items:editions},
  {key:'latest',name:['새 시안','Latest'],items:originals.filter(d=>[11,12].includes(d.id))}
]

function DesignPreview({design:{id,label,single}}){
  const {t,en}=usePage()
  const Anchor=single?'a':Link
  const destination=single?{href:originalHref(id,en)}:{to:'/'+id}
  return <Anchor {...destination} data-id={id} aria-label={t(id+'안 ','Design '+id+' ')+t(label)}>
    <figure>
      <img alt="" width="1440" height="900" src={resource('/previews/'+(en?'en-':'')+id+'.webp')}/>
    </figure>
    <div className="concept-title">
      <span>{number(id)}</span>
      <h2>{t(label)}</h2>
      <ArrowUpRight size={19} strokeWidth={1.65}/>
    </div>
    <p>{t(descriptions[id-1])}</p>
  </Anchor>
}

function DesignIndex(){
  const {t,params,go}=usePage()
  const group=groups.find(g=>g.key===params.get('group'))||groups[0]
  const latest=group.key==='latest'
  const large=params.get('size')==='large'
  return <div className="choice-index">
    <header>
      <span className="wordmark"><img src={resource('/images/paxtek.png')} alt="PAXTEK"/></span>
      <h1>{t('홈페이지 시안 비교','Website concepts')}</h1>
      <Language/>
    </header>
    <main tabIndex={-1}>
      <div className="concept-tools">
        <div className="concept-filter" role="group" aria-label={t('페이지 구성','Page structure')}>
          {groups.map(({key,name,items})=><button key={key} aria-pressed={key===group.key} onClick={()=>go(null,{group:key},true)}>
            {t(name)}<span>{items.length}</span>
          </button>)}
        </div>
        {!latest&&<button className="concept-size" onClick={()=>go(null,{size:large?null:'large'},true)}
          aria-label={large?t('작게 보기','Compact previews'):t('크게 보기','Large previews')}>
          {large?<Grid2X2 size={18}/>:<Scan size={19}/>}
          <span>{large?t('작게 보기','Compact previews'):t('크게 보기','Large previews')}</span>
        </button>}
      </div>
      <div className={'concept-grid'+(latest?' is-large is-pair':large?' is-large':'')}>
        {group.items.map(item=><DesignPreview key={item.id} design={item}/>)}
      </div>
    </main>
  </div>
}
function Screens(){
  const {id}=usePage()
  const Design=({7:Corporate,8:Indexed,9:Book,10:Panels})[id]||DesignIndex
  return <div className="px-page" data-design={id||'designs'}><Design/></div>
}
export function NewApp(){
  return <Navigation><Screens/></Navigation>
}
