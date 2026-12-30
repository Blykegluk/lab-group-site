const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/docx-on47JJYH.js","assets/modeles-CCAMTqeW.js","assets/pdf-DgiaTMrn.js","assets/jspdf.es.min-ChVE6oGO.js","assets/index-B7wfRzes.js","assets/index-CNsZgx4L.css"])))=>i.map(i=>d[i]);
import{c as p,_ as d}from"./index-B7wfRzes.js";import{F as l}from"./donnees-D4QIEnrL.js";import{v,r as h,g as y,n as L}from"./modeles-CCAMTqeW.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=p("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]),w=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris"}).format(new Date);async function P(e,t,i){if(i==="docx"){const{versBlob:n}=await d(async()=>{const{versBlob:r}=await import("./docx-on47JJYH.js");return{versBlob:r}},__vite__mapDeps([0,1]));return n(e,t)}const{versPdf:s}=await d(async()=>{const{versPdf:n}=await import("./pdf-DgiaTMrn.js");return{versPdf:n}},__vite__mapDeps([2,3,4,5,1]));return s(e,t)}async function b({modele:e,salarie:t,employeur:i,saisies:s={},format:n="pdf",suite:r=""}){const _={...v(t,i),...s},a=h(e.contenu,_);if(a.manquants.length>0)return{manquants:a.manquants};const f=r?`${a.texte.trimEnd()}
${r}
`:a.texte,u=e.type_document??e.id,m=await P(f,y(u),n),c=L(u,t,w(),n),o=document.createElement("a");return o.href=URL.createObjectURL(m),o.download=c,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e4),await l({salarie_id:t.id,modele_id:e.id,modele_version:e.version,nom_fichier:c}),{blob:m,fichier:c}}const j=e=>b({...e,format:"pdf"});export{R as L,j as a,b as g,w as j};
