// MKPA 排版檢查（2026-12）：每個工具喺 375／768／1024／1440 四個闊度，搵「數字同單位拆開兩行」（斷數）、「最後一行得一兩隻字」（孤字）同「按掣摺行」（掣摺）。
// 用法：npm i playwright（或者用已裝嘅），喺本機開好各工具 http.server，改下面 T 嘅網址，再 node _standard/check-text.js [工具名]
// 結果寫入 scan.json；push 之前斷數同掣摺要係 0，孤字只可以係段落入面嘅連結（a）或者刻意 <br>。
const {chromium}=require('playwright');
const T=[['bankrate',8800],['ci',8801],['claims',8802],['fr',8803],['fp',8804],['ehc',8805],['hosp',8806],['med',8807],['oala',8808],['prh',8809],['vhis',8810],['ps',8811],['home',8812]].map(([n,p])=>[n,`http://localhost:${p}/`]).concat([['mpf','http://127.0.0.1:4173/']]);
const VP=[[375,812],[768,1024],[1024,768],[1440,900]];
const only=process.argv[2];
(async()=>{const b=await chromium.launch();const out={};
for(const [n,u] of T){ if(only&&n!==only)continue; out[n]={};
 for(const [w,h] of VP){const p=await b.newPage({viewport:{width:w,height:h}});
    try{await p.goto(u,{waitUntil:'networkidle',timeout:20000});}catch(e){} await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
   const res={orphan:[],split:[],btnwrap:[]};
   const cjk=/[㐀-鿿！-～]/;
   const vis=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&e.getClientRects().length};
   // per text-node line breaks
   const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.textContent.trim()&&t.parentElement&&!t.parentElement.closest('script,style,svg,noscript,select,option,.mk-print-head,.mk-print-case')?1:2});
   const blocks=new Map();
   let t;while(t=tw.nextNode()){const el=t.parentElement;if(!vis(el))continue;
     const blk=el.closest('h1,h2,h3,h4,h5,p,li,th,td,button,a,label,summary,dt,dd,figcaption,div,span')||el;
     const s=t.textContent;const rg=document.createRange();let prevTop=null,prevCh='';
     for(let i=0;i<s.length;i++){const c=s[i];if(c==='\n')continue;rg.setStart(t,i);rg.setEnd(t,i+1);const rc=rg.getClientRects()[0];if(!rc||rc.width===0)continue;
       if(prevTop!==null&&rc.top-prevTop>rc.height*0.5){ // line break before c
         // number-unit split: prev nonspace is digit/$ and next is unit, or prev "$"
         let j=i-1;while(j>=0&&/\s/.test(s[j]))j--;const pc=s[j]||'';
         if((/[0-9%]/.test(pc)&&/[年月日歲倍萬億元個間項次%天小分秒]/.test(c))||(/[年月]/.test(pc)&&/[0-9]/.test(c)&&/\d\s*[年月]$/.test(s.slice(Math.max(0,j-3),j+1)))||/[\$＄（(]/.test(pc)) res.split.push(s.slice(Math.max(0,i-8),i)+'⏎'+s.slice(i,i+6));
       }
       prevTop=rc.top;prevCh=c;}
   }
   // orphans: block-level text elements with >1 line and last line ≤2 CJK chars
   document.querySelectorAll('h1,h2,h3,h4,p,li,th,label,summary,button,a,.mk-kpi *,dt,dd,td').forEach(e=>{if(!vis(e))return;if(e.children.length&&e.tagName!=='P'&&e.tagName!=='LI'&&!/^H/.test(e.tagName))return;
     const txt=e.innerText.trim();if(!txt||txt.length>140)return;
     const rg=document.createRange();rg.selectNodeContents(e);const rects=[...rg.getClientRects()].filter(r=>r.width>0);
     const lh=parseFloat(getComputedStyle(e).lineHeight)||parseFloat(getComputedStyle(e).fontSize)*1.4;const tops=[];rects.map(r=>r.top+r.height/2).sort((a,b)=>a-b).forEach(c=>{if(!tops.length||c-tops[tops.length-1]>lh*0.6)tops.push(c)});
     if(tops.length<2)return;
     // last line text
     const lastC=tops[tops.length-1];let lastW=rects.filter(r=>Math.abs(r.top+r.height/2-lastC)<=lh*0.6).reduce((a,r)=>a+r.width,0);
     const fs=parseFloat(getComputedStyle(e).fontSize);
     const isBtn=/^(BUTTON)$/.test(e.tagName)||e.matches('a.mk-tab,.mk-tab,[class*=btn],[role=button]');
     if(isBtn&&txt.length<=24) res.btnwrap.push(e.tagName.toLowerCase()+': '+txt.replace(/\s+/g,' '));
     else if(lastW<=fs*2.2&&txt.length>3) res.orphan.push(e.tagName.toLowerCase()+': '+txt.replace(/\s+/g,' ').slice(-30));
   });
   for(const k in res) res[k]=[...new Set(res[k])];
   return res;});
  out[n][w+'x'+h]=r; await p.close();}
 const s=Object.entries(out[n]).map(([v,r])=>`${v} 孤字${r.orphan.length} 斷數${r.split.length} 掣摺${r.btnwrap.length}`).join(' | ');console.log(n,s);}
require('fs').writeFileSync('scan.json',JSON.stringify(out,null,1));await b.close();})();
