import { resource } from './urls.js'
// Localized values are always [Korean, English].
export const number = n => String(n).padStart(2, '0')
export const photo = id => resource('/images/' + id + '.webp')
export const phone = '+82553557830'
export const email = 'paxtek@paxtek.co.kr'
export const address = ['경상남도 밀양시 부북면 사포산단중앙로 88-34', '88-34, Saposandanjungang-ro, Bubuk-myeon, Miryang-si, Gyeongnam 50404, Korea']
export const nav = {
  company: ['회사소개', 'Company'],
  products: ['제품소개', 'Products'],
  technology: ['기술과 품질', 'Technology'],
  plant: ['밀양 사업장', 'Miryang plant'],
  esg: ['지속가능경영', 'Sustainability'],
  contact: ['문의하기', 'Contact us']
}
export const orders = [
  ['company','products','technology','esg'],
  ['products','technology','company','esg'],
  ['technology','products','company','esg'],
  ['esg','company','technology','products'],
  ['technology','company','products','esg']
]

export const history = [
  ['2000', '9월 팍스텍㈜ 설립', 'Pax Technology Inc. established in September'],
  ['2002', '일본 미쓰비시중공업과 거래 시작', 'First orders from Mitsubishi Heavy Industries in Japan'],
  ['2003', '파커코리아와 거래 시작', 'Began supplying Parker Korea'],
  ['2005', '특장차 제조사 광림과 거래 시작', 'Began supplying special-purpose vehicle manufacturer Kanglim'],
  ['2008', '굴착기 유압 전문기업 제일유압과 거래 시작', 'Began supplying excavator hydraulics specialist Jeil Hydraulics'],
  ['2011', '경남 밀양 사포산업단지로 이전', 'Moved to the Sapo Industrial Complex in Miryang'],
  ['2012', '이튼코리아와 거래 시작', 'Began supplying Eaton Korea'],
  ['2020', '기업부설연구소 인정, 대형 굴착기용 메인 컨트롤 밸브 개발 국책과제 참여', 'Received recognition for our R&D center and joined a national project for large excavator control valves'],
  ['2024', 'RT 크레인용 메인 컨트롤 밸브 개발 국책과제 참여', 'Joined a national project on main control valves for rough-terrain cranes'],
  ['2026', '에너지 회수 장치 특허 2건 등록', 'Registered two patents for energy recovery devices']
]
export const credentials = [
  ['ISO 9001:2015', '유압 밸브의 설계, 개발, 가공, 조립 및 시험에 대한 품질경영시스템 인증', 'Quality management certification covering hydraulic valve design, development, machining, assembly and testing'],
  ['R&D', '팍스텍㈜ 기술연구소 기업부설연구소 인정', 'Recognized in-house research and development center'],
  ['MAIN-BIZ', '경영혁신형 중소기업 확인', 'Recognition as an innovative SME in business management'],
  ['10-2958658', '에너지 회수 장치 특허 · 2026년 4월 24일 등록', 'Patent for an energy recovery device, registered April 24, 2026'],
  ['10-3017731', '에너지 회수 장치 특허 · 2026년 9월 7일 등록', 'Patent for an energy recovery device, registered September 7, 2026']
]

