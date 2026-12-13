import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { slides, sources, concepts, paperResults } from './sadrzaj.mjs';

process.on('uncaughtException', error => {
 console.error(error.message);
 process.exitCode=1;
});

// Izvorni kod pravi slajdove i beleške. Ne izvršava napad na žig.
const here=path.dirname(fileURLToPath(import.meta.url));
const modules=process.env.CODEX_NODE_MODULES;
const skill=process.env.CODEX_PRESENTATIONS_SKILL_DIR;
const python=process.env.CODEX_RUNTIME_PYTHON;
if (!modules || !skill || !python) throw new Error('Podesiti putanje Codex runtime-a prema README u folderu prezentacije.');
process.env.RUNTIME_NODE_MODULES=modules;
const require=createRequire(import.meta.url);
const artifactEntry=require.resolve('@oai/artifact-tool',{paths:[path.dirname(modules)]});
const { Presentation, PresentationFile, FileBlob, registerPdfFontFace }=await import(pathToFileURL(artifactEntry).href);
const fontDir=process.env.CODEX_PDF_FONT_DIR || path.join(process.env.WINDIR || 'C:/Windows','Fonts');
for(const [file,weight,style] of [['arial.ttf',400,'normal'],['arialbd.ttf',700,'normal'],['ariali.ttf',400,'italic'],['arialbi.ttf',700,'italic']]) {
 registerPdfFontFace({family:'Arial',weight,style,source:new Uint8Array(await fs.readFile(path.join(fontDir,file)))});
}
const { defineLayoutSlot,fillLayoutSlot,addSlideNumber }=await import(pathToFileURL(path.join(skill,'container_tools/native_layout_slots.mjs')).href);
const { makeSpeakerNotesParagraphs,finalizePresentation }=await import(pathToFileURL(path.join(skill,'container_tools/artifact_tool_utils.mjs')).href);
const workspace=path.resolve(process.env.CODEX_SLIDE_BUILD_DIR || path.join(here,'.build'));
const version=process.env.CODEX_SLIDE_BUILD_VERSION || 'v1';
const staging=path.join(workspace,version);
const finalDir=path.join(staging,'final');
const previews=path.join(staging,'previews');
await fs.mkdir(finalDir,{recursive:true});await fs.mkdir(previews,{recursive:true});
const W=1280,H=720,FONT='Arial';
const C={ink:'#202B3B',blue:'#3D52DD',navy:'#1C2D50',muted:'#687386',pale:'#F5F7FF',line:'#C4CEFF',gray:'#F2F4F7',white:'#FFFFFF',orange:'#A94B20',teal:'#14756D'};
const p=Presentation.create({slideSize:{width:W,height:H}});
p.theme.defaultFont=FONT;
function text(s,name,value,x,y,w,h,size=17,color=C.ink,bold=false,align='left') {
 const sh=s.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
 sh.text=value;sh.text.style={typeface:FONT,fontSize:`${size}pt`,color,bold,alignment:align,verticalAlignment:'top',insets:0,autoFit:'none'};return sh;
}
function rect(s,name,x,y,w,h,fill=C.pale,stroke=C.line) {
 return s.shapes.add({geometry:'roundRect',name,position:{left:x,top:y,width:w,height:h},fill,line:{fill:stroke,width:1.2},borderRadius:8});
}
function node(s,label,x,y,w,h,fill=C.white,stroke=C.line,color=C.ink,size=16) {
 const sh=rect(s,label,x,y,w,h,fill,stroke);sh.text=label;
 sh.text.style={typeface:FONT,fontSize:`${size}pt`,color,alignment:'center',verticalAlignment:'middle',insets:9,autoFit:'none'};return sh;
}
function arrow(s,a,b,fromSide='right',toSide='left',dashed=false) {
 const connector=s.shapes.connect(a,b,{kind:'elbow',fromSide,toSide,line:{fill:C.muted,width:2,style:dashed?'dashed':'solid'},tail:{type:'triangle',width:'sm',length:'sm'}});
 connector.bringToFront();return connector;
}
function rule(s,x,y,w,color=C.line,width=1.3) {return s.shapes.add({geometry:'line',position:{left:x,top:y,width:w,height:0},fill:'none',line:{fill:color,width}});}
function panelHeading(s,value,x,y,w,size=15) {return text(s,'Panel heading',value,x,y,w,32,size,C.blue,true);}
function wave(s,x,y,w,h,cycles,amp,color=C.blue) {
 const pts=Array.from({length:97},(_,i)=>({x:i*w/96,y:h/2-amp*Math.sin(i*2*Math.PI*cycles/96)}));
 return s.shapes.add({geometry:'custom',name:'Ilustrativna prostorna promena',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:color,width:3},customPaths:[{width:w,height:h,commands:[{moveTo:pts[0]},...pts.slice(1).map(q=>({lineTo:q}))]}]});
}
function grid(s,x,y,values,n=4,sz=32,delta=false) {
 values.forEach((v,i)=>{
  const shade=Math.max(0,Math.min(255,Math.round(v)));
  const fill=delta?(v<0?'#CBD4FF':'#EEF1FF'):`#${shade.toString(16).padStart(2,'0').repeat(3)}`;
  const cell=s.shapes.add({geometry:'rect',name:'Vrednost piksela',position:{left:x+i%n*sz,top:y+Math.floor(i/n)*sz,width:sz-1,height:sz-1},fill,line:{fill:C.white,width:.5}});
  cell.text=delta?(v>0?`+${v}`:String(v)):String(v);
  cell.text.style={typeface:FONT,fontSize:'11.5pt',color:delta?C.blue:(shade<140?C.white:C.ink),alignment:'center',verticalAlignment:'middle',insets:0};
 });
}
function footerFor(d) {
 if(d.visual==='synthid')return 'Izvori: autorski README UnMarker, Google SynthID; IEEE Spectrum, dopuna 15.08.2025';
 if(d.visual==='results')return 'Izvor: Kassis i Hengartner, UnMarker, tabela 2, red CHL. Po 100 slika za svaku šemu, pragovi prema radu';
 if(d.visual==='perceptual')return 'Izvori: Zhang i dr., CVPR 2018; Kassis i Hengartner, UnMarker, odeljci 5.1 i 6.1';
 if(d.visual==='edges')return 'Izvori: Tomasi i Manduchi, ICCV 1998; Kassis i Hengartner, UnMarker, odeljak 5.2';
 if(d.visual==='pool')return 'Izvori: Goodfellow i dr., Deep Learning, 9.3; Kassis i Hengartner, UnMarker, 5.2.4. Prikaz 2×2 je ilustracija';
 if(d.visual==='handoff')return 'Osnova: Danilo Drobnjak, runda 4, prezentacija 2; Gowal i dr., SynthID-Image, odeljak 6';
 if(d.visual==='perturbation')return 'Izvori: NIST AI 100-2e2025, odeljak 2.2; Kassis i Hengartner, UnMarker, odeljak 5';
 if(d.visual==='vidik')return 'Izvori: kontekst Novinska agencija Vidik; Gowal i dr., SynthID-Image, odeljci 6 i 7';
 return 'Izvor: A. Kassis i U. Hengartner, UnMarker: A Universal Attack on Defensive Image Watermarking, IEEE S&P 2025';
}
const master=p.masters.add('Bela osnova, plavi akcenti');master.background.fill=C.white;
addSlideNumber(master,{position:{left:1213,top:680,width:31,height:20},style:{typeface:FONT,fontSize:'10.5pt',color:C.muted,alignment:'right',insets:0}});
const layout=p.layouts.add('Naslov i izvor');layout.setParentLayoutId(master.id);
const kickerSlot=defineLayoutSlot(layout,{name:'Section kicker',type:'body',index:0,position:{left:64,top:36,width:1152,height:25},style:{typeface:FONT,fontSize:'11pt',bold:true,color:C.blue,insets:0}});
const titleSlot=defineLayoutSlot(layout,{name:'Title',type:'title',index:1,position:{left:64,top:85,width:1152,height:65},style:{typeface:FONT,fontSize:'32pt',bold:true,color:C.ink,insets:0}});
const sourceSlot=defineLayoutSlot(layout,{name:'Source note',type:'body',index:2,position:{left:64,top:675,width:1125,height:30},style:{typeface:FONT,fontSize:'8.5pt',color:C.muted,insets:0}});

