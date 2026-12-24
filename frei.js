/* Freigabe einer Einheit über die Schaltseite (gemeinsame Datei für alle Klassen).
   Einbau im <head> der index.html: <script src="https://bs1-et.github.io/BS1-Schaltseite/frei.js" data-standard="offen"></script>
   Reihenfolge: Server > zuletzt geladener Stand > data-standard ("offen" oder "gesperrt").
   Lehrermodus ?L1 / ?L0. Die Sperre ist nur eine Anzeige, die Repos sind öffentlich. */
(function(){
 if(location.hostname!=="bs1-et.github.io")return; /* lokal geöffnete Kopien bleiben offen */
 const STANDARD=document.currentScript.dataset.standard!=="gesperrt";
 const ID=location.pathname.split("/").filter(Boolean)[0]||"", V=ID.split("-")[0].toLowerCase(), KLASSE=V==="tfe"?"tfe1":V, TFE=KLASSE==="tfe1";
 const SP="bs1-frei-"+KLASSE, H=document.documentElement, q=location.search; let l=/[?&]L1\b/.test(q);
 try{ if(l)localStorage.setItem("bs1-lehrer","1"); if(/[?&]L0\b/.test(q))localStorage.removeItem("bs1-lehrer"); l=l||localStorage.getItem("bs1-lehrer")==="1"; }catch(e){}
 if(l)return;
 const s=document.createElement("style");
 s.textContent='html.bs1-zu body>*:not(.bs1-sperre){display:none!important}html:not(.bs1-zu) .bs1-sperre{display:none}.bs1-sperre{max-width:520px;margin:12vh auto;padding:28px;background:#fff;color:#202124;border-top:6px solid '+(TFE?"#C62828":"#1565c0")+';border-radius:12px;text-align:center;font-family:Arial,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.1)}.bs1-sperre a{color:'+(TFE?"#C62828":"#1565c0")+';font-weight:700}';
 document.head.appendChild(s);
 const setzen=m=>H.classList.toggle("bs1-zu",!(m&&typeof m[ID]==="boolean"?m[ID]:STANDARD));
 let alt=null; try{alt=JSON.parse(localStorage.getItem(SP))}catch(e){}
 setzen(alt);
 document.addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.className="bs1-sperre";
  d.innerHTML='<h1>🔒 Noch nicht freigeschaltet</h1><p>'+(TFE?"Ihre":"Deine")+' Lehrkraft öffnet diese Seite, sobald das Thema im Unterricht dran ist.</p><p><a href="https://bs1-et.github.io/'+KLASSE.toUpperCase()+'/">Zur Übersicht</a></p>';document.body.appendChild(d);});
 fetch("https://ofcxwfleflwrfcuqscdg.supabase.co/rest/v1/rpc/bs1_frei_lesen",{method:"POST",headers:{apikey:"sb_publishable_MU5yatFMkOrxqi5P4X8YJQ_RCU8BCpr","Content-Type":"application/json"},body:JSON.stringify({p_klasse:KLASSE})})
  .then(r=>{if(!r.ok)throw 0;return r.json()}).then(m=>{try{localStorage.setItem(SP,JSON.stringify(m))}catch(e){} setzen(m);}).catch(()=>{});
})();
