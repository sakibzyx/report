const pdfDurationKeys=new Set(['pt','dw','ot','np','ex','pa','oa','da','xa','ea','ne']);
const pdfDuration=(v)=>typeof durationMinutes==='function'?formatDuration(durationMinutes(v)):v;
const PDFCSS=`.pg{width:794px;min-height:1123px;padding:34px 44px;background:#fff;color:#111;font:13px/1.45 'Hind Siliguri',sans-serif}
.pg.land{width:1123px;min-height:794px;padding:40px 30px}
.pg *{box-sizing:border-box;margin:0;padding:0}
.pg .frame{border:1.5px solid #222;padding:8px 11px 14px}
.pg .c{text-align:center}.pg .t{font:700 23px/1.6 'Noto Serif Bengali',serif;text-align:center}
.pg .r{display:flex;align-items:center;gap:4px;min-height:21px;white-space:nowrap;text-align:center}
.pg .f{flex:1;min-width:24px;min-height:18px;background:#f1f3fd;border-bottom:1.5px dotted #444;padding:0 3px;white-space:normal;overflow-wrap:anywhere;text-align:center}
.pg .two{display:grid;grid-template-columns:54% 46%;border:1px solid #222;border-bottom:0}
.pg .two>div{padding:4px 6px;border-bottom:1px solid #222;min-width:0}.pg .two>div:nth-child(odd){border-right:1px solid #222}
.pg b,.pg th{font-weight:600}
.pg table{width:100%;border-collapse:collapse;table-layout:fixed;white-space:normal}
.pg td,.pg th{border:1px solid #222;padding:1px 4px 3px;vertical-align:middle;overflow-wrap:anywhere;text-align:center}
.pg td.f{background:#f1f3fd;border:1px solid #222}
.pg .land-t th{font-size:12px;vertical-align:top;text-align:center;line-height:1.35}
.pg .land-t td{height:33px;text-align:center;background:#f1f3fd;font-size:11px}.pg .land-t th{text-align:center}.pg .r,.pg .two,.pg table{ text-align:center }.pg .r .f{display:inline-flex;align-items:center;justify-content:center;text-align:center}
.pg .land-t td:first-child{background:#fff;font-size:14px}`;

