'use strict';
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,F=(a,b)=>Math.random()*(b-a)+a,P=a=>a[R(0,a.length-1)],C=(v,a=1,b=99)=>Math.max(a,Math.min(b,Math.round(v))),avg=a=>a.reduce((x,y)=>x+y,0)/a.length,bin=(n,p)=>{let k=0;for(let i=0;i<n;i++)if(Math.random()<p)k++;return k},sr=x=>Math.floor(x+Math.random()),$=s=>document.querySelector(s),KEY='destinyBasketSave';
const CT={France:[['Lucas','Hugo','Yanis','Malik','Tom'],['Martin','Diallo','Moreau','Kanté','Leroy'],['Lyon','Paris','Nantes','Limoges'],4],
USA:[['Jaylen','Marcus','Tyler','Isaiah','Cole'],['Johnson','Williams','Brooks','Carter','Reed'],['Chicago','Atlanta','Houston','Detroit'],5],
Espagne:[['Pau','Álvaro','Sergio','Marc','Iván'],['García','Ruiz','Navarro','Ortega','Vidal'],['Madrid','Valence','Séville','Gérone'],4],
Serbie:[['Nikola','Luka','Marko','Stefan','Vuk'],['Jovanović','Petrović','Ilić','Marković','Kostić'],['Belgrade','Novi Sad','Niš','Kragujevac'],4],
Nigeria:[['Chidi','Emeka','Tunde','Kelechi','Ayo'],['Okafor','Adeyemi','Balogun','Eze','Nwosu'],['Lagos','Abuja','Ibadan','Enugu'],2],
Canada:[['Liam','Dylan','Noah','Jordan','Ethan'],['Tremblay','Campbell','Singh','Roy','MacLeod'],['Toronto','Montréal','Calgary','Ottawa'],3],
Lituanie:[['Jonas','Mantas','Tomas','Lukas','Rokas'],['Kazlauskas','Petrauskas','Jankūnas','Butkus','Stankevičius'],['Kaunas','Vilnius','Klaipėda','Šiauliai'],3],
Australie:[['Jack','Oscar','Mitch','Cooper','Lachlan'],['Smith','Walker','Hughes','Nguyen','Taylor'],['Sydney','Melbourne','Perth','Brisbane'],3],
Brésil:[['Thiago','Gabriel','Rafael','Mateus','Caio'],['Silva','Santos','Oliveira','Souza','Costa'],['São Paulo','Rio','Salvador','Curitiba'],2]};
const ST={tp:'Tir à 3 points',mid:'Mi-distance',ft:'Lancer franc',fin:'Finition',lay:'Lay-up',dnk:'Dunk',post:'Jeu au poste',dri:'Dribble',pas:'Passe',vis:'Vision du jeu',bal:'Contrôle du ballon',dex:'Défense extérieure',din:'Défense intérieure',stl:'Interception',blk:'Contre',reb:'Rebonds défensifs',spd:'Vitesse',acc:'Accélération',jmp:'Détente',str:'Force',sta:'Endurance'};
const GR=[['tp','mid','ft','fin','lay','dnk','post'],['dri','pas','vis','bal'],['dex','din','stl','blk','reb'],['spd','acc','jmp','str','sta']],GN=['Attaque','Technique','Défense','Physique'];
const POS={PG:['Meneur',[179,195],[.15,.4,.2,.25],{tp:8,dri:16,pas:16,vis:15,bal:14,spd:10,acc:10,dex:6,din:-18,blk:-18,reb:-14,str:-10,dnk:-8,post:-14}],
SG:['Arrière',[190,203],[.4,.2,.2,.2],{tp:12,mid:10,fin:6,dri:6,dex:6,spd:6,din:-10,blk:-10,reb:-8,post:-8}],
SF:['Ailier',[196,208],[.3,.15,.3,.25],{fin:6,lay:6,dex:5,stl:5,jmp:5,spd:3}],
PF:['Ailier fort',[201,212],[.28,.1,.32,.3],{din:10,reb:10,str:10,post:8,fin:6,dnk:6,tp:-8,dri:-8,pas:-8,spd:-6}],
C:['Pivot',[207,222],[.25,.05,.38,.32],{blk:16,din:16,reb:16,str:14,post:12,dnk:12,fin:8,tp:-22,dri:-16,vis:-8,spd:-14,acc:-14,mid:-8,ft:-8}]};
const LG={hs:{n:'High School',min:0,r:[38,56],sal:0,top:22},acad:{n:'Centre de formation',min:40,r:[42,60],sal:15,top:20},ncaa:{n:'NCAA',min:52,r:[50,72],sal:0,top:19},nat:{n:'Championnat national',min:48,r:[52,72],sal:80,top:16},gl:{n:'NBA G League',min:58,r:[58,72],sal:60,top:20},ec:{n:'EuroCup',min:64,r:[64,76],sal:350,top:16},el:{n:'EuroLeague',min:70,r:[72,85],sal:900,top:17},nba:{n:'NBA',min:74,r:[74,92],sal:1800,top:25},ama:{n:'Ligue amateur',min:0,r:[35,55],sal:6,top:16}};
const CLUBS={
hs:['Montverde Academy','Oak Hill Academy','IMG Academy','La Lumiere School','Sunrise Christian Academy','Link Academy','Brewster Academy','Wasatch Academy'],
acad:['ASVEL Basket','Paris Basketball','Monaco Basket','Cholet Basket','JL Bourg','FC Barcelona Basket','Real Madrid Baloncesto','Partizan Belgrade'],
ncaa:['Duke Blue Devils','North Carolina Tar Heels','Kentucky Wildcats','Kansas Jayhawks','UConn Huskies','Gonzaga Bulldogs','Michigan State Spartans','UCLA Bruins'],
nat:['ASVEL Basket','Paris Basketball','Monaco Basket','Cholet Basket','FC Barcelona Basket','Real Madrid Baloncesto','Olympiacos BC','Partizan Belgrade'],
gl:['South Bay Lakers','Austin Spurs','Raptors 905','Sioux Falls Skyforce','Delaware Blue Coats','Maine Celtics','Grand Rapids Gold','Westchester Knicks'],
ec:['Paris Basketball','Hapoel Tel Aviv BC','Bahçeşehir Koleji','Budućnost VOLI','Joventut Badalona','Cedevita Olimpija','Türk Telekom B.K.','Beşiktaş Emlakjet'],
el:['Real Madrid Baloncesto','FC Barcelona Basket','Olympiacos BC','Panathinaikos BC','Fenerbahçe Beko','Anadolu Efes','Partizan Belgrade','Crvena zvezda'],
nba:['Boston Celtics','Los Angeles Lakers','Golden State Warriors','Chicago Bulls','Miami Heat','New York Knicks','Denver Nuggets','Dallas Mavericks','Milwaukee Bucks','Phoenix Suns','Cleveland Cavaliers','Philadelphia 76ers','Oklahoma City Thunder','Minnesota Timberwolves','San Antonio Spurs','Toronto Raptors','Atlanta Hawks','Brooklyn Nets','Orlando Magic','Indiana Pacers','Detroit Pistons','Washington Wizards','Charlotte Hornets','Houston Rockets','Memphis Grizzlies','New Orleans Pelicans','Sacramento Kings','LA Clippers','Portland Trail Blazers','Utah Jazz'],
ama:['Limoges CSP','Le Mans Sarthe Basket','Nanterre 92','Strasbourg IG','Pau-Lacq-Orthez','Gravelines-Dunkerque','Chalon-sur-Saône','Nancy Basket']
};
const tname=(k='nat')=>P(CLUBS[k]||CLUBS.nat),pname=c=>{const d=CT[c||P(Object.keys(CT))];return `${P(d[0])} ${P(d[1])}`};
const TR={shoot:['Tir',['tp','mid','ft']],fin:['Finition',['fin','lay','dnk','post']],tech:['Technique',['dri','pas','bal']],def:['Défense',['dex','din','stl','blk','reb']],phy:['Physique',['spd','acc','jmp','str','sta']],iq:['Intelligence de jeu',['vis','bal','dex','stl']],rest:['Repos complet',[]]};
const calc=(s,pos)=>C(POS[pos][2].reduce((t,w,i)=>t+w*avg(GR[i].map(k=>s[k])),0));
const EV=[[`Une marque de sport vous propose un contrat de sponsoring.`,[`Signer (+40 k$ par saison)`,{sp:40,pop:1},`Contrat signé, vous gagnez en visibilité.`],[`Refuser`,{},`Vous restez indépendant.`]],
[`Conférence de presse après le dernier match : un journaliste vous interroge sur l'arbitrage.`,[`Rester humble`,{pop:2,coach:3},`Votre sérieux est salué.`],[`Critiquer les arbitres`,{pop:5,coach:-6},`Buzz sur les réseaux, mais votre coach est furieux.`]],
[`Vos amis organisent une soirée la veille d'un entraînement.`,[`Y aller`,{fr:8,fat:10,pop:-1},`Super soirée, mais vous êtes fatigué.`],[`Rester récupérer`,{fr:-4,fat:-8},`Vous récupérez bien, vos amis sont déçus.`]],
[`Votre famille traverse une période difficile et a besoin de vous.`,[`Aider (−10 k$)`,{fam:10,money:-10},`Votre famille vous remercie.`],[`Vous concentrer sur le basket`,{fam:-8,form:4},`Vous restez focus, mais ça pèse.`]],
[`Un camp d'été d'élite vous invite (−25 k$).`,[`S'y inscrire`,{money:-25,gain:4,fat:8},`Vous progressez nettement.`],[`Passer votre tour`,{fat:-8},`Vous profitez de vos vacances.`]],
[`Une vidéo de vous fait polémique sur les réseaux.`,[`S'excuser publiquement`,{pop:-1,coach:3},`L'affaire se calme vite.`],[`Ignorer`,{pop:-5,team:-3},`La polémique enfle.`]],
[`Une chaîne de télé vous propose une interview exclusive.`,[`Accepter`,{pop:6,fat:4},`Votre popularité grimpe.`],[`Décliner`,{},`Vous préservez votre tranquillité.`]]];
const ACT={fam:[`Temps en famille`,{fam:8,fat:-4}],ami:[`Sortie entre amis`,{fr:8,fat:5}],coach:[`Discuter avec le coach`,{coach:7}],team:[`Dîner d'équipe (−1 k$)`,{team:7,money:-1}],post:[`Poster sur les réseaux`,{pop:3}],inter:[`Donner une interview`,{pop:4,fat:3}],prep:[`Préparateur privé (−30 k$)`,{money:-30,gain:3,fat:-6}]};
let G=null,T='home',mode='menu',cr={c:'France',pos:'PG',age:16,p:null};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const news=t=>{G.news.unshift(`${G.year}: ${t}`);if(G.news.length>80)G.news.length=80};
const lv=()=>LG[G.lg.k],me=()=>G.lg.t[0];
function gen(c,pos,age){const [fn,ln,ci]=CT[c],[pn,[h0,h1]]=POS[pos],h=R(h0,h1),keys=Object.keys(ST),base={16:40,17:44,18:48}[age]+R(-5,9),s={};
keys.forEach(k=>s[k]=C(base+(POS[pos][3][k]||0)+R(-9,9),15,90));
for(let i=0;i<3;i++){let k=P(keys);s[k]=C(s[k]+R(6,14),15,92);k=P(keys);s[k]=C(s[k]-R(6,12),15,92)}
const ovr=calc(s,pos),pot=C(ovr+R(6,30)+(Math.random()<.06?15:0)-(Math.random()<.1?8:0),ovr+2,97),so=[...keys].sort((a,b)=>s[b]-s[a]),gs=GR.map(g=>avg(g.map(k=>s[k]))),
look=`${P(['Crâne rasé','Coupe afro','Cheveux courts','Dreadlocks','Barbe fournie','Tresses'])}, ${P(['sourire facile','regard concentré','bras interminables','larges épaules','démarche tranquille'])}`,
style=['Scoreur','Créateur','Stoppeur','Athlète'][gs.indexOf(Math.max(...gs))]+` ${pn.toLowerCase()}`,city=P(ci);
return {name:`${P(fn)} ${P(ln)}`,country:c,city,pos,age,h,w:C((h-100)*.9+R(-7,7),65,140),wing:h+R(2,14),bday:`${R(1,28)}/${R(1,12)}/${2026-age}`,look,s,ovr,pot,style,str:so.slice(0,3).map(k=>ST[k]),weak:so.slice(-3).map(k=>ST[k]),
pers:{car:P(['Fonceur','Calme','Perfectionniste','Charismatique','Têtu','Discret']),amb:P(['Devenir une légende de la NBA','Faire vivre sa famille grâce au basket','Remporter un titre européen','Prouver à tous qu\'ils avaient tort']),ment:P(['Travailleur acharné','Compétiteur né','Joueur d\'équipe','Un peu trop sûr de lui']),rel:P(['Très entouré','Plutôt solitaire','Proche de ses coéquipiers','Méfiant envers les médias'])},
story:{enf:P([`A grandi à ${city}, dans un quartier où le terrain de rue était le centre de la vie.`,`A passé son enfance à ${city}, avec un ballon pour seul compagnon.`,`A grandi dans une petite ville où tout le monde connaissait son père.`]),dec:P([`A découvert le basket à 7 ans lors d'un tournoi de quartier.`,`Un prof d'EPS passionné l'a accroché au basket à l'école.`,`A commencé en regardant des matchs avec son grand frère.`]),par:P([`A gravi les catégories de jeunes grâce à sa volonté.`,`A changé deux fois de club formateur avant de se stabiliser.`]),fam:P([`Famille unie, parents très présents.`,`Élevé par sa mère, qui travaille de nuit.`,`Père ancien joueur amateur, frère aîné qui l'encadre.`]),deb:P([`Premier match officiel : 12 points et beaucoup de nerfs.`,`Première licence à 11 ans dans le club de sa ville.`])}}}
function sched(n){let t=[...Array(n).keys()],rs=[];for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++)m.push([t[i],t[n-1-i]]);rs.push(m);t.splice(1,0,t.pop())}return rs.concat(rs.map(r=>r.map(([a,b])=>[b,a])))}
function mkLg(k,myN,myR){const L=LG[k],t=[],used=new Set([myN]),sp=L.r[1]-L.r[0];
const mk=(n,r)=>({n,r:C(r,30,95),w:0,l:0,coach:`Coach ${P(['Dupont','Alvarez','Brown','Ivanović','Kowalski','Mensah'])}`,bud:+(r*r/400*F(.5,1.5)).toFixed(1),rep:C(r+R(-8,8)),inf:C(r+R(-15,15)),obj:r>L.r[0]+sp*.65?'Titre':r>L.r[0]+sp*.3?'Playoffs':'Maintien'});
t.push(mk(myN,myR));while(t.length<8){const n=tname(k);if(used.has(n))continue;used.add(n);t.push(mk(n,R(L.r[0],L.r[1])))}
const mates=[...Array(7)].map(()=>({n:pname(G.p.country),ovr:C(myR+R(-12,10)),pos:P(Object.keys(POS)),age:R(17,34)}));
const lg={k,t,mates};reset(lg);return lg}
function reset(lg){lg.sch=sched(8);lg.rd=0;lg.ph='reg';lg.po=null;lg.cal=lg.sch.map((r,i)=>{const m=r.find(x=>x.includes(0));return {rd:i+1,h:m[0]===0,o:m[0]===0?m[1]:m[0]}});lg.t.forEach(x=>{x.w=0;x.l=0})}
function mkW(age){const ovr=age<=19?R(52,68):R(70,91);return {n:pname(),age,ovr,pot:age<=22?Math.max(ovr,R(76,96)):ovr,club:tname('nat')}}
function prepareSeasonChoices(){const ids=EV.map((_,i)=>i);G.seasonChoices=[P(ids),P(ids)];if(G.seasonChoices[1]===G.seasonChoices[0])G.seasonChoices[1]=ids[(ids.indexOf(G.seasonChoices[0])+1)%ids.length];G.seasonChoice=0;G.ev=null;}
function newGame(p){const us=['USA','Canada'].includes(p.country),k=us?'hs':'acad';G={p,year:2026,season:1,money:2,pop:5,rel:{fam:70,fr:50,coach:50,team:50},fat:10,form:80,inj:0,train:'tech',news:[],hist:[],aw:[],seasons:[],rec:{pts:0,reb:0,ast:0,stl:0,blk:0},sp:0,ss:{},ev:null,msg:'',pend:0,over:0,ovr0:p.ovr,offers:[],world:[...Array(26)].map(()=>mkW(R(19,34)))};
const L=LG[k],n=k==='hs'?tname('hs'):k==='acad'?tname('acad'):tname(k);G.lg=mkLg(k,n,C(p.ovr+R(-6,10),L.r[0],L.r[1]));G.ct={y:k==='hs'?19-p.age:3,sal:L.sal,club:n};news(`${p.name} débute sa carrière à ${n}.`);prepareSeasonChoices();T='prof'}
const rt=m=>m.toFixed(1);
function box(m){const p=G.p,s=p.s,A=k=>s[k]/100,pos=p.pos,eff=C(p.ovr*.6+G.form*.25+(100-G.fat)*.15,20,99)/100,n=()=>F(.65,1.35),
fga=Math.round(m*.36*({PG:1,SG:1.1,SF:1,PF:.95,C:.85}[pos])*(.6+eff)*n()),tpa=Math.min(fga,Math.round(fga*(.1+A('tp')*.4*(['PG','SG','SF'].includes(pos)?1:.5)))),
tpm=bin(tpa,.2+A('tp')*.2+eff*.05+F(-.06,.06)),two=fga-tpa,fm2=bin(two,.34+(A('fin')+A('lay')+A('mid'))/3*.22+eff*.08+F(-.06,.06)),
fta=Math.round(fga*F(.1,.4)*(pos==='C'||pos==='PF'?1.3:1)),ftm=bin(fta,.45+A('ft')*.42),pts=2*fm2+3*tpm+ftm,
reb=Math.round(m*.22*({PG:.4,SG:.5,SF:.7,PF:1.1,C:1.4}[pos])*(.4+A('reb')+A('str')*.2)*n()),oreb=bin(reb,.28),
ast=Math.round(m*.18*({PG:1.5,SG:.9,SF:.8,PF:.6,C:.5}[pos])*(A('pas')+A('vis'))*n()*(eff+.3)),stl=Math.round(m*.04*A('stl')*1.6*n()),
blk=Math.round(m*.035*A('blk')*1.8*n()*({C:1.8,PF:1.2}[pos]||.6)),tov=Math.round(m*.07*(1.4-A('dri')*.6)*n()),fgm=fm2+tpm;
const r=Math.max(2,Math.min(10,5+pts*.12+reb*.15+ast*.2+stl*.4+blk*.4-tov*.35-(fga-fgm)*.08-(fta-ftm)*.04));
return {pts,oreb,dreb:reb-oreb,reb,ast,stl,blk,tov,fgm,fga,tpm,tpa,ftm,fta,rt:+r.toFixed(1)}}
const game=(a,b)=>{let x=Math.round(60+a*.5+F(-9,9)),y=Math.round(60+b*.5+F(-9,9));if(x===y)x++;return [x,y]};
function playMe(a,b,po){const L=G.lg,p=G.p,home=a===0,oi=home?b:a,opp=L.t[oi],mt=L.t[0];let m=0,bx=null,ev=[];
if(G.inj>0){G.inj--;ev.push(`Vous êtes blessé et manquez ce match.`)}else{m=C((28+(p.ovr-mt.r)*1.1+R(-3,3))*Math.pow(G.form/100,.4)+(G.rel.coach-50)/12,4,po?38:34);bx=box(m)}
const [x,y]=game(mt.r+(bx?(bx.rt-6)*1.5:0)+(home?2:0),opp.r+(home?0:2)),win=x>y;
if(!po){win?(mt.w++,opp.l++):(mt.l++,opp.w++)}
if(bx){const d=bx.pts>=10&&[bx.reb,bx.ast].filter(v=>v>=10).length;if(bx.pts>=25)ev.push(`Grosse soirée offensive : ${bx.pts} points.`);if(d>=2)ev.push(`Double-double réalisé.`);if(bx.blk>=4)ev.push(`${bx.blk} contres, la raquette est verrouillée.`);if(bx.tov>=6)ev.push(`Soirée compliquée avec ${bx.tov} pertes de balle.`);if(bx.rt<4.5)ev.push(`Match très difficile, rien ne rentre.`);if(win&&Math.random()<.3)ev.push(`Vous aidez l'équipe à faire la différence dans le dernier quart-temps.`);if(!ev.length)ev.push(`Match solide sans éclat particulier.`);
const S=G.ss;'pts reb ast stl blk tov fgm fga tpm tpa ftm fta'.split(' ').forEach(k=>S[k]=(S[k]||0)+bx[k]);S.gp=(S.gp||0)+1;S.m=(S.m||0)+m;
const rc=G.rec;['pts','reb','ast','stl','blk'].forEach(k=>{if(bx[k]>rc[k]){rc[k]=bx[k]}});
G.pop=C(G.pop+(bx.pts>=20?1:bx.rt<5?-1:0),0,100);G.rel.coach=C(G.rel.coach+(m>=25?1:-1),0,100);G.rel.team=C(G.rel.team+(win?1:0),0,100);
if(Math.random()<.012+G.fat/2500+(m>32?.01:0)){const w=P([1,2,2,3,4,6,8,15]);G.inj=w;ev.push(`Blessure : absent ${w} match(s).`);news(`${p.name} se blesse (${w} match(s)).`);if(w>=15)['spd','acc','jmp'].forEach(k=>p.s[k]=C(p.s[k]-R(1,3)))}}
const best=bx&&bx.rt>8?p.name:win?P(L.mates).n:`une star de ${opp.n}`;
const rec={opp:opp.n,home,x,y,win,po:po?L.po.st:'',m,bx,best,ev};G.last=rec;G.hist.unshift(rec);if(G.hist.length>30)G.hist.length=30;
if(po)L.cal.push({po:L.po.st,o:oi,h:home,res:[x,y]});else L.cal[L.rd].res=[x,y];
G.fat=C(G.fat+m*.35+(G.train==='rest'?-22:6)-5,0,100);G.form=C(G.form*.55+(100-G.fat)*.45+R(-6,6)+(win?2:-2),15,100);
return win?0:oi}
function train(){const p=G.p,ks=TR[G.train][1];if(!ks.length||p.ovr>=p.pot||G.inj>1)return;const af=p.age<=21?1.3:p.age<=25?1:p.age<=29?.5:.15;
for(let i=0;i<5;i++){const k=P(ks);if(Math.random()<.55*af*C((p.pot-p.ovr)/10,.2,1.6)*(1-G.fat/160)&&p.s[k]<99)p.s[k]++}p.ovr=calc(p.s,p.pos)}
function step(q){if(G.pend||G.over)return;const L=G.lg,po=L.ph==='po',pairs=po?L.po.pairs:L.sch[L.rd],wn=[];let played=0,end=null;
train();G.msg='';
pairs.forEach(([a,b])=>{if(a===0||b===0){wn.push(playMe(a,b,po));played=1}else{const [x,y]=game(L.t[a].r+2,L.t[b].r);if(!po){x>y?(L.t[a].w++,L.t[b].l++):(L.t[b].w++,L.t[a].l++)}wn.push(x>y?a:b)}});
if(!played){G.fat=C(G.fat-10,0,100);G.form=C(G.form+5,15,100);if(G.inj>0)G.inj--}
if(!po){L.rd++;if(L.rd>=L.sch.length){const o=L.t.map((t,i)=>i).sort((x,y)=>L.t[y].w-L.t[x].w||L.t[y].r-L.t[x].r);L.po={pairs:[[o[0],o[3]],[o[1],o[2]]],st:'Demi-finales',seed:o};L.ph='po';news(`Fin de la saison régulière : ${L.t[o[0]].n} termine premier.`)}}
else if(wn.length===2){L.po.pairs=[[wn[0],wn[1]]];L.po.st='Finale'}else end=wn[0];
if(end!==null)endSeason(end);else if(!q&&!G.ev&&Math.random()<.22)G.ev=R(0,EV.length-1);
G.money=+(G.money+G.ct.sal/18+G.sp/18+1-(3+G.ct.sal*.04)/1).toFixed(1);
if(!q){save();render()}}
function endSeason(ci){const L=G.lg,p=G.p,S=G.ss,l=lv(),gp=S.gp||0,av=k=>gp?+(S[k]/gp).toFixed(1):0,ch=ci===0,rank=L.po.seed.indexOf(0)+1,m=me();
const aw=(t,lg=l.n)=>{G.aw.unshift({y:G.year,a:p.age,t:`${t}, ${lg}`});news(`${t} (${lg})`)},first=!G.seasons.some(x=>x.l===l.n),ppg=av('pts');
G.seasons.push({y:G.year,a:p.age,c:G.ct.club,l:l.n,gp,pts:ppg,reb:av('reb'),ast:av('ast'),rec:`${m.w}-${m.l}`,ovr:p.ovr,po:ch?'Champion':rank<=4?'Playoffs':'-'});
if(ch)aw(`Champion`);
if(gp>=L.sch.length*.6){if(ppg>=l.top)aw('Meilleur marqueur');if(av('reb')>=l.top*.45)aw('Meilleur rebondeur');if(av('ast')>=l.top*.38)aw('Meilleur passeur');if(ppg>=l.top*.9&&rank<=2&&Math.random()<.5)aw('MVP');if(first&&ppg>=l.top*.6)aw('Rookie of the Year');if(av('stl')+av('blk')>=3.2)aw('Defensive Player of the Year');if(p.ovr-G.ovr0>=5)aw('Most Improved Player');if(['nat','gl','ec','el','nba'].includes(L.k)&&ppg>=l.top*.7)aw('All-Star');if(L.k==='nba'&&ppg>=l.top*.85)aw('All-NBA')}
if(p.age>=19&&p.ovr>=68&&Math.random()<.7){const sc=CT[p.country][3]+(p.ovr-70)/8+R(-2,3),e=P(['Coupe du monde FIBA','Jeux olympiques','Championnat continental']),md=sc>=6.5?'Médaille d\'or':sc>=5?'Médaille d\'argent':sc>=4?'Médaille de bronze':null;md?aw(md,e):news(`${p.name} participe à ${e}, sans médaille.`)}
const g=(p.pot-p.ovr)*.13*(p.age<=22?1.2:1);Object.keys(ST).forEach(k=>{let d=p.age<=28?g+F(-1.2,1.2):p.age<=31?F(-1.2,.8):-(p.age-30)*.5+F(-1,.5);if(['spd','acc','jmp','sta'].includes(k)&&p.age>27)d-=(p.age-27)*.35;p.s[k]=C(sr(p.s[k]+d),10,99)});
p.ovr=calc(p.s,p.pos);if(p.ovr>p.pot)p.pot=p.ovr;p.age++;G.year++;G.season++;G.ct.y--;G.pop=Math.max(G.pop,['hs','acad','ama'].includes(L.k)?0:C(p.ovr-50,0,100)*(L.k==='nba'?1:.6));G.fat=15;G.inj=Math.max(0,G.inj-4);
news(`Saison terminée : ${ppg} pts, ${av('reb')} reb, ${av('ast')} pds de moyenne (${m.w}-${m.l}).`);
G.world.forEach(w=>{w.age++;w.ovr=C(w.ovr+(w.age<24?R(0,4):w.age<30?R(-1,2):R(-4,0)),30,Math.min(99,w.pot+2));if(w.age>=34&&Math.random()<.3||w.age>=38){news(`${w.n} prend sa retraite.`);w.out=1}else if(Math.random()<.12){w.club=tname('nat');news(`${w.n} change de club : ${w.club}.`)}});
G.world=G.world.filter(w=>!w.out);for(let i=0;i<4;i++){const w=mkW(R(17,19));G.world.push(w);if(i<2)news(`Nouveau talent à suivre : ${w.n} (${w.age} ans).`)}G.world.sort((a,b)=>b.ovr-a.ovr);G.world.length=Math.min(G.world.length,30);
if(p.age>=40||(p.ovr<38&&p.age>28)){G.over=1;news(`${p.name} met fin à sa carrière.`);return}
G.offers=mkOffers();G.pend=1;G.ev=null;T='trans'}
function mkOffers(){const p=G.p,o=[],k0=G.lg.k,pr=p.ovr+(G.pop>60?3:0),us=['USA','Canada'].includes(p.country),stay=G.ct.y>0||!['hs','acad','ncaa'].includes(k0);
if(stay)o.push({stay:1,k:k0,n:G.ct.club,r:me().r,y:G.ct.y>0?G.ct.y:R(1,3),sal:G.ct.y>0?G.ct.sal:Math.round(LG[k0].sal*(.7+pr/150))});
const el=Object.keys(LG).filter(k=>k!=='hs'&&k!=='ama'&&pr>=LG[k].min&&(k!=='acad'||p.age<=19)&&(k!=='ncaa'||(p.age<=21&&(us||Math.random()<.35)))&&(k!=='gl'||us||Math.random()<.5)&&(k!=='nba'||p.age>=19));
for(let i=0,n=R(0,3)+(pr>=65?1:0);i<n&&el.length;i++){const k=P(el),l=LG[k];o.push({k,n:tname(k),r:C(pr+R(-6,12),l.r[0],l.r[1]),y:k==='ncaa'?C(23-p.age,1,4):R(1,4),sal:Math.round(l.sal*F(.7,1.4)*(.6+pr/100))})}
if(!o.length)o.push({k:'ama',n:tname('ama'),r:R(35,55),y:1,sal:6});return o}
function newSeason(o){if(o.stay){const L=G.lg;L.t.forEach(x=>x.r=C(x.r+R(-4,4),30,95));L.mates.forEach((m,i)=>{m.age++;m.ovr=C(m.ovr+R(-3,3));if(Math.random()<.25){const n={n:pname(G.p.country),ovr:C(me().r+R(-12,10)),pos:P(Object.keys(POS)),age:R(18,33)};news(`${m.n} quitte ${me().n}, ${n.n} arrive.`);L.mates[i]=n}});reset(L);G.ct.y=o.y;G.ct.sal=o.sal}
else{G.lg=mkLg(o.k,o.n,o.r);G.ct={y:o.y,sal:o.sal,club:o.n};news(`${G.p.name} signe à ${o.n} (${LG[o.k].n}).`)}G.pend=0;G.ovr0=G.p.ovr;G.ss={};prepareSeasonChoices();T='home'}
function fx(o){const r=G.rel,c=(v,d)=>C(v+d,0,100);for(const k in o){const v=o[k];if(k==='fam')r.fam=c(r.fam,v);else if(k==='fr')r.fr=c(r.fr,v);else if(k==='coach')r.coach=c(r.coach,v);else if(k==='team')r.team=c(r.team,v);else if(k==='pop')G.pop=c(G.pop,v);else if(k==='money')G.money=+(G.money+v).toFixed(1);else if(k==='fat')G.fat=c(G.fat,v);else if(k==='form')G.form=c(G.form,v);else if(k==='sp')G.sp+=v;else if(k==='gain'){const ks=Object.keys(ST);for(let i=0;i<v*2;i++){const s=P(ks);G.p.s[s]=C(G.p.s[s]+1,1,99)}G.p.ovr=calc(G.p.s,G.p.pos)}}}
const act={new(){mode='create';cr.p=null;render()},cont(){try{G=JSON.parse(localStorage.getItem(KEY));if(!G.pend&&(!Array.isArray(G.seasonChoices)||G.seasonChoices.length!==2))prepareSeasonChoices();mode='game';T='home'}catch(e){mode='menu'}render()},
menu(){mode='menu';render()},pos(v){cr.pos=v;render()},age(v){cr.age=+v;render()},
gen(){cr.p=gen(cr.c,cr.pos,cr.age);mode='reveal';render()},start(){newGame(cr.p);mode='game';save();render()},
tab(v){T=v;render()},step(){step()},seasonpick(v){if(G.pend||(G.seasonChoice||0)>=2)return;const idx=G.seasonChoices?.[G.seasonChoice||0]??0,e=EV[idx][+v+1];fx(e[1]);G.msg=e[2];G.seasonChoice=(G.seasonChoice||0)+1;save();render()},sim(){if((G.seasonChoice||0)<2||G.pend)return;let n=0;while(!G.pend&&!G.over&&n++<60)step(1);save();render()},
tr(v){G.train=v;save();render()},
ev(v){const e=EV[G.ev][+v+1];fx(e[1]);G.msg=e[2];G.ev=null;save();render()},
do(v){if(G.acted)return;const a=ACT[v];if(a[1].money&&G.money+a[1].money<0){G.msg='Fonds insuffisants.';return render()}fx(a[1]);G.acted=1;G.msg=`${a[0].split(' (')[0]} : effet appliqué.`;if(v==='post'&&Math.random()<.2){fx({pop:-6});G.msg='Votre publication crée la polémique !'}save();render()},
pick(v){newSeason(G.offers[+v]);save();render()},showm(v){G.last=G.hist[+v];T='match';render()},
retire(){if(confirm('Prendre votre retraite définitivement ?')){G.over=1;news(`${G.p.name} prend sa retraite.`);save();render()}},
reset(){if(confirm('Effacer cette carrière ?')){localStorage.removeItem(KEY);G=null;mode='menu';render()}}};
const h=(t,c)=>`<section class=card><h3>${t}</h3>${c}</section>`,bar=(l,v,c)=>`<div class=bar><span>${l}</span><i><u style="width:${v}%" class="${c||''}"></u></i><b>${v}</b></div>`,
btn=(a,l,v,c)=>`<button class="btn ${c||''}" data-a="${a}" ${v!==undefined?`data-v="${v}"`:''}>${l}</button>`;
const prof=(p,sb)=>h(p.name,`<p class=mut>${p.country}, ${p.city}, né le ${p.bday}, ${p.age} ans</p><div class=ovr><b>${p.ovr}</b><span>Note générale<br><span class=mut>Potentiel estimé ${p.pot-4} à ${Math.min(99,p.pot+4)}</span></span></div><p>${POS[p.pos][0]}, ${p.h} cm, ${p.w} kg, envergure ${p.wing} cm. ${p.look}.</p><p>Style : <b>${p.style}</b></p><p>Points forts : ${p.str.join(', ')}.</p><p>Points faibles : ${p.weak.join(', ')}.</p>`)+h('Personnalité',`<p>Caractère : ${p.pers.car}. Mentalité : ${p.pers.ment}.</p><p>Ambition : ${p.pers.amb}.</p><p>Relations : ${p.pers.rel}.</p>`)+h('Histoire',`<p>${p.story.enf} ${p.story.dec}</p><p>${p.story.par} ${p.story.deb}</p><p>${p.story.fam}</p>`)+(sb?GR.map((g,i)=>h(GN[i],g.map(k=>bar(ST[k],p.s[k],p.s[k]>=75?'g':p.s[k]<40?'r':'')).join(''))).join(''):'');
const sheet=m=>{if(!m)return h('Dernier match','<p class=mut>Aucun match joué pour le moment.</p>');const b=m.bx,rows=b?[['Minutes',Math.round(m.m)],['Points',b.pts],['Rebonds off.',b.oreb],['Rebonds déf.',b.dreb],['Passes décisives',b.ast],['Interceptions',b.stl],['Contres',b.blk],['Pertes de balle',b.tov],['Tirs',`${b.fgm}/${b.fga}`],['3 points',`${b.tpm}/${b.tpa}`],['Lancers francs',`${b.ftm}/${b.fta}`],['Évaluation',`${rt(b.rt)}/10`]]:[];
return h(`${m.po||'Match'} ${m.home?'contre':'à'} ${m.opp}`,`<p class="score ${m.win?'win':'loss'}">${m.home?m.x:m.y} - ${m.home?m.y:m.x} ${m.win?'Victoire':'Défaite'}</p>`+(b?`<div class=grid>${rows.map(r=>`<span class=mut>${r[0]}</span><b>${r[1]}</b>`).join('')}</div>`:'<p>Absent (blessé).</p>')+`<p>Meilleur joueur : <b>${m.best}</b></p>`+m.ev.map(e=>`<p class=mut>${e}</p>`).join(''))};
const V={home(){const p=G.p,L=G.lg;
const choiceReady=!G.pend&&(G.seasonChoice||0)<2;
const seasonPanel=G.pend?`<div class="dash-message"><b>🏁 Saison terminée</b><span>Prépare ton prochain défi dans Transferts.</span></div>`+btn('tab','Voir les offres','trans','primary'):choiceReady?(()=>{const idx=G.seasonChoices?.[G.seasonChoice||0]??0,e=EV[idx];return `<div class="season-progress"><span>DÉCISION ${G.seasonChoice+1}/2</span><div><i style="width:${(G.seasonChoice||0)*50}%"></i></div></div><p class="decision-question">${e[0]}</p><div class="decision-options">${[1,2].map(i=>`<button class="decision-card" data-a=seasonpick data-v="${i-1}"><b>${e[i][0]}</b><span>Choisir <strong>→</strong></span></button>`).join('')}</div>`})():`<div class="ready-line"><span>✓ Deux décisions validées</span><span>${G.lg.sch.length} journées</span></div>`+btn('sim','🏀  JOUER TOUTE LA SAISON','','primary');
const last=G.last?`<div class="last-mini"><span class="mini-ball">🏀</span><div><b>Dernier match</b><small>${G.last.opp} · ${G.last.win?'Victoire':'Défaite'} ${G.last.home?G.last.x+'-'+G.last.y:G.last.y+'-'+G.last.x}</small></div><strong class="${G.last.win?'win':'loss'}">${G.last.win?'V':'D'}</strong></div>`:`<div class="last-mini"><span class="mini-ball">🏀</span><div><b>Premier match à venir</b><small>Ta carrière commence ici.</small></div></div>`;
return `<div class="dashboard"><div class="dash-hero"><div class="dash-copy"><span class="eyebrow">TON PARCOURS COMMENCE ICI</span><h2>${p.name}</h2><p>${me().n} · ${POS[p.pos][0]}</p><div class="dash-rating"><b>${p.ovr}</b><span>GÉN<br><small>${p.age} ANS</small></span></div></div><div class="court-art" aria-hidden="true"><div class="court-lines"><i></i><b></b><em></em></div><div class="art-ball">🏀</div><div class="art-spark">✦</div></div></div><div class="dash-stats"><div><span>FORME</span><b>${G.form}%</b><i><u style="width:${G.form}%"></u></i></div><div><span>FATIGUE</span><b>${G.fat}%</b><i class="fat"><u style="width:${G.fat}%"></u></i></div><div><span>POPULARITÉ</span><b>${Math.round(G.pop)}%</b><i class="pop"><u style="width:${G.pop}%"></u></i></div></div>${G.inj>0?`<div class="inj-mini">⚠️ Blessé : ${G.inj} match(s) d’absence</div>`:''}<section class="season-card"><div class="season-card-head"><span>⚡ SAISON ${G.season}</span><small>${G.year} · ${lv().n}</small></div>${seasonPanel}</section>${G.msg?`<div class="dash-message"><b>📣 Info carrière</b><span>${G.msg}</span></div>`:''}${last}<div class="dash-shortcuts"><button data-a=tab data-v=stats>📊 <span>Stats</span></button><button data-a=tab data-v=club>🏟️ <span>Mon club</span></button><button data-a=tab data-v=prof>👤 <span>Mon profil</span></button></div></div>`},
prof(){return prof(G.p,1)},
cal(){const L=G.lg;return h(`Calendrier, ${lv().n}`,`<table>${L.cal.map(c=>`<tr><td>${c.po||'J'+c.rd}</td><td>${c.h?'vs':'@'} ${L.t[c.o].n}</td><td class="${c.res?(c.res[0]>c.res[1]?'win':'loss'):'mut'}">${c.res?`${c.res[0]}-${c.res[1]}`:'à venir'}</td></tr>`).join('')}</table>`)},
match(){return sheet(G.last)+h('Historique des matchs',G.hist.map((m,i)=>`<p><button class="btn alt sm" data-a=showm data-v=${i}>${m.win?'V':'D'} ${m.x}-${m.y} ${m.opp}${m.bx?`, ${m.bx.pts} pts`:''}</button></p>`).join('')||'<p class=mut>Rien pour le moment.</p>')},
stats(){const S=G.ss,gp=S.gp||0,a=k=>gp?(S[k]/gp).toFixed(1):'-';return h('Saison en cours',`<p>${gp} match(s) : ${a('pts')} pts, ${a('reb')} reb, ${a('ast')} pds, ${a('stl')} int, ${a('blk')} ct par match. Tirs ${S.fgm||0}/${S.fga||0}, 3 pts ${S.tpm||0}/${S.tpa||0}, LF ${S.ftm||0}/${S.fta||0}.</p>`)+h('Carrière',G.seasons.length?`<table><tr><th>An</th><th>Club</th><th>MJ</th><th>Pts</th><th>Reb</th><th>Pds</th><th>Note</th></tr>${G.seasons.map(s=>`<tr><td>${s.y}</td><td>${s.c}</td><td>${s.gp}</td><td>${s.pts}</td><td>${s.reb}</td><td>${s.ast}</td><td>${s.ovr}</td></tr>`).join('')}</table>`:'<p class=mut>Aucune saison terminée.</p>')},
train(){return h('Entraînement',`<p class=mut>Le choix s'applique avant chaque match. Le potentiel, l'âge et la fatigue limitent les gains.</p><div class=chips>${Object.keys(TR).map(k=>`<button class="chip ${G.train===k?'on':''}" data-a=tr data-v=${k}>${TR[k][0]}</button>`).join('')}</div>${bar('Fatigue',G.fat,'r')}${bar('Forme',G.form,'g')}`)+h('Statistiques',GR.map(g=>g.map(k=>bar(ST[k],G.p.s[k])).join('')).join(''))},
club(){const t=me();return h(t.n,`<p>${lv().n}, entraîneur : ${t.coach}</p><p>Niveau ${t.r}, budget ${t.bud} M$, réputation ${t.rep}, infrastructures ${t.inf}</p><p>Objectif : <b>${t.obj}</b></p>`)+h('Effectif',`<table><tr><td><b>${G.p.name}</b></td><td>${G.p.pos}</td><td><b>${G.p.ovr}</b></td></tr>${G.lg.mates.map(m=>`<tr><td>${m.n} (${m.age})</td><td>${m.pos}</td><td>${m.ovr}</td></tr>`).join('')}</table>`)+h('Relations',bar('Coach',G.rel.coach)+bar('Coéquipiers',G.rel.team))},
trans(){if(!G.pend)return h('Transferts',`<p>Les propositions arrivent en fin de saison. Contrat actuel : ${G.ct.club}, ${G.ct.sal} k$ par an, ${G.ct.y} saison(s).</p>`);return h('Propositions',`<p class=mut>Choisissez votre avenir pour la saison ${G.year}.</p>`+G.offers.map((o,i)=>`<p><b>${o.stay?'Rester : ':''}${o.n}</b> (${LG[o.k].n})<br>Niveau ${o.r}, rôle ${G.p.ovr-o.r>=3?'titulaire':G.p.ovr-o.r>=-5?'rotation':'banc'}, ${o.sal} k$ par an, ${o.y} saison(s)</p>${btn('pick','Accepter',i,'sm')}`).join(''))},
life(){return h('Relations',bar('Famille',G.rel.fam)+bar('Amis',G.rel.fr)+bar('Coach',G.rel.coach)+bar('Coéquipiers',G.rel.team)+bar('Popularité',Math.round(G.pop),'w')+`<p>Argent : <b>${G.money} k$</b>. Sponsors : ${G.sp} k$ par saison.</p>`)+h('Actions',`<p class=mut>${G.acted?'Une action par match. Jouez pour en débloquer une.':'Une action possible avant le prochain match.'}</p>${Object.keys(ACT).map(k=>`<button class="btn sm" ${G.acted?'disabled':''} data-a=do data-v=${k}>${ACT[k][0]}</button>`).join('')}`+(G.msg?`<p>${G.msg}</p>`:''))},
pal(){const r=G.rec;return h('Palmarès',G.aw.length?G.aw.map(a=>`<p>${a.y} (${a.a} ans) : ${a.t}</p>`).join(''):'<p class=mut>Aucune récompense pour l\'instant.</p>')+h('Records personnels',`<p>${r.pts} points, ${r.reb} rebonds, ${r.ast} passes, ${r.stl} interceptions, ${r.blk} contres en un match.</p>`)+btn('retire','Prendre ma retraite','','alt')+btn('reset','Abandonner cette carrière','','alt')},
rank(){const L=G.lg,o=L.t.map((t,i)=>i).sort((x,y)=>L.t[y].w-L.t[x].w||L.t[y].r-L.t[x].r),W=[...G.world];W.push({n:G.p.name+' (vous)',age:G.p.age,ovr:G.p.ovr,club:me().n});W.sort((a,b)=>b.ovr-a.ovr);
return h(`Classement, ${lv().n}`,`<table>${o.map((i,j)=>`<tr><td>${j+1}</td><td>${L.t[i].n}${i?'':' (vous)'}</td><td>${L.t[i].w}-${L.t[i].l}</td></tr>`).join('')}</table>`)+h('Meilleurs joueurs du monde',`<table>${W.slice(0,12).map((w,j)=>`<tr><td>${j+1}</td><td>${w.n} (${w.age})</td><td>${w.club}</td><td><b>${w.ovr}</b></td></tr>`).join('')}</table>`)},
news(){return h('Actualités du basketball',G.news.map(n=>`<p class=mut>${n}</p>`).join(''))}};
const TABS=[['home','Accueil'],['prof','Profil'],['cal','Calendrier'],['match','Match'],['stats','Stats'],['train','Entraînement'],['club','Club'],['trans','Transferts'],['life','Vie'],['pal','Palmarès'],['rank','Classements'],['news','Actus']];
function render(){
const A=$('#app'),N=$('#nav');N.innerHTML='';
if(mode==='menu'){
A.innerHTML=`<div class="landing"><div class="landing-top"><span class="brand-mark">DB</span><span class="eyebrow">BASKETBALL CAREER SIMULATOR</span></div><div class="hero"><p class="eyebrow">ÉCRIS TON HISTOIRE</p><h1>DESTINY<br><em>BASKET</em></h1><p class="hero-copy">Du premier entraînement aux plus grandes salles. Chaque saison écrit une nouvelle page de ta carrière.</p><div class="hero-actions">${localStorage.getItem(KEY)?btn('cont','Reprendre ma carrière','', 'primary'):''}${btn('new','Commencer une carrière','','secondary')}</div><div class="landing-foot"><span>MODE CARRIÈRE</span><span>SAUVEGARDE LOCALE</span><span>100% BASKET</span></div></div></div>`;
return}
if(mode==='create'){
A.innerHTML=`<div class="page-heading"><span class="eyebrow">NOUVELLE CARRIÈRE · 01</span><h2>Crée ton joueur</h2><p>Choisis les bases de ton futur parcours.</p></div>`+
h('Nationalité',`<p class=mut>Le pays de tes débuts.</p><select id=cc>${Object.keys(CT).map(c=>`<option ${c===cr.c?'selected':''}>${c}</option>`).join('')}</select>`)+
h('Poste',`<div class="position-grid">${Object.keys(POS).map(k=>`<button class="position-card ${cr.pos===k?'selected':''}" data-a=pos data-v=${k}><b>${k}</b><span>${POS[k][0]}</span></button>`).join('')}</div>`)+
h('Âge de départ',`<div class="chips">${[16,17,18].map(a=>`<button class="chip ${cr.age===a?'on':''}" data-a=age data-v=${a}>${a} ans</button>`).join('')}</div>`)+
btn('gen','Générer mon joueur','', 'primary')+btn('menu','Retour à l’accueil','','secondary');
$('#cc').onchange=e=>{cr.c=e.target.value};return}
if(mode==='reveal'){A.innerHTML=`<div class="page-heading"><span class="eyebrow">TON PROFIL EST PRÊT</span><h2>Voici ton joueur</h2></div>`+prof(cr.p,1)+btn('start','Lancer ma carrière','','primary')+btn('gen','Générer un autre joueur','','secondary');return}
if(G.over){const p=G.p;A.innerHTML=`<div class="page-heading"><span class="eyebrow">FIN DE CARRIÈRE</span><h2>Une légende s’achève.</h2></div>`+h('Bilan final',`<p>${p.name} raccroche à ${p.age} ans, note finale ${p.ovr}.</p><p>${G.seasons.length} saison(s), ${G.aw.length} récompense(s).</p>`+G.aw.map(a=>`<p class=mut>${a.y}: ${a.t}</p>`).join(''))+btn('reset','Nouvelle carrière','','primary');return}
const current=G.p;
A.innerHTML=`<header class="game-header"><div class="brand"><span class="brand-mark">DB</span><div><b>DESTINY BASKET</b><small>CAREER MODE · ${G.year}</small></div></div><div class="header-player"><b>${current.name}</b><span>${POS[current.pos][0]} · ${current.age} ans</span></div></header><div class="season-strip"><span>SAISON ${G.season}</span><span>${me().n}</span><span class="overall-pill">GEN ${current.ovr}</span></div><div class="view-content">${V[T]()}</div>`;
N.innerHTML=TABS.map(t=>`<button class="${T===t[0]?'on':''}" data-a=tab data-v=${t[0]}><span class="nav-icon">${({'home':'⌂','prof':'◉','cal':'▦','match':'◷','stats':'▥','train':'↗','club':'⌂','trans':'⇄','life':'♡','pal':'♛','rank':'☷','news':'◌'})[t[0]]}</span><span>${t[1]}</span></button>`).join('');
window.scrollTo(0,0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&act[b.dataset.a])act[b.dataset.a](b.dataset.v)});
render();
