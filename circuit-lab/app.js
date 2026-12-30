'use strict';
const $=id=>document.getElementById(id), cv=$('circuit'), ctx=cv.getContext('2d');
const uid=()=>Math.random().toString(36).slice(2,10);
const pin=(id,x,y,label=id)=>({id:String(id),x,y,label:String(label)});
const bottom=(ids,w,h)=>ids.map((id,i)=>pin(id,(i+1)*w/(ids.length+1),h));
const leftPins=['EN','36','39','34','35','32','33','25','26','27','14','12','13','GND','VIN'];
const rightPins=['23','22','1','3','21','19','18','5','17','16','4','2','15','GND2','3V3'];
const unoTop=['SCL','SDA','AREF','GND3','13','12','11','10','9','8','7','6','5','4','3','2','1','0'];
const unoBottom=['NC','IOREF','RESET','3V3','5V','GND','GND2','VIN','14','15','16','17','18','19'];
const unoPWM=new Set(['3','5','6','9','10','11']);
const unoLabel=v=>v==='3V3'?'3.3V':v==='GND2'||v==='GND3'?'GND':/^1[4-9]$/.test(v)?'A'+(+v-14):unoPWM.has(v)?'~'+v:v==='0'?'0 RX':v==='1'?'1 TX':v;
const unoPins=[...unoTop.map((n,i)=>pin(n,12+i*15+(i>=10?7:0),10,unoLabel(n))),...unoBottom.map((n,i)=>pin(n,28+i*17+(i>=8?12:0),192,unoLabel(n)))];
const bp=[];for(let i=0;i<12;i++){for(let j=0;j<10;j++)bp.push(pin(String.fromCharCode(65+j)+(i+1),30+i*24,38+j*12+(j>=5?14:0)));bp.push(pin('P'+(i+1),30+i*24,12),pin('N'+(i+1),30+i*24,174))}
const defs={
 esp:{name:'ESP32 DevKit V1',cat:'Kartlar',desc:'30 pin · GPIO',w:170,h:322,pins:[...leftPins.map((v,i)=>pin(v,9,25+i*19,v==='GND'?'GND':v==='VIN'?'VIN':v==='EN'?'EN':'GPIO'+v)),...rightPins.map((v,i)=>pin(v,161,25+i*19,v==='GND2'?'GND':v==='3V3'?'3V3':'GPIO'+v))]},
 uno:{name:'Arduino Uno R3',cat:'Kartlar',desc:'ATmega328P · 5 V · ADC 10 bit',w:286,h:202,pins:unoPins},
 bread:{name:'Breadboard',cat:'Kartlar',desc:'12 sütun',w:330,h:188,pins:bp},
 led:{name:'LED',cat:'Çıkışlar',desc:'Dijital çıkış',w:64,h:93,pins:[pin('A',20,92,'Anot (+)'),pin('K',44,92,'Katot (−)')],props:{color:'#f24646'}},
 rgb:{name:'RGB LED',cat:'Çıkışlar',desc:'Ortak katot',w:82,h:96,pins:bottom(['R','K','G','B'],82,96)},
 resistor:{name:'Direnç',cat:'Pasif',desc:'220 Ω',w:120,h:38,pins:[pin('1',0,19),pin('2',120,19)],props:{ohms:220,tolerance:5,bandMode:'auto'}},
 button:{name:'Buton',cat:'Girişler',desc:'Anlık anahtar',w:72,h:64,pins:[pin('1',0,13),pin('2',72,13),pin('3',0,51),pin('4',72,51)],props:{pressed:false}},
 pot:{name:'Potansiyometre',cat:'Girişler',desc:'Analog 10 kΩ',w:94,h:102,pins:bottom(['VCC','SIG','GND'],94,102),props:{value:50}},
 dht:{name:'DHT22',cat:'Sensörler',desc:'Sıcaklık / nem',w:86,h:112,pins:bottom(['VCC','DATA','GND'],86,112),props:{temperature:24,humidity:55}},
 ultra:{name:'HC-SR04',cat:'Sensörler',desc:'Mesafe',w:152,h:86,pins:bottom(['VCC','TRIG','ECHO','GND'],152,86),props:{distance:40}},
 ldr:{name:'LDR Modülü',cat:'Sensörler',desc:'Işık şiddeti',w:93,h:90,pins:bottom(['VCC','AO','GND'],93,90),props:{light:65}},
 pir:{name:'PIR Sensör',cat:'Sensörler',desc:'Hareket',w:98,h:104,pins:bottom(['VCC','OUT','GND'],98,104),props:{motion:false}},
 soil:{name:'Toprak Nem',cat:'Sensörler',desc:'Analog sensör',w:75,h:134,pins:bottom(['VCC','AO','GND'],75,134),props:{moisture:45}},
 flame:{name:'Alev Sensörü',cat:'Sensörler',desc:'Dijital algılama',w:77,h:102,pins:bottom(['VCC','DO','GND'],77,102),props:{detected:false}},
 buzzer:{name:'Buzzer',cat:'Çıkışlar',desc:'Sesli uyarı',w:78,h:86,pins:bottom(['+','-'],78,86)},
 servo:{name:'SG90 Servo',cat:'Çıkışlar',desc:'0° – 180°',w:123,h:96,pins:bottom(['VCC','SIG','GND'],123,96)},
 oled:{name:'OLED 0.96″',cat:'Ekranlar',desc:'I²C · 128×64',w:144,h:94,pins:bottom(['GND','VCC','SCL','SDA'],144,94)},
 lcd:{name:'LCD 16×2 I²C',cat:'Ekranlar',desc:'Karakter ekranı',w:204,h:100,pins:bottom(['GND','VCC','SDA','SCL'],204,100)},
 relay:{name:'Röle Modülü',cat:'Çıkışlar',desc:'Dijital anahtar',w:112,h:80,pins:bottom(['VCC','IN','GND','COM','NO','NC'],112,80)},
 switch:{name:'Sürgülü Anahtar',cat:'Girişler',desc:'ON / OFF',w:90,h:60,pins:bottom(['1','2','3'],90,60),props:{on:false}},
 cap:{name:'Kondansatör',cat:'Pasif',desc:'100 µF · Görsel',w:53,h:94,pins:bottom(['+','-'],53,94)},
 diode:{name:'Diyot',cat:'Pasif',desc:'1N4007 · Görsel',w:110,h:35,pins:[pin('A',0,17),pin('K',110,17)]},
 seven:{name:'7 Segment',cat:'Ekranlar',desc:'Ortak katot',w:106,h:106,pins:bottom(['A','B','C','D','E','F','G','K'],106,106)}
};
// Additional classroom components, each paired with an electrical or digital model.
const moduleDef=(name,cat,desc,w,h,pins,props={})=>({name,cat,desc,w,h,pins:bottom(pins,w,h),props});
Object.assign(defs,{
 mpu:moduleDef('MPU6050','Sensörler','I²C · ivme / jiroskop',100,95,['VCC','GND','SCL','SDA'],{address:104,ax:0,ay:0,az:1,gx:0,gy:0,gz:0}),
 bmp:moduleDef('BMP280','Sensörler','I²C · basınç / sıcaklık',86,82,['VCC','GND','SCL','SDA'],{address:118,pressure:1013,temperature:24}),
 rtc:moduleDef('DS1307 RTC','Sensörler','I²C · saat',125,82,['VCC','GND','SDA','SCL'],{address:104,offset:0}),
 rfid:moduleDef('RFID RC522','Haberleşme','SPI · kart okuma',132,110,['VCC','GND','SCK','MISO','MOSI','SS','RST'],{cardPresent:false,uid:'A1B2C3D4'}),
 keypad:moduleDef('Keypad 4×4','Girişler','Matris klavye',143,166,['R1','R2','R3','R4','C1','C2','C3','C4'],{key:''}),
 matrix:moduleDef('MAX7219 Matris','Ekranlar','8×8 LED · SPI',120,108,['VCC','GND','DIN','CS','CLK']),
 neopixel:moduleDef('NeoPixel 8 LED','Çıkışlar','RGB · veri hattı',118,120,['VCC','DIN','GND']),
 stepper:moduleDef('28BYJ-48 + ULN2003','Çıkışlar','Adım motoru',145,116,['VCC','GND','IN1','IN2','IN3','IN4']),
 motor:moduleDef('DC Motor','Çıkışlar','Gerilim / dönüş',90,92,['+','-']),
 lamp:moduleDef('Mini Lamba','Çıkışlar','DC · aydınlatma',64,88,['+','-']),
 multimeter:moduleDef('DC Voltmetre','Ölçüm','İki uç gerilim',112,135,['+','-']),
 sound:moduleDef('Ses Sensörü','Sensörler','Analog ses şiddeti',83,91,['VCC','AO','GND'],{level:30}),
 mq:moduleDef('MQ-2 Gaz','Sensörler','Analog gaz seviyesi',88,93,['VCC','AO','GND'],{level:20}),
 ntc:moduleDef('NTC Modülü','Sensörler','Analog sıcaklık',80,88,['VCC','AO','GND'],{temperature:24}),
 tilt:moduleDef('Eğim Sensörü','Sensörler','Dijital eğim',78,86,['VCC','DO','GND'],{active:false}),
 touch:moduleDef('TTP223 Dokunmatik','Girişler','Dijital dokunma',84,84,['VCC','OUT','GND'],{active:false}),
 ir:moduleDef('IR Engel Sensörü','Sensörler','Dijital engel',84,94,['VCC','OUT','GND'],{active:false}),
 reed:moduleDef('Reed Anahtar Modülü','Sensörler','Manyetik algılama',84,88,['VCC','OUT','GND'],{active:false}),
 joystick:moduleDef('Joystick XY','Girişler','İki analog eksen',109,111,['VCC','X','Y','SW','GND'],{x:50,y:50,pressed:false}),
 rain:moduleDef('Yağmur Sensörü','Sensörler','Analog ıslaklık',76,96,['VCC','AO','GND'],{level:10}),
 hall:moduleDef('Hall Sensörü','Sensörler','Dijital mıknatıs',80,85,['VCC','DO','GND'],{active:false}),
 vibration:moduleDef('Titreşim Sensörü','Sensörler','Dijital titreşim',78,86,['VCC','DO','GND'],{active:false}),
 force:moduleDef('FSR Basınç Modülü','Sensörler','Analog kuvvet',81,112,['VCC','AO','GND'],{level:40}),
 lm35:moduleDef('LM35 Sıcaklık','Sensörler','Analog sıcaklık',74,84,['VCC','AO','GND'],{temperature:25}),
 water:moduleDef('Su Seviyesi Sensörü','Sensörler','Analog seviye',76,112,['VCC','AO','GND'],{level:45}),
 beam:moduleDef('Optik Kesici','Sensörler','Dijital ışın',82,91,['VCC','DO','GND'],{active:false}),
 encoder:moduleDef('Rotary Encoder','Girişler','A/B + buton',99,104,['VCC','A','B','SW','GND'],{value:0,pressed:false}),
 ina:moduleDef('INA219','Ölçüm','I²C · akım / gerilim',115,94,['VCC','GND','SDA','SCL','IN+','IN-'],{address:64})
});
defs.cap.props={uf:100};defs.cap.desc='µF · RC modeli';defs.diode.desc='1N4007 · iletim modeli';defs.oled.props={address:60};defs.lcd.props={address:39};
const standardProps=t=>structuredClone(defs[t].props||{});
let preferredBoard='esp',adcReferenceMode=1;let deviceState={},pulseHistory={},adcBits=12,pwmSetup={},i2cPins=[21,22],spiPins=[18,19,23,5],serialSamples=[],logicSamples=[],networkEvents=[],labProgress={},paused=false;let parts=[],wires=[],selected=null,selectedWire=null,wireStart=null,hoverPin=null,mouseWorld={x:0,y:0},tool='select',filter='Tümü',showGrid=true,zoom=1,pan={x:0,y:0},baseScale=1,baseOrigin={x:0,y:0},CW=0,CH=0,drag=null,history=[],future=[],running=false,interpreter=null,runStart=0,pinState={},pinModes={},servoState={},toneState={},displayText={},displayCursor=[0,0],saveTimer,toastTimer,serialLine=null,showLight=false,frame=0;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function rr(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,Math.min(r,Math.min(w,h)/2));if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}}
function circle(g,x,y,r,fill,stroke){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=1;g.strokeStyle=stroke;g.stroke()}}
function line(g,x1,y1,x2,y2,col='#a5b1b9',w=2){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function text(g,s,x,y,size=10,color='#dee7e8',align='center',bold=false){g.fillStyle=color;g.font=(bold?'700 ':'')+size+'px system-ui,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)}
function grad(g,x,y,h,a,b){let gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,a);gr.addColorStop(1,b);return gr}
function pcb(g,w,h,col='#205e75'){rr(g,1,1,w-2,h-8,6,'#0c161c');rr(g,2,1,w-4,h-10,5,grad(g,0,0,h,col,'#103647'),'#467286');for(let x of [9,w-9])for(let y of [9,h-17])circle(g,x,y,3,'#15242a','#a3b8b3')}
const bandColors=[['Siyah','#20242a'],['Kahverengi','#754329'],['Kırmızı','#d52631'],['Turuncu','#ec8629'],['Sarı','#e9d238'],['Yeşil','#219452'],['Mavi','#2878c4'],['Mor','#8b43a3'],['Gri','#8a9094'],['Beyaz','#f2f0e7']];
const gold=['Altın','#c9a54b'], silver=['Gümüş','#afb6ba'];
const tolBands={1:['Kahverengi','#754329','±%1'],2:['Kırmızı','#d52631','±%2'],5:['Altın','#c9a54b','±%5'],10:['Gümüş','#afb6ba','±%10']};
function resistorBands(ohms,tol=5,bandMode='auto'){
 let r=Math.max(1,Math.min(1000000,Number(ohms)||220));
 let digits=bandMode===5||bandMode==='5'?3:2;
 let exp=Math.floor(Math.log10(r))-(digits-1),n=Math.round(r/10**exp);
 if(digits===2&&n===100){n=10;exp++}
 if(digits===3&&n===1000){n=100;exp++}
 if(bandMode!=='4'&&bandMode!==4&&Math.abs(n*10**exp-r)>1e-8&&digits===2){
  digits=3;exp=Math.floor(Math.log10(r))-2;n=Math.round(r/10**exp);if(n===1000){n=100;exp++}
 }
 const tBand=tolBands[Number(tol)]||tolBands[5];
 const bands=[...String(n).padStart(digits,'0')].map(x=>bandColors[Number(x)]);
 bands.push(exp===-2?silver:exp===-1?gold:bandColors[Math.max(0,Math.min(9,exp))],[tBand[0],tBand[1]]);
 return {bands,nominal:n*10**exp,exact:Math.abs(n*10**exp-r)<1e-8,tolLabel:tBand[2]}
}
function ohmLabel(n){return (n>=1000000?(n/1000000)+' MΩ':n>=1000?(n/1000)+' kΩ':n+' Ω')}
function resistorDescription(n,tol=5,bandMode='auto'){let r=resistorBands(n,tol,bandMode);return r.bands.map(b=>b[0]).join(' · ')+' · '+r.tolLabel+' ('+r.bands.length+' bant)'+(r.exact?'':' · Yaklaşık '+ohmLabel(r.nominal))}
function drawPart(g,t,p={},state={},mini=false){
 const d=defs[t],w=d.w,h=d.h;g.save();g.lineWidth=1;let active=state.active||0;
 if(t==='esp'){
   rr(g,0,0,w,h,9,'#080d10','#677b83');rr(g,3,3,w-6,h-6,8,grad(g,0,0,h,'#273b3c','#101c20'),'#3d575c');
   for(let side of [9,161]){rr(g,side-7,14,14,283,3,'#060a0d','#35454b');for(let i=0;i<15;i++){let y=25+i*19;rr(g,side-5,y-5,10,10,2,'#c99d45','#f3d591');rr(g,side-2.6,y-2.6,5.2,5.2,1,'#303d3e')}}
   for(let i=0;i<15;i++){let y=25+i*19;text(g,leftPins[i],24,y,9,'#d8e7dc','left',true);text(g,rightPins[i]==='GND2'?'GND':rightPins[i],146,y,9,'#d8e7dc','right',true)}
   rr(g,46,12,78,106,3,'#094131','#519071');rr(g,50,16,70,31,2,'#163a28');g.strokeStyle='#b3a065';g.lineWidth=2;g.beginPath();g.moveTo(57,38);g.lineTo(57,23);g.lineTo(65,23);g.lineTo(65,37);g.lineTo(73,37);g.lineTo(73,23);g.lineTo(81,23);g.lineTo(81,37);g.lineTo(89,37);g.lineTo(89,23);g.lineTo(109,23);g.lineTo(109,37);g.stroke();
   rr(g,49,49,72,65,3,grad(g,49,49,65,'#e3e5db','#a5afa9'),'#7f9690');text(g,'ESP32',85,67,15,'#3b4e4b','center',true);text(g,'WROOM-32',85,83,9,'#4b5c58');text(g,'CE  FCC',85,100,9,'#5d6c66');
   for(let i=0;i<8;i++){line(g,45,55+i*8,49,55+i*8,'#d3bd7b',2);line(g,121,55+i*8,125,55+i*8,'#d3bd7b',2)}
   text(g,'ESP32 DEVKIT V1',85,133,9,'#b9cbbf','center',true);rr(g,65,152,42,42,3,'#090e12','#7a8a8d');for(let i=0;i<8;i++){line(g,61,157+i*4.7,65,157+i*4.7,'#a1aeae',1.6);line(g,107,157+i*4.7,111,157+i*4.7,'#a1aeae',1.6);line(g,70+i*4.7,147,70+i*4.7,152,'#a1aeae',1.6);line(g,70+i*4.7,194,70+i*4.7,199,'#a1aeae',1.6)}
   text(g,'CP2102',86,173,8,'#bec9cb');for(let i=0;i<8;i++){let x=50+(i%4)*23,y=211+Math.floor(i/4)*22;rr(g,x,y,12,5,1,i%2?'#c7bfa0':'#a1a4ae');rr(g,x+4,y,4,5,0,'#414947')}
   rr(g,52,256,25,25,3,'#545b5c','#818b8b');circle(g,64.5,268.5,7,'#161c20','#969a99');rr(g,94,256,25,25,3,'#545b5c','#818b8b');circle(g,106.5,268.5,7,'#161c20','#969a99');text(g,'EN',64,290,8,'#e4eee4');text(g,'BOOT',106,290,8,'#e4eee4');
   if(state.power){g.shadowBlur=15;g.shadowColor='#e83238'}rr(g,44,238,7,5,1,state.power?'#ff4c53':'#6b3638');g.shadowBlur=0;if(active){g.shadowBlur=16;g.shadowColor='#329aff'}rr(g,120,238,7,5,1,active?'#63b6ff':'#324659');g.shadowBlur=0;
   rr(g,63,294,44,28,3,grad(g,63,294,28,'#e5e7e5','#929c9b'),'#e9edeb');rr(g,69,315,32,6,2,'#171d21');text(g,'USB',85,304,9,'#56605f');
 }else if(t==='uno'){
   rr(g,0,0,w,h,12,'#0c2936','#53798a');rr(g,3,3,w-6,h-6,10,grad(g,0,0,h,'#087e98','#07556b'),'#36a8b1');
   for(const [x,y] of [[13,38],[13,165],[271,40],[271,166]])circle(g,x,y,6,'#123943','#8bbabe');
   for(let i=0;i<unoTop.length;i++){let q=unoPins[i];rr(g,q.x-6,q.y-6,12,12,2,'#17252b','#54727d');rr(g,q.x-3.5,q.y-3.5,7,7,1,'#c7aa64','#edda9b');circle(g,q.x,q.y,2.5,'#172a30');if(!mini)text(g,unoLabel(q.id),q.x,26,7.4,'#eaf9f3','center',true)}
   for(let i=0;i<unoBottom.length;i++){let q=unoPins[unoTop.length+i];rr(g,q.x-6,q.y-6,12,12,2,'#17252b','#54727d');rr(g,q.x-3.5,q.y-3.5,7,7,1,'#d2b979','#edda9b');circle(g,q.x,q.y,2.5,'#172a30');if(!mini)text(g,unoLabel(q.id),q.x,177,7.4,'#eaf9f3','center',true)}
   rr(g,0,54,62,53,4,grad(g,0,54,53,'#d6dbdc','#849ca5'),'#e7e8e6');rr(g,2,61,17,39,3,'#273b42','#7e8f91');rr(g,21,61,35,39,2,'#b3c4c8','#d5e2e3');text(g,'USB',38,81,10,'#364a50','center',true);
   rr(g,0,129,48,34,5,'#131c21','#a0b0b0');circle(g,13,146,10,'#050e15','#6b7981');rr(g,50,127,14,40,3,'#20373f','#b8c9c8');circle(g,57,135,5,'#c9cbd0');circle(g,57,156,5,'#c9cbd0');
   rr(g,73,56,40,35,4,'#1b2528','#98b5b5');for(let i=0;i<6;i++){line(g,69,60+i*5,73,60+i*5,'#b9cbca',1.4);line(g,113,60+i*5,117,60+i*5,'#b9cbca',1.4)}
   rr(g,110,110,128,38,4,'#111b20','#a0b1b2');for(let i=0;i<14;i++){line(g,115+i*8.7,104,115+i*8.7,110,'#b7c9c9',2);line(g,115+i*8.7,148,115+i*8.7,154,'#b7c9c9',2)}circle(g,119,119,3.5,'#394950');text(g,'ATMEGA328P',174,128,12,'#b8d2d5','center',true);
   text(g,'ARDUINO',170,55,17,'#f0fcff','center',true);text(g,'UNO R3',170,77,21,'#f0fcff','center',true);text(g,'DIGITAL  ·  PWM ~',170,40,8.5,'#d0f2ec','center',true);text(g,'POWER',94,164,8,'#d0f2ec','center',true);text(g,'ANALOG IN',226,164,8,'#d0f2ec','center',true);
   rr(g,235,49,21,21,3,'#b1c2c2','#dce7e4');circle(g,245.5,59.5,6,'#a23932','#e0b2a3');text(g,'RESET',245,77,7,'#d0f2ec','center',true);
   for(const [x,label,on,col] of [[133,'ON',state.power,'#74edb1'],[154,'L',active,'#ffc74d'],[175,'TX',0,'#f3b757'],[196,'RX',0,'#f3b757']]){if(on){g.shadowColor=col;g.shadowBlur=12}rr(g,x,93,8,5,1,on?col:'#33564d');g.shadowBlur=0;text(g,label,x+4,88,7,'#e7f4e7','center',true)}
 }else if(t==='bread'||t==='breadLarge'){const cols=t==='breadLarge'?30:12,x0=t==='breadLarge'?26:30,dx=t==='breadLarge'?18:24;rr(g,0,0,w,h,7,grad(g,0,0,h,'#e9ece9','#bbc5c6'),'#a9b9b8');rr(g,5,84,w-10,24,4,'#c5cecb','#a9b2b0');line(g,16,5,w-16,5,'#d45052',2);line(g,16,h-6,w-16,h-6,'#4a8abd',2);for(const q of d.pins){rr(g,q.x-3,q.y-3,6,6,1,'#45505a','#f4f6f5')}for(let i=0;i<cols;i++)text(g,i+1,x0+i*dx,93,t==='breadLarge'?7:8,'#65706f');text(g,'+',10,12,9,'#b54547');text(g,'−',10,174,9,'#4b739a');
 }else if(t==='led'||t==='rgb'){let col=t==='led'?(p.color||'#ef4444'):(state.rgb||'#e4eff4');let on=active>0.02;for(const q of d.pins)line(g,q.x,48,q.x,q.y,'#b8c4c7',4);g.shadowColor=col;g.shadowBlur=on?4+active*22:0;let bw=w-17;rr(g,8,5,bw,53,24,on?col:grad(g,0,5,50,t==='rgb'?'#adbdc3':col,t==='rgb'?'#596d76':'#602b2f'),'#e3e5e563');g.shadowBlur=0;rr(g,5,48,w-10,12,5,on?col:'#752d36','#b6c0c3');rr(g,17,13,8,24,4,'#ffffff55');if(on){g.globalAlpha=.25+active*.75;circle(g,w/2,26,9,'#fff6d7');g.globalAlpha=1}text(g,t==='led'?'A    K':'R  K  G  B',w/2,h-11,8,'#afbdc3');
 }else if(t==='resistor'){line(g,0,19,w,19,'#b8c6c9',4);rr(g,26,7,68,24,10,grad(g,0,7,24,'#e6cba1','#b18d5d'),'#a7865e');let {bands}=resistorBands(p.ohms,p.tolerance??5,p.bandMode||'auto');let bandX=bands.length===4?[36,49,62,81]:[33,43,53,63,81];bands.forEach((c,i)=>rr(g,bandX[i],7,5,24,1,c[1]));
 }else if(t==='button'){rr(g,8,2,w-16,h-4,7,'#444b50','#84959a');for(let q of d.pins)line(g,q.x,q.y,q.x===0?12:w-12,q.y,'#c6d0d0',5);rr(g,16,8,w-32,h-16,5,'#20272b','#b2bcc0');circle(g,w/2,h/2,p.pressed?14:17,p.pressed?'#344d56':'#141b20','#63727a');circle(g,w/2-5,h/2-5,5,'#ffffff14');
 }else if(t==='pot'){pcb(g,w,h,'#225c64');circle(g,47,41,30,'#bac0b9','#44575a');circle(g,47,41,24,'#253c48','#c7d0d0');let a=(p.value??50)*Math.PI*1.5/100+Math.PI*.75;line(g,47,41,47+Math.cos(a)*19,41+Math.sin(a)*19,'#e7dfe7',3);text(g,(p.value??50)+'%',47,81,11,'#eafff7','center',true);
 }else if(t==='dht'){rr(g,8,2,w-16,h-13,7,grad(g,0,0,h,'#f3f4ef','#b8c7c8'),'#809296');for(let y=12;y<83;y+=10)for(let x=17;x<w-17;x+=10)rr(g,x,y,5,5,1,'#42565c');text(g,'DHT22',w/2,89,9,'#2c444b','center',true);
 }else if(t==='ultra'){pcb(g,w,h,'#1d6791');for(let x of [38,114]){circle(g,x,34,28,'#adb9bd','#dde5e5');circle(g,x,34,23,'#283239','#889da4');circle(g,x,34,18,'#111b21','#607781');for(let i=-12;i<=12;i+=4)line(g,x-12,34+i,x+12,34+i,'#4b606a',.7)}text(g,'HC-SR04',76,68,10,'#d7ecf3','center',true);
 }else if(t==='ldr'){pcb(g,w,h,'#295f75');circle(g,w/2,33,24,'#bd8746','#e9c77d');g.strokeStyle='#f0cc79';g.lineWidth=3;g.beginPath();for(let i=0;i<9;i++){let x=30+i*4, y=i%2?20:46;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();text(g,'LDR',w/2,65,10,'#e0edf0','center',true);
 }else if(t==='pir'){pcb(g,w,h,'#26794c');circle(g,w/2,42,37,'#d7e4e1','#edf4f0');for(let i=0;i<6;i++){let a=i*Math.PI/3;line(g,w/2,42,w/2+Math.cos(a)*32,42+Math.sin(a)*32,'#b8cbc6',1);circle(g,w/2+Math.cos(a)*18,42+Math.sin(a)*18,7,'#e6eeec','#c3d5d2')}text(g,'PIR',w/2,83,10,'#e0f3e8','center',true);
 }else if(t==='soil'){pcb(g,w,54,'#205c73');rr(g,15,34,45,77,4,'#252d38','#b2a760');for(let i=0;i<2;i++){rr(g,21+i*23,43,12,65,3,'#c7a449');line(g,27+i*23,53,27+i*23,100,'#967d45',2)}text(g,'SOIL',w/2,21,10,'#e4eadd','center',true);
 }else if(t==='flame'){pcb(g,w,h,'#1f6289');rr(g,27,1,24,46,10,'#15181d','#777e88');rr(g,18,50,41,17,3,'#131a21','#839098');text(g,'FLAME',w/2,80,9,'#d3e8ed','center',true);
 }else if(t==='buzzer'){circle(g,w/2,37,34,'#15191e','#798994');circle(g,w/2,37,25,'#212a31','#394950');circle(g,w/2,37,8,'#080b0e','#3d484c');text(g,'+',w/2+16,19,11,'#d6e6e8');if(active){for(let j=0;j<3;j++){g.strokeStyle='#56e0ba';g.lineWidth=1.5;g.beginPath();g.arc(w/2,37,35+j*5,-.5,.5);g.stroke()}}text(g,'BUZZER',w/2,72,8,'#abb9c1');
 }else if(t==='servo'){rr(g,5,18,w-10,62,7,grad(g,0,18,62,'#2c91c2','#124878'),'#62a9d4');rr(g,0,39,w,18,4,'#28698d','#6dacc8');rr(g,19,25,70,44,4,'#225e94','#83aace');text(g,'SG90',55,45,14,'#e5f3f8','center',true);circle(g,98,37,16,'#e2e7dc','#98a9a7');g.save();g.translate(98,37);g.rotate(((state.angle??90)-90)*Math.PI/180);rr(g,-6,-31,12,40,5,'#e4e8dc','#94a3a3');circle(g,0,-25,3,'#9daaa6');g.restore();text(g,(state.angle??90)+'°',55,65,10,'#e0edf3');
 }else if(t==='oled'||t==='lcd'){pcb(g,w,h,t==='lcd'?'#327247':'#245e7c');rr(g,9,10,w-18,h-30,5,'#1c2829','#7b9591');rr(g,15,16,w-30,h-42,3,t==='lcd'?'#718945':'#050b12','#272d2b');if(t==='lcd'){for(let j=0;j<2;j++)for(let i=0;i<16;i++)rr(g,20+i*(w-40)/16,21+j*23,(w-40)/16-1,18,1,'#536633')}let lines=state.text|| (mini?(t==='lcd'?['LittleCode','16 x 2']:['LittleCode','OLED 128x64']):['','']);lines.slice(0,2).forEach((l,i)=>text(g,l.slice(0,t==='lcd'?16:18),20,30+i*20,t==='lcd'?12:10,t==='lcd'?'#daef9e':'#75d5fe','left',true));
 }else if(t==='relay'){pcb(g,w,h,'#297497');rr(g,11,9,55,47,3,'#1f62a2','#a7c9ed');text(g,'RELAY',39,24,10,'#e3e7f7','center',true);text(g,'5V',39,39,9,'#d8e9f9');for(let i=0;i<3;i++){rr(g,77,9+i*16,24,15,2,'#236a42','#84aa93');circle(g,89,16+i*16,4,'#bccac5','#6a8276')}circle(g,15,63,3,active?'#5cff8c':'#2c5440');
 }else if(t==='switch'){rr(g,6,2,w-12,h-5,5,'#adb8bd','#778b92');rr(g,17,13,w-34,24,4,'#141d26','#607683');rr(g,p.on?48:21,13,23,24,3,'#69777e','#bac3c4');text(g,'OFF        ON',w/2,46,8,'#34464e');
 }else if(t==='cap'){rr(g,6,3,w-12,h-20,8,grad(g,0,0,h,'#3a4c55','#15202b'),'#84949e');rr(g,8,4,w-16,12,5,'#bfc8c9');line(g,17,9,w-17,9,'#829198',1);rr(g,36,16,8,54,2,'#a6b2ae');text(g,(p.uf||100)+'µF',25,40,9,'#e2e9e9','center',true);
 }else if(t==='diode'){line(g,0,17,w,17,'#abb9bc',4);rr(g,27,7,55,20,6,grad(g,0,7,20,'#47525b','#141c23'),'#5e727c');rr(g,68,7,5,20,1,'#c2cdca');
 }else if(t==='seven'){rr(g,4,2,w-8,h-12,5,'#1b2228','#79909a');const seg=[[33,15,73,15],[76,18,76,43],[76,49,76,73],[33,76,73,76],[30,49,30,73],[30,18,30,43],[33,45,73,45]];seg.forEach((s,i)=>line(g,...s,state.segs?.[i]?'#ff604f':'#503230',7));}
 if(['mpu','bmp','rtc','rfid','keypad','matrix','neopixel','stepper','motor','lamp','multimeter','sound','mq','ntc','tilt','touch','ir','reed','joystick','rain','hall','vibration','force','lm35','water','beam','encoder','ina'].includes(t)){
 const mod=()=>pcb(g,w,h,['bmp','ina','sound','mq','ntc','rain','water'].includes(t)?'#234c70':'#21674c');
 if(t==='keypad'){rr(g,2,2,w-4,h-15,7,'#292e34','#798995');let keys='123A456B789C*0#D';for(let i=0;i<16;i++){let x=8+i%4*32,y=8+Math.floor(i/4)*34;rr(g,x,y,28,28,4,p.key===keys[i]?'#30be99':'#505c69','#91a1ad');text(g,keys[i],x+14,y+14,14,'#fff','center',true)}}
 else if(t==='matrix'){pcb(g,w,h,'#2c5244');rr(g,8,4,w-16,h-19,5,'#171d22','#78958b');for(let row=0;row<8;row++)for(let col=0;col<8;col++){let lit=((state.rows?.[row]||0)>>(7-col))&1;circle(g,18+col*12,13+row*11.5,3.7,lit?'#ff6151':'#543137')}}
 else if(t==='neopixel'){circle(g,w/2,52,49,'#21373a','#73928c');circle(g,w/2,52,25,'#0c1719','#56766e');for(let i=0;i<8;i++){let a=i*Math.PI/4-Math.PI/2,x=w/2+37*Math.cos(a),y=52+37*Math.sin(a),col=state.pixels?.[i]??0;rr(g,x-8,y-8,16,16,4,col?'#'+(col&0xffffff).toString(16).padStart(6,'0'):'#dbded7','#a3bbb5');if(col)circle(g,x,y,4,'#fff9')}}
 else if(t==='stepper'||t==='motor'){let y= t==='stepper'?48:35;rr(g,12,12,w-24,h-26,10,grad(g,0,10,h,'#aebbc3','#576a73'),'#dae9ed');circle(g,w/2,y,25,'#7d9399','#e0e8e9');circle(g,w/2,y,13,'#485b60','#bbd0d2');g.save();g.translate(w/2,y);g.rotate((state.position||0)*.015+(active?Date.now()/120*active:0));rr(g,-3,-24,6,48,2,'#d0d9d8');g.restore();text(g,t==='stepper'?'28BYJ-48':'DC MOTOR',w/2,h-25,11,'#172d33','center',true)}
 else if(t==='lamp'){circle(g,w/2,27,22,active?'#fff7a3':'#a8aca1','#dedcc8');if(active){g.shadowBlur=18;g.shadowColor='#ffe893';circle(g,w/2,27,16,'#fff4a9');g.shadowBlur=0}rr(g,17,48,w-34,23,3,'#7b8587','#c0cbcb');for(let i=0;i<4;i++)line(g,18,52+i*4,w-18,52+i*4,'#bdc5c0',2)}
 else if(t==='multimeter'){rr(g,4,3,w-8,h-12,10,'#e3b437','#867128');rr(g,12,14,w-24,36,5,'#23352c','#a9c0a0');text(g,state.reading||'0.00 V',w/2,32,16,'#cdefa5','center',true);circle(g,w/2,77,21,'#29353a','#f3d27a');line(g,w/2,77,w/2+12,65,'#fff',3);circle(g,30,h-20,6,'#e34d50','#6e3333');circle(g,w-30,h-20,6,'#24262a','#bac4b9')}
 else if(t==='rfid'){mod();for(let i=0;i<7;i++)rr(g,9+i*5,8+i*4,w-18-i*10,66-i*8,5,null,'#d1ac67');rr(g,42,80,45,15,3,'#151d24','#91a4a1');text(g,p.cardPresent?'KART VAR':'RC522',w/2,87,9,p.cardPresent?'#65f1b4':'#e3ecee','center',true)}
 else if(t==='rtc'){mod();circle(g,31,30,23,'#c3c7c6','#e2e5dd');circle(g,31,30,16,'#b4b7b3','#818f8b');text(g,'CR2032',31,30,8,'#465559','center',true);rr(g,70,14,31,33,3,'#151d24','#869d98');text(g,'DS1307',85,30,8,'#e3ebe9');}
 else if(t==='joystick'||t==='encoder'){mod();circle(g,w/2,41,31,'#919c9d','#d5dcd6');circle(g,w/2,41,25,'#202d35','#89a19e');if(t==='joystick'){let x=w/2+(p.x-50)*.28,y=41+(p.y-50)*.28;circle(g,x,y,17,'#434e55','#8d9fa6');circle(g,x,y,9,'#65747b')}else{let a=p.value/100*Math.PI*2;line(g,w/2,41,w/2+Math.sin(a)*21,41-Math.cos(a)*21,'#e0e8e8',3)}text(g,t==='joystick'?'XY JOYSTICK':'ENCODER',w/2,h-23,10,'#e8f1ef','center',true)}
 else if(['mq','sound','ntc','tilt','touch','ir','reed','rain','hall','vibration','force','lm35','water','beam'].includes(t)){mod();
 if(t==='mq'){circle(g,w/2,31,25,'#aebbbd','#e1eaec');circle(g,w/2,31,20,'#8b9b9e','#c8d7d5');for(let y=18;y<46;y+=4)for(let x=26;x<63;x+=4)circle(g,x,y,1,'#42575b')}
 else if(t==='sound'){circle(g,w/2,25,18,'#bcc4c7','#edf0ea');circle(g,w/2,25,5,'#152126');rr(g,24,47,35,13,3,'#172532','#94a7ae')}
 else if(t==='rain'||t==='water'||t==='force'){rr(g,12,9,w-24,h-38,3,'#25483b','#a1a77e');for(let i=0;i<7;i++)line(g,17+i*(w-34)/6,14,17+i*(w-34)/6,h-36,'#cbad69',2)}
 else if(t==='touch'){rr(g,13,9,w-26,47,10,'#9b5f41','#e2b574');circle(g,w/2,32,16,'#bb8551','#e5c98b');text(g,'TOUCH',w/2,32,8,'#493127','center',true)}
 else if(t==='ir'||t==='beam'){for(let x of [24,w-24]){rr(g,x-11,7,22,32,11,'#252d37','#aeb7bc');circle(g,x,20,6,t==='ir'?'#753e35':'#141b22')}rr(g,24,47,w-48,12,2,'#1b2931')}
 else {rr(g,22,12,w-44,39,5,'#172027','#879c9e');line(g,27,49,27,60,'#bbc4c3',2);line(g,w/2,49,w/2,60,'#bbc4c3',2);line(g,w-27,49,w-27,60,'#bbc4c3',2)}
 text(g,({mq:'MQ-2',ntc:'NTC',sound:'MIC',tilt:'TILT',touch:'TTP223',ir:'IR',reed:'REED',rain:'RAIN',hall:'HALL',vibration:'SW-420',force:'FSR',lm35:'LM35',water:'LEVEL',beam:'OPTIC'})[t],w/2,h-24,10,'#e8f4f2','center',true);
 if(p.active)circle(g,w-14,13,4,'#5bf2a4')}
 else {mod();rr(g,w*.25,12,w*.5,36,4,'#151f24','#9ab0ad');for(let i=0;i<5;i++){line(g,w*.2,16+i*7,w*.25,16+i*7,'#d0c592',2);line(g,w*.75,16+i*7,w*.8,16+i*7,'#d0c592',2)}text(g,t==='mpu'?'MPU6050':t==='bmp'?'BMP280':'INA219',w/2,30,10,'#d7ecec','center',true);text(g,'I²C 0x'+(p.address||0).toString(16).toUpperCase(),w/2,h-23,10,'#e8f4f2','center',true)}
 }
 if(!isBoard(t)&&t!=='bread'&&t!=='resistor'&&t!=='diode'){for(const q of d.pins){if(t!=='button')line(g,q.x,q.y-12,q.x,q.y,'#bdc9c8',2.5);if(!mini&&t!=='led'&&t!=='rgb'&&t!=='seven'&&t!=='relay'&&q.id.length<=5)text(g,q.id,q.x,q.y-15,7,'#e3f2f3','center',true)}}
 if(!mini&&t!=='bread')for(const q of d.pins){circle(g,q.x,q.y,3.9,'#b6cbd0','#0b202a');circle(g,q.x,q.y,1.8,'#687f88')}
 g.restore();
}
function ep(id,p){return {id,p:String(p)}}
function endpoints(w){return [w.a,w.b]}
const refPrefix=t=>({resistor:'R',led:'LED',rgb:'RGB',button:'BTN',switch:'SW',esp:'U',uno:'U',cap:'C',diode:'D',buzzer:'BZ',servo:'SRV',motor:'M',pot:'RV',relay:'K',bread:'BB',breadLarge:'BB',lamp:'L',multimeter:'VM',lcd:'LCD',oled:'OLED',seven:'DISP',dht:'DHT',ultra:'US',pir:'PIR',ldr:'LDR'})[t]||'P';
function nextRef(t,extraUsed=null){const pre=refPrefix(t);const used=extraUsed||new Set((parts||[]).map(x=>x.ref).filter(Boolean));let n=1;while(used.has(pre+n))n++;const r=pre+n;used.add(r);return r}
function make(t,x,y,props={}){return{id:uid(),ref:nextRef(t),t,x,y,rotation:0,props:{...standardProps(t),...props}}}
function getPart(id){return parts.find(p=>p.id===id)}
function partPoint(p,x,y){let d=defs[p.t],a=(p.rotation||0)*Math.PI/180,c=Math.cos(a),z=Math.sin(a),u=x-d.w/2,v=y-d.h/2;return{x:p.x+d.w/2+u*c-v*z,y:p.y+d.h/2+u*z+v*c}}
function partBounds(p){let d=defs[p.t],q=[[0,0],[d.w,0],[0,d.h],[d.w,d.h]].map(([x,y])=>partPoint(p,x,y));return {x:Math.min(...q.map(v=>v.x)),y:Math.min(...q.map(v=>v.y)),w:Math.max(...q.map(v=>v.x))-Math.min(...q.map(v=>v.x)),h:Math.max(...q.map(v=>v.y))-Math.min(...q.map(v=>v.y))}}
function getPin(e){let p=getPart(e.id),q=p&&defs[p.t].pins.find(q=>q.id===e.p);return q?partPoint(p,q.x,q.y):null}
function edge(a,b,color='#24c8a4'){return {id:uid(),a,b,color}}
const key=e=>e.id+':'+e.p;
function same(a,b){return a&&b&&a.id===b.id&&a.p===b.p}
const isBread=t=>t==='bread'||t==='breadLarge';
function breadboardContacts(){
 const breads=parts.filter(p=>isBread(p.t));
 if(!breads.length)return [];
 const hits=[];
 for(let b of breads){
  const holes=defs[b.t].pins.map(q=>({id:q.id,pt:partPoint(b,q.x,q.y)}));
  for(let p of parts){
   if(isBread(p.t)||isBoard(p.t))continue;
   for(const q of defs[p.t].pins){
    const pt=partPoint(p,q.x,q.y);
    let best=null,bd=10;
    for(const h of holes){const d=Math.hypot(pt.x-h.pt.x,pt.y-h.pt.y);if(d<bd){bd=d;best=h}}
    if(best)hits.push({partId:p.id,pinId:q.id,breadId:b.id,holeId:best.id,pt:best.pt});
   }
  }
 }
 return hits;
}
function snapToBreadboard(p){
 if(!p||isBread(p.t)||isBoard(p.t))return false;
 const breads=parts.filter(x=>isBread(x.t));
 if(!breads.length)return false;
 const firstPin=defs[p.t].pins[0];
 if(!firstPin)return false;
 const p0=partPoint(p,firstPin.x,firstPin.y);
 let best=null,bd=18;
 for(let b of breads){
  for(const q of defs[b.t].pins){
   const hp=partPoint(b,q.x,q.y);
   const d=Math.hypot(p0.x-hp.x,p0.y-hp.y);
   if(d<bd){bd=d;best=hp}
  }
 }
 if(!best)return false;
 p.x=Math.round(p.x+(best.x-p0.x));
 p.y=Math.round(p.y+(best.y-p0.y));
 return true;
}
function linkGraph(){
 const m=new Map();function conn(a,b){let k=key(a),l=key(b);if(!m.has(k))m.set(k,new Set());if(!m.has(l))m.set(l,new Set());m.get(k).add(l);m.get(l).add(k)}
 wires.forEach(w=>conn(w.a,w.b));
 // Breadboard deliklerine oturan bileşen pinlerini elektriksel olarak ilgili deliğe bağla
 for(const c of breadboardContacts())conn(ep(c.partId,c.pinId),ep(c.breadId,c.holeId));
 for(let p of parts){const join=(a,b)=>conn(ep(p.id,a),ep(p.id,b));
 if(p.t==='button'){join('1','3');join('2','4');if(p.props.pressed)join('1','2')}
 if(p.t==='switch')join('2',p.props.on?'3':'1');if(p.t==='keypad'&&p.props.key){let idx='123A456B789C*0#D'.indexOf(p.props.key);if(idx>=0)join('R'+(Math.floor(idx/4)+1),'C'+(idx%4+1))}
 if(isBread(p.t)){const cols=p.t==='breadLarge'?30:12;for(let i=1;i<=cols;i++)for(let j=1;j<5;j++){join('A'+i,String.fromCharCode(65+j)+i);join('F'+i,String.fromCharCode(70+j)+i)}for(let i=2;i<=cols;i++){join('P1','P'+i);join('N1','N'+i)}}
 if(isBoard(p.t))join('GND','GND2');if(p.t==='uno'){join('GND','GND3');join('18','SDA');join('19','SCL');join('5V','IOREF')}
 }
 const br=board();
 if(br){const reach=(e)=>{let seen=new Set([key(e)]),todo=[key(e)];while(todo.length)for(let k of m.get(todo.pop())||[])if(!seen.has(k)){seen.add(k);todo.push(k)}return seen};
 for(let p of parts.filter(p=>p.t==='relay')){let source=reach(ep(p.id,'VCC')),ground=reach(ep(p.id,'GND')),input=reach(ep(p.id,'IN'));let powered=profile().power.some(rail=>source.has(key(ep(br.id,rail))))&&ground.has(key(ep(br.id,'GND')));let signal=powered&&(profile().power.some(rail=>input.has(key(ep(br.id,rail))))||boardPins().some(q=>input.has(key(ep(br.id,q.id)))&&pinModes[q.id]===1&&(pinState[q.id]||0)>.5));conn(ep(p.id,'COM'),ep(p.id,signal?'NO':'NC'))}}
 return m
}
let graph=null;let dcCache=null,netCache=new Map(),capState={},capDt=.02,lastCapTime=0;function net(e){graph=graph||linkGraph();let out=new Set([key(e)]),todo=[key(e)];while(todo.length)for(let n of graph.get(todo.pop())||[])if(!out.has(n)){out.add(n);todo.push(n)}return out}
function invalidate(){graph=null;netCache=new Map();dcCache=null}
function isBoard(t){return t==='esp'||t==='uno'}
function board(){return parts.find(p=>isBoard(p.t))}
function boardType(){return board()?.t||preferredBoard}
function isUno(){return boardType()==='uno'}
const boardProfiles={esp:{name:'ESP32 DevKit V1',short:'ESP32',v:3.3,adc:12,builtin:'2',power:['3V3','VIN'],i2c:[21,22],spi:[18,19,23,5]},uno:{name:'Arduino Uno R3',short:'Arduino Uno',v:5,adc:10,builtin:'13',power:['3V3','5V','IOREF'],i2c:[18,19],spi:[13,12,11,10]}};
function profile(){return boardProfiles[boardType()]}
function boardPins(){return defs[boardType()].pins.filter(q=>/^\d+$/.test(q.id))}
function boardPinLabel(n){return isUno()?(/^1[4-9]$/.test(String(n))?'A'+(+n-14):'D'+n):'GPIO '+n}
function pinAlias(n){if(isUno()){if(/^A[0-5]$/i.test(String(n)))return String(14+Number(String(n)[1]));if(n==='SDA')return '18';if(n==='SCL')return '19'}return String(n)}
function sensorRail(p){let b=board();if(!b)return profile().v;if(!isUno())return 3.3;if(defs[p.t].pins.some(q=>q.id==='VCC')&&connected(ep(p.id,'VCC'),ep(b.id,'3V3')))return 3.3;return 5}
function boardADC(n){return isUno()?Number(n)>=14&&Number(n)<=19:adcPins.has(String(n))}
function adcReferenceVoltage(){if(!isUno())return 3.3;if(adcReferenceMode===3)return 1.1;if(adcReferenceMode===0){let b=board();return b?Math.max(.001,volts(ep(b.id,'AREF'))):.001}return 5}
function syncBoardUI(){let b=board();if(b)preferredBoard=b.t;let p=profile();$('boardSelect').value=boardType();$('boardDetail').textContent=b?'· '+p.v+' V · '+p.adc+' bit ADC':'· Kart ekleyin';$('editorBoard').textContent='Arduino C++ · '+p.short;$('circuit').setAttribute('aria-label',p.name+' devre çalışma alanı')}
function resetBoardBuses(){adcBits=profile().adc;adcReferenceMode=1;i2cPins=[...profile().i2c];spiPins=[...profile().spi]}
function connected(a,b){return net(a).has(key(b))}
function hasPower(p){let b=board();if(!b)return false;let pins=defs[p.t].pins.map(q=>q.id);let supply=pins.includes('VCC')?'VCC':null,ground=pins.includes('GND')?'GND':null;return (!supply||profile().power.some(rail=>connected(ep(p.id,supply),ep(b.id,rail))))&&(!ground||connected(ep(p.id,ground),ep(b.id,'GND')))}
/* Canonical ideal nets plus resistive / semiconductor electrical model. */
function nodeOf(e){let k=key(e);if(netCache.has(k))return netCache.get(k);let ns=net(e),id=[...ns].sort()[0];for(let n of ns)netCache.set(n,id);return id}
function physicalSources(high=false){
 const b=board(),src=[];if(!b)return src;
 const add=(id,endpoint,v,r,kind='')=>src.push({id,node:nodeOf(endpoint),v,r,kind});
 add('GND',ep(b.id,'GND'),0,.02,'rail');add('3V3',ep(b.id,'3V3'),3.3,.12,'rail');add(isUno()?'5V':'VIN',ep(b.id,isUno()?'5V':'VIN'),5,.2,'rail');
 for(let q of boardPins()){let n=q.id,m=pinModes[n];if(m===1){let v=pinState[n]||0;add('GPIO'+n,ep(b.id,n),profile().v*(high&&v>0?1:v),18,'gpio')}else if(m===2||m===3)add('PULL'+n,ep(b.id,n),m===2?profile().v:0,isUno()?30000:45000,'pull')}
 for(let p of parts){if(!hasPower(p))continue;let signal={pot:'SIG',ldr:'AO',soil:'AO',pir:'OUT',flame:'DO',sound:'AO',mq:'AO',ntc:'AO',tilt:'DO',touch:'OUT',ir:'OUT',reed:'OUT',joystick:'X',rain:'AO',hall:'DO',vibration:'DO',force:'AO',lm35:'AO',water:'AO',beam:'DO',encoder:'A'}[p.t];if(signal){let val={pot:p.props.value,ldr:p.props.light,soil:p.props.moisture,pir:+p.props.motion*100,flame:+p.props.detected*100,sound:p.props.level,mq:p.props.level,ntc:(p.props.temperature+20)/100*100,tilt:+p.props.active*100,touch:+p.props.active*100,ir:+p.props.active*100,reed:+p.props.active*100,joystick:p.props.x,rain:p.props.level,hall:+p.props.active*100,vibration:+p.props.active*100,force:p.props.level,lm35:Math.max(0,p.props.temperature/330*100),water:p.props.level,beam:+p.props.active*100,encoder:([0,0,1,1][Math.round(p.props.value)%4])*100}[p.t];add(p.id+':'+signal,ep(p.id,signal),(p.t==='lm35'?Math.max(0,p.props.temperature*.01):Math.max(0,Math.min(1,val/100))*sensorRail(p)),100,'sensor');if(p.t==='encoder'){add(p.id+':B',ep(p.id,'B'),[0,1,1,0][Math.round(p.props.value)%4]*sensorRail(p),100,'sensor');add(p.id+':SW',ep(p.id,'SW'),p.props.pressed?0:sensorRail(p),100,'sensor')}if(p.t==='joystick'){add(p.id+':Y',ep(p.id,'Y'),p.props.y/100*sensorRail(p),100,'sensor');add(p.id+':SW',ep(p.id,'SW'),p.props.pressed?0:sensorRail(p),100,'sensor')}}
 }
 return src
}
function physicalBranches(){
 let out=[];const add=(p,id,a,b,r,kind='resistor',offset=0)=>out.push({id:p.id+id,a:nodeOf(ep(p.id,a)),b:nodeOf(ep(p.id,b)),r:Math.max(.01,r),kind,offset});
 for(let p of parts){
 if(p.t==='resistor')add(p,'','1','2',p.props.ohms);
 else if(p.t==='led')add(p,'','A','K',15,'diode',p.props.color==='#f24646'?1.9:2.0);
 else if(p.t==='rgb')for(let [k,v] of [['R',1.9],['G',2.1],['B',2.7]])add(p,k,k,'K',15,'diode',v);
 else if(p.t==='seven')for(let k of 'ABCDEFG')add(p,k,k,'K',15,'diode',1.9);
 else if(p.t==='diode')add(p,'','A','K',2,'diode',.65);
 else if(p.t==='cap')add(p,'','+','-',Math.max(.01,capDt/((p.props.uf||100)*1e-6)),'capacitor',capState[p.id]||0);
 else if(p.t==='buzzer')add(p,'','+','-',120);
 else if(p.t==='motor')add(p,'','+','-',40);
 else if(p.t==='lamp')add(p,'','+','-',100);else if(p.t==='ina')add(p,'','IN+','IN-',.1);
 }
 return out
}
function dc(){if(dcCache)return dcCache;let sources=physicalSources(),branches=physicalBranches(),nodes=[...new Set([...sources.map(s=>s.node),...branches.flatMap(b=>[b.a,b.b])])];let avg=CircuitDC.solve({nodes,sources,branches});let pwm=Object.entries(pinState).filter(([k,v])=>pinModes[k]===1&&v>0&&v<1);let peak=pwm.length?CircuitDC.solve({nodes,sources:physicalSources(true),branches}):avg;dcCache={avg,peak,branches,sources};return dcCache}
function volts(e){return dc().avg.volts[nodeOf(e)]??0}
function voltage(e){return Math.max(0,Math.min(1,volts(e)/profile().v))}
function current(p,ch=''){return dc().avg.amps[p.id+ch]||0}
function ledCurrent(p,ch=''){let x=dc(),branch=x.branches.find(q=>q.id===p.id+ch);if(!branch)return 0;let peak=x.peak.amps[p.id+ch]||0;if(x.peak===x.avg)return peak;
 // Find PWM source on either side of the diode through resistive paths.
 let visited=new Set([branch.a,branch.b]),todo=[branch.a,branch.b];while(todo.length){let n=todo.pop();for(let q of x.branches){if(q.kind!=='resistor')continue;let next=q.a===n?q.b:q.b===n?q.a:null;if(next&&!visited.has(next)){visited.add(next);todo.push(next)}}}
 let duty=1;for(let src of x.sources){if(src.kind==='gpio'&&visited.has(src.node)){let v=pinState[src.id.slice(4)];if(v>0&&v<1)duty=Math.min(duty,v)}}return peak*duty
}
function updateCaps(){let now=Date.now();if(!running||now-lastCapTime<25||!parts.some(p=>p.t==='cap'))return;capDt=Math.max(.001,Math.min(.1,(now-(lastCapTime||now-20))/1000));dcCache=null;for(let p of parts.filter(p=>p.t==='cap'))capState[p.id]=volts(ep(p.id,'+'))-volts(ep(p.id,'-'));lastCapTime=now;dcCache=null}
function pinComponent(gpio,type,signal){let b=board();if(!b)return null;return parts.find(p=>p.t===type&&hasPower(p)&&connected(ep(b.id,gpio),ep(p.id,signal)))}
function stateFor(p){if(!running)return {};let v=q=>voltage(ep(p.id,q)),diff=(a,b)=>Math.max(0,v(a)-v(b)),bright=k=>Math.min(1,Math.max(0,ledCurrent(p,k)/.0052));switch(p.t){
 case 'esp':case 'uno':return{power:true,active:pinState[boardProfiles[p.t].builtin]};
 case 'led':return{active:bright(''),current:ledCurrent(p)*1000};
 case 'rgb':{let rgb=['R','G','B'].map(q=>Math.round(bright(q)*255));return{active:Math.max(...rgb)/255,rgb:'rgb('+rgb.join(',')+')'}}
 case 'buzzer':return{active:diff('+','-')};
 case 'servo':return{angle:servoState[p.id]??90};
 case 'oled':case 'lcd':case 'matrix':case 'neopixel':case 'stepper':return{...(deviceState[p.id]||{}),text:displayText[p.id]||[]};
 case 'relay':return{active:hasPower(p)?v('IN'):0};
 case 'seven':return{segs:[...'ABCDEFG'].map(q=>bright(q)>.07)};
 case 'lamp':case 'motor':return{active:diff('+','-')};
 case 'multimeter':return {reading:(volts(ep(p.id,'+'))-volts(ep(p.id,'-'))).toFixed(2)+' V'};
 case 'cap':return{reading:(volts(ep(p.id,'+'))-volts(ep(p.id,'-'))).toFixed(2)+' V'};
 default:return{...deviceState[p.id]}}
}
function sourceConflict(){let ss=physicalSources(true).filter(s=>s.kind==='rail'||s.kind==='gpio'),groups=new Map();for(let s of ss){if(!groups.has(s.node))groups.set(s.node,[]);groups.get(s.node).push(s)}for(let set of groups.values())if(set.some(a=>set.some(b=>Math.abs(a.v-b.v)>.4)))return set.map(s=>s.id+' '+s.v.toFixed(1)+'V').join(' / ');return ''}
function directPowerConflict(){let b=board();if(!b)return '';for(let [a,c] of [['GND','3V3'],['GND',isUno()?'5V':'VIN'],['3V3',isUno()?'5V':'VIN']])if(connected(ep(b.id,a),ep(b.id,c)))return a+' ↔ '+c;return ''}
function seriesResistor(p,ch='A'){let start=nodeOf(ep(p.id,ch)),ends=new Set(physicalSources().filter(s=>s.kind==='rail'||s.kind==='gpio').map(s=>s.node));let b=board();if(b)for(let q of boardPins())ends.add(nodeOf(ep(b.id,q.id)));if(ends.has(start))return false;let resistors=physicalBranches().filter(x=>x.kind==='resistor'&&parts.some(p0=>p0.id===x.id&&p0.t==='resistor'));let todo=[start],seen=new Set(todo);while(todo.length){let n=todo.pop();for(let r of resistors){if(r.r<1)continue;let k=r.a===n?r.b:r.b===n?r.a:null;if(k&&ends.has(k))return true;if(k&&!seen.has(k)){seen.add(k);todo.push(k)}}}return false}
function worldToScreen(p){return{x:p.x*baseScale*zoom+baseOrigin.x+pan.x,y:p.y*baseScale*zoom+baseOrigin.y+pan.y}}
function screenToWorld(x,y){return{x:(x-baseOrigin.x-pan.x)/(baseScale*zoom),y:(y-baseOrigin.y-pan.y)/(baseScale*zoom)}}
function fit(){let minX=0,minY=0,maxX=780,maxY=550;if(parts.length){let bounds=parts.map(partBounds);minX=Math.min(0,...bounds.map(p=>p.x-35));minY=Math.min(0,...bounds.map(p=>p.y-55));maxX=Math.max(780,...bounds.map(p=>p.x+p.w+35));maxY=Math.max(550,...bounds.map(p=>p.y+p.h+45))}
 baseScale=Math.min(CW/(maxX-minX),CH/(maxY-minY));baseOrigin={x:(CW-(maxX-minX)*baseScale)/2-minX*baseScale,y:(CH-(maxY-minY)*baseScale)/2-minY*baseScale};zoom=1;pan={x:0,y:0};$('zoomLabel').textContent='100%';draw()}
function resize(){let r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);CW=r.width;CH=r.height;cv.width=Math.max(1,CW*dpr);cv.height=Math.max(1,CH*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);fit()}
function pinExit(ref,point){
 const p=ref&&getPart(ref.id),d=p&&defs[p.t],q=d&&d.pins.find(v=>v.id===ref.p);if(!q||isBread(p.t))return point;
 let edges=[{dist:q.x,x:-1,y:0},{dist:d.w-q.x,x:1,y:0},{dist:q.y,x:0,y:-1},{dist:d.h-q.y,x:0,y:1}].sort((a,b)=>a.dist-b.dist);let e=edges[0];
 // Board header rows have a fixed outward direction even at the corner pins.
 if(p.t==='uno')e=q.y<d.h/2?{dist:q.y,x:0,y:-1}:{dist:d.h-q.y,x:0,y:1};
 if(p.t==='esp')e=q.x<d.w/2?{dist:q.x,x:-1,y:0}:{dist:d.w-q.x,x:1,y:0};
 let a=(p.rotation||0)*Math.PI/180,dx=Math.round(e.x*Math.cos(a)-e.y*Math.sin(a)),dy=Math.round(e.x*Math.sin(a)+e.y*Math.cos(a));
 return{x:point.x+dx*(e.dist+13),y:point.y+dy*(e.dist+13)}
}
let wireRoutes=new Map(),routeGeometry='';
function syncWireRoutes(){let stamp=parts.map(p=>[p.id,p.x,p.y,p.rotation].join(':')).join('|')+';'+wires.map(w=>key(w.a)+'>'+key(w.b)+':'+JSON.stringify(w.bends||[])).join('|');if(stamp!==routeGeometry){routeGeometry=stamp;wireRoutes.clear()}}
function cachedWirePath(w,a,b){if(Array.isArray(w.bends)&&w.bends.length)return [a,...w.bends,b];let k=key(w.a)+'>'+key(w.b);if(!wireRoutes.has(k)){if(wireRoutes.size>1000)wireRoutes.clear();wireRoutes.set(k,wirePath(a,b,w.a,w.b,[...wireRoutes.values()].slice(-24)))}return wireRoutes.get(k)}
function wirePath(a,b,ar,br,occupied=[]){
 const u=pinExit(ar,a),v=pinExit(br,b),boxes=parts.filter(p=>!isBread(p.t)).map(partBounds);
 const candidates=[[u,{x:v.x,y:u.y},v],[u,{x:u.x,y:v.y},v]];
 const xs=[(u.x+v.x)/2,u.x-9,u.x+9,v.x-9,v.x+9],ys=[(u.y+v.y)/2,u.y-9,u.y+9,v.y-9,v.y+9];
 for(let r of boxes){xs.push(r.x-12,r.x+r.w+12);ys.push(r.y-12,r.y+r.h+12)}
 for(let path of occupied){for(let i=1;i<path.length;i++){let a=path[i-1],b=path[i];if(Math.abs(a.x-b.x)<.01)xs.push(a.x-8,a.x+8);if(Math.abs(a.y-b.y)<.01)ys.push(a.y-8,a.y+8)}}
 for(let x of new Set(xs))candidates.push([u,{x,y:u.y},{x,y:v.y},v]);
 for(let y of new Set(ys))candidates.push([u,{x:u.x,y},{x:v.x,y},v]);
 function score(path){let cost=0;for(let i=1;i<path.length;i++){let a=path[i-1],b=path[i];let horizontal=Math.abs(a.y-b.y)<.01;
  cost+=Math.hypot(a.x-b.x,a.y-b.y)+5;
  for(let r of boxes){let crossing=horizontal?a.y>r.y-3&&a.y<r.y+r.h+3&&Math.min(a.x,b.x)<r.x+r.w+3&&Math.max(a.x,b.x)>r.x-3:a.x>r.x-3&&a.x<r.x+r.w+3&&Math.min(a.y,b.y)<r.y+r.h+3&&Math.max(a.y,b.y)>r.y-3;if(crossing)cost+=10000}
  for(let path of occupied)for(let j=1;j<path.length;j++){let c=path[j-1],d=path[j],h0=Math.abs(c.y-d.y)<.01;if(horizontal!==h0)continue;if(horizontal&&Math.abs(a.y-c.y)<5)cost+=Math.max(0,Math.min(Math.max(a.x,b.x),Math.max(c.x,d.x))-Math.max(Math.min(a.x,b.x),Math.min(c.x,d.x)))*12;if(!horizontal&&Math.abs(a.x-c.x)<5)cost+=Math.max(0,Math.min(Math.max(a.y,b.y),Math.max(c.y,d.y))-Math.max(Math.min(a.y,b.y),Math.min(c.y,d.y)))*12}
 }return cost}
 let best=candidates[0],min=score(best);for(let i=1;i<candidates.length;i++){let n=score(candidates[i]);if(n<min){min=n;best=candidates[i]}}
 return [a,...best,b].filter((p,i,arr)=>!i||Math.hypot(p.x-arr[i-1].x,p.y-arr[i-1].y)>.01)
}
function pathDraw(g,a,b,col,width,ar,br,route){const ps=route||wirePath(a,b,ar,br);g.beginPath();g.moveTo(ps[0].x,ps[0].y);for(let i=1;i<ps.length;i++)g.lineTo(ps[i].x,ps[i].y);g.strokeStyle=col;g.lineJoin='round';g.lineCap='round';g.lineWidth=width;g.stroke()}
function draw(){if(!CW)return;let dpr=Math.min(2,devicePixelRatio||1);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,CW,CH);const style=getComputedStyle(document.body);ctx.fillStyle=style.getPropertyValue('--canvas').trim();ctx.fillRect(0,0,CW,CH);
 const s=baseScale*zoom;
 if(showGrid){const step=20*s,ox=(baseOrigin.x+pan.x)%step,oy=(baseOrigin.y+pan.y)%step;ctx.fillStyle=style.getPropertyValue('--grid').trim();for(let x=ox;x<CW;x+=step)for(let y=oy;y<CH;y+=step){ctx.beginPath();ctx.arc(x,y,Math.max(.65,Math.min(1.15,s)),0,Math.PI*2);ctx.fill()}}
 ctx.save();ctx.translate(baseOrigin.x+pan.x,baseOrigin.y+pan.y);ctx.scale(s,s);
 syncWireRoutes();
 const drawPartItem=(p)=>{let d=defs[p.t];ctx.save();ctx.translate(p.x+d.w/2,p.y+d.h/2);ctx.rotate((p.rotation||0)*Math.PI/180);ctx.translate(-d.w/2,-d.h/2);if(p.id===selected){ctx.setLineDash([5,4]);rr(ctx,-8,-8,d.w+16,d.h+16,8,null,'#38d7b2');ctx.setLineDash([])}ctx.shadowBlur=8;ctx.shadowColor='#0005';ctx.shadowOffsetY=3;drawPart(ctx,p.t,p.props,stateFor(p));ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.restore();if(!isBread(p.t)){let b=partBounds(p);const lbl=(p.ref?p.ref+' · ':'')+(p.t==='resistor'?ohmLabel(p.props.ohms):d.name);text(ctx,lbl,b.x+b.w/2,b.y+b.h+17,11.5,style.getPropertyValue('--muted').trim(),'center',true)}};
 // Katman 1: Breadboardlar (en alt katman)
 for(let p of parts.filter(x=>isBread(x.t)))drawPartItem(p);
 // Breadboard delik bağlantı halkaları
 const bbContacts=breadboardContacts();
 for(const c of bbContacts){circle(ctx,c.pt.x,c.pt.y,5.2,'rgba(53,212,166,.3)','#35d4a6')}
 // Katman 2: Kontrol kartları (ESP32 / Arduino UNO)
 for(let p of parts.filter(x=>isBoard(x.t)))drawPartItem(p);
 // Katman 3: Kablolar ve düzenlenebilir köşe noktaları
 for(let w of wires){let a=getPin(w.a),b=getPin(w.b);if(!a||!b)continue;let route=cachedWirePath(w,a,b);pathDraw(ctx,a,b,'#061316aa',5.5,w.a,w.b,route);if(w.id===selectedWire)pathDraw(ctx,a,b,'#d9fff1',7,w.a,w.b,route);pathDraw(ctx,a,b,w.color,3,w.a,w.b,route);if(running&&voltage(w.a)>.55){ctx.save();ctx.globalAlpha=.35;pathDraw(ctx,a,b,'#e2ffdc',1.3,w.a,w.b,route);ctx.restore()}}
 // Katman 4: Elektronik bileşenler (LED, direnç, buton, sensörler, ekranlar)
 for(let p of parts.filter(x=>x.t!=='bread'&&!isBoard(x.t)))drawPartItem(p);
 // Katman 5: Bağlantı terminalleri, seçili kablo köşe tutamaçları, aktif kablo önizleme ve etiketler
 for(let w of wires){for(let e of [w.a,w.b]){let q=getPin(e);if(q){circle(ctx,q.x,q.y,4.2,w.color,'#101d24');circle(ctx,q.x,q.y,1.6,'#e6f8f5')}}}
 const selW=wires.find(w=>w.id===selectedWire);
 if(selW&&Array.isArray(selW.bends)){selW.bends.forEach(pt=>{circle(ctx,pt.x,pt.y,6,'#ffffff','#0b7a5e');circle(ctx,pt.x,pt.y,2.5,'#35d4a6')})}
 if(wireStart){let a=getPin(wireStart);if(a){let target=hoverPin&&!same(hoverPin,wireStart)?getPin(hoverPin):mouseWorld;ctx.setLineDash([6,5]);pathDraw(ctx,a,target||mouseWorld,$('wireColor').value,3,wireStart,target!==mouseWorld?hoverPin:null);ctx.setLineDash([]);circle(ctx,a.x,a.y,6,'#35d6b4','#fff')}}
 if(hoverPin){let q=getPin(hoverPin),p=getPart(hoverPin.id);if(q&&p){circle(ctx,q.x,q.y,6,'#f7dd81','#fff');let label=defs[p.t].pins.find(x=>x.id===hoverPin.p).label;let ww=ctx.measureText(label).width+23;rr(ctx,q.x-ww/2,q.y-30,ww,22,5,'#0d212b','#64828a');text(ctx,label,q.x,q.y-19,11,'#fff','center',true)}}
 window.LCCircuitLab4?.drawProbes?.(ctx);
 ctx.restore();
}
function nearBendHandle(w,touch=false){
 const selW=wires.find(x=>x.id===selectedWire);
 if(!selW||!Array.isArray(selW.bends))return null;
 const rad=(touch?18:11)/(baseScale*zoom);
 for(let i=0;i<selW.bends.length;i++){
  if(Math.hypot(w.x-selW.bends[i].x,w.y-selW.bends[i].y)<rad)return {wire:selW,idx:i};
 }
 return null;
}
function closestPin(w,touch=false){let best=null,dist=(touch?18:11)/(baseScale*zoom);for(let p of [...parts].reverse())for(const q of defs[p.t].pins){const pt=partPoint(p,q.x,q.y),ds=Math.hypot(w.x-pt.x,w.y-pt.y);if(ds<dist){dist=ds;best=ep(p.id,q.id)}}return best}
function closestPart(w){return [...parts].reverse().find(p=>{let b=partBounds(p);return w.x>=b.x-3&&w.x<=b.x+b.w+3&&w.y>=b.y-3&&w.y<=b.y+b.h+3})}
function nearWire(w){syncWireRoutes();let best=null,min=8/(baseScale*zoom);for(let x of wires){let a=getPin(x.a),b=getPin(x.b);if(!a||!b)continue;let path=cachedWirePath(x,a,b);for(let i=1;i<path.length;i++){let p=path[i-1],q=path[i],dx=q.x-p.x,dy=q.y-p.y,f=Math.max(0,Math.min(1,((w.x-p.x)*dx+(w.y-p.y)*dy)/(dx*dx+dy*dy||1))),ds=Math.hypot(w.x-(p.x+f*dx),w.y-(p.y+f*dy));if(ds<min){min=ds;best=x}}}return best}
function pos(e){let r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function snapshot(){return JSON.stringify({parts,wires,board:boardType(),name:$('projectName').value,code:$('code').value})}
function remember(){history.push(snapshot());if(history.length>80)history.shift();future=[]}
function restore(s){let a=JSON.parse(s);stop(false);serialSamples=[];logicSamples=[];networkEvents=[];parts=a.parts;wires=a.wires;if(isBoard(a.board))preferredBoard=a.board;resetBoardBuses();if(typeof a.code==='string'){$('code').value=a.code;editorUpdate()}if(a.name)$('projectName').value=a.name;selected=selectedWire=wireStart=null;changed()}
function changed(){invalidate();syncBoardUI();$('circuitCount').textContent=parts.length+' eleman · '+wires.length+' kablo';properties();draw();autosave()}
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
function setTool(t){tool=t;wireStart=null;$('selectTool').classList.toggle('active',t==='select');$('wireTool').classList.toggle('active',t==='wire');$('canvasHint').textContent=t==='wire'?'Önce bir başlangıç pinine, ardından hedef pine tıklayın.':'Bir parçayı seçin veya pinlere tıklayarak kablo bağlayın.';draw()}
function selectPart(id){selected=id;selectedWire=null;properties();draw()}
function clickPin(q){if(!wireStart){wireStart=q;selected=null;selectedWire=null;$('canvasHint').textContent='Hedef pini seçin. Esc ile iptal edin.';properties()}else if(same(q,wireStart)){wireStart=null;$('canvasHint').textContent='Bağlantı iptal edildi.'}else{if(wires.some(w=>same(w.a,q)&&same(w.b,wireStart)||same(w.b,q)&&same(w.a,wireStart))){toast('Bu bağlantı zaten var.');wireStart=null}else{remember();wires.push(edge(wireStart,q,$('wireColor').value));wireStart=null;changed();toast('Kablo bağlandı.')} $('canvasHint').textContent='Başka bir pin seçerek yeni bağlantı ekleyin.'}draw()}
cv.addEventListener('pointerdown',e=>{if(e.button!==0&&e.button!==1&&e.pointerType!=='touch')return;let isTouch=e.pointerType==='touch';let s=pos(e),w=screenToWorld(s.x,s.y);let bh=nearBendHandle(w,isTouch);if(bh){e.preventDefault();drag={bend:bh,before:snapshot(),moved:false};cv.setPointerCapture(e.pointerId);return}let q=closestPin(w,isTouch);if((e.button===0||isTouch)&&q){if(window.LCCircuitLab4?.handlePinProbeClick?.(q)){e.preventDefault();return}e.preventDefault();let first=!wireStart;clickPin(q);if(first&&wireStart){drag={wire:true,s,from:q};cv.setPointerCapture(e.pointerId)}return}let p=closestPart(w);if(p&&(e.button===0||isTouch)){if(tool==='wire'){toast('Bağlantı için bir pin seçin.');return}selectPart(p.id);if(running&&p.t==='button'){p.props.pressed=true;invalidate();draw();properties();drag={press:p};cv.setPointerCapture(e.pointerId);return}if(running&&p.t==='switch'){p.props.on=!p.props.on;changed();return}drag={p,s,origin:{x:p.x,y:p.y},before:snapshot(),moved:false};cv.setPointerCapture(e.pointerId)}
 else{let w0=nearWire(w);if(w0&&(e.button===0||isTouch)){selected=null;selectedWire=w0.id;properties();draw()}else{selected=null;selectedWire=null;properties();drag={pan:true,s,origin:{...pan}};cv.setPointerCapture(e.pointerId)}}});
cv.addEventListener('dblclick',e=>{let s=pos(e),w=screenToWorld(s.x,s.y),w0=nearWire(w);if(!w0)return;remember();if(!Array.isArray(w0.bends))w0.bends=[];w0.bends.push({x:Math.round(w.x),y:Math.round(w.y)});selected=null;selectedWire=w0.id;changed();toast('Kablo köşe noktası eklendi; sürükleyerek düzenleyebilirsiniz.')});
cv.addEventListener('pointermove',e=>{let s=pos(e),w=screenToWorld(s.x,s.y);mouseWorld=w;if(drag?.bend){drag.moved=true;drag.bend.wire.bends[drag.bend.idx]={x:Math.round(w.x),y:Math.round(w.y)};invalidate()}else if(drag?.p){let dx=(s.x-drag.s.x)/(baseScale*zoom),dy=(s.y-drag.s.y)/(baseScale*zoom);if(Math.hypot(dx,dy)>3)drag.moved=true;if(drag.moved){drag.p.x=Math.round(drag.origin.x+dx);drag.p.y=Math.round(drag.origin.y+dy);snapToBreadboard(drag.p);invalidate()}}else if(drag?.pan){pan={x:drag.origin.x+s.x-drag.s.x,y:drag.origin.y+s.y-drag.s.y}}hoverPin=closestPin(w,e.pointerType==='touch');cv.style.cursor=nearBendHandle(w)?'move':hoverPin?'crosshair':drag?.p||drag?.pan?'grabbing':closestPart(w)?'grab':'default';draw()});
function release(e){if(drag?.wire&&e?.type==='pointerup'){let s=pos(e),target=closestPin(screenToWorld(s.x,s.y),e.pointerType==='touch');if(Math.hypot(s.x-drag.s.x,s.y-drag.s.y)>6&&target&&!same(target,drag.from)&&wireStart)clickPin(target)}if((drag?.p||drag?.bend)&&drag.moved){history.push(drag.before);future=[];changed()}if(drag?.press){drag.press.props.pressed=false;invalidate();properties()}drag=null;draw()}
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);cv.addEventListener('pointerleave',()=>{hoverPin=null;if(!drag)draw()});
function zoomTo(z,x=CW/2,y=CH/2){let w=screenToWorld(x,y);zoom=Math.max(.35,Math.min(3,z));let s=baseScale*zoom;pan={x:x-baseOrigin.x-w.x*s,y:y-baseOrigin.y-w.y*s};$('zoomLabel').textContent=Math.round(zoom*100)+'%';draw()}
cv.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();let p=pos(e);zoomTo(zoom*(e.deltaY<0?1.1:.9),p.x,p.y)}},{passive:false});
function freePosition(d,target){let overlap=(x,y)=>parts.some(p=>{let b=partBounds(p);return x<b.x+b.w+22&&x+d.w+22>b.x&&y<b.y+b.h+30&&y+d.h+30>b.y});let ox=Math.round(target.x-d.w/2),oy=Math.round(target.y-d.h/2);if(!overlap(ox,oy))return{x:ox,y:oy};for(let radius=1;radius<20;radius++){let opts=[];for(let i=-radius;i<=radius;i++)for(let j=-radius;j<=radius;j++)if(Math.max(Math.abs(i),Math.abs(j))===radius)opts.push([i,j]);opts.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));for(let [i,j] of opts){let x=ox+i*55,y=oy+j*55;if(x<10||y<70)continue;if(!overlap(x,y))return{x,y}}}return{x:Math.max(10,...parts.map(p=>p.x+defs[p.t].w+35)),y:110}}
function addPart(t,w=null){if(isBoard(t)&&board()){if(t!==board().t){switchBoard(t);return}toast('Bir projede yalnızca bir kontrol kartı kullanılır.');return}if(isBoard(t)&&running)stop(false);if(parts.length>=100){toast('Proje sınırı: 100 eleman.');return}remember();let d=defs[t],target=w||screenToWorld(CW*.58,CH*.42),xy=freePosition(d,target),p=make(t,xy.x,xy.y);parts.push(p);selected=p.id;selectedWire=null;changed();let pt=worldToScreen({x:p.x+d.w,y:p.y+d.h});if(pt.x>CW-15||pt.y>CH-15||pt.x<0||pt.y<0)fit();toast(d.name+' eklendi.')}
function rotateSelected(){let p=getPart(selected);if(!p){toast('Önce eleman seçin.');return}remember();p.rotation=((p.rotation||0)+90)%360;changed()}
$('canvasWrap').addEventListener('dragover',e=>e.preventDefault());$('canvasWrap').addEventListener('drop',e=>{e.preventDefault();let t=e.dataTransfer.getData('text/plain');if(defs[t]){let s=pos(e);addPart(t,screenToWorld(s.x,s.y))}});
function renderLibrary(){let cats=['Tümü','Kartlar','Sensörler','Girişler','Çıkışlar','Pasif','Ekranlar','Ölçüm','Haberleşme'];$('filters').innerHTML=cats.map(c=>'<button class="'+(c===filter?'active':'')+'" data-cat="'+c+'">'+c+'</button>').join('');$('filters').querySelectorAll('button').forEach(b=>b.onclick=()=>{filter=b.dataset.cat;renderLibrary()});let query=$('search').value.toLocaleLowerCase('tr'),list=Object.entries(defs).filter(([t,d])=>(filter==='Tümü'||d.cat===filter)&&(d.name+' '+d.desc+' '+d.cat).toLocaleLowerCase('tr').includes(query));$('libraryCount').textContent=list.length;$('parts').innerHTML='';for(let [t,d] of list){let el=document.createElement('button');el.className='part-card';el.draggable=true;el.title=d.name+' — eklemek için tıklayın';el.innerHTML='<canvas width="152" height="120"></canvas><strong>'+esc(d.name)+'</strong><small>'+esc(d.desc)+'</small>';el.onclick=()=>addPart(t);el.ondragstart=e=>e.dataTransfer.setData('text/plain',t);$('parts').append(el);let g=el.querySelector('canvas').getContext('2d'),s=Math.min(130/d.w,104/d.h);g.translate((152-d.w*s)/2,(120-d.h*s)/2);g.scale(s,s);drawPart(g,t,standardProps(t),{},true)}if(!list.length)$('parts').innerHTML='<div class="prop-empty">Bileşen bulunamadı.</div>'}
function properties(){let box=$('properties'),p=getPart(selected),w=wires.find(w=>w.id===selectedWire);if(w){box.innerHTML='<div class="property-title">Kablo <span>'+esc(getPart(w.a.id)?.t||'')+' · '+esc(w.a.p)+' → '+esc(getPart(w.b.id)?.t||'')+' · '+esc(w.b.p)+'</span></div><div class="prop-row"><label>Renk <input id="selectedColor" type="color" value="'+w.color+'"></label><button class="btn" id="addBendBtn">＋ Köşe ekle</button>'+(w.bends?.length?'<button class="btn" id="clearBendsBtn">↺ Otomatik rota</button>':'')+'<button class="btn" id="removeSelected">Kabloyu sil</button></div>';$('selectedColor').onchange=e=>{remember();w.color=e.target.value;changed()};$('addBendBtn').onclick=()=>{remember();let a=getPin(w.a),b=getPin(w.b);if(a&&b){if(!Array.isArray(w.bends))w.bends=[];w.bends.push({x:Math.round((a.x+b.x)/2),y:Math.round((a.y+b.y)/2)});changed();toast('Köşe tutamacı eklendi; sürükleyebilirsiniz.')}};if($('clearBendsBtn'))$('clearBendsBtn').onclick=()=>{remember();delete w.bends;changed()};$('removeSelected').onclick=remove;return}
 if(!p){box.innerHTML='<div class="property-title">Devre özellikleri <span>Eleman seçilmedi</span></div><div class="prop-empty">Bileşen kütüphanesinden eleman ekleyin. Elemanları breadboard deliklerine sürükleyerek otomatik oturtabilir, iki pine tıklayarak kablo bağlayabilir veya kabloya çift tıklayarak köşe noktası ekleyebilirsiniz.</div>';return}
 const eduOnly=new Set(['rfid','mpu','bmp','rtc','oled','lcd','neopixel','matrix','stepper','motor','pir','dht','ultra','mq','sound','flame']);
 const seated=breadboardContacts().filter(c=>c.partId===p.id);
 let d=defs[p.t],html='<div class="property-title">'+esc(d.name)+' <span>'+esc(p.t==='resistor'?ohmLabel(p.props.ohms):d.desc)+' · '+d.pins.length+' pin'+(seated.length?' · Breadboard: '+seated.map(c=>c.holeId).join(', '):'')+(eduOnly.has(p.t)?' · Eğitim modeli':'')+'</span></div><div class="prop-row">';
 const sliders={temperature:['Sıcaklık',-40,125,'°C'],humidity:['Nem',0,100,'%'],distance:['Mesafe',2,400,' cm'],value:['Konum',0,100,'%'],light:['Işık',0,100,'%'],moisture:['Nem',0,100,'%'],level:['Seviye',0,100,'%'],x:['X ekseni',0,100,'%'],y:['Y ekseni',0,100,'%'],pressure:['Basınç',300,1100,' hPa'],ax:['İvme X',-16,16,' g'],ay:['İvme Y',-16,16,' g'],az:['İvme Z',-16,16,' g'],gx:['Jiroskop X',-250,250,' °/s'],gy:['Jiroskop Y',-250,250,' °/s'],gz:['Jiroskop Z',-250,250,' °/s'],offset:['Saat farkı',-1440,1440,' dk']};
 for(let [k,v] of Object.entries(p.props)){if(sliders[k]){let [title,min,max,suff]=sliders[k];html+='<label>'+title+' <input data-prop="'+k+'" type="range" min="'+min+'" max="'+max+'" value="'+v+'"><strong id="val_'+k+'">'+v+suff+'</strong></label>'}else if(typeof v==='boolean')html+='<label><input type="checkbox" data-prop="'+k+'" '+(v?'checked':'')+'> '+({pressed:'Buton basılı',on:'Anahtar açık',motion:'Hareket var',detected:'Alev algılandı',active:'Algılama etkin',cardPresent:'RFID kartı var'}[k]||k)+'</label>';else if(k==='color')html+='<label>Renk <input type="color" data-prop="color" value="'+v+'"></label>';else if(k==='key')html+='<label>Tuş <select data-prop="key"><option value="">Bırakıldı</option>'+[...'123A456B789C*0#D'].map(q=>'<option '+(q===v?'selected':'')+'>'+q+'</option>').join('')+'</select></label>';else if(k==='uid')html+='<label>Kart UID <input type="text" data-prop="uid" maxlength="8" value="'+esc(v)+'"></label>';else if(k==='address')html+='<label>I²C adresi (ondalık) <input type="number" min="1" max="127" data-prop="address" value="'+v+'"></label>';else if(k==='uf')html+='<label>Kapasite µF <input type="number" min="1" max="10000" data-prop="uf" value="'+v+'"></label>';else if(k==='ohms')html+='<label>Direnç (Ω) <input type="number" min="1" max="1000000" data-prop="ohms" value="'+v+'"></label><label>Tolerans <select data-prop="tolerance"><option value="1"'+((p.props.tolerance??5)==1?' selected':'')+'>±%1 (Kahverengi)</option><option value="2"'+((p.props.tolerance??5)==2?' selected':'')+'>±%2 (Kırmızı)</option><option value="5"'+((p.props.tolerance??5)==5?' selected':'')+'>±%5 (Altın)</option><option value="10"'+((p.props.tolerance??5)==10?' selected':'')+'>±%10 (Gümüş)</option></select></label><label>Bant <select data-prop="bandMode"><option value="auto"'+((p.props.bandMode||'auto')==='auto'?' selected':'')+'>Otomatik</option><option value="4"'+(p.props.bandMode==='4'?' selected':'')+'>4 bant</option><option value="5"'+(p.props.bandMode==='5'?' selected':'')+'>5 bant</option></select></label><span id="resistorBandInfo" class="subtle">'+esc(resistorDescription(v,p.props.tolerance??5,p.props.bandMode||'auto'))+'</span>'}
 if(isBoard(p.t))html+='<label>'+boardPinLabel(profile().builtin)+' / LED <strong id="gpioValue">'+(pinState[profile().builtin]?'HIGH':'LOW')+'</strong></label><label>Güç <strong id="powerValue">'+(running?'Açık':'Kapalı')+'</strong></label>';
 if(p.t==='servo')html+='<label>Açı <strong id="servoValue">'+(servoState[p.id]??90)+'°</strong></label>';if(['led','resistor','diode','cap','ina','motor','lamp','multimeter'].includes(p.t))html+='<label>DC ölçüm <strong id="partReading">'+(running?partReading(p):'Simülasyon kapalı')+'</strong></label>';
 html+='<button class="btn" id="rotateSelected">Döndür</button><button class="btn" id="duplicateSelected">Çoğalt</button><button class="btn" id="removeSelected">Sil</button></div>';box.innerHTML=html;box.querySelectorAll('[data-prop]').forEach(i=>{i.addEventListener('focus',()=>{i._before=snapshot()});i.addEventListener('change',()=>{if(i._before&&i._before!==snapshot()){history.push(i._before);if(history.length>80)history.shift();future=[];i._before=snapshot()}if(i.dataset.prop==='ohms')i.value=p.props.ohms});i.oninput=()=>{let k=i.dataset.prop;if(i.type==='number'&&!i.value)return;let val=i.type==='checkbox'?i.checked:(k==='bandMode'||i.type==='color'||typeof p.props[k]==='string')?i.value:Number(i.value);if(typeof val==='number'&&ranges[k])val=Math.max(ranges[k][0],Math.min(ranges[k][1],val));p.props[k]=val;if(sliders[k])$('val_'+k).textContent=p.props[k]+sliders[k][3];if(k==='ohms'||k==='tolerance'||k==='bandMode'){box.querySelector('.property-title span').textContent=ohmLabel(p.props.ohms)+' · '+d.pins.length+' pin';$('resistorBandInfo').textContent=resistorDescription(p.props.ohms,p.props.tolerance??5,p.props.bandMode||'auto')}invalidate();draw();autosave()}});$('removeSelected').onclick=remove;$('rotateSelected').onclick=rotateSelected;$('duplicateSelected').onclick=()=>{if(isBoard(p.t)){toast('Bir devrede yalnızca bir kontrol kartı desteklenir.');return}remember();let xy=freePosition(defs[p.t],{x:p.x+defs[p.t].w+50,y:p.y+defs[p.t].h/2});let q=make(p.t,xy.x,xy.y,p.props);q.rotation=p.rotation||0;parts.push(q);selectPart(q.id);changed()}}
