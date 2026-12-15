import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { slides, sources, concepts, imageResults } from './sadrzaj.mjs';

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
const shortSources={
 eth:'Jovanović, Gloaguen i Vechev, ETH SRI Lab 2024, odeljak 4',
 dipper:'Krishna i dr., DIPPER, NeurIPS 2023',
 semantic:'Wieting i dr., EMNLP 2022',
 text:'Dathathri i dr., SynthID-Text, Nature 2024',
 paper:'Kassis i Hengartner, UnMarker, IEEE S&P 2025',
 repo:'autorski repozitorijum UnMarker, SynthID',
 dispute:'IEEE Spectrum, dopuna 15.08.2025',
 marknull:'Cao i dr., MarkNull, USENIX Security 2026, tabela 4',
 lpips:'Zhang i dr., LPIPS, CVPR 2018',
 edges:'Tomasi i Manduchi, ICCV 1998',
 google:'Gowal i dr., SynthID-Image, 2025',
 previous:'Danilo Drobnjak, runda 4, prezentacija 2',
};
function footerFor(d){ return 'Izvori: '+d.sourceKeys.map(k=>shortSources[k]).join('. '); }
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
  text(s,'Title','Zaobilaženje SynthID-a\nu tekstu i slikama',86,218,1100,184,44,C.white,true);
  text(s,'Subtitle',d.subtitle,86,435,1070,105,21,C.white);
  text(s,'Autor','Stefan Oluic',86,602,1080,30,16,C.white);
  text(s,'Kurs','Zaštita i oporavak softverskih sistema, runda 4, prezentacija 3',86,642,1110,28,12,C.line);
 } else s=base(d);
 switch(d.visual){
 case 'handoff2': {
  panelHeading(s,'TEKST O NEVREMENU',64,190,550,14);
  text(s,'Referentni izveštaj','„U Čačku je nevreme\noborilo tri stabla.“',64,246,550,100,26);
  const a=node(s,'Izveštaj sa žigom',64,402,235,70);
  const b=node(s,'Preformulisanje',355,402,235,70,C.blue,C.blue,C.white);arrow(s,a,b);
  panelHeading(s,'FOTOGRAFIJA DRVEĆA I AUTOMOBILA',665,190,550,14);
  text(s,'Referentna fotografija','Čuvamo početnu fotografiju\nsa potvrđenim žigom.',665,246,550,100,25);
  const c=node(s,'Fotografija sa žigom',665,402,235,70);
  const e=node(s,'UnMarker',956,402,260,70,C.blue,C.blue,C.white);arrow(s,c,e);
  text(s,'Oznaka primera','Ilustrativan ogled agencije Vidik',64,523,1152,36,15,C.muted);break;
 }
 case 'query': {
  const a=node(s,'Početni\nsadržaj',661,241,138,78);const b=node(s,'Parafraza\nili obrada',844,241,160,78,C.blue,C.blue,C.white);
  const c=node(s,'Konačni\nkandidat',1049,241,143,78);arrow(s,a,b);arrow(s,b,c);
  text(s,'Bez povratne informacije','Tokom obrade nema odgovora detektora',662,351,515,54,15,C.orange);
  const detector=node(s,'Ciljni detektor',981,438,210,70,C.white,C.blue,C.blue);arrow(s,c,detector,'bottom','top',true);
  text(s,'Završna evaluacija','Posle obrade\nmerimo rezultat',663,442,270,79,17,C.muted);break;
 }
 case 'paraphrase': {
  panelHeading(s,'IZVOR',665,207,520,13);
  text(s,'Tekst pre parafraziranja','U Čačku je nevreme\noborilo tri stabla.',665,249,520,88,23);
  rule(s,665,358,525);
  panelHeading(s,'PREFORMULISANA VERZIJA',665,383,520,13);
  text(s,'Tekst posle parafraziranja','Tri stabla pala su usled\nnevremena u Čačku.',665,425,520,88,23,C.blue);break;
 }
 case 'contexts': {
  panelHeading(s,'PRE PREFORMULISANJA',64,191,550,14);
  text(s,'Prethodne reči','Drvo je palo na',64,261,550,60,28);
  text(s,'Ocenjivana reč','kuću',64,340,550,65,34,C.blue,true);
  panelHeading(s,'POSLE PREFORMULISANJA',665,191,550,14);
  text(s,'Nove prethodne reči','U nevremenu je na',665,261,550,60,28);
  text(s,'Ista ocenjena reč','kuću',665,340,550,65,34,C.blue,true);
  text(s,'Nastavak rečenice','palo drvo',665,399,550,28,17,C.muted);
  rule(s,64,432,1152);
  text(s,'Posledica promene konteksta','Detektor može izračunati druge g-vrednosti\nza istu reč u promenjenom kontekstu',64,465,1152,82,23);
  break;
 }
 case 'semanticText': {
  const a=node(s,'Nevreme je oborilo\nstabla u Čačku.',665,221,525,93);
  const b=node(s,'U Čačku su stabla pala\nzbog nevremena.',665,369,525,93,C.white,C.blue,C.blue);arrow(s,a,b,'bottom','top');
  text(s,'Blisko značenje','Različita formulacija, blisko značenje',665,496,525,40,17,C.muted);break;
 }
 case 'cosine': {
  panelHeading(s,'ILUSTRACIJA SA DVE KOMPONENTE',665,207,530,12);
  const canvas={left:665,top:240,width:525,height:270};
  function vector(label,ex,ey,color){
   const sx=35,sy=230,dx=ex-sx,dy=ey-sy,ang=Math.atan2(dy,dx),len=15;
   const a={x:ex-len*Math.cos(ang-.45),y:ey-len*Math.sin(ang-.45)};
   const b={x:ex-len*Math.cos(ang+.45),y:ey-len*Math.sin(ang+.45)};
   s.shapes.add({geometry:'custom',name:label,position:canvas,fill:'none',line:{fill:color,width:3.5},customPaths:[{width:525,height:270,commands:[{moveTo:{x:sx,y:sy}},{lineTo:{x:ex,y:ey}},{moveTo:a},{lineTo:{x:ex,y:ey}},{lineTo:b}]}]});
  }
  vector('Prvi ilustrativni vektor',395,230,C.blue);
  vector('Drugi ilustrativni vektor',323,14,C.teal);
  const angle=Math.atan2(.6,.8),radius=72;
  const pts=Array.from({length:17},(_,i)=>({x:35+radius*Math.cos(i*angle/16),y:230-radius*Math.sin(i*angle/16)}));
  s.shapes.add({geometry:'custom',name:'Ugao između vektora',position:canvas,fill:'none',line:{fill:C.muted,width:1.5},customPaths:[{width:525,height:270,commands:[{moveTo:pts[0]},...pts.slice(1).map(q=>({lineTo:q}))]}]});
  text(s,'Prvi vektor','(1; 0)',1072,446,120,36,19,C.blue,true);
  text(s,'Drugi vektor','(0,8; 0,6)',1009,251,190,40,19,C.teal,true);
  text(s,'Oznaka ugla','ugao',788,421,100,32,15,C.muted);
  text(s,'Početak vektora','0',681,474,25,28,13,C.muted);
  text(s,'Rezultat ilustracije','Kosinusna sličnost = 0,8',711,511,480,39,22,C.blue,true,'center');break;
 }
 case 'textResults': {
  panelHeading(s,'PRIJAVLJEN USPEH PREFORMULISANJA',64,190,545,12);
  text(s,'Uspeh prema ETH izveštaju','>90%',64,238,545,115,68,C.blue,true);
  text(s,'Uslovi uspeha','Dobra parafraza i negativan nalaz\npri ciljnoj stopi lažnih uzbuna 0,1%',64,391,550,83,21);
  text(s,'Obuhvat tvrdnje','ETH, objava iz decembra 2024.',64,505,550,38,16,C.muted);
  panelHeading(s,'MODEL I PROVERA',665,190,550,13);
  text(s,'Postavka eksperimenta','Llama2-7B sa SynthID-Text-om\nDIPPER-11B preformuliše tekst\nOdgovarajući ključ koristi detektor',665,245,550,145,20);
  panelHeading(s,'DUŽINA TEKSTA',665,424,550,13);
  text(s,'Prosečna dužina','Oko 1000 tokena pre obrade\nOko 900 tokena posle obrade',665,468,550,88,20);break;
 }
 case 'pipeline': {
  const labels=[['C: isecanje','Blago centralno isecanje\nu punom postupku iz rada'],['H: promene piksela','Povećavanje razlike\nfrekvencijskih prikaza'],['L: filteri','Usklađene promene\ngrupa susednih piksela']];
  const boxes=labels.map(([h,b],i)=>{const x=64+i*397;const q=rect(s,h,x,212,358,232,i===0?C.gray:C.pale);panelHeading(s,h,x+20,239,318,20);text(s,'Svrha faze',b,x+20,311,318,99,18);return q;});
  arrow(s,boxes[0],boxes[1]);arrow(s,boxes[1],boxes[2]);
  text(s,'Ograničenje promene','Kontrola sličnosti ograničava kvarenje slike tokom obrade',64,488,1152,55,23,C.blue,true);break;
 }
 case 'perceptual': {
  const a=node(s,'Obeležja\npočetne slike',673,228,220,90);const b=node(s,'Obeležja\nkandidata',957,228,220,90);
  const c=node(s,'Perceptivno rastojanje',788,372,290,95,C.blue,C.blue,C.white,18);arrow(s,a,c,'bottom','top');arrow(s,b,c,'bottom','top');
  text(s,'Ograničenje sličnosti','Dozvoljena razlika izgleda',671,496,520,39,18,C.blue,true,'center');break;
 }
 case 'budget': {
  panelHeading(s,'OGRANIČENJE RAZLIKE SLIKA',665,207,530,13);
  const b=node(s,'Dozvoljeno rastojanje\nnajviše 0,05',665,251,525,87,C.blue,C.blue,C.white,23);
  const a=node(s,'Kandidat A: 0,04',665,395,249,73,C.white,C.line,C.ink,20);
  const c=node(s,'Kandidat B: 0,08',941,395,249,73,C.white,C.line,C.ink,20);
  arrow(s,b,a,'bottom','top');arrow(s,b,c,'bottom','top');
  text(s,'U dozvoljenim granicama','U budžetu',665,492,249,40,18,C.teal,true,'center');
  text(s,'Izvan dozvoljenih granica','Prekoračenje',941,492,249,40,18,C.orange,true,'center');break;
 }
 case 'spectral': {
  panelHeading(s,'POČETNI I IZMENJENI PRIKAZ',665,207,525,12);
  wave(s,668,247,500,65,7,27,C.muted);wave(s,668,328,500,65,7,17,C.blue);
  text(s,'Cilj spektralne promene','Veće odstupanje prikaza',665,425,530,40,20,C.blue,true);
  text(s,'Ograničenje promene','Uz ograničenu razliku izgleda',665,477,530,40,18,C.muted);break;
 }
 case 'filter': {
  panelHeading(s,'PIKSELI SUSEDSTVA',665,204,530,12);
  ['50','60','200'].forEach((v,i)=>node(s,v,674+i*175,246,145,65,C.white,C.line,C.ink,25));
  panelHeading(s,'ILUSTRATIVNE TEŽINE',665,337,530,12);
  ['0,6','0,3','0,1'].forEach((v,i)=>node(s,v,674+i*175,376,145,58,C.pale,C.line,C.blue,21));
  text(s,'Ponderisani zbir','50 × 0,6 + 60 × 0,3 + 200 × 0,1 = 68',665,482,531,42,17,C.ink,true);break;
 }
 case 'edges': {
  panelHeading(s,'TAMNA POVRŠINA I SVETLA OKOLINA',665,205,535,12);
  [50,52,200].forEach((v,i)=>{const sh=s.shapes.add({geometry:'rect',name:'Susedni piksel',position:{left:675+i*168,top:251,width:156,height:90},fill:`#${v.toString(16).padStart(2,'0').repeat(3)}`,line:{fill:C.line,width:1}});sh.text=String(v);sh.text.style={typeface:FONT,fontSize:'24pt',color:v<128?C.white:C.ink,alignment:'center',verticalAlignment:'middle',insets:0};});
  panelHeading(s,'OBIČAN PROSEK',665,382,248,12);panelHeading(s,'MALI UTICAJ SVETLOG SUSEDA',950,382,248,10.5);
  text(s,'Rezultat običnog proseka','100,7',686,426,200,65,31,C.muted,true,'center');text(s,'Rezultat ponderisanog proseka','58,5',974,426,200,65,31,C.blue,true,'center');
  text(s,'Težine iz ilustracije','Desno: težine 0,45, 0,50 i 0,05',665,510,530,29,13,C.muted);break;
 }
 case 'asr': {
  for(let i=0;i<20;i++)s.shapes.add({geometry:'ellipse',name:i<16?'Negativan nalaz posle napada':'Pozitivan nalaz posle napada',position:{left:673+(i%5)*49,top:224+Math.floor(i/5)*49,width:32,height:32},fill:i<16?C.blue:'#DBB799',line:{fill:'none',width:0}});
  text(s,'Stopa u ilustraciji','16 / 20\n= 80%',976,268,205,125,33,C.blue,true,'center');
  text(s,'Legenda ilustracije','Plavo: 16 negativnih\nSvetlo: 4 pozitivna nalaza',666,448,515,68,16,C.muted);break;
 }
 case 'imageResults': {
  const vals=imageResults;
  const table=s.tables.add({rows:3,columns:2,left:64,top:203,width:712,height:297,columnWidths:[515,197],values:vals});
  for(let r=0;r<3;r++)for(let c=0;c<2;c++){const cell=table.getCell(r,c);cell.fill=r===0?C.blue:(r===2?C.pale:C.white);cell.text.style={typeface:FONT,fontSize:'19pt',color:r===0?C.white:C.ink,bold:r===0||c===1,alignment:c===0?'left':'right',verticalAlignment:'middle',insets:15};}
  table.borders.assign({fill:C.line,width:.8,style:'solid'});for(let r=0;r<3;r++)table.rows[r].height=99;
  panelHeading(s,'PRVA OBJAVA',820,204,390,13);
  text(s,'Uslovi prve objave','Imagen, Vertex AI SDK\nGoogle osporava stopu',820,253,390,96,20,C.orange);
  panelHeading(s,'KASNIJI TEST',820,382,390,13);
  text(s,'Uslovi kasnijeg testa','20 Imagen-3 slika\nProvera kroz Gemini fast mode',820,431,390,104,20);break;
 }
 case 'compare': {
  panelHeading(s,'TEKST, PREFORMULISANJE',64,187,550,14);
  text(s,'Šta menjamo u tekstu','Menjamo tokene i kontekste',64,248,550,52,24,C.blue,true);
  text(s,'Šta čuvamo u tekstu','Poredimo značenje preko vektora\ni proveravamo važne podatke',64,327,550,100,21);
  text(s,'Gde je testiran tekst','Prikazan lokalni SynthID-Text test',64,475,550,69,18,C.muted);
  panelHeading(s,'SLIKA, UNMARKER',665,187,550,14);
  text(s,'Šta menjamo u slici','Menjamo brojčani zapis slike',665,248,550,52,24,C.blue,true);
  text(s,'Šta čuvamo u slici','Ograničavamo promenu izgleda\ni proveravamo važne detalje',665,327,550,100,21);
  text(s,'Gde je testirana slika','Prikazani testovi Googleove provere',665,475,550,69,18,C.muted);break;
 }
 case 'close': {
  panelHeading(s,'TEKST',64,190,550,13);text(s,'Zaključak za tekst','Nove formulacije mogu oslabiti\nstatistički obrazac tokena',64,239,1152,87,27,C.blue,true);
  panelHeading(s,'SLIKE',64,366,550,13);text(s,'Zaključak za slike','Ciljana obrada može poremetiti žig\nuz ograničenu promenu izgleda',64,412,1152,87,27,C.blue,true);
  text(s,'Pitanje za diskusiju','Koji sledeći dokaz Vidik traži kada žig nije otkriven?',64,570,1152,66,21);break;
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
 layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry','--require-native-table-slide','16'],
 explicitTotalSlideCount:slides.length,maxTotalSlideCount:20,
 requiredNativeTableOwnerSlides:[16],requiredNativeChartOwnerSlides:[],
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
const guide=['# Vodič za izlaganje: zaobilaženje žiga u tekstu i slikama',`\n${slides.length} slajdova, okvirni plan ${Math.floor(total/60)} min ${total%60} s. Ostavljen je prostor do 20 minuta za prelaze i pitanja.`,
 '\nOvo je predlog govora. Beleške i izvori nalaze se i u PowerPoint datoteci. Primeri na srpskom i brojke za računanje su ilustracije. Tekstualni eksperiment koristi lokalni model sa SynthID-Text-om, a slikovni rezultati potiču iz posebnih objava o Googleovoj proveri.'];
slides.forEach((d,i)=>guide.push(`\n## ${i+1}. ${d.title}\n\nOkvirno vreme: ${d.seconds} s.\n\n${d.notes.join('\n\n')}`));
await fs.writeFile(path.join(here,'vodic_za_izlaganje.md'),guide.join('\n')+'\n','utf8');
console.log(JSON.stringify({slides:slides.length,concepts:concepts.length,seconds:total,validated,previews},null,2));
