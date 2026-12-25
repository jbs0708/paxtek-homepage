import { products } from '../data.js'

export const editions = [
  { id: 7, label: ['기업형 웹사이트','Corporate website'], summary: ['기업 정보와 제품, 생산 기술을 메뉴별 페이지로 나눴습니다.', 'Separate pages for the company, products and manufacturing.'] },
  { id: 8, label: ['제품 카탈로그','Product catalog'], summary: ['제품군을 고르고 사진 또는 사양 목록에서 모델을 찾습니다.', 'Browse by category, product image or specifications.'] },
  { id: 9, label: ['디지털 회사소개서','Company profile'], summary: ['책장을 넘기듯 팍스텍의 이야기와 공정을 살펴봅니다.', 'Explore PAXTEK and its processes one chapter at a time.'] },
  { id: 10, label: ['사진으로 보는 팍스텍','Photographic index'], summary: ['사진을 선택하면 해당 주제의 상세 화면이 펼쳐집니다.', 'Choose a photograph to open that part of PAXTEK.'] }
]

export const topics = ['company','products','technology','esg','contact']
export const routes = ['designs', ...editions.flatMap(({id}) =>
  ['',...topics,'library',...products.map(p=>'products/'+p.id)]
    .map(part => part ? id+'/'+part : String(id))
)]