export const categories = [
  ['전체','All'],
  ['제어 밸브','Control valves'],
  ['기능 밸브','Function valves'],
  ['에너지 회수·기타','Energy & more']
]
const pressure = ['정격 압력','Rated pressure']
const flow = ['정격 유량','Rated flow']
const control = ['조작 방식','Actuation']
const actuation = ['파일럿 / 수동','Pilot / manual']
export const products = [
  {
    id:'cmj160', model:'CMJ160', family:'MCV', cat:1,
    name:['메인 컨트롤 밸브','Main Control Valve'],
    desc:['트럭 크레인과 특장차에 사용하는 밸브입니다. 병렬 회로와 조립식 밸브 구조로 여러 동작에 필요한 유량을 정밀하게 제어합니다.','A sectional valve for truck cranes and special-purpose vehicles. A parallel circuit meters flow for simultaneous movements.'],
    specs:[[pressure,'300 bar'],[flow,'160 L/min'],[control,actuation]],
    views:['cmj160']
  },
  {
    id:'cmj80', model:'CMJ80', family:'MCV', cat:1,
    name:['메인 컨트롤 밸브','Main Control Valve'],
    desc:['오픈 센터 회로를 적용한 방향 제어 밸브입니다. 장비의 작업 조건에 따라 밸브 섹션을 조합하고 스풀 특성을 조정할 수 있습니다.','An open-center directional valve with modular sections and spool metering characteristics that can be adapted to the machine.'],
    specs:[[pressure,'230 bar'],[flow,'80 L/min'],[control,actuation]],
    views:['cmj80','cmj-cut','cmj-schematic'], file:'mcv'
  },
  {
    id:'cme100', model:'CME100', family:'MCV', cat:1,
    name:['메인 컨트롤 밸브','Main Control Valve'],
    desc:['장비의 여러 구동부에 작동유를 분배하는 메인 컨트롤 밸브입니다. 사용 장비와 필요한 동작에 맞춰 밸브 구성을 상담할 수 있습니다.','Distributes hydraulic fluid to multiple actuators. Our team can help select a configuration for the machine and its movements.'],
    views:['cme100']
  },
  {
    id:'rcs200', model:'RCS200', family:'RCV', cat:1,
    name:['원격 조작 밸브','Remote Control Valve'],
    desc:['단축 레버로 파일럿 압력을 조절합니다. 최대 10개 섹션을 연결할 수 있어 건설기계와 농기계의 조작부를 다양하게 구성할 수 있습니다.','A single-axis lever controls pilot pressure. Stack up to ten sections for construction and agricultural machinery.'],
    specs:[[['최대 입구 압력','Max. inlet pressure'],'100 bar'],[['최대 제어 유량','Max. control flow'],'15 L/min'],[['섹션 구성','Sections'],'1–10']],
    views:['rcs200','rcs-cut','rcs-schematic'],file:'rcs'
  },
  {
    id:'eppr-shuttle', model:'EPPR', family:'EPC', cat:1,
    name:['비례 제어 매니폴드','EPPR Control Manifold'],
    desc:['전기 신호에 따라 유압을 조절하는 매니폴드입니다. 셔틀형과 표준형 두 가지 구성을 제공합니다.','A manifold for regulating hydraulic pressure in response to electrical signals. Available in shuttle and standard configurations.'],
    views:['eppr-shuttle','eppr'],labels:[['셔틀형','Shuttle'],['표준형','Standard']]
  },
  {
    id:'cbv60', model:'CBV60', family:'CBV', cat:2,
    name:['카운터 밸런스 밸브','Counterbalance Valve'],
    desc:['하중을 지탱하고 내리는 동작에 사용하는 밸브입니다. 부하에 의해 구동부가 움직일 때 작동유의 흐름을 조절합니다.','Controls flow from an actuator under load during holding and lowering operations.'],
    views:['cbv60']
  },
  {
    id:'dpcf', model:'DPCF', family:'PCV', cat:2,
    name:['파일럿 체크 밸브','Pilot Check Valve'],
    desc:['작동유의 역류를 막고 파일럿 압력이 가해질 때 반대 방향으로 흐름을 허용합니다. 단면도에서 내부 스프링과 유로를 확인할 수 있습니다.','Blocks reverse flow until pilot pressure opens the valve. The cross section shows the internal springs and flow paths.'],
    views:['dpcf','dpcf-cut']
  },
  {
    id:'dpcr', model:'DPCR', family:'PCV', cat:2,
    name:['파일럿 체크 밸브','Pilot Check Valve'],
    desc:['파일럿 신호로 역방향 흐름을 제어하는 체크 밸브입니다. 구동부가 작업 위치를 유지해야 하는 유압 회로에 사용합니다.','Uses a pilot signal to control reverse flow in circuits where actuators need to hold a working position.'],
    views:['dpcr','dpcr-cut']
  },
  {
    id:'spc', model:'SPC', family:'PCV', cat:2,
    name:['파일럿 체크 밸브','Pilot Check Valve'],
    desc:['한 방향으로 작동유를 통과시키고 역방향의 흐름은 파일럿 압력으로 제어합니다.','Allows fluid to pass in one direction and uses pilot pressure to control flow in the reverse direction.'],
    views:['spc']
  },
  {
    id:'hrdv', model:'HRDV', family:'HRDV', cat:2,
    name:['잠금·댐핑 밸브','Lock & Damping Valve'],
    desc:['구동부의 위치를 유지하고 움직임에 따른 충격을 줄이는 잠금 및 댐핑 기능을 하나의 밸브에 담았습니다.','Combines locking and damping in a single valve to hold position and cushion changes in motion.'],
    views:['hrdv','hrdv-cut','hrdv-side'],labels:[['외형','Exterior'],['단면','Section'],['측면 단면','Side section']]
  },
  {
    id:'recovery', model:'Recovery Valve', family:'ENERGY', cat:3,
    name:['에너지 회수 밸브','Energy Recovery Valve'],
    desc:['유압 장비의 동작 중 발생하는 에너지를 회수하는 회로에 사용하는 밸브입니다. 팍스텍은 에너지 회수 장치에 관한 특허 2건을 보유하고 있습니다.','A valve for circuits that capture energy during machine operation. PAXTEK holds two patents for energy recovery devices.'],
    views:['recovery','recovery-kit','recovery-front'],labels:[['외형','Exterior'],['조립체','Assembly'],['정면','Front']]
  },
  {
    id:'booster', model:'Hydraulic Booster', family:'BOOSTER', cat:3,
    name:['유압 증압기','Hydraulic Booster'],
    desc:['유압 회로에서 특정 구간에 더 높은 압력이 필요할 때 공급 압력을 높여 줍니다.','Increases the supply pressure where a particular part of a hydraulic circuit requires higher pressure.'],
    views:['booster']
  },
  {
    id:'rlv32', model:'RLV32', family:'RLV', cat:3,
    name:['롤러 레버 밸브','Roller Lever Valve'],
    desc:['롤러가 눌리면 공기의 흐름을 전환하고, 힘이 풀리면 스프링으로 복귀하는 3포트 2위치 공압 밸브입니다.','A three-port, two-position pneumatic valve. Pressing the roller switches airflow and a spring returns it when released.'],
    specs:[['RLV32-10','0–10 bar'],['RLV32-30','0–30 bar'],[['포트','Port'],'PF 1/4']],
    views:['rlv32','rlv32-side'],labels:[['정면','Front'],['측면','Side']],file:'rlv'
  }
]
export const byId = id => products.find(p => p.id === id)
export const viewLabels = [['외형','Exterior'],['단면','Section'],['도면','Drawing']]

