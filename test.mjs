/* Deterministic unit tests for geometry, background and pair quantification. */
import assert from "node:assert/strict";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url),C=require("./src/core.js");
const W=360,H=140;
const data=new Uint8ClampedArray(W*H*4);
for(let i=0;i<data.length;i+=4){data[i]=data[i+1]=data[i+2]=200;data[i+3]=255;}
const rois=[{id:"s1",label:"R1",pair:"1",role:"stock",x:30,y:60,w:30,h:20},{id:"u1",label:"R2",pair:"1",role:"super",x:110,y:60,w:30,h:20},{id:"s2",label:"R3",pair:"2",role:"stock",x:190,y:60,w:30,h:20},{id:"u2",label:"R4",pair:"2",role:"super",x:270,y:60,w:30,h:20}];
function fill(d,r,g){for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){const i=4*(y*W+x);d[i]=d[i+1]=d[i+2]=g;}}
[100,175,120,160].forEach((v,i)=>fill(data,rois[i],v));
const img={id:"test",name:"synthetic",width:W,height:H,data,template:{w:30,h:20},rois,backgrounds:[]};
let a=C.summarizeImage(img);
assert.equal(a.spots[0].area,600);assert.equal(a.spots[0].bgMedian,55);assert.equal(a.spots[0].correctedSum,60000);assert.equal(a.spots[1].correctedSum,15000);assert.equal(a.pairs[0].union,.75);assert.equal(a.pairs[1].union,.5);
assert.equal(a.spots[0].bgMedian,a.spots[1].bgMedian);assert.equal(a.spots[0].bgCount,720);
assert.deepEqual(C.drawRect({x:60,y:80},{x:30,y:60},W,H),{x:30,y:60,w:30,h:20});
assert.deepEqual(C.centeredRect(1,1,30,20,W,H),{x:0,y:0,w:30,h:20});
const batch=C.batchRects(rois[0],{x:285,y:70},4,W,H,[]);assert(batch.ok);assert.deepEqual(batch.rects.map(r=>[r.x,r.y,r.w,r.h]),[[110,60,30,20],[190,60,30,20],[270,60,30,20]]);
assert(!C.batchRects(rois[0],{x:70,y:70},4,W,H,[]).ok);
const resized=C.resizeAll(rois,32,22,W,H);assert(resized.every(r=>r.w===32&&r.h===22));
let moved=C.fitRect(-5,300,30,20,W,H);assert.deepEqual(moved,{x:0,y:120,w:30,h:20});
let ov=C.summarizeImage({...img,rois:[rois[0],{...rois[1],x:40},...rois.slice(2)]});assert.equal(ov.pairs[0].union,null);assert(ov.pairs[0].flags.includes("roi_overlap"));
let neg=data.slice();fill(neg,rois[1],220);a=C.summarizeImage({...img,data:neg});assert.equal(a.spots[1].correctedSum,-12000);assert.equal(a.pairs[0].union,null);
let stronger=data.slice();fill(stronger,rois[1],50);a=C.summarizeImage({...img,data:stronger});assert.equal(a.pairs[0].union,-.5);assert(a.pairs[0].flags.includes("super_gt_stock"));
a=C.summarizeImage(img,{...C.DEFAULTS,backgroundMode:"manual"});assert.equal(a.pairs[0].union,null);
a=C.summarizeImage({...img,backgrounds:[{x:0,y:0,w:360,h:10}]},{...C.DEFAULTS,backgroundMode:"manual"});assert.equal(a.pairs[0].union,.75);assert.equal(a.spots[0].bgCount,3600);
let bright=data.map((v,i)=>i%4===3?v:255-v);a=C.summarizeImage({...img,data:bright},{...C.DEFAULTS,polarity:"bright"});assert.equal(a.pairs[0].union,.75);
let clip=data.slice();fill(clip,rois[0],0);a=C.summarizeImage({...img,data:clip});assert(a.spots[0].flags.includes("possible_clip"));
assert(C.csv([["=1+2",3.5]],"es").includes("'=1+2"));assert(C.csv([["x",3.5]],"es").includes("3,5"));
for(const lang of ["pt","it","fr"])assert(C.csv([["x",3.5]],lang).includes(";3,5"));
for(const lang of ["en","zh"])assert(C.csv([["x",3.5]],lang).includes(",3.5"));
let book=C.xlsx([{name:"Parejas",rows:[["Muestra","Unión (%)"],["124",75]]},{name:"Manchas",rows:[["Área","Señal"],[600,60000]]}]);const bytes=new Uint8Array(await book.arrayBuffer());
assert.equal(bytes[0],0x50);const local=new DataView(bytes.buffer);assert.equal(local.getUint32(0,true),0x04034b50);
assert.equal(new TextDecoder().decode(bytes.slice(30,30+local.getUint16(26,true))),"[Content_Types].xml");
console.log("GelQuant: deterministic geometry, signal, background, QC and export tests passed.");