function base(d) {
 const s=p.slides.add({layoutId:layout.id});s.background.fill=C.white;
 fillLayoutSlot(s,kickerSlot,d.concept===undefined?d.kicker:`POJAM ${d.concept+1} / 10`);
 fillLayoutSlot(s,titleSlot,d.title);fillLayoutSlot(s,sourceSlot,footerFor(d));
 if(d.body){
  text(s,'Definicija',d.body,64,184,525,177,17.5);
  panelHeading(s,'PRIMER',64,383,525,12);
  text(s,'Primer iz agencije Vidik',d.example,64,415,525,139,17);
  rect(s,'Okvir dijagrama',640,184,576,370);
 }
 if(d.takeaway){
  rect(s,'Napomena',64,590,1152,64,C.gray,C.gray);
  text(s,'Napomena za razumevanje',d.takeaway,78,605,1124,42,14.5);
 }
 return s;
}

for (const d of slides) {
 let s;
 if(d.visual==='cover'){
  s=p.slides.add();s.background.fill=C.navy;
  text(s,'Section kicker','BAZA ZNANJA, DETEKCIJA AI-GENERISANOG SADRŽAJA',86,145,1100,35,12,C.line,true);
  text(s,'Title','Kako je napadnut\nSynthID',86,218,1100,184,44,C.white,true);
  text(s,'Subtitle',d.subtitle,86,435,1070,90,21,C.white);
  text(s,'Autor','Stefan Oluic',86,602,1080,30,16,C.white);
  text(s,'Kurs','Zaštita i oporavak softverskih sistema, runda 4, prezentacija 3',86,642,1110,28,12,C.line);
 } else s=base(d);
 switch(d.visual){
 case 'handoff': {
  const a=node(s,'Fotografija sa\npotvrđenim žigom',663,265,155,108);
  const b=node(s,'Ciljana obrada\nradne kopije',858,265,155,108,C.blue,C.blue,C.white);
  const c=node(s,'Ponovna\nprovera',1053,265,141,108);
  arrow(s,a,b);arrow(s,b,c);text(s,'Objašnjenje dijagrama','Ista prepoznatljiva scena, moguć drugačiji nalaz žiga',672,433,510,66,17,C.muted);break;
 }
 case 'map': {
  const groups=[['PRETNJA',['1  Univerzalni napad na žig','2  Napad bez upita']],['SIGNAL I PROMENA',['3  Semantički žig','4  Adverzarijalna perturbacija']],['CILJEVI OPTIMIZACIJE',['5  Perceptivno rastojanje','6  Spektralni gubitak']],['OBRADA SLIKE',['7  Optimizabilni filter','8  Očuvanje ivica','9  Usrednjavanje po blokovima']]];
  const boxes=[];
  groups.forEach(([h,items],i)=>{
   const x=64+i*295;boxes.push(rect(s,h,x,202,265,270));panelHeading(s,h,x+16,222,233,12);
   items.forEach((v,j)=>text(s,'Novi pojam',v,x+16,278+j*65,233,60,16));
  });for(let i=0;i<3;i++)arrow(s,boxes[i],boxes[i+1]);
  const out=node(s,'10  Stopa uspeha napada',445,535,390,65,C.blue,C.blue,C.white,18);arrow(s,boxes[2],out,'bottom','top');
  text(s,'Predznanje','Predznanje: vodeni žig, frekvencijski domen, naučeni žig, detektor i prag odluke',64,625,1152,32,14,C.muted);break;
 }
 case 'universal': {
  const inputs=[0,1,2].map(i=>node(s,`Slika sa\nžigom ${i+1}`,665,215+i*100,135,70));
  const mid=node(s,'Isti postupak\nUnMarker',850,305,170,90,C.blue,C.blue,C.white);
  const out=node(s,'Obrađene\nkopije',1070,305,125,90);
  inputs.forEach(a=>arrow(s,a,mid));arrow(s,mid,out);text(s,'Razgraničenje','Izmene se traže za svaku sliku posebno',670,505,510,35,15,C.muted);break;
 }
 case 'query': {
  const a=node(s,'Početna\nslika',661,241,138,78);const b=node(s,'Lokalna\noptimizacija',844,241,160,78,C.blue,C.blue,C.white);const c=node(s,'Konačni\nkandidat',1049,241,143,78);
  arrow(s,a,b);arrow(s,b,c);
  const detector=node(s,'Ciljni detektor',981,425,210,70,C.white,C.blue,C.blue);arrow(s,c,detector,'bottom','top',true);
  text(s,'Faza evaluacije','Tek posle završetka\nmerimo uspeh',663,419,270,79,17,C.muted);
  text(s,'Ograničenje pristupa','Bez povratne informacije detektora tokom pretrage',661,348,530,56,15,C.orange);break;
 }
 case 'semantic': {
  panelHeading(s,'SITNI DETALJI',664,208,510,13);wave(s,668,248,500,66,10,20);rule(s,668,281,500,C.line,.8);
  panelHeading(s,'SPORIJE PROMENE STRUKTURE',664,352,510,13);wave(s,668,398,500,72,2,28);
  text(s,'Opseg ilustracije','Ilustracija podele iz rada. Nije prikaz tajnog SynthID signala.',664,495,520,45,14,C.muted);break;
 }
 case 'perturbation': {
  const values=Array.from({length:16},(_,i)=>i%4<2?65+i*2:190-i);
  const delta=values.map((_,i)=>i%3-1);
  grid(s,658,273,values,4,32);grid(s,859,273,delta,4,32,true);grid(s,1060,273,values.map((v,i)=>v+delta[i]),4,32);
  text(s,'Početni uzorak','Početna',658,220,128,40,18,C.blue,true,'center');text(s,'Promena uzorka','Promena',859,220,128,40,18,C.blue,true,'center');text(s,'Konačni uzorak','Rezultat',1060,220,128,40,18,C.blue,true,'center');
  text(s,'Operacija','+',804,312,45,50,28,C.muted);text(s,'Operacija','=',1004,312,45,50,28,C.muted);
  text(s,'Ilustracija piksela','Ilustrativni brojevi piksela. Cilj promene određuje napad.',664,463,520,63,16,C.muted);break;
 }
 case 'perceptual': {
  const a=node(s,'Obeležja\npočetne slike f(x)',673,228,220,90);const b=node(s,'Obeležja\nkandidata f(y)',957,228,220,90);
  const c=node(s,'Perceptivno rastojanje\nd(x, y)',788,372,290,95,C.blue,C.blue,C.white,18);arrow(s,a,c,'bottom','top');arrow(s,b,c,'bottom','top');
  text(s,'Ograničenje sličnosti','d(x, y) ≤ τ',794,488,270,42,22,C.blue,true,'center');break;
 }
 case 'spectral': {
  panelHeading(s,'POČETNI I IZMENJENI PRIKAZ',665,207,525,12);
  wave(s,668,247,500,65,7,27,C.muted);wave(s,668,328,500,65,7,17,C.blue);
  text(s,'Cilj spektralne promene','Povećaj odstupanje prikaza',665,425,530,40,20,C.blue,true);
  text(s,'Ograničenje promene','Uz ograničenu razliku izgleda',665,477,530,40,18,C.muted);break;
 }
 case 'filter': {
  const vals=['50','60','200'],weights=['0,6','0,3','0,1'];
  panelHeading(s,'PIKSELI SUSEDSTVA',665,204,530,12);
  vals.forEach((v,i)=>node(s,v,674+i*175,246,145,65,C.white,C.line,C.ink,25));
  panelHeading(s,'ILUSTRATIVNE TEŽINE',665,337,530,12);
  weights.forEach((v,i)=>node(s,v,674+i*175,376,145,58,C.pale,C.line,C.blue,21));
  text(s,'Ponderisani zbir','50 × 0,6 + 60 × 0,3 + 200 × 0,1 = 68',665,482,531,42,17,C.ink,true);break;
 }
 case 'edges': {
  panelHeading(s,'TAMNA POVRŠINA I SVETLA OKOLINA',665,205,535,12);
  [50,52,200].forEach((v,i)=>{
   const sh=s.shapes.add({geometry:'rect',name:'Susedni piksel',position:{left:675+i*168,top:251,width:156,height:90},fill:`#${v.toString(16).padStart(2,'0').repeat(3)}`,line:{fill:C.line,width:1}});sh.text=String(v);sh.text.style={typeface:FONT,fontSize:'24pt',color:v<128?C.white:C.ink,alignment:'center',verticalAlignment:'middle',insets:0};
  });
  panelHeading(s,'OBIČAN PROSEK',665,382,248,12);panelHeading(s,'MALI UTICAJ SVETLOG SUSEDA',950,382,248,10.5);
  text(s,'Rezultat','100,7',686,426,200,65,31,C.muted,true,'center');text(s,'Rezultat','58,5',974,426,200,65,31,C.blue,true,'center');
  text(s,'Težine iz ilustracije','Desno: težine 0,45, 0,50 i 0,05',665,510,530,29,13,C.muted);break;
 }
 case 'pool': {
  grid(s,672,221,[40,44,48,52],2,57);grid(s,672,401,[44,48,52,56],2,57);
  const a=node(s,'Prosek 46',837,235,153,72);const b=node(s,'Prosek 50',837,415,153,72,C.white,C.blue,C.blue);
  text(s,'Srednja vrednost','(40 + 44 + 48 + 52) / 4',665,346,358,28,13,C.muted);
  text(s,'Razlika proseka','Razlika\n4',1040,301,135,112,26,C.blue,true,'center');
  arrow(s,a,b,'bottom','top');text(s,'Veličina prozora','Prikaz 2×2 radi čitljivosti. U radu: 5×5.',665,522,532,24,13,C.muted);break;
 }
 case 'pipeline': {
  const labels=[['C: isecanje','10% centralnog isecanja\nu eksperimentu iz rada'],['H: direktne promene','DFL povećava odstupanje\nfrekvencijskog prikaza'],['L: filteri','Lokalni proseci i medijane\nusmeravaju grupne promene']];
  const boxes=labels.map(([h,b],i)=>{
   const x=64+i*397;const q=rect(s,h,x,212,358,232,i===0?C.gray:C.pale);
   panelHeading(s,h,x+20,239,318,20);text(s,'Opis faze',b,x+20,311,318,99,18);return q;
  });arrow(s,boxes[0],boxes[1]);arrow(s,boxes[1],boxes[2]);
  text(s,'Ograničenje faza','Perceptivna mera ograničava promenu izgleda u fazama H i L',464,484,750,55,19,C.blue,true);break;
 }
 case 'asr': {
  for(let i=0;i<20;i++)s.shapes.add({geometry:'ellipse',name:i<16?'Negativan nalaz posle napada':'Pozitivan nalaz posle napada',position:{left:673+(i%5)*49,top:224+Math.floor(i/5)*49,width:32,height:32},fill:i<16?C.blue:'#DBB799',line:{fill:'none',width:0}});
  text(s,'Stopa u ilustraciji','16 / 20\n= 80%',976,268,205,125,33,C.blue,true,'center');
  text(s,'Legenda','Plavo: 16 negativnih\nSvetlo: 4 pozitivna nalaza',666,448,515,68,16,C.muted);break;
 }
 case 'results': {
  const table=s.tables.add({rows:8,columns:3,left:64,top:183,width:722,height:392,columnWidths:[370,175,177],values:paperResults});
  for(let r=0;r<8;r++)for(let c=0;c<3;c++){
   const cell=table.getCell(r,c);cell.fill=r===0?C.blue:(r%2===0?C.pale:C.white);
   cell.text.style={typeface:FONT,fontSize:'16pt',color:r===0?C.white:C.ink,bold:r===0||c===2,alignment:c===0?'left':'right',verticalAlignment:'middle',insets:10};
  }table.borders.assign({fill:C.line,width:.8,style:'solid'});for(let r=0;r<8;r++)table.rows[r].height=49;
  panelHeading(s,'UZORAK I METRIKA',840,193,370,11);
  text(s,'Obuhvat rezultata','100 slika\npo šemi',840,234,370,100,29,C.blue,true);
  text(s,'Značenje metrike','Udeo slika na kojima\nprovera još nalazi žig',840,362,370,80,19);
  text(s,'Razgraničenje rezultata','SynthID nije među\novih sedam šema',840,483,370,80,20,C.orange,true);break;
 }
 case 'synthid': {
  panelHeading(s,'TVRDNJA AUTORA',64,190,520,12);
  text(s,'Prijavljen rezultat','79%',64,239,520,125,74,C.blue,true);
  text(s,'Značenje prijavljenog rezultata','prijavljena stopa uspeha napada',64,380,520,50,20);
  text(s,'Detekcija prema autorima','Detekcija: približno 100% pre,\npribližno 21% posle napada',64,459,520,80,20,C.muted);
  rect(s,'Uslovi i osporavanje',640,184,576,370);
  panelHeading(s,'USLOVI I OSPORAVANJE',665,208,524,13);
  text(s,'Izvor rezultata','Naknadni autorski README\nImagen i provera preko Vertex AI SDK-a',665,255,524,88,18);
  text(s,'Ograničenje reprodukcije','Kratak navod ne daje potpun opis uzorka\ni ne potvrđuje sve novije verzije',665,365,524,75,17,C.muted);
  text(s,'Osporavanje stope','Google DeepMind osporava stopu\n(izjava preneta u IEEE Spectrum-u)',665,465,524,72,17,C.orange,true);break;
 }
 case 'vidik': {
  panelHeading(s,'NALAZ PROVERE ŽIGA',64,185,510,14);
  text(s,'Pozitivan nalaz','Žig otkriven',64,248,510,44,24,C.blue,true);
  text(s,'Tumačenje pozitivnog nalaza','Dokaz o podržanom signalu i poreklu\nu granicama konkretne provere',64,303,510,80,18);
  text(s,'Negativan nalaz','Žig nije otkriven / neodređeno',64,438,510,44,21,C.orange,true);
  text(s,'Tumačenje ostalih nalaza','Prikazujemo ih kao različite ishode.\nNema automatskog dokaza ljudskog porekla.',64,494,510,75,17);
  panelHeading(s,'DODATNI IZVORI DOKAZA',670,185,535,14);
  [['1','Izvorni fajl i provera pošiljaoca'],['2','Arhiva i drugi snimci događaja'],['3','Detekcija bez žiga i ručna provera']].forEach(([n,t],i)=>{text(s,'Korak',n,670,255+i*100,45,50,27,C.blue,true);text(s,'Provera izvora',t,735,259+i*100,470,70,18);});break;
 }
 case 'close': {
  text(s,'Zaključak','UnMarker bira promene prema osobinama slike,\nuz kontrolu izgleda i bez upita ciljnom detektoru.',64,190,1152,95,27,C.blue,true);
  text(s,'Tumačenje dokaza','Objavljeni rezultat tumačimo zajedno sa uzorkom,\nkonfiguracijom i kvalitetom izlaza.',64,335,1152,85,23);
  panelHeading(s,'ZA DISKUSIJU',64,465,1152,13);
  text(s,'Pitanje za diskusiju','Koliko oštećenja slike Vidik prihvata i koji podaci\nsu potrebni da se nezavisno ponovi SynthID eksperiment?',64,510,1152,88,21);
  break;
 }
 }
 s.speakerNotes.text=makeSpeakerNotesParagraphs({cues:[`Okvirno vreme: ${d.seconds} sekundi.`,...d.notes],sources:d.sourceKeys.map(k=>sources[k])});
}

