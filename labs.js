const extraNames={forms:'Form1.cs',php:'index.php',java:'Main.java (JShell)',kotlin:'main.kts',drawing:'çizim parametreleri',fusion:'model parametreleri',blender:'sahne parametreleri',photoshop:'katman parametreleri'};
const extraNotes={forms:'Eğitim amaçlı form simülasyonu: Text, Click ve TextBox desteklenir. Gerçek .NET Windows Forms derleyicisi değildir. Önizlemedeki düğmeyi tıklayabilirsin.',php:'Sınırlı PHP yorumlayıcısı: echo, değişkenler, temel aritmetik ve metin birleştirme. Sunucu veya tam PHP çalışma ortamı değildir.',java:'Sınırlı Java ifade yorumlayıcısı: int, String, değişkenler ve println. JVM veya tam Java derleyicisi değildir.',kotlin:'Sınırlı Kotlin betik yorumlayıcısı: val, var, println, temel işlemler ve basit metin şablonları. Android derleyicisi değildir.',drawing:'Eğitim amaçlı etkileşimli 2B çizim; ölçüler mm. CAD yazılımı değildir.',fusion:'Eğitim amaçlı izometrik kutu modelleyici. Fusion 360 uygulaması veya CAD dosyası üretmez.',blender:'Eğitim amaçlı izometrik nesne önizlemesi; Blender uygulaması veya gerçek 3B render motoru değildir.',photoshop:'Eğitim amaçlı katman ve renk benzetimi; Photoshop uygulaması değildir.'};
const visualModes=['forms','drawing','fusion','blender','photoshop'];
const colors={mavi:'#397fcb',yesil:'#38a06e',turuncu:'#e98a48',kirmizi:'#d84b54',mor:'#8c68d1'};
function extraRun(mode,code,el){
 if(mode==='forms')return formLab(code,el);
 if(['php','java','kotlin'].includes(mode)){let out=languageLab(mode,code);el.innerHTML='<pre class="terminal">'+esc(out||'Çıktı yok.')+'</pre>';return out}
 const p={};for(const line of code.split('\n')){if(!line.trim()||line.trim().startsWith('#'))continue;const r=line.match(/^\s*([a-z]+)\s*=\s*([a-z]+|\d+(?:\.\d+)?)\s*$/);if(!r)throw Error('Parametre biçimi: ad=değer');p[r[1]]=r[2]}
 const n=(k,min,max)=>{let v=Number(p[k]);if(!Number.isFinite(v)||v<min||v>max)throw Error(k+' değeri '+min+'–'+max+' arasında olmalı.');return v};
 const color=()=>{if(!colors[p.renk])throw Error('Renk: mavi, yesil, turuncu, kirmizi veya mor.');return colors[p.renk]};
 const svg=(body)=>'<svg class="lab-svg" viewBox="0 0 320 210" role="img" aria-label="Uygulama önizlemesi">'+body+'</svg>';
 if(mode==='drawing'){let w=n('genislik',1,200),h=n('yukseklik',1,200),d=n('delik',0,200);if(d>=Math.min(w,h))throw Error('Delik çapı plakanın kısa kenarından küçük olmalı.');let s=Math.min(220/w,115/h),ww=w*s,hh=h*s,x=160-ww/2,y=100-hh/2;
 el.innerHTML=svg('<rect x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'" fill="#deedf3" stroke="#24465d" stroke-width="2"/><path d="M'+x+' '+(y+hh+6)+'v25 M'+(x+ww)+' '+(y+hh+6)+'v25 M'+x+' '+(y+hh+20)+'h'+ww+' M'+(x-8)+' '+y+'h-22 M'+(x-8)+' '+(y+hh)+'h-22 M'+(x-20)+' '+y+'v'+hh+'" stroke="#52758a" fill="none"/><text x="160" y="'+(y+hh+36)+'" text-anchor="middle">'+w+' mm</text><text x="'+(x-25)+'" y="100" text-anchor="middle" transform="rotate(-90 '+(x-25)+' 100)">'+h+' mm</text>'+(d?'<circle cx="160" cy="100" r="'+d*s/2+'" fill="white" stroke="#24465d" stroke-width="2"/><path d="M'+(160-d*s/2-8)+' 100h'+(d*s+16)+' M160 '+(100-d*s/2-8)+'v'+(d*s+16)+'" stroke="#7596a4" stroke-dasharray="5 3"/><text x="160" y="'+(y-10)+'" text-anchor="middle">Ø'+d+' mm</text>':''));return w+'×'+h+';'+d}
 if(mode==='fusion'||mode==='blender'){let w=n(mode==='fusion'?'genislik':'x',0.1,200),d=n(mode==='fusion'?'derinlik':'y',0.1,200),h=n(mode==='fusion'?'yukseklik':'z',0.1,200),c=mode==='fusion'?'#419b9b':color(),s=Math.min(220/(w+d),145/(h+(w+d)*0.35)),a=w*s,b=d*s,z=h*s;let x=160-(a-b)/2,y=185,front=[x,y],left=[x-b,y-b*.35],right=[x+a,y-a*.35],back=[x+a-b,y-(a+b)*.35];const up=([x,y])=>[x,y-z],pts=(...p)=>p.map(x=>x.join(',')).join(' ');el.innerHTML=svg('<polygon points="'+pts(front,left,up(left),up(front))+'" fill="'+c+'" stroke="#28425a"/><polygon points="'+pts(front,right,up(right),up(front))+'" fill="'+c+'" opacity=".75" stroke="#28425a"/><polygon points="'+pts(up(front),up(left),up(back),up(right))+'" fill="'+c+'" opacity=".48" stroke="#28425a"/>')+'<div class="lab-metrics">'+w+' × '+d+' × '+h+(mode==='fusion'?' mm • Hacim '+Number((w*d*h).toFixed(3))+' mm³':' birim')+'</div>';return w+'×'+d+'×'+h+(mode==='blender'?';'+p.renk:'')}
 if(mode==='photoshop'){let o=n('opaklik',0,100),b=n('parlaklik',0,200),c=color();el.innerHTML=svg('<g style="filter:brightness('+b+'%)"><rect x="10" y="10" width="300" height="190" rx="8" fill="#98d3e8"/><circle cx="244" cy="58" r="27" fill="#ffd47a"/><path d="M10 180 105 62 190 170 244 95 310 174V200H10Z" fill="#548c78"/><path d="M10 184Q110 125 180 180T310 160V200H10Z" fill="#347160"/><rect x="10" y="10" width="300" height="190" rx="8" fill="'+c+'" opacity="'+o/100+'"/></g>')+'<div class="lab-metrics">Üst katman: %'+o+' • Parlaklık: %'+b+'</div>';return o+';'+b+';'+p.renk}
 throw Error('Bilinmeyen atölye');
}
function formLab(code,el){
 const text=(src,control,fallback)=>src.match(new RegExp(control+'\\.Text\\s*=\\s*"([^"]*)"\\s*;'))?.[1]??fallback;
 const parts=code.split(/button1\.Click\s*\+=/),label=text(parts[0],'label1','Etiket'),button=text(parts[0],'button1','Göster'),handler=parts[1]||'',clicked=text(handler,'label1',null),prefix=handler.match(/label1\.Text\s*=\s*"([^"]*)"\s*\+\s*textBox1\.Text/),hasBox=!!prefix;
 if(!/label1\.Text|button1\.Text/.test(code))throw Error('label1.Text veya button1.Text özelliğini kullan.');
 el.innerHTML='<div class="mini-window"><div class="mini-title">Form1 <span>− □ ×</span></div><div class="mini-body"><p class="form-label">'+esc(label)+'</p>'+(hasBox?'<label>İsim <input class="form-input" value="Ada"></label>':'')+'<button class="secondary form-btn">'+esc(button)+'</button></div></div>';
 const compute=()=>prefix?prefix[1]+el.querySelector('.form-input').value:clicked??label;
 el.querySelector('.form-btn').onclick=()=>{el.querySelector('.form-label').textContent=compute()};
 return handler?(prefix?prefix[1]+'Ada':clicked??label):label+'\n'+button;
}
// Yalnızca öğretim örneklerindeki ifade alt kümesini Python mini yorumlayıcısına çevirir.
function languageLab(mode,code){
 let lines=code.replace(/^\s*<\?php\s*/,'').replace(/\?>\s*$/,'').split('\n'),result=[];
 for(let raw of lines){let t=raw.trim().replace(/;\s*$/,'');if(!t||t.startsWith('//')||t.startsWith('#'))continue;
 let r;
 const expression=(s)=>{
  if(mode==='php')return s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$\w+|\s+\.\s+/g,v=>v.startsWith('$')?v.slice(1):v.trim()==='.'?' + ':v);
  if(mode==='kotlin')return s.replace(/"([^"\\]*)"/g,(whole,inner)=>{if(!/\$\w+/.test(inner))return whole;let chunks=inner.split(/(\$\w+)/).filter(Boolean).map(a=>a.startsWith('$')?a.slice(1):JSON.stringify(a));return '('+chunks.join(' + ')+')'});
  return s;
 };
 if(mode==='php'&&(r=t.match(/^echo\s+(.+)$/)))result.push('print('+expression(r[1])+')');
 else if(mode==='java'&&(r=t.match(/^System\.out\.println\((.*)\)$/)))result.push('print('+expression(r[1])+')');
 else if(mode==='kotlin'&&(r=t.match(/^println\((.*)\)$/)))result.push('print('+expression(r[1])+')');
 else if((r=t.match(mode==='php'?/^\$(\w+)\s*=\s*(.+)$/:mode==='java'?/^(?:(?:int|String|double)\s+)?(\w+)\s*=\s*(.+)$/:/^(?:(?:val|var)\s+)?(\w+)\s*=\s*(.+)$/)))result.push(r[1]+' = '+expression(r[2]));
 else throw Error('Bu atölyede desteklenmeyen satır: '+t);
 }
 return py(result.join('\n'));
}
function extraBoard(code,el){
 if(/lcd\.begin|lcd\.print/.test(code)){let rows=['',''],col=0,row=0;for(let r of code.matchAll(/lcd\.setCursor\(\s*(\d+)\s*,\s*(\d+)\s*\)|lcd\.print\(\s*"([^"]*)"\s*\)/g)){if(r[3]===undefined){col=+r[1];row=+r[2]}else if(row<2){rows[row]=(rows[row].padEnd(col,' ')+r[3]).slice(0,16);col+=r[3].length}}el.innerHTML='<div class="lcd"><pre>'+esc(rows.map(r=>r.padEnd(16,' ')).join('\n'))+'</pre></div>';return rows.join('\n')}
 if(/WiFi\.mode|WiFi\.begin/.test(code)){let ssid=code.match(/WiFi\.begin\(\s*"([^"]+)"/)?.[1];let out=/WiFi\.mode\(\s*WIFI_STA\s*\)/.test(code)&&ssid?'İstasyon modu • '+ssid:'Bağlantı komutlarını kontrol et';el.innerHTML='<div class="wifi-demo"><strong>Wi-Fi simülasyonu</strong><p>'+esc(out)+'</p><small>Gerçek bağlantı kurulmaz.</small></div>';return out}
 if(m().id==='arduino'&&idx===5){let lit=Array(7).fill(false);for(const r of code.matchAll(/digitalWrite\(\s*([2-8])\s*,\s*(HIGH|LOW)\s*\)/g))lit[+r[1]-2]=r[2]==='HIGH';let lines=[[32,16,78,16],[82,20,82,65],[82,75,82,120],[32,124,78,124],[28,75,28,120],[28,20,28,65],[32,70,78,70]],digits=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];let d=digits.indexOf(lit.map(Number).join(''));el.innerHTML='<div class="seven"><svg viewBox="0 0 110 140" width="110" height="140">'+lines.map((l,i)=>'<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[3]+'" stroke="'+(lit[i]?'#ff5151':'#532f36')+'" stroke-width="9" stroke-linecap="round"/>').join('')+'</svg></div><p>Rakam: '+(d<0?'—':d)+'</p>';return String(d)}
 if(/analogRead\(\s*A0\s*\)/.test(code)){el.innerHTML='<label>Potansiyometre <input id="analogDemo" type="range" min="0" max="1023" value="512"></label><pre class="terminal" id="analogVal">512</pre>';el.querySelector('#analogDemo').oninput=e=>el.querySelector('#analogVal').textContent=e.target.value;return '512'}
 return null;
}
const newQuestions=[
 ['Windows Forms denetiminin görünen yazısını hangi özellik belirler?',['Text','Size','Name'],0],
 ['PHP değişkeni hangi işaretle başlar?',['#','$','@'],1],
 ['Java’da tam sayı türü hangisidir?',['String','int','Text'],1],
 ['Kotlin’de yeniden atanamayan değişken hangisiyle tanımlanır?',['var','val','int'],1],
 ['Mobil giriş ekranında parola alanı hangi türdür?',['email','number','password'],2],
 ['Dairesel deliğin çapı hangi sembolle belirtilir?',['Ø','%','+'],0],
 ['Kapalı eskizi katı hale getiren temel işlem?',['Extrude','Print','Echo'],0],
 ['Kutunun dikey ölçüsünü hangi eksen belirtir?',['X','Y','Z'],2],
 ['Üst katman %0 opaklıkta nasıl görünür?',['Tam görünür','Görünmez','Daha parlak'],1]];