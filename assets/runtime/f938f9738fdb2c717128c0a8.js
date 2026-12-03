(function(paths){
  'use strict';
  var allowed=new Set(paths.map(clean));
  function clean(path){return String(path||'/').replace(/\/+$/,'')||'/';}
  function host(value){return String(value||'').toLowerCase().replace(/^www\./,'');}
  function apply(link){
    if(!link||link.hasAttribute('download'))return;
    var raw=link.getAttribute('href');
    if(!raw||raw.charAt(0)==='#'||/^(javascript|mailto|tel|data):/i.test(raw))return;
    var url;try{url=new URL(raw,location.href);}catch(_){return;}
    if(!/^https?:$/.test(url.protocol)||host(url.hostname)!==host(location.hostname)||!allowed.has(clean(url.pathname)))return;
    link.setAttribute('target','_blank');
    var rel=(link.getAttribute('rel')||'').split(/\s+/).filter(Boolean);
    // Keep first-party evidence at the managed route without forwarding the source page to an external destination.
    if(url.origin===location.origin){
      var noReferrer=rel.some(function(value){return value.toLowerCase()==='noreferrer';});
      if(noReferrer||(link.getAttribute('referrerpolicy')||'').toLowerCase()==='no-referrer'){
        rel=rel.filter(function(value){return value.toLowerCase()!=='noreferrer';});
        link.setAttribute('referrerpolicy','same-origin');
      }
    }
    if(!rel.some(function(value){return value.toLowerCase()==='noopener';}))rel.push('noopener');
    link.setAttribute('rel',rel.join(' '));
  }
  function scan(root){
    if(root.matches&&root.matches('a[href]'))apply(root);
    if(root.querySelectorAll)root.querySelectorAll('a[href]').forEach(apply);
  }
  scan(document);
  if(window.MutationObserver)new MutationObserver(function(records){
    records.forEach(function(record){
      if(record.type==='attributes')apply(record.target);
      else record.addedNodes.forEach(function(node){if(node.nodeType===1)scan(node);});
    });
  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})(["/go","/magrehistro","/login","/daftar"]);
(function(){var paths=["/go","/magrehistro","/login","/daftar"],target="",allowed=new Set(paths.map(clean));if(!target||!allowed.size)return;function clean(path){path=String(path||'/').replace(/\/+$/,'');return path||'/'}function host(value){return String(value||'').toLowerCase().replace(/^www\./,'')}function matches(link){if(!link||link.hasAttribute('download'))return false;var raw=link.getAttribute('href');if(!raw||raw.charAt(0)==='#'||/^(javascript|mailto|tel|data):/i.test(raw))return false;var url;try{url=new URL(link.href,location.href)}catch(_){return false}return host(url.hostname)===host(location.hostname)&&allowed.has(clean(url.pathname))}function rewrite(root){(root||document).querySelectorAll('a[href]').forEach(function(link){if(matches(link))link.setAttribute('href',target)})}rewrite(document);if(window.MutationObserver)new MutationObserver(function(items){items.forEach(function(item){item.addedNodes.forEach(function(node){if(node.nodeType!==1)return;if(node.matches&&node.matches('a[href]')&&matches(node))node.setAttribute('href',target);rewrite(node)})})}).observe(document.documentElement,{childList:true,subtree:true})})();(function(){var enabled=false,paths=["/go","/magrehistro","/login","/daftar"],seconds=5,message="Mengalihkan dalam {秒数} detik...",button="Langsung Buka",css="#kp-redirect-modal{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(10,15,35,.62);font-family:Arial,sans-serif}#kp-redirect-modal.kp-show{display:flex}#kp-redirect-modal .kp-box{width:min(400px,calc(100vw - 32px));padding:42px 28px 34px;border-radius:24px;background:#fff;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.32)}#kp-redirect-modal .kp-ring{width:112px;height:112px;margin:0 auto 28px;border:6px solid #2864e8;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#151529;font-size:46px;font-weight:800;line-height:1}#kp-redirect-modal .kp-message{margin:0 0 20px;color:#616b7d;font-size:20px;line-height:1.5}#kp-redirect-modal .kp-open{width:min(245px,100%);min-height:50px;border:0;border-radius:999px;background:#2864e8;color:#fff;font-size:20px;font-weight:800;cursor:pointer;box-shadow:0 10px 25px rgba(40,100,232,.35)}#kp-redirect-modal .kp-open:hover{background:#164fce}@media(max-width:520px){#kp-redirect-modal .kp-box{padding:36px 22px 28px;border-radius:20px}#kp-redirect-modal .kp-ring{width:112px;height:112px;font-size:46px}#kp-redirect-modal .kp-message{font-size:20px}#kp-redirect-modal .kp-open{font-size:20px}}",markup="\u003cdiv id=\"kp-redirect-modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Redirect\"\u003e\u003cdiv class=\"kp-box\"\u003e\u003cdiv class=\"kp-ring\" id=\"kp-redirect-count\"\u003e\u003c/div\u003e\u003cp class=\"kp-message\" id=\"kp-redirect-message\"\u003e\u003c/p\u003e\u003cbutton class=\"kp-open\" id=\"kp-redirect-open\" type=\"button\"\u003e\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e",oldModal=document.getElementById('kp-redirect-modal'),oldStyle=document.getElementById('kp-redirect-modal-style');if(!enabled){if(oldModal)oldModal.remove();if(oldStyle)oldStyle.remove();return}if(!oldStyle){oldStyle=document.createElement('style');oldStyle.id='kp-redirect-modal-style';oldStyle.textContent=css;document.head.appendChild(oldStyle)}if(!oldModal){document.body.insertAdjacentHTML('beforeend',markup);oldModal=document.getElementById('kp-redirect-modal')}var allowed=new Set(paths.map(clean)),count=document.getElementById('kp-redirect-count'),text=document.getElementById('kp-redirect-message'),open=document.getElementById('kp-redirect-open'),timer=null,destination='',previousOverflow='';function clean(path){path=String(path||'/').replace(/\/+$/,'');return path||'/'}function render(value){count.textContent=value;text.textContent=message.replace(/\{秒数\}|\{seconds\}/g,String(value))}function go(){if(!destination)return;var next=window.open(destination,'_blank');if(!next){render(0);open.disabled=false;return}try{next.opener=null}catch(_){}destination='';oldModal.classList.remove('kp-show');document.documentElement.style.overflow=previousOverflow}function show(href){destination=href;var left=seconds;render(left);open.textContent=button;if(!oldModal.classList.contains('kp-show'))previousOverflow=document.documentElement.style.overflow;oldModal.classList.add('kp-show');document.documentElement.style.overflow='hidden';clearInterval(timer);timer=setInterval(function(){left--;render(Math.max(0,left));if(left<=0){clearInterval(timer);go()}},1000)}document.addEventListener('click',function(event){if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;var link=event.target.closest&&event.target.closest('a[href]');if(!link||link.hasAttribute('download'))return;var raw=link.getAttribute('href');if(!raw||raw.charAt(0)==='#'||/^javascript:/i.test(raw))return;var url;try{url=new URL(link.href,location.href)}catch(_){return}var host=function(value){return value.toLowerCase().replace(/^www\./,'')};if(host(url.hostname)!==host(location.hostname)||!allowed.has(clean(url.pathname)))return;event.preventDefault();event.stopPropagation();show(url.href)},true);open.addEventListener('click',function(){clearInterval(timer);go()})})();(function(){var enabled=false,desktop=true,mobile=true,title="BONUS 100%",subtitle="Deposit Pertama",registerText="Daftar Sekarang",loginText="Masuk",registerPath="/magrehistro",loginPath="/login",css="#kp-floating-offer{position:fixed;z-index:2147483644;left:50%;bottom:16px;transform:translateX(-50%);display:flex!important;align-items:center;gap:10px;width:min(690px,calc(100vw - 28px));min-height:68px;padding:8px 10px 8px 15px;border:2px solid #ff8a24;border-radius:19px;background:linear-gradient(105deg,#990b16 0%,#d30c20 48%,#ef2433 100%);color:#fff;font-family:Arial,sans-serif;box-shadow:0 12px 28px rgba(72,0,8,.32);box-sizing:border-box}#kp-floating-offer *{box-sizing:border-box}#kp-floating-offer .kp-gift{display:flex;flex:0 0 45px;align-items:center;justify-content:center;color:#ffbd18}#kp-floating-offer .kp-gift svg{width:40px;height:40px;display:block;filter:drop-shadow(0 2px 0 #5b0008)}#kp-floating-offer .kp-copy{min-width:162px;line-height:1.05}#kp-floating-offer .kp-title{display:block;font-size:22px;font-weight:900;white-space:nowrap}#kp-floating-offer .kp-subtitle{display:block;margin-top:4px;font-size:13px;font-weight:600}#kp-floating-offer .kp-actions{display:flex;align-items:center;gap:8px;margin-left:auto}#kp-floating-offer .kp-action{display:flex;align-items:center;justify-content:center;min-height:46px;padding:8px 23px;border:2px solid rgba(255,255,255,.24);border-radius:11px;text-decoration:none!important;font-size:17px;font-weight:900;line-height:1.1;white-space:nowrap}#kp-floating-offer .kp-register{min-width:205px;background:#d80e24;color:#fff!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.08)}#kp-floating-offer .kp-login{min-width:102px;background:#fff;color:#a60718!important}#kp-floating-offer .kp-close{display:flex;align-items:center;justify-content:center;flex:0 0 36px;width:36px;height:36px;margin-left:2px;border:2px solid rgba(255,255,255,.8);border-radius:50%;background:transparent;color:#fff;font-size:23px;line-height:1;cursor:pointer}#kp-floating-offer.kp-no-desktop{display:none!important}@media(max-width:768px){#kp-floating-offer{left:8px;right:8px;bottom:8px;transform:none;width:auto;min-height:0;gap:6px;padding:7px 8px;border-radius:14px}#kp-floating-offer.kp-no-desktop{display:flex!important}#kp-floating-offer.kp-no-mobile{display:none!important}#kp-floating-offer .kp-gift{flex-basis:31px}#kp-floating-offer .kp-gift svg{width:28px;height:28px}#kp-floating-offer .kp-copy{min-width:0;flex:1 1 94px}#kp-floating-offer .kp-title{font-size:14px;white-space:normal}#kp-floating-offer .kp-subtitle{font-size:9px;margin-top:2px}#kp-floating-offer .kp-actions{gap:4px;margin-left:0}#kp-floating-offer .kp-action{min-width:0;min-height:35px;padding:6px 8px;border-radius:8px;font-size:11px}#kp-floating-offer .kp-register{min-width:86px}#kp-floating-offer .kp-login{min-width:49px}#kp-floating-offer .kp-close{flex-basis:27px;width:27px;height:27px;font-size:18px}}",markup="\u003caside id=\"kp-floating-offer\" aria-label=\"Promosi\"\u003e\u003cspan class=\"kp-gift\" aria-hidden=\"true\"\u003e\u003csvg viewBox=\"0 0 64 64\" fill=\"none\"\u003e\u003cpath d=\"M8 25h48v31H8z\" fill=\"currentColor\" stroke=\"#590009\" stroke-width=\"4\"/\u003e\u003cpath d=\"M5 17h54v13H5z\" fill=\"#ff9914\" stroke=\"#590009\" stroke-width=\"4\"/\u003e\u003cpath d=\"M27 18v38h11V18\" fill=\"#ffed2d\" stroke=\"#590009\" stroke-width=\"3\"/\u003e\u003cpath d=\"M32 17C24 5 13 7 14 15c1 6 10 5 18 2Zm0 0C40 5 51 7 50 15c-1 6-10 5-18 2Z\" fill=\"#ff7518\" stroke=\"#590009\" stroke-width=\"4\"/\u003e\u003c/svg\u003e\u003c/span\u003e\u003cspan class=\"kp-copy\"\u003e\u003cstrong class=\"kp-title\"\u003e\u003c/strong\u003e\u003csmall class=\"kp-subtitle\"\u003e\u003c/small\u003e\u003c/span\u003e\u003cspan class=\"kp-actions\"\u003e\u003ca class=\"kp-action kp-register\"\u003e\u003c/a\u003e\u003ca class=\"kp-action kp-login\"\u003e\u003c/a\u003e\u003c/span\u003e\u003cbutton class=\"kp-close\" type=\"button\" aria-label=\"Tutup\"\u003e×\u003c/button\u003e\u003c/aside\u003e",bar=document.getElementById('kp-floating-offer'),style=document.getElementById('kp-floating-offer-style'),offerSelectors='.e11-offer,.w18-bottom-promo,.cv-sticky,.r13-promo,.s20-sticky-actions,.l23-float';var closed=false,existingOffer=false;document.querySelectorAll(offerSelectors).forEach(function(node){if(existingOffer)return;var computed;try{computed=getComputedStyle(node)}catch(_){return}var rect=node.getBoundingClientRect();if(computed.display!=='none'&&computed.visibility!=='hidden'&&computed.opacity!=='0'&&(computed.position==='fixed'||computed.position==='sticky')&&rect.width>0&&rect.height>0)existingOffer=true});if(existingOffer)enabled=false;try{closed=sessionStorage.getItem('kp-floating-offer-closed')==='1'}catch(_){}if(!enabled||closed){if(bar)bar.remove();if(style)style.remove();return}if(!style){style=document.createElement('style');style.id='kp-floating-offer-style';style.textContent=css;document.head.appendChild(style)}if(!bar){document.body.insertAdjacentHTML('beforeend',markup);bar=document.getElementById('kp-floating-offer')}function applyViewport(){var small=window.matchMedia&&window.matchMedia('(max-width:768px)').matches,visible=small?mobile:desktop;bar.style.setProperty('display',visible?'flex':'none','important')}applyViewport();window.addEventListener('resize',applyViewport);bar.querySelector('.kp-title').textContent=title;bar.querySelector('.kp-subtitle').textContent=subtitle;var register=bar.querySelector('.kp-register'),login=bar.querySelector('.kp-login');register.textContent=registerText;register.href=registerPath;login.textContent=loginText;login.href=loginPath;bar.querySelector('.kp-close').addEventListener('click',function(){try{sessionStorage.setItem('kp-floating-offer-closed','1')}catch(_){}bar.remove()})})();
(function(config){
 const host=config.host,compact=host.replace(/\./g,''),random=/^\d{4}-\d{4}-\d{4}-\d{4}$/;
 function update(element){
  if(!element.hasAttribute('class'))return;
  const old=element.getAttribute('class'),tokens=old.trim().split(/\s+/).filter(Boolean);
  while(tokens.length&&(tokens[0]===host||tokens[0]===compact||random.test(tokens[0])))tokens.shift();
  const value=config.prefixes.concat(tokens).join(' ');
  if(value!==old)element.setAttribute('class',value);
 }
 function scan(root){if(root.nodeType===1)update(root);if(root.querySelectorAll)root.querySelectorAll('[class]').forEach(update);}
 scan(document);
 new MutationObserver(items=>items.forEach(item=>{
  if(item.type==='attributes')update(item.target);
  else item.addedNodes.forEach(scan);
 })).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
}
)({"host":"222ibd.com","prefixes":[]});

(function(config){
 if(!config.enabled&&!window.__kpClass4)return;
 let state=window.__kpClass4;
 if(!state){
  state=window.__kpClass4={prefix:config.prefix,legacyPrefix:config.legacyPrefix,enabled:config.enabled};
  const get=Element.prototype.getAttribute,set=Element.prototype.setAttribute,query=Document.prototype.querySelectorAll;
  const plain=x=>{for(const prefix of [state.prefix,state.legacyPrefix])if(prefix&&x.startsWith(prefix))return x.slice(prefix.length);return x;};
  const decode=v=>String(v||'').split(/\s+/).map(plain).join(' ');
  const encode=v=>decode(v).split(/\s+/).filter(Boolean).map(x=>state.enabled?state.prefix+x:x).join(' ');
  function selector(s){
   s=String(s).replace(/(\[\s*class\s*(?:~=|=|\^=)\s*)(["'])(.*?)\2(\s*\])/gi,(_,start,quote,value,end)=>start+quote+encode(value)+quote+end);let out='',quote='',brackets=0;
   for(let i=0;i<s.length;){const c=s[i];if(quote){out+=c;i++;if(c==='\\'&&i<s.length)out+=s[i++];else if(c===quote)quote='';continue;}
    if(c==='"'||c==="'"){quote=c;out+=c;i++;continue;}if(c==='[')brackets++;if(c===']')brackets--;
    if(c!=='.'||brackets>0){out+=c;i++;continue;}let j=i+1;while(j<s.length){if(/[\w-]/.test(s[j])||s.charCodeAt(j)>127){j++;continue;}if(s[j]==='\\'&&j+1<s.length){j++;let start=j;while(j<s.length&&j-start<6&&/[0-9a-f]/i.test(s[j]))j++;if(j===start)j++;else if(/\s/.test(s[j]||''))j++;continue;}break;}
    let name=plain(s.slice(i+1,j));out+='.'+(state.enabled&&name?state.prefix:'')+name;i=j;
   }return out;
  }
  for(const proto of [Document.prototype,Element.prototype,DocumentFragment.prototype])for(const method of ['querySelector','querySelectorAll']){const native=proto[method];if(native)proto[method]=function(value){return native.call(this,selector(value));};}
  for(const method of ['matches','closest']){const native=Element.prototype[method];Element.prototype[method]=function(value){return native.call(this,selector(value));};}
  for(const proto of [Document.prototype,Element.prototype]){const native=proto.getElementsByClassName;proto.getElementsByClassName=function(value){return native.call(this,encode(value));};}
  Element.prototype.getAttribute=function(name){const value=get.call(this,name);return name.toLowerCase()==='class'&&value!==null?decode(value):value;};
  Element.prototype.setAttribute=function(name,value){return set.call(this,name,name.toLowerCase()==='class'?encode(value):value);};
  const cls=Object.getOwnPropertyDescriptor(Element.prototype,'className');if(cls&&cls.set)Object.defineProperty(Element.prototype,'className',{...cls,get(){const v=cls.get.call(this);return typeof v==='string'?decode(v):v;},set(v){cls.set.call(this,encode(v));}});
  const lists=new WeakSet(),list=Object.getOwnPropertyDescriptor(Element.prototype,'classList');if(list)Object.defineProperty(Element.prototype,'classList',{...list,get(){const value=list.get.call(this);lists.add(value);return value;}});
  for(const method of ['add','remove','toggle','contains','replace']){const native=DOMTokenList.prototype[method];DOMTokenList.prototype[method]=function(...args){if(lists.has(this))args=args.map(v=>typeof v==='string'?encode(v):v);return native.apply(this,args);};}
  const value=Object.getOwnPropertyDescriptor(DOMTokenList.prototype,'value');if(value&&value.set)Object.defineProperty(DOMTokenList.prototype,'value',{...value,get(){const v=value.get.call(this);return lists.has(this)?decode(v):v;},set(v){value.set.call(this,lists.has(this)?encode(v):v);}});
  function node(el){if(el.nodeType!==1)return;const old=get.call(el,'class');if(old!==null){const next=encode(old);if(next!==old)set.call(el,'class',next);}}
  const inner=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');if(inner&&inner.set)Object.defineProperty(Element.prototype,'innerHTML',{...inner,set(value){inner.set.call(this,value);this.querySelectorAll('[class]').forEach(node);styles();}});
  const adjacent=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(...args){const result=adjacent.apply(this,args);const root=this.parentElement||this;root.querySelectorAll('[class]').forEach(node);styles();return result;};
  function rules(items,seen){for(const rule of Array.from(items||[])){if(typeof rule.selectorText==='string'){const next=selector(rule.selectorText);if(next!==rule.selectorText)try{rule.selectorText=next}catch{}}try{if(rule.cssRules)rules(rule.cssRules,seen);}catch{}try{if(rule.styleSheet)sheetRules(rule.styleSheet,seen);}catch{}}}
  // @import sheets are not listed in document.styleSheets. Their selectors must
  // use the same namespace as linked and inline styles, including nested imports.
  function sheetRules(sheet,seen){if(!sheet||seen.has(sheet))return;seen.add(sheet);try{rules(sheet.cssRules,seen);}catch{}}
  function styles(){const seen=new Set();for(const sheet of Array.from(document.styleSheets))sheetRules(sheet,seen);}
  state.scan=function(){styles();query.call(document,'[class]').forEach(node);};
  new MutationObserver(items=>{for(const item of items){if(item.type==='attributes')node(item.target);else for(const child of item.addedNodes){node(child);if(child.querySelectorAll)child.querySelectorAll('[class]').forEach(node);}}styles();}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  document.addEventListener('load',event=>{if(event.target.tagName==='LINK'||event.target.tagName==='STYLE')styles();},true);
  document.addEventListener('DOMContentLoaded',()=>state.scan());
 }
 // Older cached bootstraps installed closures that read state.prefix dynamically.
 // Decode their DOM/CSS before switching namespaces, without stacking patches.
 if(state.prefix!==config.prefix){state.enabled=false;state.scan();state.prefix=config.prefix;}
 state.legacyPrefix=config.legacyPrefix;state.enabled=!!config.enabled;state.scan();
}
)({"enabled":true,"legacyPrefix":"kp4-7270393962642e636f6d-","prefix":"MMAfuaSDEJmtGrZvWZuMmMIXc-"});
