/* Interaktive Gutachter-Karte für Europa: Zoomen, Verschieben, Filtern */
(function(){
  const gk=document.querySelector('.gutachter-karte'); if(!gk) return;
  const buehne=gk.querySelector('.gk-buehne');
  if(typeof EUROPA_KARTE==='string'&&!buehne.querySelector('.gk-bild'))buehne.insertAdjacentHTML('afterbegin',EUROPA_KARTE);
  const svg=buehne.querySelector('.gk-bild'); if(!svg) return;
  const ueber=gk.querySelector('.gk-ueber'), tipp=gk.querySelector('.gk-tipp');
  const liste=gk.querySelector('.gk-liste'), chips=gk.querySelector('.gk-filter'), landWahl=gk.querySelector('#gk-land');
  const landZeile=gk.querySelector('.gk-filterzeile'), zahl=gk.querySelector('.gk-zahl'), leer=gk.querySelector('.gk-leer');
  // Liste ein- und ausklappen
  const schalter=gk.querySelector('.gk-umschalter');
  const klappe=auf=>{if(!schalter)return;schalter.setAttribute('aria-expanded',auf);liste.hidden=!auf;schalter.querySelector('.gk-umschalter-text').textContent=auf?'Liste ausblenden':'Liste anzeigen';};
  if(schalter)schalter.addEventListener('click',()=>klappe(schalter.getAttribute('aria-expanded')!=='true'));
  const d=svg.dataset, W=+d.w, H=+d.h, S=+d.s, X0=+d.x0, Y1=+d.y1, RAD=Math.PI/180, F0=+d.lat0*RAD, L0=+d.lon0;
  const proj=(lat,lon)=>{
    const f=lat*RAD, l=(lon-L0)*RAD, k=Math.sqrt(2/(1+Math.sin(F0)*Math.sin(f)+Math.cos(F0)*Math.cos(f)*Math.cos(l)));
    return [(k*Math.cos(f)*Math.sin(l)-X0)*S, (Y1-k*(Math.cos(F0)*Math.sin(f)-Math.sin(F0)*Math.cos(f)*Math.cos(l)))*S];
  };
  const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN_W=W/12;
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};

  // Beschriftung: [Art, Text, Breite, Länge, ab Zoom, bis Zoom]
  const BESCHRIFTUNG=[
    ['see','Nordsee',56.3,3.0,0,99],['see','Ostsee',56.0,18.0,0,99],['see','Atlantik',47.5,-13.0,0,99],['see','Mittelmeer',38.2,5.5,0,99],
    ['see','Europäisches Nordmeer',67.5,2.0,0,99],['see','Schwarzes Meer',43.2,34.5,0,99],['see','Biskaya',45.4,-4.6,1.8,99],
    ['see','Adria',42.9,15.1,1.8,99],['see','Ägäis',38.6,25.1,1.8,99],['see','Ionisches Meer',37.8,18.8,2.5,99],
    ['see','Tyrrhenisches Meer',40.0,12.0,2.5,99],['see','Ärmelkanal',50.0,-2.8,2.5,99],['see','Skagerrak',57.9,9.0,3,99],
    ['see','Kattegat',56.7,11.5,3,99],['see','Bottnischer Meerbusen',62.5,19.8,2,99],['see','Finnischer Meerbusen',59.85,25.6,3,99],
    ['land','Deutschland',51.0,10.3,0,5],['land','Frankreich',46.8,2.4,0,5],['land','Spanien',40.0,-3.7,0,5],['land','Portugal',39.6,-8.0,1.7,5],
    ['land','Italien',42.9,12.5,0,5],['land','Vereinigtes Königreich',52.7,-1.6,0,5],['land','Irland',53.2,-8.0,1.7,5],['land','Norwegen',61.5,9.0,0,5],
    ['land','Schweden',63.0,16.0,0,5],['land','Finnland',63.5,26.5,0,5],['land','Polen',52.1,19.3,0,5],['land','Griechenland',39.4,22.0,0,5],
    ['land','Türkei',39.0,33.0,0,5],['land','Island',64.9,-18.6,0,5],['land','Dänemark',56.1,9.2,1.6,5],['land','Niederlande',52.3,5.8,2,5],
    ['land','Belgien',50.6,4.6,2.5,5],['land','Österreich',47.6,14.3,1.8,5],['land','Schweiz',46.8,8.1,2.2,5],['land','Tschechien',49.8,15.4,2,5],
    ['land','Kroatien',45.4,15.8,2.2,5],
    ['stadt','Hamburg',53.55,9.99,3,99],['stadt','Kiel',54.32,10.14,3,99],['stadt','Berlin',52.52,13.40,3,99],['stadt','München',48.14,11.58,3,99],
    ['stadt','Amsterdam',52.37,4.90,3,99],['stadt','Kopenhagen',55.68,12.57,3,99],['stadt','Göteborg',57.71,11.97,3,99],['stadt','Stockholm',59.33,18.07,3,99],
    ['stadt','Oslo',59.91,10.75,3,99],['stadt','Helsinki',60.17,24.94,3,99],['stadt','Danzig',54.35,18.65,3,99],['stadt','London',51.51,-0.13,3,99],
    ['stadt','Southampton',50.90,-1.40,3,99],['stadt','Dublin',53.35,-6.26,3,99],['stadt','Brest',48.39,-4.49,3,99],['stadt','La Rochelle',46.16,-1.15,3,99],
    ['stadt','Lissabon',38.72,-9.14,3,99],['stadt','Barcelona',41.39,2.17,3,99],['stadt','Palma',39.57,2.65,3,99],['stadt','Marseille',43.30,5.37,3,99],
    ['stadt','Nizza',43.70,7.27,3,99],['stadt','Genua',44.41,8.93,3,99],['stadt','Neapel',40.85,14.27,3,99],['stadt','Venedig',45.44,12.32,3,99],
    ['stadt','Split',43.51,16.44,3,99],['stadt','Athen',37.98,23.73,3,99],['stadt','Istanbul',41.01,28.98,3,99],['stadt','Valletta',35.90,14.51,3,99]
  ];
  const schilder=BESCHRIFTUNG.map(([art,text,lat,lon,von,bis])=>{
    const [x,y]=proj(lat,lon), e=el('span','gk-schild gk-s-'+art,text); e.setAttribute('aria-hidden','true'); ueber.appendChild(e);
    return {e,art,text,x,y,von,bis,belegt:false};
  });

  // Daten vorbereiten
  const orte=typeof ORTE!=='undefined'?ORTE:{};
  const gleich={};
  const daten=(typeof GUTACHTER!=='undefined'?GUTACHTER:[]).map((g,i)=>{
    const o=orte[g.ort], pos=(g.lat!=null&&g.lon!=null)?[g.lat,g.lon]:o;
    if(!pos){console.warn('Gutachter-Karte: Ort nicht gefunden:',g.name,g.ort);return null;}
    let [x,y]=proj(pos[0],pos[1]);
    const n=gleich[pos.join()]=(gleich[pos.join()]||0)+1;
    if(n>1){const a=(n-2)*2.4;x+=Math.cos(a)*4;y+=Math.sin(a)*4;}
    return {...g,nr:i,x,y,land:g.land||(o&&o[2])||'',fachgebiete:g.fachgebiete||[]};
  }).filter(Boolean);

  let vb={x:0,y:0,w:W}, fach='Alle', land='', gewaehlt=null, sichtbar=[], pins=[], gebauteBreite=null, gezogen=false;
  const hoehe=w=>w*H/W, zoom=()=>W/vb.w;
  const begrenze=v=>{const w=Math.min(W,Math.max(MIN_W,v.w)),h=hoehe(w);return{w,x:Math.min(W-w,Math.max(0,v.x)),y:Math.min(H-h,Math.max(0,v.y))};};
  const setze=(e,x,y)=>{e.style.left=((x-vb.x)/vb.w*100)+'%';e.style.top=((y-vb.y)/hoehe(vb.w)*100)+'%';};

  function zeige(v){
    vb=begrenze(v);
    svg.setAttribute('viewBox',vb.x+' '+vb.y+' '+vb.w+' '+hoehe(vb.w));
    const z=zoom();
    buehne.style.touchAction=z>1.02?'none':'pan-y';
    buehne.classList.toggle('ist-gezoomt',z>1.02);
    schilder.forEach(s=>{const an=z>=s.von&&z<s.bis&&!s.belegt;s.e.hidden=!an;if(an)setze(s.e,s.x,s.y);});
    if(gebauteBreite!==vb.w)baue(); else pins.forEach(p=>setze(p.e,p.x,p.y));
  }

  // Punkte und Gruppen
  function baue(){
    gebauteBreite=vb.w;
    pins.forEach(p=>p.e.remove()); pins=[];
    const px=(buehne.clientWidth||600)/vb.w, gruppen=[];
    sichtbar.forEach(g=>{
      const c=gruppen.find(c=>Math.hypot((c.x-g.x)*px,(c.y-g.y)*px)<26);
      if(c){c.m.push(g);c.x+=(g.x-c.x)/c.m.length;c.y+=(g.y-c.y)/c.m.length;} else gruppen.push({x:g.x,y:g.y,m:[g]});
    });
    gruppen.forEach(c=>{
      let e;
      if(c.m.length===1){
        const g=c.m[0];
        e=el('button','gk-pin'); e.type='button'; e.title=g.name;
        e.setAttribute('aria-label',g.name+', '+[g.ort,g.land].filter(Boolean).join(', '));
        e.setAttribute('aria-pressed',g.nr===gewaehlt);
        e.addEventListener('click',()=>{if(!gezogen)waehle(g.nr,true);});
      }else{
        e=el('button','gk-gruppe',String(c.m.length)); e.type='button';
        e.setAttribute('aria-label',c.m.length+' Gutachter in dieser Gegend. Zum Heranzoomen klicken');
        if(c.m.some(g=>g.nr===gewaehlt))e.classList.add('ist-gewaehlt');
        e.addEventListener('click',()=>{if(!gezogen)passeAn(c.m,true,MIN_W);});
      }
      ueber.appendChild(e); pins.push({e,x:c.x,y:c.y}); setze(e,c.x,c.y);
    });
  }

  // Bewegung
  function fliege(ziel,anim){
    ziel=begrenze(ziel); cancelAnimationFrame(fliege.f);
    if(!anim||ruhig){zeige(ziel);return;}
    const a={...vb}, t0=performance.now(), T=450;
    const mA=[a.x+a.w/2,a.y+hoehe(a.w)/2], mZ=[ziel.x+ziel.w/2,ziel.y+hoehe(ziel.w)/2];
    const schritt=t=>{
      const p=Math.min(1,(t-t0)/T), e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      const w=Math.exp(Math.log(a.w)+(Math.log(ziel.w)-Math.log(a.w))*e);
      const cx=mA[0]+(mZ[0]-mA[0])*e, cy=mA[1]+(mZ[1]-mA[1])*e;
      zeige({x:cx-w/2,y:cy-hoehe(w)/2,w});
      if(p<1)fliege.f=requestAnimationFrame(schritt);
    };
    fliege.f=requestAnimationFrame(schritt);
  }
  function zoomBei(f,fx,fy,anim){
    const w=Math.min(W,Math.max(MIN_W,vb.w/f));
    fliege({x:vb.x+fx*vb.w-fx*w,y:vb.y+fy*hoehe(vb.w)-fy*hoehe(w),w},anim);
  }
  const ganz=anim=>fliege({x:0,y:0,w:W},anim);
  function passeAn(menge,anim,minW){
    if(!menge.length){ganz(anim);return;}
    const xs=menge.map(g=>g.x), ys=menge.map(g=>g.y), rand=30;
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const w=Math.min(W,Math.max(x1-x0+2*rand,(y1-y0+2*rand)*W/H,minW||W/7));
    fliege({x:(x0+x1)/2-w/2,y:(y0+y1)/2-hoehe(w)/2,w},anim);
  }

  gk.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{
    const art=b.dataset.zoom; if(art==='rein')zoomBei(2,.5,.5,true); else if(art==='raus')zoomBei(.5,.5,.5,true); else ganz(true);
  }));

  // Ziehen und Zwei-Finger-Zoom
  const zeiger=new Map(); let start=null, pinch=null;
  const mitte=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  buehne.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(e.target.closest('.gk-steuerung'))return;
    zeiger.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(zeiger.size===1){start={x:e.clientX,y:e.clientY,vb:{...vb}};gezogen=false;}
    if(zeiger.size===2){const [a,b]=[...zeiger.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,vb:{...vb},m:mitte(a,b)};try{buehne.setPointerCapture(e.pointerId);}catch(_){}}
  });
  buehne.addEventListener('pointermove',e=>{
    if(!zeiger.has(e.pointerId))return;
    zeiger.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const r=buehne.getBoundingClientRect();
    if(zeiger.size===2&&pinch){
      const [a,b]=[...zeiger.values()], m=mitte(a,b);
      const w=Math.min(W,Math.max(MIN_W,pinch.vb.w/(Math.hypot(a.x-b.x,a.y-b.y)/pinch.d)));
      const mx=pinch.vb.x+(pinch.m.x-r.left)/r.width*pinch.vb.w, my=pinch.vb.y+(pinch.m.y-r.top)/r.height*hoehe(pinch.vb.w);
      zeige({x:mx-(m.x-r.left)/r.width*w,y:my-(m.y-r.top)/r.height*hoehe(w),w}); gezogen=true; return;
    }
    if(zeiger.size===1&&start){
      const dx=e.clientX-start.x, dy=e.clientY-start.y;
      if(!gezogen&&Math.hypot(dx,dy)<6)return;
      if(!gezogen){gezogen=true;try{buehne.setPointerCapture(e.pointerId);}catch(_){}buehne.classList.add('ist-ziehend');}
      zeige({x:start.vb.x-dx/r.width*start.vb.w,y:start.vb.y-dy/r.height*hoehe(start.vb.w),w:start.vb.w});
    }
  });
  const ende=e=>{
    zeiger.delete(e.pointerId);
    if(zeiger.size<2)pinch=null;
    if(zeiger.size===1){const [p]=[...zeiger.values()];start={x:p.x,y:p.y,vb:{...vb}};}
    if(zeiger.size===0){start=null;buehne.classList.remove('ist-ziehend');setTimeout(()=>{gezogen=false;},0);}
  };
  buehne.addEventListener('pointerup',ende); buehne.addEventListener('pointercancel',ende);
  buehne.addEventListener('dblclick',e=>{
    if(e.target.closest('button'))return;
    const r=buehne.getBoundingClientRect(); zoomBei(2,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,true);
  });
  let tippZeit;
  buehne.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey){
      e.preventDefault(); const r=buehne.getBoundingClientRect();
      zoomBei(Math.exp(-e.deltaY*(e.deltaMode===1?0.05:0.0025)),(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,false);
    }else{tipp.classList.add('ist-sichtbar');clearTimeout(tippZeit);tippZeit=setTimeout(()=>tipp.classList.remove('ist-sichtbar'),1400);}
  },{passive:false});
  buehne.addEventListener('keydown',e=>{
    if(e.target!==buehne)return;
    const s=.15, h=hoehe(vb.w), k={ArrowLeft:[-s*vb.w,0],ArrowRight:[s*vb.w,0],ArrowUp:[0,-s*h],ArrowDown:[0,s*h]}[e.key];
    if(k){e.preventDefault();fliege({x:vb.x+k[0],y:vb.y+k[1],w:vb.w},true);}
    else if(e.key==='+'||e.key==='='){e.preventDefault();zoomBei(2,.5,.5,true);}
    else if(e.key==='-'){e.preventDefault();zoomBei(.5,.5,.5,true);}
    else if(e.key==='0'){e.preventDefault();ganz(true);}
  });

  // Liste und Auswahl
  function baueListe(){
    liste.innerHTML='';
    sichtbar.slice().sort((a,b)=>(a.land+'|'+a.ort+'|'+a.name).localeCompare(b.land+'|'+b.ort+'|'+b.name,'de')).forEach(g=>{
      const li=el('li','gk-eintrag'); li.dataset.nr=g.nr; if(g.nr===gewaehlt)li.classList.add('ist-gewaehlt');
      const kopf=el('button','gk-kopf'); kopf.type='button'; kopf.setAttribute('aria-expanded',g.nr===gewaehlt);
      kopf.append(el('span','gk-name',g.name),el('span','gk-ort',[g.ort,g.land].filter(Boolean).join(', ')));
      kopf.addEventListener('click',()=>waehle(g.nr,false));
      const det=el('div','gk-details'); det.hidden=g.nr!==gewaehlt;
      if(g.qualifikation)det.appendChild(el('p','gk-quali',g.qualifikation));
      if(g.fachgebiete.length){const ul=el('ul','gk-tags');g.fachgebiete.forEach(f=>ul.appendChild(el('li',null,f)));det.appendChild(ul);}
      if(g.sprachen)det.appendChild(el('p','gk-zeile','Sprachen: '+g.sprachen));
      if(g.reviere)det.appendChild(el('p','gk-zeile','Reviere: '+g.reviere));
      if(g.web&&/^https?:\/\//.test(g.web)){const a=el('a','gk-web','Website');a.href=g.web;a.target='_blank';a.rel='noopener';det.appendChild(a);}
      det.appendChild(el('p','gk-hinweis','Beauftragt wird über mich. Ich stimme den Prüfumfang mit dem Gutachter ab.'));
      li.append(kopf,det); liste.appendChild(li);
    });
  }
  function waehle(nr,vonKarte){
    gewaehlt=(!vonKarte&&gewaehlt===nr)?null:nr;
    liste.querySelectorAll('.gk-eintrag').forEach(li=>{
      const an=+li.dataset.nr===gewaehlt; li.classList.toggle('ist-gewaehlt',an);
      li.querySelector('.gk-kopf').setAttribute('aria-expanded',an); li.querySelector('.gk-details').hidden=!an;
      if(an&&vonKarte){klappe(true);li.scrollIntoView({block:'nearest',behavior:ruhig?'auto':'smooth'});}
    });
    gebauteBreite=null;
    const g=daten.find(x=>x.nr===gewaehlt);
    if(g&&!vonKarte){const w=Math.min(vb.w,W/6);fliege({x:g.x-w/2,y:g.y-hoehe(w)/2,w},true);} else zeige(vb);
  }
  function filtere(anpassen){
    sichtbar=daten.filter(g=>(fach==='Alle'||g.fachgebiete.includes(fach))&&(!land||g.land===land));
    if(gewaehlt!=null&&!sichtbar.some(g=>g.nr===gewaehlt))gewaehlt=null;
    const belegt=new Set(sichtbar.map(g=>g.ort));
    schilder.forEach(s=>{s.belegt=s.art==='stadt'&&belegt.has(s.text);});
    const laender=new Set(sichtbar.map(g=>g.land).filter(Boolean)).size;
    zahl.textContent=(sichtbar.length===1?'1 Gutachter':sichtbar.length+' Gutachter')+(laender>1?' in '+laender+' Ländern':'');
    baueListe(); gebauteBreite=null;
    if(anpassen)passeAn(sichtbar,true); else zeige(vb);
  }

  if(!daten.length){
    leer.hidden=false; landZeile.hidden=true; chips.hidden=true; if(schalter)schalter.hidden=true; liste.hidden=true;
  }else{
    [...new Set(daten.map(g=>g.land).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de')).forEach(l=>{const o=el('option',null,l);o.value=l;landWahl.appendChild(o);});
    landWahl.addEventListener('change',()=>{land=landWahl.value;filtere(true);});
    const gebiete=['Alle',...[...new Set(daten.flatMap(g=>g.fachgebiete))].sort((a,b)=>a.localeCompare(b,'de'))];
    gebiete.forEach(t=>{const b=el('button',null,t);b.type='button';b.setAttribute('aria-pressed',t===fach);
      b.addEventListener('click',()=>{fach=t;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));filtere(false);});chips.appendChild(b);});
    if(gebiete.length<3)chips.hidden=true;
  }
  filtere(false);
  if('ResizeObserver' in window)new ResizeObserver(()=>{gebauteBreite=null;zeige(vb);}).observe(buehne);
})();
