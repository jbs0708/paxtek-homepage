// Public numbers stay fixed as we add both single-page and multi-page designs.
export const designs = [
  { id: 1, name: ['기업 소개', 'Company'], theme: 1 },
  { id: 2, name: ['제품 쇼케이스', 'Products'], theme: 2 },
  { id: 3, name: ['생산 기술', 'Manufacturing'], theme: 3 },
  { id: 4, name: ['지속가능경영', 'Sustainability'], theme: 4 },
  { id: 5, name: ['연구개발', 'Engineering'], theme: 5 },
  { id: 6, name: ['기업 소개 + 제품 쇼케이스', 'Company & products'], theme: 1, productShowcase: true },
  { id: 11, name: ['유압 설계와 제품', 'Design & products'], theme: 5, story: 'flow', productShowcase: true },
  { id: 12, name: ['대표 제품과 기업 소개', 'Valve & company'], theme: 1, story: 'valve' }
]

export const singlePage = path => designs.find(d => path === '/'+d.id)
