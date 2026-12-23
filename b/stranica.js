(function(){
var $=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))},tiho=matchMedia('(prefers-reduced-motion:reduce)').matches;
var DATY='28, 29 и 30 декабря',VREMYA=document.body.dataset.vremya,K=JSON.parse(document.body.dataset.karta);
// отметки состояний
var bx=all('.uz input');function uz(){var n=bx.filter(function(b){return b.checked}).length;
 $('itog').innerHTML=!n?'Приходите в том состоянии, в котором вы сейчас.':n<bx.length?'<b>Узнали себя? Значит, этот эфир для вас.</b> Приходите в том состоянии, в котором вы сейчас.':'<b>Все семь? Приходите, вам точно к нам.</b>'}
bx.forEach(function(b){b.addEventListener('change',uz)});uz();
// смех
var r=$('sm');function sm(){var v=+r.value;$('sm-box').closest('section').style.setProperty('--p',v/17);r.style.setProperty('--p',v/17);$('sm-n').textContent=v;
 $('sm-t').textContent=!v?'Пока ни разу. День ещё не закончился.':v<6?'Уже хорошо. Вспомните, что вас рассмешило.':v<17?'С вами весело. Приходите и подругу зовите.':'Вот она, жажда жизни.'}
r.addEventListener('input',sm);sm();
// выбор второго дня
all('.vy input').forEach(function(x){x.addEventListener('change',function(){$('vy-1').hidden=x.value!=='1';$('vy-2').hidden=x.value!=='2'})});
// желание: готовое не затирает вписанное своё
var w=$('w'),svoe=false;w.addEventListener('input',function(){svoe=!!w.value.trim();if(svoe)all('.zh input').forEach(function(z){z.checked=false})});
all('.zh input').forEach(function(z){z.addEventListener('change',function(){if(!svoe)w.value=z.value})});
// липкая кнопка
var st=$('stick'),vid={};if('IntersectionObserver'in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){vid[x.target.dataset.v]=x.isIntersecting});st.classList.toggle('on',!Object.keys(vid).some(function(q){return vid[q]}))});
 [document.querySelector('.hero .btn'),$('zapis'),document.querySelector('.ft')].forEach(function(x,i){x.dataset.v=i;io.observe(x)})}
// живые окна: видео грузится и играет, только пока видно; спокойный режим и экономия трафика не нарушаются
var pt=all('.pt'),igraet=!tiho&&!(navigator.connection&&navigator.connection.saveData),knst=all('[data-stop]');
function hod(v){if(igraet&&v.dataset.vid==='1'){if(!v.src){v.muted=true;v.src=v.dataset.src}var q=v.play();if(q)q.catch(function(){})}else v.pause()}
function podp(){knst.forEach(function(b){b.textContent=igraet?'Остановить видео':'Включить видео'})}
pt.forEach(function(v){v.addEventListener('playing',function(){v.classList.add('on')})});
if('IntersectionObserver'in window){var iv=new IntersectionObserver(function(e){e.forEach(function(x){x.target.dataset.vid=x.isIntersecting?'1':'0';hod(x.target)})},{threshold:.25});pt.forEach(function(v){iv.observe(v)});
 new IntersectionObserver(function(e){if(!e[0].isIntersecting)$('izba').pause()}).observe($('igr').parentNode)}
knst.forEach(function(b){b.addEventListener('click',function(){igraet=!igraet;podp();pt.forEach(hod)})});podp();
$('igr').addEventListener('click',function(){var v=$('izba');v.hidden=false;v.controls=true;if(!v.src)v.src=v.dataset.src;$('igr').hidden=true;v.focus();var q=v.play();if(q)q.catch(function(){$('igr').hidden=false})});
$('izba').addEventListener('ended',function(){$('izba').hidden=true;$('igr').hidden=false});
// форма: данные никуда не уходят
function er(i,t){var e=$(i);$(i+'-e').textContent=t;if(t)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');return t?e:null}
$('f').addEventListener('submit',function(e){e.preventDefault();
 var b=[er('im',$('im').value.trim()?'':'Напишите имя'),er('te',$('te').value.replace(/\D/g,'').length>=10?'':'Проверьте телефон: нужно не меньше 10 цифр'),er('so',$('so').checked?'':'Поставьте отметку о согласии')].filter(Boolean);
 if(b.length){b[0].focus();return}
 var t=w.value.trim();all('.zh').forEach(function(x){x.hidden=true});$('f').hidden=true;$('done').hidden=false;pokaz(t);$('f').reset();$('done').focus({preventScroll:true});$('zapis').scrollIntoView({behavior:tiho?'auto':'smooth'})});
function pokaz(t){$('card').hidden=$('save').hidden=!t;$('w2-p').hidden=!!t;if(t)karta(t)}
$('w2-ok').addEventListener('click',function(){var t=$('w2').value.trim();if(t)pokaz(t);else $('w2').focus()});
function img(s){return new Promise(function(o){if(!s)return o(null);var i=new Image();i.onload=function(){o(i)};i.onerror=function(){o(null)};i.src=s})}
function karta(t){var c=$('card'),x=c.getContext('2d'),F=K.stil+' ',N='px "'+K.shrift+'", serif';
 return Promise.all([img(K.foto),img(K.poyas),document.fonts?document.fonts.load(F+'80'+N,t+' Моё 2027'):0]).then(function(a){
  var im=a[0],H=760;x.fillStyle=K.fon;x.fillRect(0,0,1080,1350);
  if(im){var s=Math.max(1080/im.naturalWidth,H/im.naturalHeight),iw=im.naturalWidth*s,ih=im.naturalHeight*s;x.save();x.beginPath();x.rect(0,0,1080,H);x.clip();x.drawImage(im,(1080-iw)/2,-(ih-H)*K.sdvig,iw,ih);x.restore()}
  if(K.krug){x.fillStyle=K.krug;x.beginPath();x.arc(890,H,84,Math.PI,0);x.fill()}
  if(a[1]){for(var i=0;i<1080;i+=68)x.drawImage(a[1],i,H-24,68,48)}
  x.fillStyle=K.akcent;x.font=F+'46'+N;x.fillText('Моё желание на 2027 год',72,H+118);
  var z=118,L;do{z-=4;x.font=F+z+N;L=[];var l='';t.replace(/(^|\s)(\S{1,2})\s+/g,'$1$2\u00a0').split(/[ \n]+/).forEach(function(q){var n=l?l+' '+q:q;if(x.measureText(n).width>936&&l){L.push(l);l=q}else l=n});L.push(l)}while(z>40&&(L.length*z*1.06>285||L.some(function(q){return x.measureText(q).width>936})));
  x.fillStyle=K.tekst;L.forEach(function(q,i){x.fillText(q,72,H+150+z*.95+i*z*1.06)});
  x.font=F+'36'+N;x.fillStyle=K.akcent;x.fillText('Жажда жизни, 28–30 декабря',72,1290)})}
$('save').addEventListener('click',function(){$('card').toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='moe-zhelanie-2027.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)},'image/png')});
$('share').addEventListener('click',function(){var u=location.href.split('#')[0],t='Иду на бесплатные эфиры «Жажда жизни»: '+DATY+', '+VREMYA+'. Пойдём вместе?',o=$('share-t');
 if(navigator.share)navigator.share({text:t,url:u}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(function(){o.textContent='Приглашение скопировано. Отправьте его подруге.'},function(){o.textContent='Скопируйте адрес страницы и отправьте подруге.'});
 else o.textContent='Скопируйте адрес страницы и отправьте подруге.'});
})();
