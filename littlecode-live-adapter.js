/* Optional adapter for the separate littlecode.com.tr static build. Explicit
   data-lc-language attributes take priority over visible filenames. */
(function(){
'use strict';
if(!window.LCCodeAssist)return;
let pending=false;
function editorMode(el){
 const explicit=el.dataset.lcLanguage||el.dataset.language||el.dataset.mode;if(explicit)return explicit;
 const label=el.getAttribute('aria-label')||'';
 if(/Arduino kod editörü/i.test(label))return 'board';
 let box=el.closest('.editor,.editor-wrap,.code-editor,.code-panel,.lab,.lc-code-layout')||el.parentElement;
 let header=box?.textContent||'';
 if(/\.ino\b|Arduino C\+\+/i.test(header))return 'board';
 if(/\.py\b|Python/i.test(header))return 'python';
 if(/\.kts\b|\.kt\b/i.test(header))return 'kotlin';
 if(/\.java\b/i.test(header))return 'java';
 if(/\.cs\b/i.test(header))return 'forms';
 if(/\.php\b/i.test(header))return 'php';
 if(/\.sql\b/i.test(header))return 'sql';
 if(/\.css\b/i.test(header))return 'css';
 if(/\.js\b/i.test(header))return 'js';
 if(/\.html\b|\.xml\b/i.test(header))return 'html';
 return '';
}
function scan(){for(let el of document.querySelectorAll('textarea[data-lc-language],textarea[aria-label*="kod editörü"],.editor textarea,.editor-wrap textarea,#vocCode,#lc-code')){if(!el.readOnly){let m=editorMode(el);if(m)LCCodeAssist.attach(el,m,()=>document.getElementById('boardSelect')?.value==='esp'||document.getElementById('editorBoard')?.textContent.includes('ESP32')?'esp':'uno')}}}
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()})}
function initialize(){scan();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});else initialize();
})();
