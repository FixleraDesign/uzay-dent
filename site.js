/* Uzay Dent tasarım önerisi, Fixlera */
(()=>{
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,dar=()=>innerWidth<=900;
const sinir=(v,a,b)=>Math.min(b,Math.max(a,v)),yum=t=>t*t*(3-2*t),iki=n=>String(n).padStart(2,'0');
const yol=n=>(window.GOMULU&&GOMULU[n])||'img/'+n,bel={};
const resim=n=>bel[n]||=Object.assign(new Image,{decoding:'async',src:yol(n)}),hazir=i=>i&&i.complete&&i.naturalWidth;
const kaydir=[];let ist=0;const tetik=()=>{ist||=requestAnimationFrame(()=>{ist=0;kaydir.forEach(f=>f())})};
addEventListener('scroll',tetik,{passive:true});addEventListener('resize',tetik);
const kucuk=()=>dar()?'k-':'';

/* ---- giriş: tedaviler dişin yörüngesinde döner ---- */
const ES=[['implant','İmplant','Eksik dişin köküne titanyum vida, üstüne porselen diş.','implant'],['kanal','Kanal tedavisi','İltihap temizlenir, diş çekilmeden ağızda kalır.','kanal-tedavisi'],['kron','Zirkonyum ve E-max','Zayıflamış dişi saran, metal içermeyen kaplama.','zirkonyum-kaplama'],['plak','Ortodonti','Çapraşık dişler için tel ya da şeffaf plak.','ortodonti'],['yirmilik','20 yaş dişi ve cerrahi','Gömülü dişler, zor çekimler ve çene cerrahisi.','gomulu-dis-cekimi'],['beyaz','Diş beyazlatma','Hekim kontrolünde, dişi aşındırmadan renk açma.','dis-beyazlatma'],['dolgu','Diş dolgusu','Eksilen parça dişin kendi renginde yeniden kurulur.','dis-dolgusu'],['diseti','Diş eti tedavisi','Kanamanın nedeni bulunur ve tedavi edilir.','dis-eti-tedavisi'],['yaprak','Gülüş tasarımı ve lamine','Dişin ön yüzüne yapışan ince porselen yapraklar.','gulus-tasarimi'],['sut','Çocuk diş hekimliği','İlk muayene, süt dişi tedavisi ve koruyucu bakım.','cocuk-dis-hekimi']];
const N=ES.length,AD=Math.PI*2/N;
function evren(kok){
  const gok=kok.querySelector('.gok'),tv=gok.querySelector('canvas'),c=tv.getContext('2d'),ad=kok.querySelector('.sec-t strong'),ac=kok.querySelector('.sec-t span'),bag=kok.querySelector('.sec-t a');
  let W=0,H=0,D=1,don=0,hed=0,gor=false,tut=null,son=0,bek=performance.now()+2600,sec=-1,acil=sakin?1:0,once=0;
  const olc=()=>{W=gok.clientWidth;H=gok.clientHeight;if(!W)return;D=Math.min(devicePixelRatio||1,2);tv.width=W*D;tv.height=H*D};
  const yaz=()=>{const i=((Math.round(-don/AD)%N)+N)%N;if(i===sec)return;sec=i;ad.textContent=ES[i][1];ac.textContent=ES[i][2];bag.setAttribute('href',ES[i][3]+'.html')};
  const ciz=t=>{
    if(!W)return;const m=dar(),k=kucuk();c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';
    const g=yum(sinir(acil,0,1)),cx=W/2,cy=H*(m?.63:.47),th=m?Math.min(H*.70,W*1.02):H*.98,rx=Math.min(W*(m?.45:.42),820)*(.55+.45*g),ry=rx*(m?.30:.21),eg=-.13,ce=Math.cos(eg),se=Math.sin(eg);
    const nok=a=>{const x=Math.cos(a)*rx,y=Math.sin(a)*ry;return[cx+x*ce-y*se,cy+x*se+y*ce]};
    const halka=(a,b,o)=>{c.beginPath();for(let i=0;i<=60;i++)c.lineTo(...nok(a+(b-a)*i/60));c.strokeStyle=`rgba(255,255,255,${o*g})`;c.lineWidth=1.6;c.stroke()};
    const L=ES.map((e,i)=>{const a=Math.PI/2+i*AD+don;return{e,i,a,s:Math.sin(a)}}).sort((a,b)=>a.s-b.s);
    const esya=o=>{const im=resim(k+'d-'+o.e[0]+'.webp');if(!hazir(im))return;const q=im.naturalWidth/6,d=(o.s+1)/2,b=(m?W*.31:H*.30)*(.40+.74*d)*(.3+.7*g),[x,y]=nok(o.a),n=Math.floor((((o.a/(Math.PI*2)*1.0+t/26000+o.i*.13)%1)+1)%1*24)%24;
      c.globalAlpha=g*(.62+.38*d);c.drawImage(im,n%6*q,Math.floor(n/6)*q,q,q,x-b/2,y-b/2+Math.sin(t/1700+o.i*2)*4*d,b,b);c.globalAlpha=1};
    halka(Math.PI,Math.PI*2,.4);L.filter(o=>o.s<-.02).forEach(esya);
    const tw=th*2/3,f=(((-don/(Math.PI*2))*36*1+ (sakin?0:t/900))%36+36)%36,n0=Math.floor(f),n1=(n0+1)%36,ty=cy-th*(m?.50:.5)+Math.sin(t/2100)*5;
    const koy=(n,o)=>{const im=resim(k+'don'+iki(n)+'.webp');if(hazir(im)){c.globalAlpha=o;c.drawImage(im,cx-tw/2,ty,tw,th);c.globalAlpha=1;return 1}};
    koy(n0,1)||koy(0,1);
    halka(0,Math.PI,.95);L.filter(o=>o.s>=-.02).forEach(esya)};
  const adim=t=>{if(!gor)return;requestAnimationFrame(adim);const dt=Math.min(60,t-once);once=t;if(t-son<15)return;son=t;
    if(acil<1&&hazir(resim(kucuk()+'don00.webp')))acil+=dt/1300;
    if(!tut&&!sakin&&t>bek){hed-=AD;bek=t+3400}don+=(hed-don)*(tut?.35:.07);yaz();ciz(t)};
  const git=y=>{hed=Math.round(hed/AD)*AD-y*AD;bek=performance.now()+9000;if(sakin){don=hed;yaz();ciz(0)}};
  kok.querySelector('.geri').onclick=()=>git(-1);kok.querySelector('.ileri').onclick=()=>git(1);
  gok.addEventListener('pointerdown',e=>{if(e.button)return;tut={x:e.clientX,h:hed};gok.setPointerCapture(e.pointerId)});
  gok.addEventListener('pointermove',e=>{if(!tut)return;hed=tut.h-(e.clientX-tut.x)/(W*.42)*1.15;if(sakin){don=hed;yaz();ciz(0)}});
  const birak=()=>{if(!tut)return;tut=null;hed=Math.round(hed/AD)*AD;bek=performance.now()+8000;if(sakin){don=hed;yaz();ciz(0)}};gok.addEventListener('pointerup',birak);gok.addEventListener('pointercancel',birak);
  olc();yaz();new ResizeObserver(()=>{olc();ciz(son)}).observe(gok);
  const k=kucuk();resim(k+'don00.webp').addEventListener('load',()=>{ciz(son);for(let i=1;i<36;i++)resim(k+'don'+iki(i)+'.webp')});ES.forEach(e=>resim(k+'d-'+e[0]+'.webp').addEventListener('load',()=>ciz(son)));
  new IntersectionObserver(e=>{const g=e[0].isIntersecting;if(g&&!gor&&!sakin){gor=true;once=performance.now();requestAnimationFrame(adim)}gor=g&&!sakin}).observe(gok);
}

/* ---- resepsiyondaki ay, kaydırdıkça dişe dönüşür ---- */
function ay(kok){
  const tv=kok.querySelector('canvas'),c=tv.getContext('2d'),S=[...kok.querySelectorAll('.soz')],yap=kok.querySelector('.yap');let eski=-1,yuk=false;
  const ciz=i=>{const im=resim(kucuk()+'morf'+iki(i)+'.webp');if(!hazir(im)){im.addEventListener('load',()=>{eski=-1;tetik()},{once:true});return}if(tv.width!==im.naturalWidth){tv.width=im.naturalWidth;tv.height=im.naturalHeight}c.clearRect(0,0,tv.width,tv.height);c.drawImage(im,0,0);eski=i};
  if(sakin){ciz(25);return}
  kaydir.push(()=>{if(!kok.offsetWidth)return;const r=kok.getBoundingClientRect();if(r.top<innerHeight*2.5&&!yuk){yuk=true;for(let i=0;i<26;i++)resim(kucuk()+'morf'+iki(i)+'.webp')}if(r.bottom<0||r.top>innerHeight)return;
    const p=sinir(-r.top/(r.height-innerHeight),0,1),u=yum(sinir((p-.16)/.62,0,1)),i=Math.round(u*25);if(i!==eski)ciz(i);
    yap.style.setProperty('--hale',Math.max(.22,1-2.8*u).toFixed(3));const n=p<.3?0:p<.68?1:2;S.forEach((s,j)=>s.classList.toggle('on',j===n))});
}

/* ---- ay merceği: dişin görünmeyen yüzü ---- */
function mercek(kok){
  const m=kok.querySelector('.mercek'),sl=kok.querySelector('input'),ac=kok.querySelector('.alt-k p');
  const Y=[[0,'Ön dişler. Tek ve düz bir kök. Ortadaki koyu çizgi, dişin sinirinin geçtiği kanaldır.'],[.24,'Köpek dişi. Ağızdaki en uzun kök ondadır, bu yüzden kolay kolay oynamaz.'],[.32,'Küçük azılar. Çürük çoğu zaman aralarında, gözün göremediği yerde başlar.'],[.5,'Büyük azılar. İki kök ve birden çok kanal. Kanal tedavisi bu yüzden daha uzun sürer.'],[.78,'Burada diş görünmüyordu. Oysa altta yan yatmış, öndeki dişe dayanan bir 20 yaş dişi var.']];
  let y=.6;const kur=(x,yy)=>{const W=m.clientWidth,H=m.clientHeight;if(!W)return;y=yy??y;m.style.setProperty('--r',Math.round(Math.min(W*.17,H*.43)) +'px');m.style.setProperty('--x',(x*100).toFixed(2)+'%');m.style.setProperty('--y',(y*100).toFixed(2)+'%');
    const g=W/H,o=2200/860,gen=g<o?g/o:1,sol=(1-gen)*(dar()?.88:.5),im=sol+x*gen;let t=Y[0][1];for(const[a,b]of Y)if(im>=a)t=b;if(ac.textContent!==t)ac.textContent=t};
  const isle=e=>{const r=m.getBoundingClientRect(),x=sinir((e.clientX-r.left)/r.width,0,1);sl.value=x*100;kur(x,sinir((e.clientY-r.top)/r.height,.2,.8))};
  m.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)isle(e)});m.addEventListener('pointerdown',isle);
  sl.addEventListener('input',()=>kur(sl.value/100));const ilk=()=>kur(sl.value/100);ilk();new ResizeObserver(ilk).observe(m);
}