export const processSteps = [
  { name:['정밀 가공','Machining'], photo:'workshop', title:['머시닝센터 24대로 밸브 몸체를 가공합니다.','24 machining centers shape our valve bodies.'], text:['머시닝센터와 CNC 선반, 호닝기를 사용해 밸브 몸체의 유로와 스풀을 가공합니다. 장비마다 필요한 사양이 달라 소량 다품종 생산에도 대응합니다.','Our machining centers, CNC lathes and honing machines produce flow passages and spools for a variety of machine specifications, including small production runs.'] },
  { name:['정밀 측정','Measurement'], photo:'lab', title:['가공한 부품의 치수와 표면을 확인합니다.','We measure dimensions and surface finish.'], text:['3차원 측정기로 치수를 확인하고 원통도와 진원도, 표면 조도를 측정해 부품이 설계 기준에 맞는지 검사합니다.','We check machined parts against design requirements using coordinate measurement, cylindricity, roundness and surface roughness instruments.'] },
  { name:['조립과 시험','Assembly & testing'], photo:'test', title:['성능 시험기 6대로 밸브 동작을 검증합니다.','Six test benches verify valve performance.'], text:['세척한 부품을 조립한 뒤 시험 장비에 연결합니다. 작동 압력과 유량에 따른 밸브의 제어 특성을 확인합니다.','After washing and assembly, we connect each valve to a test bench to check its response to changes in pressure and flow.'] }
]
export const esg = [
  { letter:'E', en:'Environment', name:['환경경영','Environment'], text:['가공과 시험에 쓰이는 에너지와 자원을 절약하고, 유압 장비의 에너지를 회수하는 기술을 연구합니다.','We work to reduce energy and material use in machining and testing, and research ways to recover energy in hydraulic equipment.'], file:'environment',doc:['환경경영방침','Environmental policy'] },
  { letter:'S', en:'Social', name:['안전과 인권','Safety & people'], text:['작업자가 직접 현장의 위험 요인을 찾고 개선할 수 있도록 안전 교육과 훈련을 실시합니다.','We train employees to identify hazards on the shop floor and take action to improve working conditions.'],file:'safety',doc:['안전보건경영방침','Health and safety policy'] },
  { letter:'G', en:'Governance', name:['윤리경영','Governance'], text:['모든 임직원이 지켜야 하는 인권·윤리 기준을 세우고 협력사와의 거래에서 공정성과 투명성을 지킵니다.','Our human rights and ethics charter sets standards for our employees and calls for fair, transparent dealings with suppliers.'],file:'ethics',doc:['인권·윤리헌장','Human rights and ethics charter'] }
]
