/* Comportements communs : navigation, interactions, animations et traduction. */

const CONTACT="zita@exemple.com";
const P=[
{t:"Prévision de la demande",c:"Data science",d:"Modèle de séries temporelles pour anticiper les ventes d’un réseau de magasins.",s:["Python","Prophet","XGBoost"],r:["Erreur MAPE réduite de 31 %","Tableau de bord de suivi hebdomadaire"]},
{t:"Assistant de recherche documentaire",c:"IA générative",d:"Chatbot qui répond à partir d’une base de documents internes, avec citation des sources.",s:["LLM","RAG","FastAPI"],r:["Réponses sourcées","Temps de recherche divisé par 4"]},
{t:"Détection de défauts par vision",c:"Vision",d:"Classification d’images de pièces industrielles pour repérer les anomalies.",s:["PyTorch","CNN","OpenCV"],r:["94 % de précision","Inférence en moins de 50 ms"]},
{t:"Pipeline MLOps de bout en bout",c:"MLOps",d:"Entraînement, suivi et déploiement automatisés d’un modèle de scoring.",s:["Docker","MLflow","GitHub Actions"],r:["Déploiement en un clic","Suivi de dérive des données"]},
{t:"Analyse de sentiments des avis clients",c:"NLP",d:"Classification d’avis en français et en anglais pour suivre la satisfaction.",s:["Transformers","Hugging Face","spaCy"],r:["Score F1 de 0,89","Alertes automatiques sur les pics négatifs"]},
{t:"Moteur de recommandation",c:"Data science",d:"Suggestions personnalisées à partir de l’historique de navigation.",s:["Filtrage collaboratif","Python","Spark"],r:["12 % de clics en plus sur les suggestions","Mise à jour quotidienne des profils"]},
{t:"Segmentation de clientèle",c:"Data science",d:"Regroupement des clients par comportement d’achat, comme dans la démo de l’accueil.",s:["k-means","scikit-learn","Plotly"],r:["Cinq segments exploitables","Adoptée par l’équipe marketing"]}];
const S={"Langages":[["Python",95],["SQL",88],["R",65]],"Machine learning":[["scikit-learn",92],["PyTorch",82],["NLP & LLM",80]],"Données & MLOps":[["Pandas / Spark",85],["Docker",78],["MLflow",74],["Cloud (AWS / GCP)",70]],"Restitution":[["Plotly / Matplotlib",88],["Streamlit",80],["Power BI / Tableau",72],["Présentation orale",85]]};
const T=[["Ingénieure IA & Data Science","2025 à aujourd’hui, poste actuel","Conception de modèles de prédiction et de génération de texte, mise en production et suivi de leurs performances. Encadrement de stagiaires."],["Data scientist junior","2023 à 2025, expérience","Analyse exploratoire, modèles de scoring et tableaux de bord pour les équipes métier."],["Stage en data science","2022, expérience","Nettoyage de données, premiers modèles prédictifs et présentation des résultats à la direction."],["Master en intelligence artificielle","2021 à 2023, formation","Apprentissage automatique, statistiques, traitement du langage et vision par ordinateur."],["Licence en mathématiques et informatique","2018 à 2021, formation","Algèbre, probabilités, algorithmique et programmation."]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* routing */
const pages=["accueil","apropos","projets","competences","parcours","services","actualite","contact"];
const PAGE_FILES={"accueil":"accueil.html","apropos":"About.html","projets":"projets.html","competences":"competences.html","parcours":"parcours.html","services":"services.html","actualite":"actualite.html","contact":"contact.html"};
function route(){let h=location.hash.slice(1);if(!pages.includes(h)){const file=decodeURIComponent(location.pathname.split("/").pop()||"index.html").toLowerCase();h=pages.find(p=>PAGE_FILES[p].toLowerCase()===file)||(file==="index.html"?"accueil":"accueil")}
pages.forEach(p=>{const s=document.getElementById(p);s.hidden=p!==h;if(p===h){s.classList.remove('in');void s.offsetWidth;s.classList.add('in');observe(s)}});
$$("#nav a").forEach(a=>a.getAttribute("href").toLowerCase()===PAGE_FILES[h].toLowerCase()?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
if(h==="competences")drawSk();if(h==="accueil")resize();window.scrollTo(0,0)}
addEventListener("hashchange",route);
/* theme */
const TH=[['light','Clair','#f2f3f8','#5b3df5'],['dark','Sombre','#10122a','#8f7bff'],['emeraude','Émeraude','#eef6f1','#0b8f5f'],['rose','Rose','#fbf1f4','#c2255c'],['ocean','Océan','#07151f','#38bdf8'],['onyx','Onyx et or','#0c0b0a','#d9b875'],['fuchsia','Rose nuit','#1a0a16','#ff4fa3']];
function setTh(id,save){const r=document.documentElement;r.classList.add('tt');r.dataset.theme=id;setTimeout(()=>r.classList.remove('tt'),700);[...$('#sw').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===id));try{draw()}catch(e){}if(save)try{localStorage.setItem('zth',id)}catch(e){}}
TH.forEach(([id,n,a,b])=>{const x=document.createElement('button');x.type='button';x.dataset.t=id;x.title=n;x.setAttribute('aria-label','Thème '+n);x.style.background=`linear-gradient(135deg,${a} 50%,${b} 50%)`;x.onclick=()=>setTh(id,1);$('#sw').append(x)});
let st=null;try{st=localStorage.getItem('zth')}catch(e){}
setTh(TH.some(t=>t[0]===st)?st:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
/* chips helper */
function chips(box,items,cb){box.innerHTML="";items.forEach((x,i)=>{const b=document.createElement("button");b.className="chip";b.type="button";b.textContent=x;b.setAttribute("aria-pressed",i===0);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute("aria-pressed",c===b));cb(x)};box.append(b)})}
/* projects */
function showP(f){const g=$("#pg");g.innerHTML="";P.filter(p=>f==="Tous"||p.c===f).forEach(p=>{const b=document.createElement("button");b.className="card";b.setAttribute("aria-expanded","false");
b.innerHTML=`<span class="tag"></span><h3></h3><p></p><div class="more"><b>Outils</b><p class="st"></p><b>Résultats</b><ul></ul></div>`;
b.querySelector(".tag").textContent=p.c;b.querySelector("h3").textContent=p.t;b.querySelector("p").textContent=p.d;b.querySelector(".st").textContent=p.s.join(", ");
p.r.forEach(r=>{const l=document.createElement("li");l.textContent=r;b.querySelector("ul").append(l)});
b.onclick=()=>b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");g.append(b)})}
chips($("#pf"),["Tous",...new Set(P.map(p=>p.c))],showP);showP("Tous");
/* skills */
let cat=Object.keys(S)[0];
function drawSk(){const g=$("#sg");g.innerHTML="";S[cat].forEach(([n,v])=>{const r=document.createElement("div");r.className="r";r.innerHTML=`<span></span><div class="trk"><i></i></div><small>${v} %</small>`;r.firstChild.textContent=n;g.append(r);requestAnimationFrame(()=>requestAnimationFrame(()=>r.querySelector("i").style.width=v+"%"))})}
chips($("#sf"),Object.keys(S),c=>{cat=c;drawSk()});
/* timeline */
T.forEach(([a,b,c])=>{const l=document.createElement("li");l.innerHTML="<b></b><span></span><p style='margin:.2rem 0 0'></p>";l.querySelector("b").textContent=a;l.querySelector("span").textContent=b;l.querySelector("p").textContent=c;$("#tl").append(l)});
/* contact */
$("#cf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
const body=`${f.get("m")}\n\n${f.get("n")} (${f.get("e")})`;
location.href=`mailto:${CONTACT}?subject=${encodeURIComponent("Portfolio : "+f.get("o"))}&body=${encodeURIComponent(body)}`;
$("#msg").textContent="Votre application e-mail s’ouvre avec le message prêt à envoyer."};
/* k-means demo */
const cv=$("#cv"),cx=cv.getContext("2d");let W=0,H=0,pts=[],cen=[],K=3,timer=null,it=0;
function rnd(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function gen(){pts=[];const n=3;for(let b=0;b<n;b++){const mx=.2+Math.random()*.6,my=.2+Math.random()*.6;for(let i=0;i<50;i++)pts.push({x:mx+rnd()*.06,y:my+rnd()*.09,c:-1})}init()}
function init(){K=+$("#k").value;$("#kv").textContent=K;cen=[];for(let i=0;i<K;i++){const p=pts[Math.floor(Math.random()*pts.length)];cen.push({x:p.x,y:p.y})}it=0;clearInterval(timer);timer=setInterval(step,450)}
function step(){let moved=false;pts.forEach(p=>{let b=0,bd=1e9;cen.forEach((c,i)=>{const d=(c.x-p.x)**2+(c.y-p.y)**2;if(d<bd){bd=d;b=i}});if(p.c!==b){p.c=b;moved=true}});
cen.forEach((c,i)=>{const m=pts.filter(p=>p.c===i);if(m.length){c.x=m.reduce((s,p)=>s+p.x,0)/m.length;c.y=m.reduce((s,p)=>s+p.y,0)/m.length}});
it++;draw();$("#info").textContent=moved?`Itération ${it} : les groupes se réajustent…`:`Convergence atteinte après ${it} itérations, avec ${pts.length} points.`;if(!moved)clearInterval(timer)}
function draw(){if(!W)return;const cs=getComputedStyle(document.documentElement);cx.clearRect(0,0,W,H);
pts.forEach(p=>{cx.fillStyle=p.c<0?cs.getPropertyValue("--mut"):cs.getPropertyValue("--c"+p.c);cx.beginPath();cx.arc(p.x*W,p.y*H,4.5,0,7);cx.fill()});
cen.forEach((c,i)=>{cx.strokeStyle=cs.getPropertyValue("--ink");cx.fillStyle=cs.getPropertyValue("--c"+i);cx.lineWidth=2.5;cx.beginPath();cx.rect(c.x*W-8,c.y*H-8,16,16);cx.fill();cx.stroke()})}
function resize(){const r=cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);draw()}
cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect();pts.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,c:-1});clearInterval(timer);timer=setInterval(step,450)});
$("#k").oninput=init;$("#reset").onclick=gen;addEventListener("resize",resize);
/* à propos */
const M=[["Cadrer","Je définis avec les équipes la question métier, la mesure du succès et les contraintes.","Livrable : note de cadrage et indicateur cible."],["Explorer","J’audite la qualité des données, je repère les biais et les valeurs manquantes.","Livrable : rapport d’exploration."],["Modéliser","Je pars d’une base simple, puis j’ajoute de la complexité seulement si le gain est mesuré.","Livrable : modèles comparés."],["Évaluer","Je valide sur des données jamais vues, avec des métriques adaptées et une analyse des erreurs.","Livrable : fiche de performance."],["Déployer et surveiller","Je mets en production, je suis la dérive et je réentraîne quand c’est nécessaire.","Livrable : service en production et alertes."]];
function stp(n){const m=M.find(x=>x[0]===n);$("#stx").innerHTML=`<h4>${m[0]}</h4><p style="margin:.2rem 0">${m[1]}</p><p style="margin:.2rem 0;color:var(--mut)">${m[2]}</p>`}
chips($("#stp"),M.map(m=>m[0]),stp);stp("Cadrer");
[["Rigueur","Chaque résultat est reproductible : données versionnées, code testé, choix documentés."],["Clarté","Un modèle utile est un modèle que les équipes comprennent et peuvent discuter."],["Responsabilité","Je cherche les biais, je protège les données personnelles et je garde l’humain dans la boucle."],["Utilité","Je commence par le problème à résoudre, pas par la technologie à utiliser."]].forEach(([a,b])=>{const d=document.createElement("div");d.className="card static";d.innerHTML="<h3></h3><p></p>";d.querySelector("h3").textContent=a;d.querySelector("p").textContent=b;$("#vals").append(d)});
/* actualité */
const N=[
{d:"2026-12-10",c:"Articles",m:5,t:"Pourquoi un modèle précis n’est pas toujours un bon modèle",x:"La précision seule peut masquer des erreurs coûteuses.",b:"Sur des données déséquilibrées, un modèle peut afficher 98 % de précision et rater tous les cas importants. Je présente trois métriques à regarder en priorité, et comment les expliquer à des équipes non techniques."},
{d:"2026-11-22",c:"Conférences",m:3,t:"Intervention : l’IA responsable en entreprise",x:"Retour sur ma présentation devant des responsables métier.",b:"J’ai abordé la traçabilité des données, la détection des biais et la place de l’humain dans la décision. Les échanges ont montré un besoin fort de règles simples et partagées."},
{d:"2026-10-30",c:"Publications",m:6,t:"Détection d’anomalies visuelles : méthodes comparées",x:"Étude sur la détection de défauts avec peu d’exemples étiquetés.",b:"Je compare des réseaux supervisés et des approches non supervisées sur des images industrielles. Les méthodes non supervisées donnent de bons résultats quand les défauts sont rares."},
{d:"2026-10-05",c:"Veille",m:4,t:"Agents et LLM : ce que je retiens de l’année",x:"Les usages qui tiennent en production, et ceux qui restent fragiles.",b:"Les agents sont utiles pour des tâches bornées avec des outils bien définis. Je recommande de mesurer systématiquement les erreurs avant d’élargir le périmètre."},
{d:"2026-09-14",c:"Articles",m:7,t:"Mettre un modèle en production : la checklist",x:"Douze points à vérifier avant le premier déploiement.",b:"Versionnage des données, tests de non-régression, surveillance de la dérive, plan de retour arrière. Une liste courte qui évite la plupart des mauvaises surprises."},
{d:"2026-08-02",c:"Conférences",m:3,t:"Atelier : premiers pas avec le MLOps",x:"Une demi-journée pour automatiser l’entraînement d’un modèle.",b:"Les participants ont construit un pipeline complet avec suivi des expériences et déploiement conteneurisé, à partir d’un jeu de données simple."},
{d:"2026-07-11",c:"Veille",m:3,t:"Trois outils open source à suivre",x:"Des outils qui simplifient l’évaluation et le suivi des modèles.",b:"Je teste des bibliothèques d’évaluation de LLM, de suivi d’expériences et de validation de données, et je partage ce qui fonctionne dans mes projets."},
{d:"2026-06-20",c:"Publications",m:8,t:"Prévision de la demande : quelles méthodes choisir ?",x:"Comparatif entre modèles statistiques et apprentissage automatique.",b:"Sur des séries courtes, les modèles statistiques restent très compétitifs. L’apprentissage automatique prend l’avantage dès que l’on dispose de variables externes riches."}];
const fd=d=>new Date(d).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
function nItem(n){const a=document.createElement("article");a.className="nw";
a.innerHTML=`<div class="meta"><span>${fd(n.d)}</span><span class="tag">${n.c}</span><span>${n.m} min de lecture</span></div><h3>${n.t}</h3><p>${n.x}</p><p class="body">${n.b}</p><button class="lk" type="button" aria-expanded="false">Lire la suite</button>`;
const b=a.querySelector("button");b.onclick=()=>{const o=a.classList.toggle("open");b.setAttribute("aria-expanded",o);b.textContent=o?"Réduire":"Lire la suite"};return a}
let nc="Toutes",nq="";
function showN(){const l=N.filter(n=>(nc==="Toutes"||n.c===nc)&&(n.t+n.x+n.b).toLowerCase().includes(nq));const box=$("#nl");box.innerHTML="";l.forEach(n=>box.append(nItem(n)));$("#nn").textContent=l.length?`${l.length} publication${l.length>1?"s":""}`:"Aucun résultat. Essayez un autre mot-clé ou une autre catégorie."}
$("#nf").innerHTML=`<div class="feat"><span class="tag">À la une, ${fd(N[0].d)}</span><h3>${N[0].t}</h3><p>${N[0].b}</p></div>`;
chips($("#nc"),["Toutes",...new Set(N.map(n=>n.c))],c=>{nc=c;showN()});
$("#nq").oninput=e=>{nq=e.target.value.toLowerCase();showN()};showN();
$("#nlf").onsubmit=e=>{e.preventDefault();location.href=`mailto:${CONTACT}?subject=${encodeURIComponent("Abonnement à la veille")}&body=${encodeURIComponent("Merci de m’ajouter à la veille : "+new FormData(e.target).get("e"))}`;$("#nm").textContent="Votre application e-mail s’ouvre pour confirmer l’abonnement."};
/* accueil enrichi */
$("#accueil").insertAdjacentHTML("beforeend",`<h2 style="margin-top:3.5rem">Ce que je fais</h2><div class="grid" style="margin-top:1rem">${[["Modéliser","Prédiction, classification, recommandation : je choisis le modèle le plus simple qui répond au besoin."],["Industrialiser","Pipelines reproductibles, API, suivi des performances et de la dérive des données."],["Expliquer","Visualisations et restitutions claires pour que les équipes décident avec confiance."]].map(([a,b])=>`<div class="card static"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div><h2 style="margin-top:3.5rem">Dernières actualités</h2><div id="hn" style="margin-top:.5rem"></div><p><a class="btn alt" href="${PAGE_FILES.actualite}">Toutes les actualités</a></p><div class="feat" style="margin-top:3rem"><h3>Un projet de données à lancer ?</h3><p>Décrivez-moi votre besoin : nous verrons ensemble si l’IA est la bonne réponse et comment la mettre en place.</p><a class="btn" style="background:var(--bg);color:var(--ink)" href="${PAGE_FILES.contact}">Discuter de votre besoin</a></div>`);
N.slice(0,3).forEach(n=>$("#hn").append(nItem(n)));
/* compétences enrichies */
$("#competences").insertAdjacentHTML("beforeend",`<div class="two"><div><h3 class="sec" style="margin-top:0">Certifications</h3><ul class="plain"><li>Certification cloud, données et machine learning</li><li>Spécialisation en apprentissage profond</li><li>Formation en éthique et gouvernance de l’IA</li></ul></div><div><h3 class="sec" style="margin-top:0">En cours d’apprentissage</h3><ul class="plain"><li>Agents LLM et évaluation automatique</li><li>Apprentissage fédéré</li><li>Optimisation de modèles pour l’embarqué</li></ul></div></div>`);
/* contact enrichi */
$("#contact").insertAdjacentHTML("beforeend",`<div class="two"><div><h3 class="sec" style="margin-top:0">Coordonnées</h3><p>E-mail : <a href="mailto:${CONTACT}">${CONTACT}</a></p><p>LinkedIn : <a href="https://www.linkedin.com" rel="noopener">profil professionnel</a></p><p>GitHub : <a href="https://github.com" rel="noopener">dépôts de code</a></p><p>Disponibilité : ouverte aux missions et collaborations, réponse sous 48 heures.</p></div><div><h3 class="sec" style="margin-top:0">Questions fréquentes</h3><details><summary>Sur quels projets travaillez-vous ?</summary><p>Prévision, NLP, vision par ordinateur, IA générative et mise en production de modèles.</p></details><details><summary>Travaillez-vous à distance ?</summary><p>Oui, en télétravail ou en mode hybride selon le projet.</p></details><details><summary>Comment démarre une collaboration ?</summary><p>Par un échange de 30 minutes pour cadrer le besoin, suivi d’une proposition écrite.</p></details></div></div>`);
/* mouvement */
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el){const to=+el.dataset.to;if(rm){el.textContent=to;return}const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1800,1);el.textContent=Math.round(to*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);if(e.target.dataset.to)count(e.target)}}),{threshold:.12});
function observe(r){r.querySelectorAll('.rv,[data-to]').forEach((el,i)=>{if(!el.classList.contains('on')){el.style.setProperty('--i',i%6);io.observe(el)}})}
addEventListener('scroll',()=>{$('#pb').style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
const h1=$('.hero h1');h1.innerHTML=h1.textContent.split(' ').map((w,i)=>`<span class='w' style='--d:${i*110}ms'>${w}</span>`).join(' ');
const lux=(h,b)=>`<div class='lux'><h3 style='font-size:clamp(1.6rem,4vw,2.4rem);max-width:24ch;margin-bottom:1.5rem'>${h}</h3>${b}</div>`;
const kpi=a=>`<div class='kp'>${a.map(([n,l,s=''])=>`<div><b class='big'><span data-to='${n}'>0</span>${s}</b><span>${l}</span></div>`).join('')}</div>`;
const tags=a=>`<div class='chips'>${a.map(x=>`<span class='chip hv'>${x}</span>`).join('')}</div>`;
const cards=a=>`<div class='grid'>${a.map(([t,p])=>`<div class='card static'><i class='ln'></i><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`;
const TK=['Python','PyTorch','TensorFlow','scikit-learn','SQL','Spark','Docker','Kubernetes','MLflow','Airflow','FastAPI','Hugging Face','LangChain','Power BI','Plotly','AWS','GCP','Git'];
/* accueil */
$('.stats').insertAdjacentHTML('afterend',`<div class='mq' aria-hidden='true'><div>${[...TK,...TK].map(x=>`<span>${x}</span>`).join('')}</div></div>`+lux('Quelques repères',kpi([[42,'projets livrés','+'],[12,'modèles en production'],[25,'articles et interventions','+'],[98,'% de clients qui reviennent']])));
const TS=[['Zita a transformé nos données dispersées en un modèle que toute l’équipe utilise chaque semaine.','Directrice des opérations, société de distribution'],['Rigoureuse et pédagogue : elle explique chaque choix et laisse une documentation exemplaire.','Responsable data, entreprise industrielle'],['Un prototype en quatre semaines, puis une mise en production sans accroc.','Chef de produit, start-up fintech']];
$('#accueil .feat').insertAdjacentHTML('beforebegin',lux('Ce que disent mes clients',`<blockquote class='q' id='tq' aria-live='polite' style='margin:0'></blockquote><p id='tc' style='margin:.8rem 0 1.2rem'></p><div class='dots' id='td'></div>`));
let ti=0,tt;function tsw(i){ti=i;const q=$('#tq');q.classList.add('o');setTimeout(()=>{q.textContent='“'+TS[i][0]+'”';$('#tc').textContent=TS[i][1];q.classList.remove('o');[...$('#td').children].forEach((d,j)=>d.setAttribute('aria-pressed',j===i))},350);clearInterval(tt);tt=setInterval(()=>tsw((ti+1)%TS.length),7000)}
TS.forEach((_,i)=>{const b=document.createElement('button');b.className='dot';b.setAttribute('aria-label','Témoignage '+(i+1));b.onclick=()=>tsw(i);$('#td').append(b)});tsw(0);
/* à propos */
$('#apropos').insertAdjacentHTML('beforeend',lux('« Un bon modèle est un modèle que l’on peut expliquer à quelqu’un qui n’a jamais ouvert un notebook. »','<p>Ma conviction de travail, depuis mes premiers projets.</p>')+`<h3 class='sec'>Une journée type</h3><ol class='tl'>${[['9 h','Point d’équipe','Je fais le point sur les expériences en cours et les blocages.'],['10 h','Travail de fond','Exploration des données, entraînement et analyse des erreurs.'],['14 h','Échanges avec les métiers','Je présente les résultats et je recueille les retours.'],['16 h','Documentation et revue de code','Chaque décision est écrite pour que le travail soit reproductible.'],['17 h 30','Veille','Chaque semaine, je lis des articles et je teste de nouveaux outils.']].map(([a,b,c])=>`<li><b>${b}</b><span>${a}</span><p style='margin:.2rem 0 0'>${c}</p></li>`).join('')}</ol><h3 class='sec'>En dehors des données</h3>`+cards([['Mentorat','J’accompagne des étudiantes et étudiants qui se lancent dans la data.'],['Open source','Je partage des outils et des notebooks documentés avec la communauté.'],['Écriture','J’écris sur mes projets pour clarifier mes idées et aider les autres.']]));
/* projets */
$('#projets').insertAdjacentHTML('beforeend',lux('Étude de cas : prévoir la demande de 120 magasins',kpi([[31,'% d’erreur en moins'],[120,'magasins couverts'],[14,'jours d’horizon de prévision'],[3,'mois du cadrage au déploiement']])+`<div style='margin-top:2rem'>${cards([['Le problème','Des ruptures et des surstocks coûteux, avec des prévisions faites à la main.'],['Mon approche','Modèles combinés, variables météo et calendrier, validation sur plusieurs saisons.'],['Le résultat','Prévisions mises à jour chaque nuit, tableau de bord partagé et alertes sur les écarts.']])}</div>`));
/* compétences */
$('#competences').insertAdjacentHTML('beforeend',`<h3 class='sec'>Outils au quotidien</h3>`+tags(TK)+`<h3 class='sec'>Ma façon de travailler</h3>`+cards([['Reproductibilité','Code versionné, environnements figés, expériences tracées.'],['Évaluation honnête','Jeux de test isolés, métriques adaptées, analyse des erreurs.'],['Documentation','Chaque projet livre une fiche modèle et un guide d’utilisation.']]));
/* parcours */
$('#parcours').insertAdjacentHTML('beforeend',lux('Réalisations marquantes',kpi([[5,'ans d’expérience','+'],[3,'équipes encadrées'],[7,'conférences données'],[2,'publications']])+`<ul class='plain' style='margin-top:1.5rem'><li>Prix du meilleur projet de fin d’études en IA</li><li>Mentore dans un programme de reconversion vers la data</li><li>Membre d’une communauté open source de machine learning</li></ul>`));
/* services */
[['Audit de données','Évaluation de la qualité, des biais et du potentiel de vos données avant tout investissement.'],['Prototype de modèle','Preuve de concept mesurable en quelques semaines, avec métriques et plan de passage à l’échelle.'],['Mise en production','Pipelines, API, supervision et réentraînement automatisés.'],['Formation d’équipe','Ateliers pratiques en machine learning, MLOps et IA générative.']].forEach(([t,p])=>$('#svc').insertAdjacentHTML('beforeend',`<div class='card static'><i class='ln'></i><h3>${t}</h3><p>${p}</p></div>`));
[['Échange de cadrage','30 minutes','Nous définissons le besoin, les données disponibles et le critère de réussite.'],['Proposition écrite','Sous 3 jours','Périmètre, calendrier et budget, sans jargon.'],['Réalisation par étapes','Points réguliers','Vous voyez les résultats à chaque étape et vous pouvez réorienter le projet.'],['Livraison et transfert','Fin de mission','Code, documentation et formation pour que votre équipe soit autonome.']].forEach(([a,b,c])=>$('#stl').insertAdjacentHTML('beforeend',`<li><b>${a}</b><span>${b}</span><p style='margin:.2rem 0 0'>${c}</p></li>`));
$('#fmt').innerHTML=[['Audit','1 à 2 semaines','Savoir si votre projet est faisable.',['Revue des données','Rapport de faisabilité','Feuille de route'],0],['Mission','6 à 12 semaines','Du prototype au modèle déployé.',['Prototype puis production','Documentation complète','Transfert de compétences'],1],['Accompagnement','Sur la durée','Garder vos modèles fiables.',['Suivi des performances','Évolutions régulières','Point mensuel avec l’équipe'],0]].map(([a,t,d,l,h])=>`<div class='card static${h?' hot':''}'><span class='tag'>${t}</span><h3>${a}</h3><p>${d}</p><ul class='plain'>${l.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>Sur devis</b></p></div>`).join('');
$('#fq').innerHTML=[['Quelle taille de données faut-il ?','Moins que vous ne le pensez : l’audit sert justement à le vérifier.'],['Mes données restent-elles confidentielles ?','Oui. Je travaille dans votre environnement ou sous accord de confidentialité.'],['Combien coûte une mission ?','Cela dépend du périmètre. Le devis est gratuit et détaillé.'],['Puis-je rester autonome après la mission ?','C’est l’objectif : la documentation et la formation sont incluses.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
/* actualité */
N.push({d:'2026-05-18',c:'Articles',m:4,t:'Documenter un modèle : la fiche que j’utilise',x:'Un modèle sans documentation devient vite une boîte noire.',b:'Objectif, données d’entraînement, limites connues, métriques et consignes d’usage : une page suffit à éviter la plupart des malentendus.'},{d:'2026-04-09',c:'Conférences',m:3,t:'Table ronde : former la prochaine génération',x:'Comment apprendre la data science par la pratique.',b:'J’ai partagé mon expérience de mentore : des projets réels, des revues de code et le droit à l’erreur sont les meilleurs leviers.'},{d:'2026-03-01',c:'Veille',m:3,t:'Trimestre en revue : lectures et découvertes',x:'Les articles et outils qui ont changé ma pratique.',b:'Évaluation des modèles de langage, jeux de données synthétiques et nouvelles façons de surveiller les modèles en production.'});
N.sort((a,b)=>b.d.localeCompare(a.d));showN();
/* portrait */
const PORT="<svg viewBox='0 0 300 360' preserveAspectRatio='xMaxYMid meet' role='img' aria-label='Portrait illustré de Zita'><defs><linearGradient id='pgrad' x1='0' y1='0' x2='1' y2='1'><stop offset='0' style='stop-color:var(--acc)'/><stop offset='1' style='stop-color:#1a1230'/></linearGradient></defs><rect width='300' height='360' fill='url(#pgrad)'/><circle cx='150' cy='150' r='100' fill='#fff' opacity='.1'/><path d='M30 360c0-62 50-95 120-95s120 33 120 95z' fill='#181c3a'/><path d='M118 262l32 52 32-52z' fill='#f2f3f8'/><rect x='132' y='215' width='36' height='55' rx='14' fill='#7a4a2e'/><circle cx='150' cy='128' r='78' fill='#1a1020'/><ellipse cx='150' cy='150' rx='50' ry='60' fill='#8a5a3c'/><path d='M98 128c6-40 48-52 76-36 18 6 26 22 28 36-18-14-40-20-64-18-18 2-30 8-40 18z' fill='#1a1020'/><circle cx='132' cy='152' r='4.5' fill='#1a1020'/><circle cx='168' cy='152' r='4.5' fill='#1a1020'/><path d='M134 180c10 10 22 10 32 0' stroke='#1a1020' stroke-width='3.5' fill='none' stroke-linecap='round'/><circle cx='100' cy='172' r='5' fill='#c9a45c'/><circle cx='200' cy='172' r='5' fill='#c9a45c'/></svg>";
const L=document.createElement('div'),CT=document.createElement('div');CT.className='cta';$$('#accueil>a.btn').forEach(a=>CT.append(a));L.append(h1,$('.lead'),CT);
const ft=document.createElement('figure');ft.className='pt';ft.style.margin='0';
ft.innerHTML=`<div class='ph' id='ph'>${PORT}</div><span class='bd b1'>IA</span><span class='bd b2'>Data</span><span class='bd b3'>ML</span><button class='btn alt' type='button' id='up'>Ajouter ma photo</button><input type='file' accept='image/*' id='fi' hidden>`;
const hh=document.createElement('div');hh.className='hh';hh.append(L,ft);$('#accueil').prepend(hh);
const setPh=u=>{$('#ph').innerHTML=`<img src='${u}' alt='Portrait de Zita SAMBA SABU' style='width:100%;height:100%;object-fit:cover;display:block'>`};
try{const s=localStorage.getItem('zph');if(s)setPh(s)}catch(e){}
$('#up').onclick=()=>$('#fi').click();
$('#fi').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const s=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',.85);setPh(u);try{localStorage.setItem('zph',u)}catch(x){}};im.src=URL.createObjectURL(f)};
/* toile d’araignée */
const cvw=document.createElement('canvas');cvw.id='web';cvw.setAttribute('aria-hidden','true');document.body.prepend(cvw);
const wx=cvw.getContext('2d');let ww,wh,webs=[],mx=-999,my=-999,sv=0,ly=scrollY;
function mkWeb(cx,cy,R,a0,a1){const n=[];for(let r=1;r<=8;r++){const row=[];for(let k=0;k<=9;k++){const a=a0+(a1-a0)*k/9,d=R*r/8;row.push({bx:cx+Math.cos(a)*d,by:cy+Math.sin(a)*d,ox:0,oy:0})}n.push(row)}return{cx,cy,n}}
function rs(){const d=devicePixelRatio||1;ww=innerWidth;wh=innerHeight;cvw.width=ww*d;cvw.height=wh*d;wx.setTransform(d,0,0,d,0,0);const R=Math.max(180,Math.min(520,Math.min(ww,wh)*.7));webs=[mkWeb(ww,0,R,Math.PI/2,Math.PI),mkWeb(0,wh,R,1.5*Math.PI,2*Math.PI)];dw()}
function dw(){wx.clearRect(0,0,ww,wh);sv+=((scrollY-ly)-sv)*.15;ly=scrollY;const cs=getComputedStyle(document.documentElement);wx.strokeStyle=cs.getPropertyValue('--mut');wx.lineWidth=1.2;wx.globalAlpha=.5;
webs.forEach(w=>{const sg=w===webs[0]?1:-1;wx.save();wx.translate(w.cx,w.cy);wx.rotate(sg*(Math.sin(scrollY*.003)*.2+sv*.006));const sc=1+Math.min(Math.abs(sv),60)*.004;wx.scale(sc,sc);wx.translate(-w.cx,-w.cy);w.n.forEach(row=>row.forEach(p=>{const dx=p.bx-mx,dy=p.by-my,d=Math.hypot(dx,dy),f=Math.max(0,1-d/230);const t=performance.now()/1000,s=Math.hypot(p.bx-w.cx,p.by-w.cy)/55*(1+.7*Math.sin(t*.5)),kv=Math.max(-60,Math.min(60,sv));p.ox+=(dx/(d||1)*f*48+Math.sin(t*1.8+p.bx*.012+p.by*.01+scrollY*.004)*s*3.2-p.ox)*.1;p.oy+=(dy/(d||1)*f*48+Math.cos(t*1.5+p.by*.012-p.bx*.008)*s*2.6-kv*s*.45-p.oy)*.1}));
for(let k=0;k<=9;k++){wx.beginPath();wx.moveTo(w.cx,w.cy);w.n.forEach(row=>{const p=row[k];wx.lineTo(p.bx+p.ox,p.by+p.oy)});wx.stroke()}
w.n.forEach(row=>{wx.beginPath();row.forEach((p,k)=>{const x=p.bx+p.ox,y=p.by+p.oy;if(!k){wx.moveTo(x,y)}else{const q=row[k-1],qx=q.bx+q.ox,qy=q.by+q.oy,cx2=(x+qx)/2,cy2=(y+qy)/2;wx.quadraticCurveTo(cx2+(w.cx-cx2)*.14,cy2+(w.cy-cy2)*.14,x,y)}});wx.stroke()});
const T=performance.now()/1000;wx.shadowColor='#d9b875';
for(let k=0;k<=9;k++){const u=(T*.2+scrollY*.0008+k*.37)%1,[x,y]=pos(w,k,u);wx.globalAlpha=.95*Math.sin(Math.PI*u);wx.shadowBlur=10;wx.fillStyle='#d9b875';wx.beginPath();wx.arc(x,y,2.4,0,7);wx.fill()}
for(let r=2;r<8;r+=2)for(let k=1;k<9;k+=2){const p=w.n[r][k];wx.globalAlpha=.3+.4*Math.sin(T*2.2+k*1.7+r);wx.shadowBlur=6;wx.fillStyle='#c9a45c';wx.beginPath();wx.arc(p.bx+p.ox,p.by+p.oy,2,0,7);wx.fill()}
wx.shadowBlur=0;if(w===webs[0]){const pr=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)),q=Math.min(.95,.12+pr*.83+.04*Math.sin(T*2)),[x,y]=pos(w,4,q),[x2,y2]=pos(w,4,Math.min(.999,q+.02));wx.globalAlpha=1;spider(x,y,T,Math.atan2(y2-y,x2-x)+(sv<-.5?Math.PI:0)+Math.PI/2,cs.getPropertyValue('--ink'))}
wx.globalAlpha=.5;wx.restore()})}
function pos(w,k,u){const ri=Math.min(7,Math.floor(u*8)),fr=u*8-ri,a=w.n[ri][k],b=ri?w.n[ri-1][k]:{bx:w.cx,by:w.cy,ox:0,oy:0};return[b.bx+b.ox+(a.bx+a.ox-b.bx-b.ox)*fr,b.by+b.oy+(a.by+a.oy-b.by-b.oy)*fr]}
function spider(x,y,T,dir,col){wx.save();wx.translate(x,y);wx.rotate(dir);wx.scale(1.5,1.5);wx.strokeStyle=wx.fillStyle=col;wx.lineWidth=1.3;for(let i=0;i<4;i++)for(const s of[-1,1]){const a=Math.sin(T*8+i*1.6)*.35;wx.beginPath();wx.moveTo(0,(i-1.5)*2.2);wx.quadraticCurveTo(s*8,(i-1.5)*5-4+a*6,s*13,(i-1.5)*7+a*10);wx.stroke()}wx.beginPath();wx.ellipse(0,3,4.5,6.5,0,0,7);wx.fill();wx.beginPath();wx.arc(0,-5,3.2,0,7);wx.fill();wx.restore()}
function lp(){dw();requestAnimationFrame(lp)}
addEventListener('resize',rs);rs();
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(rm)return;const p=$('#ph');if(p)p.style.transform=`rotateY(${(e.clientX/innerWidth-.5)*14}deg) rotateX(${-(e.clientY/innerHeight-.5)*10}deg)`});
document.addEventListener('pointerleave',()=>{mx=my=-999});
if(!rm)lp();
/* jeux */
const rec=k=>{try{return +localStorage.getItem('zb'+k)||0}catch(e){return 0}};
const upd=(k,s,low)=>{let b=rec(k);if(!b||(low?s<b:s>b)){b=s;try{localStorage.setItem('zb'+k,b)}catch(e){}}return b};
const gk={l:0,r:0};
addEventListener('keydown',e=>{const d=e.key==='ArrowLeft'?'l':e.key==='ArrowRight'?'r':0,c=$('#gc');if(d&&c&&c.offsetParent){e.preventDefault();gk[d]=1}});
addEventListener('keyup',e=>{if(e.key==='ArrowLeft')gk.l=0;if(e.key==='ArrowRight')gk.r=0});
function gCatch(box){
box.innerHTML=`<canvas id='gc' width='640' height='380' style='width:100%;height:auto;border-radius:12px;background:rgba(255,255,255,.06);touch-action:none;cursor:none;display:block' role='img' aria-label='Zone de jeu Data Catcher'></canvas><p id='gi' style='min-height:1.6rem'>Record : ${rec('c')} points</p><button class='btn' id='gs' type='button'>Jouer</button>`;
const c=$('#gc'),x=c.getContext('2d');let run=0,px=320;
const mv=e=>{const r=c.getBoundingClientRect();px=(e.clientX-r.left)/r.width*640};c.onpointermove=mv;c.onpointerdown=mv;
function go(id){let sc=0,lv=3,it=[],sp=1,L=performance.now();(function f(t){if(id!==run||!c.offsetParent)return;const dt=Math.min(40,t-L)/16.7;L=t;
if(gk.l)px-=9*dt;if(gk.r)px+=9*dt;px=Math.max(40,Math.min(600,px));
if(Math.random()<.035*sp*dt)it.push({x:20+Math.random()*600,y:-10,b:Math.random()<.28,g:Math.random()<.06});sp+=.0004*dt;
const cs=getComputedStyle(document.documentElement),ok=cs.getPropertyValue('--c1'),bad=cs.getPropertyValue('--c4');
x.clearRect(0,0,640,380);x.fillStyle=cs.getPropertyValue('--acc');x.beginPath();x.roundRect(px-40,356,80,12,6);x.fill();
it=it.filter(i=>{i.y+=(2.2+sp*1.1)*dt;if(i.y>346&&i.y<372&&Math.abs(i.x-px)<46){if(i.b)lv--;else sc+=i.g?50:10;return false}return i.y<400});
it.forEach(i=>{x.fillStyle=i.b?bad:i.g?'#d9b875':ok;if(i.b)x.fillRect(i.x-9,i.y-9,18,18);else{x.beginPath();x.arc(i.x,i.y,i.g?11:9,0,7);x.fill()}});
x.fillStyle='#fff';x.font='600 16px sans-serif';x.fillText('Score '+sc+'    Vies '+'♥'.repeat(Math.max(0,lv)),14,24);
if(lv<=0){run=0;$('#gi').textContent=`Partie terminée : ${sc} points. Record : ${upd('c',sc)} points.`;return}
requestAnimationFrame(f)})(L)}
$('#gs').onclick=()=>{$('#gs').textContent='Rejouer';$('#gi').textContent='Allez-y ! Cercles = données propres, carrés = données corrompues, or = bonus.';go(++run)}}
function gAnom(box){
box.innerHTML=`<div style='display:flex;justify-content:space-between;font-weight:600;max-width:420px;margin:auto'><span id='as'>Niveau 1</span><span id='at'>30 s</span></div><div id='ag' style='display:grid;gap:6px;max-width:420px;margin:.8rem auto'></div><p id='gi' style='min-height:1.6rem'>Record : niveau ${rec('a')||'aucun'}</p><button class='btn' id='gs' type='button'>Jouer</button>`;
let lvl=0,tm=0,iv;
function rd(){const n=Math.min(7,2+Math.ceil((lvl+1)/2)),h=Math.random()*360,d=Math.max(3,18-lvl*1.3),o=Math.floor(Math.random()*n*n),g=$('#ag');g.style.gridTemplateColumns=`repeat(${n},1fr)`;g.innerHTML='';for(let i=0;i<n*n;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Carré '+(i+1));b.style.cssText=`aspect-ratio:1;border:0;border-radius:8px;cursor:pointer;background:hsl(${h} 65% ${i===o?58+d:58}%)`;b.onclick=()=>{if(i===o){lvl++;$('#as').textContent='Niveau '+(lvl+1);rd()}else{tm=Math.max(0,tm-3);g.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:200})}};g.append(b)}}
$('#gs').onclick=()=>{clearInterval(iv);lvl=0;tm=30;$('#as').textContent='Niveau 1';$('#gi').textContent='Cliquez sur le carré à la teinte différente.';rd();$('#gs').textContent='Rejouer';iv=setInterval(()=>{const a=$('#at');if(!a||!a.offsetParent){clearInterval(iv);return}tm-=.1;if(tm<=0){clearInterval(iv);a.textContent='0 s';$('#ag').innerHTML='';$('#gi').textContent=`Temps écoulé : niveau ${lvl+1} atteint. Record : niveau ${upd('a',lvl+1)}.`}else a.textContent=Math.ceil(tm)+' s'},100)}}
function gMem(box){
const T6=['Python','SQL','Docker','PyTorch','Spark','MLflow'];
box.innerHTML=`<p id='gi' style='min-height:1.6rem'>Record : ${rec('m')?rec('m')+' coups':'aucun'}</p><div id='mg' style='display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:460px;margin:0 auto 1rem'></div><button class='btn' id='gs' type='button'>Nouvelle partie</button>`;
function nw(){const d=[...T6,...T6].sort(()=>Math.random()-.5),g=$('#mg');let a=null,lock=0,mv=0,ok=0;g.innerHTML='';$('#gi').textContent='0 coup';
d.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='mc';b.innerHTML='<span>?</span>';b.onclick=()=>{if(lock||b.classList.contains('o'))return;b.classList.add('o');b.firstChild.textContent=v;if(!a){a=b;return}mv++;$('#gi').textContent=mv+' coups';if(a.firstChild.textContent===v){a.classList.add('d');b.classList.add('d');a=null;if(++ok===6)$('#gi').textContent=`Bravo ! ${mv} coups. Record : ${upd('m',mv,1)} coups.`}else{lock=1;const p=a;a=null;setTimeout(()=>{[p,b].forEach(z=>{z.classList.remove('o');z.firstChild.textContent='?'});lock=0},800)}};g.append(b)})}
$('#gs').onclick=nw;nw()}
const GM=[['Data Catcher',gCatch,'Inspiré de mon pipeline de nettoyage : attrapez les données propres, évitez celles qui sont corrompues. Souris, doigt ou flèches.'],['Chasse à l’anomalie',gAnom,'Inspiré de ma détection de défauts par vision : trouvez le carré à la teinte différente. Une erreur coûte 3 secondes.'],['Mémoire des outils',gMem,'Retrouvez les paires d’outils de ma stack en un minimum de coups.']];
$('#projets .lux').insertAdjacentHTML('beforebegin',lux('Salle de jeux',`<p id='gd' style='margin-top:-.8rem;max-width:60ch'></p><div class='chips' id='gt'></div><div id='gb'></div>`));
function gGrad(box){
box.innerHTML=`<canvas id='gc2' width='640' height='260' style='width:100%;height:auto;border-radius:12px;background:rgba(255,255,255,.06);display:block' role='img' aria-label='Courbe de perte et bille'></canvas><div style='display:flex;gap:.8rem;flex-wrap:wrap;align-items:center;margin:.8rem 0'><label style='display:flex;gap:.5rem;align-items:center;font-weight:600'>Taux d’apprentissage <input id='glr' type='range' min='.05' max='3' step='.05' value='.5' style='accent-color:#d9b875;padding:0'><output id='glo'>0.50</output></label><button class='btn' id='gst' type='button'>Un pas</button><button class='btn alt' id='gau' type='button' style='color:#fff;border-color:#fff'>Lancer</button><button class='btn alt' id='grs' type='button' style='color:#fff;border-color:#fff'>Recommencer</button></div><p id='gi' style='min-height:1.6rem'></p>`;
const F=[x=>(x-6)**2/8,x=>(x-6)**2/12+1.3*Math.sin(1.4*x),x=>(x-6.5)**2/15+1.8*Math.sin(1.8*x)];
let lv=0,xx=1,steps=0,done=0,fm=0,am=6,tmr;const f=x=>F[lv](x),df=x=>(f(x+1e-3)-f(x-1e-3))/2e-3;
function draw(){const c=$('#gc2');if(!c)return;const x=c.getContext('2d'),cs=getComputedStyle(document.documentElement),sy=v=>Math.max(8,Math.min(252,190-v*34));x.clearRect(0,0,640,260);x.setLineDash([6,6]);x.strokeStyle='rgba(255,255,255,.3)';x.beginPath();x.moveTo(am*64,0);x.lineTo(am*64,260);x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.font='600 13px sans-serif';x.fillText('cible',am*64+6,18);x.strokeStyle='#d9b875';x.lineWidth=2.5;x.beginPath();for(let u=0;u<=10;u+=.05){u?x.lineTo(u*64,sy(f(u))):x.moveTo(0,sy(f(0)))}x.stroke();x.fillStyle=cs.getPropertyValue('--c1');x.beginPath();x.arc(Math.max(0,Math.min(640,xx*64)),sy(f(xx))-9,9,0,7);x.fill()}
function reset(){clearInterval(tmr);if(!$('#gc2'))return;xx=.5+Math.random();steps=0;done=0;let m=1e9;for(let u=0;u<=10;u+=.01){const v=f(u);if(v<m){m=v;am=u}}fm=m;$('#gi').textContent=`Niveau ${lv+1}/3 : amenez la bille au point le plus bas (la cible).`;draw()}
function step(){if(done)return;xx-=+$('#glr').value*df(xx);steps++;
if(!isFinite(xx)||xx<0||xx>10){done=1;$('#gi').textContent=`Divergence après ${steps} pas : le taux est trop élevé. Recommencez.`}
else if(f(xx)-fm<.12){done=1;const b=upd('g'+lv,steps,1);$('#gi').textContent=`Réussi en ${steps} pas ! Record du niveau : ${b} pas.`+(lv<2?' Niveau suivant dans un instant…':' Bravo, les 3 niveaux sont terminés !');if(lv<2)setTimeout(()=>{lv++;reset()},2200)}
else if(Math.abs(df(xx))<.01){done=1;$('#gi').textContent='Bloqué dans un minimum local. Essayez un autre taux d’apprentissage.'}
else if(steps>=60){done=1;$('#gi').textContent='Trop de pas (60 maximum). Augmentez le taux, sans diverger.'}
else $('#gi').textContent=`Pas ${steps}, perte ${f(xx).toFixed(2)}`;draw()}
$('#glr').oninput=e=>$('#glo').textContent=(+e.target.value).toFixed(2);$('#gst').onclick=step;
$('#gau').onclick=()=>{clearInterval(tmr);tmr=setInterval(()=>{const c=$('#gc2');if(!c||!c.offsetParent||done){clearInterval(tmr);return}step()},350)};
$('#grs').onclick=reset;reset()}
function gQuiz(box){
const Q=[['Quel phénomène décrit un modèle qui apprend par cœur ses données d’entraînement ?','Le surapprentissage','Le sous-apprentissage','La régularisation','Il est excellent sur l’entraînement mais échoue sur de nouvelles données.'],['Quelle mesure choisir quand une classe est très rare ?','Le score F1','L’exactitude seule','Le nombre de lignes','L’exactitude peut être élevée même si la classe rare est ignorée.'],['À quoi sert un jeu de test ?','Évaluer le modèle sur des données jamais vues','Entraîner le modèle plus vite','Nettoyer les données','Il donne une estimation honnête de la performance réelle.'],['Que fait l’algorithme k-means ?','Il regroupe des points sans étiquettes','Il prédit un prix','Il traduit du texte','C’est un apprentissage non supervisé, comme dans la démo de l’accueil.'],['Que provoque un taux d’apprentissage trop élevé ?','Une divergence','Une convergence parfaite','Un jeu de données plus propre','Les pas sont trop grands : on dépasse le minimum et la perte explose.'],['Que surveille-t-on après un déploiement ?','La dérive des données','La couleur de l’interface','Le nombre de commits','Quand les données changent, le modèle peut perdre en fiabilité.']];
let i=0,s=0;
function show(){const q=Q[i];box.innerHTML=`<div style='height:6px;background:rgba(255,255,255,.15);border-radius:9px;overflow:hidden'><i style='display:block;height:100%;width:${i/Q.length*100}%;background:#d9b875'></i></div><h4 style='margin:1rem 0 .6rem;color:#fff;font-size:1.2rem'>Question ${i+1}/${Q.length} : ${q[0]}</h4><div id='qo' style='display:grid;gap:.5rem;max-width:560px'></div><p id='gi' style='min-height:1.6rem'></p><button class='btn' id='gs' type='button' style='display:none'>Suivant</button>`;
[q[1],q[2],q[3]].sort(()=>Math.random()-.5).forEach(o=>{const b=document.createElement('button');b.type='button';b.className='chip';b.style.textAlign='left';b.textContent=o;b.onclick=()=>{[...$('#qo').children].forEach(z=>{z.disabled=true;if(z.textContent===q[1]){z.style.background='var(--c1)';z.style.color='#08140f'}});if(o===q[1])s++;else{b.style.background='var(--c4)';b.style.color='#fff'}$('#gi').textContent=(o===q[1]?'Bonne réponse. ':'Pas tout à fait. ')+q[4];const n=$('#gs');n.style.display='';n.textContent=i<Q.length-1?'Suivant':'Voir mon score';n.onclick=()=>{i++;i<Q.length?show():end()}};$('#qo').append(b)})}
function end(){box.innerHTML=`<h4 style='color:#fff;font-size:1.4rem;margin:0 0 .4rem'>Score : ${s}/${Q.length}</h4><p>Record : ${upd('q',s)}/${Q.length}</p><button class='btn' id='gs' type='button'>Rejouer</button>`;$('#gs').onclick=()=>{i=0;s=0;show()}}
show()}
GM.push(['Descente de gradient',gGrad,'Inspiré de l’entraînement de mes modèles : réglez le taux d’apprentissage pour guider la bille vers le minimum.'],['Quiz Data & IA',gQuiz,'Six questions sur les notions clés de mes projets, avec une explication après chaque réponse.']);
const GI=[
{g:'Attraper un maximum de données propres sans toucher les données corrompues.',k:[['← →','déplacer la raquette'],['Souris ou doigt','la raquette suit']],r:['Donnée propre : +10 points','Donnée en or : +50 points','Carré corrompu attrapé : −1 vie (3 vies)','La vitesse augmente avec le temps'],l:[['var(--c1)','Donnée propre'],['var(--c4)','Donnée corrompue'],['#d9b875','Bonus']],c:'Le nettoyage de données : garder le signal et rejeter le bruit.'},
{g:'Trouver le carré à la teinte différente avant la fin des 30 secondes.',k:[['Clic','choisir un carré'],['Toucher','sur mobile']],r:['Bon carré : niveau suivant, grille plus grande, écart plus fin','Mauvais carré : −3 secondes','Score : niveau atteint'],l:[],c:'La détection d’anomalies : repérer un écart de plus en plus subtil.'},
{g:'Retrouver les 6 paires d’outils avec le moins de coups possible.',k:[['Clic','retourner une carte'],['Toucher','sur mobile']],r:['Deux cartes retournées = un coup','Une paire trouvée reste visible','Score : nombre de coups (moins = mieux)'],l:[],c:'La stack technique utilisée dans mes projets.'},
{g:'Amener la bille au point le plus bas de la courbe, appelé le minimum.',k:[['Curseur','régler le taux d’apprentissage'],['Un pas','avancer d’une étape'],['Lancer','enchaîner les pas']],r:['Taux trop faible : la bille avance trop lentement','Taux trop élevé : elle diverge et sort de la courbe','Niveaux 2 et 3 : attention aux minimums locaux','Score : nombre de pas (moins = mieux)'],l:[['var(--c1)','Bille (valeur du paramètre)'],['#d9b875','Courbe de perte']],c:'La descente de gradient, l’algorithme qui entraîne la plupart des modèles.'},
{g:'Répondre juste au maximum de questions sur 6.',k:[['Clic','choisir une réponse'],['Suivant','passer à la question suivante']],r:['Un point par bonne réponse','L’explication s’affiche après chaque réponse','Vert : la bonne réponse, rouge : votre choix s’il était faux'],l:[['var(--c1)','Bonne réponse'],['var(--c4)','Mauvaise réponse']],c:'Les notions clés de la data science et du MLOps.'}];
function pg(i){$('#gd').textContent=GM[i][2];const o=GI[i];$('#gb').innerHTML=`<details class='hwd' open><summary>Comment jouer</summary><div class='how'><div><h4>Objectif</h4><p>${o.g}</p></div><div><h4>Contrôles</h4><ul>${o.k.map(([a,d])=>`<li><kbd>${a}</kbd> ${d}</li>`).join('')}</ul></div><div><h4>Règles et score</h4><ul>${o.r.map(r=>`<li>${r}</li>`).join('')}</ul></div>${o.l.length?`<div><h4>Légende</h4>${o.l.map(([c,t])=>`<p><i class='lg' style='background:${c}'></i>${t}</p>`).join('')}</div>`:''}<div><h4>Ce que ça illustre</h4><p>${o.c}</p></div></div></details><div id='gg'></div>`;GM[i][1]($('#gg'))}
chips($('#gt'),GM.map(g=>g[0]),n=>pg(GM.findIndex(g=>g[0]===n)));pg(0);
/* bannières des pages */
const HR={apropos:['neural','Qui je suis'],projets:['cluster','Réalisations'],competences:['bars','Expertise'],parcours:['line','Trajectoire'],services:['flow','Collaborer'],actualite:['wave','Veille et publications'],contact:['orbit','Échangeons']};
const HF={
neural:(x,W,H,X0,T,ac,g1,au)=>{const L=[3,5,5,3],P=L.map((n,i)=>Array.from({length:n},(_,j)=>[X0+(W-X0-50)*i/3,H*(j+1)/(n+1)+Math.sin(T+i+j)*5]));x.lineWidth=1;for(let i=0;i<3;i++)P[i].forEach((a,j)=>P[i+1].forEach((b,k)=>{x.strokeStyle='rgba(255,255,255,.16)';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();const p=(T*.5+i*.3+j*.13+k*.07)%1;x.fillStyle=au;x.globalAlpha=Math.sin(Math.PI*p);x.beginPath();x.arc(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,2.2,0,7);x.fill();x.globalAlpha=1}));P.flat().forEach((p,n)=>{x.fillStyle=n%2?ac:g1;x.beginPath();x.arc(p[0],p[1],5+Math.sin(T*2+n)*1.5,0,7);x.fill()})},
cluster:(x,W,H,X0,T,ac,g1,au)=>{[[.25,.3,ac],[.75,.4,g1],[.45,.75,au]].forEach(([u,v,col],ci)=>{const cx=X0+(W-X0)*u,cy=H*v;x.fillStyle=col;for(let i=0;i<30;i++){const s=i*2.399+ci*5,r=12+(i*37)%46,a=s+T*.35*(1+ci*.2);x.globalAlpha=.85;x.beginPath();x.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.8,3,0,7);x.fill()}x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(cx-6,cy-6,12,12)})},
bars:(x,W,H,X0,T,ac,g1,au)=>{const n=16,bw=(W-X0-40)/n;for(let i=0;i<n;i++){const h=H*.25+H*.4*(.5+.5*Math.sin(T*1.2+i*.5));x.fillStyle=i%3?ac:g1;x.globalAlpha=.8;x.beginPath();x.roundRect(X0+i*bw,H-20-h,bw-6,h,4);x.fill()}x.globalAlpha=1;x.strokeStyle=au;x.lineWidth=2;x.beginPath();for(let i=0;i<=60;i++){const u=i/60,Y=H*.45-Math.sin(T+u*6)*H*.15-u*H*.1;i?x.lineTo(X0+u*(W-X0-40),Y):x.moveTo(X0,Y)}x.stroke()},
line:(x,W,H,X0,T,ac,g1,au)=>{const n=9,pts=Array.from({length:n},(_,i)=>[X0+(W-X0-40)*i/(n-1),H*(.8-.55*i/(n-1)+.1*Math.sin(i*2.1))]),p=Math.min(1,(T*.18)%1.3)*(n-1);x.strokeStyle=au;x.lineWidth=2.5;x.beginPath();pts.forEach((q,i)=>{if(i>p+1)return;let X=q[0],Y=q[1];if(i>p){const a=pts[i-1],f=p-i+1;X=a[0]+(q[0]-a[0])*f;Y=a[1]+(q[1]-a[1])*f}i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();pts.forEach((q,i)=>{if(i<=p){x.fillStyle=i%2?ac:g1;x.beginPath();x.arc(q[0],q[1],6,0,7);x.fill()}})},
flow:(x,W,H,X0,T,ac,g1,au)=>{const S=4,bx=i=>X0+(W-X0-70)*i/(S-1),y=H/2;x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=2;x.beginPath();x.moveTo(bx(0),y);x.lineTo(bx(S-1),y);x.stroke();for(let k=0;k<5;k++){const p=(T*.25+k/5)%1;x.fillStyle=au;x.beginPath();x.arc(bx(0)+(bx(S-1)-bx(0))*p,y,4,0,7);x.fill()}x.textAlign='center';for(let i=0;i<S;i++){x.fillStyle=i%2?ac:g1;x.beginPath();x.roundRect(bx(i)-22,y-22,44,44,10);x.fill();x.fillStyle='#fff';x.font='600 11px sans-serif';x.fillText(['Données','Modèle','API','Suivi'][i],bx(i),y+42)}},
wave:(x,W,H,X0,T,ac,g1,au)=>{[ac,g1,au].forEach((col,k)=>{x.strokeStyle=col;x.lineWidth=2;x.globalAlpha=.85;x.beginPath();for(let i=0;i<=80;i++){const u=i/80,Y=H/2+Math.sin(u*9+T*(1+k*.4)+k)*H*.2*Math.sin(u*3.14)+Math.sin(u*23+T*2)*5;i?x.lineTo(X0+u*(W-X0-30),Y):x.moveTo(X0,Y)}x.stroke()});x.globalAlpha=1},
orbit:(x,W,H,X0,T,ac,g1,au)=>{const cx=X0+(W-X0)/2,cy=H/2;[40,75,110].forEach((r,k)=>{x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,r*1.4,r*.7,0,0,7);x.stroke();for(let j=0;j<2+k;j++){const a=T*(.6-k*.15)+j*6.28/(2+k);x.fillStyle=[ac,g1,au][k];x.beginPath();x.arc(cx+Math.cos(a)*r*1.4,cy+Math.sin(a)*r*.7,5,0,7);x.fill()}});x.fillStyle=au;x.beginPath();x.arc(cx,cy,9+Math.sin(T*3)*2,0,7);x.fill()}};
const hc=[];
Object.entries(HR).forEach(([id,[m,k]])=>{const s=document.getElementById(id),h=document.createElement('div');h.className='hero2';h.innerHTML=`<canvas aria-hidden='true'></canvas><div class='ht'><span class='tag'>${k}</span></div>`;const t=h.querySelector('.ht'),h2=s.querySelector('h2'),sb=h2.nextElementSibling;t.append(h2);if(sb&&sb.classList.contains('sub'))t.append(sb);else{const p=document.createElement('p');p.className='sub';p.textContent='Ingénieure IA et data science, passionnée par des modèles clairs, fiables et utiles.';t.append(p)}s.prepend(h);hc.push({c:h.querySelector('canvas'),m})});
function hd(){const T=performance.now()/1000,cs=getComputedStyle(document.documentElement),ac=cs.getPropertyValue('--acc'),g1=cs.getPropertyValue('--c1');hc.forEach(o=>{const c=o.c;if(!c.offsetParent)return;const r=c.getBoundingClientRect(),d=devicePixelRatio||1;if(c.width!==Math.round(r.width*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);HF[o.m](x,r.width,r.height,r.width>700?r.width*.45:r.width*.2,T,ac,g1,'#d9b875')});if(!rm)requestAnimationFrame(hd)}
hd();addEventListener('hashchange',()=>{if(rm)setTimeout(hd,60)});
/* pied de page */
$('#fmq').innerHTML=[...TK,...TK].map(x=>`<span>${x}</span>`).join('');
for(let i=0;i<16;i++){const p=document.createElement('i');p.style.cssText=`--x:${Math.random()*100}%;--s:${3+Math.random()*5}px;--t:${6+Math.random()*6}s;--d:${-Math.random()*10}s`;$('#ft').append(p)}
$('#up2').onclick=()=>scrollTo({top:0,behavior:'smooth'});
/* services amélioré */
HF.flow=(x,W,H,X0,T,ac,g1,au)=>{const S=4,N=['Données','Modèle','API','Suivi'],bx=i=>X0+(W-X0-80)*i/(S-1)+10,by=i=>H/2+Math.sin(i*1.7+T*.8)*H*.12;x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<14;i++)for(let j=0;j<7;j++){x.beginPath();x.arc(X0+i*(W-X0)/13,H*.12+j*H*.126,1.4,0,7);x.fill()}
for(let i=0;i<S-1;i++){const a=[bx(i),by(i)],b=[bx(i+1),by(i+1)],m=(a[0]+b[0])/2;x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;x.beginPath();x.moveTo(a[0],a[1]);x.bezierCurveTo(m,a[1],m,b[1],b[0],b[1]);x.stroke();for(let k=0;k<3;k++){const p=(T*.3+k/3+i*.1)%1,u=1-p,X=u*u*u*a[0]+3*u*u*p*m+3*u*p*p*m+p*p*p*b[0],Y=u*u*u*a[1]+3*u*u*p*a[1]+3*u*p*p*b[1]+p*p*p*b[1];x.fillStyle=au;x.shadowColor=au;x.shadowBlur=12;x.beginPath();x.arc(X,Y,3.5,0,7);x.fill();x.shadowBlur=0}}
x.textAlign='center';for(let i=0;i<S;i++){const X=bx(i),Y=by(i),c=i%2?ac:g1,pr=(T*.5+i*.25)%1;x.strokeStyle=c;x.globalAlpha=1-pr;x.lineWidth=2;x.beginPath();x.arc(X,Y,24+pr*26,0,7);x.stroke();x.globalAlpha=1;x.fillStyle='rgba(8,10,28,.92)';x.lineWidth=3;x.beginPath();x.roundRect(X-26,Y-26,52,52,14);x.fill();x.stroke();x.fillStyle='#fff';x.font='700 16px sans-serif';x.fillText(i+1,X,Y+6);x.font='600 12px sans-serif';x.fillText(N[i],X,Y+50)}};
$('#services .ht').insertAdjacentHTML('beforeend',`<div class='cta' style='margin-top:1.2rem'><a class='btn' href="${PAGE_FILES.contact}">Demander un devis</a><a class='btn alt' href="${PAGE_FILES.contact}">Poser une question</a></div><ul class='pl'><li>Réponse sous 48 h</li><li>Devis gratuit</li><li>Données confidentielles</li></ul>`);
$('#services .hero2').insertAdjacentHTML('afterend',`<div class='gar'>${[['48 h','Délai de réponse'],['0 €','Devis détaillé gratuit'],['100 %','Données confidentielles'],['Incluse','Documentation et formation']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`);
/* pied de page amélioré */
const wv=(o)=>`<svg viewBox='0 0 1200 64' preserveAspectRatio='none'><path d='M0 32Q150 ${o} 300 32T600 32T900 32T1200 32V64H0z'/></svg>`;
$('.fw').innerHTML=wv(4)+wv(14);
$('#ft').innerHTML=`<canvas id='fcv' aria-hidden='true'></canvas><div class='fcols'><div class='fcol'><b class='fl'>Zita SAMBA SABU</b><p>Ingénieure IA & Data Science : des modèles clairs, fiables et utiles.</p><span class='av'><i></i>Disponible pour de nouvelles missions</span></div><div class='fcol'><h4>Pages</h4><a href="${PAGE_FILES.accueil}">Accueil</a><a href="${PAGE_FILES.apropos}">À propos</a><a href="${PAGE_FILES.projets}">Projets</a><a href="${PAGE_FILES.competences}">Compétences</a><a href="${PAGE_FILES.parcours}">Parcours</a></div><div class='fcol'><h4>Collaborer</h4><a href="${PAGE_FILES.services}">Services</a><a href="${PAGE_FILES.actualite}">Actualité</a><a href="${PAGE_FILES.contact}">Demander un devis</a><a href="${PAGE_FILES.contact}">Contact</a></div><div class='fcol'><h4>Me joindre</h4><a href='mailto:${CONTACT}'>${CONTACT}</a><a href='https://www.linkedin.com' rel='noopener'>LinkedIn</a><a href='https://github.com' rel='noopener'>GitHub</a></div></div><div class='mq' aria-hidden='true'><div id='fmq'></div></div><span class='gn' aria-hidden='true'>Zita SAMBA SABU</span><div class='fbar'><p class='fc'>© 2026 Zita SAMBA SABU · Ingénierie IA & Data Science</p><button class='up' type='button' id='up2' aria-label='Retour en haut'>↑</button></div>`;
$('#fmq').innerHTML=[...TK,...TK].map(x=>`<span>${x}</span>`).join('');
for(let i=0;i<20;i++){const p=document.createElement('i');p.style.cssText=`--x:${Math.random()*100}%;--s:${3+Math.random()*5}px;--t:${6+Math.random()*6}s;--d:${-Math.random()*10}s`;$('#ft').append(p)}
$('#up2').onclick=()=>scrollTo({top:0,behavior:'smooth'});
const fcv=$('#fcv'),fx=fcv.getContext('2d');let fp=[],fm=null;
function fr(){const r=$('#ft').getBoundingClientRect(),d=devicePixelRatio||1;fcv.width=r.width*d;fcv.height=r.height*d;fx.setTransform(d,0,0,d,0,0);fp=Array.from({length:Math.round(r.width/22)},()=>({x:Math.random()*r.width,y:Math.random()*r.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
function ffd(){const f=$('#ft'),r=f.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){const w=r.width,h=r.height;fx.clearRect(0,0,w,h);fx.strokeStyle=fx.fillStyle=getComputedStyle(f).color;fp.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;fx.globalAlpha=.5;fx.beginPath();fx.arc(p.x,p.y,1.8,0,7);fx.fill();for(let j=i+1;j<fp.length;j++){const q=fp[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){fx.globalAlpha=(1-d/110)*.35;fx.beginPath();fx.moveTo(p.x,p.y);fx.lineTo(q.x,q.y);fx.stroke()}}if(fm){const d=Math.hypot(p.x-fm[0],p.y-fm[1]);if(d<150){fx.globalAlpha=(1-d/150)*.6;fx.beginPath();fx.moveTo(p.x,p.y);fx.lineTo(fm[0],fm[1]);fx.stroke();p.x+=(fm[0]-p.x)*.01;p.y+=(fm[1]-p.y)*.01}}})}if(!rm)requestAnimationFrame(ffd)}
$('#ft').onpointermove=e=>{const r=$('#ft').getBoundingClientRect();fm=[e.clientX-r.left,e.clientY-r.top]};$('#ft').onpointerleave=()=>{fm=null};
addEventListener('resize',fr);addEventListener('hashchange',()=>setTimeout(fr,120));fr();ffd();
/* langue */
const DICT=`Navigation principale|Main navigation
Thème de couleurs|Color theme
Langue|Language
Accueil|Home
À propos|About
Projets|Projects
Compétences|Skills
Parcours|Background
Actualité|News
Je suis Zita SAMBA SABU, ingénieure en intelligence artificielle et data science. Je conçois des modèles fiables, de l’exploration des données jusqu’à la mise en production.|I'm Zita SAMBA SABU, an artificial intelligence and data science engineer. I build reliable models, from data exploration all the way to production.
Voir mes projets|See my projects
Me contacter|Contact me
Ajouter ma photo|Add my photo
Démo : un algorithme k-means regroupe les points en temps réel. Cliquez dans la zone pour ajouter une donnée.|Demo: a k-means algorithm groups points in real time. Click in the area to add a data point.
Groupes :|Groups:
Régénérer|Regenerate
domaines : ML, NLP, vision, MLOps|fields: ML, NLP, vision, MLOps
langage principal|main language
De bout en bout|End to end
données, modèle, déploiement|data, model, deployment
Quelques repères|Key figures
projets livrés|projects delivered
modèles en production|models in production
articles et interventions|articles and talks
% de clients qui reviennent|% of clients who come back
Ce que je fais|What I do
Modéliser|Model
Prédiction, classification, recommandation : je choisis le modèle le plus simple qui répond au besoin.|Prediction, classification, recommendation: I pick the simplest model that meets the need.
Industrialiser|Industrialize
Pipelines reproductibles, API, suivi des performances et de la dérive des données.|Reproducible pipelines, APIs, performance and data drift monitoring.
Expliquer|Explain
Visualisations et restitutions claires pour que les équipes décident avec confiance.|Clear visualizations and reports so teams can decide with confidence.
Dernières actualités|Latest news
Toutes les actualités|All news
Un projet de données à lancer ?|A data project to launch?
Décrivez-moi votre besoin : nous verrons ensemble si l’IA est la bonne réponse et comment la mettre en place.|Describe your need: we'll see together whether AI is the right answer and how to set it up.
Discuter de votre besoin|Discuss your need
Ce que disent mes clients|What my clients say
Qui je suis|Who I am
Ingénieure IA et data science, passionnée par des modèles clairs, fiables et utiles.|AI and data science engineer, passionate about clear, reliable and useful models.
Je transforme des données brutes en décisions utiles, avec des modèles que l’on peut comprendre, tester et maintenir.|I turn raw data into useful decisions, with models you can understand, test and maintain.
Ingénieure en intelligence artificielle et data science, je travaille sur tout le cycle d’un projet : comprendre le besoin, préparer les données, entraîner et évaluer les modèles, puis les déployer. Je privilégie des solutions simples, mesurées et documentées plutôt que des démonstrations impressionnantes mais fragiles.|I'm an artificial intelligence and data science engineer working across the whole project cycle: understanding the need, preparing data, training and evaluating models, then deploying them. I favor simple, measured and documented solutions over impressive but fragile demos.
J’aime aussi transmettre : ateliers, articles et accompagnement de jeunes data scientists font partie de mon quotidien.|I also love sharing knowledge: workshops, articles and mentoring young data scientists are part of my daily life.
Spécialités|Specialties
Langues|Languages
Français, anglais|French, English
Disponibilité|Availability
Missions et collaborations|Assignments and collaborations
Centres d’intérêt|Interests
IA responsable, open source, pédagogie|Responsible AI, open source, teaching
Ma méthode|My method
Cinq étapes, du besoin à la production. Choisissez une étape pour voir ce que j’y fais.|Five steps, from need to production. Pick a step to see what I do.
Cadrer|Scope
Explorer|Explore
Évaluer|Evaluate
Déployer et surveiller|Deploy and monitor
Ce qui guide mon travail|What guides my work
Rigueur|Rigor
Clarté|Clarity
Responsabilité|Responsibility
Utilité|Usefulness
Une journée type|A typical day
En dehors des données|Beyond data
Mentorat|Mentoring
Écriture|Writing
Réalisations|Achievements
Filtrez par domaine, puis ouvrez un projet pour voir le contexte, la méthode et le résultat.|Filter by field, then open a project to see the context, method and result.
Tous|All
IA générative|Generative AI
Prévision de la demande|Demand forecasting
Assistant de recherche documentaire|Document search assistant
Détection de défauts par vision|Vision-based defect detection
Pipeline MLOps de bout en bout|End-to-end MLOps pipeline
Analyse de sentiments des avis clients|Customer review sentiment analysis
Moteur de recommandation|Recommendation engine
Segmentation de clientèle|Customer segmentation
Salle de jeux|Game room
Chasse à l’anomalie|Anomaly hunt
Mémoire des outils|Tool memory
Descente de gradient|Gradient descent
Quiz Data & IA|Data & AI quiz
Comment jouer|How to play
Objectif|Goal
Contrôles|Controls
Règles et score|Rules and score
Légende|Legend
Ce que ça illustre|What it illustrates
Jouer|Play
Rejouer|Play again
Nouvelle partie|New game
Expertise|Expertise
Choisissez une catégorie pour afficher le niveau de maîtrise.|Pick a category to see the proficiency level.
Langages|Languages
Données & MLOps|Data & MLOps
Restitution|Reporting
Outils au quotidien|Daily tools
Ma façon de travailler|How I work
Reproductibilité|Reproducibility
Évaluation honnête|Honest evaluation
En cours d’apprentissage|Currently learning
Trajectoire|Journey
Formation et expériences, du plus récent au plus ancien.|Education and experience, most recent first.
Ingénieure IA & Data Science|AI & Data Science Engineer
Data scientist junior|Junior data scientist
Stage en data science|Data science internship
Master en intelligence artificielle|Master's in artificial intelligence
Licence en mathématiques et informatique|Bachelor's in mathematics and computer science
2025 à aujourd’hui, poste actuel|2025 to present, current role
Réalisations marquantes|Key achievements
ans d’expérience|years of experience
équipes encadrées|teams managed
conférences données|talks given
Collaborer|Collaborate
Je travaille avec des équipes qui veulent passer d’une idée à un modèle fiable en production. Voici comment collaborer.|I work with teams who want to go from an idea to a reliable model in production. Here is how we can work together.
Quatre façons de collaborer|Four ways to work together
Audit de données|Data audit
Prototype de modèle|Model prototype
Mise en production|Production deployment
Formation d’équipe|Team training
Une collaboration en quatre temps|A collaboration in four steps
Échange de cadrage|Scoping call
Proposition écrite|Written proposal
Réalisation par étapes|Step-by-step delivery
Livraison et transfert|Delivery and handover
Trois formats d’intervention|Three engagement formats
Accompagnement|Ongoing support
Sur devis|Quote on request
Questions sur les missions|Questions about assignments
Demander un devis|Request a quote
Poser une question|Ask a question
Réponse sous 48 h|Reply within 48 h
Devis gratuit|Free quote
Données confidentielles|Confidential data
Délai de réponse|Response time
Devis détaillé gratuit|Free detailed quote
Documentation et formation|Documentation and training
Incluse|Included
Un projet en tête ?|Got a project in mind?
Décrivez votre besoin : je vous réponds avec une proposition claire sous trois jours.|Describe your need: I'll reply with a clear proposal within three days.
Veille et publications|Insights and publications
Articles, interventions, publications et veille sur l’IA et la data science.|Articles, talks, publications and insights on AI and data science.
Toutes|All
Conférences|Talks
Veille|Insights
Rechercher un sujet|Search a topic
Recevoir la veille|Get the newsletter
Un e-mail par mois avec les nouveaux articles et les ressources que je recommande.|One email a month with new articles and recommended resources.
Adresse e-mail|Email address
S’abonner à la veille|Subscribe
Lire la suite|Read more
Réduire|Collapse
Échangeons|Let's talk
Un projet, une collaboration, une question ? Écrivez-moi.|A project, a collaboration, a question? Write to me.
Nom|Name
Motif|Reason
Proposition de projet|Project proposal
Recrutement|Recruitment
Autre question|Other question
Envoyer le message|Send message
Coordonnées|Contact details
Questions fréquentes|Frequently asked questions
Sur quels projets travaillez-vous ?|What kinds of projects do you work on?
Travaillez-vous à distance ?|Do you work remotely?
Comment démarre une collaboration ?|How does a collaboration start?
Ingénieure IA & Data Science : des modèles clairs, fiables et utiles.|AI & Data Science Engineer: clear, reliable and useful models.
Disponible pour de nouvelles missions|Available for new assignments
Me joindre|Reach me
Retour en haut|Back to top`.split('\n').reduce((m,l)=>{const i=l.indexOf('|');m[l.slice(0,i)]=l.slice(i+1);return m},{});
Object.assign(DICT,`Outils|Tools
Résultats|Results
Modèle de séries temporelles pour anticiper les ventes d’un réseau de magasins.|Time-series model to anticipate sales across a store network.
Chatbot qui répond à partir d’une base de documents internes, avec citation des sources.|Chatbot that answers from an internal document base, citing its sources.
Classification d’images de pièces industrielles pour repérer les anomalies.|Image classification of industrial parts to spot anomalies.
Entraînement, suivi et déploiement automatisés d’un modèle de scoring.|Automated training, tracking and deployment of a scoring model.
Classification d’avis en français et en anglais pour suivre la satisfaction.|Classification of French and English reviews to track satisfaction.
Suggestions personnalisées à partir de l’historique de navigation.|Personalized suggestions based on browsing history.
Regroupement des clients par comportement d’achat, comme dans la démo de l’accueil.|Grouping customers by buying behavior, as in the home page demo.
Étude de cas : prévoir la demande de 120 magasins|Case study: forecasting demand for 120 stores
% d’erreur en moins|% less error
magasins couverts|stores covered
jours d’horizon de prévision|days forecast horizon
mois du cadrage au déploiement|months from scoping to deployment
Le problème|The problem
Mon approche|My approach
Le résultat|The result
Des ruptures et des surstocks coûteux, avec des prévisions faites à la main.|Costly stockouts and overstocks, with forecasts made by hand.
Modèles combinés, variables météo et calendrier, validation sur plusieurs saisons.|Combined models, weather and calendar variables, validation across several seasons.
Prévisions mises à jour chaque nuit, tableau de bord partagé et alertes sur les écarts.|Forecasts updated every night, a shared dashboard and alerts on deviations.
Évaluation de la qualité, des biais et du potentiel de vos données avant tout investissement.|Assessment of your data's quality, biases and potential before any investment.
Preuve de concept mesurable en quelques semaines, avec métriques et plan de passage à l’échelle.|Measurable proof of concept in a few weeks, with metrics and a scale-up plan.
Pipelines, API, supervision et réentraînement automatisés.|Pipelines, APIs, monitoring and automated retraining.
Ateliers pratiques en machine learning, MLOps et IA générative.|Hands-on workshops in machine learning, MLOps and generative AI.
Nous définissons le besoin, les données disponibles et le critère de réussite.|We define the need, the available data and the success criterion.
Périmètre, calendrier et budget, sans jargon.|Scope, schedule and budget, jargon-free.
Vous voyez les résultats à chaque étape et vous pouvez réorienter le projet.|You see results at every step and can redirect the project.
Code, documentation et formation pour que votre équipe soit autonome.|Code, documentation and training so your team is self-sufficient.
Sous 3 jours|Within 3 days
Points réguliers|Regular check-ins
Fin de mission|End of assignment
1 à 2 semaines|1 to 2 weeks
6 à 12 semaines|6 to 12 weeks
Sur la durée|Ongoing
Savoir si votre projet est faisable.|Find out whether your project is feasible.
Du prototype au modèle déployé.|From prototype to deployed model.
Garder vos modèles fiables.|Keep your models reliable.
Je définis avec les équipes la question métier, la mesure du succès et les contraintes.|With teams I define the business question, the success measure and the constraints.
J’audite la qualité des données, je repère les biais et les valeurs manquantes.|I audit data quality and spot biases and missing values.
Je pars d’une base simple, puis j’ajoute de la complexité seulement si le gain est mesuré.|I start from a simple baseline, then add complexity only if the gain is measured.
Je valide sur des données jamais vues, avec des métriques adaptées et une analyse des erreurs.|I validate on unseen data, with suitable metrics and an error analysis.
Je mets en production, je suis la dérive et je réentraîne quand c’est nécessaire.|I deploy, track drift and retrain when needed.
Chaque résultat est reproductible : données versionnées, code testé, choix documentés.|Every result is reproducible: versioned data, tested code, documented choices.
Un modèle utile est un modèle que les équipes comprennent et peuvent discuter.|A useful model is one teams understand and can discuss.
Je cherche les biais, je protège les données personnelles et je garde l’humain dans la boucle.|I look for bias, protect personal data and keep humans in the loop.
Je commence par le problème à résoudre, pas par la technologie à utiliser.|I start with the problem to solve, not the technology to use.`.split('\n').reduce((m,l)=>{const i=l.indexOf('|');m[l.slice(0,i)]=l.slice(i+1);return m},{}));
let LG='fr';const orig=new WeakMap(),oat=new WeakMap(),H1={fr:'Des données qui apprennent à décider.',en:'Data that learns to decide.'};
function trN(n,l){let o=orig.get(n);if(o===undefined){o=n.nodeValue;orig.set(n,o)}const k=o.trim(),t=l==='en'&&DICT[k],v=t?o.replace(k,t):o;if(n.nodeValue!==v)n.nodeValue=v}
function walk(root,l){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement&&n.parentElement.closest('.hero h1,script,style'))continue;if(/\S/.test(n.nodeValue))trN(n,l)}
root.querySelectorAll('[aria-label],[title],[placeholder]').forEach(e=>['aria-label','title','placeholder'].forEach(a=>{if(!e.hasAttribute(a))return;let o=oat.get(e);if(!o)oat.set(e,o={});if(o[a]===undefined)o[a]=e.getAttribute(a);e.setAttribute(a,(l==='en'&&DICT[o[a]])||o[a])}))}
const mo=new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData'){orig.set(m.target,m.target.nodeValue);if(LG!=='fr')trN(m.target,LG)}else if(LG!=='fr')m.addedNodes.forEach(n=>{if(n.nodeType===3){orig.delete(n);trN(n,LG)}else if(n.nodeType===1)walk(n,LG)})});mo.takeRecords()});
mo.observe(document.body,{childList:true,subtree:true,characterData:true});
function setLang(l,save){LG=l;document.documentElement.lang=l;walk(document.body,l);h1.innerHTML=H1[l].split(' ').map((w,i)=>`<span class='w' style='--d:${i*110}ms'>${w}</span>`).join(' ');document.title=l==='en'?'Zita SAMBA SABU – AI & Data Science Engineer':'Zita SAMBA SABU – Ingénieure IA & Data Science';$$('#lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));mo.takeRecords();if(save)try{localStorage.setItem('zlg',l)}catch(e){}}
$$('#lg button').forEach(b=>b.onclick=()=>setLang(b.dataset.l,1));
let sl=null;try{sl=localStorage.getItem('zlg')}catch(e){}
if(sl==='en')setLang('en');
/* réseau de particules sur tout le site */
const psc=document.createElement('canvas');psc.id='net';psc.setAttribute('aria-hidden','true');$('#web').after(psc);
const psx=psc.getContext('2d');let psp=[],pw=0,ph=0;
function psr(){const d=devicePixelRatio||1;pw=innerWidth;ph=innerHeight;psc.width=pw*d;psc.height=ph*d;psx.setTransform(d,0,0,d,0,0);psp=Array.from({length:Math.min(90,Math.round(pw*ph/20000))},()=>({x:Math.random()*pw,y:Math.random()*ph,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}))}
function psd(){psx.clearRect(0,0,pw,ph);psx.strokeStyle=psx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--acc');psx.lineWidth=1;
psp.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>pw)p.vx*=-1;if(p.y<0||p.y>ph)p.vy*=-1;psx.globalAlpha=.55;psx.beginPath();psx.arc(p.x,p.y,2,0,7);psx.fill();
for(let j=i+1;j<psp.length;j++){const q=psp[j],dq=Math.hypot(p.x-q.x,p.y-q.y);if(dq<125){psx.globalAlpha=(1-dq/125)*.3;psx.beginPath();psx.moveTo(p.x,p.y);psx.lineTo(q.x,q.y);psx.stroke()}}
const dm=Math.hypot(p.x-mx,p.y-my);if(dm<170){psx.globalAlpha=(1-dm/170)*.7;psx.beginPath();psx.moveTo(p.x,p.y);psx.lineTo(mx,my);psx.stroke();p.x+=(mx-p.x)*.012;p.y+=(my-p.y)*.012}});
if(!rm)requestAnimationFrame(psd)}
addEventListener('resize',psr);psr();psd();
/* révélation au défilement */
document.querySelectorAll('h2,.sub,.card,.nw,.tl li,.sk .r,.facts,.step,.feat,.lab,.stats div,.kp>div,details,h3.sec,.mq,.mono').forEach(e=>e.classList.add('rv'));
gen();route();
