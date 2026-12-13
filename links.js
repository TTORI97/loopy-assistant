const LINK_DEFAULTS=[
  {
    "id": "b01",
    "category": "유관기관",
    "name": "금융감독원",
    "url": "https://www.fss.or.kr",
    "note": ""
  },
  {
    "id": "b02",
    "category": "유관기관",
    "name": "금융투자협회",
    "url": "https://www.kofia.or.kr",
    "note": ""
  },
  {
    "id": "b03",
    "category": "유관기관",
    "name": "DART 전자공시",
    "url": "https://dart.fss.or.kr",
    "note": ""
  },
  {
    "id": "b04",
    "category": "유관기관",
    "name": "한국예탁결제원",
    "url": "https://www.ksd.or.kr",
    "note": ""
  },
  {
    "id": "b05",
    "category": "유관기관",
    "name": "나라장터 입찰공고",
    "url": "https://www.g2b.go.kr",
    "note": "나라장터 접속 후 입찰공고 선택"
  },
  {
    "id": "b06",
    "category": "운용사",
    "name": "삼성자산운용",
    "url": "https://www.samsungfund.com",
    "note": ""
  },
  {
    "id": "b07",
    "category": "운용사",
    "name": "미래에셋자산운용",
    "url": "https://investments.miraeasset.com",
    "note": ""
  },
  {
    "id": "b08",
    "category": "운용사",
    "name": "KB자산운용",
    "url": "https://www.kbam.co.kr",
    "note": ""
  },
  {
    "id": "b09",
    "category": "운용사",
    "name": "신한자산운용",
    "url": "https://www.shinhanfund.com",
    "note": ""
  },
  {
    "id": "b10",
    "category": "운용사",
    "name": "한화자산운용",
    "url": "https://www.hanwhafund.com",
    "note": ""
  },
  {
    "id": "b11",
    "category": "운용사",
    "name": "한국투자신탁운용",
    "url": "https://kim.koreainvestment.com",
    "note": ""
  },
  {
    "id": "b12",
    "category": "운용사",
    "name": "NH-Amundi자산운용",
    "url": "https://www.nh-amundi.com",
    "note": ""
  },
  {
    "id": "b13",
    "category": "운용사",
    "name": "DB자산운용",
    "url": "https://db-asset.com/front/kr",
    "note": ""
  },
  {
    "id": "b14",
    "category": "운용사",
    "name": "키움투자자산운용",
    "url": "https://www.kiwoomam.com",
    "note": ""
  },
  {
    "id": "b15",
    "category": "운용사",
    "name": "흥국자산운용",
    "url": "https://www.hkfund.co.kr",
    "note": ""
  },
  {
    "id": "b16",
    "category": "운용사",
    "name": "우리자산운용",
    "url": "https://www.wooriam.kr",
    "note": ""
  },
  {
    "id": "b17",
    "category": "운용사",
    "name": "교보악사자산운용",
    "url": "https://kyoboaxa-im.co.kr",
    "note": ""
  },
  {
    "id": "b18",
    "category": "운용사",
    "name": "하나자산운용",
    "url": "https://www.hanaam.com",
    "note": ""
  },
  {
    "id": "b19",
    "category": "운용사",
    "name": "IBK자산운용",
    "url": "https://www.ibkasset.com",
    "note": ""
  },
  {
    "id": "b20",
    "category": "운용사",
    "name": "이지스자산운용",
    "url": "https://www.igisam.com/ko",
    "note": ""
  },
  {
    "id": "b21",
    "category": "운용사",
    "name": "현대인베스트먼트자산운용",
    "url": "https://www.hdfund.co.kr",
    "note": ""
  },
  {
    "id": "b22",
    "category": "운용사",
    "name": "삼성SRA자산운용",
    "url": "https://www.samsungsra.com/ko",
    "note": ""
  },
  {
    "id": "b23",
    "category": "운용사",
    "name": "마이다스에셋자산운용",
    "url": "https://midasasset.com",
    "note": ""
  },
  {
    "id": "b24",
    "category": "운용사",
    "name": "산은인프라자산운용",
    "url": "https://kinfra.co.kr",
    "note": ""
  },
  {
    "id": "b25",
    "category": "운용사",
    "name": "하나대체투자자산운용",
    "url": "https://www.hana-aamc.net",
    "note": ""
  },
  {
    "id": "b26",
    "category": "운용사",
    "name": "다올자산운용",
    "url": "https://www.daolfund.com",
    "note": ""
  },
  {
    "id": "b27",
    "category": "운용사",
    "name": "iM에셋자산운용",
    "url": "https://www.im-fund.com",
    "note": ""
  },
  {
    "id": "b28",
    "category": "운용사",
    "name": "보고펀드자산운용",
    "url": "https://www.vogo-fund.com",
    "note": ""
  },
  {
    "id": "b29",
    "category": "운용사",
    "name": "삼성액티브자산운용",
    "url": "https://www.samsungactive.co.kr",
    "note": ""
  },
  {
    "id": "b30",
    "category": "운용사",
    "name": "브이아이자산운용",
    "url": "https://www.viamc.kr",
    "note": ""
  },
  {
    "id": "b31",
    "category": "운용사",
    "name": "유리자산운용",
    "url": "https://www.yurieasset.co.kr",
    "note": ""
  },
  {
    "id": "b32",
    "category": "운용사",
    "name": "베어링자산운용",
    "url": "https://www.barings.com/ko-kr/individual/",
    "note": ""
  },
  {
    "id": "b33",
    "category": "운용사",
    "name": "트러스톤자산운용",
    "url": "https://www.trustonasset.com",
    "note": ""
  },
  {
    "id": "b34",
    "category": "운용사",
    "name": "대신자산운용",
    "url": "https://asset.daishin.com",
    "note": ""
  },
  {
    "id": "b35",
    "category": "운용사",
    "name": "BNK자산운용",
    "url": "https://www.bnkasset.co.kr",
    "note": ""
  },
  {
    "id": "b36",
    "category": "운용사",
    "name": "한국투자리얼에셋운용",
    "url": "https://kira.koreainvestment.com",
    "note": ""
  },
  {
    "id": "b37",
    "category": "운용사",
    "name": "마스턴투자운용",
    "url": "https://www.mastern.co.kr",
    "note": ""
  },
  {
    "id": "b38",
    "category": "운용사",
    "name": "코람코자산운용",
    "url": "https://www.koramcofund.co.kr",
    "note": ""
  },
  {
    "id": "b39",
    "category": "운용사",
    "name": "파인스트리트자산운용",
    "url": "https://www.pinestreetgrp.com/amc/",
    "note": ""
  },
  {
    "id": "b40",
    "category": "운용사",
    "name": "유진자산운용",
    "url": "https://fund.eugenefn.com",
    "note": ""
  },
  {
    "id": "b41",
    "category": "운용사",
    "name": "한국성장금융투자운용",
    "url": "https://www.kgrowth.or.kr",
    "note": ""
  },
  {
    "id": "b42",
    "category": "운용사",
    "name": "현대자산운용",
    "url": "https://www.hyundaiam.com",
    "note": ""
  },
  {
    "id": "b43",
    "category": "운용사",
    "name": "타임폴리오자산운용",
    "url": "https://www.timefolio.co.kr",
    "note": ""
  },
  {
    "id": "b44",
    "category": "운용사",
    "name": "칸서스자산운용",
    "url": "https://www.consus.co.kr",
    "note": ""
  },
  {
    "id": "b45",
    "category": "운용사",
    "name": "플러스자산운용",
    "url": "https://www.plusasset.com",
    "note": ""
  },
  {
    "id": "b46",
    "category": "운용사",
    "name": "더제이자산운용",
    "url": "https://www.thejasset.com",
    "note": ""
  },
  {
    "id": "b47",
    "category": "운용사",
    "name": "신영자산운용",
    "url": "https://www.syfund.co.kr",
    "note": ""
  },
  {
    "id": "b48",
    "category": "운용사",
    "name": "카디안자산운용",
    "url": "https://www.kardian.co.kr/main.do",
    "note": ""
  },
  {
    "id": "b49",
    "category": "운용사",
    "name": "VIP자산운용",
    "url": "https://www.vipasset.co.kr",
    "note": ""
  },
  {
    "id": "b50",
    "category": "운용사",
    "name": "DWS자산운용",
    "url": "https://funds.dws.com",
    "note": "DWS 그룹 펀드 사이트"
  },
  {
    "id": "b51",
    "category": "운용사",
    "name": "한국투자밸류자산운용",
    "url": "https://vam.koreainvestment.com/index.do",
    "note": ""
  },
  {
    "id": "b52",
    "category": "운용사",
    "name": "피델리티자산운용",
    "url": "https://www.fidelity.co.kr",
    "note": ""
  },
  {
    "id": "b53",
    "category": "운용사",
    "name": "캡스톤자산운용",
    "url": "https://www.capstoneam.co.kr",
    "note": ""
  },
  {
    "id": "b54",
    "category": "운용사",
    "name": "맥쿼리자산운용",
    "url": "https://www.mkif.com/ko.html",
    "note": "맥쿼리인프라 관련 공식 사이트"
  },
  {
    "id": "b55",
    "category": "운용사",
    "name": "JB자산운용",
    "url": "https://www.jbam.co.kr",
    "note": ""
  },
  {
    "id": "b56",
    "category": "증권사",
    "name": "미래에셋증권",
    "url": "https://securities.miraeasset.com",
    "note": ""
  },
  {
    "id": "b57",
    "category": "증권사",
    "name": "한국투자증권",
    "url": "https://securities.koreainvestment.com",
    "note": ""
  },
  {
    "id": "b58",
    "category": "증권사",
    "name": "NH투자증권",
    "url": "https://www.nhqv.com",
    "note": ""
  },
  {
    "id": "b59",
    "category": "증권사",
    "name": "삼성증권",
    "url": "https://www.samsungpop.com",
    "note": ""
  },
  {
    "id": "b60",
    "category": "증권사",
    "name": "KB증권",
    "url": "https://www.kbsec.com",
    "note": ""
  },
  {
    "id": "b61",
    "category": "증권사",
    "name": "메리츠증권",
    "url": "https://www.imeritz.com",
    "note": ""
  },
  {
    "id": "b62",
    "category": "증권사",
    "name": "하나증권",
    "url": "https://www.hanaw.com",
    "note": ""
  },
  {
    "id": "b63",
    "category": "증권사",
    "name": "신한투자증권",
    "url": "https://www.shinhansec.com",
    "note": ""
  },
  {
    "id": "b64",
    "category": "증권사",
    "name": "키움증권",
    "url": "https://www.kiwoom.com",
    "note": ""
  },
  {
    "id": "b65",
    "category": "증권사",
    "name": "대신증권",
    "url": "https://www.daishin.com",
    "note": ""
  },
  {
    "id": "b66",
    "category": "증권사",
    "name": "한화투자증권",
    "url": "https://www.hanwhawm.com",
    "note": ""
  },
  {
    "id": "b67",
    "category": "증권사",
    "name": "교보증권",
    "url": "https://www.iprovest.com",
    "note": ""
  },
  {
    "id": "b68",
    "category": "증권사",
    "name": "현대차증권",
    "url": "https://www.hmsec.com",
    "note": ""
  },
  {
    "id": "b69",
    "category": "증권사",
    "name": "DB증권",
    "url": "https://www.dbsec.co.kr",
    "note": ""
  },
  {
    "id": "b70",
    "category": "증권사",
    "name": "iM증권",
    "url": "https://www.imfnsec.com",
    "note": ""
  },
  {
    "id": "b71",
    "category": "증권사",
    "name": "유안타증권",
    "url": "https://www.myasset.com",
    "note": ""
  },
  {
    "id": "b72",
    "category": "증권사",
    "name": "유진투자증권",
    "url": "https://www.eugenefn.com",
    "note": ""
  },
  {
    "id": "b73",
    "category": "증권사",
    "name": "SK증권",
    "url": "https://www.sks.co.kr",
    "note": ""
  },
  {
    "id": "b74",
    "category": "증권사",
    "name": "LS증권",
    "url": "https://www.ls-sec.co.kr",
    "note": ""
  },
  {
    "id": "b75",
    "category": "증권사",
    "name": "신영증권",
    "url": "https://www.shinyoung.com",
    "note": ""
  }
];
let linkCategory='전체', linkSort='기본', linkSaving=false;
function linkPrefs(){const p=data?.linkPrefs;return {favorites:Array.isArray(p?.favorites)?p.favorites:[],custom:Array.isArray(p?.custom)?p.custom:[]}}
function linkSafeUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.')?u.href:null}catch{return null}}
function linkMount(){
 linkCategory='전체';linkSort='기본';
 app.innerHTML+=`<section id="linkPanel" class="link-panel"><div class="row"><h2 style="flex:1">링크 <span class="count">75</span></h2><button class="alt" data-link-add>＋ 추가</button></div><p class="link-intro">금융 업무에 필요한 홈페이지를 한곳에서.</p><input id="linkSearch" type="search" placeholder="기관명, 회사명, 홈페이지 검색" aria-label="링크 검색"><div class="link-filters" role="group" aria-label="분류">${['전체','유관기관','운용사','증권사','즐겨찾기','내 링크'].map(c=>`<button class="alt" data-link-category="${c}" aria-pressed="${c==='전체'}">${c}</button>`).join('')}</div><div class="row link-sort"><small id="linkCount" style="flex:1"></small><select id="linkSort" aria-label="링크 정렬"><option value="기본">기본 순서</option><option value="가나다">가나다순</option></select></div><div id="linkAddArea" hidden></div><div id="linkResults"></div><small>운용사 50개는 앞서 선정한 명단이며 실시간 AUM 순위가 아닙니다. 외부 사이트의 접속·주소는 변경될 수 있습니다.</small></section>`;
 linkPaint();
}
function linkPaint(){const box=document.querySelector('#linkResults');if(!box||!data)return;const p=linkPrefs(),q=(document.querySelector('#linkSearch')?.value||'').trim().toLowerCase();const fav=new Set(p.favorites);let all=[...LINK_DEFAULTS,...p.custom].filter(x=>x&&linkSafeUrl(x.url));let rows=all.filter(x=>(linkCategory==='전체'||linkCategory==='즐겨찾기'&&fav.has(x.id)||x.category===linkCategory)&&[x.name,x.url,x.category,x.note].join(' ').toLowerCase().includes(q));if(linkSort==='가나다')rows.sort((a,b)=>a.name.localeCompare(b.name,'ko'));const groups=[];if(linkCategory==='전체'&&!q){const starred=rows.filter(x=>fav.has(x.id));if(starred.length)groups.push(['즐겨찾기',starred]);for(const c of ['유관기관','운용사','증권사','내 링크']){const r=rows.filter(x=>x.category===c&&!fav.has(x.id));if(r.length)groups.push([c,r])}}else{rows.sort((a,b)=>Number(fav.has(b.id))-Number(fav.has(a.id)));groups.push([linkCategory==='전체'?'검색 결과':linkCategory,rows])}document.querySelector('#linkCount').textContent=`${rows.length}개 링크`;document.querySelectorAll('[data-link-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.linkCategory===linkCategory)));const icon=x=>x.name.replace(/자산운용|투자운용|투자증권|증권|전자공시/g,'').slice(0,3)||'↗';const card=x=>`<article class="link-card"><a class="link-destination" href="${esc(linkSafeUrl(x.url))}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"><span class="link-mark" aria-hidden="true">${esc(icon(x))}</span><span class="link-copy"><b>${esc(x.name)}</b><small>${esc(x.note||new URL(x.url).hostname)}</small></span><span class="link-arrow" aria-hidden="true">↗</span></a><button class="alt link-star" data-link-fav="${esc(x.id)}" aria-label="${esc(x.name)} 즐겨찾기 ${fav.has(x.id)?'해제':'추가'}" aria-pressed="${fav.has(x.id)}">${fav.has(x.id)?'★':'☆'}</button>${x.category==='내 링크'?`<button class="alt link-delete" data-link-delete="${esc(x.id)}" aria-label="${esc(x.name)} 삭제">×</button>`:''}</article>`;box.innerHTML=rows.length?groups.map(([c,r])=>`<h3 class="link-group-title">${esc(c)} <small>${r.length}</small></h3><div class="link-grid">${r.map(card).join('')}</div>`).join(''):'<p class="link-empty">해당하는 링크가 없어요.</p>'}
async function linkChange(p){if(linkSaving||!data)return false;const owner=data,old=owner.linkPrefs;linkSaving=true;owner.linkPrefs=p;try{await save();return data===owner}catch(e){if(data===owner)owner.linkPrefs=old;fail(e);return false}finally{linkSaving=false;if(data===owner)linkPaint()}}
document.addEventListener('input',e=>{if(e.target.id==='linkSearch')linkPaint()});document.addEventListener('change',e=>{if(e.target.id==='linkSort'){linkSort=e.target.value;linkPaint()}});
document.addEventListener('click',async e=>{let b=e.target.closest('[data-link-category],[data-link-fav],[data-link-delete],[data-link-add],[data-link-cancel]');if(!b||!data||!document.querySelector('#linkPanel'))return;if(b.dataset.linkCategory){linkCategory=b.dataset.linkCategory;linkPaint();return}if(b.hasAttribute('data-link-add')||b.hasAttribute('data-link-cancel')){let a=document.querySelector('#linkAddArea');a.hidden=b.hasAttribute('data-link-cancel')||!a.hidden;if(!a.hidden){a.innerHTML='<form id="linkForm"><label>사이트 이름<input name="name" required maxlength="80"></label><label>홈페이지 주소 (HTTPS)<input name="url" type="url" placeholder="https://example.com" required maxlength="500"></label><div class="row"><button type="submit">저장</button><button type="button" class="alt" data-link-cancel>취소</button></div></form>';a.querySelector('input').focus()}return}if(linkSaving)return;let p=linkPrefs();if(b.dataset.linkFav){let id=b.dataset.linkFav;if(![...LINK_DEFAULTS,...p.custom].some(x=>x.id===id))return;p.favorites=p.favorites.includes(id)?p.favorites.filter(x=>x!==id):[...p.favorites,id];await linkChange(p)}else if(b.dataset.linkDelete&&confirm('이 사용자 지정 링크를 삭제할까요?')){let id=b.dataset.linkDelete;p.custom=p.custom.filter(x=>x.id!==id);p.favorites=p.favorites.filter(x=>x!==id);await linkChange(p)}});
document.addEventListener('submit',async e=>{if(e.target.id!=='linkForm')return;e.preventDefault();if(!data||linkSaving)return;let f=new FormData(e.target),name=String(f.get('name')||'').trim(),url=linkSafeUrl(String(f.get('url')||'').trim());if(!name||!url)return alert('사이트 이름과 올바른 HTTPS 주소를 입력하세요.');let p=linkPrefs();p.custom=[...p.custom,{id:'u'+crypto.randomUUID(),name,url,category:'내 링크',note:''}];if(await linkChange(p)){const a=document.querySelector('#linkAddArea');if(a)a.hidden=true;linkCategory='내 링크';const s=document.querySelector('#linkSearch');if(s)s.value='';linkPaint()}});
