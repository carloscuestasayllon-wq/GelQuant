/* GelQuant 0.1.1 — deterministic pixel calculations, no network dependencies. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.GelQuantCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const VERSION="0.1.1";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=v=>typeof v==="number"&&Number.isFinite(v);
function validRect(r,W,H){return !!r&&[r.x,r.y,r.w,r.h].every(Number.isInteger)&&r.w>0&&r.h>0&&r.x>=0&&r.y>=0&&r.x+r.w<=W&&r.y+r.h<=H;}
function drawRect(a,b,W,H){const x=clamp(Math.round(Math.min(a.x,b.x)),0,W),y=clamp(Math.round(Math.min(a.y,b.y)),0,H),x2=clamp(Math.round(Math.max(a.x,b.x)),0,W),y2=clamp(Math.round(Math.max(a.y,b.y)),0,H);return {x,y,w:x2-x,h:y2-y};}
function fitRect(x,y,w,h,W,H){w=Math.round(w);h=Math.round(h);if(w<1||h<1||w>W||h>H)return null;return{x:clamp(Math.round(x),0,W-w),y:clamp(Math.round(y),0,H-h),w,h};}
function centeredRect(cx,cy,w,h,W,H){return fitRect(cx-w/2,cy-h/2,w,h,W,H);}
function overlapping(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function contains(r,x,y){return x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h;}
function resizeAll(rois,w,h,W,H){if(!Number.isInteger(w)||!Number.isInteger(h)||w<2||h<2||w>W||h>H)return null;return rois.map(r=>({...r,...centeredRect(r.x+r.w/2,r.y+r.h/2,w,h,W,H)}));}
function batchRects(first,lastCenter,count,W,H,existing=[]){
 if(!validRect(first,W,H)||!Number.isInteger(count)||count<2||count>60||!finite(lastCenter.x)||!finite(lastCenter.y))return{ok:false,reason:"invalid"};
 const start={x:first.x+first.w/2,y:first.y+first.h/2},result=[];
 for(let i=1;i<count;i++){const f=i/(count-1),r={x:Math.round(start.x+(lastCenter.x-start.x)*f-first.w/2),y:Math.round(start.y+(lastCenter.y-start.y)*f-first.h/2),w:first.w,h:first.h};
 if(!validRect(r,W,H))return{ok:false,reason:"bounds"};
 if([first,...existing,...result].some(q=>overlapping(r,q)))return{ok:false,reason:"overlap"};result.push(r);}
 return{ok:true,rects:result};
}
function intensity(data,idx,channel="gray",polarity="dark"){
 const g=channel==="r"?data[idx]:channel==="g"?data[idx+1]:channel==="b"?data[idx+2]:Math.round(.299*data[idx]+.587*data[idx+1]+.114*data[idx+2]);
 return polarity==="bright"?g:255-g;
}
function spotMeasure(image,rect,settings){
 if(!validRect(rect,image.width,image.height))return null;
 let sum=0,clipped=0,min=255,max=0;const data=image.data,W=image.width;const N=rect.w*rect.h;
 for(let y=rect.y;y<rect.y+rect.h;y++)for(let x=rect.x;x<rect.x+rect.w;x++){
 const i=intensity(data,4*(y*W+x),settings.channel,settings.polarity);sum+=i;if(i>250)clipped++;if(i<min)min=i;if(i>max)max=i;}
 return{area:N,rawSum:sum,rawMean:sum/N,clipFraction:clipped/N,min,max};
}
function clipRect(r,W,H){const x=Math.max(0,r.x),y=Math.max(0,r.y),x1=Math.min(W,r.x+r.w),y1=Math.min(H,r.y+r.h);return x1>x&&y1>y?{x,y,w:x1-x,h:y1-y}:null;}
function localStrips(r,W,H,gap,height){
 const full=[{x:r.x,y:r.y-gap-height,w:r.w,h:height},{x:r.x,y:r.y+r.h+gap,w:r.w,h:height}];
 const rects=full.map(q=>clipRect(q,W,H)).filter(Boolean);
 return{rects,truncated:rects.length<2||rects.some(a=>a.h!==height)};
}
function medianHistogram(hist,total){
 if(total<=0)return null;const p1=Math.floor((total-1)/2),p2=Math.floor(total/2);let acc=0,v1=null,v2=null;
 for(let i=0;i<256;i++){acc+=hist[i];if(v1===null&&acc>p1)v1=i;if(acc>p2){v2=i;break;}}return(v1+v2)/2;
}
function background(image,rects,exclusions,settings){
 const hist=new Uint32Array(256);let count=0;const W=image.width,H=image.height;
 const clean=rects.map(r=>clipRect(r,W,H)).filter(Boolean);
 for(let j=0;j<clean.length;j++){
 const r=clean[j],avoid=[...exclusions,...clean.slice(0,j)].filter(q=>overlapping(q,r));
 for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){
 if(avoid.some(q=>contains(q,x,y)))continue;
 hist[intensity(image.data,4*(y*W+x),settings.channel,settings.polarity)]++;count++;}
 }
 return{median:medianHistogram(hist,count),count,rects:clean};
}
const DEFAULTS={channel:"gray",polarity:"dark",backgroundMode:"pair",gap:3,bgHeight:6,weakMean:1};
function normalizedSettings(s={}){return{channel:["gray","r","g","b"].includes(s.channel)?s.channel:"gray",polarity:s.polarity==="bright"?"bright":"dark",backgroundMode:["pair","local","manual","none"].includes(s.backgroundMode)?s.backgroundMode:"pair",gap:clamp(Math.round(+s.gap||0),0,10000),bgHeight:clamp(Math.round(+s.bgHeight||6),1,10000),weakMean:finite(+s.weakMean)?Math.max(0,+s.weakMean):1};}
function summarizeImage(image,inputSettings={}){
 const settings=normalizedSettings({...DEFAULTS,...inputSettings});
 const rois=image.rois||[],W=image.width,H=image.height,valid=rois.filter(r=>validRect(r,W,H));
 const groups=new Map();for(const r of rois){const key=String(r.pair||"").trim();if(key&&r.role!=="other"){if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);}}
 const clean=valid;
 const rectById=new Map(),measureById=new Map();const groupBG=new Map();
 let manual=null;
 if(settings.backgroundMode==="manual")manual=background(image,image.backgrounds||[],clean,settings);
 const isPair=(g)=>g&&g.filter(r=>r.role==="stock").length===1&&g.filter(r=>r.role==="super").length===1&&g.length===2&&g.every(r=>validRect(r,W,H));
 for(const r of rois){
 const raw=spotMeasure(image,r,settings),flags=[];
 if(!raw){measureById.set(r.id,{...r,imageId:image.id,imageName:image.name,exposure:image.exposure||"",rawSum:null,area:null,bgMedian:null,bgCount:0,correctedSum:null,flags:["invalid_roi"],bgRects:[]});continue;}
 const conflict=rois.some(q=>q.id!==r.id&&validRect(q,W,H)&&overlapping(r,q));
 if(conflict)flags.push("roi_overlap");
 if(image.template&&(r.w!==image.template.w||r.h!==image.template.h))flags.push("size_mismatch");
 if(raw.clipFraction>=.01)flags.push("possible_clip");
 let bgInfo,mode=settings.backgroundMode;
 if(mode==="none"){bgInfo={median:0,count:0,rects:[]};flags.push("no_background");}
 else if(mode==="manual"){bgInfo=manual;if(!bgInfo.count)flags.push("missing_background");}
 else{
 const grp=groups.get(String(r.pair||"").trim());
 if(mode==="pair"&&isPair(grp)){
   const key=String(r.pair).trim();
   if(!groupBG.has(key)){const strips=grp.map(q=>localStrips(q,W,H,settings.gap,settings.bgHeight));const b=background(image,strips.flatMap(v=>v.rects),clean,settings);b.truncated=strips.some(v=>v.truncated);groupBG.set(key,b);}
   bgInfo=groupBG.get(key);
 }else{
   const strips=localStrips(r,W,H,settings.gap,settings.bgHeight);bgInfo=background(image,strips.rects,clean,settings);bgInfo.truncated=strips.truncated;
   if(mode==="pair")mode="local_unpaired";
 }
 if(bgInfo.truncated)flags.push("background_truncated");
 if(!bgInfo.count)flags.push("missing_background");
 }
 if(bgInfo.count>0&&bgInfo.count<Math.max(4,Math.ceil(raw.area*.1)))flags.push("small_background");
 const correctedSum=bgInfo.median===null?null:raw.rawSum-raw.area*bgInfo.median,correctedMean=correctedSum===null?null:correctedSum/raw.area;
 if(correctedMean!==null&&Math.abs(correctedMean)<settings.weakMean)flags.push("weak_signal");
 if(correctedSum!==null&&correctedSum<0)flags.push("negative_signal");
 const m={...r,imageId:image.id,imageName:image.name,exposure:image.exposure||"",...raw,bgMedian:bgInfo.median,bgCount:bgInfo.count,bgMode:mode,bgRects:bgInfo.rects,correctedSum,correctedMean,flags};
 rectById.set(r.id,r);measureById.set(r.id,m);
 }
 const pairs=[];
 for(const [key,g] of groups){
 const ss=g.filter(r=>r.role==="stock"),uu=g.filter(r=>r.role==="super"),stock=ss.length===1?measureById.get(ss[0].id):null,supernatant=uu.length===1?measureById.get(uu[0].id):null;
 let flags=[],residual=null,union=null;
 if(ss.length!==1||uu.length!==1||g.length!==2)flags.push(ss.length>1||uu.length>1?"duplicate_roles":"incomplete_pair");
 if(stock&&supernatant){
 flags.push(...stock.flags,...supernatant.flags);
 if(stock.w!==supernatant.w||stock.h!==supernatant.h)flags.push("size_mismatch");
 if(!flags.some(f=>["roi_overlap","size_mismatch","invalid_roi","missing_background","duplicate_roles","incomplete_pair"].includes(f))&&finite(stock.correctedSum)&&finite(supernatant.correctedSum)){
 if(stock.correctedSum>0&&supernatant.correctedSum>=0){residual=supernatant.correctedSum/stock.correctedSum;union=1-residual;if(residual>1)flags.push("super_gt_stock");}
 else flags.push("invalid_ratio");
 }else if(!flags.includes("incomplete_pair"))flags.push("invalid_ratio");
 }
 pairs.push({imageId:image.id,imageName:image.name,exposure:image.exposure||"",pair:key,stockId:stock?.id||null,superId:supernatant?.id||null,stockLabel:stock?.label||"",superLabel:supernatant?.label||"",stockArea:stock?.area??null,superArea:supernatant?.area??null,stockSignal:stock?.correctedSum??null,superSignal:supernatant?.correctedSum??null,residual,union,flags:[...new Set(flags)]});
 }
 return{spots:rois.map(r=>measureById.get(r.id)),pairs};
}
function nextPair(rois){
 // Find the next role not occupied among numeric pairs. Other labels are not overwritten.
 for(let i=1;i<=100000;i++){const used=rois.filter(r=>String(r.pair)===String(i)).map(r=>r.role);
 if(!used.includes("stock"))return{pair:String(i),role:"stock"};
 if(!used.includes("super"))return{pair:String(i),role:"super"};}
 return{pair:"",role:"other"};
}
function csv(rows,locale="es"){
 const decimalComma=["es","pt","it","fr"].includes(locale);
 const sep=decimalComma?";":",";
 const esc=v=>{if(v===null||v===undefined)return"";if(finite(v)){let s=String(v);return decimalComma?s.replace(".",","):s;}
 let s=String(v);if(/^[\s]*[=+\-@]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"';};
 return "\uFEFF"+rows.map(r=>r.map(esc).join(sep)).join("\r\n");
}
/* Small, dependency-free OOXML export: typed cells, header styling, frozen header, filters. */
const enc=new TextEncoder();
const xml=s=>String(s??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&apos;"}[c]));
function letters(n){let out="";for(n++;n;n=Math.floor((n-1)/26))out=String.fromCharCode(65+(n-1)%26)+out;return out;}
function crc32(buf){let c=0xffffffff;for(let b of buf){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
function zip(files){
 const parts=[],central=[];let offset=0,size=0;
 for(const [name,content] of Object.entries(files)){const n=enc.encode(name),b=enc.encode(content),crc=crc32(b),h=new Uint8Array(30+n.length),v=new DataView(h.buffer);
 v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);h.set(n,30);parts.push(h,b);
 const ch=new Uint8Array(46+n.length),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,crc,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);ch.set(n,46);central.push(ch);offset+=h.length+b.length;size+=ch.length;
 }
 const end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,central.length,true);ev.setUint16(10,central.length,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);
 return new Blob([...parts,...central,end],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function sheetXML(rows){
 const max=Math.max(1,...rows.map(r=>r.length)),last=letters(max-1)+Math.max(1,rows.length);
 const widths=Array.from({length:max},(_,i)=>clamp(Math.max(10,...rows.slice(0,50).map(r=>String(r[i]??"").length+2)),10,50));
 let s='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:'+last+'"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>'+widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join("")+'</cols><sheetData>';
 s+=rows.map((r,j)=>'<row r="'+(j+1)+'">'+r.map((v,k)=>{if(v==null)return"";const ref=letters(k)+(j+1),style=j===0?' s="1"':"";
 return finite(v)?'<c r="'+ref+'"'+style+'><v>'+v+'</v></c>':'<c r="'+ref+'"'+style+' t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>';}).join("")+'</row>').join("");
 s+='</sheetData>'+(rows.length>1?'<autoFilter ref="A1:'+last+'"/>':"")+'</worksheet>';return s;
}
function xlsx(sheets){
 const head='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main",rel="http://schemas.openxmlformats.org/package/2006/relationships",office="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
 const files={};
 files["[Content_Types].xml"]=head+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join("")+'</Types>';
 files["_rels/.rels"]=head+'<Relationships xmlns="'+rel+'"><Relationship Id="rId1" Type="'+office+'/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 files["xl/workbook.xml"]=head+'<workbook xmlns="'+ns+'" xmlns:r="'+office+'"><bookViews><workbookView/></bookViews><sheets>'+sheets.map((s,i)=>'<sheet name="'+xml(s.name.slice(0,31))+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join("")+'</sheets></workbook>';
 files["xl/_rels/workbook.xml.rels"]=head+'<Relationships xmlns="'+rel+'">'+sheets.map((s,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+office+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join("")+'<Relationship Id="rId'+(sheets.length+1)+'" Type="'+office+'/styles" Target="styles.xml"/></Relationships>';
 files["xl/styles.xml"]=head+'<styleSheet xmlns="'+ns+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF851634"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 sheets.forEach((s,i)=>files["xl/worksheets/sheet"+(i+1)+".xml"]=sheetXML(s.rows));
 return zip(files);
}
return{VERSION,DEFAULTS,clamp,validRect,drawRect,fitRect,centeredRect,overlapping,contains,resizeAll,batchRects,intensity,spotMeasure,localStrips,background,normalizedSettings,summarizeImage,nextPair,csv,xlsx};
});