/* ---- randevu formu ---- */
function form(kok){
  const $=s=>kok.querySelector(s),f=$('form'),g=(v,a,i,n)=>`<label><input type="radio" name="${n}" id="${n}-${i}" value="${v}"${i?'':' checked'}><span>${a}</span></label>`;
  $('#sube').innerHTML=['Görükle','Balkan'].map((v,i)=>g(v+' şubesi',v,i,'sube')).join('');
  $('#neden').innerHTML=['Kontrol','Diş ağrısı','Dolgu','İmplant','20 yaş dişi','Kaplama','Gülüş tasarımı','Beyazlatma','Diş eti','Ortodonti','Çocuğum için'].map((v,i)=>g(v,v,i,'neden')).join('');
  const pr=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,+p.value])),b=Date.UTC(pr.year,pr.month-1,pr.day),bic=(t,o)=>new Intl.DateTimeFormat('tr-TR',{timeZone:'UTC',...o}).format(t),G=[];
  for(let i=1;G.length<6;i++){const t=b+i*864e5;if(new Date(t).getUTCDay())G.push(t)} /* pazar kapalı */
  $('#gunler').innerHTML=G.map((t,i)=>g(bic(t,{day:'numeric',month:'long',weekday:'long'}),`${bic(t,{weekday:'long'})}<small>${bic(t,{day:'numeric',month:'long'})}</small>`,i,'gun')).join('');
  $('#dilim').innerHTML=['Fark etmez','Sabah','Öğleden sonra','Akşam'].map((v,i)=>g(v,v,i,'dilim')).join('');
  const hata=(id,m)=>{$('#h-'+id).textContent=m;$('#'+id).setAttribute('aria-invalid',!!m);return!m};
  const K={ad:()=>hata('ad',f.ad.value.trim().length>2?'':'Adınızı ve soyadınızı yazın.'),tel:()=>hata('tel',/^(90|0)?[2-5]\d{9}$/.test(f.tel.value.replace(/\D/g,''))?'':'Telefonu başında 0 ile, 11 hane olarak yazın.'),kvkk:()=>hata('kvkk',f.kvkk.checked?'':'Sizi arayabilmemiz için bu onay gerekli.')};
  for(const k in K)f[k].addEventListener('change',()=>{if($('#h-'+k).textContent)K[k]()});
  f.addEventListener('submit',e=>{e.preventDefault();const kotu=Object.keys(K).filter(k=>!K[k]());if(kotu.length){f[kotu[0]].focus();return}
    /* YAYINA ALIRKEN: talebi burada sunucuya gönderin, yanıt gelince teşekkür metnini gösterin. */
    const t=$('#tamam');t.innerHTML='<h2>Form çalışıyor</h2><p>Bu bir önizleme olduğu için talep kliniğe gönderilmedi. Site yayına girdiğinde kliniğe şu bilgiler ulaşacak:</p><div class="ozet"></div><button class="d" type="button">Forma dön</button>';
    for(const v of[f.ad.value,f.tel.value,f.sube.value,f.neden.value,f.gun.value,f.dilim.value,f.not.value])if(v){const p=document.createElement('p');p.textContent=v;t.querySelector('.ozet').append(p)}
    $('#fkap').hidden=true;t.hidden=false;t.focus({preventScroll:true});t.scrollIntoView({block:'center'});t.querySelector('button').onclick=()=>{t.hidden=true;$('#fkap').hidden=false;f.ad.focus()}});
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-neden]');if(a)try{sessionStorage.setItem('neden',a.dataset.neden)}catch{}});
const neden=k=>{let n;try{n=sessionStorage.getItem('neden');sessionStorage.removeItem('neden')}catch{}if(n)k.querySelectorAll('[name=neden]').forEach(e=>{if(e.value===n)e.checked=true})};

window.uzBasla=k=>{const q=(s,f)=>k.querySelectorAll(s).forEach(f);q('.evren',evren);q('.ay',ay);q('.yuz',mercek);if(k.querySelector('form'))form(k);tetik()};
window.uzGoster=k=>{if(k.querySelector('form'))neden(k);tetik()};
const alt=document.querySelector('.alt'),me=document.querySelector('.menu');
kaydir.push(()=>alt.classList.toggle('gor',scrollY>500&&!document.querySelector('.form')?.offsetWidth));
me.addEventListener('click',e=>{if(e.target.closest('a'))me.open=false});me.addEventListener('toggle',()=>{document.body.style.overflow=me.open?'hidden':''});addEventListener('keydown',e=>{if(e.key==='Escape')me.open=false});
const kok=document.getElementById('icerik');if(!window.GOMULU){uzBasla(kok);uzGoster(kok)}
})();