function remove(){if(!selected&&!selectedWire){toast('Silmek için eleman veya kablo seçin.');return}remember();if(selected){parts=parts.filter(p=>p.id!==selected);wires=wires.filter(w=>w.a.id!==selected&&w.b.id!==selected)}else wires=wires.filter(w=>w.id!==selectedWire);selected=selectedWire=null;wireStart=null;changed()}
const examples=[
{name:'LED Blink',tag:'Başlangıç',desc:'GPIO 2 ile LED yakıp söndür; 220 Ω direnç kullan.',code:'// LittleCode: LED Blink\nconst int LED_PIN = 2;\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH);\n  Serial.println("LED acik");\n  delay(1000);\n\n  digitalWrite(LED_PIN, LOW);\n  Serial.println("LED kapali");\n  delay(1000);\n}',build(b,add,connect){let r=add('resistor',390,300),l=add('led',570,235);connect(b,'2',r,'1','#35d4a6');connect(r,'2',l,'A','#35d4a6');connect(b,'GND2',l,'K','#657e99')}},
{name:'Buton ile LED',tag:'Başlangıç',desc:'INPUT_PULLUP kullanarak butona basıldığında LED yak.',code:'const int LED = 2;\nconst int BTN = 18;\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BTN, INPUT_PULLUP);\n  Serial.begin(115200);\n}\nvoid loop() {\n  if (digitalRead(BTN) == LOW) {\n    digitalWrite(LED, HIGH);\n    Serial.println("Butona basildi");\n  } else {\n    digitalWrite(LED, LOW);\n  }\n  delay(100);\n}',build(b,add,c){let r=add('resistor',410,305),l=add('led',590,235),btn=add('button',475,100);c(b,'2',r,'1');c(r,'2',l,'A');c(b,'GND2',l,'K','#708ba4');c(b,'18',btn,'1','#eab84f');c(b,'GND',btn,'2','#708ba4')}},
{name:'Potansiyometre / PWM',tag:'Orta',desc:'Analog girdiyi LED parlaklığına dönüştür; pot değerini değiştir.',code:'const int POT = 34;\nconst int LED = 2;\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  Serial.begin(115200);\n}\nvoid loop() {\n  int deger = analogRead(POT);\n  int pwm = map(deger, 0, 4095, 0, 255);\n  analogWrite(LED, pwm);\n  Serial.println(deger);\n  delay(200);\n}',build(b,add,c){let pot=add('pot',400,110),r=add('resistor',420,320),l=add('led',620,256);c(b,'3V3',pot,'VCC','#ee6a69');c(b,'GND',pot,'GND','#708ba4');c(b,'34',pot,'SIG','#e5b74f');c(b,'2',r,'1');c(r,'2',l,'A');c(b,'GND2',l,'K','#708ba4')}},
{name:'DHT22 Sıcaklık ve Nem',tag:'Orta',desc:'Sanal sıcaklık ve nem değerlerini seri monitörde görüntüle.',code:'#include <DHT.h>\n#define DHTPIN 4\nDHT dht(DHTPIN, DHT22);\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\nvoid loop() {\n  float sicaklik = dht.readTemperature();\n  float nem = dht.readHumidity();\n  Serial.print("Sicaklik: ");\n  Serial.println(sicaklik);\n  Serial.print("Nem: ");\n  Serial.println(nem);\n  delay(1000);\n}',build(b,add,c){let d=add('dht',510,175);c(b,'3V3',d,'VCC','#e65c63');c(b,'4',d,'DATA','#32d9ae');c(b,'GND2',d,'GND','#708ba4')}},
{name:'Ultrasonik mesafe alarmı',tag:'Orta',desc:'HC-SR04 ile nesne mesafesini oku; 20 cm altında uyar.',code:'const int TRIG = 5;\nconst int ECHO = 18;\nconst int LED = 2;\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(TRIG, OUTPUT);\n  pinMode(ECHO, INPUT);\n  pinMode(LED, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG, LOW);\n  float mesafe = pulseIn(ECHO, HIGH) / 58.0;\n  Serial.print("Mesafe cm: ");\n  Serial.println(mesafe);\n  digitalWrite(LED, mesafe < 20);\n  delay(500);\n}',build(b,add,c){let u=add('ultra',430,135),r=add('resistor',420,325),l=add('led',620,269);c(b,'VIN',u,'VCC','#e65c63');c(b,'5',u,'TRIG','#81c6ff');c(b,'18',u,'ECHO','#e9bc62');c(b,'GND',u,'GND','#708ba4');c(b,'2',r,'1');c(r,'2',l,'A');c(b,'GND2',l,'K','#708ba4')}},
{name:'Servo Motor Kontrolü',tag:'Orta',desc:'Potansiyometre ile servo açısını 0–180 derece ayarla.',code:'#include <Servo.h>\nServo motor;\nvoid setup() {\n  motor.attach(13);\n  Serial.begin(115200);\n}\nvoid loop() {\n  int pot = analogRead(34);\n  int aci = map(pot, 0, 4095, 0, 180);\n  motor.write(aci);\n  Serial.println(aci);\n  delay(150);\n}',build(b,add,c){let pot=add('pot',370,105),s=add('servo',550,255);c(b,'3V3',pot,'VCC','#e65c63');c(b,'GND',pot,'GND','#708ba4');c(b,'34',pot,'SIG','#e6bd5f');c(b,'VIN',s,'VCC','#e65c63');c(b,'13',s,'SIG','#35d4a6');c(b,'GND2',s,'GND','#708ba4')}},
{name:'LCD 16×2 ekran',tag:'Orta',desc:'I²C ekranında metin ve sayaç göster.',code:'#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nint sayac = 0;\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n  Serial.begin(115200);\n}\nvoid loop() {\n  lcd.clear();\n  lcd.setCursor(0, 0);\n  lcd.print("LittleCode");\n  lcd.setCursor(0, 1);\n  lcd.print(sayac);\n  Serial.println(sayac);\n  sayac++;\n  delay(1000);\n}',build(b,add,c){let d=add('lcd',440,200);c(b,'VIN',d,'VCC','#e65c63');c(b,'GND2',d,'GND','#708ba4');c(b,'21',d,'SDA','#35d4a6');c(b,'22',d,'SCL','#e6bd5f')}},
{name:'Hareket alarmı',tag:'Başlangıç',desc:'PIR hareket algılandığında buzzer ve seri uyarı üret.',code:'const int PIR = 27;\nconst int BUZZER = 25;\nvoid setup() {\n  pinMode(PIR, INPUT);\n  pinMode(BUZZER, OUTPUT);\n  Serial.begin(115200);\n}\nvoid loop() {\n  if (digitalRead(PIR)) {\n    tone(BUZZER, 1000);\n    Serial.println("Hareket algilandi!");\n  } else {\n    noTone(BUZZER);\n  }\n  delay(300);\n}',build(b,add,c){let p=add('pir',430,130),bz=add('buzzer',580,300);c(b,'VIN',p,'VCC','#e65c63');c(b,'GND',p,'GND','#708ba4');c(b,'27',p,'OUT','#35d4a6');c(b,'25',bz,'+','#e6bd5f');c(b,'GND2',bz,'-','#708ba4')}}
];
/* Additional tested lesson circuits. Parameters vary only when the project objective differs. */
const power=(b,p,c,rail='3V3')=>{c(b,rail,p,'VCC','#ee6a69');c(b,'GND',p,'GND','#708ba4')};
function outputLED(b,add,c,gpio,x=560,y=255,color='#f24646',r=220){let res=add('resistor',x-145,y+35,{ohms:r}),l=add('led',x,y,{color});c(b,gpio,res,'1');c(res,'2',l,'A');c(b,'GND2',l,'K','#708ba4');return l}
function signalSensor(b,add,c,t,gpio,pinName,props={}){let p=add(t,430,110,props);power(b,p,c);c(b,gpio,p,pinName,'#e7bb69');return p}
function addExample(name,tag,desc,code,build){examples.push({name,tag,desc,code,build})}
addExample('Breadboard: Buton + Direnç + LED','Başlangıç','Gerçek breadboard üzerinde güç rayları, orta kanal köprülü buton, 220 Ω direnç ve LED devresi.','// Breadboard üzerinde 3.3V güç rayından seri Buton -> 220Ω Direnç -> LED -> GND devresi\nvoid setup() {\n  Serial.begin(115200);\n  Serial.println("Breadboard devresi hazir! Butona basili tut.");\n}\nvoid loop() {\n  delay(500);\n}',(b,a,c)=>{let bb=a('bread',360,150);let btn=a('button',360+30+1*24,150+74-13);let r=a('resistor',360+30+4*24,150+62-19,{ohms:220});let l=a('led',360+30+9*24-20,150+86-92);c(b,'3V3',bb,'P1','#ee6a69');c(b,'GND2',bb,'N1','#708ba4');c(bb,'P2',bb,'A2','#ee6a69');c(bb,'A11',bb,'N11','#708ba4')});
addExample('Akıllı Sera Otomasyonu (Çok Bileşenli)','İleri','DHT22 sıcaklık sensörü, OLED ekran, röle + mini lamba ve uyarı LED’i ile tam ESP32 otomasyonu.','#include <DHT.h>\n#include <Wire.h>\n#include <Adafruit_SSD1306.h>\nDHT dht(4, DHT22);\nAdafruit_SSD1306 oled(128, 64, &Wire, -1);\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n  Wire.begin();\n  oled.begin(2, 0x3C);\n  pinMode(16, OUTPUT);\n  pinMode(2, OUTPUT);\n}\nvoid loop() {\n  float t = dht.readTemperature();\n  bool sicak = t >= 28.0;\n  digitalWrite(16, sicak);\n  digitalWrite(2, sicak);\n  oled.clearDisplay();\n  oled.setCursor(0, 0); oled.println(sicak ? "SERA: FAN ACIK" : "SERA: NORMAL");\n  oled.setCursor(0, 8); oled.println(t);\n  oled.display();\n  Serial.println(t);\n  delay(800);\n}',(b,a,c)=>{let d=a('dht',390,70,{temperature:30,humidity:58});power(b,d,c,'3V3');c(b,'4',d,'DATA','#32d9ae');let o=a('oled',550,65);power(b,o,c,'3V3');c(b,'21',o,'SDA','#35d4a6');c(b,'22',o,'SCL','#e6bd5f');let rel=a('relay',390,225),lmp=a('lamp',570,220);power(b,rel,c,'VIN');c(b,'16',rel,'IN','#60a5fa');c(b,'VIN',rel,'COM','#ee6a69');c(rel,'NO',lmp,'+','#f59e0b');c(b,'GND2',lmp,'-','#708ba4');outputLED(b,a,c,'2',560,360,'#f24646',220)});
addExample('Breadboard Yaya Geçidi (Çok Bileşenli)','Orta','Breadboard üzerinde 3 trafik LED’i, dirençler ve orta kanala oturan yaya talep butonu.','const int K = 16, S = 17, Y = 18, BTN = 19;\nvoid setup() {\n  pinMode(K, OUTPUT); pinMode(S, OUTPUT); pinMode(Y, OUTPUT);\n  pinMode(BTN, INPUT_PULLUP);\n  Serial.begin(115200);\n}\nvoid loop() {\n  if (digitalRead(BTN) == LOW) {\n    digitalWrite(Y, LOW); digitalWrite(S, HIGH); delay(500);\n    digitalWrite(S, LOW); digitalWrite(K, HIGH); Serial.println("YAYA GECIYOR"); delay(1200);\n    digitalWrite(K, LOW);\n  } else {\n    digitalWrite(Y, HIGH); digitalWrite(K, LOW); digitalWrite(S, LOW); delay(150);\n  }\n}',(b,a,c)=>{let bb=a('bread',360,155);let btn=a('button',360+30+1*24,155+74-13);c(b,'GND2',bb,'N1','#708ba4');c(b,'19',bb,'A2','#eab84f');c(bb,'A5',bb,'N5','#708ba4');outputLED(b,a,c,'16',750,80,'#f24646',220);outputLED(b,a,c,'17',750,210,'#fbbf24',220);outputLED(b,a,c,'18',750,340,'#3ed879',220)});
addExample('Millis ile gecikmesiz LED','Orta','delay() kullanmadan geçen süreye göre LED değiştir.','unsigned long son=0;\nbool acik=false;\nvoid setup(){pinMode(2,OUTPUT); Serial.begin(115200);}\nvoid loop(){if(millis()-son>=500){son=millis(); acik=!acik; digitalWrite(2,acik); Serial.println(acik);}}',(b,a,c)=>outputLED(b,a,c,'2'));
addExample('Trafik lambası','Başlangıç','Üç LED ile kırmızı-sarı-yeşil sırası.','void setup(){pinMode(16,OUTPUT);pinMode(17,OUTPUT);pinMode(18,OUTPUT);}\nvoid loop(){digitalWrite(16,HIGH);delay(2000);digitalWrite(16,LOW);digitalWrite(17,HIGH);delay(700);digitalWrite(17,LOW);digitalWrite(18,HIGH);delay(2000);digitalWrite(18,LOW);}',(b,a,c)=>{outputLED(b,a,c,'16',550,92,'#f24646');outputLED(b,a,c,'17',550,245,'#fbbf24');outputLED(b,a,c,'18',550,395,'#3ed879')});
addExample('Dizilerle kayan LED','Orta','Dört LED üzerinde dizi ve for döngüsü.','int pins[]={16,17,18,19};\nvoid setup(){for(int i=0;i<4;i++){pinMode(pins[i],OUTPUT);}}\nvoid loop(){for(int i=0;i<4;i++){digitalWrite(pins[i],HIGH);delay(200);digitalWrite(pins[i],LOW);}}',(b,a,c)=>{for(let i=0;i<4;i++)outputLED(b,a,c,String(16+i),570,55+i*125,'#54bbff')});
addExample('PWM nefes efekti','Orta','LED parlaklığını 0–255 arasında kademeli değiştir.','void setup(){pinMode(2,OUTPUT);Serial.begin(115200);}\nvoid loop(){for(int i=0;i<=255;i+=15){analogWrite(2,i);Serial.println(i);delay(40);}for(int i=255;i>=0;i-=15){analogWrite(2,i);delay(40);}}',(b,a,c)=>outputLED(b,a,c,'2'));
addExample('Buton ile aç/kapat','Orta','Butonun basılma kenarında LED durumunu değiştir.','bool durum=false; bool once=true;\nvoid setup(){pinMode(18,INPUT_PULLUP);pinMode(2,OUTPUT);}\nvoid loop(){bool yeni=digitalRead(18);if(once&&!yeni){durum=!durum;digitalWrite(2,durum);}once=yeni;delay(25);}',(b,a,c)=>{let p=a('button',420,100);c(b,'18',p,'1');c(b,'GND',p,'2','#708ba4');outputLED(b,a,c,'2')});
addExample('AND mantık kapısı','Başlangıç','İki butona aynı anda basıldığında LED yanar.','void setup(){pinMode(18,INPUT_PULLUP);pinMode(19,INPUT_PULLUP);pinMode(2,OUTPUT);}\nvoid loop(){digitalWrite(2,!digitalRead(18)&&!digitalRead(19));delay(40);}',(b,a,c)=>{for(let i=0;i<2;i++){let p=a('button',415+i*120,105);c(b,String(18+i),p,'1');c(b,'GND',p,'2','#708ba4')}outputLED(b,a,c,'2')});
addExample('RGB renk karıştırma','Orta','RGB LED kanallarını PWM ile değiştir.','void setup(){pinMode(16,OUTPUT);pinMode(17,OUTPUT);pinMode(18,OUTPUT);}\nvoid loop(){analogWrite(16,255);analogWrite(17,80);analogWrite(18,0);delay(1000);analogWrite(16,0);analogWrite(17,120);analogWrite(18,255);delay(1000);}',(b,a,c)=>{let rgb=a('rgb',595,235);for(let [i,k] of [...'RGB'].entries()){let r=a('resistor',400,145+i*90,{ohms:220});c(b,String(16+i),r,'1');c(r,'2',rgb,k)}c(b,'GND',rgb,'K','#708ba4')});
function analogLesson(name,desc,t,props,threshold,compare='<',signal='AO',alarm='led'){addExample(name,'Başlangıç',desc,'const int SENSOR=34;\nconst int LIM='+threshold+';\nvoid setup(){Serial.begin(115200);pinMode(2,OUTPUT);}\nvoid loop(){int v=analogRead(SENSOR);Serial.println(v);digitalWrite(2,v'+compare+'LIM);delay(200);}',(b,a,c)=>{signalSensor(b,a,c,t,'34',signal,props);outputLED(b,a,c,'2')})}
addExample('Işıkla PWM parlaklığı','Orta','LDR değerini PWM parlaklığına dönüştür.','void setup(){pinMode(2,OUTPUT);Serial.begin(115200);}\nvoid loop(){int v=analogRead(34);int duty=map(v,0,4095,255,0);analogWrite(2,duty);Serial.println(duty);delay(100);}',(b,a,c)=>{signalSensor(b,a,c,'ldr','34','AO');outputLED(b,a,c,'2')});
analogLesson('Gece lambası','Işık azalınca LED açılır.','ldr',{light:30},1600);
analogLesson('Gaz seviyesi uyarısı','MQ-2 analog seviyesi eşik üstünde yanar.','mq',{level:30},2400,'>');
analogLesson('Yağmur alarmı','Islaklığı analog girişten değerlendir.','rain',{level:15},2500,'>');
analogLesson('Sulama ihtiyacı','Toprak kuruduğunda uyarı LED’i yak.','soil',{moisture:25},1400);
analogLesson('LM35 sıcaklık sınırı','Yaklaşık 30°C eşik değeriyle sıcaklık alarmı.','lm35',{temperature:25},372,'>');
analogLesson('NTC sıcaklık kontrolü','Ölçülen sıcaklık değişimini analog eşiğe dönüştür.','ntc',{temperature:24},2200,'>');
analogLesson('Ses şiddeti göstergesi','Ses seviyesi arttığında LED uyarısı.','sound',{level:30},2500,'>');
function digitalLesson(name,desc,t,pinName='DO'){addExample(name,'Başlangıç',desc,'void setup(){pinMode(27,INPUT);pinMode(2,OUTPUT);Serial.begin(115200);}\nvoid loop(){int durum=digitalRead(27);digitalWrite(2,durum);Serial.println(durum);delay(150);}',(b,a,c)=>{signalSensor(b,a,c,t,'27',pinName);outputLED(b,a,c,'2')})}
digitalLesson('Dokunmatik anahtar','TTP223 dokunma algılandığında LED yak.','touch','OUT');
digitalLesson('IR engel uyarısı','Engel var/yok durumunu kontrol et.','ir','OUT');
digitalLesson('Eğim uyarısı','Eğim algılanınca uyarı yak.','tilt');
digitalLesson('Hall manyetik algılama','Mıknatıs var/yok durumunu gözle.','hall');
digitalLesson('Titreşim alarmı','Titreşimin dijital çıktısını oku.','vibration');
digitalLesson('Manyetik kapı sensörü','Reed modülünün durumunu izle.','reed','OUT');
digitalLesson('Optik kapı','Işın kesildiğinde LED uyarısı.','beam');
analogLesson('Kuvvet algılama','FSR basıncını analog eşikle karşılaştır.','force',{level:40},2400,'>');
analogLesson('Su seviyesi alarmı','Seviye yükselince LED yanar.','water',{level:20},3000,'>');
addExample('Joystick iki eksen','Orta','X/Y eksenlerini ayrı ayrı ölç ve seri monitöre yaz.','void setup(){Serial.begin(115200);}\nvoid loop(){Serial.print("X: ");Serial.println(analogRead(34));Serial.print("Y: ");Serial.println(analogRead(35));delay(200);}',(b,a,c)=>{let j=a('joystick',480,180);power(b,j,c);c(b,'34',j,'X');c(b,'35',j,'Y')});
addExample('Encoder A/B sinyalleri','Orta','Düğme konumu değiştikçe kuadratür kanallarını izle.','void setup(){Serial.begin(115200);pinMode(18,INPUT);pinMode(19,INPUT);}\nvoid loop(){Serial.print("A:");Serial.print(digitalRead(18));Serial.print(" B:");Serial.println(digitalRead(19));delay(100);}',(b,a,c)=>{let e=a('encoder',480,180);power(b,e,c);c(b,'18',e,'A');c(b,'19',e,'B')});
function i2cCircuit(b,a,c,t,props={}){let p=a(t,475,175,props);power(b,p,c);c(b,'21',p,'SDA');c(b,'22',p,'SCL','#e7bb69');return p}
addExample('OLED metin ekranı','Orta','I²C OLED ekranda metin ve sayaç göster.','#include <Adafruit_SSD1306.h>\nAdafruit_SSD1306 ekran(128,64);\nint sayac=0;\nvoid setup(){ekran.begin(2,0x3C);ekran.setTextSize(1);}\nvoid loop(){ekran.clearDisplay();ekran.setCursor(0,0);ekran.println("LittleCode");ekran.setCursor(0,16);ekran.print(sayac++);ekran.display();delay(500);}',(b,a,c)=>i2cCircuit(b,a,c,'oled'));
addExample('BMP280 hava istasyonu','Orta','Basınç ve sıcaklığı I²C üzerinden oku.','#include <Adafruit_BMP280.h>\nAdafruit_BMP280 bmp;\nvoid setup(){Serial.begin(115200);bmp.begin(0x76);}\nvoid loop(){Serial.print("hPa: ");Serial.println(bmp.readPressure()/100.0);Serial.print("C: ");Serial.println(bmp.readTemperature());delay(1000);}',(b,a,c)=>i2cCircuit(b,a,c,'bmp'));
addExample('MPU6050 I²C ivme','İleri','Wire ile 0x3B kaydını oku ve X/Y/Z ivmeyi hesapla.','#include <Wire.h>\nvoid setup(){Serial.begin(115200);Wire.begin(21,22);}\nvoid loop(){Wire.beginTransmission(0x68);Wire.write(0x3B);Wire.endTransmission();Wire.requestFrom(0x68,6);int16_t ax=(Wire.read()<<8)|Wire.read();int16_t ay=(Wire.read()<<8)|Wire.read();int16_t az=(Wire.read()<<8)|Wire.read();Serial.println(ax/16384.0);Serial.println(ay/16384.0);Serial.println(az/16384.0);delay(400);}',(b,a,c)=>i2cCircuit(b,a,c,'mpu'));
addExample('RFID kart kimliği','İleri','Kartı yaklaştırıp RC522 UID baytlarını hex yazdır.','#include <SPI.h>\n#include <MFRC522.h>\nMFRC522 rfid(5,22);\nvoid setup(){Serial.begin(115200);SPI.begin();rfid.PCD_Init();}\nvoid loop(){if(rfid.PICC_IsNewCardPresent()&&rfid.PICC_ReadCardSerial()){for(int i=0;i<rfid.uid.size;i++){Serial.println(rfid.uid.uidByte[i],HEX);}rfid.PICC_HaltA();}delay(300);}',(b,a,c)=>{let r=a('rfid',485,165);power(b,r,c);for(let [pin,q] of [['18','SCK'],['19','MISO'],['23','MOSI'],['5','SS'],['22','RST']])c(b,pin,r,q)});
addExample('4×4 keypad tuş okuma','İleri','Matris tuş takımından basılan karakteri oku.','#include <Keypad.h>\nchar keys[]={\'1\',\'2\',\'3\',\'A\',\'4\',\'5\',\'6\',\'B\',\'7\',\'8\',\'9\',\'C\',\'*\',\'0\',\'#\',\'D\'};\nbyte rows[]={13,14,25,26};\nbyte cols[]={16,17,18,19};\nKeypad tus(makeKeymap(keys),rows,cols,4,4);\nvoid setup(){Serial.begin(115200);}\nvoid loop(){char k=tus.getKey();if(k){Serial.println(k);}delay(100);}',(b,a,c)=>{let p=a('keypad',470,135);[13,14,25,26].forEach((v,i)=>c(b,String(v),p,'R'+(i+1)));[16,17,18,19].forEach((v,i)=>c(b,String(v),p,'C'+(i+1)))});
addExample('NeoPixel renk halkası','Orta','Adreslenebilir 8 LED üzerinde renk deseni oluştur.','#include <Adafruit_NeoPixel.h>\nAdafruit_NeoPixel strip(8,4,NEO_GRB+NEO_KHZ800);\nvoid setup(){strip.begin();strip.setBrightness(80);}\nvoid loop(){for(int i=0;i<8;i++){strip.setPixelColor(i,strip.Color(i*30,255-i*30,100));}strip.show();delay(1000);strip.clear();strip.show();delay(500);}',(b,a,c)=>{let p=a('neopixel',475,170);power(b,p,c);c(b,'4',p,'DIN')});
addExample('MAX7219 8×8 desen','İleri','Satır baytlarıyla LED matriste desen çiz.','#include <LedControl.h>\nLedControl led(23,18,5,1);\nbyte desen[]={60,66,165,129,165,153,66,60};\nvoid setup(){led.shutdown(0,false);led.setIntensity(0,8);}\nvoid loop(){for(int i=0;i<8;i++){led.setRow(0,i,desen[i]);}delay(1000);led.clearDisplay(0);delay(300);}',(b,a,c)=>{let p=a('matrix',485,170);power(b,p,c);c(b,'23',p,'DIN');c(b,'18',p,'CLK');c(b,'5',p,'CS')});
addExample('Adım motoru','İleri','28BYJ-48 adım motorunda ileri ve geri dönüş.','#include <Stepper.h>\nStepper motor(2048,13,14,25,26);\nvoid setup(){motor.setSpeed(10);Serial.begin(115200);}\nvoid loop(){motor.step(256);Serial.println("Ileri");delay(600);motor.step(-256);Serial.println("Geri");delay(600);}',(b,a,c)=>{let p=a('stepper',480,160);power(b,p,c,'VIN');[13,14,25,26].forEach((v,i)=>c(b,String(v),p,'IN'+(i+1)))});
addExample('Röle ile düşük gerilim lamba','Orta','Röle NO/COM kontağıyla 3,3 V lambayı aç ve kapat.','void setup(){pinMode(2,OUTPUT);}\nvoid loop(){digitalWrite(2,HIGH);delay(1000);digitalWrite(2,LOW);delay(1000);}',(b,a,c)=>{let r=a('relay',410,150),l=a('lamp',620,230);power(b,r,c);c(b,'2',r,'IN');c(b,'3V3',r,'COM','#e65c63');c(r,'NO',l,'+');c(b,'GND',l,'-','#708ba4')});
addExample('Gerilim bölücü ve voltmetre','Orta','İki eşit direnç ile 3,3 V hattını yarıya indir.','void setup(){Serial.begin(115200);}\nvoid loop(){Serial.println(analogReadMilliVolts(34));delay(500);}',(b,a,c)=>{let r=a('resistor',400,160,{ohms:10000}),r2=a('resistor',400,280,{ohms:10000}),v=a('multimeter',610,180);c(b,'3V3',r,'1','#e65c63');c(r,'2',r2,'1');c(r2,'2',b,'GND','#708ba4');c(b,'34',r,'2');c(r,'2',v,'+');c(b,'GND',v,'-')});
addExample('RC şarj deneyi','İleri','10 kΩ ve 100 µF ile kondansatörün şarj/deşarjını seri grafikte izle.','void setup(){Serial.begin(115200);pinMode(2,OUTPUT);}\nvoid loop(){digitalWrite(2,HIGH);for(int i=0;i<25;i++){Serial.println(analogReadMilliVolts(34));delay(100);}digitalWrite(2,LOW);for(int i=0;i<25;i++){Serial.println(analogReadMilliVolts(34));delay(100);}}',(b,a,c)=>{let r=a('resistor',420,160,{ohms:10000}),p=a('cap',590,220,{uf:100});c(b,'2',r,'1');c(r,'2',p,'+');c(b,'34',p,'+');c(b,'GND',p,'-')});
addExample('7 segment sayı gösterimi','İleri','Ortak katot 7 segment ekranın segmentlerini dirençlerle kontrol et.','int pins[]={13,14,16,17,18,19,23};\nint num[]={63,6,91,79,102,109,125,7,127,111};\nvoid setup(){for(int i=0;i<7;i++)pinMode(pins[i],OUTPUT);}\nvoid loop(){for(int n=0;n<10;n++){for(int i=0;i<7;i++)digitalWrite(pins[i],(num[n]>>i)&1);delay(500);}}',(b,a,c)=>{let p=a('seven',625,190);[13,14,16,17,18,19,23].forEach((v,i)=>{let r=a('resistor',400,50+i*54,{ohms:330});c(b,String(v),r,'1');c(r,'2',p,'ABCDEFG'[i])});c(b,'GND',p,'K','#708ba4')});
addExample('INA219 akım ölçümü','İleri','I²C akım sensörüyle düşük gerilimli direnç yükünü ölç.','#include <Adafruit_INA219.h>\nAdafruit_INA219 ina;\nvoid setup(){Serial.begin(115200);ina.begin();}\nvoid loop(){Serial.print("mA: ");Serial.println(ina.getCurrent_mA());Serial.print("V: ");Serial.println(ina.getBusVoltage_V());delay(500);}',(b,a,c)=>{let p=i2cCircuit(b,a,c,'ina'),r=a('resistor',590,325,{ohms:330});c(b,'3V3',p,'IN+','#e65c63');c(p,'IN-',r,'1');c(r,'2',b,'GND','#708ba4')});
addExample('Sanal Wi-Fi bağlantısı','Orta','Harici ağ kullanmadan bağlantı durumunu ve örnek IP bilgisini izle.','#include <WiFi.h>\nvoid setup(){Serial.begin(115200);WiFi.mode(WIFI_STA);WiFi.begin("CircuitLab-Lab","");}\nvoid loop(){if(WiFi.status()==WL_CONNECTED){Serial.println(WiFi.localIP());}delay(1000);}',()=>{});
addExample('Sanal MQTT telemetri','İleri','Sensör değerini tarayıcı içi sanal broker üzerinden yayınla.','#include <WiFi.h>\n#include <PubSubClient.h>\nWiFiClient net;\nPubSubClient mqtt(net);\nvoid setup(){Serial.begin(115200);WiFi.begin("CircuitLab-Lab","");mqtt.setServer("lab-broker",1883);mqtt.connect("esp32");}\nvoid loop(){mqtt.publish("sinif/isik",String(analogRead(34)));mqtt.loop();delay(500);}',(b,a,c)=>signalSensor(b,a,c,'ldr','34','AO'));
addExample('Sanal Bluetooth mesajlaşma','İleri','Sanal Bluetooth kanalıyla seri giriş/çıkış mesajlarını dene.','#include <BluetoothSerial.h>\nBluetoothSerial bt;\nvoid setup(){Serial.begin(115200);bt.begin("CircuitLab");bt.println("Merhaba");}\nvoid loop(){if(bt.available()){Serial.println(bt.readString());}delay(100);}',()=>{});
// Arduino Uno R3 experiments use Uno pin assignments, independent of the ESP32 catalogue.
function addUno(name,tag,desc,code,build=()=>{}){examples.push({name,tag,desc,code:code.trim(),build,board:'uno'})}
function uPower(b,p,c,rail='5V'){power(b,p,c,rail)}
function uLED(b,a,c,pin,x=595,y=255,color='#f24646'){return outputLED(b,a,c,String(pin),x,y,color,330)}
function uSignal(b,a,c,type,pin,signal,props={},rail='5V'){let p=a(type,440,100,props);uPower(b,p,c,rail);c(b,String(pin),p,signal,'#e7bb69');return p}
function uI2C(b,a,c,type,props={},rail='5V'){let p=a(type,480,145,props);uPower(b,p,c,rail);c(b,'18',p,'SDA','#35d4a6');c(b,'19',p,'SCL','#e7bb69');return p}
function uButton(b,a,c,pin,x=440,y=105){let q=a('button',x,y);c(b,String(pin),q,'1');c(b,'GND',q,'2','#708ba4');return q}
addUno('Dahili LED Blink','Başlangıç','Harici eleman gerekmez. LED_BUILTIN, Uno kartında D13 pinine bağlıdır.',`void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(115200);
}
void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  Serial.println("D13 HIGH");
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}`);
addUno('Harici LED','Başlangıç','D8 pinine 330 Ω direnç üzerinden LED bağlayın.',`const int led = 8;
void setup() { pinMode(led, OUTPUT); }
void loop() {
  digitalWrite(led, HIGH); delay(500);
  digitalWrite(led, LOW); delay(500);
}`,(b,a,c)=>uLED(b,a,c,8));
addUno('Buton ve INPUT_PULLUP','Başlangıç','D2 butonuna basılınca D8 LED yansın; dahili pull-up kullanın.',`void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(8, OUTPUT);
  Serial.begin(115200);
}
void loop() {
  bool basildi = digitalRead(2) == LOW;
  digitalWrite(8, basildi);
  Serial.println(basildi);
  delay(100);
}`,(b,a,c)=>{uButton(b,a,c,2);uLED(b,a,c,8)});
addUno('PWM ile LED solma','Başlangıç','D9 PWM çıkışını 0–255 arasında değiştirin.',`int parlaklik = 0;
int adim = 5;
void setup() { pinMode(9, OUTPUT); }
void loop() {
  analogWrite(9, parlaklik);
  parlaklik += adim;
  if (parlaklik >= 255 || parlaklik <= 0) adim = -adim;
  delay(30);
}`,(b,a,c)=>uLED(b,a,c,9));
addUno('Potansiyometreyle PWM','Orta','A0 üzerindeki 0–1023 ADC değerini D9 üzerinde 0–255 PWM değerine dönüştürün.',`void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(115200);
}
void loop() {
  int deger = analogRead(A0);
  analogWrite(9, map(deger, 0, 1023, 0, 255));
  Serial.println(deger);
  delay(150);
}`,(b,a,c)=>{uSignal(b,a,c,'pot',14,'SIG');uLED(b,a,c,9)});
addUno('ADC ve seri grafik','Başlangıç','A0 potansiyometreyi 0, 50 ve 100 yüzdeye getirin; ADC ve gerilim karşılığını gözleyin.',`void setup() { Serial.begin(115200); }
void loop() {
  int adc = analogRead(A0);
  float gerilim = adc * 5.0 / 1023.0;
  Serial.print("ADC: "); Serial.println(adc);
  Serial.print("V: "); Serial.println(gerilim, 2);
  delay(400);
}`,(b,a,c)=>uSignal(b,a,c,'pot',14,'SIG'));
addUno('Arduino trafik lambası','Başlangıç','D4 kırmızı, D5 sarı, D6 yeşil LED sırasını çalıştırın.',`void setup() {
  pinMode(4, OUTPUT); pinMode(5, OUTPUT); pinMode(6, OUTPUT);
}
void loop() {
  digitalWrite(4,HIGH); delay(2000); digitalWrite(4,LOW);
  digitalWrite(5,HIGH); delay(500); digitalWrite(5,LOW);
  digitalWrite(6,HIGH); delay(2000); digitalWrite(6,LOW);
}`,(b,a,c)=>{uLED(b,a,c,4,595,60,'#f24646');uLED(b,a,c,5,595,200,'#fbbf24');uLED(b,a,c,6,595,340,'#3ed879')});
addUno('Dizilerle yürüyen LED','Orta','D4–D7 pinlerinde dizi ve for döngüsüyle efekt oluşturun.',`int ledler[] = {4, 5, 6, 7};
void setup() {
  for(int i=0; i<4; i++) pinMode(ledler[i], OUTPUT);
}
void loop() {
  for(int i=0; i<4; i++) {
    digitalWrite(ledler[i], HIGH);
    delay(120);
    digitalWrite(ledler[i], LOW);
  }
}`,(b,a,c)=>{for(let i=0;i<4;i++)uLED(b,a,c,4+i,595,50+i*120,'#54bbff')});
addUno('LDR ile gece lambası','Orta','A0 ışık değerini okuyup 400 altında D8 LED yakın.',`void setup() { pinMode(8, OUTPUT); Serial.begin(115200); }
void loop() {
  int isik = analogRead(A0);
  digitalWrite(8, isik < 400);
  Serial.println(isik);
  delay(200);
}`,(b,a,c)=>{uSignal(b,a,c,'ldr',14,'AO');uLED(b,a,c,8)});
addUno('HC-SR04 mesafe alarmı','Orta','TRIG D7, ECHO D8; 20 cm altında D4 LED ile uyarı verin.',`void setup() {
  pinMode(7, OUTPUT); pinMode(8, INPUT); pinMode(4, OUTPUT);
  Serial.begin(115200);
}
void loop() {
  digitalWrite(7, LOW); delayMicroseconds(2);
  digitalWrite(7, HIGH); delayMicroseconds(10); digitalWrite(7, LOW);
  unsigned long sure = pulseIn(8, HIGH, 30000);
  float cm = sure / 58.0;
  Serial.println(cm, 1);
  digitalWrite(4, sure > 0 && cm < 20);
  delay(200);
}`,(b,a,c)=>{let p=a('ultra',430,90);uPower(b,p,c);c(b,'7',p,'TRIG');c(b,'8',p,'ECHO','#e7bb69');uLED(b,a,c,4)});
addUno('Servo açısı kontrolü','Orta','A0 potansiyometre ile D9 servo konumunu 0–180 derece arasında ayarlayın.',`#include <Servo.h>
Servo servo;
void setup() { servo.attach(9); Serial.begin(115200); }
void loop() {
  int aci = map(analogRead(A0), 0, 1023, 0, 180);
  servo.write(aci);
  Serial.println(aci);
  delay(200);
}`,(b,a,c)=>{uSignal(b,a,c,'pot',14,'SIG');let p=a('servo',540,270);uPower(b,p,c);c(b,'9',p,'SIG')});
addUno('DHT22 termometre','Orta','D4 veri pini ile sıcaklık ve nemi seri monitörde okuyun.',`#include <DHT.h>
DHT dht(4, DHT22);
void setup() { dht.begin(); Serial.begin(115200); }
void loop() {
  Serial.print("Sicaklik: ");
  Serial.println(dht.readTemperature());
  Serial.print("Nem: ");
  Serial.println(dht.readHumidity());
  delay(2000);
}`,(b,a,c)=>uSignal(b,a,c,'dht',4,'DATA'));
addUno('PIR hareket alarmı','Başlangıç','D2 hareket sensörü aktifken D9 buzzer ile uyarı verin.',`void setup() {
  pinMode(2, INPUT); pinMode(9, OUTPUT); Serial.begin(115200);
}
void loop() {
  if(digitalRead(2)) { tone(9, 1000); Serial.println("Hareket!"); }
  else noTone(9);
  delay(200);
}`,(b,a,c)=>{uSignal(b,a,c,'pir',2,'OUT');let q=a('buzzer',560,260);c(b,'9',q,'+');c(b,'GND',q,'-')});
addUno('LCD 16x2 I²C sayaç','Orta','SDA A4, SCL A5 ve 0x27 I²C adresi ile LCD ekrana yazın.',`#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);
int sayac = 0;
void setup() {
  Wire.begin();
  lcd.init(); lcd.backlight();
  lcd.setCursor(0,0); lcd.print("LittleCode");
}
void loop() {
  lcd.setCursor(0,1); lcd.print(sayac);
  sayac++; delay(1000);
}`,(b,a,c)=>uI2C(b,a,c,'lcd'));
addUno('OLED I²C ekran','Orta','A4/A5 üzerinden 0x3C OLED ekranına mesaj yazın.',`#include <Wire.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 ekran(128,64, &Wire, -1);
void setup() {
  Wire.begin();
  ekran.begin(2,0x3C);
  ekran.clearDisplay();
  ekran.setTextSize(1); ekran.setTextColor(SSD1306_WHITE);
  ekran.setCursor(0,0); ekran.println("ARDUINO UNO");
  ekran.setCursor(0,8); ekran.println("LittleCode");
  ekran.display();
}
void loop() { delay(100); }`,(b,a,c)=>uI2C(b,a,c,'oled',{},'3V3'));
addUno('7 segment 0–9 sayıcı','Orta','Ortak katotlu göstergenin her segmentine ayrı 330 Ω direnç kullanın.',`int pinler[] = {2,3,4,5,6,7,8};
int desenler[] = {63,6,91,79,102,109,125,7,127,111};
void setup() {
  for(int i=0;i<7;i++) pinMode(pinler[i],OUTPUT);
}
void loop() {
  for(int sayi=0;sayi<10;sayi++) {
    for(int i=0;i<7;i++) digitalWrite(pinler[i],(desenler[sayi] >> i) & 1);
    delay(500);
  }
}`,(b,a,c)=>{let q=a('seven',660,205);c(b,'GND',q,'K','#708ba4');[...'ABCDEFG'].forEach((pin,i)=>{let r=a('resistor',435,35+i*65,{ohms:330});c(b,String(i+2),r,'1');c(r,'2',q,pin)})});
addUno('RGB LED renk karışımı','Orta','D3, D5, D6 PWM pinleriyle kırmızı, yeşil ve mavi renkleri karıştırın.',`void setup(){ pinMode(3,OUTPUT); pinMode(5,OUTPUT); pinMode(6,OUTPUT); }
void loop() {
  analogWrite(3,255); analogWrite(5,60); analogWrite(6,0); delay(800);
  analogWrite(3,0); analogWrite(5,120); analogWrite(6,255); delay(800);
}`,(b,a,c)=>{let q=a('rgb',620,220);c(b,'GND',q,'K','#708ba4');['R','G','B'].forEach((ch,i)=>{let r=a('resistor',420,125+i*100,{ohms:330});c(b,['3','5','6'][i],r,'1');c(r,'2',q,ch)})});
addUno('Toprak nemi ve sulama uyarısı','Orta','A0 nem değeri 350 altında olduğunda D8 LED uyarısı verin.',`void setup(){ pinMode(8,OUTPUT); Serial.begin(115200); }
void loop() {
  int nem=analogRead(A0);
  digitalWrite(8,nem<350);
  Serial.println(nem); delay(400);
}`,(b,a,c)=>{uSignal(b,a,c,'soil',14,'AO');uLED(b,a,c,8)});
addUno('Röle ile mini lamba','Orta','D7 röle girişini kontrol edin; yalnızca düşük gerilimli sanal lamba kullanın.',`void setup(){pinMode(7,OUTPUT);}
void loop(){digitalWrite(7,HIGH); delay(1000); digitalWrite(7,LOW); delay(1000);}`,(b,a,c)=>{let q=a('relay',420,150),l=a('lamp',635,240);uPower(b,q,c);c(b,'7',q,'IN');c(b,'5V',q,'COM','#ee6a69');c(q,'NO',l,'+');c(b,'GND',l,'-')});
addUno('LM35 analog sıcaklık','Orta','10 mV/°C LM35 çıkışını A0 ADC ile sıcaklığa dönüştürün.',`void setup(){Serial.begin(115200);}
void loop(){
  int adc = analogRead(A0);
  float derece = adc * 5.0 / 1023.0 * 100.0;
  Serial.println(derece,1);
  delay(500);
}`,(b,a,c)=>uSignal(b,a,c,'lm35',14,'AO'));
addUno('4x4 keypad tuş okuma','İleri','D2–D9 matris tuş takımını bağlayıp tuşları seri monitörde görüntüleyin.',`#include <Keypad.h>
char keys[] = {'1','2','3','A','4','5','6','B','7','8','9','C','*','0','#','D'};
byte satir[] = {2,3,4,5};
byte sutun[] = {6,7,8,9};
Keypad keypad(makeKeymap(keys),satir,sutun,4,4);
void setup(){Serial.begin(115200);}
void loop(){char tus=keypad.getKey(); if(tus) Serial.println(tus); delay(70);}
`,(b,a,c)=>{let q=a('keypad',475,135);for(let i=0;i<4;i++){c(b,String(i+2),q,'R'+(i+1));c(b,String(i+6),q,'C'+(i+1))}});
addUno('RFID RC522 kart UID','İleri','SPI D13 SCK, D12 MISO, D11 MOSI, D10 SS, D9 RST ve 3.3 V besleme.',`#include <SPI.h>
#include <MFRC522.h>
MFRC522 rfid(10,9);
void setup(){Serial.begin(115200); SPI.begin(); rfid.PCD_Init();}
void loop(){
  if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){
    for(byte i=0;i<rfid.uid.size;i++) Serial.print(rfid.uid.uidByte[i],HEX);
    Serial.println(); rfid.PICC_HaltA();
  }
  delay(300);
}`,(b,a,c)=>{let q=a('rfid',500,155);uPower(b,q,c,'3V3');[['13','SCK'],['12','MISO'],['11','MOSI'],['10','SS'],['9','RST']].forEach(([p,n])=>c(b,p,q,n))});
addUno('NeoPixel 8 LED','İleri','D6 veri pini üzerinden sekiz RGB pikselde renk animasyonu.',`#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel strip(8,6,NEO_GRB + NEO_KHZ800);
void setup(){strip.begin();strip.setBrightness(64);}
void loop(){
  for(int i=0;i<8;i++){strip.setPixelColor(i,strip.Color(20*i,200-20*i,100));}
  strip.show(); delay(500); strip.clear(); strip.show(); delay(500);
}`,(b,a,c)=>{let q=a('neopixel',500,160);uPower(b,q,c);c(b,'6',q,'DIN')});
addUno('BMP280 hava istasyonu','İleri','3.3 V besleme ve I²C A4/A5 ile basınç ve sıcaklık ölçün.',`#include <Wire.h>
#include <Adafruit_BMP280.h>
Adafruit_BMP280 bmp;
void setup(){Serial.begin(115200);Wire.begin();bmp.begin(0x76);}
void loop(){
  Serial.print("hPa: ");Serial.println(bmp.readPressure()/100.0);
  Serial.print("C: ");Serial.println(bmp.readTemperature());
  delay(1000);
}`,(b,a,c)=>uI2C(b,a,c,'bmp',{},'3V3'));
addUno('5 V gerilim bölücü','Orta','İki eşit 10 kΩ direnç ile A0 girişinde yaklaşık 2,5 V ve 512 ADC okuyun.',`void setup(){Serial.begin(115200);}
void loop(){
  int deger=analogRead(A0);
  Serial.print("ADC: ");Serial.println(deger);
  Serial.print("V: ");Serial.println(deger*5.0/1023.0,2);
  delay(500);
}`,(b,a,c)=>{let r=a('resistor',420,120,{ohms:10000}),r2=a('resistor',420,265,{ohms:10000}),v=a('multimeter',610,185);c(b,'5V',r,'1','#ee6a69');c(r,'2',r2,'1');c(r2,'2',b,'GND','#708ba4');c(b,'14',r,'2');c(r,'2',v,'+');c(b,'GND',v,'-')});
addUno('Millis ile gecikmesiz LED','Orta','delay kullanmadan D13 dahili LED’i 500 ms aralıklarla değiştirin.',`unsigned long onceki=0;
bool acik=false;
void setup(){pinMode(LED_BUILTIN,OUTPUT);}
void loop(){
  if(millis()-onceki>=500){
    onceki=millis(); acik=!acik; digitalWrite(LED_BUILTIN,acik);
  }
}`);
addUno('Joystick X-Y eksenleri','Orta','A0 ve A1 analog eksenlerini seri monitöre aktarın.',`void setup(){Serial.begin(115200);}
void loop(){Serial.print("X: ");Serial.println(analogRead(A0));Serial.print("Y: ");Serial.println(analogRead(A1));delay(200);}`,(b,a,c)=>{let q=a('joystick',490,145);uPower(b,q,c);c(b,'14',q,'X');c(b,'15',q,'Y')});
addUno('Park Sensörü: HC-SR04 + Buzzer + 2 LED (Çok Bileşenli)','İleri','Arduino UNO üzerinde 25 cm altında kırmızı LED ve buzzer uyarısı, güvenli mesafede yeşil LED.','const int TRIG = 5, ECHO = 6, BUZ = 9, LED_K = 10, LED_Y = 11;\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);\n  pinMode(BUZ, OUTPUT); pinMode(LED_K, OUTPUT); pinMode(LED_Y, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(TRIG, LOW); delayMicroseconds(2);\n  digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);\n  float cm = pulseIn(ECHO, HIGH) / 58.0;\n  Serial.println(cm);\n  if (cm < 25) { digitalWrite(LED_K, HIGH); digitalWrite(LED_Y, LOW); tone(BUZ, 1200); }\n  else { digitalWrite(LED_K, LOW); digitalWrite(LED_Y, HIGH); noTone(BUZ); }\n  delay(250);\n}',(b,a,c)=>{let u=a('ultra',410,60,{distance:18});uPower(b,u,c);c(b,'5',u,'TRIG','#81c6ff');c(b,'6',u,'ECHO','#e9bc62');let bz=a('buzzer',620,60);c(b,'9',bz,'+','#f59e0b');c(b,'GND',bz,'-','#708ba4');let r1=a('resistor',410,220,{ohms:220}),l1=a('led',570,195,{color:'#f24646'});c(b,'10',r1,'1');c(r1,'2',l1,'A');c(b,'GND2',l1,'K','#708ba4');let r2=a('resistor',410,320,{ohms:220}),l2=a('led',570,295,{color:'#3ed879'});c(b,'11',r2,'1');c(r2,'2',l2,'A');c(b,'GND2',l2,'K','#708ba4')});
addUno('DS1307 saat ve dakika','İleri','I²C A4/A5 pinleri üzerinden tarayıcı saatini okuyun.',`#include <Wire.h>
#include <RTClib.h>
RTC_DS1307 rtc;
void setup(){Serial.begin(115200);Wire.begin();rtc.begin();}
void loop(){Serial.print(rtc.now().hour());Serial.print(":");Serial.println(rtc.now().minute());delay(1000);}
`,(b,a,c)=>uI2C(b,a,c,'rtc'));

