/* Buzzget. Copyright (c) 2026 Chayodom-Tommy. All rights reserved. See LICENSE */
/* อ่านสลิปในเครื่อง: ถอดข้อความจากรูป (Tesseract ไทย+อังกฤษ) อ่าน QR บนสลิป แล้วแยกยอด วันที่ และผู้รับ
   ไม่ส่งรูปออกไปไหน ไม่ใช้ API และไม่มีค่าใช้จ่าย */
const SLIP=(()=>{
  const M=[['ม\\.?\\s?ค','มกราคม','jan'],['ก\\.?\\s?พ','กุมภาพันธ์','feb'],['มี\\.?\\s?ค','มีนาคม','mar'],['เม\\.?\\s?ย','เมษายน','apr'],['พ\\.?\\s?ค','พฤษภาคม','may'],['มิ\\.?\\s?ย','มิถุนายน','jun'],['ก\\.?\\s?ค','กรกฎาคม','jul'],['ส\\.?\\s?ค','สิงหาคม','aug'],['ก\\.?\\s?ย','กันยายน','sep'],['ต\\.?\\s?ค','ตุลาคม','oct'],['พ\\.?\\s?ย','พฤศจิกายน','nov'],['ธ\\.?\\s?ค','ธันวาคม','dec']];
  const p2=n=>String(n).padStart(2,'0'),num=s=>parseFloat(s.replace(/[,\s]/g,''));
  const clean=t=>t.replace(/ํา/g,'ำ').replace(/[๐-๙]/g,c=>c.charCodeAt()-3664).split('\n').map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean);
  const year=y=>{y=+y;if(y<100)y=y<=42?2000+y:2500+y;return y>2400?y-543:y};
  const mk=(d,m,y)=>{y=year(y);const x=new Date(y,m-1,+d);return y>2000&&y<2100&&x.getDate()===+d&&x.getMonth()===m-1?`${y}-${p2(m)}-${p2(d)}`:''};
  const when=L=>{
    for(let i=0;i<L.length;i++){const l=L[i];let r=null,d='';
      for(let m=0;m<12&&!d;m++){r=new RegExp(`(\\d{1,2})\\s*(?:${M[m][1]}|${M[m][0]}|${M[m][2]}[a-z]*)\\.?,?\\s*(\\d{4}|\\d{2})(?!\\d)`,'i').exec(l);if(r)d=mk(r[1],m+1,r[2])}
      if(!d){r=/(?:^|[^\d])(\d{1,2})[\/-](\d{1,2})[\/-](\d{4}|\d{2})(?!\d)/.exec(l);if(r)d=mk(r[1],+r[2],r[3])}
      if(d){const rest=l.slice(r.index+r[0].length)+' '+(L[i+1]||''),t=/(?:^|[^\d])([01]?\d|2[0-3])\s?[:.]\s?([0-5]\d)(?!\d)/.exec(rest);return{d,t:t?p2(t[1])+':'+t[2]:''}}
    }return{d:'',t:''}};
  const MONEY=/(?:^|[^\d.,])(\d{1,3}(?:[, ]\d{3})+|\d+)\s?[.,]\s?(\d{2})(?![\d:])/g,AMT=/จำนวน|ยอด(?!.*คงเหลือ)|รวม|amount|total/i,FEE=/ธรรมเนียม|\bfee\b/i,BAL=/คงเหลือ|balance|วงเงิน/i,CUR=/บาท|thb|baht|฿/i;
  const amount=L=>{
    const c=[];L.forEach((l,i)=>{for(const m of l.matchAll(MONEY)){const v=num(m[1])+ +m[2]/100,own=l.slice(0,m.index+1),pr=L[i-1]||'',lab=/[ก-๙a-z]{2}/i.test(own)?own:/\d[.,]\d\d/.test(pr)?'':pr,near=lab+' '+own,unit=CUR.test(l.slice(m.index+m[0].length,m.index+m[0].length+8))||CUR.test(own.slice(-4));
      c.push({v,fee:FEE.test(near),s:(FEE.test(near)?-9:0)+(BAL.test(near)?-9:0)+(AMT.test(near)?3:0)+(unit?2:0)})}});
    if(!c.some(x=>x.s>-5&&x.v>0))L.forEach((l,i)=>{const m=/(?:^|\s)(\d[\d,]*)\s?(?:บาท|THB|baht)/i.exec(l);if(m&&!FEE.test(l+(L[i-1]||'')))c.push({v:num(m[1]),s:1})});
    const ok=c.filter(x=>x.s>-5&&x.v>0).sort((a,b)=>b.s-a.s||b.v-a.v);return{a:ok[0]?.v||0,sure:(ok[0]?.s||0)>=2||new Set(ok.map(x=>x.v)).size===1&&L.some(l=>/สำเร็จ|success/i.test(l)),fee:c.find(x=>x.fee&&x.v>0)?.v||0}};
  const PRE=/(?:^|\s)((?:นาย|นางสาว|นาง|น\.\s?ส\.?|ด\.\s?[ชญ]\.?|คุณ|mr\.?|mrs\.?|miss|ms\.?|บจก\.?|บมจ\.?|หจก\.?|บริษัท|ห้าง|ร้าน|มูลนิธิ|วัด)\s?[^\d]{2,})/i,ACC=/[xX×*]{2,}|[xX\d][-=][xX\d]|\d{3,}/,BANK=/^(?:ธ\.|ธนาคาร|พร้อมเพย์|prompt ?pay|กสิกร|กรุงไทย|กรุงเทพ|ไทยพาณิชย์|กรุงศรี|ออมสิน|ทหารไทย|ttb|scb|kbank|ktb|bbl|bay|gsb|biller|true ?money|รหัส|เลข)/i;
  const TO=/^(?:ไปยัง|ไปที่|ไป|ถึง|ผู้รับ(?:เงิน)?|to|receiver)(?:[\s:]+|$)/i,FROM=/^(?:จาก|ผู้โอน|from|sender)(?:[\s:]+|$)/i,tidy=s=>s.replace(/^[^ก-๙a-z0-9]+|[^ก-๙a-z0-9.)]+$/gi,'').replace(/^[a-z0-9]\s+(?=[ก-๙])/i,'').slice(0,80);
  /* words printed on every slip are never somebody's name */
  const LABEL=/^(?:จาก|ไปยัง|ไปที่|ไป|ถึง|ผู้โอน|ผู้รับ(?:เงิน)?|from|to|sender|receiver)[\s:.]*$/i,BOTH=/^(?:จาก|ผู้โอน|from|sender)[\s:]+(?:ไปยัง|ไปที่|ถึง|ผู้รับ(?:เงิน)?|to|receiver)[\s:]*$/i,SHOP=/shop|มณี|ร้าน|store|ประกัน|\(.{3,}\)/i,SUM=/^[฿\d.,\s]*(?:บาท|thb|baht)?\.?$/i,
    NOISE=/สแกน|ตรวจสอบ|สลิป|\bslip\b|verified|biller|วันที่|เวลา|หมายเหตุ|บันทึก|\bmemo\b|\bnote\b|รายการ|อ้างอิง|\bref\b|transaction|transfer|โอนเงิน|ชำระ|จ่ายบิล|จ่ายเงิน|เติมเงิน|ประเภท|ช่องทาง/i;
  const isName=l=>!!l&&(l.match(/[ก-๙a-z]/gi)||[]).length>2&&!LABEL.test(l)&&!SUM.test(l)&&!/^(?:รหัส|เลขที่|biller)/i.test(l)&&!/สำเร็จ|success|complete/i.test(l)&&(!BANK.test(l)||SHOP.test(l))&&!ACC.test(l)&&!AMT.test(l)&&!FEE.test(l)&&(PRE.test(l)||!NOISE.test(l))&&!when([l]).d;
  const names=L0=>{
    const L=L0.flatMap(l=>BOTH.test(l)?['จาก','ไปยัง']:[l]),is=L.map((l,i)=>isName(l)?i:-1).filter(i=>i>=0),P=i=>({n:tidy(L[i]),i});
    const lab=R=>{let at=-1;for(let i=0;i<L.length;i++){const m=R.exec(L[i]);if(!m)continue;if(at<0)at=i;const r=L[i].slice(m[0].length);if(isName(r))return{at:i,n:tidy(r),i};for(const j of[i+1,i+2])if(isName(L[j]))return{at:i,n:tidy(L[j]),i:j}}return at<0?null:{at,n:''}};
    let from=lab(FROM),to=lab(TO);
    /* a phone may read a slip column by column: both words first, then the two names one below the other (or the names first). Sender and receiver then go by that order.
       With one name only it is the sender, since a slip kept on your own phone is nearly always money you sent */
    if(from&&to&&from.i!==from.at&&to.i!==to.at){const lo=Math.min(from.at,to.at),hi=Math.max(from.at,to.at);
      if(!is.some(i=>i>lo&&i<hi)){
        const people=a=>{const g=[];a.forEach((i,k)=>k&&a[k-1]===i-1&&!PRE.test(L[i])?g.at(-1).push(i):g.push([i]));return(g.length>1?g.map(x=>x[0]):a).map(P)};
        const after=people(is.filter(i=>i>hi)),p=after.length?after:people(is.filter(i=>i<lo)).slice(-2),[x,y]=p.length>1&&from.at>to.at?[p[1],p[0]]:p;
        return{from:x?.n||'',to:y?.n||'',two:!!x&&!!y}}}
    if(!from?.n)from=null;if(!to?.n)to=null;
    const all=L.map((l,i)=>AMT.test(l)?null:{n:tidy(PRE.exec(l)?.[1]||''),i}).filter(x=>x?.n);
    if(!from)from=all.find(x=>x.i!==to?.i)||null;if(!to){const o=all.filter(x=>x.i!==from?.i);to=o.find(x=>x.n!==from?.n)||o[0]||null}
    if(!to){const i=L.findIndex(l=>/[xX×*]{2,}|[xX][-=]/.test(l)),j=i<0?-1:[i+1,i+2,i+3].find(k=>isName(L[k])&&k!==from?.i)??-1;if(j>0)to=P(j)}
    return{from:from?.n||'',to:to?.n||'',two:!!from&&!!to&&from.i!==to.i}};
  const parse=t=>{const L=clean(t),w=when(L),m=amount(L),n=names(L),memo=L.map(l=>/^(?:บันทึกช่วยจำ|บันทึก|หมายเหตุ|memo|note)\s*[:.]?\s*(.{2,})$/i.exec(l)?.[1]).find(Boolean)||'',
    ref=L.map((l,i)=>/รายการ|อ้างอิง|ref|transaction/i.test(l)&&(/([A-Za-z0-9]{8,})\s*$/.exec(l)||/^([A-Za-z0-9]{8,})/.exec(L[i+1]||''))?.[1]).find(Boolean)||'';
    return{...w,...m,...n,memo:tidy(memo),ref}};
  /* the small QR on Thai slips holds the bank's transaction number: a reliable way to spot a slip already recorded */
  const qrRef=s=>{const tl=x=>{const o={};for(let i=0;i+4<=x.length;){const n=+x.slice(i+2,i+4);if(!(n>=0))break;o[x.slice(i,i+2)]=x.slice(i+4,i+4+n);i+=4+n}return o},o=tl(s||''),q=tl(o['00']||'');return q['00']==='000001'?q['02']||'':''};
  const base=new URL('ocr/',document.baseURI).href,js=u=>new Promise((r,j)=>{const e=document.createElement('script');e.src=base+u;e.onload=r;e.onerror=()=>j({code:'load'});document.head.append(e)});
  const limit=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j({code:'load'}),ms))]),bytes=t=>Uint8Array.from(atob(t),c=>c.charCodeAt());
  let W=null;const engine=()=>W??=(async()=>{
    await Promise.all(['tesseract.min.js','jsQR.js','tha.js','eng.js'].map(js));
    const w=await limit(Tesseract.createWorker(['tha','eng'].map(code=>({code,data:bytes(SLIP_DATA[code])})),1,{workerPath:base+'worker.min.js',corePath:base.slice(0,-1),workerBlobURL:false,cacheMethod:'none'}),60000);
    self.SLIP_DATA=undefined;await w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});return w})().catch(e=>{W=null;throw e?.code?e:{code:'load',e}});
  const read=async file=>{
    const w=await engine();let b;try{b=await createImageBitmap(file)}catch{throw{code:'image'}}
    const k=Math.min(1100/b.width,3200/b.height,2.5),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height);
    const im=g.getImageData(0,0,c.width,c.height),ref=qrRef(jsQR(im.data,c.width,c.height)?.data),p=im.data;let s=0;
    for(let i=0;i<p.length;i+=4){const y=p[i]*.3+p[i+1]*.59+p[i+2]*.11;s+=y;p[i]=p[i+1]=p[i+2]=y}
    if(s/(p.length/4)<115)for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=255-p[i];
    g.putImageData(im,0,0);let r;try{r=await limit(w.recognize(c),60000)}catch(e){W=null;w.terminate();throw e}const o=parse(r.data.text);if(ref)o.ref=ref;o.slip=!!ref||o.a>0&&!!(o.d||o.to);c.width=c.height=0;return o};
  return{read,parse,warm:engine};
})();
