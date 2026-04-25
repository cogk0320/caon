import { useState, useEffect } from 'react'
import Head from 'next/head'
import styles from '../styles/Home.module.css'

// ── 차량 DB
const CARS = [
  {id:1,brand:'현대',name:'캐스퍼',filter:'hyundai',type:'small',svgType:'small',tags:['hot'],r:0.018,trims:[{n:'스마트',p:1515},{n:'모던',p:1715},{n:'인스퍼레이션',p:1915}],colors:[{n:'아이보리 화이트',p:0},{n:'크리미 화이트 펄',p:9},{n:'어비스 블랙 펄',p:9}],opts:[{n:'없음',p:0},{n:'선루프',p:55},{n:'빌트인캠',p:30}]},
  {id:2,brand:'현대',name:'아반떼',filter:'hyundai',type:'small',svgType:'small',tags:['hot'],r:0.0175,trims:[{n:'스마트',p:2098},{n:'모던',p:2348},{n:'인스퍼레이션',p:2698}],colors:[{n:'어비스 블랙 펄',p:0},{n:'문라이트 블루 펄',p:9},{n:'세레니티 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'현대 스마트센스',p:140},{n:'프리미엄 패키지',p:220}]},
  {id:3,brand:'현대',name:'소나타',filter:'hyundai',type:'mid',svgType:'sedan',tags:['hot'],r:0.0168,trims:[{n:'스마트',p:2893},{n:'모던',p:3143},{n:'인스퍼레이션',p:3543}],colors:[{n:'어비스 블랙 펄',p:0},{n:'쉬머링 실버',p:0},{n:'크리스탈 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120},{n:'빌트인캠',p:47}]},
  {id:4,brand:'현대',name:'그랜저',filter:'hyundai',type:'large',svgType:'large',tags:['hot'],r:0.016,trims:[{n:'르블랑',p:4108},{n:'캘리그래피',p:4558},{n:'캘리그래피 풀옵',p:5108}],colors:[{n:'어비스 블랙 펄',p:0},{n:'문라이트 블루 펄',p:9},{n:'크리스탈 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120},{n:'렉시콘 사운드',p:120}]},
  {id:5,brand:'현대',name:'투싼',filter:'hyundai',type:'suv',svgType:'suv',tags:['hot'],r:0.017,trims:[{n:'스마트',p:2815},{n:'모던',p:3115},{n:'인스퍼레이션',p:3515}],colors:[{n:'어비스 블랙 펄',p:0},{n:'캐리비안 블루',p:9},{n:'크리스탈 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120},{n:'현대 스마트센스',p:140}]},
  {id:6,brand:'현대',name:'싼타페',filter:'hyundai',type:'suv',svgType:'suv',tags:[],r:0.0162,trims:[{n:'익스클루시브',p:3847},{n:'프리미엄',p:4247},{n:'캘리그래피',p:4847}],colors:[{n:'어비스 블랙 펄',p:0},{n:'크리스탈 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120}]},
  {id:7,brand:'현대',name:'팰리세이드',filter:'hyundai',type:'suv',svgType:'suv',tags:[],r:0.0158,trims:[{n:'익스클루시브',p:4378},{n:'프레스티지',p:4878},{n:'캘리그래피',p:5478}],colors:[{n:'어비스 블랙 펄',p:0},{n:'크리스탈 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:150}]},
  {id:8,brand:'현대',name:'아이오닉5',filter:'ev',type:'ev',svgType:'ev',tags:['ev','hot'],r:0.0152,trims:[{n:'스탠다드 2WD',p:4755},{n:'롱레인지 2WD',p:5255},{n:'롱레인지 AWD',p:5655}],colors:[{n:'아틀라스 화이트',p:0},{n:'세이지 그린',p:12},{n:'그라비티 골드',p:12}],opts:[{n:'없음',p:0},{n:'비전루프',p:85},{n:'어드밴스드 패키지',p:220}]},
  {id:9,brand:'현대',name:'아이오닉6',filter:'ev',type:'ev',svgType:'ev',tags:['ev','new'],r:0.015,trims:[{n:'스탠다드 2WD',p:4898},{n:'롱레인지 2WD',p:5398},{n:'롱레인지 AWD',p:5798}],colors:[{n:'울트라 화이트',p:0},{n:'세라믹 스카이 블루',p:12}],opts:[{n:'없음',p:0},{n:'이노베이션 패키지',p:240}]},
  {id:10,brand:'기아',name:'레이',filter:'kia',type:'small',svgType:'small',tags:['hot'],r:0.018,trims:[{n:'트렌디',p:1505},{n:'프레스티지',p:1705},{n:'시그니처',p:1905}],colors:[{n:'클리어 화이트',p:0},{n:'스노우 화이트 펄',p:9}],opts:[{n:'없음',p:0},{n:'선루프',p:50}]},
  {id:11,brand:'기아',name:'K5',filter:'kia',type:'mid',svgType:'sedan',tags:['new'],r:0.0165,trims:[{n:'트렌디',p:2738},{n:'프레스티지',p:3038},{n:'시그니처',p:3438}],colors:[{n:'클리어 화이트',p:0},{n:'스노우 화이트 펄',p:9},{n:'카본 그레이',p:0}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120},{n:'HDA 패키지',p:140}]},
  {id:12,brand:'기아',name:'K8',filter:'kia',type:'large',svgType:'large',tags:['new'],r:0.0162,trims:[{n:'트렌디',p:3878},{n:'노블레스',p:4278},{n:'시그니처',p:4878}],colors:[{n:'클리어 화이트',p:0},{n:'어비스 블랙 펄',p:0}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120}]},
  {id:13,brand:'기아',name:'스포티지',filter:'kia',type:'suv',svgType:'suv',tags:['hot'],r:0.0168,trims:[{n:'트렌디',p:2815},{n:'프레스티지',p:3115},{n:'시그니처',p:3515}],colors:[{n:'클리어 화이트',p:0},{n:'정글 그린',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120}]},
  {id:14,brand:'기아',name:'쏘렌토',filter:'kia',type:'suv',svgType:'suv',tags:['hot'],r:0.0163,trims:[{n:'트렌디',p:3378},{n:'프레스티지',p:3778},{n:'시그니처',p:4278}],colors:[{n:'클리어 화이트',p:0},{n:'어비스 블랙 펄',p:0},{n:'문빔',p:9}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120},{n:'7인승 패키지',p:130}]},
  {id:15,brand:'기아',name:'카니발',filter:'kia',type:'suv',svgType:'minivan',tags:['hot'],r:0.016,trims:[{n:'프레스티지',p:3798},{n:'노블레스',p:4198},{n:'시그니처',p:4798}],colors:[{n:'클리어 화이트',p:0},{n:'어비스 블랙 펄',p:0}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:150}]},
  {id:16,brand:'기아',name:'EV6',filter:'ev',type:'ev',svgType:'ev',tags:['ev','hot'],r:0.0152,trims:[{n:'스탠다드 2WD',p:4478},{n:'롱레인지 2WD',p:4978},{n:'롱레인지 AWD',p:5378}],colors:[{n:'스노우 화이트 펄',p:9},{n:'어비스 블랙 펄',p:0}],opts:[{n:'없음',p:0},{n:'GT라인 패키지',p:180}]},
  {id:17,brand:'기아',name:'EV9',filter:'ev',type:'ev',svgType:'ev',tags:['ev','new'],r:0.0148,trims:[{n:'에어 2WD',p:6929},{n:'어스 2WD',p:7529},{n:'GT라인 AWD',p:8529}],colors:[{n:'스노우 화이트 펄',p:9},{n:'어비스 블랙 펄',p:0}],opts:[{n:'없음',p:0},{n:'릴렉션 시트',p:220}]},
  {id:18,brand:'제네시스',name:'G70',filter:'genesis',type:'large',svgType:'luxury',tags:['lux'],r:0.0155,trims:[{n:'2.0T 스탠다드',p:4250},{n:'2.0T 어드밴스드',p:4750},{n:'3.3T 스포츠',p:5550}],colors:[{n:'하이마트 화이트',p:0},{n:'마제스틱 블랙',p:0},{n:'어비스 블루',p:12}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:120}]},
  {id:19,brand:'제네시스',name:'G80',filter:'genesis',type:'large',svgType:'luxury',tags:['lux'],r:0.0152,trims:[{n:'2.5T 스탠다드',p:5980},{n:'2.5T 어드밴스드',p:6580},{n:'3.5T 스포츠',p:7580}],colors:[{n:'하이마트 화이트',p:0},{n:'마제스틱 블랙',p:0}],opts:[{n:'없음',p:0},{n:'렉시콘 사운드',p:150}]},
  {id:20,brand:'제네시스',name:'GV80',filter:'genesis',type:'suv',svgType:'suv',tags:['lux','hot'],r:0.015,trims:[{n:'2.5T 스탠다드',p:6480},{n:'2.5T 어드밴스드',p:7080},{n:'3.5T 프레스티지',p:8180}],colors:[{n:'하이마트 화이트',p:0},{n:'마제스틱 블랙',p:0}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:150}]},
  {id:21,brand:'제네시스',name:'G90',filter:'genesis',type:'large',svgType:'luxury',tags:['lux'],r:0.0148,trims:[{n:'3.5T 기본',p:8440},{n:'3.5T 프레스티지',p:9440},{n:'롱휠베이스',p:11440}],colors:[{n:'하이마트 화이트',p:0},{n:'마제스틱 블랙',p:0}],opts:[{n:'없음',p:0},{n:'마사지 시트',p:200}]},
  {id:22,brand:'BMW',name:'3시리즈',filter:'import',type:'lux',svgType:'luxury',tags:['lux','hot'],r:0.015,trims:[{n:'320i',p:5410},{n:'330i',p:6290},{n:'M340i',p:7890}],colors:[{n:'알파인 화이트',p:0},{n:'블랙 사파이어',p:0},{n:'포르티마오 블루',p:120}],opts:[{n:'없음',p:0},{n:'파노라마 선루프',p:180}]},
  {id:23,brand:'BMW',name:'5시리즈',filter:'import',type:'lux',svgType:'luxury',tags:['lux','hot'],r:0.0148,trims:[{n:'520i',p:6990},{n:'530i',p:8190},{n:'540i',p:9590}],colors:[{n:'알파인 화이트',p:0},{n:'블랙 사파이어',p:0}],opts:[{n:'없음',p:0},{n:'M 스포츠 패키지',p:350}]},
  {id:24,brand:'벤츠',name:'C클래스',filter:'import',type:'lux',svgType:'luxury',tags:['lux'],r:0.0149,trims:[{n:'C200',p:6130},{n:'C300',p:7290},{n:'AMG C43',p:9290}],colors:[{n:'폴라 화이트',p:0},{n:'옵시디안 블랙',p:0}],opts:[{n:'없음',p:0},{n:'파노라믹 선루프',p:170}]},
  {id:25,brand:'벤츠',name:'E클래스',filter:'import',type:'lux',svgType:'large',tags:['lux','hot'],r:0.0145,trims:[{n:'E200',p:7650},{n:'E300',p:9150},{n:'AMG E53',p:12150}],colors:[{n:'폴라 화이트',p:0},{n:'옵시디안 블랙',p:0}],opts:[{n:'없음',p:0},{n:'부메스터 사운드',p:250}]},
  {id:26,brand:'테슬라',name:'Model 3',filter:'ev',type:'ev',svgType:'ev',tags:['ev'],r:0.0148,trims:[{n:'RWD 스탠다드',p:5599},{n:'롱레인지 AWD',p:6499},{n:'퍼포먼스',p:7299}],colors:[{n:'펄 화이트',p:0},{n:'솔리드 블랙',p:130},{n:'딥 블루',p:130}],opts:[{n:'없음',p:0},{n:'풀 셀프 드라이빙',p:900}]},
  {id:27,brand:'테슬라',name:'Model Y',filter:'ev',type:'ev',svgType:'ev',tags:['ev','hot'],r:0.0146,trims:[{n:'RWD 스탠다드',p:5699},{n:'롱레인지 AWD',p:6799},{n:'퍼포먼스',p:7799}],colors:[{n:'펄 화이트',p:0},{n:'솔리드 블랙',p:130}],opts:[{n:'없음',p:0},{n:'7인승',p:130}]},
  {id:28,brand:'볼보',name:'XC60',filter:'import',type:'lux',svgType:'suv',tags:['lux'],r:0.0148,trims:[{n:'B5 AWD 모멘텀',p:6390},{n:'B5 AWD 인스크립션',p:7190}],colors:[{n:'크리스탈 화이트 펄',p:0},{n:'오닉스 블랙',p:0}],opts:[{n:'없음',p:0},{n:'바워스&윌킨스',p:220}]},
  {id:29,brand:'아우디',name:'A4',filter:'import',type:'lux',svgType:'luxury',tags:['lux'],r:0.015,trims:[{n:'35 TFSI',p:5490},{n:'40 TFSI',p:6290},{n:'45 TFSI 콰트로',p:7490}],colors:[{n:'아이비스 화이트',p:0},{n:'미토스 블랙',p:0}],opts:[{n:'없음',p:0},{n:'S라인 패키지',p:280}]},
]

const COMPANIES = [
  {n:'롯데렌탈',adj:1.045,comm:0.10},
  {n:'SK렌터카',adj:1.015,comm:0.08},
  {n:'AJ렌터카',adj:0.975,comm:0.065},
  {n:'현대캐피탈',adj:1.065,comm:0.12},
  {n:'쏘카렌트',adj:0.955,comm:0.055},
]

const BENCH = {
  small:{24:{a:36,h:46},36:{a:30,h:39},48:{a:26,h:34},60:{a:23,h:30}},
  mid:  {24:{a:70,h:88},36:{a:60,h:75},48:{a:52,h:65},60:{a:46,h:58}},
  large:{24:{a:118,h:148},36:{a:100,h:126},48:{a:87,h:110},60:{a:77,h:97}},
  suv:  {24:{a:90,h:113},36:{a:77,h:97},48:{a:67,h:84},60:{a:59,h:74}},
  ev:   {24:{a:98,h:122},36:{a:84,h:105},48:{a:73,h:91},60:{a:65,h:81}},
  lux:  {24:{a:185,h:232},36:{a:158,h:198},48:{a:138,h:172},60:{a:122,h:152}},
}

const fmt = v => Math.round(v).toLocaleString()

// SVG 차량 실루엣
const SVG_CARS = {
  sedan: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="88" rx="88" ry="6" fill="rgba(0,0,0,0.10)"/><rect x="18" y="58" width="184" height="22" rx="5" fill="${c1}"/><path d="M55 58 Q65 30 90 26 L138 26 Q160 26 168 58 Z" fill="${c1}"/><path d="M72 55 Q76 36 92 32 L132 32 Q148 35 150 55 Z" fill="${c2}" opacity="0.85"/><line x1="112" y1="32" x2="112" y2="55" stroke="white" stroke-width="2.5" opacity="0.4"/><circle cx="60" cy="80" r="14" fill="#2d3748"/><circle cx="60" cy="80" r="8" fill="#718096"/><circle cx="60" cy="80" r="3" fill="#e2e8f0"/><circle cx="162" cy="80" r="14" fill="#2d3748"/><circle cx="162" cy="80" r="8" fill="#718096"/><circle cx="162" cy="80" r="3" fill="#e2e8f0"/><ellipse cx="196" cy="64" rx="7" ry="4" fill="#fef3c7" opacity="0.9"/><ellipse cx="24" cy="64" rx="6" ry="4" fill="#fee2e2" opacity="0.8"/></svg>`,
  suv: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="89" rx="90" ry="6" fill="rgba(0,0,0,0.10)"/><rect x="14" y="44" width="192" height="34" rx="4" fill="${c1}"/><rect x="30" y="22" width="158" height="26" rx="6" fill="${c1}"/><rect x="22" y="42" width="176" height="8" fill="${c1}"/><rect x="40" y="26" width="60" height="18" rx="3" fill="${c2}" opacity="0.85"/><rect x="108" y="26" width="68" height="18" rx="3" fill="${c2}" opacity="0.85"/><rect x="38" y="20" width="144" height="4" rx="2" fill="${c1}" opacity="0.7"/><circle cx="58" cy="80" r="15" fill="#2d3748"/><circle cx="58" cy="80" r="9" fill="#718096"/><circle cx="58" cy="80" r="3.5" fill="#e2e8f0"/><circle cx="164" cy="80" r="15" fill="#2d3748"/><circle cx="164" cy="80" r="9" fill="#718096"/><circle cx="164" cy="80" r="3.5" fill="#e2e8f0"/><rect x="186" y="50" width="14" height="7" rx="2" fill="#fef3c7" opacity="0.9"/><rect x="14" y="50" width="12" height="7" rx="2" fill="#fee2e2" opacity="0.8"/></svg>`,
  ev: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="88" rx="88" ry="6" fill="rgba(0,0,0,0.10)"/><rect x="16" y="56" width="188" height="22" rx="6" fill="${c1}"/><path d="M48 56 Q58 26 88 22 L148 22 Q172 24 178 56 Z" fill="${c1}"/><path d="M62 53 Q68 30 90 27 L146 27 Q162 30 166 53 Z" fill="${c2}" opacity="0.88"/><rect x="84" y="62" width="30" height="10" rx="3" fill="#16a34a" opacity="0.9"/><text x="99" y="70" font-size="7" fill="white" text-anchor="middle" font-weight="700">EV</text><circle cx="200" cy="52" r="5" fill="#4ade80" opacity="0.8"/><circle cx="58" cy="80" r="14" fill="#1e293b"/><circle cx="58" cy="80" r="9" fill="#475569"/><circle cx="58" cy="80" r="3" fill="#e2e8f0"/><circle cx="164" cy="80" r="14" fill="#1e293b"/><circle cx="164" cy="80" r="9" fill="#475569"/><circle cx="164" cy="80" r="3" fill="#e2e8f0"/><line x1="190" y1="60" x2="204" y2="60" stroke="#fef3c7" stroke-width="3" opacity="0.9" stroke-linecap="round"/><line x1="16" y1="60" x2="28" y2="60" stroke="#bfdbfe" stroke-width="3" opacity="0.8" stroke-linecap="round"/></svg>`,
  large: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="88" rx="92" ry="6" fill="rgba(0,0,0,0.12)"/><rect x="10" y="56" width="200" height="22" rx="5" fill="${c1}"/><path d="M42 56 Q50 28 80 24 L148 24 Q172 26 178 56 Z" fill="${c1}"/><path d="M56 53 Q60 31 82 27 L106 27 L106 53 Z" fill="${c2}" opacity="0.85"/><rect x="108" y="27" width="36" height="26" fill="${c2}" opacity="0.85"/><path d="M148 27 L172 27 Q176 30 176 53 L148 53 Z" fill="${c2}" opacity="0.85"/><rect x="178" y="62" width="22" height="8" rx="2" fill="#cbd5e1" opacity="0.8"/><circle cx="55" cy="80" r="15" fill="#1e293b"/><circle cx="55" cy="80" r="9" fill="#64748b"/><circle cx="55" cy="80" r="3.5" fill="#f1f5f9"/><circle cx="168" cy="80" r="15" fill="#1e293b"/><circle cx="168" cy="80" r="9" fill="#64748b"/><circle cx="168" cy="80" r="3.5" fill="#f1f5f9"/><rect x="188" y="58" width="16" height="6" rx="1.5" fill="#fef3c7" opacity="0.95"/><rect x="10" y="58" width="14" height="6" rx="1.5" fill="#fee2e2" opacity="0.8"/></svg>`,
  minivan: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="89" rx="90" ry="6" fill="rgba(0,0,0,0.10)"/><rect x="12" y="38" width="196" height="40" rx="5" fill="${c1}"/><rect x="24" y="18" width="170" height="24" rx="4" fill="${c1}"/><rect x="32" y="22" width="50" height="16" rx="3" fill="${c2}" opacity="0.85"/><rect x="90" y="22" width="50" height="16" rx="3" fill="${c2}" opacity="0.85"/><rect x="148" y="22" width="38" height="16" rx="3" fill="${c2}" opacity="0.85"/><line x1="128" y1="40" x2="128" y2="76" stroke="rgba(0,0,0,0.18)" stroke-width="2"/><circle cx="56" cy="80" r="14" fill="#2d3748"/><circle cx="56" cy="80" r="8.5" fill="#718096"/><circle cx="56" cy="80" r="3" fill="#e2e8f0"/><circle cx="166" cy="80" r="14" fill="#2d3748"/><circle cx="166" cy="80" r="8.5" fill="#718096"/><circle cx="166" cy="80" r="3" fill="#e2e8f0"/></svg>`,
  small: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="88" rx="80" ry="6" fill="rgba(0,0,0,0.10)"/><rect x="26" y="58" width="168" height="20" rx="5" fill="${c1}"/><path d="M52 58 Q58 32 80 28 L144 28 Q162 30 166 58 Z" fill="${c1}"/><path d="M64 55 Q68 34 84 30 L140 30 Q154 33 156 55 Z" fill="${c2}" opacity="0.85"/><line x1="112" y1="30" x2="112" y2="55" stroke="white" stroke-width="2" opacity="0.4"/><line x1="166" y1="38" x2="188" y2="58" stroke="${c1}" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="80" r="13" fill="#2d3748"/><circle cx="66" cy="80" r="7.5" fill="#718096"/><circle cx="66" cy="80" r="3" fill="#e2e8f0"/><circle cx="156" cy="80" r="13" fill="#2d3748"/><circle cx="156" cy="80" r="7.5" fill="#718096"/><circle cx="156" cy="80" r="3" fill="#e2e8f0"/></svg>`,
  luxury: (c1,c2) => `<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="110" cy="89" rx="92" ry="5" fill="rgba(0,0,0,0.14)"/><rect x="12" y="58" width="196" height="20" rx="6" fill="${c1}"/><path d="M46 58 Q54 26 82 20 L148 20 Q170 22 174 58 Z" fill="${c1}"/><path d="M174 52 L196 54 L196 66 L174 66 Z" fill="${c1}"/><path d="M60 55 Q64 27 86 23 L144 23 Q162 25 162 55 Z" fill="${c2}" opacity="0.88"/><line x1="116" y1="23" x2="116" y2="55" stroke="white" stroke-width="2.5" opacity="0.4"/><rect x="12" y="64" width="196" height="3" rx="1.5" fill="#cbd5e1" opacity="0.4"/><circle cx="54" cy="80" r="16" fill="#0f172a"/><circle cx="54" cy="80" r="10" fill="#334155"/><line x1="54" y1="64" x2="54" y2="96" stroke="#94a3b8" stroke-width="2"/><line x1="38" y1="80" x2="70" y2="80" stroke="#94a3b8" stroke-width="2"/><circle cx="54" cy="80" r="3.5" fill="#e2e8f0"/><circle cx="166" cy="80" r="16" fill="#0f172a"/><circle cx="166" cy="80" r="10" fill="#334155"/><line x1="166" y1="64" x2="166" y2="96" stroke="#94a3b8" stroke-width="2"/><line x1="150" y1="80" x2="182" y2="80" stroke="#94a3b8" stroke-width="2"/><circle cx="166" cy="80" r="3.5" fill="#e2e8f0"/><path d="M190 56 L206 54 L206 60 L190 62 Z" fill="#fef9c3" opacity="0.95"/></svg>`,
}

function getCarSVG(car) {
  const palettes = {
    hyundai: ['#1e40af','#bfdbfe'],
    kia:     ['#991b1b','#fecaca'],
    genesis: ['#1e293b','#94a3b8'],
    import:  ['#1e3a5f','#bfdbfe'],
    ev:      ['#065f46','#a7f3d0'],
  }
  const [c1, c2] = palettes[car.filter] || ['#374151','#d1d5db']
  const fn = SVG_CARS[car.svgType] || SVG_CARS.sedan
  return fn(c1, c2)
}

function scoreInfo(score, annR, pct) {
  if (score >= 85) return { sc: 'ok', lbl: '✓ 합리적인 견적이야', det: `실질 연이율 ${annR.toFixed(1)}%. 시장 평균 이하의 양호한 조건이야.` }
  if (score >= 65) return { sc: 'warn', lbl: '△ 개선 여지가 있어', det: `실질 연이율 ${annR.toFixed(1)}%. 협상으로 줄일 수 있어.` }
  if (score >= 40) return { sc: 'bad', lbl: '⚠ 불리한 조건이야', det: `실질 연이율 ${annR.toFixed(1)}%. 재견적 강력 권고.` }
  return { sc: 'bad', lbl: '🚨 바가지 수준이야', det: `실질 연이율 ${annR.toFixed(1)}%. 지금 당장 다른 견적 받아봐.` }
}

export default function Home() {
  const [page, setPage] = useState('quote')
  const [filter, setFilter] = useState('all')
  const [selectedCar, setSelectedCar] = useState(null)
  const [term, setTerm] = useState(36)
  const [km, setKm] = useState(20000)
  const [dep, setDep] = useState(0)
  const [buyout, setBuyout] = useState(0)
  const [trimIdx, setTrimIdx] = useState(0)
  const [colorIdx, setColorIdx] = useState(0)
  const [optIdx, setOptIdx] = useState(0)
  const [quoteResult, setQuoteResult] = useState(null)
  const [cmpType, setCmpType] = useState('mid')
  const [cmpTerm, setCmpTerm] = useState(36)
  const [dgState, setDgState] = useState({ type:'mid', term:36, price:3200, mon:72, dep:0, rv:900 })
  const [diagResult, setDiagResult] = useState(null)
  const [contractText, setContractText] = useState('')
  const [aiResult, setAiResult] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const cars = filter === 'all' ? CARS : CARS.filter(c => c.filter === filter)

  useEffect(() => {
    if (selectedCar) {
      setTrimIdx(0); setColorIdx(0); setOptIdx(0)
    }
  }, [selectedCar])

  useEffect(() => {
    if (selectedCar) calcQuote()
  }, [selectedCar, term, km, dep, buyout, trimIdx, colorIdx, optIdx])

  useEffect(() => {
    runDiag()
  }, [dgState])

  function calcQuote() {
    const c = selectedCar
    if (!c) return
    const bp = c.trims[trimIdx].p + c.colors[colorIdx].p + c.opts[optIdx].p
    const d = bp * (dep / 100)
    const pv = bp - d
    const r = c.r * (1 + (km - 20000) / 200000)
    const n = term
    const rv = bp * Math.max(0.18, 0.55 - (n / 12) * 0.05)
    const mon = Math.round((pv - rv * Math.pow(1 + r, -n)) * r / (1 - Math.pow(1 + r, -n)))
    const total = d + mon * n + (buyout ? rv : 0)
    const annR = r * 12 * 100
    const commEst = Math.round(bp * (COMPANIES.reduce((a, b) => a + b.comm, 0) / COMPANIES.length))
    const bench = BENCH[c.type]?.[n] || BENCH.mid[36]
    const pctVsAvg = ((mon - bench.a) / bench.a * 100)
    const overpay = Math.round((mon - bench.a) * n)
    let score = 100
    if (annR > 12) score -= 40; else if (annR > 10) score -= 25; else if (annR > 8) score -= 12
    score -= Math.max(0, Math.round(Math.max(0, pctVsAvg) * 0.8))
    score = Math.max(0, Math.min(100, score))
    const recMon = Math.round((bp - rv * Math.pow(1 + c.r * 0.88, -n)) * c.r * 0.88 / (1 - Math.pow(1 + c.r * 0.88, -n)))
    const recSaving = total - (recMon * n + d + (buyout ? rv : 0))
    setQuoteResult({ mon, total, annR, commEst, pctVsAvg, overpay, score, bp, dep: d, rv, recMon, recSaving, n, trimIdx })
  }

  function runDiag() {
    const { type, term: t, price, mon, dep: d, rv } = dgState
    const adjMon = mon + d / t
    const b = BENCH[type]?.[t] || BENCH.mid[36]
    const diff = adjMon - b.a
    const overpay = Math.round(diff * t)
    const pct = (diff / b.a * 100)
    let rate = 0, pv = price - d
    if (pv > 0 && rv > 0) {
      let lo = 0, hi = 0.05
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2
        const calc = mid === 0 ? pv : (mon * (1 - Math.pow(1 + mid, -t)) / mid + rv * Math.pow(1 + mid, -t))
        if (calc > pv) lo = mid; else hi = mid
        rate = mid
      }
    }
    const annR = rate * 12 * 100
    let score = 100
    if (annR > 12) score -= 40; else if (annR > 10) score -= 25; else if (annR > 8) score -= 12
    score -= Math.max(0, Math.round(Math.max(0, pct) * 0.8))
    score = Math.max(0, Math.min(100, score))
    const recMon = Math.round((price - rv * Math.pow(1 + 0.0068, -t)) * 0.0068 / (1 - Math.pow(1 + 0.0068, -t)))
    const recSaving = Math.round((mon - recMon) * t)
    setDiagResult({ adjMon, b, diff, overpay, pct, annR, score, recMon, recSaving })
  }

  async function analyzeContract(text, imgBase64, imgType) {
    setAiLoading(true)
    setAiResult(null)
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, imageBase64: imgBase64, imageType: imgType })
      })
      const data = await res.json()
      setAiResult(data)
    } catch (e) {
      setAiResult({ error: '분석 실패. 다시 시도해봐.' })
    }
    setAiLoading(false)
  }

  function handleFileUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const base64 = ev.target.result.split(',')[1]
      analyzeContract(null, base64, file.type)
    }
    reader.readAsDataURL(file)
  }

  const navItems = [
    { id: 'quote', icon: '🚗', label: '차량 견적', badge: 'live' },
    { id: 'compare', icon: '⚖️', label: '사별 비교', badge: 'live' },
    { id: 'diagnose', icon: '🔍', label: '계약 진단', badge: 'live' },
    { id: 'upload', icon: '📄', label: '계약서 분석', badge: 'beta' },
  ]

  const soonItems = [
    { id: 'soon', icon: '📡', label: '실시간 시세', badge: 'soon' },
    { id: 'soon', icon: '👥', label: '커뮤니티 시세', badge: 'soon' },
    { id: 'soon', icon: '🔌', label: '렌트사 API', badge: 'soon' },
    { id: 'soon', icon: '👤', label: '마이페이지', badge: 'soon' },
  ]

  const sc = quoteResult ? scoreInfo(quoteResult.score, quoteResult.annR, quoteResult.pctVsAvg) : null
  const dsc = diagResult ? scoreInfo(diagResult.score, diagResult.annR, diagResult.pct) : null

  return (
    <>
      <Head>
        <title>카온 — 장기렌트카 투명 견적</title>
        <meta name="description" content="장기렌트카 모집인 수수료 없이 투명하게 비교하세요. 실질 총비용, 연이율 환산, 바가지 진단까지." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.shell}>
        {/* 사이드바 */}
        <aside className={styles.sidebar}>
          <div className={styles.sbLogo}>
            <div className={styles.sbLogoT}>카온</div>
            <div className={styles.sbLogoS}>장기렌트 투명 견적 · Beta</div>
          </div>
          <div className={styles.sbSec}>핵심 기능</div>
          {navItems.map(item => (
            <div key={item.id} className={`${styles.sbItem} ${page === item.id ? styles.active : ''}`} onClick={() => setPage(item.id)}>
              <span className={styles.sbIco}>{item.icon}</span>
              <span className={styles.sbLbl}>{item.label}</span>
              <span className={`${styles.bdg} ${styles[item.badge]}`}>{item.badge === 'live' ? 'Live' : item.badge === 'beta' ? 'Beta' : 'Soon'}</span>
            </div>
          ))}
          <div className={styles.sbDiv} />
          <div className={styles.sbSec}>준비중</div>
          {soonItems.map((item, i) => (
            <div key={i} className={styles.sbItem}>
              <span className={styles.sbIco}>{item.icon}</span>
              <span className={styles.sbLbl}>{item.label}</span>
              <span className={`${styles.bdg} ${styles.soon}`}>Soon</span>
            </div>
          ))}
          <div className={styles.sbFoot}>
            <p>추정 데이터 기반 · 오차 ±10%<br />정식 견적은 직접 확인</p>
          </div>
        </aside>

        {/* 메인 */}
        <main className={styles.main}>
          <div className={styles.topbar}>
            <div>
              <div className={styles.tbT}>
                {page === 'quote' ? '차량 견적' : page === 'compare' ? '사별 비교' : page === 'diagnose' ? '계약 진단' : page === 'upload' ? '계약서 AI 분석' : '준비중'}
              </div>
              <div className={styles.tbS}>
                {page === 'quote' ? '차량 선택 → 조건 설정 → 견적 확인' : page === 'compare' ? '동일 조건 5개사 비교' : page === 'diagnose' ? '받은 견적 바가지 여부 즉시 확인' : 'Claude AI가 불리한 조항 자동 감지'}
              </div>
            </div>
          </div>

          <div className={styles.content}>

            {/* ── 차량 견적 */}
            {page === 'quote' && (
              <div>
                <div className={styles.filterRow}>
                  {[['all','전체'],['hyundai','현대'],['kia','기아'],['genesis','제네시스'],['ev','전기차'],['import','수입차']].map(([f, label]) => (
                    <button key={f} className={`${styles.fbtn} ${filter === f ? styles.on : ''}`} onClick={() => setFilter(f)}>{label}</button>
                  ))}
                </div>
                <div className={styles.carGrid}>
                  {cars.map(car => (
                    <div key={car.id} className={`${styles.cc} ${selectedCar?.id === car.id ? styles.sel : ''}`} onClick={() => setSelectedCar(car)}>
                      <div className={styles.ccSvgWrap} dangerouslySetInnerHTML={{ __html: getCarSVG(car) }} />
                      <div className={styles.ccInfo}>
                        <div className={styles.ccBrand}>{car.brand}</div>
                        <div className={styles.ccName}>{car.name}</div>
                        <div className={styles.ccPrice}>{fmt(car.trims[0].p)}만원~</div>
                        <div className={styles.ccTags}>
                          {car.tags.map(t => <span key={t} className={`${styles.ctag} ${styles[t]}`}>{t === 'ev' ? '전기' : t === 'hot' ? '인기' : t === 'new' ? '신차' : '럭셔리'}</span>)}
                          {selectedCar?.id === car.id && <span className={`${styles.ctag} ${styles.picked}`}>선택됨</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedCar && (
                  <div>
                    <div className={styles.card}>
                      <div className={styles.cardT}>트림 / 색상 / 옵션</div>
                      <div className={styles.fld} style={{marginBottom:'0.75rem'}}>
                        <label>트림</label>
                        <select value={trimIdx} onChange={e => setTrimIdx(Number(e.target.value))}>
                          {selectedCar.trims.map((t, i) => <option key={i} value={i}>{t.n} ({fmt(t.p)}만원)</option>)}
                        </select>
                      </div>
                      <div className={styles.r2} style={{marginBottom:'0.75rem'}}>
                        <div className={styles.fld}>
                          <label>색상</label>
                          <select value={colorIdx} onChange={e => setColorIdx(Number(e.target.value))}>
                            {selectedCar.colors.map((c, i) => <option key={i} value={i}>{c.n}{c.p ? ` +${c.p}만` : ''}</option>)}
                          </select>
                        </div>
                        <div className={styles.fld}>
                          <label>추가 옵션</label>
                          <select value={optIdx} onChange={e => setOptIdx(Number(e.target.value))}>
                            {selectedCar.opts.map((o, i) => <option key={i} value={i}>{o.n}{o.p ? ` +${fmt(o.p)}만` : ''}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className={styles.cardT} style={{marginTop:'0.5rem'}}>계약 조건</div>
                      <div className={styles.optLbl}>계약 기간</div>
                      <div className={styles.optRow}>
                        {[24,36,48,60].map(t => <button key={t} className={`${styles.obtn} ${term===t?styles.on:''}`} onClick={() => setTerm(t)}>{t}개월</button>)}
                      </div>
                      <div className={styles.optLbl}>연간 주행거리</div>
                      <div className={styles.optRow}>
                        {[10000,20000,30000,40000].map(k => <button key={k} className={`${styles.obtn} ${km===k?styles.on:''}`} onClick={() => setKm(k)}>{k/10000}만km</button>)}
                      </div>
                      <div className={styles.optLbl}>선납금</div>
                      <div className={styles.optRow}>
                        {[[0,'없음'],[10,'10%'],[20,'20%'],[30,'30%']].map(([v,l]) => <button key={v} className={`${styles.obtn} ${dep===v?styles.on:''}`} onClick={() => setDep(v)}>{l}</button>)}
                      </div>
                      <div className={styles.optLbl}>만기 인수</div>
                      <div className={styles.optRow}>
                        <button className={`${styles.obtn} ${buyout===0?styles.on:''}`} onClick={() => setBuyout(0)}>안 함</button>
                        <button className={`${styles.obtn} ${buyout===1?styles.on:''}`} onClick={() => setBuyout(1)}>인수 예정</button>
                      </div>
                    </div>

                    {quoteResult && (
                      <div>
                        <div className={styles.resHero}>
                          <div className={styles.rhL}>예상 월 납입금</div>
                          <div className={styles.rhN}>{fmt(quoteResult.mon)}<span className={styles.rhU}>만원/월</span></div>
                          <div className={styles.rhS}>{selectedCar.brand} {selectedCar.name} {selectedCar.trims[trimIdx].n} · {term}개월 · 연{km/10000}만km · 선납{dep}%</div>
                          <div className={styles.rhG}>
                            <div className={styles.rhi}><div className={styles.rhiL}>실질 총비용</div><div className={styles.rhiV}>{fmt(quoteResult.total)}만</div></div>
                            <div className={styles.rhi}><div className={styles.rhiL}>실질 연이율</div><div className={styles.rhiV}>{quoteResult.annR.toFixed(1)}%</div></div>
                            <div className={styles.rhi}><div className={styles.rhiL}>모집인 수수료 추정</div><div className={styles.rhiV}>~{fmt(quoteResult.commEst)}만</div></div>
                          </div>
                        </div>

                        <div className={`${styles.scoreCard} ${styles[sc.sc]}`}>
                          <div className={styles.scTop}>
                            <div style={{flex:1}}>
                              <div className={`${styles.scVerdict} ${styles[sc.sc]}`}>{sc.lbl}</div>
                              <div className={`${styles.scSub} ${styles[sc.sc]}`}>{sc.det}</div>
                              {quoteResult.pctVsAvg !== 0 && (
                                <div className={styles.pctBadge} style={{color: sc.sc==='ok'?'#15803d':sc.sc==='warn'?'#b45309':'#b91c1c'}}>
                                  DB 평균 대비 <strong>{Math.abs(quoteResult.pctVsAvg).toFixed(2)}%</strong> {quoteResult.pctVsAvg > 0 ? '더 비싸게' : '더 저렴하게'} 이용 중
                                </div>
                              )}
                            </div>
                            <div className={styles.scScoreWrap}>
                              <div className={`${styles.scScore} ${styles[sc.sc]}`}>{quoteResult.score}</div>
                              <div className={`${styles.scScoreLbl} ${styles[sc.sc]}`}>/ 100점</div>
                            </div>
                          </div>
                        </div>

                        {quoteResult.overpay > 0 ? (
                          <div className={styles.overpayBox} style={{background:'#fef2f2',border:'0.5px solid #fecaca'}}>
                            <div style={{fontSize:'11px',color:'#991b1b',marginBottom:'4px'}}>평균 대비 초과 지출 추정</div>
                            <div style={{fontSize:'22px',fontWeight:800,fontFamily:'var(--mono)',color:'#b91c1c'}}>+{fmt(quoteResult.overpay)}만원</div>
                            <div style={{fontSize:'10px',color:'#991b1b',marginTop:'2px'}}>{term}개월 기간 기준</div>
                          </div>
                        ) : (
                          <div className={styles.overpayBox} style={{background:'#f0fdf4',border:'0.5px solid #86efac'}}>
                            <div style={{fontSize:'11px',color:'#166534',marginBottom:'4px'}}>평균 대비 절약 추정</div>
                            <div style={{fontSize:'22px',fontWeight:800,fontFamily:'var(--mono)',color:'#15803d'}}>{fmt(Math.abs(quoteResult.overpay))}만원 절약</div>
                          </div>
                        )}

                        {quoteResult.recSaving > 0 && (
                          <div className={styles.quoteCard}>
                            <div className={styles.qcHeader}>
                              <div className={styles.qcTitle}>🎯 렌트투명 추천 적정 견적 (동일 차량·옵션)</div>
                              <div className={styles.qcScore}>고객유리도 98점</div>
                            </div>
                            <div className={styles.qcBody}>
                              <div className={styles.qcMonthly}>{fmt(quoteResult.recMon)}<span style={{fontSize:'13px',fontWeight:500,color:'var(--muted)'}}>만원/월</span></div>
                              <div style={{fontSize:'11px',color:'var(--muted)',marginBottom:'8px'}}>{selectedCar.brand} {selectedCar.name} · 동일조건 · 모집인 수수료 제거 기준</div>
                              <div className={styles.savingBadge}>💰 {fmt(quoteResult.recSaving)}만원 절약 가능</div>
                              <div style={{fontSize:'11px',color:'var(--muted)',padding:'0.625rem',background:'var(--bg2)',borderRadius:'8px',lineHeight:1.6}}>
                                💡 이 견적서를 영업사원에게 보여주거나 렌트사 대표번호로 직접 문의해봐.
                              </div>
                            </div>
                          </div>
                        )}

                        <table className={styles.bk}>
                          <tbody>
                            <tr><td className={styles.k}>차량 출고가</td><td className={styles.v}>{fmt(quoteResult.bp)}만원</td></tr>
                            <tr><td className={styles.k}>선납금</td><td className={styles.v}>{fmt(quoteResult.dep)}만원</td></tr>
                            <tr><td className={styles.k}>월납 합계 ({term}개월)</td><td className={styles.v}>{fmt(quoteResult.mon * term)}만원</td></tr>
                            {buyout > 0 && <tr><td className={styles.k}>만기 인수금</td><td className={styles.v}>{fmt(quoteResult.rv)}만원</td></tr>}
                            <tr><td className={styles.k}>총 지출</td><td className={`${styles.v} ${styles.r}`}>{fmt(quoteResult.total)}만원</td></tr>
                            <tr><td className={styles.k}>추정 모집인 마진</td><td className={`${styles.v} ${styles.r}`}>~{fmt(quoteResult.commEst)}만원</td></tr>
                          </tbody>
                        </table>
                        <div className={styles.btnRow}>
                          <button className={styles.btnP} onClick={() => { if(navigator.clipboard) navigator.clipboard.writeText(`${selectedCar.brand} ${selectedCar.name} 장기렌트 견적\n월납 ${fmt(quoteResult.mon)}만원 / 총 ${fmt(quoteResult.total)}만원\n고객유리도 ${quoteResult.score}점\n\ncaon.ink 에서 직접 확인해봐`).then(() => alert('복사 완료!')) }}>📤 견적 공유</button>
                          <button className={styles.btnS} onClick={() => setPage('compare')}>사별 비교 →</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── 사별 비교 */}
            {page === 'compare' && (
              <div>
                <div className={styles.card}>
                  <div className={styles.cardT}>비교 조건</div>
                  <div className={styles.optLbl}>차종</div>
                  <div className={styles.optRow}>
                    {[['small','소형'],['mid','중형'],['suv','SUV'],['large','대형'],['ev','전기차'],['lux','럭셔리']].map(([v,l]) => (
                      <button key={v} className={`${styles.obtn} ${cmpType===v?styles.on:''}`} onClick={() => setCmpType(v)}>{l}</button>
                    ))}
                  </div>
                  <div className={styles.optLbl}>기간</div>
                  <div className={styles.optRow}>
                    {[24,36,48,60].map(t => <button key={t} className={`${styles.obtn} ${cmpTerm===t?styles.on:''}`} onClick={() => setCmpTerm(t)}>{t}개월</button>)}
                  </div>
                </div>
                {(() => {
                  const b = BENCH[cmpType]?.[cmpTerm] || BENCH.mid[36]
                  const rows = COMPANIES.map(c => ({ n: c.n, m: Math.round(b.a * c.adj), comm: c.comm })).sort((a, c) => a.m - c.m)
                  const lo = rows[0].m, hi = rows[rows.length-1].m
                  return (
                    <div>
                      <div className={styles.cmpGrid}>
                        {rows.map((r, i) => (
                          <div key={r.n} className={`${styles.cmpC} ${i===0?styles.best:i===rows.length-1?styles.worst:''}`}>
                            <div className={styles.cmpN}>{r.n}</div>
                            <div className={styles.cmpP}>{fmt(r.m)}만</div>
                            <div style={{fontSize:'8px',color:'var(--muted)',marginTop:'2px'}}>수수료~{(r.comm*100).toFixed(0)}%</div>
                          </div>
                        ))}
                      </div>
                      <table className={styles.bk}>
                        <tbody>
                          <tr><td className={styles.k}>최저 ({rows[0].n})</td><td className={`${styles.v} ${styles.g}`}>{fmt(lo)}만원/월</td></tr>
                          <tr><td className={styles.k}>최고 ({rows[rows.length-1].n})</td><td className={`${styles.v} ${styles.r}`}>{fmt(hi)}만원/월</td></tr>
                          <tr><td className={styles.k}>{cmpTerm}개월 총 차이</td><td className={`${styles.v} ${styles.r}`}>+{fmt((hi-lo)*cmpTerm)}만원</td></tr>
                        </tbody>
                      </table>
                      <div className={`${styles.scoreCard} ${styles.bad}`}>
                        <div className={`${styles.scVerdict} ${styles.bad}`} style={{fontSize:'14px'}}>⚠ 같은 차량인데 {cmpTerm}개월간 {fmt((hi-lo)*cmpTerm)}만원 차이</div>
                        <div className={`${styles.scSub} ${styles.bad}`} style={{marginTop:'4px'}}>대부분 모집인 수수료 차이야. 카온으로 직접 계약하면 대폭 줄어들어.</div>
                      </div>
                    </div>
                  )
                })()}
              </div>
            )}

            {/* ── 계약 진단 */}
            {page === 'diagnose' && (
              <div>
                <div className={styles.notice}><strong>사용법:</strong> 영업사원에게 받은 견적 조건 입력 → 바가지 여부 즉시 확인</div>
                <div className={styles.card}>
                  <div className={styles.r2}>
                    <div className={styles.fld}><label>차종</label>
                      <select value={dgState.type} onChange={e => setDgState({...dgState, type: e.target.value})}>
                        {[['small','소형'],['mid','중형'],['suv','SUV'],['large','대형'],['ev','전기차'],['lux','럭셔리']].map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    </div>
                    <div className={styles.fld}><label>차량가 (만원)</label><input type="number" value={dgState.price} onChange={e => setDgState({...dgState, price: Number(e.target.value)})} /></div>
                    <div className={styles.fld}><label>계약 기간</label>
                      <select value={dgState.term} onChange={e => setDgState({...dgState, term: Number(e.target.value)})}>
                        {[24,36,48,60].map(t => <option key={t} value={t}>{t}개월</option>)}
                      </select>
                    </div>
                    <div className={styles.fld}><label>월 납입금 (만원)</label><input type="number" value={dgState.mon} onChange={e => setDgState({...dgState, mon: Number(e.target.value)})} /></div>
                    <div className={styles.fld}><label>선납금 (만원)</label><input type="number" value={dgState.dep} onChange={e => setDgState({...dgState, dep: Number(e.target.value)})} /></div>
                    <div className={styles.fld}><label>잔존가치 (만원)</label><input type="number" value={dgState.rv} onChange={e => setDgState({...dgState, rv: Number(e.target.value)})} /></div>
                  </div>
                </div>

                {diagResult && dsc && (
                  <div>
                    <div className={`${styles.scoreCard} ${styles[dsc.sc]}`}>
                      <div className={styles.scTop}>
                        <div style={{flex:1}}>
                          <div className={`${styles.scVerdict} ${styles[dsc.sc]}`}>{dsc.lbl}</div>
                          <div className={`${styles.scSub} ${styles[dsc.sc]}`}>{dsc.det}</div>
                          <div className={styles.pctBadge} style={{color: dsc.sc==='ok'?'#15803d':dsc.sc==='warn'?'#b45309':'#b91c1c'}}>
                            렌트투명 DB 평균 대비 <strong>{Math.abs(diagResult.pct).toFixed(2)}%</strong> {diagResult.diff > 0 ? '더 비싸게' : '더 저렴하게'} 이용 중
                          </div>
                        </div>
                        <div className={styles.scScoreWrap}>
                          <div className={`${styles.scScore} ${styles[dsc.sc]}`}>{diagResult.score}</div>
                          <div className={`${styles.scScoreLbl} ${styles[dsc.sc]}`}>/ 100점</div>
                        </div>
                      </div>
                    </div>

                    {diagResult.overpay > 0 && (
                      <div className={styles.overpayBox} style={{background:'#fef2f2',border:'0.5px solid #fecaca'}}>
                        <div style={{fontSize:'11px',color:'#991b1b',marginBottom:'4px'}}>평균 대비 총 초과 지출</div>
                        <div style={{fontSize:'22px',fontWeight:800,fontFamily:'var(--mono)',color:'#b91c1c'}}>+{fmt(diagResult.overpay)}만원</div>
                        <div style={{fontSize:'10px',color:'#991b1b',marginTop:'2px'}}>{dgState.term}개월 전체 기간</div>
                      </div>
                    )}

                    <table className={styles.bk}>
                      <tbody>
                        <tr><td className={styles.k}>입력 월납 (선납 환산)</td><td className={styles.v}>{fmt(diagResult.adjMon)}만원/월</td></tr>
                        <tr><td className={styles.k}>렌트투명 DB 평균</td><td className={`${styles.v} ${styles.g}`}>{diagResult.b.a}만원/월</td></tr>
                        <tr><td className={styles.k}>DB 상단 (비싼 편)</td><td className={`${styles.v} ${styles.w}`}>{diagResult.b.h}만원/월</td></tr>
                        <tr><td className={styles.k}>추정 실질 연이율</td><td className={`${styles.v} ${diagResult.annR>9?styles.r:diagResult.annR>7?styles.w:styles.g}`}>{diagResult.annR.toFixed(2)}%</td></tr>
                        <tr><td className={styles.k}>{dgState.term}개월 총 차이</td><td className={`${styles.v} ${diagResult.diff>0?styles.r:styles.g}`}>{diagResult.diff>=0?'+':''}{fmt(diagResult.overpay)}만원</td></tr>
                      </tbody>
                    </table>

                    {diagResult.recSaving > 0 && (
                      <div className={styles.quoteCard}>
                        <div className={styles.qcHeader}>
                          <div className={styles.qcTitle}>🎯 카온 추천 적정 견적</div>
                          <div className={styles.qcScore}>고객유리도 98점</div>
                        </div>
                        <div className={styles.qcBody}>
                          <div className={styles.qcMonthly}>{fmt(diagResult.recMon)}<span style={{fontSize:'13px',fontWeight:500,color:'var(--muted)'}}>만원/월</span></div>
                          <div style={{fontSize:'11px',color:'var(--muted)',marginBottom:'8px'}}>동일 차종 · 동일 기간 · 모집인 수수료 제거 기준</div>
                          <div className={styles.savingBadge}>💰 {fmt(diagResult.recSaving)}만원 절약 가능</div>
                          <div style={{fontSize:'11px',color:'var(--muted)',padding:'0.625rem',background:'var(--bg2)',borderRadius:'8px',lineHeight:1.6}}>
                            💡 이 견적서를 영업사원에게 보여주거나 렌트사 대표번호로 직접 문의해봐.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── 계약서 분석 */}
            {page === 'upload' && (
              <div>
                <div className={styles.notice}><strong>AI 계약서 분석:</strong> Claude AI가 불리한 조항과 모집인 수수료를 찾아줘. 개인정보(이름·연락처)는 미리 가려주세요.</div>
                <div className={styles.uploadZone} onClick={() => document.getElementById('fileInput').click()}>
                  <div style={{fontSize:'40px',marginBottom:'0.75rem'}}>📋</div>
                  <div style={{fontSize:'14px',fontWeight:700,marginBottom:'4px'}}>계약서 사진 또는 PDF 업로드</div>
                  <div style={{fontSize:'12px',color:'var(--muted)'}}>JPG · PNG · PDF 지원</div>
                  <div className={styles.uzBtn}>파일 선택</div>
                </div>
                <input type="file" id="fileInput" accept="image/*,.pdf" style={{display:'none'}} onChange={handleFileUpload} />

                <div className={styles.card} style={{background:'var(--bg2)'}}>
                  <div className={styles.cardT}>또는 계약 조건 직접 입력</div>
                  <textarea
                    value={contractText}
                    onChange={e => setContractText(e.target.value)}
                    placeholder="예) 차량: 쏘렌토 2024, 차량가: 3,800만원, 월납: 95만원, 기간: 48개월, 잔존가치: 950만원..."
                    style={{width:'100%',height:'90px',resize:'none',lineHeight:1.6}}
                  />
                  <button className={styles.btnP} style={{marginTop:'8px'}} onClick={() => analyzeContract(contractText, null, null)}>AI 분석 시작 →</button>
                </div>

                {aiLoading && (
                  <div style={{textAlign:'center',padding:'2rem',background:'var(--bg2)',borderRadius:'12px'}}>
                    <div className={styles.aiSpin} />
                    <div style={{fontSize:'13px',fontWeight:600}}>AI 분석 중...</div>
                    <div style={{fontSize:'11px',color:'var(--muted)',marginTop:'4px'}}>계약 조건 분석 및 위험 항목 검토 중</div>
                  </div>
                )}

                {aiResult && !aiLoading && (
                  <div>
                    {aiResult.error ? (
                      <div className={`${styles.scoreCard} ${styles.bad}`}>
                        <div className={`${styles.scVerdict} ${styles.bad}`}>⚠ 분석 실패</div>
                        <div className={`${styles.scSub} ${styles.bad}`}>{aiResult.error}</div>
                      </div>
                    ) : (
                      <div>
                        {(() => {
                          const s = scoreInfo(aiResult.score || 50, aiResult.rate || 8, aiResult.pctVsAvg || 0)
                          return (
                            <div className={`${styles.scoreCard} ${styles[s.sc]}`}>
                              <div className={styles.scTop}>
                                <div style={{flex:1}}>
                                  <div className={`${styles.scVerdict} ${styles[s.sc]}`}>{s.lbl}</div>
                                  <div className={`${styles.scSub} ${styles[s.sc]}`}>{aiResult.summary || s.det}</div>
                                  {aiResult.pctVsAvg && (
                                    <div className={styles.pctBadge} style={{color: s.sc==='ok'?'#15803d':s.sc==='warn'?'#b45309':'#b91c1c'}}>
                                      DB 평균 대비 <strong>{Math.abs(aiResult.pctVsAvg).toFixed(2)}%</strong> {aiResult.pctVsAvg > 0 ? '더 비싸게' : '더 저렴하게'} 이용 중
                                    </div>
                                  )}
                                </div>
                                <div className={styles.scScoreWrap}>
                                  <div className={`${styles.scScore} ${styles[s.sc]}`}>{aiResult.score || 50}</div>
                                  <div className={`${styles.scScoreLbl} ${styles[s.sc]}`}>/ 100점</div>
                                </div>
                              </div>
                            </div>
                          )
                        })()}
                        <table className={styles.bk}>
                          <tbody>
                            {aiResult.carName && <tr><td className={styles.k}>차량</td><td className={styles.v}>{aiResult.carName}</td></tr>}
                            {aiResult.monthly && <tr><td className={styles.k}>월 납입금</td><td className={styles.v}>{fmt(aiResult.monthly)}만원</td></tr>}
                            {aiResult.term && <tr><td className={styles.k}>계약 기간</td><td className={styles.v}>{aiResult.term}개월</td></tr>}
                            {aiResult.rate && <tr><td className={styles.k}>추정 실질금리</td><td className={`${styles.v} ${aiResult.rate>9?styles.r:styles.g}`}>{aiResult.rate.toFixed(1)}%</td></tr>}
                            {aiResult.commEst && <tr><td className={styles.k}>추정 모집인 수수료</td><td className={`${styles.v} ${styles.r}`}>~{fmt(aiResult.commEst)}만원</td></tr>}
                            {aiResult.savings && <tr><td className={styles.k}>절약 가능 추정</td><td className={`${styles.v} ${styles.g}`}>~{fmt(aiResult.savings)}만원</td></tr>}
                          </tbody>
                        </table>
                        {aiResult.risks?.length > 0 && (
                          <div className={styles.card}>
                            <div className={styles.cardT}>위험 항목 ({aiResult.risks.length}건)</div>
                            {aiResult.risks.map((rk, i) => (
                              <div key={i} style={{display:'flex',gap:'8px',padding:'0.625rem 0',borderBottom:'0.5px solid var(--border)'}}>
                                <div style={{width:'7px',height:'7px',borderRadius:'50%',background:rk.level==='high'?'var(--err)':rk.level==='mid'?'var(--warn)':'var(--ok)',flexShrink:0,marginTop:'4px'}} />
                                <div>
                                  <div style={{fontSize:'12px',fontWeight:600,marginBottom:'2px'}}>{rk.title} <span style={{fontSize:'9px',padding:'1px 5px',borderRadius:'100px',background:rk.level==='high'?'#fee2e2':rk.level==='mid'?'#fef3c7':'#dcfce7',color:rk.level==='high'?'#991b1b':rk.level==='mid'?'#92400e':'#166534',fontWeight:700}}>{rk.level==='high'?'고위험':rk.level==='mid'?'주의':'참고'}</span></div>
                                  <div style={{fontSize:'11px',color:'var(--muted)',lineHeight:1.6}}>{rk.desc}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <button className={styles.btnS} onClick={() => { setAiResult(null); setContractText('') }}>다시 분석하기</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        </main>
      </div>
    </>
  )
}