let activeLesson=null;
function lessonDialog(){let scores={};try{scores=JSON.parse(localStorage.getItem('circuitlab_progress_v2')||'{}')||{}}catch{}labProgress=scores;let current=examples.find(e=>(e.board||'esp')===boardType()&&$('projectName').value.endsWith(e.name)),idx=current?examples.indexOf(current):-1;openModal('Öğrenci görevleri ve yerel değerlendirme','<div class="lesson-summary"><div><strong id="taskCount">'+Object.keys(scores).length+' / '+examples.length+'</strong><span>değerlendirilen deney</span></div><div><strong id="taskAverage">'+Math.round(Object.values(scores).reduce((n,x)=>n+x.score,0)/Math.max(1,Object.keys(scores).length))+'%</strong><span>ortalama rubrik puanı</span></div></div>'+(current?'<div class="notice"><strong>'+esc(current.name)+'</strong><p>'+esc(current.desc)+'</p><ol><li>Gerekli elemanları ve kabloları incele.</li><li>Kodu çalıştır, girdi değerlerini değiştir.</li><li>Ölçüm veya seri monitör ile sonucu gözle.</li></ol><button class="btn" id="assessTask">Devremi değerlendir</button><div id="assessment"></div></div>':'<p>Bir hazır deney yükledikten sonra görev değerlendirmesi açılır.</p>')+'<div class="lesson-actions"><button class="btn" id="chooseLesson">Deney kütüphanesi</button><button class="btn" id="exportScores">Sonuçları dışa aktar</button></div><p class="subtle">Bu yerel rubrik; kod denetimi, elemanlar, şablonla eşleşen bağlantılar ve simülasyon gözlemini kontrol eder. Tam davranış doğrulaması veya merkezi öğretmen hesabı değildir.</p><div class="score-list">'+Object.entries(scores).map(([i,x])=>'<div>'+esc(examples[i]?.name||'Deney')+' <strong>'+x.score+' / 100</strong></div>').join('')+'</div>');if(idx>=0)$('assessTask').onclick=()=>assessTask(idx);$('chooseLesson').onclick=exampleDialog;$('exportScores').onclick=()=>{let blob=new Blob([JSON.stringify({project:$('projectName').value,results:labProgress},null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='CircuitLab-degerlendirme.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}}
function assessTask(i){let ex=examples[i],p0=[],w0=[],b=make(ex.board||'esp',0,0);p0.push(b);ex.build(b,(t,x,y,p)=>{let q=make(t,x,y,p);p0.push(q);return q},(a,p,b,q)=>w0.push({a:ep(a.id,p),b:ep(b.id,q)}));let expectedTypes={};p0.forEach(p=>expectedTypes[p.t]=(expectedTypes[p.t]||0)+1);let actualTypes={};parts.forEach(p=>actualTypes[p.t]=(actualTypes[p.t]||0)+1);
 const sig=(w,ps)=>[w.a,w.b].map(e=>ps.find(p=>p.id===e.id)?.t+':'+e.p).sort().join('|');let available=wires.map(w=>sig(w,parts));let matches=w0.filter(w=>{let ix=available.indexOf(sig(w,p0));if(ix<0)return false;available.splice(ix,1);return true}).length;
 let cOk=true;try{new ArduinoInterpreter($('code').value,io)}catch{cOk=false}let errors=circuitIssues().filter(x=>x.severity==='error');let found=Object.entries(expectedTypes).reduce((sum,[t,n])=>sum+Math.min(n,actualTypes[t]||0),0),rubric=[['Kod denetimi',cOk?30:0,30],['Gerekli elemanlar',Math.round(found/p0.length*25),25],['Şablon bağlantıları',w0.length?Math.round(matches/w0.length*30):30,30],['Simülasyon gözlemi',logicSamples.length>2&&!errors.length?15:0,15]],score=rubric.reduce((n,r)=>n+r[1],0);if(errors.length)score=Math.min(score,70);labProgress[i]={score,date:new Date().toISOString(),rubric};try{localStorage.setItem('circuitlab_progress_v2',JSON.stringify(labProgress))}catch{toast('Puan bu oturumda tutuldu.')}if($('taskCount'))$('taskCount').textContent=Object.keys(labProgress).length+' / '+examples.length;if($('taskAverage'))$('taskAverage').textContent=Math.round(Object.values(labProgress).reduce((n,x)=>n+x.score,0)/Math.max(1,Object.keys(labProgress).length))+'%';$('assessment').innerHTML='<div class="assessment"><strong>'+score+' / 100</strong>'+rubric.map(r=>'<div>'+r[0]+' <span>'+r[1]+' / '+r[2]+'</span></div>').join('')+'</div>'}
function loadExample(i,confirmChange=true){if(confirmChange&&!confirm('Mevcut devre ve kod hazır deneyle değiştirilecek. Devam edilsin mi?'))return;stop(false);serialSamples=[];logicSamples=[];networkEvents=[];$('elapsed').textContent='00:00.0';$('console').innerHTML='<div class="console-muted">Simülasyon çıktıları burada görünecek.</div>';serialLine=null;remember();parts=[];wires=[];let t=examples[i].board||'esp',b=make(t,t==='uno'?65:120,t==='uno'?130:104);parts.push(b);preferredBoard=t;resetBoardBuses();let add=(t,x,y,p)=>{let a=make(t,x,y,p);parts.push(a);return a};let con=(a,p,b,q,col)=>wires.push(edge(ep(a.id,p),ep(b.id,q),col));examples[i].build(b,add,con);activeLesson=i;$('projectName').value=boardProfiles[t].short+' — '+examples[i].name;$('code').value=examples[i].code;editorUpdate();selected=null;selectedWire=null;changed();fit();closeModal();toast(examples[i].name+' deneyi hazır.')}
function openModal(title,html){$('modalTitle').textContent=title;$('modalBody').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function closeModal(){if($('modal').open)$('modal').close()}
function exampleDialog(){openModal('Hazır deneyler · '+examples.length,'<div class="example-search"><input id="experimentQuery" placeholder="Deney adı veya konu ara..." aria-label="Deney ara"><select id="experimentBoard" aria-label="Deney kartı"><option value="esp">ESP32</option><option value="uno">Arduino Uno</option><option value="">Tüm kartlar</option></select><select id="experimentLevel"><option value="">Tüm seviyeler</option><option>Başlangıç</option><option>Orta</option><option>İleri</option></select></div><div id="experimentList" class="examples"></div>');let render=()=>{let q=$('experimentQuery').value.toLocaleLowerCase('tr'),level=$('experimentLevel').value,t=$('experimentBoard').value;$('experimentList').innerHTML=examples.map((e,i)=>({e,i})).filter(({e})=>(!t||(e.board||'esp')===t)&&(!level||e.tag===level)&&(e.name+' '+e.desc).toLocaleLowerCase('tr').includes(q)).map(({e,i})=>'<button class="example" data-ex="'+i+'"><strong>'+esc(e.name)+'</strong><small>'+esc(e.desc)+'</small><span>'+boardProfiles[e.board||'esp'].short+' · '+e.tag+' · Yükle</span></button>').join('')||'<p>Deney bulunamadı.</p>';$('experimentList').querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>loadExample(+b.dataset.ex))};$('experimentQuery').oninput=render;$('experimentLevel').onchange=render;$('experimentBoard').value=boardType();$('experimentBoard').onchange=render;render()}
function guide(){openModal('CircuitLab 4.1 kullanım rehberi','<ol><li><b>Kart seç:</b> Devre alanındaki kart seçicisinden ESP32 veya Arduino Uno R3 seçin. Uno 5 V, 10 bit ADC (A0–A5), D3/5/6/9/10/11 PWM; ESP32 3,3 V ve 12 bit ADC.</li><li><b>Eleman ekle:</b> '+Object.keys(defs).length+' bileşeni arayın, tıklayın veya sürükleyin. Otomatik yerleşim çakışmayı azaltır.</li><li><b>Bağlantı kur:</b> İki pine sırayla tıklayın. Kablo rengini seçin, bir elemanı R ile döndürün.</li><li><b>Kod yaz:</b> Arduino C++ eğitim motoruyla değişken, dizi, yardımcı fonksiyon, koşul ve döngüler kullanın. ✓ ile kontrol edin.</li><li><b>Simüle et:</b> Sensör değerlerini değiştirin. Ölçüm panelinden GPIO, DC gerilim, mantık analizörü ve seri grafik açın.</li><li><b>Görev:</b> '+examples.length+' deneyden birini yükleyin ve yerel görev rubriğini çalıştırın.</li><li><b>Kaydet:</b> Tarayıcıya kaydedin, JSON dışa aktarın ve başka cihazda Aç ile yükleyin.</li></ol><div class="notice"><b>Eğitim modeli:</b> Basit düşük gerilim DC ağ hesabı, yaklaşım RC/LED/diyot modelleri, GPIO, ADC, PWM ve seçili kütüphane davranışları bulunur. Gerçek ESP32 veya ATmega328P işlemci emülatörü veya tam C++ derleyicisi değildir. Wi-Fi, MQTT ve Bluetooth yalnız ESP32 kartında tarayıcı içi sanal senaryolardır. Motorlar gerçek donanımda sürücü ve koruma gerektirir. HC-SR04 ECHO için ESP32 gerçek donanımında uygun seviye dönüştürme gerekir. Uno VIN besleme girişidir; USB besleme modeli 5V pinini kullanır. RC522 ve diğer 3,3 V modüllerin gerçek donanımında uygun lojik seviye dönüştürücü gerekebilir. Gerçek elektriksel güvenlik onayı değildir.</div>')}
function codeGuide(){openModal('Desteklenen Arduino komutları','<div class="notice">'+(isUno()?'Uno: LED_BUILTIN = D13, analogRead(A0–A5) 0–1023, analogWrite 0–255 (PWM D3/5/6/9/10/11), I²C A4/A5; SPI D11–D13. ESP32’ye özgü LEDC, ADC çözünürlüğü ve sanal Wi-Fi desteği Uno’da yoktur.':'ESP32: 3,3 V GPIO, 12 bit ADC, LEDC; I²C varsayılan GPIO21/22.')+'</div><p>Tipli ve sınırlandırılmış C++ eğitim yorumlayıcısı. Her kod gerçek Arduino derleyicisiyle birebir uyumlu değildir.</p><ul><li><code>int, float, bool, const, String, int16_t, uint8_t</code>, tek boyutlu diziler ve parametreli yardımcı fonksiyonlar.</li><li><code>if / else, for, while, do, return, break, continue</code></li><li><code>pinMode, digitalWrite, digitalRead, analogRead, analogWrite</code>. Uno: <code>analogReference</code>; ESP32: <code>analogReadResolution, analogReadMilliVolts, ledcAttach, ledcWrite</code></li><li><code>delay, delayMicroseconds, millis, micros, pulseIn, tone, map, constrain</code></li><li><code>Serial.begin, print, println, read, available, readStringUntil</code></li><li><code>Wire.begin, beginTransmission, write, endTransmission, requestFrom, read</code> ve seçili SPI davranışı.</li><li>DHT, Servo, LCD/OLED, BMP280, MPU6050 (Wire), INA219, RFID, Keypad, LedControl, Stepper ve NeoPixel için örneklerdeki yöntemler.</li><li>ESP32’de WiFi, PubSubClient ve BluetoothSerial: yerel sanal haberleşme.</li></ul><p>Hazır deneyleri açarak desteklenen örnekleri inceleyin. Diğer kütüphaneler ve donanım özellikleri kapsam dışıdır.</p>')}
function circuitIssues(code=$('code').value){let issues=[],b=board();invalidate();if(!b)issues.push({severity:'error',text:'Kontrol kartı bulunamadı.'});if(!wires.length)issues.push({severity:'warn',text:'Henüz kablo bağlantısı yapılmadı.'});
 const push=(severity,text)=>issues.push({severity,text});
 if(b){let power=directPowerConflict();if(power)push('error','Güç hatlarında kısa devre: '+power);let conflict=sourceConflict();if(conflict)push('error','Çıkış çatışması: '+conflict);
 // Statically recognize explicit constant output pins; live writes are checked independently.
 let consts={};for(let m of code.matchAll(/(?:const\s+\w+|#define)\s+(\w+)\s*(?:=\s*)?(\d+)/g))consts[m[1]]=m[2];let outputs=[];for(let m of code.matchAll(/pinMode\s*\(\s*(\w+)\s*,\s*OUTPUT\s*\)/g)){let n=pinAlias(consts[m[1]]??(m[1]==='LED_BUILTIN'?profile().builtin:m[1]));if(boardPins().some(q=>q.id===n)&&!outputs.includes(n))outputs.push(n);if(!isUno()&&['34','35','36','39'].includes(n))push('error','GPIO '+n+' yalnız giriş olarak kullanılabilir.')}
 for(let i=0;i<outputs.length;i++)for(let j=i+1;j<outputs.length;j++)if(connected(ep(b.id,outputs[i]),ep(b.id,outputs[j])))push('error','GPIO '+outputs[i]+' ve GPIO '+outputs[j]+' doğrudan birbirine bağlı çıkışlar.');
 for(let n of outputs)for(let rail of [...profile().power,'GND'])if(connected(ep(b.id,n),ep(b.id,rail)))push('error','GPIO '+n+' çıkışı doğrudan '+rail+' hattına bağlı.');
 for(let p of parts){let d=defs[p.t];if(d.pins.some(q=>q.id==='VCC')&&!hasPower(p))push('warn','Açık devre: '+d.name+' güç ve GND bağlantısını kontrol edin.');if(p.t==='led'){if(net(ep(p.id,'A')).size<=1)push('warn','Açık devre: LED anot (+) pini bağlı değil.');let k=net(ep(p.id,'K'));const kSeries=seriesResistor(p,'K');if(!k.has(key(ep(b.id,'GND')))&&!kSeries&&!boardPins().some(q=>/^\d+$/.test(q.id)&&k.has(key(ep(b.id,q.id)))))push('warn','Açık devre: LED katot (−) GND dönüş bağlantısını kontrol edin.');if(running&&volts(ep(p.id,'K'))-volts(ep(p.id,'A'))>.25)push('error','Yanlış bağlantı (Ters polarite): LED katodu anotundan daha yüksek gerilimde.');if(!seriesResistor(p,'A')&&!kSeries)push('warn','LED için seri akım sınırlama direnci ekleyin; direnç kısa yoldan atlanmamalı.');}
 if(isUno()&&p.t==='rfid')push('warn','RC522 gerçek donanımda 3,3 V besleme ve uygun lojik seviye dönüştürme gerektirir.');
 if(!isUno()&&p.t==='ultra'&&net(ep(p.id,'ECHO')).size>1)push('warn','HC-SR04: gerçek donanımda 5 V ECHO için gerilim bölücü / seviye dönüştürücü gerekir.');
 if(p.t==='resistor'&&Math.abs(current(p))>.08)push('warn','Direnç akımı yüksek; direnç ve güç değerlerini kontrol edin.');}
 }
 try{new ArduinoInterpreter(code,io)}catch(e){push('error','Kod: '+e.message)}
 return issues}
function checkCircuit(){let issues=circuitIssues();openModal('Devre kontrolü',issues.length?'<p>'+issues.length+' kontrol noktası bulundu.</p><ul class="error-list">'+issues.map(x=>'<li><span class="severity '+x.severity+'">'+(x.severity==='error'?'Hata':'Uyarı')+'</span> '+esc(x.text)+'</li>').join('')+'</ul><div class="notice">Eğitim amaçlı DC modelidir; gerçek elektriksel güvenlik onayı değildir.</div>':'<div class="notice">Bağlantı ve kod kontrolleri başarılı. Simülasyonu başlatın.</div><p>DC model ve temel Arduino C++ doğrulaması tamamlandı.</p>')}
function validateCode(){window.LCCodeAssist?.report($('code'));try{new ArduinoInterpreter($('code').value,io);$('editorDiagnostic').textContent='✓ Kod geçerli';$('editorDiagnostic').className='diag-ok';toast('Sözdizimi ve komut kontrolü başarılı.');return true}catch(e){$('editorDiagnostic').textContent=e.message;$('editorDiagnostic').className='diag-error';window.LCCodeAssist?.report($('code'),e.message);toast(e.message);return false}}
function log(message,type='serial',newline=true){let el=$('console');if(type!=='serial'||!serialLine){let div=document.createElement('div');div.className=type==='error'?'console-error':type==='system'?'console-muted':'';el.append(div);if(type==='serial')serialLine=div;div.textContent=message}else serialLine.textContent+=message;if(newline)serialLine=null;if(el.children.length>450)el.firstElementChild.remove();el.scrollTop=el.scrollHeight}
const adcPins=new Set(['2','4','12','13','14','15','25','26','27','32','33','34','35','36','39']);
function validPin(v,output=false){let n=pinAlias(v),p=boardPins().find(q=>q.id===n&&/^\d+$/.test(n));if(!p)throw Error(profile().name+' üzerinde geçersiz pin: '+v);if(!isUno()&&output&&[34,35,36,39].includes(+n))throw Error('GPIO '+n+' yalnız giriş olarak kullanılabilir.');return n}
function analogPin(v){let n=isUno()&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=5?String(14+Number(v)):validPin(v);if(!boardADC(n))throw Error('GPIO '+n+' ADC desteklemiyor. Analog giriş pini seçin.');return n}
function physicalWrite(p,v,freq=null){p=validPin(p,true);if(pinModes[p]!==1)pinModes[p]=1;let previous=pinState[p]||0;pinState[p]=Math.max(0,Math.min(1,v));if(freq)pwmSetup[p]={...pwmSetup[p],freq};let h=pulseHistory[p]||(pulseHistory[p]={});if(previous===0&&v>0)h.rising=performance.now();if(previous>0&&v===0&&h.rising!==undefined){h.width=(performance.now()-h.rising)*1000;h.trigger=performance.now()}invalidate();let c=sourceConflict();if(c)throw Error('Çıkış veya güç kısa devresi: '+c);syncBuzzer();draw();return 0}
function i2cDevice(addr,type){let b=board();if(!b)return null;return parts.find(p=>hasPower(p)&&deviceAddress(p)===addr&&(!type||p.t===type)&&defs[p.t].pins.some(q=>q.id==='SDA')&&connected(ep(b.id,i2cPins[0]),ep(p.id,'SDA'))&&connected(ep(b.id,i2cPins[1]),ep(p.id,'SCL')))}
function deviceAddress(p){return p.props.address??({oled:0x3c,lcd:0x27,mpu:0x68,bmp:0x76,rtc:0x68,ina:0x40}[p.t]??-1)}
const io={
 get boardType(){return boardType()},
 mode(p,m){p=validPin(p,m===1);if(![0,1,2,3].includes(m))throw Error('Geçersiz pinMode');if(isUno()&&m===3)throw Error('Uno dahili pull-down desteklemez; harici direnç kullanın.');if(!isUno()&&[34,35,36,39].includes(+p)&&[2,3].includes(m))throw Error('GPIO '+p+' dahili pull-up / pull-down desteklemez. Harici direnç kullanın.');pinModes[p]=m;invalidate();return 0},
 write(p,v){p=validPin(p,true);if(isUno()&&pinModes[p]!==1){pinModes[p]=v?2:0;invalidate();return 0}return physicalWrite(p,v)},
 read(p,analog){p=analog?analogPin(p):validPin(p);let b=board();if(!b)return 0;let v=volts(ep(b.id,p));return analog?Math.max(0,Math.min(2**(isUno()?10:adcBits)-1,Math.round(v/adcReferenceVoltage()*(2**(isUno()?10:adcBits)-1)))):+(v>=profile().v*.5)},
 millivolts(p){p=analogPin(p);let b=board();return Math.max(0,Math.min(profile().v*1000,Math.round(volts(ep(b.id,p))*1000)))},
 analogReference(n){if(!isUno()||![0,1,3].includes(n))throw Error('Uno için DEFAULT, INTERNAL veya EXTERNAL referansını seçin.');adcReferenceMode=n;return 0},
 resolution(n){if(isUno())throw Error('Arduino Uno ADC çözünürlüğü sabit 10 bittir.');if(!Number.isInteger(n)||n<9||n>12)throw Error('ESP32 için bu eğitim modelinde ADC çözünürlüğü 9–12 bit');adcBits=n;return 0},
 attenuation(p,a){analogPin(p);return 0},
 pwmAttach(p,f,bits){if(isUno())throw Error('LEDC yalnızca ESP32 için desteklenir.');validPin(p,true);if(!Number.isFinite(f)||f<=0||!Number.isInteger(bits)||bits<1||bits>16)throw Error('PWM frekansı / çözünürlüğü geçersiz');pwmSetup[String(p)]={freq:f,bits};return 1},
 pwm(p,v,bits=8,f){p=validPin(p,true);let max=2**bits-1,duty=Math.max(0,Math.min(1,v/max));if(isUno()&&!unoPWM.has(p))duty=+(duty>=.5);return physicalWrite(p,duty,f||pwmSetup[p]?.freq||(isUno()?([5,6].includes(+p)?980:490):1000))},
 pulse(p,level=1,timeout=1000000){let d=pinComponent(validPin(p),'ultra','ECHO');if(!d||!level)return 0;let b=board(),q=boardPins().find(q=>pinModes[q.id]===1&&connected(ep(b.id,q.id),ep(d.id,'TRIG')));let trigger=q&&pulseHistory[q.id];if(!trigger||!trigger.trigger||performance.now()-trigger.trigger>1000||trigger.width<5)return 0;let us=Math.round(d.props.distance*58);return us<=timeout?us:0},
 sensor(p,k){let d=pinComponent(validPin(p),'dht','DATA');return d?d.props[k]:NaN},
 servo(p,a){let d=pinComponent(validPin(p),'servo','SIG');if(d)servoState[d.id]=Math.max(0,Math.min(180,Math.round(a)));draw();return 0},
 servoRead(p){let d=pinComponent(validPin(p),'servo','SIG');return d?servoState[d.id]??90:0},
 tone(p,f,d){p=validPin(p,true);toneState[p]=f;physicalWrite(p,f?1:0,f);if(d>0){let instance=interpreter;setTimeout(()=>{if(running&&instance===interpreter){toneState[p]=0;physicalWrite(p,0)}},Math.min(60000,d))}return 0},
 display(op,a,addr=0x27,typ){let d=i2cDevice(Number(addr),typ==='Adafruit_SSD1306'?'oled':'lcd');if(!d)return 0;if(op==='cursor'){deviceState[d.id]={...deviceState[d.id],cursor:[Number(a[0])||0,Number(a[1])||0]};return 0}let rows=displayText[d.id]||['',''];let cursor=deviceState[d.id]?.cursor||[0,0];if(op==='clear'){rows=['',''];cursor=[0,0]}else if(op==='print'||op==='println'){let row=Math.max(0,Math.min(1,typ==='Adafruit_SSD1306'?Math.floor(cursor[1]/8):cursor[1])),col=Math.max(0,Math.min(16,typ==='Adafruit_SSD1306'?Math.floor(cursor[0]/6):cursor[0])),str=String(a[0]??'');rows[row]=(rows[row]||'').padEnd(col,' ').slice(0,col)+str;cursor[0]+=str.length;if(op==='println')cursor=[0,Math.min(1,row+1)]}deviceState[d.id]={...deviceState[d.id],cursor};displayText[d.id]=rows;draw();return 0},
 serialBegin(baud){log('Seri bağlantı: '+baud+' baud','system');if(String(baud)!==$('baud').value)log('Uyarı: seri monitör baud hızı farklı. Hızları eşitleyin.','error');return 0},
 serialLog(s,newline,baud){if(String(baud)!==$('baud').value){log('⚠ Baud uyuşmazlığı: '+baud+' / '+$('baud').value,'error');return}log(s,'serial',newline);if(newline){let vals=String(s).match(/-?\d+(?:\.\d+)?/g);if(vals?.length){serialSamples.push({t:Date.now()-runStart,v:Number(vals.at(-1))});if(serialSamples.length>180)serialSamples.shift()}}},
 i2cBegin(sda=profile().i2c[0],scl=profile().i2c[1]){sda=Number(validPin(sda,true));scl=Number(validPin(scl,true));if(isUno()&&(sda!==18||scl!==19))throw Error('Uno I²C bağlantısı A4 (SDA) ve A5 (SCL) ile yapılır.');i2cPins=[sda,scl];return 0},
 i2cWrite(addr,bytes){return i2cDevice(addr)?0:2},
 i2cRead(addr,len,reg){let d=i2cDevice(addr);if(!d)return [];let vals=[];if(d.t==='mpu')vals=reg===0x75?[0x68]:[...bytes16(d.props.ax*16384),...bytes16(d.props.ay*16384),...bytes16(d.props.az*16384),0,0,...bytes16(d.props.gx*131),...bytes16(d.props.gy*131),...bytes16(d.props.gz*131)];else if(d.t==='bmp')vals=reg===0xd0?[0x58]:bytes16(d.props.pressure*10);else if(d.t==='rtc')vals=[...rtcBytes(d)];else vals=[0];return Array.from({length:Math.min(64,len)},(_,i)=>vals[i]??0)},
 spiBegin(sck=profile().spi[0],miso=profile().spi[1],mosi=profile().spi[2],ss=profile().spi[3]){[sck,miso,mosi,ss].forEach(p=>validPin(p));if(isUno()&&(sck!==13||miso!==12||mosi!==11))throw Error('Uno SPI: D13 SCK, D12 MISO, D11 MOSI.');spiPins=[sck,miso,mosi,ss];return 0},
 spiTransfer(v){return parts.some(p=>p.t==='rfid'&&hasPower(p))?v:255},
 device(type,o,m,a){return deviceOperation(type,o,m,a)},
 network(op,a,o){return networkOperation(op,a,o)},
 log
};
function bytes16(n){n=Math.round(n);return[(n>>8)&255,n&255]}
function rtcBytes(d){let date=new Date(Date.now()+d.props.offset*60000),b=n=>Math.floor(n/10)*16+n%10;return [b(date.getSeconds()),b(date.getMinutes()),b(date.getHours()),b(date.getDay()+1),b(date.getDate()),b(date.getMonth()+1),b(date.getFullYear()%100)]}
let audioCtx=null,osc=null,gain=null,activeHz=0;
 function initAudio(){try{if(!audioCtx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioCtx=new Audio();osc=audioCtx.createOscillator();gain=audioCtx.createGain();gain.gain.value=0;osc.type='sine';osc.connect(gain);gain.connect(audioCtx.destination);osc.start()}audioCtx.resume().catch(()=>{})}catch{}}
 function syncBuzzer(){if(!audioCtx||!gain)return;let hz=0,b=board();if(running&&b)for(let p of parts.filter(p=>p.t==='buzzer'))if(stateFor(p).active){let n=net(ep(p.id,'+')),q=boardPins().find(q=>pinModes[q.id]===1&&n.has(key(ep(b.id,q.id)))&&(pinState[q.id]||0)>0);hz=q?(toneState[q.id]||880):880;break}hz=Math.max(0,Math.min(4000,hz));if(hz!==activeHz){activeHz=hz;osc.frequency.setTargetAtTime(hz||880,audioCtx.currentTime,.01);gain.gain.setTargetAtTime(hz?.025:0,audioCtx.currentTime,.02)}}
 /* Device-level library adapters. Each operation checks power and relevant signal connections.
   IoT transactions remain inside the private browser simulation; no external packets are sent. */
function gpioAttachment(type,pin0,signal){return pinComponent(String(pin0),type,signal)}
function wiredDevice(type,connections){let b=board();if(!b)return null;return parts.find(p=>p.t===type&&hasPower(p)&&connections.every(([name,gpio])=>defs[p.t].pins.some(q=>q.id===name)&&connected(ep(b.id,String(gpio)),ep(p.id,name))))}
function deviceOperation(type,o,m,a){
 if(type==='Adafruit_BMP280'){let d=i2cDevice(o.address??0x76,'bmp');if(m==='begin'){o.address=a[0]??0x76;return +!!i2cDevice(o.address,'bmp')}if(m==='readTemperature')return d?.props.temperature??NaN;if(m==='readPressure')return d?d.props.pressure*100:NaN;if(m==='readAltitude')return d?44330*(1-Math.pow(d.props.pressure/(a[0]||1013.25),.1903)):NaN}
 if(type==='Adafruit_MPU6050'){let d=i2cDevice(o.address??0x68,'mpu');if(m==='begin'){o.address=a[0]??0x68;return +!!i2cDevice(o.address,'mpu')}let k={getAccelerationX:'ax',getAccelerationY:'ay',getAccelerationZ:'az',getGyroX:'gx',getGyroY:'gy',getGyroZ:'gz'}[m];if(k)return d?.props[k]??NaN}
 if(type==='Adafruit_INA219'){let d=i2cDevice(o.args[0]??0x40,'ina');if(m==='begin')return +!!d;if(m==='getBusVoltage_V')return d?volts(ep(d.id,'IN-')):NaN;if(m==='getCurrent_mA')return d?current(d)*1000:NaN;if(m==='getShuntVoltage_mV')return d?current(d)*100:NaN}
 if(type==='RTC_DS1307'){let d=i2cDevice(0x68,'rtc');if(m==='begin'||m==='isrunning')return +!!d;if(m==='now')return {type:'RTCDate',date:Date.now()+(d?.props.offset||0)*60000}}
 if(type==='RTCDate'){let date=new Date(o.date);let f={hour:'getHours',minute:'getMinutes',second:'getSeconds',year:'getFullYear',month:'getMonth',day:'getDate'}[m];if(f)return date[f]()+ +(m==='month')}
 if(type==='MFRC522'){let d=wiredDevice('rfid',[['SS',o.args[0]??5],['RST',o.args[1]??22],['SCK',spiPins[0]],['MISO',spiPins[1]],['MOSI',spiPins[2]]]);if(m==='PCD_Init'||m==='begin')return +!!d;if(m==='PICC_IsNewCardPresent')return +(!!d?.props.cardPresent);if(m==='PICC_ReadCardSerial'){if(!d?.props.cardPresent)return 0;let uid=(d.props.uid||'A1B2C3D4').replace(/[^0-9A-F]/gi,'').padEnd(8,'0').slice(0,8);let bytes=uid.match(/../g).map(x=>parseInt(x,16));o.uid={uidByte:bytes,size:bytes.length};return 1}if(m==='PICC_HaltA')return 0;if(m==='readCard')return d?.props.cardPresent?d.props.uid:''}
 if(type==='Keypad'){if(m==='getKey'){let rows=o.args[1]||[],cols=o.args[2]||[];let d=wiredDevice('keypad',[...rows.map((pin,i)=>['R'+(i+1),pin]),...cols.map((pin,i)=>['C'+(i+1),pin])]);let k=d?.props.key||'';return k?k.charCodeAt(0):0}}
 if(type==='LedControl'){let d=wiredDevice('matrix',[['DIN',o.args[0]],['CLK',o.args[1]],['CS',o.args[2]]]);if(!d)return 0;let state=deviceState[d.id]||(deviceState[d.id]={rows:Array(8).fill(0)});if(m==='shutdown'||m==='setIntensity')return 0;if(m==='clearDisplay')state.rows=Array(8).fill(0);if(m==='setRow'&&a[1]>=0&&a[1]<8)state.rows[a[1]]=a[2]&255;if(m==='setColumn'&&a[1]>=0&&a[1]<8)for(let i=0;i<8;i++)state.rows[i]=(state.rows[i]&~(1<<(7-a[1])))|(((a[2]>>(7-i))&1)<<(7-a[1]));if(m==='setLed'&&a[1]>=0&&a[1]<8&&a[2]>=0&&a[2]<8){let mask=1<<(7-a[2]);state.rows[a[1]]=a[3]?state.rows[a[1]]|mask:state.rows[a[1]]&~mask}draw();return 0}
 if(type==='neopixel'){let d=gpioAttachment('neopixel',o.args[1],'DIN');if(d){let brightness=Math.max(0,Math.min(255,o.brightness??255))/255;let pixels={};for(let [k,v] of Object.entries(o.pixels||{})){let col=0;for(let shift of [0,8,16])col|=Math.round(((v>>shift)&255)*brightness)<<shift;pixels[k]=col}deviceState[d.id]={pixels};draw()}return 0}
 if(type==='Stepper'||type==='AccelStepper'){let pins=type==='Stepper'?o.args.slice(1,5):o.args.slice(1,5);let d=wiredDevice('stepper',pins.map((p,i)=>['IN'+(i+1),p]));if(!d)return 0;let st=deviceState[d.id]||(deviceState[d.id]={position:0});if(m==='setSpeed'||m==='setMaxSpeed')st.speed=a[0];if(m==='moveTo')st.target=a[0];if(m==='step')st.position+=Math.round(a[0]);if(m==='run'||m==='runToPosition')st.position=st.target??st.position;if(m==='currentPosition')return st.position;draw();return 0}
 return undefined
}
function networkOperation(op,a,o){
 const event=(kind,detail)=>{networkEvents.push({kind,detail:String(detail),t:Date.now()});if(networkEvents.length>100)networkEvents.shift();log('[Sanal '+kind+'] '+detail,'system')};
 if(op==='wifiConnect'){event('Wi-Fi','Bağlandı: '+(a[0]||'CircuitLab-Lab')+' (yalnız sanal ağ)');return 1}if(op==='wifiDisconnect'){event('Wi-Fi','Bağlantı kesildi');return 0}
 if(op==='PubSubClient.connect'){if(!interpreter?.wifi)return 0;o.connected=true;event('MQTT','Sanal broker: '+(o.server||'lab')+' / '+a[0]);return 1}if(op==='PubSubClient.connected')return +!!o.connected;if(op==='PubSubClient.publish'){if(!o.connected)return 0;event('MQTT',a[0]+' → '+String(a[1]));return 1}if(op==='PubSubClient.subscribe'){if(!o.connected)return 0;event('MQTT','Abone: '+a[0]);return 1}if(op==='PubSubClient.loop')return +!!o.connected;
 if(op==='BluetoothSerial.begin'){o.connected=true;event('Bluetooth','Sanal cihaz: '+a[0]);return 1}if(['BluetoothSerial.print','BluetoothSerial.println','BluetoothSerial.write'].includes(op)){event('Bluetooth',String(a[0]));return 1}if(op==='BluetoothSerial.available')return interpreter?.serial.length||0;if(op==='BluetoothSerial.read')return interpreter?.serial.length?interpreter.serial.shift().charCodeAt(0):-1;if(op==='BluetoothSerial.readString')return interpreter?.serial.splice(0).join('')||'';
 return 0
}
function partReading(p){if(!p)return '—';if(p.t==='led')return (ledCurrent(p)*1000).toFixed(2)+' mA';if(p.t==='multimeter'||p.t==='cap')return (volts(ep(p.id,'+'))-volts(ep(p.id,'-'))).toFixed(2)+' V';if(p.t==='ina')return (current(p)*1000).toFixed(2)+' mA';return (current(p)*1000).toFixed(2)+' mA'}
function recordLogic(){let b=board();if(!b)return;let v={};for(let q of boardPins())v[q.id]=volts(ep(b.id,q.id));logicSamples.push({t:Date.now()-runStart,v});if(logicSamples.length>180)logicSamples.shift()}
let measureSelection=['2','4','18','21'],measureMode='pins';
function updateMeasurement(){let p=getPart(selected);if($('partReading')&&p)$('partReading').textContent=partReading(p);window.LCCircuitLab4?.refreshLiveProbeBar?.();if(!$('modal').open)return;if($('livePins'))renderMeasurements();if($('plotCanvas'))drawScope($('plotCanvas'),$('plotCanvas').dataset.mode==='serial');}
function measurementDialog(){measureMode='pins';measureSelection=measureSelection.map((p,i)=>boardPins().some(q=>q.id===p)?p:(isUno()?['13','3','14','18']:['2','4','18','21'])[i]);let options=boardPins().map(p=>'<option value="'+p.id+'">'+boardPinLabel(p.id)+'</option>').join('');openModal('Ölçüm laboratuvarı','<div class="measure-tabs"><button class="btn active" data-measure="pins">GPIO / voltmetre</button><button class="btn" data-measure="logic">Mantık analizörü</button><button class="btn" data-measure="scope">DC osiloskop</button><button class="btn" data-measure="net">Sanal ağ</button></div><div id="measureContent"><div id="livePins"></div></div><p class="subtle">Ölçümler düşük gerilimli eğitim modelinden alınır. PWM değerleri ortalama gerilimi temsil eder; 60 ms örnekleme, gerçek mikro saniye zamanlaması değildir.</p>');let tabs=$('modalBody').querySelectorAll('[data-measure]');tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.classList.toggle('active',x===b));measureMode=b.dataset.measure;renderMeasureMode(options)});renderMeasureMode(options)}
function renderMeasureMode(options){let el=$('measureContent');if(!el)return;if(measureMode==='pins'){el.innerHTML='<div id="livePins"></div>';renderMeasurements();return}if(measureMode==='net'){el.innerHTML='<div id="livePins"></div>';renderMeasurements();return}el.innerHTML='<div class="scope-controls">'+measureSelection.map((p,i)=>'<label>CH'+(i+1)+' <select data-channel="'+i+'">'+options.replace('value="'+p+'"','value="'+p+'" selected')+'</select></label>').join('')+'</div><canvas id="plotCanvas" width="640" height="220" class="scope-canvas" data-mode="'+measureMode+'"></canvas><p class="subtle">Simülasyonu çalıştırın; son 180 örnek gösterilir.</p>';el.querySelectorAll('[data-channel]').forEach(sel=>sel.onchange=()=>{measureSelection[Number(sel.dataset.channel)]=sel.value;drawScope($('plotCanvas'),false)});drawScope($('plotCanvas'),false)}
function renderMeasurements(){let e=$('livePins');if(!e)return;if(measureMode==='net'){e.innerHTML=networkEvents.length?'<div class="netlog">'+networkEvents.slice(-25).reverse().map(x=>'<div><strong>'+esc(x.kind)+'</strong> '+esc(x.detail)+'</div>').join('')+'</div>':'<p>Sanal ağ trafiği henüz yok. Wi-Fi/MQTT/Bluetooth deneylerinden birini çalıştırın.</p>';return}let b=board();if(!b){e.innerHTML='<p>Bir kontrol kartı ekleyin.</p>';return}let rows=boardPins().map(q=>{let x=running?volts(ep(b.id,q.id)):0,m=pinModes[q.id];return '<tr><td>'+boardPinLabel(q.id)+'</td><td>'+({0:'INPUT',1:'OUTPUT',2:'PULLUP',3:'PULLDOWN'}[m]||'—')+'</td><td>'+x.toFixed(2)+' V</td><td><span class="pin-pill '+(x>=profile().v*.5?'hi':'lo')+'">'+(x>=profile().v*.5?'HIGH':'LOW')+'</span></td><td>'+(boardADC(q.id)?'ADC / Dijital':isUno()&&unoPWM.has(q.id)?'PWM / Dijital':'Dijital')+'</td></tr>'}).join('');e.innerHTML='<div class="measure-scroll"><table class="measure-table"><thead><tr><th>Pin</th><th>Mod</th><th>Gerilim</th><th>Mantık</th><th>İşlev</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="notice">Çalışan devrede LED ve direnç seçerek akımı, kondansatör seçerek gerilimi görebilirsiniz.</div>'}
function plotDialog(){openModal('Seri grafik çizici','<canvas id="plotCanvas" width="640" height="260" class="scope-canvas" data-mode="serial"></canvas><p class="subtle">Serial.println ile gönderilen son sayısal değerler zaman ekseninde gösterilir.</p><button class="btn" id="clearPlot">Grafiği temizle</button>');$('clearPlot').onclick=()=>{serialSamples=[];drawScope($('plotCanvas'),true)};drawScope($('plotCanvas'),true)}
function drawScope(c,serial){if(!c)return;let g=c.getContext('2d'),w=c.width,h=c.height;g.clearRect(0,0,w,h);g.fillStyle='#0e1921';g.fillRect(0,0,w,h);g.strokeStyle='#263f4b';g.lineWidth=1;for(let x=40;x<w;x+=50)line(g,x,12,x,h-24,'#263f4b',1);for(let y=14;y<h-22;y+=32)line(g,35,y,w-12,y,'#263f4b',1);let samples=serial?serialSamples:logicSamples;if(samples.length<2){text(g,'Veri bekleniyor',w/2,h/2,16,'#91aab6');return}let lo=serial?Math.min(0,...samples.map(s=>s.v)):0,hi=serial?Math.max(1,...samples.map(s=>s.v)):5,dt=Math.max(1,samples.at(-1).t-samples[0].t),colors=['#45d8ad','#eebd65','#7bbcff','#d28bf9'];let channels=serial?['Seri veri']:measureSelection;channels.forEach((ch,i)=>{let logic=!serial&&measureMode==='logic',rowH=(h-45)/channels.length;g.beginPath();let prev=null;for(let k=0;k<samples.length;k++){let a=samples[k],x=36+(a.t-samples[0].t)/dt*(w-52),value=serial?a.v:a.v[ch]||0,y=logic?15+i*rowH+(value>=profile().v*.5?5:rowH*.68):h-25-(value-lo)/(hi-lo||1)*(h-42);if(k===0)g.moveTo(x,y);else{if(logic&&prev!==null)g.lineTo(x,prev);g.lineTo(x,y)}prev=y}g.strokeStyle=colors[i%4];g.lineWidth=2;g.stroke();text(g,serial?ch:boardPinLabel(ch),43,logic?13+i*rowH:15+i*13,10,colors[i%4],'left',true)});text(g,(dt/1000).toFixed(1)+' s',w-15,h-9,11,'#9eb3bc','right');if(!(!serial&&measureMode==='logic')){text(g,hi.toFixed(1),29,14,10,'#a6bbc5','right');text(g,lo.toFixed(1),29,h-25,10,'#a6bbc5','right')}}
function setRunning(v){running=v;$('run').disabled=v;$('stop').disabled=!v;$('statusDot').classList.toggle('running',v);$('status').textContent=v?'Çalışıyor':'Hazır'}
async function start(){if(running)return;if(!board()){toast('Önce bir kontrol kartı ekleyin.');return}let b=board();invalidate();if(directPowerConflict()){toast('Güç hattında kısa devre! Bağlantıları düzeltin.');return}
 try{interpreter=new ArduinoInterpreter($('code').value,io)}catch(e){log('Kod hatası: '+e.message,'error');window.LCCodeAssist?.report($('code'),e.message);toast('Kod hatası: Seri monitörü kontrol edin.');return}pinState={};pinModes={};servoState={};toneState={};displayText={};displayCursor=[0,0];deviceState={};pulseHistory={};resetBoardBuses();pwmSetup={};capState={};lastCapTime=0;serialSamples=[];logicSamples=[];networkEvents=[];invalidate();initAudio();setRunning(true);runStart=Date.now();log('── Simülasyon başlatıldı ──','system');let instance=interpreter;try{await instance.run()}catch(e){if(instance===interpreter&&running){log('Çalışma hatası: '+e.message,'error');window.LCCodeAssist?.report($('code'),e.message);toast('Simülasyon hatası. Seri monitörü kontrol edin.');stop(false)}}}
function stop(announce=true){let was=running;if(interpreter)interpreter.stop();interpreter=null;setRunning(false);syncBuzzer();pinState={};pinModes={};servoState={};toneState={};displayText={};deviceState={};pulseHistory={};capState={};parts.forEach(p=>{if(p.t==='button')p.props.pressed=false});invalidate();draw();properties();if(was&&announce)log('── Simülasyon durduruldu ──','system')}
let lastLogic=0;function tick(){if(running){updateCaps();if(Date.now()-lastLogic>60){lastLogic=Date.now();recordLogic();updateMeasurement()}syncBuzzer();if($('gpioValue'))$('gpioValue').textContent=pinState[profile().builtin]?'HIGH':'LOW';if($('powerValue'))$('powerValue').textContent='Açık';if($('servoValue'))$('servoValue').textContent=(servoState[selected]??90)+'°';let t=Date.now()-runStart;$('elapsed').textContent=String(Math.floor(t/60000)).padStart(2,'0')+':'+String(Math.floor(t/1000)%60).padStart(2,'0')+'.'+Math.floor(t/100)%10;draw()}requestAnimationFrame(tick)}
function editorUpdate(){let c=$('code'),v=c.value;let html='',last=0;const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(void|int|float|double|long|const|bool|String|if|else|while|for|return|unsigned|HIGH|LOW|OUTPUT|INPUT|INPUT_PULLUP|INPUT_PULLDOWN|true|false)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\s*\()/g;for(let m of v.matchAll(re)){html+=esc(v.slice(last,m.index));html+='<span class="'+(m[1]?'cm':m[2]?'str':m[3]?'kw':m[4]?'num':'fn')+'">'+esc(m[0])+'</span>';last=m.index+m[0].length}html+=esc(v.slice(last))+'\n';$('highlight').innerHTML=html;$('numbers').textContent=Array.from({length:v.split('\n').length},(_,i)=>i+1).join('\n');syncScroll();cursorStatus()}
function syncScroll(){$('highlight').scrollTop=$('code').scrollTop;$('highlight').scrollLeft=$('code').scrollLeft;$('numbers').style.transform='translateY(-'+$('code').scrollTop+'px)'}
function cursorStatus(){let s=$('code').value.slice(0,$('code').selectionStart).split('\n');$('lineStatus').textContent='Satır '+s.length+', Sütun '+(s.at(-1).length+1)}
function data(){return{version:1,board:boardType(),name:$('projectName').value,parts,wires,code:$('code').value}}
function save(){try{localStorage.setItem('littlecode_circuitlab_v1',JSON.stringify(data()));$('saveState').textContent='● Kaydedildi';return true}catch(e){$('saveState').textContent='Kaydedilemedi';return false}}
function autosave(){$('saveState').textContent='● Düzenleniyor';clearTimeout(saveTimer);saveTimer=setTimeout(save,500)}
const ranges={ohms:[1,1000000],temperature:[-40,125],humidity:[0,100],distance:[2,400],value:[0,100],light:[0,100],moisture:[0,100],uf:[1,10000],address:[1,127],level:[0,100],x:[0,100],y:[0,100],pressure:[300,1100],ax:[-16,16],ay:[-16,16],az:[-16,16],gx:[-250,250],gy:[-250,250],gz:[-250,250],offset:[-1440,1440],steps:[0,4096]};
function validateData(d){if(!d||!Array.isArray(d.parts)||!Array.isArray(d.wires)||typeof d.code!=='string'||d.parts.length>100||d.wires.length>500||d.code.length>100000)throw Error('Geçersiz proje dosyası.');let ids=new Set(),usedRefs=new Set(),boards=0;let pp=d.parts.map(p=>{if(!p||!Object.hasOwn(defs,p.t)||typeof p.id!=='string'||!p.id||ids.has(p.id)||!Number.isFinite(p.x)||!Number.isFinite(p.y)||Math.abs(p.x)>20000||Math.abs(p.y)>20000)throw Error('Geçersiz devre elemanı');if(isBoard(p.t)&&++boards>1)throw Error('Bir projede yalnızca bir ESP32 veya Arduino Uno kartı desteklenir.');ids.add(p.id);let props=standardProps(p.t);for(let k in props){if(p.props?.[k]===undefined)continue;let v=p.props[k];if(typeof v!==typeof props[k]||typeof v==='number'&&(!Number.isFinite(v)||(ranges[k]&&(v<ranges[k][0]||v>ranges[k][1]))))throw Error(defs[p.t].name+': '+k+' değer aralık dışında');if(k==='color'&&!/^#[0-9a-f]{6}$/i.test(v))throw Error('Geçersiz renk');if(typeof v==='string'&&v.length>128)throw Error('Bileşen metni çok uzun');props[k]=v}const cleanRef=(typeof p.ref==='string'&&p.ref&&!usedRefs.has(p.ref))?(usedRefs.add(p.ref),p.ref):nextRef(p.t,usedRefs);return{id:p.id,ref:cleanRef,t:p.t,x:p.x,y:p.y,rotation:[0,90,180,270].includes(p.rotation)?p.rotation:0,props}});let connectionKeys=new Set();let ww=d.wires.map(w=>{for(let e of [w.a,w.b]){let p=pp.find(p=>p.id===e?.id);if(!p||!defs[p.t].pins.some(q=>q.id===e.p))throw Error('Geçersiz bağlantı')}let k=[key(w.a),key(w.b)].sort().join('|');if(same(w.a,w.b)||connectionKeys.has(k))throw Error('Tekrarlanan veya kendi kendine bağlantı');connectionKeys.add(k);return{id:uid(),a:{id:w.a.id,p:w.a.p},b:{id:w.b.id,p:w.b.p},color:/^#[0-9a-f]{6}$/i.test(w.color)?w.color:'#35d4a6'}});return{parts:pp,wires:ww,board:pp.find(p=>isBoard(p.t))?.t||(isBoard(d.board)?d.board:'esp'),code:d.code,name:String(d.name||'CircuitLab projesi').slice(0,100)}}
function applyData(d){let x=validateData(d);stop(false);serialSamples=[];logicSamples=[];networkEvents=[];$('elapsed').textContent='00:00.0';$('console').innerHTML='<div class="console-muted">Simülasyon çıktıları burada görünecek.</div>';serialLine=null;parts=x.parts;wires=x.wires;preferredBoard=x.board;resetBoardBuses();$('code').value=x.code;$('projectName').value=x.name;selected=selectedWire=wireStart=null;editorUpdate();changed();fit()}
function exportData(){let blob=new Blob([JSON.stringify(data(),null,2)],{type:'application/json'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=($('projectName').value.replace(/[^\p{L}\p{N}_-]+/gu,'-')||'ESP32')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Proje dosyası dışa aktarıldı.')}
$('rotateTool').onclick=rotateSelected;$('validateCode').onclick=validateCode;$('measureBtn').onclick=measurementDialog;$('plotBtn').onclick=plotDialog;$('lessonBtn').onclick=lessonDialog;$('search').oninput=renderLibrary;$('selectTool').onclick=()=>setTool('select');$('wireTool').onclick=()=>setTool('wire');$('deleteTool').onclick=remove;$('zoomIn').onclick=()=>zoomTo(zoom*1.2);$('zoomOut').onclick=()=>zoomTo(zoom/1.2);$('fitBtn').onclick=fit;$('gridBtn').onclick=()=>{showGrid=!showGrid;draw()};$('clearBtn').onclick=()=>{if(confirm('Tüm devre elemanları ve kablolar silinsin mi?')){stop();remember();parts=[];wires=[];selected=selectedWire=null;changed()}};$('undo').onclick=()=>{if(history.length){future.push(snapshot());restore(history.pop())}else toast('Geri alınacak işlem yok.')};$('redo').onclick=()=>{if(future.length){history.push(snapshot());restore(future.pop())}else toast('Yinelenecek işlem yok.')};
$('run').onclick=start;$('stop').onclick=()=>stop();$('reset').onclick=()=>{stop();serialSamples=[];logicSamples=[];networkEvents=[];$('elapsed').textContent='00:00.0';$('console').innerHTML='';serialLine=null;toast('Simülasyon sıfırlandı.')};$('exampleBtn').onclick=exampleDialog;$('help').onclick=guide;$('guideBtn').onclick=guide;$('codeHelp').onclick=codeGuide;$('checkBtn').onclick=checkCircuit;$('closeModal').onclick=closeModal;$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal()});
window.LCCodeAssist?.attach($('code'),'board',boardType);$('code').addEventListener('input',()=>{editorUpdate();$('editorDiagnostic').textContent='Kontrol edilmedi';$('editorDiagnostic').className='';autosave()});$('code').addEventListener('scroll',syncScroll);$('code').addEventListener('click',cursorStatus);$('code').addEventListener('keyup',cursorStatus);$('code').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();let c=$('code');c.setRangeText('  ',c.selectionStart,c.selectionEnd,'end');editorUpdate();autosave()}});
$('copyCode').onclick=async()=>{try{await navigator.clipboard.writeText($('code').value);toast('Kod kopyalandı.')}catch{ $('code').select();toast('Kodu Ctrl+C ile kopyalayın.')}};$('formatCode').onclick=()=>{let level=0;$('code').value=$('code').value.split('\n').map(l=>{let t=l.trim();if(t.startsWith('}'))level=Math.max(0,level-1);let out=t?'  '.repeat(Math.min(15,level))+t:'';if(t.endsWith('{'))level++;return out}).join('\n');editorUpdate();autosave()};
$('clearConsole').onclick=()=>{$('console').innerHTML='';serialLine=null};function serialSend(){if(!interpreter||!running){toast('Önce simülasyonu başlatın.');return}let val=$('serialInput').value;interpreter.serial.push(...(val+'\n').split(''));log('> '+val,'system');$('serialInput').value=''}$('serialSend').onclick=serialSend;$('serialInput').onkeydown=e=>{if(e.key==='Enter')serialSend()};
$('projectName').oninput=autosave;$('saveProject').onclick=()=>toast(save()?'Proje bu tarayıcıya kaydedildi.':'Kaydetme başarısız. Dışa aktarın.');$('downloadProject').onclick=exportData;$('importProject').onclick=()=>$('fileInput').click();$('fileInput').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let d=JSON.parse(await f.text());validateData(d);if(confirm('Mevcut devre ve kod dosyadaki proje ile değiştirilsin mi?')){applyData(d);history=[];future=[];toast('Proje yüklendi.')}}catch(err){toast('Dosya açılamadı: '+err.message)}e.target.value=''};
function newBoardProject(t){remember();stop(false);preferredBoard=t;serialSamples=[];logicSamples=[];networkEvents=[];$('elapsed').textContent='00:00.0';$('console').innerHTML='<div class="console-muted">Simülasyon çıktıları burada görünecek.</div>';serialLine=null;parts=[make(t,t==='uno'?230:270,105)];wires=[];selected=selectedWire=wireStart=null;resetBoardBuses();$('projectName').value='Yeni '+boardProfiles[t].short+' Projesi';$('code').value='void setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  // Kodunu buraya yaz\n  delay(100);\n}';editorUpdate();changed();fit()}
function switchBoard(t){if(!boardProfiles[t])return;if(t===boardType()&&board()){syncBoardUI();return}let proceed=()=>{closeModal();newBoardProject(t);toast(boardProfiles[t].name+' seçildi.')};if(parts.length){syncBoardUI();openModal('Kontrol kartını değiştir','<p><strong>'+esc(boardProfiles[t].name)+'</strong> kartına geçilsin mi?</p><p>Yeni bir boş devre açılır. Geri al ile önceki projeye dönebilirsiniz.</p><div class="lesson-actions"><button class="btn primary" id="boardSwitchConfirm">Kartı değiştir</button><button class="btn" id="boardSwitchCancel">Vazgeç</button></div>');$('boardSwitchConfirm').onclick=proceed;$('boardSwitchCancel').onclick=closeModal;}else proceed()}
$('boardSelect').onchange=e=>switchBoard(e.target.value);
$('newProject').onclick=()=>{if(confirm('Yeni proje başlatılsın mı? Mevcut proje değişecek.'))newBoardProject(boardType())};
$('theme').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('circuitlab_theme',document.body.classList.contains('light')?'light':'dark');draw()};
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select')||$('modal').open)return;if(e.key==='Escape'){wireStart=null;setTool('select')}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove()}else if(e.ctrlKey&&e.key==='z'){e.preventDefault();$('undo').click()}else if(e.ctrlKey&&e.key==='y'){e.preventDefault();$('redo').click()}else if(e.key.toLowerCase()==='w')setTool('wire');else if(e.key.toLowerCase()==='r')rotateSelected()});
new ResizeObserver(resize).observe($('canvasWrap'));renderLibrary();try{if(localStorage.getItem('circuitlab_theme')==='light')document.body.classList.add('light');const expParam=new URLSearchParams(location.search).get('exp');let loadedFromParam=false;if(expParam){const q=expParam.trim().toLocaleLowerCase('tr');let idx=/^\d+$/.test(q)?Number(q):examples.findIndex(e=>e.name.toLocaleLowerCase('tr')===q);if(idx<0)idx=examples.findIndex(e=>e.name.toLocaleLowerCase('tr').includes(q));if(idx>=0&&idx<examples.length){loadExample(idx,false);toast('Deney yüklendi: '+examples[idx].name);loadedFromParam=true}}if(!loadedFromParam){let stored=localStorage.getItem('littlecode_circuitlab_v1');if(stored)applyData(JSON.parse(stored));else loadExample(0,false)}}catch{loadExample(0,false)}history=[];future=[];requestAnimationFrame(tick);
