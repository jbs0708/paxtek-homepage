import { ArrowRight, ChevronRight, Download, Mail, Phone } from 'lucide-react'
import {phone,email} from '../data'
import {usePage,Link,labels} from './navigation'
import {Compare,Logo,Language,MenuButton} from './shared'
import {Categories} from './parts'
import {Contents} from './contents'

const sections=['products','library','company','technology','esg','contact']
export function Indexed(){
  const {t,en,path,section,product}=usePage()
  const heading=section==='products'?t('제품 카탈로그','Product catalog'):t(labels[section])
  return <div className="index-layout">
    <aside className="idx-rail">
      <div className="idx-head"><Logo/><div><Language/><MenuButton order={sections}/></div></div>
      <div className="idx-pages">
        <Link to="products" className="idx-title">{t('제품 카탈로그','Product catalog')}</Link>
        <Categories sidebar/>
        <nav>
          {sections.slice(1).map(k=><Link key={k} to={k} aria-current={section===k?'page':undefined}>
            {t(labels[k])}{k==='library'?<Download size={16}/>:<ChevronRight size={16}/>}
          </Link>)}
        </nav>
      </div>
      <div className="idx-base"><a href={'tel:'+phone}><Phone size={15}/>{en?'+82 55 355 7830':'055-355-7830'}</a><a href={'mailto:'+email}><Mail size={15}/>{email}</a><Compare/></div>
    </aside>
    <div className="idx-region">
      <div className="idx-context">
        <div><span>PAXTEK</span><ChevronRight size={14}/><Link to={section}>{heading}</Link>{product&&<><ChevronRight size={14}/>{product.model}</>}</div>
        <Language/>
      </div>
      <main tabIndex={-1} key={path}>
        {!product&&<h1>{heading}</h1>}
        <Contents/>
        <div className="idx-mobile-bottom"><Compare/><Link to="contact">{t('제품 문의','Contact')}<ArrowRight size={16}/></Link></div>
      </main>
    </div>
  </div>
}
