/* ===== Hier anpassen ===== */
const SEITE = {
  email: "kontakt@haacker-bootsvermittlung.de",      // Ihre E-Mail-Adresse
  telefon: "+49 1520 4629771",            // so wird die Nummer angezeigt
  telefonLink: "+4915204629771",          // ohne Leerzeichen, für den Anruf-Link
  formularZiel: "/senden.php",           // Versandskript auf dem Server, leer = Versand über das E-Mail-Programm
  maxFotoMB: 25,                         // größtes erlaubtes Foto (wird vor dem Senden verkleinert)
  maxDokumentMB: 5,                      // größte erlaubte Datei bei Unterlagen (PDF, Word, Excel)
  maxGesamtMB: 7.5                       // alle Dateien einer Anfrage zusammen (gehen als E-Mail-Anhang raus)
};
/* ========================= */

(function(){
  document.querySelectorAll('[data-email]').forEach(a=>{const teile=[];if(a.dataset.betreff)teile.push('subject='+encodeURIComponent(a.dataset.betreff));if(a.dataset.text)teile.push('body='+encodeURIComponent(a.dataset.text));a.href='mailto:'+SEITE.email+(teile.length?'?'+teile.join('&'):'');const s=a.querySelector('span');if(s)s.textContent=SEITE.email;});
  document.querySelectorAll('[data-phone]').forEach(a=>{a.href='tel:'+SEITE.telefonLink;const s=a.querySelector('span');if(s)s.textContent=SEITE.telefon;});
  document.querySelectorAll('[data-jahr]').forEach(s=>s.textContent=new Date().getFullYear());
  if(!SEITE.formularZiel) document.querySelectorAll('[data-nur-mail]').forEach(el=>el.hidden=false);

  // Zurück-Knopf: eine Seite zurück, sonst zur Startseite
  document.querySelectorAll('[data-heim]').forEach(a=>a.addEventListener('click',e=>{
    try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){e.preventDefault();history.back();}}catch(_){}
  }));

  // Menü
  const knopf=document.querySelector('.menue-knopf'), navi=document.getElementById('navi');
  const menue=(offen)=>{navi.classList.toggle('ist-offen',offen);knopf.setAttribute('aria-expanded',offen);knopf.setAttribute('aria-label',offen?'Menü schließen':'Menü öffnen');};
  knopf.addEventListener('click',()=>menue(knopf.getAttribute('aria-expanded')!=='true'));
  navi.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menue(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navi.classList.contains('ist-offen')){menue(false);knopf.focus();}});

  // Fragen: per Link direkt aufklappen
  const oeffne=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const el=document.getElementById(id);if(el&&el.tagName==='DETAILS'){el.open=true;el.scrollIntoView({block:'start'});}};
  oeffne(); window.addEventListener('hashchange',oeffne);

  // Schieberegler
  const euro=n=>n.toLocaleString('de-DE')+' €';
  const bereich=r=>{
    const werte=r.dataset.werte.split(',').map(Number), plus=r.dataset.plus==='1', letzt=werte.length-1;
    const [von,bis]=r.querySelectorAll('input[type="range"]'), wert=r.querySelector('output'), feld=r.querySelector('input[type="hidden"]');
    const offen=r.querySelector('[data-offen]'), skala=r.querySelector('.regler-skala'), leer='Noch nicht gewählt';
    [von,bis].forEach(x=>{x.min=0;x.max=letzt;x.setAttribute('aria-valuetext',leer);});
    const betrag=i=>euro(werte[i])+(plus&&i===letzt?' und mehr':'');
    (r.dataset.marken||'').split(',').filter(Boolean).map(Number).forEach(i=>{
      const s=document.createElement('span'); s.textContent=euro(werte[i])+(plus&&i===letzt?'+':''); s.style.left=(i/letzt*100)+'%'; skala.appendChild(s);
    });
    const setze=e=>{
      let a=+von.value, b=+bis.value;
      if(a>b){if(e&&e.target===von){a=b;von.value=a;}else{b=a;bis.value=b;}}
      const t=a===b?betrag(a):(plus&&b===letzt?'ab '+euro(werte[a]):euro(werte[a])+' bis '+euro(werte[b]));
      r.style.setProperty('--p1',(a/letzt*100)+'%'); r.style.setProperty('--p2',(b/letzt*100)+'%');
      von.style.zIndex=(a===b&&a>letzt/2)?'3':'';
      wert.textContent=t; feld.value=t; von.setAttribute('aria-valuetext','von '+euro(werte[a])); bis.setAttribute('aria-valuetext','bis '+betrag(b)); r.classList.add('ist-gesetzt');
    };
    [von,bis].forEach(x=>{x.addEventListener('input',setze);x.addEventListener('change',setze);});
    offen.addEventListener('change',()=>{
      von.disabled=bis.disabled=offen.checked; r.classList.toggle('ist-offen',offen.checked); r.classList.remove('ist-gesetzt');
      wert.textContent=offen.checked?'Noch offen':leer; feld.value=offen.checked?'Noch offen':''; [von,bis].forEach(x=>x.setAttribute('aria-valuetext',wert.textContent));
    });
  };
  document.querySelectorAll('.regler').forEach(r=>{
    if(r.classList.contains('regler-bereich')){bereich(r);return;}
    const werte=r.dataset.werte.split(',').map(Number), plus=r.dataset.plus==='1', letzt=werte.length-1;
    const regler=r.querySelector('input[type="range"]'), wert=r.querySelector('output'), feld=r.querySelector('input[type="hidden"]');
    const offen=r.querySelector('[data-offen]'), skala=r.querySelector('.regler-skala'), leer='Noch nicht gewählt';
    regler.min=0; regler.max=letzt;
    const meter=r.dataset.einheit==='m', fuss=n=>' ('+Math.round(n*3.28084)+' ft)';
    const text=i=>meter?(plus&&i===letzt?werte[i]+' m und mehr'+fuss(werte[i]):'etwa '+werte[i]+' m'+fuss(werte[i]))
      :werte[i]===0?(r.dataset.null||'0 €'):(plus&&i===letzt?euro(werte[i])+' und mehr':'bis '+euro(werte[i]));
    (r.dataset.marken||'').split(',').filter(Boolean).map(Number).forEach(i=>{
      const s=document.createElement('span'); s.textContent=(meter?werte[i]+' m':werte[i]===0?'0 €':euro(werte[i]))+(plus&&i===letzt?'+':'');
      s.style.left=(i/letzt*100)+'%'; skala.appendChild(s);
    });
    regler.setAttribute('aria-valuetext',leer);
    const setze=()=>{const i=+regler.value,t=text(i);r.style.setProperty('--p',(i/letzt*100)+'%');wert.textContent=t;feld.value=t;regler.setAttribute('aria-valuetext',t);r.classList.add('ist-gesetzt');};
    regler.addEventListener('input',setze); regler.addEventListener('change',setze);
    offen.addEventListener('change',()=>{
      regler.disabled=offen.checked; r.classList.toggle('ist-offen',offen.checked); r.classList.remove('ist-gesetzt'); r.style.setProperty('--p','0%');
      wert.textContent=offen.checked?'Noch offen':leer; feld.value=offen.checked?'Noch offen':''; regler.setAttribute('aria-valuetext',wert.textContent);
    });
  });

  // Info-Zeichen: Hinweis bei Maus, Tastatur und Antippen
  const infos=[...document.querySelectorAll('.info')];
  const schliesse=w=>{w.classList.remove('ist-offen');w.querySelector('.info-knopf').setAttribute('aria-expanded','false');};
  infos.forEach(w=>{
    const k=w.querySelector('.info-knopf');
    k.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const auf=!w.classList.contains('ist-offen');infos.forEach(schliesse);if(auf){w.classList.add('ist-offen');k.setAttribute('aria-expanded','true');}});
  });
  if(infos.length){
    document.addEventListener('click',e=>infos.forEach(w=>{if(!w.contains(e.target))schliesse(w);}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')infos.forEach(schliesse);});
  }

  // Fotos und Unterlagen hochladen
  const groesse=b=>b<1048576?Math.max(1,Math.round(b/1024))+' KB':(b/1048576).toFixed(1).replace('.',',')+' MB';
  const passt=(datei,accept)=>{
    if(!accept)return true;
    const name=datei.name.toLowerCase();
    return accept.split(',').map(a=>a.trim().toLowerCase()).some(a=>a.endsWith('/*')?datei.type.startsWith(a.slice(0,-1)):a.startsWith('.')?name.endsWith(a):datei.type===a);
  };
  const istBild=f=>/^image\/(jpeg|png|webp|heic|heif)$/i.test(f.type);
  // Fotos im Browser verkleinern, damit die E-Mail mit allen Anhängen klein bleibt
  async function verkleinere(datei,kante,qualitaet){
    if(!istBild(datei)||typeof createImageBitmap!=='function')return datei;
    try{
      const bild=await createImageBitmap(datei);
      const faktor=Math.min(1,kante/Math.max(bild.width,bild.height));
      if(faktor===1&&datei.size<=512000&&datei.type==='image/jpeg'){if(bild.close)bild.close();return datei;}
      const c=document.createElement('canvas'); c.width=Math.round(bild.width*faktor); c.height=Math.round(bild.height*faktor);
      const ctx=c.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,c.width,c.height); ctx.drawImage(bild,0,0,c.width,c.height);
      if(bild.close)bild.close();
      const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',qualitaet));
      if(!blob||blob.size>=datei.size)return datei;
      return new File([blob],datei.name.replace(/\.[^.]+$/,'')+'.jpg',{type:'image/jpeg',lastModified:datei.lastModified});
    }catch(e){return datei;}
  }
  // Größe aller Dateien eines Formulars zusammen
  const gesamtBytes=form=>[...form.querySelectorAll('.ablage input[type="file"]')].reduce((s,i)=>s+[...i.files].reduce((t,f)=>t+f.size,0),0);
  const gesamtZuGross=form=>!!SEITE.formularZiel&&gesamtBytes(form)>SEITE.maxGesamtMB*1048576;
  const mb=x=>String(x).replace('.',',')+' MB';
  const zeigeGesamt=form=>{
    const p=form.querySelector('.ablage-gesamt'); if(!p)return;
    const b=gesamtBytes(form);
    p.classList.toggle('ist-zu-viel',gesamtZuGross(form));
    if(!SEITE.formularZiel||!b){p.textContent='';return;}
    p.textContent=gesamtZuGross(form)
      ? 'Zusammen '+groesse(b)+'. Möglich sind höchstens '+mb(SEITE.maxGesamtMB)+'. Bitte entfernen Sie einige Dateien. Unterlagen können Sie mir auch später per E-Mail schicken.'
      : 'Zusammen '+groesse(b)+' von höchstens '+mb(SEITE.maxGesamtMB)+'.';
  };
  document.querySelectorAll('.ablage').forEach(z=>{
    const input=z.querySelector('input[type="file"]'), feld=z.closest('.ablage-feld'), form=z.closest('form');
    const liste=feld.querySelector('.dateiliste'), fehler=feld.querySelector('.ablage-fehler'), max=+z.dataset.max||20;
    const wort=z.dataset.wort||'Dateien', kante=+input.dataset.kante||1600;
    let auswahl=new DataTransfer(), herkunft=[], kette=Promise.resolve();
    const zeichne=()=>{
      liste.innerHTML='';
      [...auswahl.files].forEach((f,i)=>{
        const li=document.createElement('li');
        if(f.type.startsWith('image/')){const img=document.createElement('img');img.alt='';img.src=URL.createObjectURL(f);img.onload=()=>URL.revokeObjectURL(img.src);li.appendChild(img);}
        else{const d=document.createElement('span');d.className='datei-symbol';d.textContent=(f.name.split('.').pop()||'').slice(0,4).toUpperCase();li.appendChild(d);}
        const info=document.createElement('span');info.className='datei-info';
        const n=document.createElement('span');n.className='datei-name';n.textContent=f.name;
        const g=document.createElement('span');g.className='datei-groesse';g.textContent=groesse(f.size);
        info.append(n,g);
        const weg=document.createElement('button');weg.type='button';weg.className='datei-weg';weg.textContent='Entfernen';weg.setAttribute('aria-label',f.name+' entfernen');
        weg.addEventListener('click',()=>{const neu=new DataTransfer();[...auswahl.files].forEach((x,j)=>{if(j!==i)neu.items.add(x);});auswahl=neu;herkunft.splice(i,1);fehler.textContent='';zeichne();input.focus();});
        li.append(info,weg); liste.appendChild(li);
      });
      input.files=auswahl.files;
      z.classList.toggle('hat-dateien',auswahl.files.length>0);
      const zahl=z.querySelector('.ablage-zahl');
      if(zahl) zahl.textContent=z.classList.contains('ist-beschaeftigt')?wort+' werden vorbereitet …':auswahl.files.length?auswahl.files.length+' von '+max+' '+wort+' ausgewählt':'';
      zeigeGesamt(form);
    };
    const verarbeite=async dateien=>{
      const probleme=[], neue=[];
      for(const f of dateien){
        const kennung=f.name+'|'+f.size, grenze=istBild(f)?SEITE.maxFotoMB:SEITE.maxDokumentMB;
        if(!passt(f,input.accept)){probleme.push(f.name+' hat ein Format, das hier nicht passt.');continue;}
        if(f.size>grenze*1048576){probleme.push(f.name+' ist größer als '+grenze+' MB.');continue;}
        if(herkunft.includes(kennung)||neue.some(n=>n.kennung===kennung))continue;
        if(auswahl.files.length+neue.length>=max){probleme.push('Höchstens '+max+' '+wort+': '+f.name+' wurde nicht hinzugefügt.');continue;}
        neue.push({f,kennung});
      }
      if(neue.length){
        z.classList.add('ist-beschaeftigt'); zeichne();
        for(const {f,kennung} of neue){auswahl.items.add(await verkleinere(f,kante,0.78));herkunft.push(kennung);}
        z.classList.remove('ist-beschaeftigt');
      }
      fehler.textContent=probleme.join(' ');
      zeichne();
    };
    const hinzu=dateien=>{const liste=[...dateien];kette=kette.then(()=>verarbeite(liste));return kette;};
    input.addEventListener('change',()=>hinzu(input.files));
    ['dragenter','dragover'].forEach(t=>z.addEventListener(t,e=>{e.preventDefault();z.classList.add('ist-drueber');}));
    ['dragleave','drop'].forEach(t=>z.addEventListener(t,()=>z.classList.remove('ist-drueber')));
    z.addEventListener('drop',e=>{e.preventDefault();hinzu(e.dataTransfer.files);});
  });

  // Gemeinsame Formular-Logik
  function pruefe(bereich,fehler){
    const form=bereich.closest('form');
    if(bereich.querySelector('.ablage.ist-beschaeftigt')){fehler.textContent='Einen Moment bitte, Ihre Fotos werden noch vorbereitet.';return false;}
    if(bereich.querySelector('.ablage')&&gesamtZuGross(form)){fehler.textContent='Ihre Dateien sind zusammen zu groß zum Senden. Bitte entfernen Sie einige Dateien.';return false;}
    for(const f of bereich.querySelectorAll('[required]')){
      f.removeAttribute('aria-invalid');
      if(!f.checkValidity()){
        f.setAttribute('aria-invalid','true');
        fehler.textContent= f.type==='checkbox' ? 'Bitte bestätigen Sie die Einwilligung zur Verarbeitung Ihrer Angaben.'
          : f.type==='email' ? 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' : 'Bitte geben Sie Ihren Namen ein.';
        f.focus(); return false;
      }
    }
    fehler.textContent=''; return true;
  }
  function zusammenfassung(form){
    const zeilen=[form.dataset.titel,''];
    form.querySelectorAll('fieldset[data-label], textarea[data-label], input[data-label]').forEach(el=>{
      let wert='';
      if(el.tagName==='FIELDSET') wert=[...el.querySelectorAll('input:checked')].map(x=>x.value).join(', ');
      else if(el.type==='file') wert=[...el.files].map(f=>f.name).join(', ');
      else wert=el.value.trim();
      if(wert) zeilen.push(el.dataset.label+': '+wert);
    });
    return zeilen.join('\n');
  }
  function danke(panel,form,name,perMail){
    const fertig=panel.querySelector('.fb-fertig'), h=fertig.querySelector('h3');
    const mitDateien=[...form.querySelectorAll('input[type="file"]')].some(i=>i.files.length);
    form.hidden=true; fertig.hidden=false;
    if(perMail){
      h.textContent='Fast geschafft'+(name?', '+name:'')+'!';
      fertig.querySelector('[data-fertig-text]').textContent= mitDateien
        ? 'Ihr E-Mail-Programm öffnet sich mit Ihren Angaben. Bitte hängen Sie dort Ihre Fotos und Unterlagen an und senden Sie die E-Mail ab. Dann melde ich mich bei Ihnen.'
        : 'Ihr E-Mail-Programm öffnet sich mit Ihren Angaben. Bitte senden Sie die E-Mail dort ab. Dann melde ich mich bei Ihnen.';
      fertig.querySelector('[data-mail-hilfe]').hidden=false;
    }else{
      h.textContent=form.dataset.gesendet+'. Danke'+(name?', '+name:'')+'!';
    }
    h.focus(); panel.scrollIntoView({block:'start'});
  }
  // Alle Angaben für den Versand: Mehrfachauswahl als ein Wert, Dateien einzeln als foto-1, foto-2 …
  function formularDaten(form,text,betreff){
    const daten=new FormData(), werte=new Map(), extra=['form-name','subject','zusammenfassung'];
    daten.append('form-name',form.getAttribute('name')); daten.append('subject',betreff); daten.append('zusammenfassung',text);
    for(const el of form.elements){
      if(!el.name||el.disabled||extra.includes(el.name)||['file','submit','button'].includes(el.type))continue;
      if((el.type==='checkbox'||el.type==='radio')&&!el.checked)continue;
      if(!werte.has(el.name))werte.set(el.name,[]);
      if(el.value!=='')werte.get(el.name).push(el.value);
    }
    werte.forEach((v,k)=>daten.append(k,v.join(', ')));
    form.querySelectorAll('.ablage input[type="file"][data-feld]').forEach(i=>[...i.files].forEach((f,n)=>daten.append(i.dataset.feld+'-'+(n+1),f,f.name)));
    return daten;
  }
  function schicke(ziel,daten,fortschritt){
    return new Promise((ok,nein)=>{
      const x=new XMLHttpRequest(); x.open('POST',ziel); x.timeout=90000; x.setRequestHeader('X-Requested-With','XMLHttpRequest');
      if(fortschritt)x.upload.onprogress=e=>{if(e.lengthComputable)fortschritt(e.loaded/e.total);};
      x.onload=()=>x.status>=200&&x.status<300?ok():nein(new Error('Status '+x.status));
      x.onerror=()=>nein(new Error('Netzwerk')); x.ontimeout=()=>nein(new Error('Zeitüberschreitung'));
      x.send(daten);
    });
  }
  function perMail(form){
    const panel=form.closest('.bogen'), name=form.elements.namedItem('name').value.trim();
    const text=zusammenfassung(form), betreff=form.dataset.betreff+': '+name;
    panel._text=text;
    window.location.href='mailto:'+SEITE.email+'?subject='+encodeURIComponent(betreff)+'&body='+encodeURIComponent(text);
    danke(panel,form,name,true);
  }
  async function senden(form){
    const panel=form.closest('.bogen'), fehler=form.querySelector('.fb-fehler'), knopfSenden=form.querySelector('[type="submit"]');
    const ausweg=form.querySelector('.fb-ausweg'), name=form.elements.namedItem('name').value.trim();
    if(form.elements.namedItem('_gotcha').value){danke(panel,form,name,false);return;}
    if(!SEITE.formularZiel){perMail(form);return;}
    if(form.querySelector('.ablage.ist-beschaeftigt')){fehler.textContent='Einen Moment bitte, Ihre Fotos werden noch vorbereitet.';return;}
    if(gesamtZuGross(form)){fehler.textContent='Ihre Dateien sind zusammen zu groß zum Senden. Bitte gehen Sie zurück und entfernen Sie einige Dateien.';return;}
    const text=zusammenfassung(form), betreff=form.dataset.betreff+': '+name;
    const alt=knopfSenden.textContent; knopfSenden.disabled=true; knopfSenden.textContent='Wird gesendet …'; fehler.textContent=''; if(ausweg)ausweg.hidden=true;
    try{
      const daten=formularDaten(form,text,betreff);
      const mitDateien=[...daten.values()].some(v=>v instanceof File);
      await schicke(SEITE.formularZiel, mitDateien?daten:new URLSearchParams(daten),
        mitDateien?(p=>{knopfSenden.textContent='Wird gesendet … '+Math.min(99,Math.round(p*100))+' %';}):null);
      danke(panel,form,name,false);
    }catch(err){
      fehler.textContent='Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es noch einmal oder senden Sie Ihre Angaben per E-Mail.';
      if(ausweg)ausweg.hidden=false;
      knopfSenden.disabled=false; knopfSenden.textContent=alt;
    }
  }
  document.querySelectorAll('[data-per-mail]').forEach(k=>k.addEventListener('click',()=>perMail(k.closest('form'))));
  document.querySelectorAll('[data-kopieren]').forEach(k=>k.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(k.closest('.bogen')._text||'');k.textContent='Angaben kopiert';}
    catch(e){k.textContent='Kopieren nicht möglich';}
  }));

  // Formulare in Schritten
  document.querySelectorAll('form.stufen').forEach(form=>{
    const schritte=[...form.querySelectorAll('.fb-schritt')], marken=[...form.querySelectorAll('.fb-schritte li')];
    const status=form.querySelector('.fb-status'), fehler=form.querySelector('.fb-fehler');
    const zurueck=form.querySelector('[data-zurueck]'), weiter=form.querySelector('[data-weiter]'), absenden=form.querySelector('[data-absenden]');
    let aktuell=0;
    const zeige=(i,fokus)=>{
      aktuell=i;
      schritte.forEach((s,n)=>s.hidden=n!==i);
      marken.forEach((m,n)=>{m.classList.toggle('ist-aktiv',n===i);m.classList.toggle('ist-fertig',n<i);});
      status.textContent='Schritt '+(i+1)+' von '+schritte.length+': '+marken[i].textContent;
      zurueck.hidden=i===0; weiter.hidden=i===schritte.length-1; absenden.hidden=i!==schritte.length-1;
      fehler.textContent='';
      if(fokus){schritte[i].querySelector('h3').focus({preventScroll:true});form.closest('.bogen').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
    };
    weiter.addEventListener('click',()=>{if(pruefe(schritte[aktuell],fehler))zeige(aktuell+1,true);});
    zurueck.addEventListener('click',()=>zeige(aktuell-1,true));
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!pruefe(schritte[aktuell],fehler))return;
      if(aktuell<schritte.length-1)zeige(aktuell+1,true); else senden(form);
    });
    const zuruecksetzen=e=>{const t=e.target;if(t.getAttribute&&t.getAttribute('aria-invalid')==='true'&&t.checkValidity()){t.removeAttribute('aria-invalid');fehler.textContent='';}};
    form.addEventListener('input',zuruecksetzen); form.addEventListener('change',zuruecksetzen);
    zeige(0,false);
  });
  // Untermenüs im Hauptmenü
  const punkte=[...document.querySelectorAll('.hat-menue')];
  const zu=p=>{p.classList.remove('ist-offen');p.querySelector('.navi-knopf').setAttribute('aria-expanded','false');};
  punkte.forEach(p=>{
    const k=p.querySelector('.navi-knopf');
    k.addEventListener('click',()=>{const offen=!p.classList.contains('ist-offen');punkte.forEach(x=>{if(x!==p)zu(x);});p.classList.toggle('ist-offen',offen);k.setAttribute('aria-expanded',offen);});
    p.addEventListener('keydown',e=>{if(e.key==='Escape'&&p.classList.contains('ist-offen')){zu(p);k.focus();e.stopPropagation();}});
    p.addEventListener('focusout',e=>{if(!p.contains(e.relatedTarget)&&matchMedia('(min-width: 961px)').matches)zu(p);});
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.hat-menue'))punkte.forEach(zu);});

  // Partner mit Siegel
  if(typeof PARTNER!=='undefined'){
    const neu=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
    const sicher=u=>typeof u==='string'&&/^https:\/\//.test(u);
    const aussen=(cls,text,url,name)=>{const a=neu('a',cls,text);a.href=url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',text+(name?': '+name:'')+' (öffnet eine neue Seite)');return a;};
    const SIEGEL_MINI='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.5" fill="#0B1F3A" stroke="#C9A24A" stroke-width="1.5"/><circle cx="12" cy="12" r="8" fill="none" stroke="#C9A24A" stroke-width=".6"/><path d="M8 12.3l2.6 2.6L16.2 9.3" fill="none" stroke="#E6CB85" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.querySelectorAll('.partnerliste').forEach(box=>{
      const art=box.dataset.art, eintraege=PARTNER[art]||[], leer=box.parentElement.querySelector('.partner-leer');
      if(!eintraege.length){box.hidden=true;if(leer)leer.hidden=false;return;}
      eintraege.forEach(p=>{
        const k=neu('article','partner-karte');
        k.classList.add('ist-siegelpartner');
        const marke=neu('p','siegel-marke'); marke.innerHTML=SIEGEL_MINI; marke.appendChild(neu('span',null,'Siegelpartner')); k.appendChild(marke);
        k.appendChild(neu('h3',null,p.name||''));
        if(p.ort)k.appendChild(neu('p','partner-ort',p.ort));
        if(p.text)k.appendChild(neu('p','partner-text',p.text));
        if(p.offenlegung)k.appendChild(neu('p','partner-offenlegung',p.offenlegung));
        const akt=neu('div','partner-aktionen');
        if(sicher(p.rechner))akt.appendChild(aussen('btn btn-dark',p.rechnerText||'Zum Angebotsrechner',p.rechner,p.name));
        if(sicher(p.web))akt.appendChild(aussen('mehr',p.webText||'Website',p.web,p.name));
        if(akt.children.length)k.appendChild(akt);
        box.appendChild(k);
      });
    });
    // Übersicht aller Siegelpartner (Siegel-Charta)
    const sp=document.querySelector('.sp-liste');
    if(sp){
      const arten=[['gutachter','Gutachter','gutachter.html#siegelpartner'],['versicherung','Versicherung','versicherung.html'],['hersteller','Hersteller','hersteller.html'],['yachthaefen','Yachthafen','yachthaefen.html']];
      arten.forEach(([art,titel,seite])=>(PARTNER[art]||[]).forEach(p=>{
        const li=neu('li','sp-eintrag');
        li.appendChild(neu('span','sp-art',titel));
        const n=neu('a','sp-name',p.name||''); n.href=seite; li.appendChild(n);
        if(p.ort)li.appendChild(neu('span','sp-ort',p.ort));
        if(sicher(p.rechner))li.appendChild(aussen('sp-rechner',p.rechnerText||'Zum Angebotsrechner',p.rechner,p.name));
        sp.appendChild(li);
      }));
      const bereich=sp.closest('.siegelpartner'); if(bereich)bereich.hidden=!sp.children.length;
    }
  }
  // Leitsätze auf der Startseite
  const ls=document.querySelector('.leitsaetze');
  if(ls){
    // Ausgeblendete Leitsätze (z. B. data-siegel) überspringen und die Marken neu durchzählen
    const sichtbar=e=>getComputedStyle(e).display!=='none';
    const saetze=[...ls.querySelectorAll('.leitsatz')].filter(sichtbar), marken=[...ls.querySelectorAll('.ls-marke')].filter(sichtbar);
    marken.forEach((m,k)=>m.setAttribute('aria-label',m.getAttribute('aria-label').replace(/^Leitsatz \d+/,'Leitsatz '+(k+1))));
    const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches, DAUER=6000;
    ls.style.setProperty('--ls-dauer',DAUER+'ms');
    // läuft von selbst; solange Maus oder Tastatur darauf ist, pausiert er und läuft danach an derselben Stelle weiter
    let i=0, uhr=null, schwebt=false, rest=DAUER, start=0; const gestoppt=ruhig;
    const anhalten=()=>{
      if(uhr){clearTimeout(uhr);uhr=null;rest=Math.max(0,rest-(performance.now()-start));}
      ls.classList.add('pausiert');
    };
    const weiter=()=>{
      if(gestoppt||schwebt||uhr)return;
      ls.classList.remove('pausiert'); start=performance.now(); uhr=setTimeout(()=>zeige(i+1),rest);
    };
    const neuStarten=()=>{
      clearTimeout(uhr); uhr=null; rest=DAUER; ls.classList.remove('laeuft');
      if(gestoppt)return;
      void ls.offsetWidth; ls.classList.add('laeuft');
      if(schwebt){ls.classList.add('pausiert');return;}
      weiter();
    };
    const zeige=n=>{
      const alt=i; i=(n+saetze.length)%saetze.length;
      saetze.forEach((s,k)=>{
        s.classList.toggle('ist-aktiv',k===i); s.classList.toggle('ist-weg',k===alt&&k!==i);
        if(k===i){s.removeAttribute('aria-hidden');s.removeAttribute('tabindex');}else{s.setAttribute('aria-hidden','true');s.tabIndex=-1;}
      });
      marken.forEach((m,k)=>{if(k===i)m.setAttribute('aria-current','true');else m.removeAttribute('aria-current');m.classList.toggle('ist-fertig',k<i);});
      neuStarten();
    };
    marken.forEach((m,k)=>m.addEventListener('click',()=>zeige(k)));
    ls.addEventListener('mouseenter',()=>{schwebt=true;anhalten();});
    ls.addEventListener('mouseleave',()=>{schwebt=false;weiter();});
    ls.addEventListener('focusin',()=>{schwebt=true;anhalten();});
    ls.addEventListener('focusout',e=>{if(!ls.contains(e.relatedTarget)){schwebt=false;weiter();}});
    let wisch=null;
    const buehne=ls.querySelector('.ls-buehne');
    buehne.addEventListener('pointerdown',e=>{wisch={x:e.clientX,y:e.clientY};});
    let gewischt=false;
    buehne.addEventListener('pointerup',e=>{if(!wisch)return;const dx=e.clientX-wisch.x,dy=e.clientY-wisch.y;wisch=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){gewischt=true;zeige(i+(dx>0?-1:1));}});
    buehne.addEventListener('click',e=>{if(gewischt){e.preventDefault();gewischt=false;}},true);
    buehne.addEventListener('dragstart',e=>e.preventDefault());
    zeige(0);
  }
})();
