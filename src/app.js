/* GelQuant 0.1.0 — locally executed image workspace */
"use strict";
(()=>{
const C=window.GelQuantCore,$=id=>document.getElementById(id);
const ES={};document.querySelectorAll("[data-i18n]").forEach(e=>{if(!(e.dataset.i18n in ES))ES[e.dataset.i18n]=e.textContent;});
Object.assign(ES,{
 stepDraw:"Dibuja un rectángulo alrededor de la mancha más grande. Esta será la ROI de referencia.",
 stepPlace:"Pulsa el centro de cada mancha para colocar una copia de tamaño idéntico. Puedes cambiar a Mover para ajustar.",
 stepMove:"Selecciona y arrastra cualquier ROI. Sus dimensiones no cambiarán. Usa las flechas del teclado para moverla 1 px.",
 stepPan:"Arrastra para recorrer la imagen ampliada.",stepBatch:"Pulsa el centro de la última mancha de la fila. Se proyectarán todas las copias con distancia uniforme.",
 stepBg:"Dibuja un rectángulo en una zona de gel sin señal. Puedes añadir varios fondos.",
 stepReuse:"Pulsa el centro de la mancha para colocar la primera ROI con el tamaño reutilizado.",
 ready:"Imagen cargada. Marca la mancha de mayor tamaño.",placed:"ROI {n} colocada. Ancho, alto y área conservados.",refCreated:"Referencia creada: {w} × {h} px. Pulsa las demás manchas para duplicarla.",
 tooSmall:"Dibuja un rectángulo de al menos 2 × 2 píxeles.",overlapPlace:"La copia se solapa con una ROI existente. Elige otro centro o utiliza Mover.",
 limit:"Máximo 60 manchas por imagen.",moved:"ROI desplazada sin cambiar su tamaño.",deleted:"ROI eliminada.",undoDone:"Último cambio deshecho.",
 resetConfirm:"¿Eliminar todas las ROIs y fondos de esta imagen?",removeConfirm:"¿Eliminar esta imagen y todas sus mediciones?",replaceConfirm:"¿Reemplazar la sesión actual por la sesión seleccionada?",
 resizeConfirm:"Se aplicarán las mismas dimensiones a todas las ROIs de esta imagen, conservando sus centros cuando sea posible. ¿Continuar?",
 resized:"Todas las ROIs tienen ahora {w} × {h} px.",sizeInvalid:"Introduce dimensiones enteras de al menos 2 px que quepan en la imagen.",
 reused:"Tamaño {w} × {h} px reutilizado de {name}. Comprueba que las resoluciones sean comparables.",reuseInvalid:"El tamaño de la otra imagen no cabe en esta imagen.",
 batchCreated:"Se han colocado {n} copias del mismo tamaño. Revisa y ajusta cada ROI.",batchInvalid:"Selecciona una ROI y un número de manchas válido (2–60, incluyendo la referencia).",batchBounds:"Alguna ROI de la fila saldría de la imagen. Acerca el punto final o reduce el número.",batchOverlap:"Las ROIs proyectadas se solaparían. Ajusta la distancia o el número de manchas.",
 bgAdded:"Fondo manual añadido.",bgOverlap:"El fondo manual se solapa con una mancha. Selecciona una zona sin señal.",bgCleared:"Fondos manuales eliminados.",bgNum:"{n} regiones de fondo.",
 imgLimit:"Esta imagen supera el límite de 25 megapíxeles o 16 384 px por lado.",sessionLimit:"La sesión supera 64 megapíxeles en total.",imgError:"No se ha podido abrir {name}. Utiliza PNG, JPEG o WebP.",fileLimit:"Máximo 15 imágenes por sesión.",loading:"Abriendo imágenes…",sessionSaved:"Sesión guardada. Contiene las imágenes y ROIs.",sessionLoaded:"Sesión restaurada.",sessionError:"No se ha podido abrir la sesión: archivo inválido o demasiado grande.",sessionNone:"Carga al menos una imagen antes de guardar.",
 exportDone:"Archivo preparado para descargar.",imageExportError:"No se pudo exportar la imagen.",noData:"No hay mediciones para exportar.",clamped:"La ROI se desplazó para mantenerse dentro de la imagen.",noFlags:"Sin alertas automáticas",
 invalid_roi:"ROI inválida",roi_overlap:"ROIs solapadas",size_mismatch:"Dimensiones diferentes",possible_clip:"Posible recorte de intensidad",no_background:"Sin corrección de fondo",missing_background:"Fondo no disponible",background_truncated:"Franja de fondo recortada",small_background:"Pocos píxeles de fondo",weak_signal:"Señal próxima al fondo",negative_signal:"Señal neta negativa",duplicate_roles:"Más de un stock o sobrenadante",incomplete_pair:"Pareja incompleta",super_gt_stock:"Sobrenadante > stock",invalid_ratio:"Porcentaje no calculable",
 mode_pair:"Fondo local compartido",mode_local:"Fondo local individual",mode_local_unpaired:"Fondo local individual (sin pareja completa)",mode_manual:"Fondo manual común",mode_none:"Sin corrección",
 noPair:"Sin pareja completa",notCalculated:"No calculable",spot:"Mancha",settingsSheet:"Método",pairsSheet:"Parejas",spotsSheet:"Manchas",
 hdrImage:"Imagen",hdrExposure:"Exposición (s)",hdrImageWidth:"Ancho imagen (px)",hdrImageHeight:"Alto imagen (px)",hdrId:"ID",hdrLabel:"Mancha",hdrPair:"Pareja",hdrRole:"Fracción",hdrX:"X (px)",hdrY:"Y (px)",hdrW:"Ancho ROI (px)",hdrH:"Alto ROI (px)",hdrArea:"Área (px)",hdrRaw:"Señal bruta (u.a. × px)",hdrRawMean:"Media bruta (u.a.)",hdrBg:"Fondo mediano (u.a.)",hdrBgCount:"Píxeles fondo",hdrBgMode:"Método de fondo",hdrNet:"Señal neta (u.a. × px)",hdrNetMean:"Media neta (u.a.)",hdrClip:"Píxeles I > 250 (%)",hdrFlags:"Alertas",hdrBgRects:"Coordenadas fondos (JSON)",hdrStock:"Stock",hdrSuper:"Sobrenadante",hdrStockArea:"Área stock (px)",hdrSuperArea:"Área sobrenadante (px)",hdrStockNet:"Señal neta stock",hdrSuperNet:"Señal neta sobrenadante",hdrResidual:"Señal residual (%)",hdrUnion:"Unión aparente (%)",hdrSetting:"Ajuste",hdrValue:"Valor",hdrVersion:"Versión",hdrFormula:"Cálculo",hdrLimit:"Limitación",
 limitExport:"Estimación semicuantitativa en píxeles de 8 bits decodificados; no es eficiencia validada. Comparar misma adquisición y resolución.",
 expAlt:"Exp.",guideExample:"Esquema ilustrativo",guideLargest:"Mancha mayor",guideCopies:"Mismo tamaño",guidePair1:"Pareja 1",guidePair2:"Pareja 2",guidePair3:"Pareja 3",guideResult:"Ejemplo de resultados",
 rowSelected:"ROI seleccionada. Usa Mover / seleccionar para ajustarla.",labelRequired:"Nombre",emptyPair:"Sin asignar"
});
const EN={
 subtitle:"Gel image quantification",instructions:"Instructions",workspace:"Gel analysis",lead:"Full ROI, identical geometry for every spot in each image.",local:"Local processing · No file uploads",
 images:"Images",upload:"Load images",exposure:"Exposure (s), optional",noImage:"No image loaded",saveSession:"Save session",loadSession:"Open session",settings:"Readout settings",polarity:"Polarity",dark:"Dark spots",bright:"Bright spots",channel:"Channel",gray:"Grayscale",red:"Red",green:"Green",blue:"Blue",background:"Background",pairBg:"Shared local background per pair",localBg:"Individual local background",manualBg:"Manual shared image background",noBg:"No correction",gap:"Gap (px)",height:"Background height (px)",addBg:"Add manual background",clearBg:"Clear backgrounds",showBg:"Show backgrounds",settingsNote:"Local background uses upper and lower strips, excluding all spot ROIs.",
 roiCanvas:"Spot selection",noTemplate:"No reference ROI",stepUpload:"Load an image to start.",draw:"Draw largest ROI",place:"Place copies",move:"Move / select",pan:"Pan",width:"Width (px)",roiHeight:"Height (px)",resizeAll:"Apply to all",rowCount:"Spots in row (total)",batch:"Distribute row",reuseSize:"Reuse size from another image",fit:"Fit",
 emptyTitle:"Load a gel to quantify",emptyText:"Drag an image here or use Load images.",stock:"Stock",super:"Supernatant",other:"Other",bgKey:"Background",undo:"Undo",deleteRoi:"Delete ROI",resetRois:"Reset ROIs",annotated:"Export image",
 selected:"Selected spot",label:"Spot name",pair:"Pair / sample",role:"Fraction",pairHelp:"Use the same pair name for one stock and its supernatant in the same image.",net:"Net signal",area:"Area",raw:"Raw signal",backgroundMedian:"Median background",signalUnits:"a.u. × pixel",selectSpot:"Select an ROI to see its measurements.",selectedPair:"Pair comparison",apparentUnion:"Apparent binding (% signal reduction)",
 comparison:"Stock / supernatant comparison",compareSame:"Pairs are evaluated within the same image and exposure.",excel:"Export Excel",csvPairs:"Pairs CSV",csvSpots:"Spots CSV",image:"Image",exposureShort:"Exp. (s)",stockSignal:"Stock, net signal",superSignal:"Supernatant, net signal",residual:"Residual (%)",unionShort:"Apparent binding (%)",quality:"Quality / review",noPairs:"Assign one stock and one supernatant to the same pair.",measurements:"Spot measurements",clickRow:"Select a row to locate its ROI.",clipping:"Near-max pixels (%)",noSpots:"No spots selected yet.",method:"Calculation method and limitations",
 method1:"The ROI is the complete rectangle, with no thresholding or core segmentation. For dark spots: I = 255 − G; for bright spots: I = G.",method2:"N is the pixel area and B the median of the selected background. Residual and apparent binding are not calculated if data are missing, stock signal is nonpositive, supernatant signal is negative, or ROIs overlap.",method3:"A darker or brighter spot does not directly establish how much DNA is bound. Clipping, overlapping bands and image transformations can invalidate quantification. The software uses browser-decoded 8-bit pixels; for publication, use non-saturated original images, identical settings and appropriate calibration.",research:"Research prototype · Not analytically validated",
 guideTitle:"How to quantify a gel",g1title:"1. Load the original image",g1:"Use the same image and exposure for each pair. Zoom only changes the display, not the measured pixels.",g2title:"2. Mark the largest spot",g2:"Draw a rectangle covering the entire largest spot, including its genuine signal and avoiding adjacent spots. This ROI defines the size of all other ROIs.",g3title:"3. Repeat the same ROI",g3:"In Place copies mode, click each spot center. Every ROI keeps exactly the same width, height and area. For regularly spaced spots, use Distribute row and mark the last spot. Then drag each ROI to adjust it without resizing.",g4title:"4. Assign stock and supernatant",g4:"Assign the same pair to one stock and its supernatant, without assuming orientation. GelQuant integrates the entire rectangle and subtracts background. Review the warnings.",g5title:"5. Compare and export",g5:"Review the signals and apparent reduction. Export Excel or CSV, save the annotated image and save the session if you want to continue later.",guideNote:"Illustrations are schematics, not experimental data. Identical ROI dimensions are essential; do not resize individual ROIs around weak spots.",close:"Close",
 stepDraw:"Draw a rectangle around the largest spot. This is the reference ROI.",stepPlace:"Click each spot center to place an identical-size copy. Switch to Move to adjust it.",stepMove:"Select and drag any ROI. Its dimensions do not change. Use arrow keys to move it 1 px.",stepPan:"Drag to navigate the zoomed image.",stepBatch:"Click the center of the last spot in the row. All copies will be distributed evenly.",stepBg:"Draw a rectangle in a signal-free gel area. Multiple background regions can be added.",stepReuse:"Click the spot center to place the first ROI at the reused size.",
 ready:"Image loaded. Mark the largest spot.",placed:"ROI {n} placed. Width, height and area preserved.",refCreated:"Reference created: {w} × {h} px. Click other spots to duplicate it.",tooSmall:"Draw a rectangle at least 2 × 2 pixels.",overlapPlace:"The copy overlaps an existing ROI. Choose another center or use Move.",limit:"Maximum 60 spots per image.",moved:"ROI moved without changing its size.",deleted:"ROI removed.",undoDone:"Last change undone.",resetConfirm:"Delete all ROIs and backgrounds in this image?",removeConfirm:"Remove this image and all its measurements?",replaceConfirm:"Replace the current session with the selected session?",resizeConfirm:"Apply the same dimensions to every ROI in this image, preserving their centers where possible. Continue?",resized:"All ROIs are now {w} × {h} px.",sizeInvalid:"Enter integer dimensions of at least 2 px that fit inside the image.",reused:"Size {w} × {h} px reused from {name}. Verify that image resolutions are comparable.",reuseInvalid:"The other image's ROI size does not fit this image.",batchCreated:"Placed {n} same-size copies. Review and adjust each ROI.",batchInvalid:"Select an ROI and a valid number of spots (2–60 including the reference).",batchBounds:"A projected ROI would be outside the image. Move the endpoint or reduce the count.",batchOverlap:"Projected ROIs would overlap. Adjust spacing or count.",bgAdded:"Manual background added.",bgOverlap:"The manual background overlaps a spot. Select a signal-free area.",bgCleared:"Manual backgrounds cleared.",bgNum:"{n} background regions.",
 imgLimit:"This image exceeds 25 megapixels or 16,384 px per side.",sessionLimit:"The session exceeds the 64 megapixel total limit.",imgError:"Could not open {name}. Use PNG, JPEG or WebP.",fileLimit:"Maximum 15 images per session.",loading:"Opening images…",sessionSaved:"Session saved. It contains images and ROIs.",sessionLoaded:"Session restored.",sessionError:"Could not open the session: invalid or oversized file.",sessionNone:"Load an image before saving.",exportDone:"File ready to download.",imageExportError:"Could not export the image.",noData:"No measurements to export.",clamped:"ROI moved inside the image to preserve its size.",noFlags:"No automatic warnings",
 invalid_roi:"Invalid ROI",roi_overlap:"Overlapping ROIs",size_mismatch:"Different ROI dimensions",possible_clip:"Possible intensity clipping",no_background:"No background correction",missing_background:"Background unavailable",background_truncated:"Background strip truncated",small_background:"Few background pixels",weak_signal:"Signal near background",negative_signal:"Negative net signal",duplicate_roles:"Duplicate stock or supernatant",incomplete_pair:"Incomplete pair",super_gt_stock:"Supernatant > stock",invalid_ratio:"Percentage unavailable",
 mode_pair:"Shared local background",mode_local:"Individual local background",mode_local_unpaired:"Individual local (incomplete pair)",mode_manual:"Shared manual background",mode_none:"No correction",
 noPair:"No complete pair",notCalculated:"Not calculable",spot:"Spot",settingsSheet:"Method",pairsSheet:"Pairs",spotsSheet:"Spots",
 hdrImage:"Image",hdrExposure:"Exposure (s)",hdrImageWidth:"Image width (px)",hdrImageHeight:"Image height (px)",hdrId:"ID",hdrLabel:"Spot",hdrPair:"Pair",hdrRole:"Fraction",hdrX:"X (px)",hdrY:"Y (px)",hdrW:"ROI width (px)",hdrH:"ROI height (px)",hdrArea:"Area (px)",hdrRaw:"Raw signal (a.u. × px)",hdrRawMean:"Raw mean (a.u.)",hdrBg:"Median background (a.u.)",hdrBgCount:"Background pixels",hdrBgMode:"Background method",hdrNet:"Net signal (a.u. × px)",hdrNetMean:"Net mean (a.u.)",hdrClip:"Pixels I > 250 (%)",hdrFlags:"Warnings",hdrBgRects:"Background coordinates (JSON)",hdrStock:"Stock",hdrSuper:"Supernatant",hdrStockArea:"Stock area (px)",hdrSuperArea:"Supernatant area (px)",hdrStockNet:"Stock net signal",hdrSuperNet:"Supernatant net signal",hdrResidual:"Residual signal (%)",hdrUnion:"Apparent binding (%)",hdrSetting:"Setting",hdrValue:"Value",hdrVersion:"Version",hdrFormula:"Calculation",hdrLimit:"Limitation",limitExport:"Semiquantitative estimate in browser-decoded 8-bit pixels; not validated binding efficiency. Compare identical acquisition and resolution.",expAlt:"Exp.",guideExample:"Schematic example",guideLargest:"Largest spot",guideCopies:"Identical size",guidePair1:"Pair 1",guidePair2:"Pair 2",guidePair3:"Pair 3",guideResult:"Example results",rowSelected:"ROI selected. Switch to Move / select to adjust it.",labelRequired:"Name",emptyPair:"Unassigned"
};
let locale="es",images=[],activeId=null,selectedId=null,mode="draw",zoom=1,scale=1,drag=null,preview=null,busy=false,lastTemplateId=null,results=new Map(),paintPending=false;
const settings={...C.DEFAULTS};
const canvas=$("canvas"),ctx=canvas.getContext("2d"),stage=$("stage");
const colors={stock:"#e0ad27",super:"#3978cf",other:"#a16dc3",bg:"#3ea792"};
function t(k,vars={}){let s=(locale==="en"?EN[k]:ES[k])??ES[k]??k;return s.replace(/\{(\w+)\}/g,(_,p)=>String(vars[p]??""));}
function applyLocale(){document.documentElement.lang=locale;document.title="GelQuant — "+t("subtitle");document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=t(e.dataset.i18n);});$("lang").value=locale;drawGuide();refresh(false);}
function active(){return images.find(i=>i.id===activeId)||null;}
function findRoi(img,id){return img?.rois.find(r=>r.id===id)||null;}
function msg(k,vars={},warn=false){$("status").textContent=t(k,vars);$("status").classList.toggle("warn",warn);}
function clearMsg(){$("status").textContent="";$("status").classList.remove("warn");}
function num(v,dec=2){return Number.isFinite(v)?new Intl.NumberFormat(locale==="es"?"es-ES":"en-US",{maximumFractionDigits:dec,minimumFractionDigits:0}).format(v):"—";}
function pct(v){return Number.isFinite(v)?new Intl.NumberFormat(locale==="es"?"es-ES":"en-US",{minimumFractionDigits:2,maximumFractionDigits:2}).format(v*100)+" %":"—";}
function fractionLabel(role){return t(role==="stock"?"stock":role==="super"?"super":"other");}
function flagsText(flags=[]){return flags.length?flags.map(x=>t(x)).join(" · "):t("noFlags");}
function byId(res,id){return res?.spots.find(s=>s.id===id)||null;}
function uid(){return (globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2));}
function stateSnapshot(img){return JSON.parse(JSON.stringify({rois:img.rois,template:img.template,backgrounds:img.backgrounds,seq:img.seq,exposure:img.exposure,selected:img.selected}));}
function saveHistory(img,snap=stateSnapshot(img)){img.history.push(snap);if(img.history.length>40)img.history.shift();}
function restoreState(img,snap){Object.assign(img,snap);selectedId=img.selected||null;if(!img.template)mode="draw";else if(!img.rois.length)mode="place";else mode="move";}
function undo(){const img=active();if(!img||!img.history.length)return;restoreState(img,img.history.pop());msg("undoDone");refresh();}
function recalc(){results=new Map();for(const img of images){results.set(img.id,C.summarizeImage(img,settings));}}
function setMode(m){
 const img=active();if(!img)return;
 if(m==="draw"&&img.template)return;
 if(["place","batch","move"].includes(m)&&!img.template)return;
 if(m==="batch"&&!findRoi(img,selectedId))return msg("batchInvalid",{},true);
 if(m==="bg"&&settings.backgroundMode!=="manual")return;
 mode=m;preview=null;drag=null;updateControls();schedulePaint();
}
function resetModeFor(img){mode=!img||!img.template?"draw":img.rois.length?"move":"place";}
function setActive(id,select=null){
 if(active())active().selected=selectedId;
 activeId=id;const img=active();selectedId=select||img?.selected||img?.rois[0]?.id||null;
 if(!findRoi(img,selectedId))selectedId=img?.rois[0]?.id||null;
 if(img)img.selected=selectedId;
 zoom=1;preview=null;drag=null;resetModeFor(img);clearMsg();
 $("zoom").value="1";updateControls();updateCanvasSize(false);stage.scrollLeft=0;stage.scrollTop=0;refresh(false);
}
function makeThumb(source){const c=document.createElement("canvas"),k=Math.min(160/source.width,100/source.height,1);c.width=Math.max(1,Math.round(source.width*k));c.height=Math.max(1,Math.round(source.height*k));c.getContext("2d").drawImage(source,0,0,c.width,c.height);return c.toDataURL("image/png");}
async function decode(url,name,meta={}){
 const pic=new Image();pic.src=url;await pic.decode();const W=pic.naturalWidth,H=pic.naturalHeight;
 if(!W||!H||W*H>25000000||W>16384||H>16384)throw Error("imgLimit");
 const source=document.createElement("canvas");source.width=W;source.height=H;
 const g=source.getContext("2d",{willReadFrequently:true});g.fillStyle="white";g.fillRect(0,0,W,H);g.drawImage(pic,0,0);
 const data=g.getImageData(0,0,W,H).data;
 return{id:uid(),name:String(name).slice(0,250),exposure:"",width:W,height:H,source,data,thumb:makeThumb(source),rois:[],backgrounds:[],template:null,seq:0,history:[],selected:null,...meta};
}
async function addFiles(files){
 if(busy)return;busy=true;msg("loading");let first=null;
 let total=images.reduce((n,i)=>n+i.width*i.height,0),lastError=null,failedName="";
 try{
 for(const file of [...files]){
 if(images.length>=15){lastError="fileLimit";break;}
 let url=URL.createObjectURL(file);
 try{const img=await decode(url,file.name);if(total+img.width*img.height>64000000){lastError="sessionLimit";break;}total+=img.width*img.height;images.push(img);first=first||img.id;}
 catch(e){lastError=e.message==="imgLimit"?"imgLimit":"imgError";failedName=file.name;}
 finally{URL.revokeObjectURL(url);}
 }
 }finally{busy=false;$("fileInput").value="";}
 recalc();if(first)setActive(first);else refresh(false);if(lastError)msg(lastError,{name:failedName},true);else if(first)msg("ready");
}
function removeImage(id){
 const img=images.find(i=>i.id===id);if(!img)return;if(img.rois.length&&!window.confirm(t("removeConfirm")))return;
 images=images.filter(i=>i.id!==id);results.delete(id);if(lastTemplateId===id)lastTemplateId=null;
 if(activeId===id)setActive(images[0]?.id||null);else refresh(false);
}
function renderImageList(){
 const box=$("imageList");box.replaceChildren();$("imageCount").textContent=String(images.length);
 for(const img of images){const wrap=document.createElement("div");wrap.className="image-entry";const button=document.createElement("button");button.className="image-row"+(img.id===activeId?" active":"");button.title=img.name;button.setAttribute("aria-label",img.name);button.addEventListener("click",()=>setActive(img.id));const thumb=document.createElement("img");thumb.src=img.thumb;thumb.alt="";const label=document.createElement("span");label.className="image-label";label.textContent=img.name;const meta=document.createElement("small");meta.textContent=img.width+" × "+img.height+" px · "+img.rois.length+" ROI";label.append(meta);button.append(thumb,label);const rem=document.createElement("button");rem.className="remove-img";rem.textContent="×";rem.setAttribute("aria-label",(locale==="es"?"Eliminar ":"Remove ")+img.name);rem.addEventListener("click",()=>removeImage(img.id));wrap.append(button,rem);box.append(wrap);}
}
function previousTemplate(img){return images.find(q=>q.id===lastTemplateId&&q.id!==img?.id&&q.template)||[...images].reverse().find(q=>q.id!==img?.id&&q.template)||null;}
function updateControls(){
 const img=active(),r=findRoi(img,selectedId),has=!!img,templ=!!img?.template,any=!!img?.rois.length;
 $("activeImgName").textContent=img?img.name:t("noImage");$("imageInfo").textContent=img?img.width+" × "+img.height+" px":t("noImage");
 $("exposure").disabled=!has;$("exposure").value=img?.exposure??"";
 $("draw").disabled=!has||templ;$("place").disabled=!templ;$("move").disabled=!any;$("pan").disabled=!has;$("batch").disabled=!r||img.rois.length>=60;$("batchCount").disabled=!r;
 $("reuseSize").disabled=!has||any||!previousTemplate(img);$("roiWidth").disabled=!templ;$("roiHeight").disabled=!templ;$("resizeAll").disabled=!templ;
 $("roiWidth").value=img?.template?.w??"";$("roiHeight").value=img?.template?.h??"";
 $("templateBadge").textContent=templ?img.template.w+" × "+img.template.h+" px · "+(img.template.w*img.template.h)+" px²":t("noTemplate");
 $("roiCount").textContent=(img?.rois.length||0)+" ROI";$("undo").disabled=!img?.history.length;$("deleteRoi").disabled=!r;$("resetRois").disabled=!img||(!img.template&&!img.backgrounds.length);
 $("saveSession").disabled=!images.length;$("annotated").disabled=!has;
 for(const id of ["zoom","zoomIn","zoomOut","fit"])$(id).disabled=!has;
 $("empty").hidden=has;$("canvasWrap").hidden=!has;
 $("localBgFields").hidden=!["pair","local"].includes(settings.backgroundMode);$("manualBgFields").hidden=settings.backgroundMode!=="manual";
 $("drawBg").disabled=!has;$("clearBg").disabled=!img?.backgrounds.length;$("bgCount").textContent=t("bgNum",{n:img?.backgrounds.length||0});
 $("polarity").value=settings.polarity;$("channel").value=settings.channel;$("backgroundMode").value=settings.backgroundMode;$("gap").value=settings.gap;$("bgHeight").value=settings.bgHeight;
 for(const e of document.querySelectorAll("[data-mode]")){e.classList.toggle("active",e.dataset.mode===mode);e.setAttribute("aria-pressed",e.dataset.mode===mode?"true":"false");}
 $("batch").setAttribute("aria-pressed",mode==="batch"?"true":"false");$("drawBg").setAttribute("aria-pressed",mode==="bg"?"true":"false");
 stage.classList.toggle("pan-mode",mode==="pan");stage.classList.toggle("move-mode",mode==="move");
 const key=!img?"stepUpload":mode==="draw"?"stepDraw":mode==="place"?(any?"stepPlace":"stepReuse"):mode==="move"?"stepMove":mode==="pan"?"stepPan":mode==="batch"?"stepBatch":"stepBg";
 $("workflowPrompt").textContent=t(key);$("zoomLabel").textContent=Math.round(zoom*100)+"%";
}
function updateCanvasSize(preserve=true){
 const img=active();if(!img)return;
 const oldW=canvas.clientWidth,oldH=canvas.clientHeight,oldX=oldW?((stage.scrollLeft+stage.clientWidth/2)/oldW):.5,oldY=oldH?((stage.scrollTop+stage.clientHeight/2)/oldH):.5;
 if(canvas.width!==img.width||canvas.height!==img.height){canvas.width=img.width;canvas.height=img.height;}
 const fitScale=Math.min(Math.max(1,stage.clientWidth-4)/img.width,Math.max(1,stage.clientHeight-4)/img.height);
 scale=Math.max(.001,fitScale*zoom);canvas.style.width=Math.max(1,img.width*scale)+"px";canvas.style.height=Math.max(1,img.height*scale)+"px";stage.classList.toggle("zoomed",zoom>1);
 if(preserve){stage.scrollLeft=Math.max(0,oldX*canvas.clientWidth-stage.clientWidth/2);stage.scrollTop=Math.max(0,oldY*canvas.clientHeight-stage.clientHeight/2);}
 else{stage.scrollLeft=0;stage.scrollTop=0;}schedulePaint();
}
function zoomTo(z){zoom=C.clamp(z,1,8);$("zoom").value=String(zoom);$("zoomLabel").textContent=Math.round(zoom*100)+"%";updateCanvasSize(zoom!==1);}
function roiLabel(r){const mark=r.role==="stock"?"S":r.role==="super"?"SN":"·";return(r.label||"ROI").slice(0,18)+" · "+mark;}
function strokeBox(g,r,color,line,dash=[]){g.save();g.strokeStyle=color;g.lineWidth=line;g.setLineDash(dash);g.strokeRect(r.x,r.y,r.w,r.h);g.restore();}
function drawScene(g,img,drawScale=1,exporting=false){
 const sc=Math.max(.001,drawScale),lw=1.6/sc,lab=11/sc,show=$("showBg").checked;
 g.clearRect(0,0,img.width,img.height);g.drawImage(img.source,0,0);
 if(show){
 const sel=byId(results.get(img.id),img.id===activeId?selectedId:img.selected);
 if(settings.backgroundMode==="manual"){for(const b of img.backgrounds)strokeBox(g,b,colors.bg,lw,[5/sc,3/sc]);}
 else if(sel?.bgRects){for(const b of sel.bgRects)strokeBox(g,b,colors.bg,lw,[5/sc,3/sc]);}
 }
 for(const r of img.rois){
 const sel=!exporting&&r.id===selectedId, color=colors[r.role]||colors.other;
 if(sel)strokeBox(g,r,"#fff",lw*2.7);strokeBox(g,r,color,sel?lw*1.8:lw);
 g.save();g.font="600 "+lab+"px sans-serif";g.textBaseline="middle";
 const label=roiLabel(r),maxW=Math.max(10/sc,img.width-r.x-2/sc),w=Math.min(g.measureText(label).width+8/sc,maxW),h=lab+5/sc;
 let y=r.y-h-2/sc;if(y<0)y=Math.min(img.height-h,r.y+r.h+2/sc);
 g.fillStyle=color;g.fillRect(r.x,y,w,h);g.fillStyle=r.role==="stock"?"#172538":"#fff";g.save();g.beginPath();g.rect(r.x,y,w,h);g.clip();g.fillText(label,r.x+4/sc,y+h/2);g.restore();g.restore();
 }
 if(!exporting&&preview&&preview.w&&preview.h)strokeBox(g,preview,mode==="bg"?colors.bg:colors.stock,lw,[5/sc,3/sc]);
}
function paint(){paintPending=false;const img=active();if(img)drawScene(ctx,img,scale);}
function schedulePaint(){if(!paintPending){paintPending=true;requestAnimationFrame(paint);}}
function renderSelected(){
 const img=active(),r=findRoi(img,selectedId),m=byId(results.get(img?.id),selectedId);
 for(const id of ["spotLabel","pairId","role"])$(id).disabled=!r;
 $("spotLabel").value=r?.label||"";$("pairId").value=r?.pair||"";$("role").value=r?.role||"other";$("selectedId").textContent=r?.label||"—";
 $("coords").textContent=r?"x "+r.x+" · y "+r.y+" · "+r.w+" × "+r.h+" px":"—";
 $("metricArea").textContent=m?num(m.area,0):"—";$("metricNet").textContent=m?num(m.correctedSum):"—";$("metricRaw").textContent=m?num(m.rawSum):"—";$("metricBg").textContent=m?num(m.bgMedian):"—";
 $("selectedQC").textContent=m?flagsText(m.flags)+(m.bgMode?" · "+t("mode_"+m.bgMode):""):t("selectSpot");$("selectedQC").classList.toggle("warn",!!m?.flags?.length);
 const pair=r?results.get(img.id)?.pairs.find(q=>q.pair===String(r.pair||"").trim()):null;
 $("pairName").textContent=pair?.pair||"—";$("pairValue").textContent=pair?pct(pair.union):"—";$("pairBar").style.width=(Number.isFinite(pair?.union)?C.clamp(pair.union*100,0,100):0)+"%";$("pairQC").textContent=pair?flagsText(pair.flags):t("noPair");
}
function td(tr,value,cls="",title=""){const e=document.createElement("td");e.textContent=value??"";if(cls)e.className=cls;if(title)e.title=title;tr.append(e);}
function rowActivate(img,id){setActive(img,id);mode="move";updateControls();renderSelected();renderTables();schedulePaint();if(findRoi(active(),id)){const r=findRoi(active(),id);const pos=canvas.getBoundingClientRect();const box=stage.getBoundingClientRect();stage.scrollLeft+=pos.left+r.x*scale-box.left-stage.clientWidth/2;stage.scrollTop+=pos.top+r.y*scale-box.top-stage.clientHeight/2;}}
function renderTables(){
 const pbody=$("pairTable").tBodies[0],sbody=$("spotTable").tBodies[0];pbody.replaceChildren();sbody.replaceChildren();let nSpots=0,nPairs=0;
 for(const img of images){
 const result=results.get(img.id);if(!result)continue;
 for(const q of result.pairs){nPairs++;const tr=document.createElement("tr");if(img.id===activeId&&(q.stockId===selectedId||q.superId===selectedId))tr.classList.add("active");tr.addEventListener("click",()=>rowActivate(img.id,q.stockId||q.superId));td(tr,img.name,"",img.name);td(tr,q.pair);td(tr,img.exposure||"—","num");td(tr,num(q.stockSignal),"num");td(tr,num(q.superSignal),"num");td(tr,pct(q.residual),"num");td(tr,pct(q.union),"num strong");td(tr,flagsText(q.flags),q.flags.length?"warn":"ok");pbody.append(tr);}
 for(const q of result.spots){nSpots++;const tr=document.createElement("tr");if(img.id===activeId&&q.id===selectedId)tr.classList.add("active");tr.addEventListener("click",()=>rowActivate(img.id,q.id));td(tr,img.name,"",img.name);td(tr,q.label);td(tr,q.pair||"—");td(tr,fractionLabel(q.role));td(tr,num(q.area,0),"num");td(tr,num(q.rawSum),"num");td(tr,num(q.bgMedian),"num");td(tr,num(q.correctedSum),"num strong");td(tr,pct(q.clipFraction),"num");td(tr,flagsText(q.flags),q.flags.length?"warn":"ok");sbody.append(tr);}
 }
 $("noPairs").hidden=nPairs>0;$("noSpots").hidden=nSpots>0;$("totalSpots").textContent=String(nSpots);$("exportXlsx").disabled=nSpots===0;$("exportSpots").disabled=nSpots===0;$("exportPairs").disabled=nPairs===0;
}
function refresh(doAnalyze=true){if(doAnalyze)recalc();renderImageList();updateControls();renderSelected();renderTables();schedulePaint();}
function selectRoi(img,r){selectedId=r?.id||null;img.selected=selectedId;updateControls();renderSelected();renderTables();schedulePaint();}
function createRoi(img,rect){
 const assigned=C.nextPair(img.rois),id=uid();img.seq++;const roi={id,label:"R"+img.seq,...assigned,...rect};img.rois.push(roi);img.selected=id;selectedId=id;return roi;
}
function pointer(e){
 const img=active(),b=canvas.getBoundingClientRect();return{x:C.clamp((e.clientX-b.left)*img.width/b.width,0,img.width),y:C.clamp((e.clientY-b.top)*img.height/b.height,0,img.height)};
}
function capture(e){try{canvas.setPointerCapture(e.pointerId);}catch(_){}}
canvas.addEventListener("pointerdown",e=>{
 const img=active();if(!img||e.button!==0&&e.pointerType==="mouse")return;e.preventDefault();canvas.focus({preventScroll:true});const p=pointer(e);
 if(mode==="pan"){drag={kind:"pan",sx:e.clientX,sy:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};capture(e);return;}
 if(mode==="draw"||mode==="bg"){drag={kind:mode,start:p};preview=null;capture(e);return;}
 if(mode==="place"){
 if(!img.template)return;if(img.rois.length>=60)return msg("limit",{},true);
 const rect=C.centeredRect(p.x,p.y,img.template.w,img.template.h,img.width,img.height);
 if(!rect)return;if(img.rois.some(q=>C.overlapping(q,rect)))return msg("overlapPlace",{},true);
 saveHistory(img);createRoi(img,rect);lastTemplateId=img.id;msg("placed",{n:img.rois.length});refresh();return;
 }
 if(mode==="batch"){
 const first=findRoi(img,selectedId),n=Number($("batchCount").value);
 if(!first||!Number.isInteger(n)||n<2||n>60)return msg("batchInvalid",{},true);
 if(img.rois.length+n-1>60)return msg("limit",{},true);
 const a=C.batchRects(first,p,n,img.width,img.height,img.rois.filter(r=>r.id!==first.id));
 if(!a.ok)return msg(a.reason==="bounds"?"batchBounds":a.reason==="overlap"?"batchOverlap":"batchInvalid",{},true);
 saveHistory(img);for(const q of a.rects)createRoi(img,q);lastTemplateId=img.id;mode="move";msg("batchCreated",{n:a.rects.length});refresh();return;
 }
 if(mode==="move"){
 const hit=[...img.rois].reverse().find(r=>C.contains(r,p.x,p.y));if(!hit){selectRoi(img,null);return;}
 selectRoi(img,hit);drag={kind:"move",id:hit.id,start:p,original:{x:hit.x,y:hit.y,w:hit.w,h:hit.h},before:stateSnapshot(img)};capture(e);
 }
});
canvas.addEventListener("pointermove",e=>{
 const img=active();if(!img||!drag)return;e.preventDefault();
 if(drag.kind==="pan"){stage.scrollLeft=drag.left-(e.clientX-drag.sx);stage.scrollTop=drag.top-(e.clientY-drag.sy);return;}
 const p=pointer(e);
 if(drag.kind==="draw"||drag.kind==="bg"){preview=C.drawRect(drag.start,p,img.width,img.height);schedulePaint();}
 if(drag.kind==="move"){const r=findRoi(img,drag.id),q=C.fitRect(drag.original.x+p.x-drag.start.x,drag.original.y+p.y-drag.start.y,drag.original.w,drag.original.h,img.width,img.height);if(r&&q)Object.assign(r,q);schedulePaint();}
});
canvas.addEventListener("pointerup",e=>{
 const img=active(),d=drag;if(!img||!d)return;e.preventDefault();drag=null;
 if(d.kind==="pan")return;
 if(d.kind==="move"){
 const r=findRoi(img,d.id);if(r&&(r.x!==d.original.x||r.y!==d.original.y)){saveHistory(img,d.before);msg("moved");refresh();}else schedulePaint();return;
 }
 const rect=C.drawRect(d.start,pointer(e),img.width,img.height);preview=null;
 if(rect.w<2||rect.h<2){msg("tooSmall",{},true);schedulePaint();return;}
 if(d.kind==="bg"){if(img.backgrounds.length>=60){msg("limit",{},true);schedulePaint();return;}if(img.rois.some(q=>C.overlapping(q,rect))){msg("bgOverlap",{},true);schedulePaint();return;}saveHistory(img);img.backgrounds.push(rect);mode=img.rois.length?"move":img.template?"place":"draw";msg("bgAdded");refresh();return;}
 if(d.kind==="draw"&&!img.template){saveHistory(img);img.template={w:rect.w,h:rect.h};createRoi(img,rect);lastTemplateId=img.id;mode="place";msg("refCreated",{w:rect.w,h:rect.h});refresh();}
});
canvas.addEventListener("pointercancel",()=>{const img=active();if(drag?.kind==="move"&&img){const r=findRoi(img,drag.id);if(r)Object.assign(r,drag.original);}drag=null;preview=null;schedulePaint();});
canvas.addEventListener("keydown",e=>{
 const img=active(),r=findRoi(img,selectedId);if(!r||!img)return;
 const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!v)return;e.preventDefault();const step=e.shiftKey?5:1,q=C.fitRect(r.x+v[0]*step,r.y+v[1]*step,r.w,r.h,img.width,img.height);
 if(q&&(q.x!==r.x||q.y!==r.y)){saveHistory(img);Object.assign(r,q);msg("moved");refresh();}
});
function deleteSelected(){const img=active(),r=findRoi(img,selectedId);if(!r)return;saveHistory(img);img.rois=img.rois.filter(q=>q.id!==r.id);selectedId=img.rois[0]?.id||null;img.selected=selectedId;mode=img.rois.length?"move":"place";msg("deleted");refresh();}
function resetRois(){const img=active();if(!img||!confirm(t("resetConfirm")))return;saveHistory(img);img.rois=[];img.backgrounds=[];img.template=null;img.seq=0;img.selected=null;selectedId=null;mode="draw";clearMsg();refresh();}
function resize(){const img=active();if(!img?.template)return;const w=Number($("roiWidth").value),h=Number($("roiHeight").value);
 const rois=C.resizeAll(img.rois,w,h,img.width,img.height);if(!rois)return msg("sizeInvalid",{},true);if(w===img.template.w&&h===img.template.h)return;
 if(img.rois.length&&!confirm(t("resizeConfirm"))){updateControls();return;}saveHistory(img);img.template={w,h};img.rois=rois;lastTemplateId=img.id;msg("resized",{w,h});refresh();
}
function reuseSize(){const img=active(),source=previousTemplate(img);if(!img||img.rois.length||!source)return;const {w,h}=source.template;if(w>img.width||h>img.height)return msg("reuseInvalid",{},true);saveHistory(img);img.template={w,h};mode="place";msg("reused",{w,h,name:source.name});refresh();}
function changeMetadata(key,value){
 const img=active(),r=findRoi(img,selectedId);if(!r)return;const v=key==="role"?value:String(value).trim();if(r[key]===v)return;saveHistory(img);r[key]=key==="label"?(v||r.label):v;refresh();
}
function settingChange(){const oldMode=settings.backgroundMode;Object.assign(settings,C.normalizedSettings({channel:$("channel").value,polarity:$("polarity").value,backgroundMode:$("backgroundMode").value,gap:+$("gap").value,bgHeight:+$("bgHeight").value,weakMean:settings.weakMean}));if(oldMode==="manual"&&settings.backgroundMode!=="manual"&&mode==="bg")resetModeFor(active());refresh();}
function download(data,name,type){const blob=data instanceof Blob?data:new Blob([data],{type});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function numExp(s){return String(s??"").trim()!==""&&Number.isFinite(+s)?+s:null;}
const percent=v=>Number.isFinite(v)?v*100:null;
function exportsData(){
 const sh=["hdrImage","hdrExposure","hdrImageWidth","hdrImageHeight","hdrId","hdrLabel","hdrPair","hdrRole","hdrX","hdrY","hdrW","hdrH","hdrArea","hdrRaw","hdrRawMean","hdrBg","hdrBgCount","hdrBgMode","hdrNet","hdrNetMean","hdrClip","hdrFlags","hdrBgRects"].map(k=>t(k));
 const ph=["hdrImage","hdrExposure","hdrPair","hdrStock","hdrSuper","hdrStockArea","hdrSuperArea","hdrStockNet","hdrSuperNet","hdrResidual","hdrUnion","hdrFlags"].map(k=>t(k));
 const sr=[sh],pr=[ph];
 for(const img of images){const r=results.get(img.id);if(!r)continue;for(const m of r.spots)sr.push([img.name,numExp(img.exposure),img.width,img.height,m.id,m.label,m.pair,fractionLabel(m.role),m.x,m.y,m.w,m.h,m.area,m.rawSum,m.rawMean,m.bgMedian,m.bgCount,t("mode_"+m.bgMode),m.correctedSum,m.correctedMean,percent(m.clipFraction),flagsText(m.flags),JSON.stringify(m.bgRects||[])]);
 for(const q of r.pairs)pr.push([img.name,numExp(img.exposure),q.pair,q.stockLabel,q.superLabel,q.stockArea,q.superArea,q.stockSignal,q.superSignal,percent(q.residual),percent(q.union),flagsText(q.flags)]);}
 const method=[[t("hdrSetting"),t("hdrValue")],[t("hdrVersion"),C.VERSION],[t("channel"),t(settings.channel==="gray"?"gray":settings.channel==="r"?"red":settings.channel==="g"?"green":"blue")],[t("polarity"),t(settings.polarity)],[t("background"),t("mode_"+settings.backgroundMode)],[t("gap"),settings.gap],[t("height"),settings.bgHeight],["Weak signal threshold (a.u.)",settings.weakMean],[t("hdrFormula"),"S = sum(I) - N × median(I_bg); residual = 100 × S_super / S_stock; apparent binding = 100 - residual"],[t("hdrLimit"),t("limitExport")]];
 for(const img of images)method.push([img.name,img.template?img.template.w+" × "+img.template.h+" px; "+img.width+" × "+img.height+" px":t("noTemplate")]);
 return{sr,pr,method};
}
function exportXlsx(){const rows=exportsData();if(rows.sr.length<=1)return msg("noData",{},true);download(C.xlsx([{name:t("pairsSheet"),rows:rows.pr},{name:t("spotsSheet"),rows:rows.sr},{name:t("settingsSheet"),rows:rows.method}]),"GelQuant_results.xlsx");msg("exportDone");}
function exportCSV(kind){const {sr,pr}=exportsData(),rows=kind==="spots"?sr:pr;if(rows.length<=1)return msg("noData",{},true);download(C.csv(rows,locale),"GelQuant_"+kind+".csv","text/csv;charset=utf-8");msg("exportDone");}
function annotated(){const img=active();if(!img)return;try{const c=document.createElement("canvas");c.width=img.width;c.height=img.height;drawScene(c.getContext("2d"),img,Math.min(1,720/img.width),true);c.toBlob(blob=>{if(blob){download(blob,img.name.replace(/\.[^.]+$/,"")+"-GelQuant.png");msg("exportDone");}else msg("imageExportError",{},true);},"image/png");}catch(_){msg("imageExportError",{},true);}}
function saveSession(){if(!images.length)return msg("sessionNone",{},true);try{const payload={schema:"gelquant-session",version:C.VERSION,locale,settings:{...settings},activeId,images:images.map(i=>({id:i.id,name:i.name,exposure:i.exposure,width:i.width,height:i.height,source:i.source.toDataURL("image/png"),rois:i.rois,backgrounds:i.backgrounds,template:i.template,seq:i.seq,selected:i.selected}))};download(JSON.stringify(payload),"GelQuant_session.json","application/json");msg("sessionSaved");}catch(_){msg("sessionError",{},true);}}
async function loadSession(file){
 if(!file||busy)return;if(images.length&&!confirm(t("replaceConfirm")))return;busy=true;
 try{
 if(file.size>300000000)throw Error("size");
 const obj=JSON.parse(await file.text());if(obj.schema!=="gelquant-session"||!Array.isArray(obj.images)||obj.images.length>15||obj.images.length<1)throw Error("schema");
 const next=[],ids=new Set();let total=0;
 for(const d of obj.images){if(!d||typeof d.id!=="string"||ids.has(d.id)||typeof d.source!=="string"||!d.source.startsWith("data:image/png;base64,")||!Array.isArray(d.rois)||d.rois.length>60||!Array.isArray(d.backgrounds)||d.backgrounds.length>60)throw Error("data");ids.add(d.id);
 const img=await decode(d.source,d.name);total+=img.width*img.height;if(total>64000000||img.width!==d.width||img.height!==d.height)throw Error("size");
 let template=null;if(d.template){if(!Number.isInteger(d.template.w)||!Number.isInteger(d.template.h)||d.template.w<2||d.template.h<2||d.template.w>img.width||d.template.h>img.height)throw Error("template");template={w:d.template.w,h:d.template.h};}
 const found=new Set();
 const rois=d.rois.map(r=>{if(!template||!C.validRect(r,img.width,img.height)||r.w!==template.w||r.h!==template.h||typeof r.id!=="string"||found.has(r.id)||!["stock","super","other"].includes(r.role))throw Error("roi");found.add(r.id);return{id:r.id,label:String(r.label||"ROI").slice(0,80),pair:String(r.pair||"").slice(0,80),role:r.role,x:r.x,y:r.y,w:r.w,h:r.h};});
 const bg=d.backgrounds.map(r=>{if(!C.validRect(r,img.width,img.height))throw Error("bg");return{x:r.x,y:r.y,w:r.w,h:r.h};});
 Object.assign(img,{id:d.id,name:String(d.name||"Gel").slice(0,250),exposure:numExp(d.exposure)!==null?String(d.exposure):"",template,rois,backgrounds:bg,seq:Math.max(rois.length,Number.isInteger(d.seq)?d.seq:0),selected:found.has(d.selected)?d.selected:null});next.push(img);
 }
 images=next;Object.assign(settings,C.normalizedSettings({...C.DEFAULTS,...obj.settings}));lastTemplateId=[...images].reverse().find(x=>x.template)?.id||null;recalc();setActive(images.find(x=>x.id===obj.activeId)?.id||images[0].id);msg("sessionLoaded");
 }catch(_){msg("sessionError",{},true);}finally{busy=false;$("sessionInput").value="";}
}
// Illustrations: deterministic diagrams, never displayed as experimental measurements.
function drawGuide(){
 const points=[{x:50,y:76,r:16},{x:105,y:76,r:9},{x:160,y:76,r:14},{x:215,y:76,r:6},{x:270,y:76,r:12},{x:325,y:76,r:5}];
 for(let k=1;k<=5;k++){const can=$("guide"+k),g=can.getContext("2d");g.fillStyle="#f1f5fb";g.fillRect(0,0,360,160);
 if(k===5){g.fillStyle="#172538";g.fillRect(15,15,330,24);g.font="bold 12px sans-serif";g.fillStyle="#fff";g.fillText(t("guideResult"),24,31);g.fillStyle="#e1eaf7";g.fillRect(15,40,330,20);g.fillStyle="#35537c";g.font="11px sans-serif";[t("pair"),t("stock"),t("super"),"U %"].forEach((a,i)=>g.fillText(a,22+i*83,54));for(let j=0;j<3;j++){g.fillStyle=j%2?"#f5f8fc":"#fff";g.fillRect(15,61+j*24,330,23);g.fillStyle="#172538";[""+(j+1),[1200,1100,900][j],[300,500,270][j],[75,54.55,70][j]+"%"].forEach((a,i)=>g.fillText(a,22+i*83,76+j*24));}continue;}
 const gel=g.createLinearGradient(0,15,0,124);gel.addColorStop(0,"#d4d8df");gel.addColorStop(.5,"#f4f4f4");gel.addColorStop(1,"#d8dce2");g.fillStyle=gel;g.fillRect(12,21,336,101);
 for(const p of points){const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r+6);gr.addColorStop(0,"rgba(20,23,27,.93)");gr.addColorStop(.4,"rgba(42,45,48,.75)");gr.addColorStop(1,"rgba(70,74,78,0)");g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y,p.r+6,(p.r+6)*.74,0,0,Math.PI*2);g.fill();}
 if(k>=2){
 for(let i=0;i<(k===2?1:points.length);i++){const p=points[i],color=i%2?colors.super:colors.stock;g.strokeStyle=color;g.lineWidth=2;g.strokeRect(p.x-25,p.y-22,50,44);if(k===4){g.fillStyle="#172538";g.font="bold 10px sans-serif";g.fillText((i%2?"SN":"S")+(Math.floor(i/2)+1),p.x-20,p.y-27);}}
 }
 g.fillStyle="#35537c";g.font="12px sans-serif";g.fillText(t(k===1?"guideExample":k===2?"guideLargest":k===3?"guideCopies":"guidePair1"),15,145);
 if(k===4){g.fillText(t("guidePair2"),132,145);g.fillText(t("guidePair3"),245,145);}
 }
}
$("lang").addEventListener("change",()=>{locale=$("lang").value;applyLocale();});
const dialog=$("guide");$("guideBtn").addEventListener("click",()=>{drawGuide();dialog.showModal();});$("closeGuide").addEventListener("click",()=>dialog.close());$("guideDone").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
$("fileInput").addEventListener("change",e=>addFiles(e.target.files));$("dropZone").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("fileInput").click();}});
const drops=[$("dropZone"),stage];for(const d of drops){d.addEventListener("dragover",e=>{e.preventDefault();d.classList.add("drag");});d.addEventListener("dragleave",()=>d.classList.remove("drag"));d.addEventListener("drop",e=>{e.preventDefault();d.classList.remove("drag");addFiles(e.dataTransfer.files);});}
for(const button of document.querySelectorAll("[data-mode]"))button.addEventListener("click",()=>setMode(button.dataset.mode));
$("batch").addEventListener("click",()=>setMode("batch"));$("drawBg").addEventListener("click",()=>setMode("bg"));$("clearBg").addEventListener("click",()=>{const img=active();if(!img||!img.backgrounds.length)return;saveHistory(img);img.backgrounds=[];msg("bgCleared");refresh();});
$("resizeAll").addEventListener("click",resize);$("reuseSize").addEventListener("click",reuseSize);$("undo").addEventListener("click",undo);$("deleteRoi").addEventListener("click",deleteSelected);$("resetRois").addEventListener("click",resetRois);
$("zoomOut").addEventListener("click",()=>zoomTo(zoom/1.3));$("zoomIn").addEventListener("click",()=>zoomTo(zoom*1.3));$("fit").addEventListener("click",()=>zoomTo(1));$("zoom").addEventListener("input",()=>zoomTo(+$("zoom").value));stage.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoomTo(zoom*(e.deltaY<0?1.12:1/1.12));}},{passive:false});
$("spotLabel").addEventListener("change",()=>changeMetadata("label",$("spotLabel").value));$("pairId").addEventListener("change",()=>changeMetadata("pair",$("pairId").value));$("role").addEventListener("change",()=>changeMetadata("role",$("role").value));$("exposure").addEventListener("change",()=>{const img=active();if(!img)return;const v=$("exposure").value;if(v!==img.exposure){saveHistory(img);img.exposure=v;refresh();}});
for(const id of ["polarity","channel","backgroundMode","gap","bgHeight"])$(id).addEventListener("change",settingChange);$("showBg").addEventListener("change",schedulePaint);
$("exportXlsx").addEventListener("click",exportXlsx);$("exportSpots").addEventListener("click",()=>exportCSV("spots"));$("exportPairs").addEventListener("click",()=>exportCSV("pairs"));$("annotated").addEventListener("click",annotated);$("saveSession").addEventListener("click",saveSession);$("loadSession").addEventListener("click",()=>$("sessionInput").click());$("sessionInput").addEventListener("change",e=>loadSession(e.target.files[0]));
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)){e.preventDefault();undo();}});
let resizeTimer;window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>updateCanvasSize(),50);});
applyLocale();
})();
