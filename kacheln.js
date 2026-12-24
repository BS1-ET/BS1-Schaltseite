/* Graut auf einer Startseite Kacheln gesperrter Einheiten aus (EIE13, TFE1).
   Einbau vor </body>: <script src="https://bs1-et.github.io/BS1-Schaltseite/kacheln.js" data-klasse="tfe1"></script>
   Neue, noch gesperrte Einheit: Kachel-Link mit data-frei="gesperrt" (Vorgabe, solange nichts geschaltet wurde). */
(function(){
 const KLASSE=document.currentScript.dataset.klasse, SP="bs1-frei-"+KLASSE, q=location.search; let l=/[?&]L1\b/.test(q);
 try{ if(l)localStorage.setItem("bs1-lehrer","1"); if(/[?&]L0\b/.test(q))localStorage.removeItem("bs1-lehrer"); l=l||localStorage.getItem("bs1-lehrer")==="1"; }catch(e){}
 if(l)return;
 const L=[...document.querySelectorAll('a[href^="https://bs1-et.github.io/"]')].map(a=>({a,href:a.getAttribute("href"),id:(a.getAttribute("href").match(/^https:\/\/bs1-et\.github\.io\/([^\/?#]+)\/?$/)||[])[1],los:a.querySelector(".los,.btn")})).filter(x=>x.id);
 L.forEach(x=>{if(x.los)x.text=x.los.textContent;});
 const setzen=m=>L.forEach(x=>{const zu=m&&typeof m[x.id]==="boolean"?!m[x.id]:x.a.dataset.frei==="gesperrt";if(zu)x.a.removeAttribute("href");else x.a.setAttribute("href",x.href);x.a.classList.toggle("zu",zu);if(x.los)x.los.textContent=zu?"🔒 folgt":x.text;});
 let alt=null; try{alt=JSON.parse(localStorage.getItem(SP))}catch(e){} setzen(alt);
 fetch("https://ofcxwfleflwrfcuqscdg.supabase.co/rest/v1/rpc/bs1_frei_lesen",{method:"POST",headers:{apikey:"sb_publishable_MU5yatFMkOrxqi5P4X8YJQ_RCU8BCpr","Content-Type":"application/json"},body:JSON.stringify({p_klasse:KLASSE})})
  .then(r=>{if(!r.ok)throw 0;return r.json()}).then(m=>{try{localStorage.setItem(SP,JSON.stringify(m))}catch(e){} setzen(m);}).catch(()=>{});
})();