function formPage(mo,isPlan){
 const d=days(mo),p=db[mo+'/plan']?.v||{},rep=db[mo+'/report']?.v||{},[y,m]=mo.split('-');
 const autos=Object.fromEntries(M.flatMap(x=>x[1]).map(([k,,a])=>[k,a]));
 const g=k=>{const v=isPlan?p[k]||'':rep[k]||(autos[k]?autos[k](d)||'':'');return esc(bn(pdfDurationKeys.has(k)&&v!==''?pdfDuration(v):v))};
 const f=(label,k,unit='')=>`${label}<span class="f">${g(k)}</span>${unit}`;
 const r=(...a)=>`<div class="r">${a.join(' ')}</div>`;
 const h=t=>`<b>○ ${t}</b>`;
 const grow=['সদস্য','সদস্য প্রার্থী','সাথী','সাথী প্রার্থী','কর্মী','সমর্থক','বন্ধু','শুভাকাঙ্ক্ষী'];
 const td=k=>`<td class="f">${g(k)}</td>`;
 const dist=[['ইসলামী সাহিত্য','v1','ছাত্রসংবাদ','v2','ক্লাস রুটিন','v3'],['কিশোর পত্রিকা','v4','ইংরেজি পত্রিকা','v5','স্টিকার/কার্ড','v6'],['Y.W','v7','পরিচিতি','v8','উপহার/মেসেজ/ই-মেইল','v9']];
 const money=(l,k,u)=>`<td>${l}</td><td><div class="r">${f('',k,u)}</div></td>`;
 return `<div class="pg"><div class="frame">
<div class="c">বিসমিল্লাহির রাহমানির রাহীম</div>
<div class="t">${isPlan?'মাসিক পরিকল্পনা':'একনজরে মাসিক রিপোর্ট'}</div>
<div class="r"><span>মাস :</span><span class="f" style="flex:3">${new Date(y,m-1).toLocaleDateString('bn-BD',{month:'long'})}</span><span style="margin-left:90px">সাল :</span><span class="f">${esc(bn(y))}</span></div>
<div class="two" style="margin-top:6px">
<div>${h('কুরআন অধ্যয়ন')}${r(f('● মোট দিন','qd'),f('● গড় আয়াত','qv'))}${r(f('● দারস প্রস্তুত','qr'))}${r(f('● মুখস্থ : আয়াত','qm'))}</div>
<div>${h('হাদিস অধ্যয়ন')}${r(f('● মোট দিন','hdays'),f('● গড় হাদিস','ha'))}${r(f('● গ্রন্থ/বিষয়','hb'),f('● দারস প্রস্তুত','hr'))}${r(f('● মুখস্থ','hm'),f('; বিষয়','ht'))}</div>
<div>${h('সাহিত্য অধ্যয়ন')}${r(f('● বইয়ের নাম','lb'))}${r(f('● বই নোট','ln'),f('আলোচনা নোট','ld'))}</div>
<div>${h('পাঠ্যপুস্তক অধ্যয়ন')}${r(f('● মোট দিন','pd'),f('গড় ঘণ্টা','pa'))}<div>${h('নামাজ')}</div>${isPlan?'<div style="font-size:12px">● প্রতি ওয়াক্ত নামাজ জামায়াতে আদায় করা হবে ইনশাআল্লাহ<br>● কিছু নফল নামায/ইবাদত আদায় করা হবে ইনশাআল্লাহ</div>':r(f('● জামায়াত','nt','ওয়াক্ত'),f('; গড়','na'))+r(f('● কাজা','nq','ওয়াক্ত'))}</div>
<div>${h('যোগাযোগ')}${r(f('সদস্য','c1'),f('সাথী','c2'),f('কর্মী','c3'))}${r(f('সমর্থক','c4'),f('বন্ধু','c5'),f('শুভাকাঙ্ক্ষী','c7'))}${r(f('স্কুল ছাত্র','sc'),f('মেধাবী ছাত্র','c6'),f('শিক্ষক','te'))}${r(f('মুহাররমা','c8'),f('ভিআইপি','vip'))}</div>
<div>${h('সাংগঠনিক দায়িত্ব পালন')}${r(f(isPlan?'● মোট দিন':'● দিন','od'),f('গড় ঘণ্টা','oa'))}<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px dashed #222"><div><div class="c"><b>দাওয়াতি কাজ</b></div>${r(f('দিন','dd'))}${r(f('গড় ঘণ্টা','da'))}</div><div><div class="c"><b>অন্যান্য সাংগঠনিক কাজ</b></div>${r(f('দিন','xd'))}${r(f('গড় ঘণ্টা','xa'))}</div></div></div></div>
${h('বিতরণ')}<table>${dist.map(x=>`<tr><td>${x[0]}</td>${td(x[1])}<td>${x[2]}</td>${td(x[3])}<td>${x[4]}</td>${td(x[5])}</tr>`).join('')}</table>
${h('বৃদ্ধি')}<table><colgroup>${'<col style="width:14%"><col style="width:8%"><col style="width:28%">'.repeat(2)}</colgroup>${[0,1,2,3].map(i=>`<tr>${[i,i+4].map(j=>`<td>${grow[j]}</td>${td('g'+j)}${td('gn'+j)}`).join('')}</tr>`).join('')}</table>
${h('বায়তুলমাল')}<table><tr>${money('পরিশোধের তারিখ','m1','')}${money('ব্যক্তিগত বৃদ্ধি','m2','টাকা')}${money('মোট বৃদ্ধি','m3','টাকা')}</tr><tr>${money('ছাত্রকল্যাণ','m4','টাকা')}${money('টেবিল ব্যাংক','m5','টাকা')}${money('কলসি/হাঁড়ি','m6','টি')}</tr></table>
${h('বিবিধ')}<div style="font-size:11.5px">${r(f('● আত্মসমালোচনা','sa','দিন'),f('● শরীরচর্চা : দিন','ed'),f('গড় ঘণ্টা','ea'),f('● পত্রিকা : দিন','nd'),f('গড় ঘণ্টা','ne'))}${r(f('● আত্মীয়স্বজন (পুরুষ) যোগাযোগ','r1','জন'),f('● গ্রুপ দাওয়াতি কাজ','r2','বার'),f('● দাওয়াতি মেসেজ প্রেরণ','r3','টি'))}${r(f('● দাওয়াতি ই-মেইল প্রেরণ','r4','টি'),f('● অমুসলিম বন্ধু যোগাযোগ','r5','জন'),f('● বন্ধু সংগঠনের সাথে যোগাযোগ','r6','জন'))}${r(f('● দক্ষতা উন্নয়ন কার্যক্রম : কম্পিউটার শিক্ষা','r7','দিন'),f('● ভাষা শিক্ষা','r8','দিন'),f('● অন্যান্য','r9'))}${r(f('● নিজ উদ্যোগে দায়িত্বশীলকে রিপোর্ট দেখানো হয়েছে','s1','বার'),f('; তারিখ','s2'))}</div>
<div style="display:flex;gap:40px;margin-top:10px;align-items:flex-end">
<div style="flex:1.5;border:1px solid #222;padding:4px 6px"><b>দায়িত্বশীলের পরামর্শ ও স্বাক্ষর :</b><div class="f" style="display:block;border:0;min-height:80px;white-space:pre-wrap">${g('adv')}</div></div>
<div class="c" style="flex:1"><div class="f" style="display:block;min-height:42px">${g('sig')}</div><b>${isPlan?'পরিকল্পনা গ্রহণকারীর<br>':''}স্বাক্ষর ও তারিখ</b></div></div></div></div>`;
}

