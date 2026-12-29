/* LittleCode: local, language-aware educational suggestions and lightweight diagnostics. */
(function(root){
'use strict';
const lists={
 python:'print()|Ekrana değer yazdırır;pass|Boş blok;pow()|Üs alma;input()|Kullanıcı girdisi;range()|Sayı aralığı;len()|Uzunluk;sum()|Toplam;min()|En küçük;max()|En büyük;int()|Tam sayı;float()|Ondalık sayı;str()|Metne dönüştür;list()|Liste oluştur;sorted()|Sıralama;if|Koşul;elif|Ek koşul;else|Diğer durum;for|Döngü;while|Koşullu döngü;def|Fonksiyon;return|Değer döndür;break|Döngüyü bitir;continue|Sonraki tur;True|Doğru;False|Yanlış;None|Boş değer;.append()|Listeye ekle;.split()|Metni böl;.join()|Metinleri birleştir;.upper()|Büyük harf;.lower()|Küçük harf',
 board:'pinMode()|Pin yönü ayarla;digitalWrite()|Dijital çıkış;digitalRead()|Dijital giriş;analogRead()|Analog giriş;analogWrite()|PWM çıkış;delay()|Milisaniye bekle;delayMicroseconds()|Mikrosaniye bekle;millis()|Geçen süre;pulseIn()|Darbe ölç;map()|Aralık dönüştür;tone()|Ses üret;noTone()|Sesi durdur;Serial.begin()|Seri portu başlat;Serial.print()|Seri monitöre yaz;Serial.println()|Satır sonuyla yaz;Serial.available()|Seri giriş sayısı;Serial.read()|Seri veriyi oku;void|Dönüşsüz fonksiyon;setup()|Başlangıç fonksiyonu;loop()|Sürekli döngü;int|Tam sayı;float|Ondalık sayı;bool|Mantıksal değer;const|Sabit;String|Metin;HIGH|Yüksek;LOW|Düşük;INPUT|Giriş;OUTPUT|Çıkış;INPUT_PULLUP|Dahili çekme direnci;LED_BUILTIN|Kart LED pini;if|Koşul;else|Diğer durum;for|Döngü;while|Döngü;return|Dönüş',
 esp:'analogReadResolution()|ADC bit sayısı;analogReadMilliVolts()|Milivolt oku;ledcAttach()|PWM kanalını bağla;ledcWrite()|PWM görev oranı;INPUT_PULLDOWN|Dahili pull-down;WiFi.begin()|Wi-Fi başlat;WiFi.status()|Bağlantı durumu',
 js:'console.log()|Konsola yaz;console.error()|Hata yaz;let|Değişken;const|Sabit;function|Fonksiyon;return|Sonuç döndür;if|Koşul;else|Diğer durum;for|Döngü;while|Döngü;document.querySelector()|Eleman seç;document.getElementById()|ID ile eleman seç;Math.round()|Yuvarla;Math.abs()|Mutlak değer;parseInt()|Tam sayı;parseFloat()|Ondalık;Array|Dizi;.push()|Diziye ekle;.map()|Diziyi dönüştür;.filter()|Diziyi filtrele;true|Doğru;false|Yanlış;null|Boş değer',
 html:'p|Paragraf;h1|Başlık;h2|Alt başlık;div|Bölüm;span|Satır içi;button|Düğme;input|Girdi;label|Etiket;form|Form;img|Görsel;a|Bağlantı;ul|Liste;li|Liste maddesi;table|Tablo;tr|Satır;td|Hücre;section|Bölüm;header|Üst alan;footer|Alt alan;main|Ana içerik;nav|Gezinme;strong|Vurgu;class|CSS sınıfı;id|Kimlik;style|Stil;href|Hedef bağlantı;src|Kaynak;alt|Alternatif açıklama',
 css:'padding: |İç boşluk;margin: |Dış boşluk;color: |Metin rengi;background: |Arka plan;background-color: |Arka plan rengi;display: |Yerleşim;position: |Konum;font-size: |Yazı boyutu;font-weight: |Yazı kalınlığı;border: |Kenarlık;border-radius: |Köşe yuvarlaklığı;width: |Genişlik;height: |Yükseklik;gap: |Boşluk;flex|Esnek düzen;grid|Izgara;justify-content: |Yatay hizalama;align-items: |Öğe hizalama;grid-template-columns: |Sütun şablonu;box-shadow: |Gölge;transform: |Dönüşüm',
 forms:'MessageBox.Show()|Mesaj kutusu;Console.WriteLine()|Konsola yaz;button1.Text|Düğme metni;label1.Text|Etiket metni;textBox1.Text|Girdi metni;checkBox1.Checked|Onay durumu;int.Parse()|Tam sayıya çevir;int.TryParse()|Güvenli sayı dönüşümü;private|Erişim;public|Erişim;void|Dönüşsüz metot;string|Metin;int|Tam sayı;bool|Mantıksal değer;if|Koşul;else|Diğer durum;for|Döngü;return|Dönüş',
 php:'echo|Ekrana yaz;print()|Ekrana yaz;if|Koşul;else|Diğer durum;elseif|Ek koşul;for|Döngü;while|Döngü;foreach|Dizide dolaş;function|Fonksiyon;return|Dönüş;strlen()|Metin uzunluğu;count()|Eleman sayısı;isset()|Tanımlı mı',
 java:'System.out.println()|Konsola satır yaz;System.out.print()|Konsola yaz;public|Erişim;private|Erişim;static|Statik;void|Dönüşsüz metot;String|Metin;int|Tam sayı;double|Ondalık;boolean|Mantıksal değer;if|Koşul;else|Diğer durum;for|Döngü;while|Döngü;return|Dönüş;Math.round()|Yuvarla;new|Nesne oluştur',
 kotlin:'println()|Konsola satır yaz;print()|Konsola yaz;val|Sabit referans;var|Değişken;fun|Fonksiyon;return|Dönüş;if|Koşul;else|Diğer durum;when|Çoklu seçim;for|Döngü;while|Döngü;Int|Tam sayı;String|Metin;Double|Ondalık;Boolean|Mantıksal değer;listOf()|Liste oluştur',
 sql:'SELECT|Sütun seç;FROM|Tablo seç;WHERE|Satır filtrele;ORDER BY|Sırala;GROUP BY|Grupla;HAVING|Grup filtrele;COUNT()|Say;AVG()|Ortalama;SUM()|Topla;MAX()|En büyük;MIN()|En küçük;LIMIT|Satır sınırı;ASC|Artan;DESC|Azalan;AND|Ve;OR|Veya;AS|Takma ad;ogrenciler|Örnek tablo;ad|Ad sütunu;notu|Not sütunu'
};
const aliases={arduino:'board',cpp:'board','c++':'board',esp32:'board',javascript:'js',csharp:'forms','c#':'forms','android-xml':'html','arduino-led':'board',mobile:'html',xml:'html'};
function modeOf(m){m=String(m||'').toLowerCase().trim();if(aliases[m]||lists[m])return aliases[m]||m;if(/arduino|esp32/.test(m))return 'board';if(/python/.test(m))return 'python';if(/javascript/.test(m))return 'js';if(/kotlin/.test(m))return 'kotlin';if(/java/.test(m))return 'java';if(/c#|csharp/.test(m))return 'forms';if(/html|xml|razor/.test(m))return 'html';if(/sql/.test(m))return 'sql';if(/php/.test(m))return 'php';return m}
const items=m=>(lists[m]||'').split(';').filter(Boolean).map(s=>{let [value,detail]=s.split('|');return {value,detail}})
function token(code,pos,mode){const before=code.slice(0,pos);const line=before.slice(before.lastIndexOf('\n')+1);if(mode==='html'&&!/<[^>]*$/.test(line))return null;let pattern=mode==='css'?/[\w-]+$/:/[.\w]+$/;let word=before.match(pattern)?.[0]||'';if(mode==='python'&&word.includes('.')&&!/^(math|random)\./i.test(word))word=word.slice(word.lastIndexOf('.'));return {word,start:pos-word.length,end:pos}}
function suggestions(code,pos,mode,force=false,board=''){mode=modeOf(mode);if(!lists[mode])return [];const t=token(code,pos,mode);if(!t||(!t.word&&!force))return [];let available=items(mode);if(mode==='board'&&board==='esp')available=available.concat(items('esp'));if(mode==='python'&&/\bimport\s+math\b/.test(code))available=available.concat([{value:'math.sqrt()',detail:'Karekök (math)'},{value:'math.pi',detail:'Pi sabiti (3.14159)'},{value:'math.floor()',detail:'Aşağı yuvarla'},{value:'math.ceil()',detail:'Yukarı yuvarla'},{value:'math.pow()',detail:'Üs alma (math)'}]);if(['python','js','board','java','kotlin','forms','php'].includes(mode)){let ids=new Map();for(let line of code.slice(0,pos).split('\n')){let mf=line.match(/^\s*(?:def|function|fun)\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/);if(mf)ids.set(mf[1]+'()','Senin fonksiyonun ('+(mf[2].trim()||'parametresiz')+')');let m=line.match(/^\s*(?:(?:let|const|var|val|int|float|double|String|string|bool|boolean)\s+)?([A-Za-z_]\w*)\s*=\s*[^=]/);if(m&&!ids.has(m[1]))ids.set(m[1],'Kodundaki değişken')}available=[...ids.entries()].map(([value,detail])=>({value,detail})).concat(available)}let word=t.word.toLowerCase();return available.filter(x=>x.value.toLowerCase().startsWith(word)&&x.value.toLowerCase()!==word).slice(0,11).map(x=>({...x,start:t.start,end:t.end}))}
function diagnose(code,mode,error=''){mode=modeOf(mode);if(!lists[mode])return '';code=String(code||'');if(!code.trim())return '';const lines=code.split('\n');if(mode==='python'){
 for(let i=0;i<lines.length;i++){let s=lines[i].trim();if(/^(prnt|Print|prin|prit)\s*\(/.test(s))return 'Satır '+(i+1)+': Ekrana yazdırmak için küçük harfle print(...) kullanılır.';if(/^(if|elif|else|for|while|def)\b/.test(s)&&!/:\s*(?:#.*)?$/.test(s)&&!s.includes(':'))return 'Satır '+(i+1)+': Blok başlığının sonuna iki nokta (:) ekle.';if(i>0&&s&&!s.startsWith('#')&&/^\s*(?:if|elif|else|for|while|def)\b.*:\s*(?:#.*)?$/.test(lines[i-1])&&lines[i].match(/^\s*/)[0].length<=lines[i-1].match(/^\s*/)[0].length)return 'Satır '+(i+1)+': Bu satır bloğun içinde olmalı. Girinti ekle.';}
 }
 if(mode==='board'){for(let i=0;i<lines.length;i++){let s=lines[i].trim();if(/\b(pinmode|digitalwrite|digitalread|analogread|analogwrite)\s*\(/.test(s))return 'Satır '+(i+1)+': Arduino komutları büyük/küçük harfe duyarlıdır. Örneğin digitalWrite(...).';if(/^(?:pinMode|digitalWrite|Serial\.(?:print|println|begin)|delay)\s*\(.*\)\s*$/.test(s))return 'Satır '+(i+1)+': Komutun sonuna noktalı virgül (;) ekle.'}}
 if(!['html','css'].includes(mode)){let stack=[],quote='',esc=false;for(let i=0;i<code.length;i++){let c=code[i],n=code[i+1];if(quote){if(esc)esc=false;else if(c==='\\')esc=true;else if(c===quote)quote='';continue}if((mode==='python'&&c==='#')||c==='/'&&n==='/'){while(i<code.length&&code[i]!=='\n')i++;continue}if(c==='/'&&n==='*'){let j=code.indexOf('*/',i+2);if(j<0)break;i=j+1;continue}if(c==='"'||c==="'"||c==='`'){quote=c;continue}if('([{'.includes(c))stack.push([c,i]);if(')]}'.includes(c)){let a=stack.pop();if(!a||'([{'.indexOf(a[0])!==')]}'.indexOf(c))return 'Satır '+(code.slice(0,i).split('\n').length)+': Açılış ve kapanış parantezlerini kontrol et.'}}
 if(quote)return 'Açılan tırnak işaretini kapatmayı unutma.';if(stack.length)return 'Satır '+(code.slice(0,stack.at(-1)[1]).split('\n').length)+': Açılan '+stack.at(-1)[0]+' işaretini kapat.';}
 if(error){if(/tanımsız|undefined|not defined/i.test(error))return 'Değişken veya komut adının doğru yazıldığını ve önce tanımlandığını kontrol et.';if(/süre|sınır|timeout/i.test(error))return 'Döngü koşulunu ve sayaç değişkenini kontrol et.';if(/desteklenmeyen|unsupported/i.test(error))return 'Komutun yazımını ve bu eğitim motorunda desteklenip desteklenmediğini kontrol et.';if(/;|noktalı virgül/i.test(error))return 'Komutun sonunda noktalı virgül (;) olup olmadığını kontrol et.';return 'Hata mesajındaki komut ve parantezleri incele; örnekteki sözdizimiyle karşılaştır.'}
 return '';
}
const mounted=new WeakMap();let active=null;
function attach(el,mode,board=()=> ''){if(!el||!lists[modeOf(mode)]||mounted.has(el))return;
 const doc=el.ownerDocument; if(!doc.getElementById('lc-assist-styles')){const s=doc.createElement('style');s.id='lc-assist-styles';s.textContent='.lc-suggest{position:fixed;z-index:9999;background:#172432;color:#e7f0fa;border:1px solid #54748b;border-radius:8px;box-shadow:0 8px 25px #0005;max-height:240px;overflow:auto;width:min(340px,calc(100vw - 20px));font:14px system-ui}.lc-suggest[hidden],.lc-code-hint[hidden]{display:none}.lc-suggest button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:9px 12px;border:0;background:transparent;color:inherit;cursor:pointer;font:inherit}.lc-suggest button[aria-selected=true]{background:#286183;color:white}.lc-suggest code{color:#8eddfc;font-size:13px}.lc-suggest small{font-size:12px;color:#d2dce8}.lc-code-hint{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;border-left:3px solid #e05347;background:#fff4e6;color:#6b2d00;font:13px/1.4 system-ui;overflow-wrap:anywhere;max-height:120px;overflow:auto;flex-shrink:0}.lc-code-hint-text{display:flex;align-items:center;gap:7px;flex:1;min-width:160px}.lc-err-line{display:inline-block;padding:2px 7px;border-radius:999px;background:#dc2626;color:#fff;font-size:11.5px;font-weight:700;white-space:nowrap}.lc-err-jump{padding:3px 9px;border-radius:6px;border:1px solid #d97706;background:#fff;color:#92400e;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}.lc-err-jump:hover{background:#fef3c7}.lc-has-error{box-shadow:inset 3px 0 0 #ef4444!important}.lc-suggest-label{padding:6px 12px;color:#adbed0;font-size:11px;border-bottom:1px solid #496073}';doc.head.append(s)}
 const menu=doc.createElement('div');menu.className='lc-suggest';menu.hidden=true;menu.setAttribute('role','listbox');menu.setAttribute('aria-label','Kod önerileri');menu.id='lc-suggest-'+Math.random().toString(36).slice(2);doc.body.append(menu);
 const hint=doc.createElement('div');hint.className='lc-code-hint';hint.setAttribute('role','status');hint.hidden=true;hint.id=menu.id+'-hint';el.closest('.editor-wrap')?.after(hint);if(!hint.isConnected)el.after(hint);el.setAttribute('aria-autocomplete','list');el.setAttribute('aria-controls',menu.id);el.setAttribute('aria-describedby',[el.getAttribute('aria-describedby'),hint.id].filter(Boolean).join(' '));
 let rows=[],index=0,timer;
 const pairs={'(':')','[':']','{':'}','"':'"',"'":"'"};
 const closers=new Set(Object.values(pairs));
 function selectLine(lineNo){
  const lines=el.value.split('\n');
  const idx=Math.max(0,Math.min(lines.length-1,lineNo-1));
  let start=0;for(let i=0;i<idx;i++)start+=lines[i].length+1;
  el.focus();el.setSelectionRange(start,start+lines[idx].length);
  const lh=parseFloat(getComputedStyle(el).lineHeight)||20;
  el.scrollTop=Math.max(0,idx*lh-el.clientHeight/3);
 }
 function hide(){menu.hidden=true;el.removeAttribute('aria-activedescendant');if(active===hide)active=null;}
 function choose(i){let r=rows[i];if(!r)return;let val=r.value;if(val.endsWith('()')&&el.value.slice(r.end).startsWith('('))val=val.slice(0,-2);let end=r.end;const tail=el.value.slice(end).match(/^[\w-]*/)?.[0]||'';if(tail&&val.toLowerCase().startsWith(el.value.slice(r.start,end+tail.length).toLowerCase()))end+=tail.length;el.setRangeText(val,r.start,end,'end');if(val.endsWith('()'))el.setSelectionRange(r.start+val.length-1,r.start+val.length-1);hide();el.focus();el.dispatchEvent(new Event('input',{bubbles:true}));hide();}
 function paint(){Array.from(menu.querySelectorAll('button')).forEach((b,i)=>b.setAttribute('aria-selected',String(i===index)));el.setAttribute('aria-activedescendant',menu.id+'-'+index);menu.querySelectorAll('button')[index]?.scrollIntoView({block:'nearest'})}
 function position(){let r=el.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(r.left+16,innerWidth-menu.offsetWidth-8))+'px';let line=el.value.slice(0,el.selectionStart).split('\n').length-1,lh=parseFloat(getComputedStyle(el).lineHeight)||20,y=Math.max(r.top,Math.min(r.bottom,r.top+12+(line+1)*lh-el.scrollTop));menu.style.top=Math.max(8,Math.min(y+menu.offsetHeight>innerHeight-8?y-menu.offsetHeight-22:y,innerHeight-menu.offsetHeight-8))+'px'}
 function show(force=false){if(!el.isConnected){menu.remove();return}if(el.selectionStart!==el.selectionEnd){hide();return}rows=suggestions(el.value,el.selectionStart,mode,force,typeof board==='function'?board():board);if(!rows.length){hide();return}if(active&&active!==hide)active();active=hide;index=0;menu.replaceChildren();let label=doc.createElement('div');label.className='lc-suggest-label';label.textContent='Kod önerileri · ↑ ↓ · Tab / Enter';menu.append(label);rows.forEach((r,i)=>{let b=doc.createElement('button');b.type='button';b.id=menu.id+'-'+i;b.tabIndex=-1;b.setAttribute('role','option');let c=doc.createElement('code'),d=doc.createElement('small');c.textContent=r.value;d.textContent=r.detail;b.append(c,d);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',()=>choose(i));menu.append(b)});menu.hidden=false;position();paint()}
 function report(error=''){
  let msg=diagnose(el.value,mode,error);
  hint.hidden=!msg;
  el.classList.toggle('lc-has-error',Boolean(msg));
  hint.replaceChildren();
  if(!msg)return '';
  const lm=(msg+' '+(error||'')).match(/(?:Satır|line)\s*(\d+)/i);
  const lineNo=lm?Number(lm[1]):0;
  const wrap=doc.createElement('span');wrap.className='lc-code-hint-text';
  if(lineNo>0){const badge=doc.createElement('span');badge.className='lc-err-line';badge.textContent='Satır '+lineNo;wrap.append(badge)}
  const txt=doc.createElement('span');txt.textContent='💡 '+msg;wrap.append(txt);
  hint.append(wrap);
  if(lineNo>0){const btn=doc.createElement('button');btn.type='button';btn.className='lc-err-jump';btn.textContent='Satıra git';btn.onclick=()=>selectLine(lineNo);hint.append(btn)}
  return msg;
 }
 function onInput(){if(doc.activeElement===el)show();else hide();clearTimeout(timer);timer=setTimeout(()=>report(),360)}
 el.addEventListener('input',onInput);el.addEventListener('blur',()=>{hide();report()},false);el.addEventListener('scroll',hide);
 el.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();show(true);return}
  if(!menu.hidden&&['ArrowDown','ArrowUp','Escape','Enter','Tab'].includes(e.key)&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!e.metaKey){
   e.preventDefault();e.stopImmediatePropagation();
   if(e.key==='Escape')hide();else if(e.key==='Enter'||e.key==='Tab')choose(index);else{index=(index+(e.key==='ArrowDown'?1:rows.length-1))%rows.length;paint()}
   return;
  }
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const s=el.selectionStart,en=el.selectionEnd,val=el.value;
  // Otomatik girinti (Enter)
  if(e.key==='Enter'&&menu.hidden&&s===en){
   const lineStart=val.lastIndexOf('\n',s-1)+1;
   const curLine=val.slice(lineStart,s);
   const baseIndent=(curLine.match(/^[ \t]*/)||[''])[0];
   const trimmed=curLine.trimEnd();
   const extra=(trimmed.endsWith(':')||trimmed.endsWith('{'))?'  ':'';
   if(baseIndent||extra){
    e.preventDefault();
    const after=val.slice(en);
    if(trimmed.endsWith('{')&&after.startsWith('}')){
     const ins='\n'+baseIndent+extra+'\n'+baseIndent;
     el.setRangeText(ins,s,en,'end');
     el.setSelectionRange(s+1+baseIndent.length+extra.length,s+1+baseIndent.length+extra.length);
    }else{
     el.setRangeText('\n'+baseIndent+extra,s,en,'end');
    }
    el.dispatchEvent(new Event('input',{bubbles:true}));
   }
   return;
  }
  // Boş parantez/tırnak çiftini tek Backspace ile sil
  if(e.key==='Backspace'&&s===en&&s>0&&pairs[val[s-1]]===val[s]){
   e.preventDefault();
   el.setRangeText('',s-1,s+1,'end');
   el.dispatchEvent(new Event('input',{bubbles:true}));
   return;
  }
  // Kapanış karakterini atla (skip-over)
  if(closers.has(e.key)&&s===en&&val[s]===e.key&&(!pairs[e.key]||e.key==='"'||e.key==="'")){
   e.preventDefault();
   el.setSelectionRange(s+1,s+1);
   return;
  }
  // Otomatik parantez ve tırnak kapatma
  if(pairs[e.key]){
   const closeCh=pairs[e.key];
   const nextCh=val[en]||'';
   if((e.key==='"'||e.key==="'")&&s===en&&/\w/.test(val[s-1]||''))return;
   if(s===en&&nextCh&&!/[\s)\]},;:]/.test(nextCh))return;
   e.preventDefault();
   const inner=val.slice(s,en);
   el.setRangeText(e.key+inner+closeCh,s,en,'end');
   el.setSelectionRange(s+1,s+1+inner.length);
   el.dispatchEvent(new Event('input',{bubbles:true}));
   return;
  }
 },true);
 const cleanup=new MutationObserver(()=>{if(!el.isConnected){clearTimeout(timer);menu.remove();cleanup.disconnect()}});cleanup.observe(doc.body,{childList:true,subtree:true});
 mounted.set(el,{report,hide});return mounted.get(el)
}
function report(el,error){return mounted.get(el)?.report(error)||''}
root.LCCodeAssist={attach,suggestions,diagnose,report};if(typeof module==='object')module.exports=root.LCCodeAssist;
})(typeof globalThis==='object'?globalThis:this);