const candidate=path.join(staging,'candidate.pptx');
await (await PresentationFile.exportPptx(p)).save(candidate);
const validated=path.join(finalDir,'runda-4-prezentacija-3.pptx');
const result=await finalizePresentation({
 workspaceDir:staging,candidatePath:candidate,finalPath:validated,pythonExecutable:python,
 integrityValidatorPath:path.join(skill,'container_tools/inspect_presentation_package_integrity.py'),
 layoutValidatorPath:path.join(skill,'container_tools/inspect_presentation_layout_geometry.py'),
 layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry','--require-native-table-slide','15'],
 explicitTotalSlideCount:18,maxTotalSlideCount:20,
 requiredNativeTableOwnerSlides:[15],requiredNativeChartOwnerSlides:[],
 fontPolicy:{basis:'design',families:[FONT]},verifyArtifactToolImport:true,
 receiptPath:path.join(staging,'validation.json'),
});
const saved=await PresentationFile.importPptx(await FileBlob.load(validated));
for(let i=0;i<saved.slides.items.length;i++){
 const im=await saved.export({slide:saved.slides.items[i],format:'png',scale:1});
 await fs.writeFile(path.join(previews,`slide-${String(i+1).padStart(2,'0')}.png`),new Uint8Array(await im.arrayBuffer()));
}
const pdf=await saved.export({format:'pdf'});
await fs.writeFile(path.join(finalDir,'runda-4-prezentacija-3.pdf'),new Uint8Array(await pdf.arrayBuffer()));
await fs.copyFile(validated,path.join(here,'runda-4-prezentacija-3.pptx'));
await fs.copyFile(path.join(finalDir,'runda-4-prezentacija-3.pdf'),path.join(here,'runda-4-prezentacija-3.pdf'));
const total=slides.reduce((sum,d)=>sum+d.seconds,0);
const guide=['# Vodič za izlaganje: UnMarker i SynthID',`\n18 slajdova, okvirni plan ${Math.floor(total/60)} min ${total%60} s. Ostavljen je prostor do 20 minuta za prelaze i pitanja.`,
 '\nOvo je predlog govora. Beleške i izvori nalaze se i u PowerPoint datoteci. Brojevi u objašnjavajućim primerima nisu izvršeni SynthID eksperimenti.'];
slides.forEach((d,i)=>guide.push(`\n## ${i+1}. ${d.title}\n\nOkvirno vreme: ${d.seconds} s.\n\n${d.notes.join('\n\n')}`));
await fs.writeFile(path.join(here,'vodic_za_izlaganje.md'),guide.join('\n')+'\n','utf8');
console.log(JSON.stringify({slides:slides.length,concepts:concepts.length,seconds:total,validated,previews},null,2));