function dailyPage(mo,from,to,total){
 const d=days(mo);
 // প্রতিটি কলামে কোন কোন ঘর যাবে
 const C=[['qa'],['hd'],['pt'],['att'],['nj','nk'],['c1','c2','c3','c4'],['c5','c6','c7','c8'],['b1','b2','b3','b4'],['dw'],['ot'],['np'],['ex'],['sc']];
 const W=[5,6,6,7,6,8,9,9,9,8,8,6,6,7];
 const tick={np:'npc',ex:'exc'};
 const cell=(x,keys)=>{
  const v=keys.map(k=>x[k]===true?'✓':x[k]?bn(x[k]):x[tick[k]]?'✓':'');
  return v.some(Boolean)?esc(keys.length>1?v.map(a=>a||'–').join('/'):v[0]).replace(/\n/g,'<br>'):'';
 };
 const sums=Object.fromEntries(C.flat().map(k=>[k,
  pdfDurationKeys.has(k)?formatDuration(d.reduce((a,x)=>a+durationMinutes(x[k]),0)):
  k==='sc'?cnt(k)(d):sum(k)(d)||(tick[k]?cnt(tick[k])(d):0)||''
 ]));
 const L=(t,...a)=>t+a.map(x=>'<br>■ '+x).join('');
 const head=['কুরআন<br>'+L('অধ্যয়ন','আয়াত'),'হাদিস<br>'+L('অধ্যয়ন','সংখ্যা'),'পাঠ্যপুস্তক<br>'+L('অধ্যয়ন','ঘণ্টা'),'ক্লাসে<br>উপস্থিতি<br>(সংখ্যা)',L('নামাজ','জামায়াত','কাজা'),L('যোগাযোগ','সদস্য','সাথী','কর্মী','সমর্থক'),L('যোগাযোগ','বন্ধু','মেধাবী ছাত্র','শুভাকাঙ্ক্ষী','মুহার্‌রমা'),L('বিতরণ','সাহিত্য','ম্যাগাজিন','স্টিকার/কার্ড','উপহার')];
 let rows='';
 for(let i=from;i<=to;i++)rows+=`<tr><td>${bn(i)}</td>${C.map(k=>`<td>${cell(d[i-1]||{},k)}</td>`).join('')}</tr>`;
 if(total)rows+=`<tr><td>মোট</td>${C.map(k=>`<td>${cell(sums,k)}</td>`).join('')}</tr>`;
 return `<div class="pg land"><table class="land-t"><colgroup>${W.map(w=>`<col style="width:${w}%">`).join('')}</colgroup>
<tr><th rowspan="2">${bn(from)}-${bn(to)}<br>তারিখ<br>পর্যন্ত</th>${head.map(x=>`<th rowspan="2">${x}</th>`).join('')}<th colspan="2">সাংগঠনিক<br>দায়িত্ব পালন (ঘণ্টা)</th><th rowspan="2">পত্রিকা<br>পাঠ<br>■ ঘণ্টা</th><th rowspan="2">শরীর<br>চর্চা<br>■ ঘণ্টা</th><th rowspan="2">আত্ম-<br>সমালোচনা<br>☑</th></tr>
<tr><th>দাওয়াতি<br>কাজ</th><th>অন্যান্য<br>সাংগঠনিক<br>কাজ</th></tr>${rows}</table></div>`;
}

async function makePdf(mo){
 if(!window.html2canvas||!window.jspdf)throw new Error('lib');
 await Promise.all(['400','600'].map(w=>document.fonts.load(w+" 13px 'Hind Siliguri'",'বাংলা')).concat(document.fonts.load("700 23px 'Noto Serif Bengali'",'বাংলা')));
 const box=document.createElement('div');
 box.style.cssText='position:absolute;left:-20000px;top:0';
 box.innerHTML=`<style>${PDFCSS}</style>`+formPage(mo,true)+dailyPage(mo,1,16)+dailyPage(mo,17,31,true)+formPage(mo,false);
 document.body.append(box);
 try{
  let pdf;
  for(const el of box.querySelectorAll('.pg')){
   const land=el.classList.contains('land'),o=land?'l':'p';
   const c=await html2canvas(el,{scale:2,backgroundColor:'#fff',windowWidth:1200});
   if(pdf)pdf.addPage('a4',o);else pdf=new jspdf.jsPDF({orientation:o,unit:'pt',format:'a4',compress:true});
   const W=pdf.internal.pageSize.getWidth(),H=pdf.internal.pageSize.getHeight(),s=Math.min(W/c.width,H/c.height);
   pdf.addImage(c.toDataURL('image/jpeg',.9),'JPEG',(W-c.width*s)/2,0,c.width*s,c.height*s);
  }
  return pdf;
 }finally{box.remove()}
}
