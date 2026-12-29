/* LittleCode: local, language-aware educational suggestions and lightweight diagnostics. */
(function(root){
'use strict';
const lists={
 python:'print()|print(deger, sep=" ", end="\\n") — Ekrana yazdırır;pass|Boş blok yer tutucusu;pow()|pow(taban, us) — Üs alma;input()|input(mesaj) — Kullanıcı girdisi okur;range()|range(basla, bitis, adim) — Sayı aralığı;len()|len(koleksiyon) — Eleman/karakter sayısı;sum()|sum(liste) — Sayıların toplamı;min()|min(liste) — En küçük değer;max()|max(liste) — En büyük değer;int()|int(deger) — Tam sayıya çevirir;float()|float(deger) — Ondalık sayıya çevirir;str()|str(deger) — Metne dönüştürür;list()|list(yineleyici) — Liste oluşturur;sorted()|sorted(liste, reverse=False) — Sıralar;round()|round(sayi, basamak) — Yuvarlar;if|if kosul: — Koşul bloğu;elif|elif kosul: — Alternatif koşul;else|else: — Diğer durum;for|for x in range(n): — Döngü;while|while kosul: — Koşullu döngü;def|def ad(param): — Fonksiyon tanımla;return|return deger — Fonksiyon çıktısı;break|Döngüyü hemen sonlandırır;continue|Sonraki tura atlar;True|Mantıksal Doğru;False|Mantıksal Yanlış;None|Boş / tanımsız değer;.append()|.append(oge) — Liste sonuna ekler;.split()|.split(ayirici) — Metni böler;.join()|.join(liste) — Metinleri birleştirir;.upper()|.upper() — Büyük harfe çevirir;.lower()|.lower() — Küçük harfe çevirir',
 board:'pinMode()|pinMode(pin, INPUT/OUTPUT) — Pin yönü;digitalWrite()|digitalWrite(pin, HIGH/LOW) — Dijital çıkış;digitalRead()|digitalRead(pin) — Dijital giriş oku;analogRead()|analogRead(pin) — Analog değer oku;analogWrite()|analogWrite(pin, 0..255) — PWM çıkışı;delay()|delay(ms) — Milisaniye bekle;delayMicroseconds()|delayMicroseconds(us) — Mikrosaniye bekle;millis()|millis() — Başlangıçtan beri geçen ms;pulseIn()|pulseIn(pin, HIGH/LOW) — Darbe süresi (µs);map()|map(x, min1, max1, min2, max2) — Aralık dönüştür;tone()|tone(pin, frekansHz) — Buzzer ses üret;noTone()|noTone(pin) — Sesi durdur;Serial.begin()|Serial.begin(9600/115200) — Seri portu başlat;Serial.print()|Serial.print(veri) — Seri monitöre yaz;Serial.println()|Serial.println(veri) — Satır sonuyla yaz;Serial.available()|Serial.available() — Bekleyen bayt sayısı;Serial.read()|Serial.read() — Seri veriyi oku;void|Dönüşsüz fonksiyon;setup()|void setup() — Açılışta 1 kez çalışır;loop()|void loop() — Sürekli tekrar eder;int|Tam sayı değişken;float|Ondalık sayı;bool|Mantıksal (true/false);const|Sabit değer;String|Metin nesnesi;HIGH|Yüksek gerilim (5V/3.3V);LOW|Düşük gerilim (0V/GND);INPUT|Giriş pini;OUTPUT|Çıkış pini;INPUT_PULLUP|Dahili çekme direnci;LED_BUILTIN|Kart yerleşik LED pini;if|if (kosul) { } — Koşul;else|else { } — Diğer durum;for|for (int i=0; i<n; i++) — Döngü;while|while (kosul) — Döngü;return|Değer döndür',
 esp:'analogReadResolution()|analogReadResolution(12) — ADC bit sayısı;analogReadMilliVolts()|analogReadMilliVolts(pin) — mV cinsinden oku;ledcAttach()|ledcAttach(pin, freq, res) — ESP32 PWM bağla;ledcWrite()|ledcWrite(pin, duty) — PWM görev oranı;INPUT_PULLDOWN|Dahili pull-down direnci;WiFi.begin()|WiFi.begin(ssid, pass) — Wi-Fi ağına bağlan;WiFi.status()|WiFi.status() — WL_CONNECTED kontrolü',
 js:'console.log()|console.log(deger) — Konsola yaz;console.error()|console.error(hata) — Hata konsoluna yaz;let|let ad = deger — Değiştirilebilir değişken;const|const ad = deger — Sabit değişken;function|function ad(param) { } — Fonksiyon;return|return sonuc — Fonksiyon dönüşü;if|if (kosul) { } — Koşul;else|else { } — Diğer durum;for|for (let i=0; i<n; i++) — Döngü;while|while (kosul) — Döngü;document.querySelector()|document.querySelector(secici) — İlk eleman;document.getElementById()|document.getElementById(id) — ID ile seç;Math.round()|Math.round(x) — En yakın tam sayı;Math.abs()|Math.abs(x) — Mutlak değer;parseInt()|parseInt(metin, 10) — Tam sayıya çevir;parseFloat()|parseFloat(metin) — Ondalık sayıya çevir;Array|Dizi kurucusu;.push()|.push(oge) — Dizi sonuna ekle;.map()|.map(fn) — Her öğeyi dönüştür;.filter()|.filter(fn) — Koşula göre süz;true|Mantıksal Doğru;false|Mantıksal Yanlış;null|Boş nesne referansı',
 html:'p|<p>...</p> — Paragraf;h1|<h1>...</h1> — Ana başlık;h2|<h2>...</h2> — Alt başlık;div|<div>...</div> — Blok kapsayıcı;span|<span>...</span> — Satır içi kapsayıcı;button|<button type="button">...</button> — Düğme;input|<input type="text"> — Form girdisi;label|<label for="...">...</label> — Girdi etiketi;form|<form>...</form> — Form kapsayıcısı;img|<img src="..." alt="..."> — Görsel;a|<a href="...">...</a> — Bağlantı;ul|<ul><li>...</li></ul> — Sırasız liste;li|<li>...</li> — Liste maddesi;table|<table><tr><td>...</td></tr></table> — Tablo;tr|<tr> — Tablo satırı;td|<td> — Tablo hücresi;section|<section> — Anlamsal bölüm;header|<header> — Üst bilgi alanı;footer|<footer> — Alt bilgi alanı;main|<main> — Ana içerik alanı;nav|<nav> — Gezinme menüsü;strong|<strong> — Güçlü vurgu;class|class="..." — CSS sınıfı;id|id="..." — Benzersiz kimlik;style|style="..." — Satır içi stil;href|href="..." — Hedef bağlantı adresi;src|src="..." — Medya kaynağı;alt|alt="..." — Erişilebilir görsel metni',
 css:'padding: |padding: üst/alt sağ/sol — İç boşluk;margin: |margin: üst/alt sağ/sol — Dış boşluk;color: |color: #renk — Metin rengi;background: |background: renk/geçiş — Arka plan;background-color: |background-color: #renk — Arka plan rengi;display: |display: flex | grid | block — Yerleşim;position: |position: relative | absolute — Konum;font-size: |font-size: 16px — Yazı boyutu;font-weight: |font-weight: 700 — Yazı kalınlığı;border: |border: 1px solid #renk — Kenarlık;border-radius: |border-radius: 12px — Köşe yuvarlaklığı;width: |width: 100% — Genişlik;height: |height: auto — Yükseklik;gap: |gap: 12px — Öğeler arası boşluk;flex|Esnek satır/sütun düzeni;grid|2B ızgara düzeni;justify-content: |justify-content: center | space-between;align-items: |align-items: center — Dikey hizalama;grid-template-columns: |grid-template-columns: repeat(3, 1fr);box-shadow: |box-shadow: 0 8px 20px rgba(...) — Gölge;transform: |transform: translateY(-2px) — Dönüşüm',
 forms:'MessageBox.Show()|MessageBox.Show(mesaj, baslik) — Uyarı kutusu;Console.WriteLine()|Console.WriteLine(deger) — Konsola satır yaz;button1.Text|Düğme üzerinde görünen metin;label1.Text|Etiket metni;textBox1.Text|Metin kutusu içeriği;checkBox1.Checked|Onay kutusu (true/false);int.Parse()|int.Parse(metin) — Tam sayıya çevir;int.TryParse()|int.TryParse(s, out int x) — Güvenli dönüşüm;private|Yalnızca bu sınıftan erişim;public|Her yerden erişim;void|Değer döndürmeyen metot;string|Metin türü;int|Tam sayı türü;bool|Mantıksal değer;if|if (kosul) { } — Koşul;else|else { } — Diğer durum;for|for (int i=0; i<n; i++) — Döngü;return|return deger — Metot dönüşü',
 php:'echo|echo "metin"; — Ekrana yaz;print()|print($deger); — Ekrana yaz;if|if ($kosul) { } — Koşul;else|else { } — Diğer durum;elseif|elseif ($kosul) — Ek koşul;for|for ($i=0; $i<5; $i++) — Döngü;while|while ($kosul) — Döngü;foreach|foreach ($dizi as $x) — Dizide dolaş;function|function ad($p) { } — Fonksiyon;return|return $deger; — Dönüş;strlen()|strlen($metin) — Metin uzunluğu;count()|count($dizi) — Eleman sayısı;isset()|isset($degisken) — Tanımlı mı',
 java:'System.out.println()|System.out.println(deger) — Satır yazdırır;System.out.print()|System.out.print(deger) — Yan yana yazdırır;public|Genel erişim belirleyici;private|Özel erişim belirleyici;static|Sınıf düzeyinde üye;void|Dönüşsüz metot;String|Metin sınıfı;int|32-bit tam sayı;double|Ondalık sayı;boolean|true / false;if|if (kosul) { } — Koşul;else|else { } — Diğer durum;for|for (int i=0; i<n; i++) — Döngü;while|while (kosul) — Döngü;return|return deger; — Dönüş;Math.round()|Math.round(sayi) — Yuvarlar;new|new Sinif() — Nesne oluşturur',
 kotlin:'println()|println(deger) — Satır sonuyla yaz;print()|print(deger) — Konsola yaz;val|val ad = deger — Salt okunur referans;var|var ad = deger — Değiştirilebilir değişken;fun|fun ad(p: Tip): Tip — Fonksiyon;return|return deger — Dönüş;if|if (kosul) { } — Koşul;else|else { } — Diğer durum;when|when (x) { ... } — Çoklu dal seçimi;for|for (i in 1..5) — Aralık döngüsü;while|while (kosul) — Koşullu döngü;Int|Tam sayı;String|Metin;Double|Ondalık sayı;Boolean|Mantıksal değer;listOf()|listOf(a, b, c) — Salt okunur liste',
 sql:'SELECT|SELECT sutun1, sutun2 — Sütun seç;FROM|FROM tablo_adi — Kaynak tablo;WHERE|WHERE kosul — Satırları filtrele;ORDER BY|ORDER BY sutun ASC/DESC — Sırala;GROUP BY|GROUP BY sutun — Grupla;HAVING|HAVING kosul — Grupları filtrele;COUNT()|COUNT(*) — Kayıt sayısı;AVG()|AVG(sutun) — Ortalama;SUM()|SUM(sutun) — Toplam;MAX()|MAX(sutun) — En büyük;MIN()|MIN(sutun) — En küçük;LIMIT|LIMIT adet — Satır sınırı;ASC|Artan sıralama (A-Z, 0-9);DESC|Azalan sıralama (Z-A, 9-0);AND|İki koşulun ikisi de doğruysa;OR|Koşullardan en az biri doğruysa;AS|AS takma_ad — Sütun etiketi;ogrenciler|Hazır tablo (id, ad, sinif, notu, kulup);ad|Öğrenci adı sütunu;notu|Sınav notu sütunu'
};
const aliases={arduino:'board',cpp:'board','c++':'board',esp32:'board',javascript:'js',csharp:'forms','c#':'forms','android-xml':'html','arduino-led':'board',mobile:'html',xml:'html'};
function modeOf(m){m=String(m||'').toLowerCase().trim();if(aliases[m]||lists[m])return aliases[m]||m;if(/arduino|esp32/.test(m))return 'board';if(/python/.test(m))return 'python';if(/javascript/.test(m))return 'js';if(/kotlin/.test(m))return 'kotlin';if(/java/.test(m))return 'java';if(/c#|csharp/.test(m))return 'forms';if(/html|xml|razor/.test(m))return 'html';if(/sql/.test(m))return 'sql';if(/php/.test(m))return 'php';return m}
const items=m=>(lists[m]||'').split(';').filter(Boolean).map(s=>{let [value,detail]=s.split('|');return {value,detail}})
function token(code,pos,mode){const before=code.slice(0,pos);const line=before.slice(before.lastIndexOf('\n')+1);if(mode==='html'&&!/<[^>]*$/.test(line))return null;let pattern=mode==='css'?/[\w-]+$/:/[.\w]+$/;let word=before.match(pattern)?.[0]||'';if(mode==='python'&&word.includes('.')&&!/^(math|random)\./i.test(word))word=word.slice(word.lastIndexOf('.'));return {word,start:pos-word.length,end:pos}}
function suggestions(code,pos,mode,force=false,board=''){mode=modeOf(mode);if(!lists[mode])return [];const t=token(code,pos,mode);if(!t||(!t.word&&!force))return [];let available=items(mode);if(mode==='board'&&board==='esp')available=available.concat(items('esp'));if(mode==='python'&&/\bimport\s+math\b/.test(code))available=available.concat([{value:'math.sqrt()',detail:'Karekök (math)'},{value:'math.pi',detail:'Pi sabiti (3.14159)'},{value:'math.floor()',detail:'Aşağı yuvarla'},{value:'math.ceil()',detail:'Yukarı yuvarla'},{value:'math.pow()',detail:'Üs alma (math)'}]);if(['python','js','board','java','kotlin','forms','php'].includes(mode)){let ids=new Map();for(let line of code.slice(0,pos).split('\n')){let mf=line.match(/^\s*(?:def|function|fun)\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/);if(mf)ids.set(mf[1]+'()','Senin fonksiyonun ('+(mf[2].trim()||'parametresiz')+')');let m=line.match(/^\s*(?:(?:let|const|var|val|int|float|double|String|string|bool|boolean)\s+)?([A-Za-z_]\w*)\s*=\s*[^=]/);if(m&&!ids.has(m[1]))ids.set(m[1],'Kodundaki değişken')}available=[...ids.entries()].map(([value,detail])=>({value,detail})).concat(available)}let word=t.word.toLowerCase();return available.filter(x=>x.value.toLowerCase().startsWith(word)&&x.value.toLowerCase()!==word).slice(0,11).map(x=>({...x,start:t.start,end:t.end}))}
function diagnose(code,mode,error=''){mode=modeOf(mode);if(!lists[mode])return '';code=String(code||'');if(!code.trim())return '';const lines=code.split('\n');if(mode==='python'){
 for(let i=0;i<lines.length;i++){let s=lines[i].trim();if(/^(prnt|Print|prin|prit)\s*\(/.test(s))return 'Satır '+(i+1)+': Ekrana yazdırmak için küçük harfle print(...) kullanılır. Öneri: prnt → print';if(/^(?:if|elif|while)\s+[^=:]*[^=!<>]=\s*[^=]/.test(s))return 'Satır '+(i+1)+': Koşul içinde eşitlik karşılaştırması için tek "=" yerine "==" kullan.';if(/^(if|elif|else|for|while|def)\b/.test(s)&&!/:\s*(?:#.*)?$/.test(s)&&!s.includes(':'))return 'Satır '+(i+1)+': Blok başlığının sonuna iki nokta (:) ekle.';if(i>0&&s&&!s.startsWith('#')&&/^\s*(?:if|elif|else|for|while|def)\b.*:\s*(?:#.*)?$/.test(lines[i-1])&&lines[i].match(/^\s*/)[0].length<=lines[i-1].match(/^\s*/)[0].length)return 'Satır '+(i+1)+': Bu satır bloğun içinde olmalı. Girinti (2 veya 4 boşluk) ekle.';}
 }
 if(mode==='board'){for(let i=0;i<lines.length;i++){let s=lines[i].trim();if(/\b(pinmode|digitalwrite|digitalread|analogread|analogwrite)\s*\(/.test(s))return 'Satır '+(i+1)+': Arduino komutları büyük/küçük harfe duyarlıdır. Örneğin digitalWrite(...).';if(/^(?:pinMode|digitalWrite|Serial\.(?:print|println|begin)|delay)\s*\(.*\)\s*$/.test(s))return 'Satır '+(i+1)+': Komutun sonuna noktalı virgül (;) ekle.'}}
 if(!['html','css'].includes(mode)){let stack=[],quote='',esc=false;for(let i=0;i<code.length;i++){let c=code[i],n=code[i+1];if(quote){if(esc)esc=false;else if(c==='\\')esc=true;else if(c===quote)quote='';continue}if((mode==='python'&&c==='#')||c==='/'&&n==='/'){while(i<code.length&&code[i]!=='\n')i++;continue}if(c==='/'&&n==='*'){let j=code.indexOf('*/',i+2);if(j<0)break;i=j+1;continue}if(c==='"'||c==="'"||c==='`'){quote=c;continue}if('([{'.includes(c))stack.push([c,i]);if(')]}'.includes(c)){let a=stack.pop();if(!a||'([{'.indexOf(a[0])!==')]}'.indexOf(c))return 'Satır '+(code.slice(0,i).split('\n').length)+': Açılış ve kapanış parantezlerini kontrol et.'}}
 if(quote)return 'Açılan tırnak işaretini kapatmayı unutma.';if(stack.length)return 'Satır '+(code.slice(0,stack.at(-1)[1]).split('\n').length)+': Açılan '+stack.at(-1)[0]+' işaretini kapat.';}
 if(error){if(/tanımsız|undefined|not defined/i.test(error))return 'Değişken veya komut adının doğru yazıldığını ve önce tanımlandığını kontrol et.';if(/süre|sınır|timeout/i.test(error))return 'Döngü koşulunu ve sayaç değişkenini kontrol et.';if(/desteklenmeyen|unsupported/i.test(error))return 'Komutun yazımını ve bu eğitim motorunda desteklenip desteklenmediğini kontrol et.';if(/;|noktalı virgül/i.test(error))return 'Komutun sonunda noktalı virgül (;) olup olmadığını kontrol et.';return 'Hata mesajındaki komut ve parantezleri incele; örnekteki sözdizimiyle karşılaştır.'}
 return '';
}
const mounted=new WeakMap();let active=null;
function attach(el,mode,board=()=> ''){if(!el||!lists[modeOf(mode)])return;
 if(mounted.has(el)){const api=mounted.get(el);api.setMode(mode,board);return api;}
 let curMode=mode,curBoard=board;
 const doc=el.ownerDocument; if(!doc.getElementById('lc-assist-styles')){const s=doc.createElement('style');s.id='lc-assist-styles';s.textContent='.lc-suggest{position:fixed;z-index:9999;background:#172432;color:#e7f0fa;border:1px solid #54748b;border-radius:8px;box-shadow:0 8px 25px #0005;max-height:240px;overflow:auto;width:min(340px,calc(100vw - 20px));font:14px system-ui}.lc-suggest[hidden],.lc-code-hint[hidden]{display:none}.lc-suggest button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:9px 12px;border:0;background:transparent;color:inherit;cursor:pointer;font:inherit}.lc-suggest button[aria-selected=true]{background:#286183;color:white}.lc-suggest code{color:#8eddfc;font-size:13px}.lc-suggest small{font-size:12px;color:#d2dce8}.lc-code-hint{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;border-left:3px solid #e05347;background:#fff4e6;color:#6b2d00;font:13px/1.4 system-ui;overflow-wrap:anywhere;max-height:120px;overflow:auto;flex-shrink:0}.lc-code-hint-text{display:flex;align-items:center;gap:7px;flex:1;min-width:160px}.lc-err-line{display:inline-block;padding:2px 7px;border-radius:999px;background:#dc2626;color:#fff;font-size:11.5px;font-weight:700;white-space:nowrap}.lc-err-jump{padding:3px 9px;border-radius:6px;border:1px solid #d97706;background:#fff;color:#92400e;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}.lc-err-jump:hover{background:#fef3c7}.lc-has-error{box-shadow:inset 3px 0 0 #ef4444!important;text-decoration-color:#ef4444}.lc-suggest-label{padding:6px 12px;color:#adbed0;font-size:11px;border-bottom:1px solid #496073}';doc.head.append(s)}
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
 function show(force=false){if(!el.isConnected){menu.remove();return}if(el.selectionStart!==el.selectionEnd){hide();return}rows=suggestions(el.value,el.selectionStart,curMode,force,typeof curBoard==='function'?curBoard():curBoard);if(!rows.length){hide();return}if(active&&active!==hide)active();active=hide;index=0;menu.replaceChildren();let label=doc.createElement('div');label.className='lc-suggest-label';label.textContent='Kod önerileri · ↑ ↓ · Tab / Enter';menu.append(label);rows.forEach((r,i)=>{let b=doc.createElement('button');b.type='button';b.id=menu.id+'-'+i;b.tabIndex=-1;b.setAttribute('role','option');let c=doc.createElement('code'),d=doc.createElement('small');c.textContent=r.value;d.textContent=r.detail;b.append(c,d);b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',()=>choose(i));menu.append(b)});menu.hidden=false;position();paint()}
 function clearHint(){hint.hidden=true;hint.replaceChildren();el.classList.remove('lc-has-error');hide();}
 function setMode(nextMode,nextBoard){curMode=nextMode;if(nextBoard!==undefined)curBoard=nextBoard;clearHint();}
 function report(error=''){
  let msg=diagnose(el.value,curMode,error);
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
 mounted.set(el,{report,hide,setMode,clearHint});return mounted.get(el)
}
function report(el,error){return mounted.get(el)?.report(error)||''}
root.LCCodeAssist={attach,suggestions,diagnose,report};if(typeof module==='object')module.exports=root.LCCodeAssist;
})(typeof globalThis==='object'?globalThis:this);
