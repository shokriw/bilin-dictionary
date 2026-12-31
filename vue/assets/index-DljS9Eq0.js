(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(t){if(t.ep)return;t.ep=!0;const s=n(t);fetch(t.href,s)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Xn(e){const r=Object.create(null);for(const n of e.split(","))r[n]=1;return n=>n in r}const U={},mr=[],Re=()=>{},at=()=>!1,pn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),gn=e=>e.startsWith("onUpdate:"),te=Object.assign,ea=(e,r)=>{const n=e.indexOf(r);n>-1&&e.splice(n,1)},ks=Object.prototype.hasOwnProperty,O=(e,r)=>ks.call(e,r),S=Array.isArray,sr=e=>xr(e)==="[object Map]",Xe=e=>xr(e)==="[object Set]",Aa=e=>xr(e)==="[object Date]",H=e=>typeof e=="function",ee=e=>typeof e=="string",Pe=e=>typeof e=="symbol",G=e=>e!==null&&typeof e=="object",tt=e=>(G(e)||H(e))&&H(e.then)&&H(e.catch),st=Object.prototype.toString,xr=e=>st.call(e),ws=e=>xr(e).slice(8,-1),it=e=>xr(e)==="[object Object]",ra=e=>ee(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Tr=Xn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ys=1e4,vn=e=>{let r=Object.create(null),n=0;return(a=>{const t=r[a];return t!==void 0?t:(++n>ys&&(r=Object.create(null),n=1),r[a]=e(a))})},Is=/-\w/g,Ve=vn(e=>e.replace(Is,r=>r.slice(1).toUpperCase())),As=/\B([A-Z])/g,pr=vn(e=>e.replace(As,"-$1").toLowerCase()),ot=vn(e=>e.charAt(0).toUpperCase()+e.slice(1)),Vn=vn(e=>e?`on${ot(e)}`:""),Oe=(e,r)=>!Object.is(e,r),tn=(e,...r)=>{for(let n=0;n<e.length;n++)e[n](...r)},lt=(e,r,n,a=!1)=>{Object.defineProperty(e,r,{configurable:!0,enumerable:!1,writable:a,value:n})},Ur=e=>{const r=parseFloat(e);return isNaN(r)?e:r};let qa;const kn=()=>qa||(qa=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Or(e){if(S(e)){const r={};for(let n=0;n<e.length;n++){const a=e[n],t=ee(a)?Vs(a):Or(a);if(t)for(const s in t)r[s]=t[s]}return r}else if(ee(e)||G(e))return e}const qs=/;(?![^(]*\))/g,xs=/:([^]+)/,js=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Vs(e){const r={};return e.replace(js,n=>n.startsWith("/*")?"":n).split(qs).forEach(n=>{if(n){const a=n.split(xs);a.length>1&&(r[a[0].trim()]=a[1].trim())}}),r}function yr(e){let r="";if(ee(e))r=e;else if(S(e))for(let n=0;n<e.length;n++){const a=yr(e[n]);a&&(r+=a+" ")}else if(G(e))for(const n in e)e[n]&&(r+=n+" ");return r.trim()}const Ms="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",_s=Xn(Ms);function dt(e){return!!e||e===""}function Bs(e,r,n){if(e.length!==r.length)return!1;let a=!0;for(let t=0;a&&t<e.length;t++)a=er(e[t],r[t],n);return a}function xa(e,r,n){if(e.size!==r.size)return!1;const a=Array.from(r),t=new Uint8Array(a.length);for(const s of e){let i=-1;for(let o=0;o<a.length;o++)if(!t[o]&&er(s,a[o],n)){i=o;break}if(i<0)return!1;t[i]=1}return!0}function Ss(e,r,n){let a=sr(e),t=sr(r);if(a||t||(a=Xe(e),t=Xe(r),a||t))return a&&t?xa(e,r,n):!1;const s=Object.keys(e).length,i=Object.keys(r).length;if(s!==i)return!1;for(const o in e){const l=O(e,o),h=O(r,o);if(l&&!h||!l&&h||!er(e[o],r[o],n))return!1}return Va(e)===Va(r)}function ja(e,r,n,a){n||(n=[new Map,new Map]);const[t,s]=n;if(t.has(e)||s.has(r))return t.get(e)===r&&s.get(r)===e;t.set(e,r),s.set(r,e);const i=a(e,r,n);return t.delete(e),s.delete(r),i}function er(e,r,n){if(e===r)return!0;let a=Aa(e),t=Aa(r);return a||t?a&&t?e.getTime()===r.getTime():!1:(a=Pe(e),t=Pe(r),a||t?e===r:(a=S(e),t=S(r),a||t?a&&t?ja(e,r,n,Bs):!1:(a=G(e),t=G(r),a||t?!a||!t?!1:ja(e,r,n,Ss):String(e)===String(r))))}function na(e,r){return e.findIndex(n=>er(n,r))}function Va(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?xr(e):String(e)}const ut=e=>!!(e&&e.__v_isRef===!0),P=e=>ee(e)?e:e==null?"":S(e)||G(e)&&(e.toString===st||!H(e.toString))?ut(e)?P(e.value):JSON.stringify(e,ct,2):String(e),ct=(e,r)=>ut(r)?ct(e,r.value):sr(r)?{[`Map(${r.size})`]:[...r.entries()].reduce((n,[a,t],s)=>(n[Mn(a,s)+" =>"]=t,n),{})}:Xe(r)?{[`Set(${r.size})`]:[...r.values()].map(n=>Mn(n))}:Pe(r)?Mn(r):G(r)&&!S(r)&&!it(r)?String(r):r,Mn=(e,r="")=>{var n;return Pe(e)?`Symbol(${(n=e.description)!=null?n:r})`:e};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ne;class ht{constructor(r=!1){this.detached=r,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!r&&ne&&(ne.active?(this.parent=ne,this.index=(ne.scopes||(ne.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let r,n;if(this.scopes){const a=this.scopes.slice();for(r=0,n=a.length;r<n;r++)a[r].pause()}for(r=0,n=this.effects.length;r<n;r++)this.effects[r].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let r,n;if(this.scopes){const t=this.scopes.slice();for(r=0,n=t.length;r<n;r++)t[r].resume()}const a=this.effects.slice();for(r=0,n=a.length;r<n;r++)a[r].resume()}}run(r){if(this._active){const n=ne;try{return ne=this,r()}finally{ne=n}}}on(){++this._on===1&&(this.prevScope=ne,ne=this)}off(){if(this._on>0&&--this._on===0){if(ne===this)ne=this.prevScope;else{let r=ne;for(;r;){if(r.prevScope===this){r.prevScope=this.prevScope;break}r=r.prevScope}}this.prevScope=void 0}}stop(r){if(this._active){this._active=!1;let n,a;for(n=0,a=this.effects.length;n<a;n++)this.effects[n].stop();for(this.effects.length=0,n=0,a=this.cleanups.length;n<a;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const t=this.scopes.slice();for(n=0,a=t.length;n<a;n++)t[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!r){const t=this.parent.scopes.pop();t&&t!==this&&(this.parent.scopes[this.index]=t,t.index=this.index)}this.parent=void 0}}}function mt(){return ne}function Ts(e,r=!1){ne&&(ne.active?ne.cleanups.push(e):e())}let J;const _n=new WeakSet;class ft{constructor(r){this.fn=r,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ne&&(ne.active?ne.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,_n.has(this)&&(_n.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||pt(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ma(this),gt(this);const r=J,n=Me;J=this,Me=!0;try{return this.fn()}finally{vt(this),J=r,Me=n,this.flags&=-3}}stop(){if(this.flags&1){for(let r=this.deps;r;r=r.nextDep)sa(r);this.deps=this.depsTail=void 0,Ma(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?_n.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){On(this)&&this.run()}get dirty(){return On(this)}}let bt=0,Hr,Kr;function pt(e,r=!1){if(e.flags|=8,r){e.next=Kr,Kr=e;return}e.next=Hr,Hr=e}function aa(){bt++}function ta(){if(--bt>0)return;if(Kr){let r=Kr;for(Kr=void 0;r;){const n=r.next;r.next=void 0,r.flags&=-9,r=n}}let e;for(;Hr;){let r=Hr;for(Hr=void 0;r;){const n=r.next;if(r.next=void 0,r.flags&=-9,r.flags&1)try{r.trigger()}catch(a){e||(e=a)}r=n}}if(e)throw e}function gt(e){for(let r=e.deps;r;r=r.nextDep)r.version=-1,r.prevActiveLink=r.dep.activeLink,r.dep.activeLink=r}function vt(e){let r,n=e.depsTail,a=n;for(;a;){const t=a.prevDep;a.version===-1?(a===n&&(n=t),sa(a),Hs(a)):r=a,a.dep.activeLink=a.prevActiveLink,a.prevActiveLink=void 0,a=t}e.deps=r,e.depsTail=n}function On(e){for(let r=e.deps;r;r=r.nextDep)if(r.dep.version!==r.version||r.dep.computed&&(kt(r.dep.computed)||r.dep.version!==r.version))return!0;return!!e._dirty}function kt(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Nr)||(e.globalVersion=Nr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!On(e))))return;e.flags|=2;const r=e.dep,n=J,a=Me;J=e,Me=!0;try{gt(e);const t=e.fn(e._value);(r.version===0||Oe(t,e._value))&&(e.flags|=128,e._value=t,r.version++)}catch(t){throw r.version++,t}finally{J=n,Me=a,vt(e),e.flags&=-3}}function sa(e,r=!1){const{dep:n,prevSub:a,nextSub:t}=e;if(a&&(a.nextSub=t,e.prevSub=void 0),t&&(t.prevSub=a,e.nextSub=void 0),n.subs===e&&(n.subs=a,!a&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)sa(s,!0)}!r&&!--n.sc&&n.map&&n.map.delete(n.key)}function Hs(e){const{prevDep:r,nextDep:n}=e;r&&(r.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=r,e.nextDep=void 0)}let Me=!0;const wt=[];function Fe(){wt.push(Me),Me=!1}function Qe(){const e=wt.pop();Me=e===void 0?!0:e}function Ma(e){const{cleanup:r}=e;if(e.cleanup=void 0,r){const n=J;J=void 0;try{r()}finally{J=n}}}let Nr=0;class Ks{constructor(r,n){this.sub=r,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ia{constructor(r){this.computed=r,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(r){if(!J||!Me||J===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==J)n=this.activeLink=new Ks(J,this),J.deps?(n.prevDep=J.depsTail,J.depsTail.nextDep=n,J.depsTail=n):J.deps=J.depsTail=n,yt(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const a=n.nextDep;a.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=a),n.prevDep=J.depsTail,n.nextDep=void 0,J.depsTail.nextDep=n,J.depsTail=n,J.deps===n&&(J.deps=a)}return n}trigger(r){this.version++,Nr++,this.notify(r)}notify(r){aa();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ta()}}}function yt(e){if(e.dep.sc++,e.sub.flags&4){const r=e.dep.computed;if(r&&!e.dep.subs){r.flags|=20;for(let a=r.deps;a;a=a.nextDep)yt(a)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Nn=new WeakMap,fr=Symbol(""),Rn=Symbol(""),Ir=Symbol("");function ie(e,r,n){if(Me&&J){let a=Nn.get(e);a||Nn.set(e,a=new Map);let t=a.get(n);t||(a.set(n,t=new ia),t.map=a,t.key=n),t.track()}}function Je(e,r,n,a,t,s){const i=Nn.get(e);if(!i){Nr++;return}const o=l=>{l&&l.trigger()};if(aa(),r==="clear")i.forEach(o);else{const l=S(e),h=l&&ra(n);if(l&&n==="length"){const c=Number(a);i.forEach((m,k)=>{(k==="length"||k===Ir||!Pe(k)&&k>=c)&&o(m)})}else switch((n!==void 0||i.has(void 0))&&o(i.get(n)),h&&o(i.get(Ir)),r){case"add":l?h&&o(i.get("length")):(o(i.get(fr)),sr(e)&&o(i.get(Rn)));break;case"delete":l||(o(i.get(fr)),sr(e)&&o(i.get(Rn)));break;case"set":sr(e)&&o(i.get(fr));break}}ta()}function gr(e){const r=N(e);return r===e||(ie(r,"iterate",Ir),ke(e))?r:_e(e)?Ze(e)?r.map(n=>ir(we(n))):r.map(ir):r.map(we)}function wn(e){return ie(e=N(e),"iterate",Ir),e}const Cs=e=>ir(we(e));function We(e){return _e(e)?Ze(e)?Cs:ir:we}const zs={__proto__:null,[Symbol.iterator](){return Bn(this,Symbol.iterator,We(this))},concat(...e){return gr(this).concat(...e.map(r=>S(r)?gr(r):r))},entries(){const e=We(this);return Bn(this,"entries",r=>(r[1]=e(r[1]),r))},every(e,r){return $e(this,"every",e,r,void 0,arguments)},filter(e,r){return $e(this,"filter",e,r,n=>n.map(We(this)),arguments)},find(e,r){return $e(this,"find",e,r,n=>We(this)(n),arguments)},findIndex(e,r){return $e(this,"findIndex",e,r,void 0,arguments)},findLast(e,r){return $e(this,"findLast",e,r,n=>We(this)(n),arguments)},findLastIndex(e,r){return $e(this,"findLastIndex",e,r,void 0,arguments)},forEach(e,r){return $e(this,"forEach",e,r,void 0,arguments)},includes(...e){return Sn(this,"includes",e)},indexOf(...e){return Sn(this,"indexOf",e)},join(e){return gr(this).join(e)},lastIndexOf(...e){return Sn(this,"lastIndexOf",e)},map(e,r){return $e(this,"map",e,r,void 0,arguments)},pop(){return Mr(this,"pop")},push(...e){return Mr(this,"push",e)},reduce(e,...r){return Ba(this,"reduce",e,r)},reduceRight(e,...r){return Ba(this,"reduceRight",e,r)},shift(){return Mr(this,"shift")},some(e,r){return $e(this,"some",e,r,void 0,arguments)},splice(...e){return Mr(this,"splice",e)},toReversed(){return gr(this).toReversed()},toSorted(e){return gr(this).toSorted(e)},toSpliced(...e){return gr(this).toSpliced(...e)},unshift(...e){return Mr(this,"unshift",e)},values(){return Bn(this,"values",We(this))}};function Bn(e,r,n){const a=wn(e),t=a[r],s=t.call(a);if(a!==e&&!ke(e)){if(s[Symbol.toStringTag]==="Array Iterator"){const i=Object.create(Object.getPrototypeOf(s));return i.next=()=>_a(s.next(),n),t!==It[r]&&Object.defineProperties(i,{return:{get(){const o=s.return;return typeof o=="function"?o.bind(s):o}},throw:{get(){const o=s.throw;return typeof o=="function"?o.bind(s):o}}}),i}s._next=s.next,s.next=()=>_a(s._next(),n)}return s}function _a(e,r){return e.done||(e.value=r(e.value)),e}const It=Array.prototype;function $e(e,r,n,a,t,s){const i=wn(e),o=i!==e&&!ke(e),l=i[r];if(l!==It[r]){const m=l.apply(e,s);return o?we(m):m}let h=n;if(i!==e)if(o){const m=We(e);h=function(k,B){return n.call(this,m(k),B,e)}}else n.length>2&&(h=function(m,k){return n.call(this,m,k,e)});const c=l.call(i,h,a);return o&&t?t(c):c}function Ba(e,r,n,a){const t=wn(e),s=t!==e&&!ke(e);let i=n,o=!1;if(t!==e)if(s){const h=We(e);o=a.length===0,i=function(c,m,k){return o&&(o=!1,c=h(c)),n.call(this,c,h(m),k,e)}}else n.length>3&&(i=function(h,c,m){return n.call(this,h,c,m,e)});const l=t[r](i,...a);return o?We(e)(l):l}function Sn(e,r,n){const a=N(e);ie(a,"iterate",Ir);const t=a[r](...n);return(t===-1||t===!1)&&ua(n[0])?(n[0]=N(n[0]),a[r](...n)):t}function Mr(e,r,n=[]){Fe(),aa();const a=N(e)[r].apply(e,n);return ta(),Qe(),a}const Ds=Xn("__proto__,__v_isRef,__isVue"),At=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Pe));function Es(e){Pe(e)||(e=String(e));const r=N(this);return ie(r,"has",e),r.hasOwnProperty(e)}class qt{constructor(r=!1,n=!1){this._isReadonly=r,this._isShallow=n}get(r,n,a){if(n==="__v_skip")return r.__v_skip;const t=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!t;if(n==="__v_isReadonly")return t;if(n==="__v_isShallow")return s;if(n==="__v_raw")return a===(t?s?Us:Mt:s?Vt:jt).get(r)||Object.getPrototypeOf(r)===Object.getPrototypeOf(a)?r:void 0;const i=S(r);if(!t){let l;if(i&&(l=zs[n]))return l;if(n==="hasOwnProperty")return Es}const o=Reflect.get(r,n,oe(r)?r:a);if((Pe(n)?At.has(n):Ds(n))||(t||ie(r,"get",n),s))return o;if(oe(o)){const l=i&&ra(n)?o:o.value;return t&&G(l)?Fn(l):l}return G(o)?t?Fn(o):la(o):o}}class xt extends qt{constructor(r=!1){super(!1,r)}set(r,n,a,t){let s=r[n];const i=S(r)&&ra(n);if(!this._isShallow){const h=_e(s);if(!ke(a)&&!_e(a)&&(s=N(s),a=N(a)),!i&&oe(s)&&!oe(a))return h||(s.value=a),!0}const o=i?Number(n)<r.length:O(r,n),l=Reflect.set(r,n,a,oe(r)?r:t);return r===N(t)&&l&&(o?Oe(a,s)&&Je(r,"set",n,a):Je(r,"add",n,a)),l}deleteProperty(r,n){const a=O(r,n);r[n];const t=Reflect.deleteProperty(r,n);return t&&a&&Je(r,"delete",n,void 0),t}has(r,n){const a=Reflect.has(r,n);return(!Pe(n)||!At.has(n))&&ie(r,"has",n),a}ownKeys(r){return ie(r,"iterate",S(r)?"length":fr),Reflect.ownKeys(r)}}class Ls extends qt{constructor(r=!1){super(!0,r)}set(r,n){return!0}deleteProperty(r,n){return!0}}const Os=new xt,Ns=new Ls,Rs=new xt(!0);const Pn=e=>e,Xr=e=>Reflect.getPrototypeOf(e);function Ps(e,r,n){return function(...a){const t=this.__v_raw,s=N(t),i=sr(s),o=e==="entries"||e===Symbol.iterator&&i,l=e==="keys"&&i,h=t[e](...a),c=n?Pn:r?ir:we;return!r&&ie(s,"iterate",l?Rn:fr),te(Object.create(h),{next(){const{value:m,done:k}=h.next();return k?{value:m,done:k}:{value:o?[c(m[0]),c(m[1])]:c(m),done:k}}})}}function en(e){return function(...r){return e==="delete"?!1:e==="clear"?void 0:this}}function Fs(e,r){const n={get(t){const s=this.__v_raw,i=N(s),o=N(t);e||(Oe(t,o)&&ie(i,"get",t),ie(i,"get",o));const{has:l}=Xr(i),h=r?Pn:e?ir:we;if(l.call(i,t))return h(s.get(t));if(l.call(i,o))return h(s.get(o));s!==i&&s.get(t)},get size(){const t=this.__v_raw;return!e&&ie(N(t),"iterate",fr),t.size},has(t){const s=this.__v_raw,i=N(s),o=N(t);return e||(Oe(t,o)&&ie(i,"has",t),ie(i,"has",o)),t===o?s.has(t):s.has(t)||s.has(o)},forEach(t,s){const i=this,o=i.__v_raw,l=N(o),h=r?Pn:e?ir:we;return!e&&ie(l,"iterate",fr),o.forEach((c,m)=>t.call(s,h(c),h(m),i))}};return te(n,e?{add:en("add"),set:en("set"),delete:en("delete"),clear:en("clear")}:{add(t){const s=N(this),i=Xr(s),o=N(t),l=!r&&!ke(t)&&!_e(t)?o:t;return i.has.call(s,l)||Oe(t,l)&&i.has.call(s,t)||Oe(o,l)&&i.has.call(s,o)||(s.add(l),Je(s,"add",l,l)),this},set(t,s){!r&&!ke(s)&&!_e(s)&&(s=N(s));const i=N(this),{has:o,get:l}=Xr(i);let h=o.call(i,t);h||(t=N(t),h=o.call(i,t));const c=l.call(i,t);return i.set(t,s),h?Oe(s,c)&&Je(i,"set",t,s):Je(i,"add",t,s),this},delete(t){const s=N(this),{has:i,get:o}=Xr(s);let l=i.call(s,t);l||(t=N(t),l=i.call(s,t)),o&&o.call(s,t);const h=s.delete(t);return l&&Je(s,"delete",t,void 0),h},clear(){const t=N(this),s=t.size!==0,i=t.clear();return s&&Je(t,"clear",void 0,void 0),i}}),["keys","values","entries",Symbol.iterator].forEach(t=>{n[t]=Ps(t,e,r)}),n}function oa(e,r){const n=Fs(e,r);return(a,t,s)=>t==="__v_isReactive"?!e:t==="__v_isReadonly"?e:t==="__v_isShallow"?r:t==="__v_raw"?a:Reflect.get(O(n,t)&&t in a?n:a,t,s)}const Qs={get:oa(!1,!1)},Gs={get:oa(!1,!0)},$s={get:oa(!0,!1)};const jt=new WeakMap,Vt=new WeakMap,Mt=new WeakMap,Us=new WeakMap;function Ws(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function la(e){return _e(e)?e:da(e,!1,Os,Qs,jt)}function Js(e){return da(e,!1,Rs,Gs,Vt)}function Fn(e){return da(e,!0,Ns,$s,Mt)}function da(e,r,n,a,t){if(!G(e)||e.__v_raw&&!(r&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const s=t.get(e);if(s)return s;const i=Ws(ws(e));if(i===0)return e;const o=new Proxy(e,i===2?a:n);return t.set(e,o),o}function Ze(e){return _e(e)?Ze(e.__v_raw):!!(e&&e.__v_isReactive)}function _e(e){return!!(e&&e.__v_isReadonly)}function ke(e){return!!(e&&e.__v_isShallow)}function ua(e){return e?!!e.__v_raw:!1}function N(e){const r=e&&e.__v_raw;return r?N(r):e}function Zs(e){return!O(e,"__v_skip")&&Object.isExtensible(e)&&lt(e,"__v_skip",!0),e}const we=e=>G(e)?la(e):e,ir=e=>G(e)?Fn(e):e;function oe(e){return e?e.__v_isRef===!0:!1}function xe(e){return Ys(e,!1)}function Ys(e,r){return oe(e)?e:new Xs(e,r)}class Xs{constructor(r,n){this.dep=new ia,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?r:N(r),this._value=n?r:we(r),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(r){const n=this._rawValue,a=this.__v_isShallow||ke(r)||_e(r);r=a?r:N(r),Oe(r,n)&&(this._rawValue=r,this._value=a?r:we(r),this.dep.trigger())}}function Qn(e){return oe(e)?e.value:e}const ei={get:(e,r,n)=>r==="__v_raw"?e:Qn(Reflect.get(e,r,n)),set:(e,r,n,a)=>{const t=e[r];return oe(t)&&!oe(n)?(t.value=n,!0):Reflect.set(e,r,n,a)}};function _t(e){return Ze(e)?e:new Proxy(e,ei)}class ri{constructor(r,n,a){this.fn=r,this.setter=n,this._value=void 0,this.dep=new ia(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Nr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=a}notify(){if(this.flags|=16,!(this.flags&8)&&J!==this)return pt(this,!0),!0}get value(){const r=this.dep.track();return kt(this),r&&(r.version=this.dep.version),this._value}set value(r){this.setter&&this.setter(r)}}function ni(e,r,n=!1){let a,t;return H(e)?a=e:(a=e.get,t=e.set),new ri(a,t,n)}const rn={},dn=new WeakMap;let hr;function ai(e,r=!1,n=hr){if(n){let a=dn.get(n);a||dn.set(n,a=[]),a.push(e)}}function ti(e,r,n=U){const{immediate:a,deep:t,once:s,scheduler:i,augmentJob:o,call:l,onStop:h}=n,c=C=>t?C:ke(C)||t===!1||t===0?ze(C,1):ze(C);let m,k,B,_,x=!1,z=!1;if(oe(e)?(k=()=>e.value,x=ke(e)):Ze(e)?(k=()=>c(e),x=!0):S(e)?(z=!0,x=e.some(C=>Ze(C)||ke(C)),k=()=>e.map(C=>{if(oe(C))return C.value;if(Ze(C))return c(C);if(H(C))return l?l(C,2):C()})):H(e)?r?k=l?()=>l(e,2):e:k=()=>{if(B){Fe();try{B()}finally{Qe()}}const C=hr;hr=m;try{return l?l(e,3,[_]):e(_)}finally{hr=C}}:k=Re,r&&t){const C=k,X=t===!0?1/0:t;k=()=>ze(C(),z?X+1:X)}const D=mt(),K=()=>{m.stop(),D&&D.active&&ea(D.effects,m)};let R=!1;if(s&&r){const C=r;r=(...X)=>{R=!0;try{return C(...X)}finally{K()}}}let F=z?new Array(e.length).fill(rn):rn;const ae=C=>{if(!(R||!(m.flags&1)||!m.dirty&&!C))if(r){const X=m.run();if(C||t||x||(z?X.some((ue,ye)=>Oe(ue,F[ye])):Oe(X,F))){const ue=hr;Fe();try{B&&B(),hr=m;const ye=[X,F===rn?void 0:z&&F[0]===rn?[]:F,_];F=X,l?l(r,3,ye):r(...ye)}finally{hr=ue,Qe()}}}else m.run()};return o&&o(ae),m=new ft(k),m.scheduler=i?()=>i(ae,!1):ae,_=C=>ai(C,!1,m),B=m.onStop=()=>{const C=dn.get(m);if(C){if(l)l(C,4);else for(const X of C)X();dn.delete(m)}},h&&(m.onStop=()=>{B(),h()}),r?a?ae(!0):F=m.run():i?i(ae.bind(null,!0),!0):m.run(),K.pause=m.pause.bind(m),K.resume=m.resume.bind(m),K.stop=K,K}function ze(e,r=1/0,n){if(r<=0||!G(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=r))return e;if(n.set(e,r),r--,oe(e))ze(e.value,r,n);else if(S(e))if(Ze(e)&&!_e(e)&&!ke(e)){const a=N(e);ie(a,"iterate",Ir);for(let t=0;t<a.length;t++){const s=a[t];ze(oe(s)?s:we(s),r,n)}}else for(let a=0;a<e.length;a++)ze(e[a],r,n);else if(Xe(e)||sr(e))e.forEach(a=>{ze(a,r,n)});else if(it(e)){for(const t in e)ze(e[t],r,n);const a=N(e);for(const t of Object.getOwnPropertySymbols(a))Object.prototype.propertyIsEnumerable.call(a,t)&&ze(e[t],r,n)}return e}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Wr(e,r,n,a){try{return a?e(...a):e()}catch(t){yn(t,r,n)}}function Be(e,r,n,a){if(H(e)){const t=Wr(e,r,n,a);return t&&tt(t)&&t.catch(s=>{yn(s,r,n,void 0,!0)}),t}if(S(e)){const t=[];for(let s=0;s<e.length;s++)t.push(Be(e[s],r,n,a));return t}}function yn(e,r,n,a=!0,t=!1){const s=r?r.vnode:null,{errorHandler:i,throwUnhandledErrorInProduction:o}=r&&r.appContext.config||U;if(r){let l=r.parent;const h=r.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const m=l.ec;if(m&&!l.isUnmounted&&(!t||l.scope.active)){for(let k=0;k<m.length;k++)if(m[k](e,h,c)===!1)return}l=l.parent}if(i){Fe(),Wr(i,null,10,[e,h,c]),Qe();return}}si(e,n,s,a,o)}function si(e,r,n,a=!0,t=!1){if(t)throw e;console.error(e)}const fe=[];let je=-1;const De=[];let nr=null,vr=0;const Bt=Promise.resolve();let un=null;function St(e){const r=un||Bt;return e?r.then(this?e.bind(this):e):r}function ii(e){let r=je+1,n=fe.length;for(;r<n;){const a=r+n>>>1,t=fe[a],s=Rr(t);s<e||s===e&&t.flags&2?r=a+1:n=a}return r}function ca(e){if(!(e.flags&1)){const r=Rr(e),n=fe[fe.length-1];!n||!(e.flags&2)&&r>=Rr(n)?fe.push(e):fe.splice(ii(r),0,e),e.flags|=1,Tt()}}function Tt(){un||(un=Bt.then(Ct))}function oi(e){if(!S(e))nr&&e.id===-1?nr.splice(vr+1,0,e):e.flags&1||(De.push(e),e.flags|=1);else for(let r=0;r<e.length;r++)De.push(e[r]);Tt()}function Ht(e,r,n,a=je+1){for(;a<fe.length;a++){const t=fe[a];if(t&&t.flags&2){if(e&&t.id!==e.uid||r!==void 0&&!(t.id>=r))continue;fe.splice(a,1),a=e?a-1:je,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function Kt(e,r,n=0){if(De.length){let a=De,t=0;if(r){a=[];for(let i=0;i<De.length;i++){const o=De[i];(o.i!==void 0?!o.i||o.i.uid<n:r.has(o))?De[t++]=o:a.push(o)}}const s=[...new Set(a)].sort((i,o)=>Rr(i)-Rr(o));if(De.length=t,nr){for(let i=0;i<s.length;i++)nr.push(s[i]);return}for(nr=s,vr=0;vr<nr.length;vr++){const i=nr[vr];i.flags&4&&(i.flags&=-2),i.flags&8||i(),i.flags&=-2}nr=null,vr=0}}let Tn=!1;function li(e,r){if(Tn){e();return}const n=r===void 0?void 0:new Set(De);e(),Tn=!0;try{Ht(void 0,r),Kt(void 0,n,r)}finally{Tn=!1}}const Rr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ct(e){try{for(je=0;je<fe.length;je++){const r=fe[je];r&&!(r.flags&8)&&(r.flags&4&&(r.flags&=-2),Wr(r,r.i,r.i?15:14),r.flags&4||(r.flags&=-2))}}finally{for(;je<fe.length;je++){const r=fe[je];r&&(r.flags&=-2)}je=-1,fe.length=0,Kt(),un=null,(fe.length||De.length)&&Ct()}}let Ie=null,zt=null;function cn(e){const r=Ie;return Ie=e,zt=e&&e.type.__scopeId||null,r}function di(e,r=Ie,n){if(!r||e._n)return e;const a=(...t)=>{a._d&&Na(-1);const s=cn(r),i=br.length;let o;try{o=e(...t)}finally{for(let l=br.length;l>i;l--)ls();cn(s),a._d&&Na(1)}return o};return a._n=!0,a._c=!0,a._d=!0,a}function Gn(e,r){if(Ie===null)return e;const n=xn(Ie),a=e.dirs||(e.dirs=[]);for(let t=0;t<r.length;t++){const s=r[t];let i=s[0];const o=s[1],l=s[2],h=s[3]===void 0?U:s[3];i&&(H(i)&&(i={mounted:i,updated:i}),i.deep&&ze(o),a.push({dir:i,instance:n,value:o,oldValue:void 0,arg:l,modifiers:h}))}return e}function ur(e,r,n,a){let t=e;if(a==="beforeMount")e._mount=e;else if(a==="beforeUpdate"){const o=r&&r._mount;o&&(o._latest=e,e._mount=o)}else if(a==="mounted"){const o=e._latest;e._mount=e._latest=void 0,o&&(t=o,o._mount=void 0)}const s=t.dirs,i=r&&r.dirs;for(let o=0;o<s.length;o++){let l=s[o];i?l.oldValue=i[o].value:a==="mounted"&&l.oldValue!==void 0&&(l=te({},l,{oldValue:void 0}));let h=l.dir[a];h&&(Fe(),Be(h,n,8,[e.el,l,t,r]),Qe())}}function ui(e,r){if(be){let n=be.provides;const a=be.parent&&be.parent.provides;a===n&&(n=be.provides=Object.create(a)),n[e]=r}}function sn(e,r,n=!1){const a=oo();if(a||kr){let t=kr?kr._context.provides:a?a.parent==null||a.ce?a.vnode.appContext&&a.vnode.appContext.provides:a.parent.provides:void 0;if(t&&e in t)return t[e];if(arguments.length>1)return n&&H(r)?r.call(a&&a.proxy):r}}const ci=Symbol.for("v-scx"),hi=()=>sn(ci);function Hn(e,r,n){return Dt(e,r,n)}function Dt(e,r,n=U){const{immediate:a,deep:t,flush:s,once:i}=n,o=te({},n),l=r&&a||!r&&s!=="post";let h;if(Gr){if(s==="sync"){const _=hi();h=_.__watcherHandles||(_.__watcherHandles=[])}else if(!l){const _=()=>{};return _.stop=Re,_.resume=Re,_.pause=Re,_}}let c=be,m;if(c&&mt()!==c.scope)if(c.scope.active){const _=c.scope.run(()=>new ht);_.run(()=>Ts(()=>Promise.resolve().then(()=>{c=null,m&&(m.i=null)}))),o.onStop=()=>_.stop()}else c=null;o.call=(_,x,z)=>Be(_,c,x,z);let k=!1;s==="post"?o.scheduler=_=>{_.i=c,me(_,c&&c.suspense)}:s!=="sync"&&(k=!0,o.scheduler=(_,x)=>{x?_():ca(_)}),o.augmentJob=_=>{m=_,r&&(_.flags|=4),k&&(_.flags|=2,c&&(_.id=c.uid,_.i=c))};const B=ti(e,r,o);return Gr&&(h?h.push(B):l&&B()),B}function mi(e,r,n){const a=this.proxy,t=ee(e)?e.includes(".")?Et(a,e):()=>a[e]:e.bind(a,a);let s;H(r)?s=r:(s=r.handler,n=r);const i=Jr(this),o=Dt(t,s.bind(a),n);return i(),o}function Et(e,r){const n=r.split(".");return()=>{let a=e;for(let t=0;t<n.length&&a;t++)a=a[n[t]];return a}}const fi=Symbol("_vte"),In=e=>e.__isTeleport,Kn=Symbol("_leaveCb");function bi(e){let r=e[0];if(e.length>1){for(const n of e)if(n.type!==Se){r=n;break}}return r}function Lt(e){if(!ha(e))return In(e.type)&&e.children?bi(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:r,children:n}=e;if(n){if(r&16)return n[0];if(r&32&&H(n.default))return n.default()}}function Cr(e,r){if(e.shapeFlag&6&&e.component){e.transition=r;const n=e.component.subTree;Cr(In(n.type)&&Lt(n)||n,r)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const a=n.isHydrating?n.pendingBranch:n.activeBranch;a&&Cr(a,r.clone(a))}else e.ssContent.transition=r.clone(e.ssContent),e.ssFallback.transition=r.clone(e.ssFallback)}else if(e.transition=r,e.type===de&&S(e.children)){const n=Wt(e.children,!1);n&&Cr(n,r)}}function $n(e){if(e.component)return $n(e.component.subTree);if(e.type===de){const r=S(e.children)&&Wt(e.children,!1);return r?$n(r):void 0}if(e.type!==Se)return e}function Ot(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Sa(e,r){let n;return!!((n=Object.getOwnPropertyDescriptor(e,r))&&!n.configurable)}const hn=new WeakMap;function zr(e,r,n,a,t=!1){if(S(e)){e.forEach((x,z)=>zr(x,r&&(S(r)?r[z]:r),n,a,t));return}if(Dr(a)&&!t){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&zr(e,r,n,a.component.subTree);return}const s=a.shapeFlag&4?xn(a.component):a.el,i=t?null:s,{i:o,r:l}=e,h=r&&r.r,c=o.refs===U?o.refs={}:o.refs,m=o.setupState,k=N(m),B=m===U?at:x=>Sa(c,x)?!1:O(k,x),_=(x,z)=>!(z&&Sa(c,z));if(h!=null&&h!==l){if(Ta(r),ee(h))c[h]=null,B(h)&&(m[h]=null);else if(oe(h)){const x=r;_(h,x.k)&&(h.value=null),x.k&&(c[x.k]=null)}}if(H(l))Wr(l,o,12,[i,c]);else{const x=ee(l),z=oe(l);if(x||z){const D=()=>{if(e.f){const K=x?B(l)?m[l]:c[l]:_()||!e.k?l.value:c[e.k];if(t)S(K)&&ea(K,s);else if(S(K))K.includes(s)||K.push(s);else if(x)c[l]=[s],B(l)&&(m[l]=c[l]);else{const R=[s];_(l,e.k)&&(l.value=R),e.k&&(c[e.k]=R)}}else x?(c[l]=i,B(l)&&(m[l]=i)):z&&(_(l,e.k)&&(l.value=i),e.k&&(c[e.k]=i))};if(i){const K=()=>{D(),hn.delete(e)};K.id=-1,hn.set(e,K),me(K,n)}else Ta(e),D()}}}function Ta(e){const r=hn.get(e);r&&(r.flags|=8,hn.delete(e))}kn().requestIdleCallback;kn().cancelIdleCallback;const Dr=e=>!!e.type.__asyncLoader,ha=e=>e.type.__isKeepAlive;function pi(e,r){Nt(e,"a",r)}function gi(e,r){Nt(e,"da",r)}function Nt(e,r,n=be){const a=e.__wdc||(e.__wdc=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()});if(Pr(r,a,n),n){let t=n.parent;for(;t&&t.parent;)ha(t.parent.vnode)&&vi(a,r,n,t),t=t.parent}}function vi(e,r,n,a){const t=Pr(r,e,a,!0),s=Pr("um",()=>ea(a[r],t),n);s.flags=16}function Pr(e,r,n=be,a=!1){if(n){const t=n[e]||(n[e]=[]),s=r.__weh||(r.__weh=(...i)=>{Fe();const o=Jr(n),l=Be(r,n,e,i);return o(),Qe(),l});return a?t.unshift(s):t.push(s),s}}const rr=e=>(r,n=be)=>{(!Gr||e==="sp")&&Pr(e,(...a)=>r(...a),n)},ki=rr("bm"),Rt=rr("m"),wi=rr("bu"),yi=rr("u"),Ii=rr("bum"),Pt=rr("um"),Ai=rr("sp"),qi=rr("rtg"),xi=rr("rtc");function ji(e,r=be){Pr("ec",e,r)}const Vi=Symbol.for("v-ndc");function Ft(e,r,n,a){let t;const s=n,i=S(e);if(i||ee(e)){const o=i&&Ze(e);let l=!1,h=!1;o&&(l=!ke(e),h=_e(e),e=wn(e)),t=new Array(e.length);for(let c=0,m=e.length;c<m;c++)t[c]=r(l?h?ir(we(e[c])):we(e[c]):e[c],c,void 0,s)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)t=[];else{t=new Array(e);for(let o=0;o<e;o++)t[o]=r(o+1,o,void 0,s)}else if(G(e))if(e[Symbol.iterator])t=Array.from(e,(o,l)=>r(o,l,void 0,s));else{const o=Object.keys(e);t=new Array(o.length);for(let l=0,h=o.length;l<h;l++){const c=o[l];t[l]=r(e[c],c,l,s)}}else t=[];return t}const Un=e=>e?ms(e)?xn(e):Un(e.parent):null,Er=te(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Un(e.parent),$root:e=>Un(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Gt(e),$forceUpdate:e=>e.f||(e.f=()=>{ca(e.update)}),$nextTick:e=>e.n||(e.n=St.bind(e.proxy)),$watch:e=>mi.bind(e)}),Cn=(e,r)=>e!==U&&!e.__isScriptSetup&&O(e,r),Mi={get({_:e},r){if(r==="__v_skip")return!0;const{ctx:n,setupState:a,data:t,props:s,accessCache:i,type:o,appContext:l}=e;if(r[0]!=="$"){const k=i[r];if(k!==void 0)switch(k){case 1:return a[r];case 2:return t[r];case 4:return n[r];case 3:return s[r]}else{if(Cn(a,r))return i[r]=1,a[r];if(t!==U&&O(t,r))return i[r]=2,t[r];if(O(s,r))return i[r]=3,s[r];if(n!==U&&O(n,r))return i[r]=4,n[r];Wn&&(i[r]=0)}}const h=Er[r];let c,m;if(h)return r==="$attrs"&&ie(e.attrs,"get",""),h(e);if((c=o.__cssModules)&&(c=c[r]))return c;if(n!==U&&O(n,r))return i[r]=4,n[r];if(m=l.config.globalProperties,O(m,r))return m[r]},set({_:e},r,n){const{data:a,setupState:t,ctx:s}=e;return Cn(t,r)?(t[r]=n,!0):a!==U&&O(a,r)?(a[r]=n,!0):O(e.props,r)||r[0]==="$"&&r.slice(1)in e?!1:(s[r]=n,!0)},has({_:{data:e,setupState:r,accessCache:n,ctx:a,appContext:t,props:s,type:i}},o){let l;return!!(n[o]||e!==U&&o[0]!=="$"&&O(e,o)||Cn(r,o)||O(s,o)||O(a,o)||O(Er,o)||O(t.config.globalProperties,o)||(l=i.__cssModules)&&l[o])},defineProperty(e,r,n){return n.get!=null?e._.accessCache[r]=0:O(n,"value")&&this.set(e,r,n.value,null),Reflect.defineProperty(e,r,n)}};function Ha(e){return S(e)?e.reduce((r,n)=>(r[n]=null,r),{}):e}let Wn=!0;function _i(e){const r=Gt(e),n=e.proxy,a=e.ctx;Wn=!1,r.beforeCreate&&Ka(r.beforeCreate,e,"bc");const{data:t,computed:s,methods:i,watch:o,provide:l,inject:h,created:c,beforeMount:m,mounted:k,beforeUpdate:B,updated:_,activated:x,deactivated:z,beforeDestroy:D,beforeUnmount:K,destroyed:R,unmounted:F,render:ae,renderTracked:C,renderTriggered:X,errorCaptured:ue,serverPrefetch:ye,expose:E,inheritAttrs:V,components:Z,directives:or,filters:jn}=r;if(h&&Bi(h,a,null),i)for(const Y in i){const W=i[Y];H(W)&&(a[Y]=W.bind(n))}if(t){const Y=t.call(n,n);G(Y)&&(e.data=la(Y))}if(Wn=!0,s)for(const Y in s){const W=s[Y],lr=H(W)?W.bind(n,n):H(W.get)?W.get.bind(n,n):Re,Zr=!H(W)&&H(W.set)?W.set.bind(n):Re,dr=Ce({get:lr,set:Zr});Object.defineProperty(a,Y,{enumerable:!0,configurable:!0,get:()=>dr.value,set:Ae=>dr.value=Ae})}if(o)for(const Y in o)Qt(o[Y],a,n,Y);if(l){const Y=H(l)?l.call(n):l;Reflect.ownKeys(Y).forEach(W=>{ui(W,Y[W])})}c&&Ka(c,e,"c");function ce(Y,W){S(W)?W.forEach(lr=>Y(lr.bind(n))):W&&Y(W.bind(n))}if(ce(ki,m),ce(Rt,k),ce(wi,B),ce(yi,_),ce(pi,x),ce(gi,z),ce(ji,ue),ce(xi,C),ce(qi,X),ce(Ii,K),ce(Pt,F),ce(Ai,ye),S(E))if(E.length){const Y=e.exposed||(e.exposed={});E.forEach(W=>{Object.defineProperty(Y,W,{get:()=>n[W],set:lr=>n[W]=lr,enumerable:!0})})}else e.exposed||(e.exposed={});ae&&e.render===Re&&(e.render=ae),V!=null&&(e.inheritAttrs=V),Z&&(e.components=Z),or&&(e.directives=or),ye&&Ot(e)}function Bi(e,r,n=Re){S(e)&&(e=Jn(e));for(const a in e){const t=e[a];let s;G(t)?"default"in t?s=sn(t.from||a,t.default,!0):s=sn(t.from||a):s=sn(t),oe(s)?Object.defineProperty(r,a,{enumerable:!0,configurable:!0,get:()=>s.value,set:i=>s.value=i}):r[a]=s}}function Ka(e,r,n){Be(S(e)?e.map(a=>a.bind(r.proxy)):e.bind(r.proxy),r,n)}function Qt(e,r,n,a){let t=a.includes(".")?Et(n,a):()=>n[a];if(ee(e)){const s=r[e];H(s)&&Hn(t,s)}else if(H(e))Hn(t,e.bind(n));else if(G(e))if(S(e))e.forEach(s=>Qt(s,r,n,a));else{const s=H(e.handler)?e.handler.bind(n):r[e.handler];H(s)&&Hn(t,s,e)}}function Gt(e){const r=e.type,{mixins:n,extends:a}=r,{mixins:t,optionsCache:s,config:{optionMergeStrategies:i}}=e.appContext,o=s.get(r);let l;return o?l=o:!t.length&&!n&&!a?l=r:(l={},t.length&&t.forEach(h=>mn(l,h,i,!0)),mn(l,r,i)),G(r)&&s.set(r,l),l}function mn(e,r,n,a=!1){const{mixins:t,extends:s}=r;s&&mn(e,s,n,!0),t&&t.forEach(i=>mn(e,i,n,!0));for(const i in r)if(!(a&&i==="expose")){const o=Si[i]||n&&n[i];e[i]=o?o(e[i],r[i]):r[i]}return e}const Si={data:Ca,props:za,emits:za,methods:Br,computed:Br,beforeCreate:he,created:he,beforeMount:he,mounted:he,beforeUpdate:he,updated:he,beforeDestroy:he,beforeUnmount:he,destroyed:he,unmounted:he,activated:he,deactivated:he,errorCaptured:he,serverPrefetch:he,components:Br,directives:Br,watch:Hi,provide:Ca,inject:Ti};function Ca(e,r){return r?e?function(){return te(H(e)?e.call(this,this):e,H(r)?r.call(this,this):r)}:r:e}function Ti(e,r){return Br(Jn(e),Jn(r))}function Jn(e){if(S(e)){const r={};for(let n=0;n<e.length;n++)r[e[n]]=e[n];return r}return e}function he(e,r){return e?[...new Set([].concat(e,r))]:r}function Br(e,r){return e?te(Object.create(null),e,r):r}function za(e,r){return e?S(e)&&S(r)?[...new Set([...e,...r])]:te(Object.create(null),Ha(e),Ha(r??{})):r}function Hi(e,r){if(!e)return r;if(!r)return e;const n=te(Object.create(null),e);for(const a in r)n[a]=he(e[a],r[a]);return n}function $t(){return{app:null,config:{isNativeTag:at,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ki=0;function Ci(e,r){return function(a,t=null){H(a)||(a=te({},a)),t!=null&&!G(t)&&(t=null);const s=$t(),i=new WeakSet,o=[];let l=!1;const h=s.app={_uid:Ki++,_component:a,_props:t,_container:null,_context:s,_instance:null,version:fo,get config(){return s.config},set config(c){},use(c,...m){return i.has(c)||(c&&H(c.install)?(i.add(c),c.install(h,...m)):H(c)&&(i.add(c),c(h,...m))),h},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),h},component(c,m){return m?(s.components[c]=m,h):s.components[c]},directive(c,m){return m?(s.directives[c]=m,h):s.directives[c]},mount(c,m,k){if(!l){const B=h._ceVNode||Ye(a,t);return B.appContext=s,k===!0?k="svg":k===!1&&(k=void 0),e(B,c,k),l=!0,h._container=c,c.__vue_app__=h,xn(B.component)}},onUnmount(c){o.push(c)},unmount(){l&&(Be(o,h._instance,16),e(null,h._container),delete h._container.__vue_app__)},provide(c,m){return s.provides[c]=m,h},runWithContext(c){const m=kr;kr=h;try{return c()}finally{kr=m}}};return h}}let kr=null;const zi=(e,r)=>r==="modelValue"||r==="model-value"?e.modelModifiers:e[`${r}Modifiers`]||e[`${Ve(r)}Modifiers`]||e[`${pr(r)}Modifiers`];function Di(e,r,...n){if(e.isUnmounted)return;const a=e.vnode.props||U;let t=n;const s=r.startsWith("update:"),i=s&&zi(a,r.slice(7));i&&(i.trim&&(t=n.map(c=>ee(c)?c.trim():c)),i.number&&(t=t.map(Ur)));let o,l=a[o=Vn(r)]||a[o=Vn(Ve(r))];!l&&s&&(l=a[o=Vn(pr(r))]),l&&Be(l,e,6,t);const h=a[o+"Once"];if(h){if(!e.emitted)e.emitted={};else if(e.emitted[o])return;e.emitted[o]=!0,Be(h,e,6,t)}}const Ei=new WeakMap;function Ut(e,r,n=!1){const a=n?Ei:r.emitsCache,t=a.get(e);if(t!==void 0)return t;const s=e.emits;let i={},o=!1;if(!H(e)){const l=h=>{const c=Ut(h,r,!0);c&&(o=!0,te(i,c))};!n&&r.mixins.length&&r.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!s&&!o?(G(e)&&a.set(e,null),null):(S(s)?s.forEach(l=>i[l]=null):te(i,s),G(e)&&a.set(e,i),i)}function An(e,r){return!e||!pn(r)?!1:(r=r.slice(2),r=r==="Once"?r:r.replace(/Once$/,""),O(e,r[0].toLowerCase()+r.slice(1))||O(e,pr(r))||O(e,r))}function Da(e){const{type:r,vnode:n,proxy:a,withProxy:t,propsOptions:[s],slots:i,attrs:o,emit:l,render:h,renderCache:c,props:m,data:k,setupState:B,ctx:_,inheritAttrs:x}=e,z=cn(e);let D,K;try{if(n.shapeFlag&4){const F=t||a,ae=F;D=Ee(h.call(ae,F,c,m,B,k,_)),K=o}else{const F=r;D=Ee(F.length>1?F(m,{attrs:o,slots:i,emit:l}):F(m,null)),K=r.props?o:Li(o)}}catch(F){br.length=0,yn(F,e,1),D=Ye(Se)}let R=D;if(K&&x!==!1){const F=Object.keys(K),{shapeFlag:ae}=R;F.length&&ae&7&&(s&&F.some(gn)&&(K=Oi(K,s)),R=Ar(R,K,!1,!0))}if(n.dirs&&(R=Ar(R,null,!1,!0),R.dirs=R.dirs?R.dirs.concat(n.dirs):n.dirs),n.transition){const F=In(R.type)&&Lt(R)||R;Cr(F,n.transition)}return D=R,cn(z),D}function Wt(e,r=!0){let n;for(let a=0;a<e.length;a++){const t=e[a];if(ba(t)){if(t.type!==Se||t.children==="v-if"){if(n)return;n=t}}else return}return n}const Li=e=>{let r;for(const n in e)(n==="class"||n==="style"||pn(n))&&((r||(r={}))[n]=e[n]);return r},Oi=(e,r)=>{const n={};for(const a in e)(!gn(a)||!(a.slice(9)in r))&&(n[a]=e[a]);return n};function Ni(e,r,n){const{props:a,children:t,component:s}=e,{props:i,children:o,patchFlag:l}=r,h=s.emitsOptions;if(r.dirs||r.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return a?Ea(a,i,h):!!i;if(l&8){const c=r.dynamicProps;for(let m=0;m<c.length;m++){const k=c[m];if(Jt(i,a,k)&&!An(h,k))return!0}}}else return(t||o)&&(!o||!o.$stable)?!0:a===i?!1:a?i?Ea(a,i,h):!0:!!i;return!1}function Ea(e,r,n){const a=Object.keys(r);if(a.length!==Object.keys(e).length)return!0;for(let t=0;t<a.length;t++){const s=a[t];if(!O(e,s)||Jt(r,e,s)&&!An(n,s))return!0}return!1}function Jt(e,r,n){const a=e[n],t=r[n];return n==="style"&&G(a)&&G(t)?!er(a,t):a!==t}function Ri({vnode:e,parent:r,suspense:n},a){for(;r;){const t=r.subTree;if(t.suspense&&t.suspense.activeBranch===e&&(t.suspense.vnode.el=t.el=a,e=t),t===e)(e=r.vnode).el=a,r=r.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=a)}const Zt={},Yt=()=>Object.create(Zt),Xt=e=>Object.getPrototypeOf(e)===Zt;function Pi(e,r,n,a=!1){const t={},s=Yt();e.propsDefaults=Object.create(null),es(e,r,t,s);for(const i in e.propsOptions[0])i in t||(t[i]=void 0);n?e.props=a?t:Js(t):e.type.props?e.props=t:e.props=s,e.attrs=s}function Fi(e,r,n,a){const{props:t,attrs:s,vnode:{patchFlag:i}}=e,o=N(t),[l]=e.propsOptions;let h=!1;if((a||i>0)&&!(i&16)){if(i&8){const c=e.vnode.dynamicProps;for(let m=0;m<c.length;m++){let k=c[m];if(An(e.emitsOptions,k))continue;const B=r[k];if(l)if(O(s,k))B!==s[k]&&(s[k]=B,h=!0);else{const _=Ve(k);t[_]=Zn(l,o,_,B,e,!1)}else B!==s[k]&&(s[k]=B,h=!0)}}}else{es(e,r,t,s)&&(h=!0);let c;for(const m in o)(!r||!O(r,m)&&((c=pr(m))===m||!O(r,c)))&&(l?n&&(n[m]!==void 0||n[c]!==void 0)&&(t[m]=Zn(l,o,m,void 0,e,!0)):delete t[m]);if(s!==o)for(const m in s)(!r||!O(r,m))&&(delete s[m],h=!0)}h&&Je(e.attrs,"set","")}function es(e,r,n,a){const[t,s]=e.propsOptions;let i=!1,o;if(r)for(let l in r){if(Tr(l))continue;const h=r[l];let c;t&&O(t,c=Ve(l))?!s||!s.includes(c)?n[c]=h:(o||(o={}))[c]=h:An(e.emitsOptions,l)||(!(l in a)||h!==a[l])&&(a[l]=h,i=!0)}if(s){const l=N(n),h=o||U;for(let c=0;c<s.length;c++){const m=s[c];n[m]=Zn(t,l,m,h[m],e,!O(h,m))}}return i}function Zn(e,r,n,a,t,s){const i=e[n];if(i!=null){const o=O(i,"default");if(o&&a===void 0){const l=i.default;if(i.type!==Function&&!i.skipFactory&&H(l)){const{propsDefaults:h}=t;if(n in h)a=h[n];else{const c=Jr(t);a=h[n]=l.call(null,r),c()}}else a=l;t.ce&&t.ce._setProp(n,a)}i[0]&&(s&&!o?a=!1:i[1]&&(a===""||a===pr(n))&&(a=!0))}return a}const Qi=new WeakMap;function rs(e,r,n=!1){const a=n?Qi:r.propsCache,t=a.get(e);if(t)return t;const s=e.props,i={},o=[];let l=!1;if(!H(e)){const c=m=>{l=!0;const[k,B]=rs(m,r,!0);te(i,k),B&&o.push(...B)};!n&&r.mixins.length&&r.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!s&&!l)return G(e)&&a.set(e,mr),mr;if(S(s))for(let c=0;c<s.length;c++){const m=Ve(s[c]);La(m)&&(i[m]=U)}else if(s)for(const c in s){const m=Ve(c);if(La(m)){const k=s[c],B=i[m]=S(k)||H(k)?{type:k}:te({},k),_=B.type;let x=!1,z=!0;if(S(_))for(let D=0;D<_.length;++D){const K=_[D],R=H(K)&&K.name;if(R==="Boolean"){x=!0;break}else R==="String"&&(z=!1)}else x=H(_)&&_.name==="Boolean";B[0]=x,B[1]=z,(x||O(B,"default"))&&o.push(m)}}const h=[i,o];return G(e)&&a.set(e,h),h}function La(e){return e[0]!=="$"&&!Tr(e)}const ma=e=>e==="_"||e==="_ctx"||e==="$stable",fa=e=>S(e)?e.map(Ee):[Ee(e)],Gi=(e,r,n)=>{if(r._n)return r;const a=di((...t)=>fa(r(...t)),n);return a._c=!1,a},ns=(e,r,n)=>{const a=e._ctx;for(const t in e){if(ma(t))continue;const s=e[t];if(H(s))r[t]=Gi(t,s,a);else if(s!=null){const i=fa(s);r[t]=()=>i}}},as=(e,r)=>{const n=fa(r);e.slots.default=()=>n},ts=(e,r,n)=>{for(const a in r)(n||!ma(a))&&(e[a]=r[a])},$i=(e,r,n)=>{const a=e.slots=Yt();if(e.vnode.shapeFlag&32){const t=r._;t?(ts(a,r,n),n&&lt(a,"_",t,!0)):ns(r,a)}else r&&as(e,r)},Ui=(e,r,n)=>{const{vnode:a,slots:t}=e;let s=!0,i=U;if(a.shapeFlag&32){const o=r._;o?n&&o===1?s=!1:ts(t,r,n):(s=!r.$stable,ns(r,t)),i=r}else r&&(as(e,r),i={default:1});if(s)for(const o in t)!ma(o)&&i[o]==null&&delete t[o]},me=eo;function Wi(e){return Ji(e)}function Ji(e,r){const n=kn();n.__VUE__=!0;const{insert:a,remove:t,patchProp:s,createElement:i,createText:o,createComment:l,setText:h,setElementText:c,parentNode:m,nextSibling:k,setScopeId:B=Re,insertStaticContent:_}=e,x=(d,u,f,v=null,b=null,g=null,I=void 0,y=null,w=!!u.dynamicChildren)=>{if(d===u)return;d&&!_r(d,u)&&(v=Yr(d),Ae(d,b,g,!0),d=null),u.patchFlag===-2&&(w=!1,u.dynamicChildren=null),u.dynamicChildren&&d&&d.dynamicChildren&&d.dynamicChildren.hasOnce&&(u.dynamicChildren===mr&&(u.dynamicChildren=[]),u.dynamicChildren.hasOnce=!0);const{type:p,ref:j,shapeFlag:A}=u;switch(p){case qn:z(d,u,f,v);break;case Se:D(d,u,f,v);break;case on:d==null&&K(u,f,v,I);break;case de:Z(d,u,f,v,b,g,I,y,w);break;default:A&1?ae(d,u,f,v,b,g,I,y,w):A&6?or(d,u,f,v,b,g,I,y,w):(A&64||A&128)&&p.process(d,u,f,v,b,g,I,y,w,Vr)}j!=null&&b?zr(j,d&&d.ref,g,u||d,!u):j==null&&d&&d.ref!=null&&zr(d.ref,null,g,d,!0)},z=(d,u,f,v)=>{if(d==null)a(u.el=o(u.children),f,v);else{const b=u.el=d.el;u.children!==d.children&&h(b,u.children)}},D=(d,u,f,v)=>{d==null?a(u.el=l(u.children||""),f,v):u.el=d.el},K=(d,u,f,v)=>{[d.el,d.anchor]=_(d.children,u,f,v,d.el,d.anchor)},R=({el:d,anchor:u},f,v)=>{let b;for(;d&&d!==u;)b=k(d),a(d,f,v),d=b;a(u,f,v)},F=({el:d,anchor:u})=>{let f;for(;d&&d!==u;)f=k(d),t(d),d=f;t(u)},ae=(d,u,f,v,b,g,I,y,w)=>{if(u.type==="svg"?I="svg":u.type==="math"&&(I="mathml"),d==null)C(u,f,v,b,g,I,y,w);else{const p=d.el&&d.el._isVueCE?d.el:null;try{p&&p._beginPatch(),ye(d,u,b,g,I,y,w)}finally{p&&p._endPatch()}}},C=(d,u,f,v,b,g,I,y)=>{let w,p;const{props:j,shapeFlag:A,transition:M,dirs:T}=d;if(w=d.el=i(d.type,g,j&&j.is,j),A&8?c(w,d.children):A&16&&ue(d.children,w,null,v,b,zn(d,g),I,y),T&&ur(d,null,v,"created"),X(w,d,d.scopeId,I,v),j){for(const $ in j)$!=="value"&&!Tr($)&&s(w,$,null,j[$],g,v);"value"in j&&s(w,"value",null,j.value,g),(p=j.onVnodeBeforeMount)&&Ke(p,v,d)}T&&ur(d,null,v,"beforeMount");const L=Zi(b,M);L?M.beforeEnter(w):M&&!M.persisted&&(w[Xi]=!0),a(w,u,f),((p=j&&j.onVnodeMounted)||L||T)&&me(()=>{try{p&&Ke(p,v,d),L&&M.enter(w),T&&ur(d,null,v,"mounted")}finally{}},b)},X=(d,u,f,v,b)=>{if(f&&B(d,f),v)for(let g=0;g<v.length;g++)B(d,v[g]);if(b){let g=b.subTree;if(u===g||os(g.type)&&(g.ssContent===u||g.ssFallback===u)){const I=b.vnode;X(d,I,I.scopeId,I.slotScopeIds,b.parent)}}},ue=(d,u,f,v,b,g,I,y,w=0)=>{for(let p=w;p<d.length;p++){const j=d[p]=y?Le(d[p]):Ee(d[p]);x(null,j,u,f,v,b,g,I,y)}},ye=(d,u,f,v,b,g,I)=>{const y=u.el=d.el;let{patchFlag:w,dynamicChildren:p,dirs:j}=u;w|=d.patchFlag&16;const A=d.props||U,M=u.props||U;let T;if(f&&cr(f,!1),(T=M.onVnodeBeforeUpdate)&&Ke(T,f,u,d),j&&ur(u,d,f,"beforeUpdate"),f&&cr(f,!0),p&&(!d.dynamicChildren||d.dynamicChildren.length!==p.length)&&(w=0,I=!1,p=null),(A.innerHTML&&M.innerHTML==null||A.textContent&&M.textContent==null)&&c(y,""),p?E(d.dynamicChildren,p,y,f,v,zn(u,b),g):I||W(d,u,y,null,f,v,zn(u,b),g,!1),w>0){if(w&16)V(y,A,M,f,b);else if(w&2&&A.class!==M.class&&s(y,"class",null,M.class,b),w&4&&s(y,"style",A.style,M.style,b),w&8){const L=u.dynamicProps;for(let $=0;$<L.length;$++){const Q=L[$],re=A[Q],se=M[Q];(se!==re||Q==="value")&&s(y,Q,re,se,b,f)}}w&1&&d.children!==u.children&&c(y,u.children)}else!I&&p==null&&V(y,A,M,f,b);((T=M.onVnodeUpdated)||j)&&me(()=>{T&&Ke(T,f,u,d),j&&ur(u,d,f,"updated")},v)},E=(d,u,f,v,b,g,I)=>{for(let y=0;y<u.length;y++){const w=d[y],p=u[y],j=w.el||Lr(w),A=j&&(w.type===de||!_r(w,p)||w.shapeFlag&198)?m(j):f;x(w,p,A,null,v,b,g,I,!0)}},V=(d,u,f,v,b)=>{if(u!==f){if(u!==U)for(const g in u)!Tr(g)&&!(g in f)&&s(d,g,u[g],null,b,v);for(const g in f){if(Tr(g))continue;const I=f[g],y=u[g];I!==y&&g!=="value"&&s(d,g,y,I,b,v)}"value"in f&&s(d,"value",u.value,f.value,b)}},Z=(d,u,f,v,b,g,I,y,w)=>{const p=u.el=d?d.el:o(""),j=u.anchor=d?d.anchor:o("");let{patchFlag:A,dynamicChildren:M,slotScopeIds:T}=u;T&&(y=y?y.concat(T):T),d==null?(a(p,f,v),a(j,f,v),ue(u.children||[],f,j,b,g,I,y,w)):A>0&&A&64&&M&&d.dynamicChildren&&d.dynamicChildren.length===M.length?(E(d.dynamicChildren,M,f,b,g,I,y),(u.key!=null||b&&u===b.subTree)&&ss(d,u,!0)):W(d,u,f,j,b,g,I,y,w)},or=(d,u,f,v,b,g,I,y,w)=>{u.slotScopeIds=y,d==null?u.shapeFlag&512?b.ctx.activate(u,f,v,I,w):jn(u,f,v,b,g,I,w):pa(d,u,w)},jn=(d,u,f,v,b,g,I)=>{const y=d.component=io(d,v,b);if(ha(d)&&(y.ctx.renderer=Vr),lo(y,!1,I),y.asyncDep){if(b&&b.registerDep(y,ce,I,g),!d.el){const w=y.subTree=Ye(Se);D(null,w,u,f),d.placeholder=w.el}}else ce(y,d,u,f,b,g,I)},pa=(d,u,f)=>{const v=u.component=d.component;if(Ni(d,u,f))if(v.asyncDep&&!v.asyncResolved){u.el=d.el,u.placeholder=d.placeholder,Y(v,u,f);return}else v.next=u,v.update();else u.el=d.el,u.placeholder=d.placeholder,v.vnode=u},ce=(d,u,f,v,b,g,I)=>{const y=()=>{if(d.isMounted){let{next:A,bu:M,u:T,parent:L,vnode:$}=d;{const Te=is(d);if(Te){A&&(A.el=$.el,Y(d,A,I)),Te.asyncDep.then(()=>{const Ge=()=>{d.job.flags&8||(b&&b.pendingBranch?me(Ge,b):p())};Ge.flags=48,me(Ge,b)});return}}let Q=A,re;cr(d,!1),A?(A.el=$.el,Y(d,A,I)):A=$,M&&tn(M),(re=A.props&&A.props.onVnodeBeforeUpdate)&&Ke(re,L,A,$),cr(d,!0);const se=Da(d),qe=d.subTree;d.subTree=se,x(qe,se,m(qe.el||Lr(qe)),Yr(qe),d,b,g),A.el=se.el,Q===null&&Ri(d,se.el),T&&me(T,b),(re=A.props&&A.props.onVnodeUpdated)&&me(()=>Ke(re,L,A,$),b)}else{let A;const{el:M,props:T}=u,{bm:L,m:$,parent:Q,root:re,type:se}=d,qe=Dr(u);cr(d,!1),L&&tn(L),!qe&&(A=T&&T.onVnodeBeforeMount)&&Ke(A,Q,u),cr(d,!0);{re.ce&&re.ce._hasShadowRoot()&&re.ce._injectChildStyle(se,d.parent?d.parent.type:void 0);const Te=d.subTree=Da(d);x(null,Te,f,v,d,b,g),u.el=Te.el}if($&&me($,b),!qe&&(A=T&&T.onVnodeMounted)){const Te=u;me(()=>Ke(A,Q,Te),b)}(u.shapeFlag&256||Q&&Dr(Q.vnode)&&Q.vnode.shapeFlag&256)&&d.a&&me(d.a,b),d.isMounted=!0,u=f=v=null}};d.scope.on();const w=d.effect=new ft(y);d.scope.off();const p=d.update=w.run.bind(w),j=d.job=w.runIfDirty.bind(w);j.i=d,j.id=d.uid,w.scheduler=()=>ca(j),cr(d,!0),p()},Y=(d,u,f)=>{u.component=d;const v=d.vnode.props;d.vnode=u,d.next=null,Fi(d,u.props,v,f),Ui(d,u.children,f),Fe(),Ht(d),Qe()},W=(d,u,f,v,b,g,I,y,w=!1)=>{const p=d&&d.children,j=d?d.shapeFlag:0,A=u.children,{patchFlag:M,shapeFlag:T}=u;if(M>0){if(M&128){Zr(p,A,f,v,b,g,I,y,w);return}else if(M&256){lr(p,A,f,v,b,g,I,y,w);return}}T&8?(j&16&&jr(p,b,g),A!==p&&c(f,A)):j&16?T&16?Zr(p,A,f,v,b,g,I,y,w):jr(p,b,g,!0):(j&8&&c(f,""),T&16&&ue(A,f,v,b,g,I,y,w))},lr=(d,u,f,v,b,g,I,y,w)=>{d=d||mr,u=u||mr;const p=d.length,j=u.length,A=Math.min(p,j);let M;for(M=0;M<A;M++){const T=u[M]=w?Le(u[M]):Ee(u[M]);x(d[M],T,f,null,b,g,I,y,w)}p>j?jr(d,b,g,!0,!1,A):ue(u,f,v,b,g,I,y,w,A)},Zr=(d,u,f,v,b,g,I,y,w)=>{let p=0;const j=u.length;let A=d.length-1,M=j-1;for(;p<=A&&p<=M;){const T=d[p],L=u[p]=w?Le(u[p]):Ee(u[p]);if(_r(T,L))x(T,L,f,null,b,g,I,y,w);else break;p++}for(;p<=A&&p<=M;){const T=d[A],L=u[M]=w?Le(u[M]):Ee(u[M]);if(_r(T,L))x(T,L,f,null,b,g,I,y,w);else break;A--,M--}if(p>A){if(p<=M){const T=M+1,L=T<j?u[T].el:v;for(;p<=M;)x(null,u[p]=w?Le(u[p]):Ee(u[p]),f,L,b,g,I,y,w),p++}}else if(p>M)for(;p<=A;)Ae(d[p],b,g,!0),p++;else{const T=p,L=p,$=new Map;for(p=L;p<=M;p++){const ge=u[p]=w?Le(u[p]):Ee(u[p]);ge.key!=null&&$.set(ge.key,p)}let Q,re=0;const se=M-L+1;let qe=!1,Te=0;const Ge=new Array(se);for(p=0;p<se;p++)Ge[p]=0;for(p=T;p<=A;p++){const ge=d[p];if(re>=se){Ae(ge,b,g,!0);continue}let He;if(ge.key!=null)He=$.get(ge.key);else for(Q=L;Q<=M;Q++)if(Ge[Q-L]===0&&_r(ge,u[Q])){He=Q;break}He===void 0?Ae(ge,b,g,!0):(Ge[He-L]=p+1,He>=Te?Te=He:qe=!0,x(ge,u[He],f,null,b,g,I,y,w),re++)}const wa=qe?Yi(Ge):mr;for(Q=wa.length-1,p=se-1;p>=0;p--){const ge=L+p,He=u[ge],ya=u[ge+1],Ia=ge+1<j?ya.el||Lr(ya):v;Ge[p]===0?x(null,He,f,Ia,b,g,I,y,w):qe&&(Q<0||p!==wa[Q]?dr(He,f,Ia,2):Q--)}}},dr=(d,u,f,v,b=null)=>{const{el:g,type:I,transition:y,children:w,shapeFlag:p}=d;if(p&6){dr(d.component.subTree,u,f,v);return}if(p&128){d.suspense.move(u,f,v);return}if(p&64){I.move(d,u,f,Vr);return}if(I===de){a(g,u,f);for(let A=0;A<w.length;A++)dr(w[A],u,f,v);a(d.anchor,u,f);return}if(I===on){R(d,u,f);return}if(v!==2&&p&1&&y)if(v===0)y.persisted&&!g[Kn]?a(g,u,f):(y.beforeEnter(g),a(g,u,f),me(()=>y.enter(g),b));else{const{leave:A,delayLeave:M,afterLeave:T}=y,L=()=>{d.ctx.isUnmounted?t(g):a(g,u,f)},$=()=>{const Q=g._isLeaving||!!g[Kn];g._isLeaving&&g[Kn](!0),y.persisted&&!Q?L():A(g,()=>{L(),T&&T()})};M?M(g,L,$):$()}else a(g,u,f)},Ae=(d,u,f,v=!1,b=!1)=>{const{type:g,props:I,ref:y,children:w,dynamicChildren:p,shapeFlag:j,patchFlag:A,dirs:M,cacheIndex:T,memo:L}=d;if((A===-2||p&&p.hasOnce)&&(b=!1),y!=null&&(Fe(),zr(y,null,f,d,!0),Qe()),T!=null&&(!d.ctx||d.ctx===u)&&(u.renderCache[T]=void 0),j&256&&u.ctx.deactivate(d))return;const $=j&1&&M,Q=!Dr(d);let re;if(Q&&(re=I&&I.onVnodeBeforeUnmount)&&Ke(re,u,d),j&6)vs(d.component,f,v);else{if(j&128){d.suspense.unmount(f,v);return}$&&ur(d,null,u,"beforeUnmount"),j&64?d.type.remove(d,u,f,Vr,v):p&&!p.hasOnce&&(g!==de||A>0&&A&64)?jr(p,u,f,!1,!0):(g===de&&A&384||!b&&j&16)&&jr(w,u,f),v&&ga(d)}const se=L!=null&&T==null;(Q&&(re=I&&I.onVnodeUnmounted)||$||se)&&me(()=>{re&&Ke(re,u,d),$&&ur(d,null,u,"unmounted"),se&&(d.el=null)},f)},ga=d=>{const{type:u,el:f,anchor:v,transition:b}=d,g=u===de;if(g&&!b){va(f,v);return}if(u===on){F(d),b&&!b.persisted&&b.afterLeave&&b.afterLeave();return}const I=g?$n(d):d,y=()=>{g?m(f)&&va(f,v):t(f),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(I&&I.shapeFlag&1&&b&&!b.persisted){const{leave:w,delayLeave:p}=b,j=I.el,A=()=>w(j,y);p?p(j,y,A):A()}else y()},va=(d,u)=>{let f;for(;d!==u;)f=k(d),t(d),d=f;t(u)},vs=(d,u,f)=>{const{bum:v,scope:b,job:g,subTree:I,um:y,m:w,a:p}=d;Oa(w),Oa(p),v&&tn(v),b.stop(),g?(g.flags|=8,Ae(I,d,u,f)):I&&(I.transition=d.vnode.transition,Ae(I,d,u,f)),y&&me(y,u);const j=()=>{d.isUnmounted=!0};j.flags=16,me(j,u)},jr=(d,u,f,v=!1,b=!1,g=0)=>{for(let I=g;I<d.length;I++)Ae(d[I],u,f,v,b)},Yr=d=>{if(d.shapeFlag&6)return Yr(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const u=k(d.anchor||d.el),f=u&&u[fi];return f?k(f):u},ka=(d,u,f)=>{const v=d&&u._vnode?void 0:d&&d.component?d.component.uid:so();li(()=>{d==null?u._vnode&&Ae(u._vnode,null,null,!0):x(u._vnode||null,d,u,null,null,null,f),u._vnode=d},v)},Vr={p:x,um:Ae,m:dr,r:ga,mt:jn,mc:ue,pc:W,pbc:E,n:Yr,o:e};return{render:ka,hydrate:void 0,createApp:Ci(ka)}}function zn({type:e,props:r},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&r&&r.encoding&&r.encoding.includes("html")?void 0:n}function cr({effect:e,job:r},n){n?(e.flags|=32,r.flags|=4):(e.flags&=-33,r.flags&=-5)}function Zi(e,r){return(!e||e&&!e.pendingBranch)&&r&&!r.persisted}function ss(e,r,n=!1){const a=e.children,t=r.children;if(S(a)&&S(t))for(let s=0;s<a.length;s++){const i=a[s];let o=t[s];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=t[s]=Le(t[s]),o.el=i.el),!n&&o.patchFlag!==-2&&ss(i,o)),o.type===qn&&(o.patchFlag===-1&&(o=t[s]=Le(o)),o.el=i.el),o.type===on&&(o=t[s]=Le(o),o.el=i.el,o.anchor=i.anchor),o.type===Se&&!o.el&&(o.el=i.el)}}function Yi(e){const r=e.slice(),n=[0];let a,t,s,i,o;const l=e.length;for(a=0;a<l;a++){const h=e[a];if(h!==0){if(t=n[n.length-1],e[t]<h){r[a]=t,n.push(a);continue}for(s=0,i=n.length-1;s<i;)o=s+i>>1,e[n[o]]<h?s=o+1:i=o;h<e[n[s]]&&(s>0&&(r[a]=n[s-1]),n[s]=a)}}for(s=n.length,i=n[s-1];s-- >0;)n[s]=i,i=r[i];return n}function is(e){const r=e.subTree.component;if(r)return r.asyncDep&&!r.asyncResolved?r:is(r)}function Oa(e){if(e)for(let r=0;r<e.length;r++)e[r].flags|=8}function Lr(e){if(e.placeholder)return e.placeholder;const r=e.component;if(r)return Lr(r.subTree);const n=e.suspense;return n&&n.activeBranch?Lr(n.activeBranch):null}const os=e=>e.__isSuspense,Xi=Symbol("_deferredEnter");function eo(e,r){r&&r.pendingBranch?S(e)?r.effects.push(...e):r.effects.push(e):oi(e)}const de=Symbol.for("v-fgt"),qn=Symbol.for("v-txt"),Se=Symbol.for("v-cmt"),on=Symbol.for("v-stc"),br=[];let ve=null;function le(e=!1){br.push(ve=e?null:[])}function ls(){br.pop(),ve=br[br.length-1]||null}let Fr=1;function Na(e,r=!1){Fr+=e,e<0&&ve&&r&&(ve.hasOnce=!0)}function ds(e){return e.dynamicChildren=Fr>0?ve||mr:null,ls(),Fr>0&&ve&&ve.push(e),e}function pe(e,r,n,a,t,s){return ds(q(e,r,n,a,t,s,!0))}function us(e,r,n,a,t){return ds(Ye(e,r,n,a,t,!0))}function ba(e){return e?e.__v_isVNode===!0:!1}function _r(e,r){return e.type===r.type&&e.key===r.key}const cs=({key:e})=>e??null,ln=({ref:e,ref_key:r,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?ee(e)||oe(e)||H(e)?{i:Ie,r:e,k:r,f:!!n}:e:null);function q(e,r=null,n=null,a=0,t=null,s=e===de?0:1,i=!1,o=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:r,key:r&&cs(r),ref:r&&ln(r),scopeId:zt,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:a,dynamicProps:t,dynamicChildren:null,appContext:null,ctx:Ie};return o?(fn(l,n),s&128&&e.normalize(l)):n&&(l.shapeFlag|=ee(n)?8:16),Fr>0&&!i&&ve&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&ve.push(l),l}const Ye=ro;function ro(e,r=null,n=null,a=0,t=null,s=!1){if((!e||e===Vi)&&(e=Se),ba(e)){const o=Ar(e,r,!0);if(n&&fn(o,n),Fr>0&&!s&&ve){const l=o.shapeFlag&6?ve.indexOf(e):-1;l>-1?ve[l]=o:ve.push(o)}return o.patchFlag=-2,o}if(mo(e)&&(e=e.__vccOpts),r){r=no(r);let{class:o,style:l}=r;o&&!ee(o)&&(r.class=yr(o)),G(l)&&(ua(l)&&!S(l)&&(l=te({},l)),r.style=Or(l))}const i=ee(e)?1:os(e)?128:In(e)?64:G(e)?4:H(e)?2:0;return q(e,r,n,a,t,i,s,!0)}function no(e){return e?ua(e)?te({},e):Xt(e)?te({},e[bs]||e):e:null}function Ar(e,r,n=!1,a=!1){const{props:t,ref:s,patchFlag:i,children:o,transition:l}=e,h=r?ao(t||{},r):t,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:h,key:h&&cs(h),ref:r&&r.ref?n&&s?S(s)?s.concat(ln(r)):[s,ln(r)]:ln(r):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:o,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:r&&e.type!==de?i===-1?16:i|16:i,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Ar(e.ssContent),ssFallback:e.ssFallback&&Ar(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&a&&Cr(c,l.clone(c)),c}function tr(e=" ",r=0){return Ye(qn,null,e,r)}function wr(e="",r=!1){return r?(le(),us(Se,null,e)):Ye(Se,null,e)}function Ee(e){return e==null||typeof e=="boolean"?Ye(Se):S(e)?Ye(de,null,e.slice()):ba(e)?Le(e):Ye(qn,null,String(e))}function Le(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Ar(e)}function fn(e,r){let n=0;const{shapeFlag:a}=e;if(r==null)r=null;else if(S(r))n=16;else if(typeof r=="object")if(a&65){const t=r.default;t&&(t._c&&(t._d=!1),fn(e,t()),t._c&&(t._d=!0));return}else{n=32;const t=r._;!t&&!Xt(r)?r._ctx=Ie:t===3&&Ie&&(Ie.slots._===1?r._=1:(r._=2,e.patchFlag|=1024))}else if(H(r)){if(a&65){fn(e,{default:r});return}r={default:r,_ctx:Ie},n=32}else r=String(r),a&64?(n=16,r=[tr(r)]):n=8;e.children=r,e.shapeFlag|=n}function ao(...e){const r={};for(let n=0;n<e.length;n++){const a=e[n];for(const t in a)if(t==="class")r.class!==a.class&&(r.class=yr([r.class,a.class]));else if(t==="style")r.style=Or([r.style,a.style]);else if(pn(t)){const s=r[t],i=a[t];i&&s!==i&&!(S(s)&&s.includes(i))?r[t]=s?[].concat(s,i):i:i==null&&s==null&&!gn(t)&&(r[t]=i)}else t!==""&&(r[t]=a[t])}return r}function Ke(e,r,n,a=null){Be(e,r,7,[n,a])}const to=$t();let hs=0;function so(){return hs}function io(e,r,n){const a=e.type,t=(r?r.appContext:e.appContext)||to,s={uid:hs++,vnode:e,type:a,parent:r,appContext:t,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ht(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:r?r.provides:Object.create(t.provides),ids:r?r.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:rs(a,t),emitsOptions:Ut(a,t),emit:null,emitted:null,propsDefaults:U,inheritAttrs:a.inheritAttrs,ctx:U,data:U,props:U,attrs:U,slots:U,refs:U,setupState:U,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=r?r.root:s,s.emit=Di.bind(null,s),e.ce&&e.ce(s),s}let be=null;const oo=()=>be||Ie;let bn,Qr;{const e=kn(),r=(n,a)=>{let t;return(t=e[n])||(t=e[n]=[]),t.push(a),s=>{t.length>1?t.forEach(i=>i(s)):t[0](s)}};bn=r("__VUE_INSTANCE_SETTERS__",n=>be=n),Qr=r("__VUE_SSR_SETTERS__",n=>Gr=n)}const Jr=e=>{const r=be;return bn(e),e.scope.on(),()=>{e.scope.off(),bn(r)}},Ra=()=>{be&&be.scope.off(),bn(null)};function ms(e){return e.vnode.shapeFlag&4}let Gr=!1;function lo(e,r=!1,n=!1){r&&Qr(r);const{props:a,children:t}=e.vnode,s=ms(e);Pi(e,a,s,r),$i(e,t,n||r);const i=s?uo(e,r):void 0;return r&&Qr(!1),i}function uo(e,r){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Mi);const{setup:a}=n;if(a){Fe();const t=e.setupContext=a.length>1?ho(e):null,s=Jr(e),i=Wr(a,e,0,[e.props,t]),o=tt(i);if(Qe(),s(),(o||e.sp)&&!Dr(e)&&Ot(e),o){if(i.then(Ra,Ra),r)return i.then(l=>{Qr(!0);try{Pa(e,l,r)}finally{Qr(!1)}}).catch(l=>{yn(l,e,0,void 0,!0),e.ssrRender=(h,c)=>c("<!---->")});e.asyncDep=i}else Pa(e,i)}else fs(e)}function Pa(e,r,n){H(r)?e.type.__ssrInlineRender?e.ssrRender=r:e.render=r:G(r)&&(e.setupState=_t(r)),fs(e)}function fs(e,r,n){const a=e.type;e.render||(e.render=a.render||Re);{const t=Jr(e);Fe();try{_i(e)}finally{Qe(),t()}}}const bs=Symbol(),co={get(e,r){return ie(e,"get",""),r===bs?e:e[r]}};function ho(e){const r=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,co),slots:e.slots,emit:e.emit,expose:r}}function xn(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(_t(Zs(e.exposed)),{get(r,n){if(n in r)return r[n];if(n in Er)return Er[n](e)},has(r,n){return n in r||n in Er}})):e.proxy}function mo(e){return H(e)&&"__vccOpts"in e}const Ce=(e,r)=>ni(e,r,Gr),fo="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Yn;const Fa=typeof window<"u"&&window.trustedTypes;if(Fa)try{Yn=Fa.createPolicy("vue",{createHTML:e=>e})}catch{}const ps=Yn?e=>Yn.createHTML(e):e=>e,bo="http://www.w3.org/2000/svg",po="http://www.w3.org/1998/Math/MathML",Ue=typeof document<"u"?document:null,Qa=Ue&&Ue.createElement("template"),go={insert:(e,r,n)=>{r.insertBefore(e,n||null)},remove:e=>{const r=e.parentNode;r&&r.removeChild(e)},createElement:(e,r,n,a)=>{const t=r==="svg"?Ue.createElementNS(bo,e):r==="mathml"?Ue.createElementNS(po,e):n?Ue.createElement(e,{is:n}):Ue.createElement(e);return e==="select"&&a&&a.multiple!=null&&t.setAttribute("multiple",a.multiple),t},createText:e=>Ue.createTextNode(e),createComment:e=>Ue.createComment(e),setText:(e,r)=>{e.nodeValue=r},setElementText:(e,r)=>{e.textContent=r},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ue.querySelector(e),setScopeId(e,r){e.setAttribute(r,"")},insertStaticContent(e,r,n,a,t,s){const i=n?n.previousSibling:r.lastChild;if(t&&(t===s||t.nextSibling))for(;r.insertBefore(t.cloneNode(!0),n),!(t===s||!(t=t.nextSibling)););else{Qa.innerHTML=ps(a==="svg"?`<svg>${e}</svg>`:a==="mathml"?`<math>${e}</math>`:e);const o=Qa.content;if(a==="svg"||a==="mathml"){const l=o.firstChild;for(;l.firstChild;)o.appendChild(l.firstChild);o.removeChild(l)}r.insertBefore(o,n)}return[i?i.nextSibling:r.firstChild,n?n.previousSibling:r.lastChild]}},vo=Symbol("_vtc");function ko(e,r,n){const a=e[vo];a&&(r=(r?[r,...a]:[...a]).join(" ")),r==null?e.removeAttribute("class"):n?e.setAttribute("class",r):e.className=r}const Ga=Symbol("_vod"),wo=Symbol("_vsh"),yo=Symbol(""),Io=/(?:^|;)\s*display\s*:/;function Ao(e,r,n){const a=e.style,t=ee(n);let s=!1;if(n&&!t){if(r)if(ee(r))for(const i of r.split(";")){const o=i.slice(0,i.indexOf(":")).trim();n[o]==null&&Sr(a,o,"")}else for(const i in r)n[i]==null&&Sr(a,i,"");for(const i in n){i==="display"&&(s=!0);const o=n[i];o!=null?xo(e,i,!ee(r)&&r?r[i]:void 0,o)||Sr(a,i,o):Sr(a,i,"")}}else if(t){if(r!==n){const i=a[yo];i&&(n+=";"+i),a.cssText=n,s=Io.test(n)}}else r&&e.removeAttribute("style");Ga in e&&((!t||r!==n)&&(e[Ga]=s?a.display:""),e[wo]&&(a.display="none"))}const nn=/\s*!important$/;function Sr(e,r,n){if(S(n))n.forEach(a=>Sr(e,r,a));else if(n==null&&(n=""),r.startsWith("--"))nn.test(n)?e.setProperty(r,n.replace(nn,""),"important"):e.setProperty(r,n);else{const a=qo(e,r);nn.test(n)?e.setProperty(pr(a),n.replace(nn,""),"important"):e[a]=n}}const $a=["Webkit","Moz","ms"],Dn={};function qo(e,r){const n=Dn[r];if(n)return n;let a=Ve(r);if(a!=="filter"&&a in e)return Dn[r]=a;a=ot(a);for(let t=0;t<$a.length;t++){const s=$a[t]+a;if(s in e)return Dn[r]=s}return r}function xo(e,r,n,a){return e.tagName==="TEXTAREA"&&(r==="width"||r==="height")&&ee(a)&&n===a}const Ua="http://www.w3.org/1999/xlink";function Wa(e,r,n,a,t,s=_s(r)){a&&r.startsWith("xlink:")?n==null?e.removeAttributeNS(Ua,r.slice(6,r.length)):e.setAttributeNS(Ua,r,n):n==null||s&&!dt(n)?e.removeAttribute(r):e.setAttribute(r,s?"":Pe(n)?String(n):n)}function Ja(e,r,n,a,t){if(r==="innerHTML"||r==="textContent"){n!=null&&(e[r]=r==="innerHTML"?ps(n):n);return}const s=e.tagName;if(r==="value"&&s!=="PROGRESS"&&!s.includes("-")){const o=s==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(o!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(r),e._value=n;return}let i=!1;if(n===""||n==null){const o=typeof e[r];o==="boolean"?n=dt(n):n==null&&o==="string"?(n="",i=!0):o==="number"&&(n=0,i=!0)}try{e[r]=n}catch{}i&&e.removeAttribute(t||r)}function ar(e,r,n,a){e.addEventListener(r,n,a)}function jo(e,r,n,a){e.removeEventListener(r,n,a)}const Za=Symbol("_vei");function Vo(e,r,n,a,t=null){const s=e[Za]||(e[Za]={}),i=s[r];if(a&&i)i.value=a;else{const[o,l]=Bo(r);if(a){const h=s[r]=Ho(a,t);ar(e,o,h,l)}else i&&(jo(e,o,i,l),s[r]=void 0)}}const Mo=/(Once|Passive|Capture)$/,_o=/^on:?(?:Once|Passive|Capture)$/;function Bo(e){let r,n;for(;(n=e.match(Mo))&&!_o.test(e);)r||(r={}),e=e.slice(0,e.length-n[1].length),r[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):pr(e.slice(2)),r]}let En=0;const So=Promise.resolve(),To=()=>En||(So.then(()=>En=0),En=Date.now());function Ho(e,r){const n=a=>{if(!a._vts)a._vts=Date.now();else if(a._vts<=n.attached)return;const t=n.value;if(S(t)){const s=a.stopImmediatePropagation;a.stopImmediatePropagation=()=>{s.call(a),a._stopped=!0};const i=t.slice(),o=[a];for(let l=0;l<i.length&&!a._stopped;l++){const h=i[l];h&&Be(h,r,5,o)}}else Be(t,r,5,[a])};return n.value=e,n.attached=To(),n}const Ya=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Ko=(e,r,n,a,t,s)=>{const i=t==="svg";r==="class"?ko(e,a,i):r==="style"?Ao(e,n,a):pn(r)?gn(r)||Vo(e,r,n,a,s):(r[0]==="."?(r=r.slice(1),!0):r[0]==="^"?(r=r.slice(1),!1):Co(e,r,a,i))?(Ja(e,r,a),!e.tagName.includes("-")&&(r==="value"||r==="checked"||r==="selected")&&Wa(e,r,a,i,s,r!=="value")):e._isVueCE&&(zo(e,r)||e._def.__asyncLoader&&(/[A-Z]/.test(r)||!ee(a)))?Ja(e,Ve(r),a,s,r):(r==="true-value"?e._trueValue=a:r==="false-value"&&(e._falseValue=a),Wa(e,r,a,i))};function Co(e,r,n,a){if(a)return!!(r==="innerHTML"||r==="textContent"||r in e&&Ya(r)&&H(n));if(r==="spellcheck"||r==="draggable"||r==="translate"||r==="autocorrect"||r==="sandbox"&&e.tagName==="IFRAME"||r==="form"||r==="list"&&e.tagName==="INPUT"||r==="type"&&e.tagName==="TEXTAREA")return!1;if(r==="width"||r==="height"){const t=e.tagName;if(t==="IMG"||t==="VIDEO"||t==="CANVAS"||t==="SOURCE")return!1}return Ya(r)&&ee(n)?!1:r in e}function zo(e,r){const n=e._def.props;if(!n)return!1;const a=Ve(r);return Array.isArray(n)?n.some(t=>Ve(t)===a):Object.keys(n).some(t=>Ve(t)===a)}const qr=e=>{const r=e.props["onUpdate:modelValue"]||!1;return S(r)?n=>tn(r,n):r};function Do(e){e.target.composing=!0}function Xa(e){const r=e.target;r.composing&&(r.composing=!1,r.dispatchEvent(new Event("input")))}const Ne=Symbol("_assign"),an=Symbol("_initialValue");function Ln(e,r,n){return r&&(e=e.trim()),n&&(e=Ur(e)),e}const Eo={created(e,{modifiers:{lazy:r,trim:n,number:a}},t){e.parentNode&&(e.type==="text"?e[an]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[an]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Ne]=qr(t);const s=a||t.props&&t.props.type==="number";ar(e,r?"change":"input",i=>{i.target.composing||e[Ne](Ln(e.value,n,s))}),(n||s)&&ar(e,"change",()=>{e.value=Ln(e.value,n,s)}),r||(ar(e,"compositionstart",Do),ar(e,"compositionend",Xa),ar(e,"change",Xa))},mounted(e,{value:r,modifiers:{trim:n,number:a}}){const t=r??"",s=e[an];delete e[an],s!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==s?e[Ne](Ln(e.value,n,a)):e.value=t},beforeUpdate(e,{value:r,oldValue:n,modifiers:{lazy:a,trim:t,number:s}},i){if(e[Ne]=qr(i),e.composing)return;const o=(s||e.type==="number")&&!/^0\d/.test(e.value)?Ur(e.value):e.value,l=r??"";if(o===l)return;const h=e.getRootNode();(h instanceof Document||h instanceof ShadowRoot)&&h.activeElement===e&&e.type!=="range"&&(a&&r===n||t&&e.value.trim()===l)||(e.value=l)}},Lo={deep:!0,created(e,r,n){e[Ne]=qr(n),ar(e,"change",()=>{const a=e._modelValue,t=$r(e),s=e.checked,i=e[Ne];if(S(a)){const o=na(a,t),l=o!==-1;if(s&&!l)i(a.concat(t));else if(!s&&l){const h=[...a];h.splice(o,1),i(h)}}else if(Xe(a)){const o=new Set(a);s?o.add(t):o.delete(t),i(o)}else i(gs(e,s))})},mounted:et,beforeUpdate(e,r,n){e[Ne]=qr(n),et(e,r,n)}};function et(e,{value:r,oldValue:n},a){e._modelValue=r;let t;if(S(r))t=na(r,a.props.value)>-1;else if(Xe(r))t=r.has(a.props.value);else{if(r===n)return;t=er(r,gs(e,!0))}e.checked!==t&&(e.checked=t)}const Oo={deep:!0,created(e,{value:r,modifiers:{number:n}},a){e._modelValue=r,ar(e,"change",()=>{const t=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?Ur($r(l)):$r(l)),s=e.multiple,i=s?Xe(e._modelValue)?new Set(t):t:t[0],o=e._pendingValue=[s,s?S(i)?t.slice():t:i];try{e[Ne](i)}finally{St(()=>{e._pendingValue===o&&(e._pendingValue=void 0)})}}),e[Ne]=qr(a)},mounted(e,{value:r,modifiers:{number:n}}){rt(e,r,n)},beforeUpdate(e,{value:r},n){e._modelValue=r,e[Ne]=qr(n)},updated(e,{value:r,modifiers:{number:n}}){const a=e._pendingValue;e._pendingValue=void 0,(!a||a[0]!==e.multiple||!No(r,a[1],a[0]))&&rt(e,r,n)}};function No(e,r,n){if(!n||S(e))return er(e,r);if(Xe(e)){if(e.size!==r.length)return!1;for(const a of r)if(!e.has(a))return!1;return!0}return!1}function rt(e,r,n=!1){const a=e.multiple,t=S(r);if(!(a&&!t&&!Xe(r))){for(let s=0,i=e.options.length;s<i;s++){const o=e.options[s],l=$r(o);if(a)if(t){const h=typeof l;h==="string"||h==="number"?o.selected=r.some(c=>String(c)===String(l)):o.selected=na(r,l)>-1}else o.selected=r.has(l)||n&&typeof l=="string"&&r.has(Ur(l));else if(er($r(o),r)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!a&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function $r(e){return"_value"in e?e._value:e.value}function gs(e,r){const n=r?"_trueValue":"_falseValue";return n in e?e[n]:r}const Ro=te({patchProp:Ko},go);let nt;function Po(){return nt||(nt=Wi(Ro))}const Fo=((...e)=>{const r=Po().createApp(...e),{mount:n}=r;return r.mount=a=>{const t=Go(a);if(!t)return;const s=r._component;!H(s)&&!s.render&&!s.template&&(s.template=t.innerHTML),t.nodeType===1&&(t.textContent="");const i=n(t,!1,Qo(t));return t instanceof Element&&(t.removeAttribute("v-cloak"),t.setAttribute("data-v-app","")),i},r});function Qo(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Go(e){return ee(e)?document.querySelector(e):e}const $o=`Page,Word,Arabic Transcription,Part of Speech,Arabic Meaning,English Meaning,Arabic Equivalent\r
6,abū-kalb,أَبُوكَلْب,s.,تالر يحمل صورة إمبراطور غير ماريا تيريزا,thaler with portrait of an emperor other than Maria Theresa,ابو كلب\r
6,abú-nā,أَبُنَا,s.,أسقف، بطريرك,"bishop, patriarch",\r
6,ab-bét / abēt,أَبْبِت / أَبِيت,interj.,صرخة استغاثة طلبًا للعدل إلى الملك أو الحاكم,cry appealing for justice to the king or governor,\r
6,abbét yi,أَبْبِت يِ,v. phrase,أن يقول abbét، يستغيث طلبًا للعدل,"to say abbét, appeal for justice",\r
6,Abbí,أَبْبِ,nom. propr. m.,اسم علم (رجل),proper name (man),\r
6,"ib, eb",إِب إِب,v. 1,أن ينفخ، ينفخ في جلد/قربة، ينفخ خديه,"to blow, inflate a skin/bag, puff out the cheeks",\r
6,ib-is,إِبِس,v. III 2,أن يجعل يُنفخ,to have inflated,\r
6,ib-t,إِبْت,v. IV 1,أن يُنفخ / ينتفخ,to be inflated / puffed up,\r
6,ibī,إِبِي,v. 1 (unused),جذر: الشفاء (انظر المشتقات),root: heal (see derivatives),عفا\r
6,ibī-s,إِبِيس,v. III A 1,أن يشفي، يجعل صحيحًا,"to heal, make healthy",\r
6,ibī-r,إِبِير,v. IV A 1,أن يتعافى، يصبح صحيحًا,"to recover, become healthy",\r
6,ibīrnā,إِبِيرْنَا,inf. / s.,الشفاء، التعافي,"healing, recovery",\r
6,ibī-r-d,إِبِيرْد,v. IV B,أن يجعل يتعافى (= يشفي),to make recover (= heal),\r
6,ibī-r-s,إِبِيرْس,v. V D 2,أن يُشفى,to be healed,\r
6,obā (plur. ōb),أُبَا,s.,نوع شجرة ذات ثمار صالحة للأكل,tree species with edible fruits,\r
6,óbā búsā,أُبَا بُسَا,s.,نوع شجرة آخر من الجنس نفسه، من البيثيريات,"another tree species of same genus, a bitheriacea",\r
6,Obé,أُبِ,nom. prop. m.,أوبيه، مغتصب حبشي,"Ubie, Abyssinian usurper",\r
6,abad / abābad,أَبَد / أَبَابَد,v. I,أن يسعى وراء الثروة؛ يقنع الناس,to strive after wealth; persuade the people,\r
6,abadá,أَبَدَ,adv.,أبدًا، قطّ (نادر),"never, not ever (rare)",\r
7,abbad,أَبْبَد,v. 1,أن يحبس، يغلق، يسدّ (ضد bid، يفتح),"to lock in, shut, close (opp. bid, open)",\r
7,abbádnā,أَبْبَدْنَا,inf. / s.,الإغلاق؛ إغلاق، باب,"closing; closure, door",\r
7,abbadántā,أَبْبَدَنْتَا,nom. ag.,بوّاب، حارس باب,"doorkeeper, porter",\r
7,abbad-īs,أَبْبَدِيس,v. III A 2,أن يجعل يُغلق / يُحبس,to have shut / locked in,\r
7,abbad-s,أَبْبَدْس,v. V A 1,أن يُغلق؛ يحبس نفسه,to be shut; shut oneself in,\r
7,abdá (plur. ábdet),أَبْدَ,s.,شجرة يُستخدم خشبها العطري لحمّام الدخان للنساء؛ جذر حلو تحفره الخنازير البرية,tree whose fragrant wood is used for women's smoke-bath; sweet root dug up by wild pigs,\r
7,abájā,أَبَيَا,adv.,لا، أبدًا، عبثًا تمامًا,"no, never, quite in vain",\r
7,"abūkīkírā, abūkīkī",أَبُوكِيكِرَا أَبُوكِيكِي,s.,هدهد,hoopoe,\r
7,"ablú, ablú-rā (plur. aflút)",أَبْلُ أَبْلُرَا,s.,خيمة حصير بدوية، خيمة من الحصير (hammár لدى الحدارب في بركة),"Bedouin mat tent, tent of mats (hammár of Hadareb in Barka)",\r
7,"ebálā, ibálā, 'ibálā (plur. efál, ifál, 'ifál)",إِبَلَا إِبَلَا ءِبَلَا,s.,وعاء كبير منسوج من سعف النخل، يُستخدم مكيالًا للحبوب,"large vessel woven of palm branches, used as grain measure",قاس\r
7,"obal, 'óbal (sing. ōbalá)",أُبَل ءُبَل,s. coll.,طرفاء (أثل),tamarisk,اثل\r
7,ablal,أَبْلَل,v. 1,أن يلفّ معًا,to wrap up together,\r
7,"abaluw, abalû (sing. abaluwá)",أَبَلُو أَبَلُو,s. coll.,نوع نبات، ريحان بري (ocymum)، مردقوش بري,"plant species, an ocymum, wild marjoram",\r
7,abín (plur. afín),أَبِن,s.,غريب، أجنبي؛ ضيف؛ متسوّل,"stranger, foreigner; guest; beggar",\r
8,abin-d,أَبِنْد,v. denom. III A 3,أن يستقبل ضيفًا، يمنح الضيافة,"to receive as guest, grant hospitality",\r
8,abin-d-īs,أَبِنْدِيس,v. III B 3,أن يجعل شخصًا يُستقبل ضيفًا / يُنزَل,to have someone received as guest / lodged,\r
8,abin-t,أَبِنْت,v. IV A 1,١) أن ينزل ضيفًا، يطلب الضيافة ٢) أن يتجوّل متسوّلًا من بيت إلى بيت,"1) lodge as guest, claim hospitality 2) peddle, go begging house to house",\r
8,abintáux,أَبِنْتَأُخ,part. pres.,متشرّد متسوّل,begging vagrant,\r
8,abintíux,أَبِنْتِأُخ,part. perf.,من طالب بحق الضيافة,one who has claimed guest-right,\r
8,abintántā,أَبِنْتَنْتَا,nom. ag.,متسوّل محترف,professional beggar,\r
8,abúnā,أَبُنَا,s.,أسقف,bishop,\r
8,abúnkǔl (sing. abunkǔlá),أَبُنْكُل,s. coll.,شجرة ذات ثمار لزجة حلوة صالحة للأكل تسبب حكّة في الحلق، قرصية (Cordia quercifolia؟)؛ «توت التفاح»,"tree with edible slimy-sweet fruits causing scratching in throat, a cordia (Cordia quercifolia?); 'apple-berry'",هبة\r
8,"abar, aber",أَبَر أَبِر,v. 1,أن يكون / يصبح نحيفًا، هزيلًا,"to be / become lean, thin",\r
8,abír (plur. afít),أَبِر,s.,كيس جلدي كبير للحبوب,large leather sack for grain,\r
8,abír sunkǔá,أَبِر سُنْكُأَ,s. phrase,حبل لربط الكيس,cord for tying the sack,\r
8,abír ab,أَبِر أَب,s. phrase,فتحة الكيس,opening of the sack,\r
9,ibrá (plur. ibír),إِبْرَ,s.,إوزّة,goose,\r
9,abrá y,أَبْرَ ي,v. 1,أن يغفر,to forgive,\r
9,"abrahé, abrehé",أَبْرَهِ أَبْرِهِ,n. pr. m.,١) ابن سوقينا بن غابري-تارقيه؛ ذريته ٢) قبيلة تيغرية في منسا,1) son of Soquina son of Gabre-Tarqé; his descendants 2) a Tigre tribe in Mensa,\r
9,abrak,أَبْرَك,v. 1,أن يقع على ركبتيه,to fall on the knees,\r
9,abray / abrá y,أَبْرَي / أَبْرَ ي,v. 1,أن يغفر,to forgive,\r
9,abráynā,أَبْرَيْنَا,nom. act.,المغفرة,forgiveness,\r
9,abray-d,أَبْرَيْد,v. III A 3,أن ينال المغفرة,to obtain forgiveness,\r
9,abray-s,أَبْرَيْس,v. V A 1,أن يُغفر له,to be forgiven,\r
9,abšír,أَبْشِر,interj.,تشجّع!,courage!,\r
9,abét / abbét,أَبِت / أَبْبِت,interj.,صرخة استغاثة طلبًا للعدل إلى الملك,cry appealing for justice to the king,\r
9,ibt,إِبْت,s.,هدية، عطية (في أسماء الأعلام فقط),"gift, present (only in proper names)",\r
9,ibtés,إِبْتِس,nom. pr. m.,جدّ الحباب؛ قبيلة إبتيش,ancestor of the Habab; tribe Ibtes,\r
9,ibtóy,إِبْتُي,nom. pr. m.,ابن غابري-تارقيه، مؤسس كرن؛ قبيلة إبتوي,"son of Gabre-Tarqe, founder of Keren; tribe Ibtoy",\r
9,ibtí-māryám,إِبْتِمَارْيَم,nom. pr.,من الحباب؛ ذريته قبيلة إبتي-مريم,a Habab; his descendants the Ibti-Maryam tribe,\r
9,abataná (plur. abatán),أَبَتَنَ,s.,نوع نبات، Ocymum suave,"plant species, Ocymum suave",\r
10,"abaw, abbaw",أَبَو أَبْبَو,v. 1,أن يبخّر / يدخّن (العظام، وعاء الحليب),"to fumigate / smoke (bones, milk vessel)",\r
10,abbaûná,أَبْبَأُونَ,inf.,التبخير,fumigating,\r
10,"abbuwá, ebbuwá",أَبْبُوَ إِبْبُوَ,s.,١) مادة بخور، عطر، دخان ٢) حليب مدخّن,"1) incense material, fragrance, smoke 2) smoked milk",\r
10,abaw-īs,أَبَوِيس,v. III A 2,أن يجعل يُبخَّر,to have fumigated,\r
10,"abaû-s, abô-s",أَبَأُوس أَبُوس,v. V A 1,أن يُبخَّر,to be fumigated,\r
10,abáy (plur. afáyt),أَبَي,s.,عدو,enemy,\r
10,"abáy-ux (fem. -rī, plur. -ū)",أَبَيُخ,adj.,عدائي,hostile,\r
10,abay-t,أَبَيْت,v. denom. IV A 1,أن يكون عدائيًا، يكره,"to be hostile, hate",\r
10,abay-t-is,أَبَيْتِس,v. IV B 1,أن يغرس العداوة ضد شخص,to instil hostility against someone,\r
10,abáyrux,أَبَيْرُخ,nom. pr. loci,اسم مكان («المنتمي إلى العدو»),place name ('belonging to the enemy'),\r
10,abaytigāqā,أَبَيْتِجَاقَا,nom. pr. loci,أرض عند منبع داعري، وادٍ بين لالامبا الشرقية وتل قلعة كرن («كهف العدو»),"terrain at source of Da'ari, valley between eastern Lalamba and fortress hill of Keren ('enemy cave')",\r
10,"ad I, 'ad",أَد إِ ءَد,s.,١) قبيلة، عشيرة ٢) عادة، عُرف، تربية / آداب,"1) tribe, clan 2) custom, usage, education / manners",عادة\r
11,ad-'amát,أَدْءَمَت,s.,عادة، آداب، تربية,"custom, manners, education",\r
11,ad-'amát ar'igáux,أَدْءَمَت أَرْءِجَأُخ,s. phrase,شخص غير مهذّب,an uneducated person,\r
11,ad-'abrahé; ad-'adíuq; ad-'afá; ad-'akalóm; ad-'alī-bakít; ad-damát; ad-gáyim; ad-káleb; addī-jahánnis; addī-qǔánsī,أَدْءَبْرَهِ أَدْءَدِأُق أَدْءَفَ أَدْءَكَلُم أَدْءَلِيبَكِت أَدْدَمَت أَدْجَيِم أَدْكَلِب أَدْدِييَهَنْنِس أَدْدِيقُأَنْسِي,nom. pr. loci / tribes,أسماء أماكن وقبائل مركّبة مع ad-,place and tribe names compounded with ad-,\r
11,ad II,أَد إِإِ,v. 1,أن يأخذ,to take,\r
11,ad-īs,أَدِيس,v. III A 2,أن يجعل يُؤخذ / يُقبض عليه,to have taken / seized,\r
11,ad-s,أَدْس,v. V A 1,أن يُؤخذ، يُعتقل، يُأسر,"to be taken, arrested, captured",\r
11,ad-s-iṅ,أَدْسِ,v. VI A 1,أن يأخذ بعضهم من بعض,to take from one another mutually,\r
11,adé / ādé,أَدِ / أَادِ,voc.,يا أمّي! (مخاطبة الأطفال للأم),O mother! (children addressing mother),\r
11,id I (plur. idíd),إِد إِ,s.,باب بوصفه إغلاقًا / مصراع (ضد dan'ab، فتحة الباب),"door as closure / shutter (opp. dan'ab, doorway opening)",\r
11,id II,إِد إِإِ,v. 1,أن يذبل، يجفّ، يكون جافًا / قاحلًا,"to wither, dry up, be dry / parched",\r
12,idná,إِدْنَ,inf.,الجفاف,drying up,\r
12,īd,إِيد,nom. abst.,جفاف، قحط,"drought, dryness",\r
12,idāux,إِدَاأُخ,relat. / adj.,جاف، قاحل,"dry, parched",\r
12,īd-īs,إِيدِيس,v. III A 2,أن يجعل يجفّ,to let dry,\r
12,iddá y,إِدْدَ ي,v. 1,أن ينادي (الكلب),to call (the dog),\r
12,adab I,أَدَب إِ,s.,حسن الأدب، تهذيب,"fine manners, politeness",أدب\r
12,"ádab-ux (fem. adab-rī, plur. -û)",أَدَبُخ,adj.,مهذّب، حسن الأدب,"polite, of fine manners",\r
12,adábnār,أَدَبْنَار,nom.,تهذيب، رقيّ الأسلوب,"politeness, fine tone",\r
12,adab-d,أَدَبْد,v. denom. III A 3,أن يرشد إلى التهذيب، يعلّم حسن الأدب,"to guide to politeness, teach fine manners",\r
12,adab-d-īs,أَدَبْدِيس,v. III B 3,أن يجعل (الأطفال) يُربَّون تربية حسنة,to have (children) well brought up,\r
12,adab-ist,أَدَبِسْت,v. V A 2,أن يتلقى تربية حسنة,to receive a good upbringing,\r
12,"adab II, 'adab",أَدَب إِإِ ءَدَب,v. 1,أن يعذّب، ينكّل، يسيء المعاملة,"to torment, torture, mistreat",عذب\r
12,adáb,أَدَب,nom.,ألم، مشقّة؛ عداوة؛ إغواء، هلاك,"pain, trouble; enmity; temptation, ruin",\r
12,adab-īs,أَدَبِيس,v. III A 2,أن يجعل يُعذَّب,to have tormented,\r
12,adab-s,أَدَبْس,v. V A 1,أن يُعذَّب، يُعدَم,"to be tormented, executed",\r
12,"adad, addad",أَدَد أَدْدَد,v. 1,أن يأمر، يوصي,"to command, order",\r
12,addadírā,أَدْدَدِرَا,nom. ag.,وكيل، مدير,"steward, manager",\r
12,te'idád,تِءِدَد,nom. act.,أمر، وصية,"command, order",\r
12,te'idádux,تِءِدَدُخ,adj.,متعلق بالأمر,relating to the command,\r
12,addad-īs,أَدْدَدِيس,v. III A 3,أن يحصل على أمر,to obtain a command,\r
12,"addad-s, addas-s",أَدْدَدْس أَدْدَسْس,v. V A 1,أن يُؤمَر؛ يطيع,to be commanded; obey,\r
12,adag,أَدَج,v. 1,أن يأخذ بعيدًا,to take away,عشق\r
12,adag-īs,أَدَجِيس,v. III A 2,أن يدع يأخذ,to let take,\r
12,adag-s,أَدَجْس,v. V A 1,أن يُؤخذ,to be taken,\r
13,adágā (plur. adág),أَدَجَا,s.,سوق، بازار (غالبًا sūq),"market, bazaar (more often sūq)",\r
13,adíg,أَدِج,in pr. m.,في أسماء الرجال (حمار)؛ زوجة أديغ,in men's names (donkey); Adig's wife,\r
13,edeg,إِدِج,rad. inus.,جذر: الفرار (انظر المشتقات),root: flee (see derivatives),\r
13,edg-īs,إِدْجِيس,v. III A 2,أن يضع في الفرار، يخوّف فيبعد,"to put to flight, scare away",\r
13,edeg-s-is,إِدِجْسِس,v. III B 2,أن يجعل يُخوَّف فيُبعد / يُطرَد,to have scared away / driven off,\r
13,edg-ir,إِدْجِر,v. IV A 4,أن يفرّ,to flee,\r
13,edgirná,إِدْجِرْنَ,inf. / s.,الفرار؛ هروب,fleeing; flight,\r
13,edgrántā,إِدْجْرَنْتَا,nom. ag.,هارب، فارّ,fugitive,\r
13,"edgr-áux (fem. edgir-dárī, plur. edgraû)",إِدْجْرَأُخ,relat.,هارب / فارّ,fleeing / fugitive,\r
13,adagalá (plur. adagál),أَدَجَلَ,s.,نوع نبات صالح للأكل,an edible plant species,\r
13,addáhá,أَدْدَهَ,s.,الظهيرة، ذروة الشمس (الشمس في السمت),"midday, culmination point of the sun (sun at zenith)",\r
13,addáxō,أَدْدَخُو,s.,قرض,loan,\r
13,addāg-d,أَدْدَاجْد,v. III A 3,أن يقرض شيئًا لشخص,to lend something to someone,\r
13,addāg-d-īs,أَدْدَاجْدِيس,v. III B 3,أن يحمل شخصًا على إعطاء قرض,to induce someone to give a loan,\r
13,addāx-r,أَدْدَاخْر,v. IV A 3,أن يقترض، يأخذ قرضًا,"to borrow, take a loan",\r
13,addāxrántā,أَدْدَاخْرَنْتَا,nom. ag.,مدين، من يصنع الديون,"debtor, one who makes debts",\r
13,addāg-er-s,أَدْدَاجِرْس,v. V D 2,أن يُقرَض,to be lent out,\r
13,addāgersáux,أَدْدَاجِرْسَأُخ,relat.,مُقرَض,lent out,\r
13,adkámē,أَدْكَمِي,nom. pr.,ابن عقبيش,son of 'Oqbés,\r
14,adal,أَدَل,v. 1,أن يوزّع,to distribute,\r
14,adlal,أَدْلَل,v. 1,أن يعلن علنًا، ينشر,"to proclaim publicly, publish",\r
14,adam I,أَدَم إِ,rad. inus.,أن يكون أحمر,to be red,\r
14,adím (plur. adáyim),أَدِم,s.,جلد بقري مدبوغ أحمر,red-tanned cowhide,\r
14,adám,أَدَم,nom. pr.,آدم، جدّ البشرية (يُستخدم أيضًا حواء),"Adam, ancestor of mankind (also Háwā used)",\r
14,addám,أَدْدَم,s. collect.,البشرية، الناس,"mankind, people",\r
14,addám-ir zegá,أَدْدَمِر زِجَ,s. phrase,لحم بشري,human flesh,\r
14,addám balá'ī,أَدْدَم بَلَءِي,s. phrase,آكل لحوم البشر,"man-eater, cannibal",\r
14,addāmī́n-d uqrá / addám uqrá,أَدْدَامِينْد أُقْرَ / أَدْدَم أُقْرَ,s. phrase,ابن الإنسان؛ نبيل (ضد الأقنان/الخدم),son of man; nobleman (opp. serfs/servants),\r
14,adam II,أَدَم إِإِ,rad. inus.,أن يُرضي، يُشبع، يكون لطيفًا (الأحمر = جميل/لطيف),"to please, satisfy, be pleasant (red = beautiful/pleasant)",\r
14,eddimá,إِدْدِمَ,adj.,صالح للأكل (للثمار),edible (of fruits),\r
14,ad'amát,أَدْءَمَت,s.,عادة، تربية,"custom, education",\r
14,idámar,إِدَمَر,n. pr. loci,قرية الغابرو-قور على جبل داكا,village of the Gabru-qur on Mount Daka,\r
14,adan (?),أَدَن,rad. inus.,أن يكون عريضًا / واسعًا,to be broad / wide,\r
14,idān,إِدَان,v. 1,أن يوسّع؛ يكون / يصبح عريضًا، واسعًا؛ يُبارك بذرية كثيرة,"to widen; be / become broad, extensive; be blessed with many descendants",\r
14,idánnār,إِدَنْنَار,nom. abstr.,العرض، الاتساع,"breadth, width",\r
14,"idán-āux (fem. -dárī, plur. -aû)",إِدَنَاأُخ,relat. / adj.,عريض، واسع,"broad, wide",\r
15,idān (?),إِدَان,s.,صحراء؛ فضاء واسع (تتمة),desert; expanse (continuation),\r
15,idān-d,إِدَانْد,v. III A 3,يوسّع؛ يجعل عريضًا,widen; make broad,\r
15,idān-s,إِدَانْس,v. V A 1,أن يُوسَّع,be widened,\r
15,idín,إِدِن,s.,ذرية؛ قبيلة؛ نسب,descendants; tribe; lineage,\r
15,Adângŭal,أَدَانْجْأَل,s. coll.,فاصوليا (Rhynchosia senaarensis),beans (Rhynchosia senaarensis),\r
15,adângŭalá,أَدَانْجْأَلَ,s. sing.,حبة فاصوليا,bean,\r
15,Idúnyā,إِدُنْيَا,s.,الدنيا، العالم,the world,\r
15,Adará,أَدَرَ,s.,سيّد؛ مالك؛ صاحب,lord; owner; possessor,\r
15,árdat,أَرْدَت,pl.,أسياد؛ ملّاك,lords; owners,\r
15,y'adará / yādará,يْءَدَرَ / يَادَرَ,s.,سيّدي,my lord,\r
15,yinàdará,يِنَدَرَ,s.,سيّدنا,our lord,\r
15,intàdará,إِنْتَدَرَ,s.,سيّدكم,your (pl.) lord,\r
15,línen adará,لِنِن أَدَرَ,s.,ربّ البيت,master of the house,\r
15,kô adará,كُو أَدَرَ,s.,سيّد الأرض,lord of the land,\r
15,kidín adará,كِدِن أَدَرَ,s.,مالك الحقل,owner of the field,\r
15,was adará,وَس أَدَرَ,s.,مالك الأبقار,owner of the cows,\r
15,finṭirar adará,فِنْطِرَر أَدَرَ,s.,مالك الماعز,owner of the goats,\r
15,adaríuχ,أَدَرِأُخ,adj.,المنتمي إلى السيّد؛ المتعلق بالسيّد,belonging to the lord; concerning the lord,\r
16,tadará (plur. tadarát),تَدَرَ,s.,سيّدة، مالكة,"mistress, (female) owner",\r
16,edará,إِدَرَ,adv.,هناك (نادرًا ما يُستخدم بدل indará),there (rarely used for indará),\r
16,iddir,إِدْدِر,s.,خردل,mustard,\r
16,adárdē,أَدَرْدِي,n. pr. loci,بلدة الحدارب في بركة,town of the Hadareb in Barka,\r
16,idrís,إِدْرِس,n. pr. m.,إدريس؛ عشيرة إدريس في مغاره وعونا,Idris; clan of Idris in Magareh and 'Ona,\r
16,af,أَف,s.,فم، طرف / رأس مدبب,"mouth, tip / point",\r
16,af mirbi',أَف مِرْبِء,s. phrase,رأس الرمح,lance tip,\r
16,af'illé (plur. af'illé-t),أَفْءِلْلِ,s.,نوع عشب أرز تؤكل حبوبه كالحبوب؛ سلال رقيقة تُنسج من سيقانه الطويلة,rice-grass species whose grains are eaten like grain; fine baskets woven from long stalks,\r
16,af'ótā (plur. af'ót),أَفْءُتَا,s.,أفعى,viper,\r
16,afharóm,أَفْهَرُم,n. pr. loci,وادٍ حوضي بين داكا وماداكا وأومبا وفاياوغ، الحافة الشمالية الغربية لبوغوس,"basin valley between Daka, Madaka, Umba and Fayaug, NW edge of Bogos",\r
16,aftáh (singul. aftáhá),أَفْتَه,s. coll.,نبات شجيري، Plumbago zeylanica L.,"shrubby plant, Plumbago zeylanica L.",\r
16,afōṭaháy,أَفُوطَهَي,s.,ضوء الشمس، شعاع الشمس,"sunlight, sunbeam",عبّ، حبّ\r
17,aftar,أَفْتَر,v. 1,أن يعمل بجدّ، بنشاط,"to work diligently, busily",\r
17,"ag (plur. áġig, ákik)",أَج,s.,عمّ/خال، وتحديدًا أخو الأم,"uncle, specifically mother's brother",\r
17,ag ḵámā (?),أَج خَمَا,s.,عمّة/خالة، أخت العمّ/الخال,"aunt, uncle's sister",\r
17,"aġ-d-uχ (fem. -rī, plur. -û)",أَغْدُخ,adj.,المنتمي إلى العمّ/الخال,belonging to the uncle,\r
17,aġ,أَغ,v. 1,١) أن يكون، يوجد ٢) أن يصبح، يحدث، يقع,"1) to be, exist 2) to become, happen, occur",\r
17,aġnā,أَغْنَا,inf. / s.,الكينونة، الوجود,"being, existence",\r
17,aġá (plur. ak),أَغَ,s.,جلد، إهاب، جلد مدبوغ,"skin, hide, leather",\r
17,agedá,أَجِدَ,adv. / conj.,١) بالأحرى، على العكس، بل ٢) إلا، باستثناء,"1) rather, on the contrary, but 2) except, apart from",\r
17,"aġáadá (plur. áġkad, akúád)",أَغَأَدَ,s.,طائر يشبه عصفورنا,a bird like our sparrow,\r
17,egg-ir,إِجْجِر,v.,أن يفرّ,to flee,\r
17,eġáġā (plur. eġáġ),إِغَغَا,s.,بَرَد، جليد، ثلج,"hail, ice, snow",\r
17,agehal,أَجِهَل,v. 1,أن يجثم استعدادًا للانقضاض (الأسد),to crouch down in order to spring (lion),\r
17,agal,أَجَل,v. 1,أن يكفي، يكون كافيًا,"to suffice, be enough",\r
17,"agalé, ugalé",أَجَلِ أُجَلِ,pron. / s.,شخص معيّن، أحد ما,"a certain one, someone",\r
18,aggalá,أَجْجَلَ,n. pr. loci,مكان في حماسين,place in Hamasen,\r
18,aggaluχ,أَجْجَلُخ,adj.,من أغالا، معلّم مدرسة أغالا,"of Aggala, the schoolmaster of Aggala",\r
18,agam,أَجَم,v. 1,أن يكون منفّرًا / مزعجًا لشخص؛ يكون حزينًا، مغمومًا,"to be repulsive / disagreeable to someone; be sad, grieved",اصم\r
18,egtim,إِجْتِم,partic.,مكروه، منفّر، غريب,"hated, repulsive, strange",\r
18,"agám, egám (plur. akebám)",أَجَم إِجَم,s.,١) شوكة ٢) مخرز، يُستخدم لنسج حصير النخل,"1) thorn 2) awl, used for weaving palm mats",\r
18,egum-uχ,إِجُمُخ,adj.,شائك، مدبب,"thorny, pointed",\r
18,akekumá (indiv. akekumá-rā),أَكِكُمَ,s.,نبات صغير شائك يُستخدم خضارًا,small prickly plant used as vegetable,\r
18,agmáy y,أَجْمَي ي,v. 1,أن يكون غير مؤمن,to be unbelieving,\r
18,ogīná (plur. ukī́n),أُجِينَ,s.,امرأة، زوجة,"woman, wife",\r
18,ogīná kirdaux,أُجِينَ كِرْدَأُخ,n. pr. m.,اسم سيل («الذي يقتل المرأة»),name of a torrent ('who kills the woman'),\r
18,ukīná gilló-rā,أُكِينَ جِلْلُرَا,s.,كاحل,ankle,\r
18,"ejér (plur. ekil, ikil)",إِيِر,s.,أب,father,\r
18,ejér-d uġinā,إِيِرْد أُغِنَا,s. phrase,زوجة الأب، زوجة أبيه,"father's wife, stepmother",\r
18,ejerid dan,إِيِرِد دَن,s. phrase,أخو الأب، العمّ,"father's brother, paternal uncle",\r
19,ejeris kaû,إِيِرِس كَأُو,s. phrase,أقارب من جهة الأب,relatives on father's side,\r
19,"ejér-d-uχ (fem. ejer-d-rī, plur. ejer-d-û)",إِيِرْدُخ,adj.,المنتمي إلى الأب,belonging to the father,\r
19,"taġri, teġri (plur. takíl, taklíl)",تَغْرِ تِغْرِ,s.,أخت الأب، العمّة,"father's sister, paternal aunt",\r
19,egír (plur. ik),إِجِر,s.,شخص، رجل؛ (جمع) بعض، عدّة,"person, man; (plur.) some, several",\r
19,iká kaû,إِكَ كَأُو,s. phrase,مكان سكن، مكان الناس؛ مجازًا طبع، عادة، تربية,"dwelling-place, place of people; figuratively disposition, custom, education",\r
19,ek-kaû qǔrá,إِكْكَأُو قُرَ,s. phrase,طفل من بيت حسن,child from a good house,\r
19,egír-ik,إِجِرِك,pron.,كل واحد,each one,\r
19,egír-d-ik,إِجِرْدِك,pron.,لكل واحد,to each one,\r
19,"ik-d-uχ (fem. -rī, plur. -û)",إِكْدُخ,adj.,بشري (ضد إلهي),human (opp. divine),\r
19,egírġir,إِجِرْغِر,adv.,بعضهم بعضًا، تبادلًا,"mutually, one another",\r
19,"egirgír y, egirgír y",إِجِرْجِر ي إِجِرْجِر ي,v. 1,أن يكون منفعلًا / مضطربًا,to be excited / agitated,\r
19,aggar,أَجْجَر,v. 1,أن يفقد شيئًا,to lose something,اجر\r
19,aggardý (plur. aggár),أَجْجَرْد,s.,من فقد العائلة والأطفال والوالدين؛ وحيد، بلا عائلة,"one who has lost family, children, parents; single, without family",\r
19,aggar-īs,أَجْجَرِيس,v. III A 2,أن يجعل يختفي، يسرق، يستولي سرًّا,"to make disappear, steal, appropriate secretly",\r
19,aggar-s,أَجْجَرْس,v. V A 1,أن يُفقَد، يضيع,"to be lost, get lost",\r
19,aggár,أَجْجَر,s.,تابع، رفيق، صديق، تلميذ,"follower, companion, friend, pupil",\r
19,aggart-á (plur. -á),أَجْجَرْتَ,adj. / s.,صيّاد فيلة,elephant hunter,\r
19,aġúar I (plur. áġúat),أَغُأَر إِ,s.,١) رأس,1) head,\r
20,aġúar,أَغُأَر,s.,٢) ذات ٣) حضور ٤) قمّة، ذروة، جملون البيت,"2) self 3) presence 4) tip, summit, gable of house",\r
20,"aguardúχ, aġuardúχ (?)",أَجُأَرْدُخ أَغُأَرْدُخ,n. pr. m.,رجل مشهور من هجرة بوغوس، مؤسس مكان بالاسم نفسه قرب أنصبا (أيضًا ساهاي),"famous man from Bogos immigration, founder of place of same name near Ansaba (also Saháy)",\r
20,"aġúar II, aġar, ogar (sing. aġúdrā)",أَغُأَر إِإِ أَغَر أُجَر,s. coll.,روث بقري جاف (ضد الروث الطازج),dry cow dung (opp. fresh dung),\r
20,aġirámram,أَغِرَمْرَم,v. 1,أن يكون منزعجًا، غاضبًا، غير راغب,"to be annoyed, angry, unwilling",\r
20,agaá,أَجَأَ,n. pr. m.,شعب الأغاو,people of the Agau,\r
20,"aqab, 'aqab",أَقَب ءَقَب,v. 1,أن يكون ثقيلًا، شاقًّا، مزعجًا؛ يكون متعبًا,"to be heavy, laborious, troublesome; be tired",\r
20,aqabá,أَقَبَ,nom.,مشقّة، ضيق، كرب,"trouble, hardship, distress",\r
20,aqab-ná,أَقَبْنَ,nom. act.,مشقّة، ضيق,"trouble, hardship",\r
20,ay,أَي,interj.,صرخة لسوق الماشية,cry to drive cattle,\r
20,"ay y, aj y",أَي ي أَي ي,v. 1,أن يسوق الماشية (بصرخة ay),to drive cattle (with ay cry),\r
20,"ajá, ajá",أَيَ أَيَ,s. / adj.,جميل، رائع؛ صلاح، جمال,"beautiful, splendid; goodness, beauty",\r
20,ajá ḵárụχ-má (?),أَيَ خَرْخْمَ,phrase,كيف حالك؟ (حرفيًا: هل قضيت الليل حسنًا؟) — صباح الخير,how are you? (lit. did you spend the night well?) — good morning,\r
20,ajá ergụχ-má (?),أَيَ إِرْجْخْمَ,phrase,هل قضيت النهار حسنًا؟ — مساء الخير,did you spend the day well? — good evening,\r
20,ajá-mā,أَيَمَا,phrase,هل هذا جميل؟ (توبيخًا: انتظر فقط!),is that beautiful? (reproachful: just wait!),\r
20,ajá-wā,أَيَوَا,phrase,انتظر فقط!,wait only!,\r
21,ajab I / ajab-s,أَيَب إِ / أَيَبْس,v. 1 / V A 1,أن يتعجّب، يندهش,"to wonder, be astonished",عجب\r
21,ajab II,أَيَب إِإِ,v. 1,أن يرغب، يشتاق,"to desire, long for",صب\r
21,ajabá,أَيَبَ,nom.,رغبة، شوق، أمنية,"desire, longing, wish",\r
21,"ajál, ejál",أَيَل إِيَل,n. pr. m.,اسم عشيرة في تنتاراوا,name of a clan in Tantarawa,\r
21,ajar báb (?),أَيَر بَب,n. pr. m.,اسم سلسلة جبال من تشاباب جنوب شرق نحو منسا,name of a mountain range from Tschabbab southeast toward Mensa,\r
21,ajaû y,أَيَأُو ي,v. 1,أن يتجوّل بلا هدف,to wander about aimlessly,\r
21,ajaûā,أَيَأُوأَا,interj.,تهديد: انتظر!,threat: wait!,\r
21,ah,أَه,interj.,صرخة ألم وغضب,cry of pain and anger,\r
21,ah y,أَه ي,v. 1,١) أن يتنهّد، يئنّ ٢) أن يضع عند الشرب,"1) to sigh, groan 2) to set down when drinking",\r
21,"ahá, ehā",أَهَ إِهَا,interj.,نعم هكذا، حسنًا حقًّا، الآن فهمت,"yes so, well indeed, now I understand",\r
21,ahá y,أَهَ ي,v. 1,أن يرى في أمر، يجده مفهومًا؛ يكون راضيًا,"to see into a matter, find comprehensible; be satisfied",\r
21,"ahó, ahó",أَهُ أَهُ,adv. / interj.,١) حسنًا إذن، جيّد؛ ها أنا ذا ٢) دهشة غير مصدّقة تجاه ادعاء,"1) well then, good; there, here I am 2) unbelieving astonishment at a claim",\r
21,ehin! (plur. ehinā!),إِهِن,interj. / imp.,خذ! خذوا!,take! take (plur.)!,\r
21,"ek, ik",إِك إِك,s.,ناس، قوم,"people, folk",\r
21,uk,أُك,interj.,صرخة لسوق الماشية,cry to drive cattle,\r
21,"akab I (akeb, akib, ekib)",أَكَب إِ,v. 1 denom.,١) أن يجمع، يحصد (الحبوب، الثمار) ٢) يجمع، يدعو للاجتماع,"1) to collect, gather in (grain, fruits) 2) assemble, call together",كبكب\r
22,ekbá,إِكْبَ,nom.,اجتماع، تجمّع,"assembly, gathering",\r
22,akakib,أَكَكِب,v. II 4,أن يلتقط / يجمع واحدًا تلو الآخر,to pick up / collect one after another,\r
22,akib-īs,أَكِبِيس,v. III A 2,أن يجعل يُجمَع / يُدعى للاجتماع,to have collected / called together,\r
22,akib-s-īs,أَكِبْسِيس,v. III B 1,أن يجعل يُجمَعون,to have assembled,\r
22,akib-s,أَكِبْس,v. V A 1,أن يجتمع، يلتقي,"to assemble, come together",\r
22,"akab II, akib",أَكَب إِإِ أَكِب,v. 1,أن يحرس شيئًا (بيتًا، حقلًا),"to guard something (house, field)",\r
22,akáb-nā,أَكَبْنَا,inf. / s.,الحراسة، المراقبة,"guarding, watch",\r
22,akabántā,أَكَبَنْتَا,nom. ag.,حارس، مراقب,"guard, watchman",\r
22,akab-īs,أَكَبِيس,v. III A 2,أن يجعل يُحرَس,to have guarded,\r
22,akab-s,أَكَبْس,v. V A 1,أن يُحرَس,to be guarded,\r
22,akekumá,أَكِكُمَ,s.,نوع نبات,a plant species,\r
22,akal,أَكَل,v. 1,أن يكون مساويًا,to be equal,\r
22,"uklá, okil-okulá (?)",أُكْلَ أُكِلُكُلَ,s.,مساواة، نصف حصة,"equality, half share",\r
22,mā'kalá (plur. mā'kal),مَاءْكَلَ,s.,قرين في السن، صديق، رفيق,"age-mate, friend, companion",\r
22,akán (plur. -at),أَكَن,s.,مكان، موقع,"place, site",\r
22,akará (plur. akát),أَكَرَ,s.,شعر رمادي (شيب),grey hair,\r
22,akar-īs,أَكَرِيس,v. III A 2,أن يجعل أشيب,to make grey-haired,\r
22,akerá,أَكِرَ,s.,الآخرة، مسكن أرواح الراحلين، الفردوس,"the beyond, dwelling of departed souls, paradise",\r
22,ekrát,إِكْرَت,s.,هدية، مجاملة، معروف,"gift, courtesy, favour",\r
22,akát,أَكَت,s.,ثمرة نخلة الدوم,fruit of the doum palm,\r
22,aktibát,أَكْتِبَت,s.,كتابة، كتاب مقدس,"writing, scripture",\r
23,ekáy,إِكَي,s.,شرّ، مصيبة، حال سيئة,"evil, misfortune, bad situation",\r
23,het ekáy,هِت إِكَي,phrase,أخت المصيبة! (تقوله الفتيات/النساء عند الانزلاق أو حادث),sister of misfortune! (said by girls/women on slipping or accident),\r
23,aq,أَق,v. 1,أن يكفي,"to be enough, suffice",\r
23,aq-s,أَقْس,v. III A 1,أن يعطي بقدر ما يكفي، يُرضي,"to give so much that it suffices, satisfy",\r
23,aq-t,أَقْت,v. IV A 1,أن يكفي,"to be enough, suffice",\r
23,aqtená,أَقْتِنَ,nom. act.,مؤونة / إمداد كافٍ,sufficient supply / provision,\r
23,aqtántā,أَقْتَنْتَا,nom. ag.,قنوع، راضٍ بما يكفي,"frugal, content with enough",\r
23,"aqu, awq, 'aqu, 'awq",أَقُ أَوْق ءَقُ ءَوْق,s.,ماء,water,\r
23,"uqúi, quí (plur. ukián)",أُقُإِ قُإِ,s. f.,زوجة، امرأة متزوجة,"wife, married woman",\r
23,"aqalitó (plur. -t, indiv. aqalitó-rā)",أَقَلِتُ,s.,أوتار القدم التي يجعل قطعها المشي مستحيلًا,foot tendons which when cut make walking impossible,قطع\r
23,aqan,أَقَن,v. 1,أن يقيس، يكيل,"to measure, measure out / off",\r
23,aqan-ná,أَقَنْنَ,nom. act.,القياس,measuring,\r
23,aqan-á,أَقَنَ,subst.,مقياس,measure,\r
23,aqan-īs,أَقَنِيس,v. III A 2,أن يجعل يُقاس,to have measured out,\r
23,aqan-s,أَقَنْس,v. V A 1,أن يُقاس,to be measured out / off,\r
23,aqan-s-iṅ,أَقَنْسِ,v. VI A 1,أن يقيس بعضهم ضد بعض,to measure against one another,\r
23,"aqar, aqar",أَقَر أَقَر,v. 2,أن ينتفخ، يكوّن تورّمًا,"to swell, form a swelling",\r
23,aqarná,أَقَرْنَ,inf.,تورّم,swelling,\r
23,"aqa-s, aqa-s",أَقَس أَقَس,v. III A 1,أن يجعل ينتفخ,to make swell,\r
23,ejár,إِيَر,v. 2,أن يشمّ,to smell,\r
23,"oqúar, oqar",أُقُأَر أُقَر,v. 1,أن يعتني بطفل؛ ينجب، يلد (أطفالًا),"to care for a child; beget, bear (children)",\r
24,qǔrá (plur. qǔr),قُرَ,s.,طفل، ابن، ابنة؛ (جمع) ذرية، قبيلة، عشيرة، نسب,"child, son, daughter; (plur.) descendants, tribe, clan, lineage",\r
24,"ganár uqrá, gani uqrá",جَنَر أُقْرَ جَنِ أُقْرَ,s. phrase,أخ من جهة الأم,brother on mother's side,\r
24,uqúr uqrá,أُقُر أُقْرَ,s. phrase,أخ من جهة الأب,brother on father's side,\r
24,dán-d uqrá,دَنْد أُقْرَ,s. phrase,ابن الأخ أو ابنته، ابن/ابنة الأخ,"brother's son or daughter, nephew / niece",\r
24,qǔrár râh,قُرَر رَاه,s. phrase,صهر (زوج الابنة),son-in-law,\r
24,qǔrát uqút,قُرَت أُقُت,s. phrase,زوجة الابن، كنّة,"son's wife, daughter-in-law",\r
24,qǔr-i-uχ,قُرِأُخ,adj.,المتعلق بالابن,relating to the son,\r
24,qǔrár-uχ,قُرَرُخ,adj.,المتعلق بالابنة,relating to the daughter,\r
24,oqár-īs,أُقَرِيس,v. III A 2,أن يساعد في الولادة، يعمل قابلة,"to assist in childbirth, act as midwife",\r
24,"oqarisáúχ (?), oqarisántā",أُقَرِسَأُخ  أُقَرِسَنْتَا,nom. ag.,قابلة,midwife,\r
24,oqár-s,أُقَرْس,v. V A 1,أن يُولَد,to be born,\r
24,"aquár, aquír (plur. aqiál, aqul)",أَقُأَر أَقُإِر,s.,١) قربة جلدية، كيس جلدي كبير ٢) قدر,"1) skin bag, large leather sack 2) pot",\r
24,aqitar,أَقِتَر,s.,قدر صغير,small pot,\r
24,oqsál (sing. oqsará),أُقْسَل,s. coll.,طفح، بثور على الجسم، دمامل,"rash, pimples on body, pustules",\r
24,aqás,أَقَس,v. 2,أن يتودّد، يتملّق؛ يتطفّل، يعيش عالة بأنانيّة,"to ingratiate oneself, flatter; sponge, freeload selfishly",\r
24,aqásná,أَقَسْنَ,inf.,التطفّل / العيش عالة,sponging / freeloading,\r
24,"aqasántā, aqas-wánā",أَقَسَنْتَا أَقَسْوَنَا,nom. ag.,متطفّل، طفيلي,"sponger, parasite",\r
24,oqt,أُقْت,v. 1 rad.,أن يكون صغيرًا، قليلًا، ضئيلًا,"to be small, few, slight",\r
25,oqt,أُقْت,nom.,عدد صغير,small number,\r
25,"oqt-uχ (fem. -rī, plur. -û)",أُقْتُخ,adj.,قليل، ضئيل؛ (جمع) بعض,"few, slight; (plur.) some",\r
25,oqtinár,أُقْتِنَر,nom. abstr.,الصغر، الضآلة,"smallness, slightness",\r
25,aqáyt-ā (plur. -t),أَقَيْتَا,s.,جندي,soldier,\r
25,al,أَل,adv. neg.,لا (نفي),not,\r
25,il (plur. ûl),إِل,s.,عين (صيغة نادرة),eye (rare form),\r
25,"alib (plur. alífef, alífuf)",أَلِب,s.,كشّاف، جاسوس، حارس مُقام للإبلاغ عن توغّل العدو,"scout, spy, guard posted to report enemy incursion",\r
25,alib-d,أَلِبْد,v. denom. III A 3,أ) أن يستحضر في الذهن، يتذكّر ب) يحب، يتمنى، يشتاق,"a) call to mind, remember b) love, wish, long for",\r
25,alib-d-īs,أَلِبْدِيس,v. III B 3,أن يفعل شيئًا تذكارًا,to do something in remembrance,\r
25,alib-r,أَلِبْر,v. IV A 3,أن يتجسّس، يستطلع,"to spy, scout",\r
25,alib-r-īs,أَلِبْرِيس,v. IV B 3,أن يجعل المعلومات تُعطى,to have information given,\r
25,alib-ir-s,أَلِبِرْس,v. V D 2,أن يتلقى أخبارًا عبر كشّاف (في الحرب),to receive news through a scout (in war),\r
25,alib-s,أَلِبْس,v. V A 1,أن يعود إلى الذهن، يتذكّر ما نُسي,"to come back to mind, remember what was forgotten",\r
25,elbáy (plur. elábbe),إِلْبَي,s.,رقبة، ظهر,"neck, back",\r
25,algá'ta,أَلْجَءْتَ,n. pr. loci,بلدة في منسا,town in Mensa,\r
25,algadén,أَلْجَدِن,n. pr. m.,قوم في بركة، كوناما متیغرون,"people in Barka, Tigre-ised Kunama",\r
25,alhê,أَلْهِي,partic. optative,ليت! يا ليت!,would that! oh if only!,\r
25,alqat,أَلْقَت,v. 1,أن يئنّ، يتأوّه من الألم,"to groan, moan with pain",\r
25,alqat-īs,أَلْقَتِيس,v. III A 2,أن يجعل يئنّ,to make groan,\r
25,alqas-s,أَلْقَسْس,v. V A 1,أن يُئَنّ (؟),to be groaned (?),\r
26,alal I,أَلَل إِ,v. 1,أن يثغو، يخور، يموء، يصرخ (للماشية),"to bleat, bellow, moo, cry (of cattle)",\r
26,alalá (plur. álat),أَلَلَ,s.,عجل صغير عمره ١-٣ سنوات,young calf 1-3 years old,\r
26,"alal II, 'alal",أَلَل إِإِ ءَلَل,v. 1,أن يصدأ، يصبح صدئًا,"to rust, become rusty",\r
26,"alál, elál",أَلَل إِلَل,s.,صدأ,rust,\r
26,alal-īs,أَلَلِيس,v. III A 2,أن يجعل يصدأ,to make rusty,\r
26,"alal III, 'alal",أَلَل إِإِإِ ءَلَل,v. 1,أن ينظر، يميّز، يعرف,"to look, distinguish, recognise",\r
26,alalá,أَلَلَ,nom.,التعرّف,recognition,\r
26,alalá y,أَلَلَ ي,v. phrase,أن يعرف,to recognise,\r
26,alelyá,أَلِلْيَ,s.,التعرّف (= alalá),recognition (= alalá),\r
26,"alel, alil, elil",أَلِل أَلِل إِلِل,v. 1,أن يجمع الناس، يستدعي لمطاردة اللصوص واسترداد الغنيمة؛ يسرع لمساعدة المنهوب,"to gather people, summon to pursue robbers and recover loot; hurry to help the robbed",\r
26,"allá, ellá",أَلْلَ إِلْلَ,nom.,دورية، فرقة إغاثة تطارد اللصوص,"patrol, relief party pursuing robbers",\r
26,elli-uχ,إِلْلِأُخ,adj. possess.,من الدورية,of the patrol,\r
26,alel-īs,أَلِلِيس,v. III A 2,أن يجعل قوات الإغاثة تُجمَع / تُستدعى,to have relief troops assembled / summoned,\r
26,alel-s,أَلِلْس,v. V A 1,أن يُدعَم في مطاردة اللصوص,to be supported in pursuit of robbers,\r
26,ilil,إِلِل,s.,١) صرخة تحية النساء والفتيات ٢) صرخة نصر,1) greeting cry of women and girls 2) cry of victory,\r
26,"ilil y, ilil is",إِلِل ي إِلِل إِس,v. phrase,أن يحيّي؛ يطلق صرخة نصر,to greet; raise a cry of victory,\r
26,ellá,إِلْلَ,s.,دورية,patrol,\r
26,illā,إِلْلَا,phrase,ليس، لا يكون,it is not,\r
26,almá (plur. álmûm),أَلْمَ,s.,ثعبان عملاق، بواء عاصرة؛ كائن شبيه بالتنين,"giant snake, boa constrictor; dragon-like being",\r
27,"almát (sing. almatá, indiv. almatá-rā)",أَلْمَت,s. coll.,تبن/علف جاف؛ ساق عشب جافة واحدة,hay; single dry grass stalk,\r
27,alandíyā (plur. alandí),أَلَنْدِيَا,s.,نوع شجرة، يُسمى ورقة الفيل,"tree species, called elephant-leaf",\r
27,elós,إِلُس,n. pr. m.,إلوس، ابن تيدروس؛ قبيلة إلوس,"Elos, son of Tedros; tribe Elos",\r
27,elosdingá,إِلُسْدِنْجَ,n. pr. loci,مكان في حلحل,place in Halhal,\r
27,alat,أَلَت,s.,عشيرة، قبيلة,"clan, tribe",\r
27,"am, äm (before vowel suffixes umm)",أَم أَم,s. f.,أم,mother,\r
27,amī,أَمِي,s.,وقت، فترة (نادر),"time, period (rare)",\r
27,ambá,أَمْبَ,s.,جبل، سلسلة جبال (في المركّبات فقط),"mountain, mountain range (only in compounds)",\r
27,ca'd-ambá; lalámba; sarámba; wastámba,تشَءْدَمْبَ لَلَمْبَ سَرَمْبَ وَسْتَمْبَ,n. pr. loci,جبال / سلاسل مركّبة مع ambá,mountains / ranges compounded with ambá,\r
27,"umbá, unabá (?)",أُمْبَ أُنَبَ,n. prop.,جبل شمال غرب أفحاروم,mountain northwest of Afharom,\r
27,ambab,أَمْبَب,v. 1,أن يزهر، يتفتّح,"to bloom, blossom",\r
27,"ambobá, embobá (plur. ambób, emfíf)",أَمْبُبَ إِمْبُبَ,s.,زهرة، تفتّح؛ حبوب محمّصة يظهر لبّها الأبيض كزهرة,"flower, blossom; roasted grain whose white kernel shows like a flower",\r
27,ambabná,أَمْبَبْنَ,inf.,الإزهار,blooming,\r
27,ambab-d,أَمْبَبْد,v. III A 3,أن يجعل يزهر,to bring to blossom,\r
27,"embelá, umbelá",إِمْبِلَ أُمْبِلَ,s.,خبز مخبوز في الرماد,bread baked in ashes,\r
27,embilbil y,إِمْبِلْبِل ي,v.,أن يتكوّر على نفسه,to ball oneself together,\r
27,embelaû,إِمْبِلَأُو,v. 1,أن يكون ساخنًا، دافئًا (اللهب),"to be hot, warm (flame)",\r
28,embelaûná,إِمْبِلَأُونَ,inf.,أن يصبح ساخنًا / دافئًا,becoming hot / warm,\r
28,embelaw-áux,إِمْبِلَوَأُخ,relat.,أن يصبح دافئًا، ساخنًا,"becoming warm, hot",\r
28,"embeláw-uχ (fem. embelati-rárī, plur. embelaw-aû)",إِمْبِلَوُخ,relat. perf. / adj.,دافئ,warm,\r
28,embelá (indiv. embelá-rā),إِمْبِلَ,s.,خبز مخبوز في الرماد,bread baked in ashes,\r
28,embelaû-d,إِمْبِلَأُود,v. III A 3,أن يدفّئ، يسخّن,"to warm, heat",\r
28,umbánā,أُمْبَنَا,s.,خميرة / رواسب، وسخ الحليب المترسّب في قدر الحليب إن لم يُنظَّف,"yeast / residue, dirt of milk settling in milk pot if not cleaned",\r
28,umbán-d-uχ,أُمْبَنْدُخ,adj.,مغطّى برواسب الحليب,coated with milk residue,\r
28,ambaras,أَمْبَرَس,n. pr.,سيل في أد-دامات يصبّ في أنصبا,torrent in Ad-damat flowing into Ansaba,\r
28,ambas,أَمْبَس,n. pr.,سلسلة جبال من لالامبا نحو تشاباب,mountain range from Lalamba toward Tschabbab,\r
28,ambat,أَمْبَت,v. 1,أن يبدأ,to begin,\r
28,amad,أَمَد,v. 1,أن يشوي (صيغة نادرة),to roast (rare form),\r
28,"amid, ámīs (plur. ámīs)",أَمِد أَمِيس,s.,الخميس,Thursday,خميس\r
28,imfá,إِمْفَ,subst.,صبي، فتى,"boy, lad",\r
28,amaq,أَمَق,v. 1,أن يستخدم العنف، يجبر,"to use violence, force",\r
28,emqá,إِمْقَ,nom.,عنف، إكراه,"violence, compulsion",\r
28,amaq-īs,أَمَقِيس,v. III A 2,أن يحرض على العنف,to incite to violence,\r
28,amaš-s,أَمَشْس,v. V A 1,أن يُغلَب / يُقهَر,to be overwhelmed / overpowered,\r
28,amjá (plur. amíz),أَمْيَ,s.,نوع خبز، رغيف كبير سميك من دقيق الطاف,"kind of bread, large thick loaf of taf flour",\r
28,imḥámde,إِمْحَمْدِ,n. pr. f.,اسم علم (أم + حامد / محمد),proper name (mother + Hamed / Muhammad),\r
28,amḥárā (plur. amḥár),أَمْحَرَا,n. pr. genet.,شخص أمهرِي؛ (جمع) قوم الأمهرة واللغة الأمهرية,Amhara person; (plur.) Amhara people and Amharic language,\r
28,amaq,أَمَق,rad. inus.,أن يكون وسخًا، عكرًا,"to be dirty, turbid",حق\r
28,amáq-ā (plur. amáq),أَمَقَا,s.,وسخ، قذارة,"dirt, filth",\r
28,"amáq-uχ (fem. -rī, plur. -û)",أَمَقُخ,adj.,وسخ,dirty,\r
29,amáq-d,أَمَقْد,v. denom. III A 3,أن يوسّخ، يلوّث,"to dirty, soil",\r
29,amaq-d-īs,أَمَقْدِيس,v. III B 3,أن يجعل يُوسَّخ,to have dirtied,\r
29,amáq-r,أَمَقْر,v. IV A 3,أن يوسّخ نفسه، يصبح وسخًا,"to dirty oneself, become dirty",\r
29,amaq-r-īs,أَمَقْرِيس,v. IV B 3,أن يدع نفسه يُلوَّث,to let oneself be soiled,\r
29,amoqúār,أَمُقُأَار,s.,كيس جلدي,leather sack,\r
29,amlák,أَمْلَك,s.,الله,God,\r
29,amam,أَمَم,v. 1,أن يغطّي، يحجب,"to cover, veil",\r
29,"imóm, emóm, emmóm",إِمُم إِمُم إِمْمُم,interj.,حسنًا إذن، الآن إذن؛ ماذا إذن؟,"well then, now then; what then?",\r
29,imm,إِمْم,interj.,تعبير خضوع المستدعى أمام القاضي: أتبع، أخضع,"expression of submission of one summoned before judge: I follow, submit",\r
29,imm y,إِمْم ي,v. denom. 1,أن يتبع استدعاء الحضور إلى المحكمة,to follow summons to come to court,\r
29,"emmá, immá",إِمْمَ إِمْمَ,partic.,١) حسنًا إذن، الآن ٢) لكن، غير أن ٣) أو,"1) well then, now 2) but, however 3) or",\r
29,"aman, amen",أَمَن أَمِن,v. 1,١) أن يؤمن، يثق ٢) بلغة القضاء: يعترف بالذنب (ضد ينكر),"1) to believe, trust 2) in judicial language: confess guilt (opp. deny)",آمن\r
29,imín,إِمِن,nom. / adv.,حقيقة، واقع؛ حقًّا، فعلًا، بالتأكيد,"truth, reality; really, truly, indeed",\r
30,emín-d-ik,إِمِنْدِك,phrase,بكل صدق، حقًّا؛ بإيماني / إيماننا,"with full truth, truly; by my / our faith",\r
30,"emín-d-uχ (fem. -rī, plur. -û)",إِمِنْدُخ,adj.,مخلص، وفي، متفانٍ,"sincere, faithful, devoted",\r
30,mā'min,مَاءْمِن,n. pr. m.,اسم علم؛ قبيلة مؤمن,proper name; tribe Ma'min,\r
30,aman-īs,أَمَنِيس,v. III A 2,١) أن يجعل يؤمن ٢) يحمل على الاعتراف,1) to cause to believe 2) bring to confession,\r
30,"aman-s, amen-s",أَمَنْس أَمِنْس,v. V A 1,أن يُصدَّق؛ يضع ثقة في شيء,to be believed; put trust in something,\r
30,"emínā, imánā",إِمِنَا إِمَنَا,s.,وقت، خاصة الوقت الماضي، سابقًا، قبلًا,"time, especially past time, formerly, earlier",زمان\r
30,"imán-i-uχ (fem. -rī, plur. -û)",إِمَنِأُخ,adj.,سابق، أسبق,"earlier, former",\r
30,amar,أَمَر,v. 1,أن يكون صافيًا، مشرقًا / مضيئًا,"to be clear, bright / light",\r
30,amár,أَمَر,s.,قوة، قدرة,"power, might",\r
30,"emúr, umúr",إِمُر أُمُر,adj. partic.,معروف، مشهور,"known, famous",\r
30,tā'emúrtā,تَاءِمُرْتَا,s.,علامة، أعجوبة,"sign, wonder",\r
30,amarí,أَمَرِ,s. / adv.,صباح؛ غدًا، اليوم التالي؛ في الصباح,"morning; tomorrow, next day; in the morning",\r
30,amarí 'ngerá,أَمَرِ ءْنْجِرَ,adv.,بعد غد,day after tomorrow,\r
30,amár-'amarí,أَمَرْءَمَرِ,adv.,بعد غد,day after tomorrow,\r
30,amar-ist,أَمَرِسْت,v. V A 2,أن يُكشَف، يصبح ظاهرًا / معروفًا,"to be uncovered, become manifest / known",\r
30,amarar-ist,أَمَرَرِسْت,v.,أن يصبح معروفًا بالتفصيل، واحدًا تلو الآخر بدقة,"to become known in detail, one after another exactly",\r
31,amará (plur. amár),أَمَرَ,s.,سنة، عام,year,\r
31,amrá (plur. amír),أَمْرَ,s.,نوع خضار من الصليبيات، Brassica carinata,"vegetable species of crucifers, Brassica carinata",\r
31,emmer,إِمْمِر,v. 1,أن يقبض يده,to clench the fist,\r
31,emmerná,إِمْمِرْنَ,inf.,قبض اليد,clenching fist,\r
31,emmerá (plur. ímmer),إِمْمِرَ,s.,قبضة يد,fist,\r
31,emmer-t-ih,إِمْمِرْتِه,s.,التكوّر / القبض؛ ما يتسع في كلتا اليدين,balling / clenching; what fits in both hands,\r
31,emmer-īs,إِمْمِرِيس,v. III A 2,أن يجعل اليد المجوّفة تُصنع لوضع هدية ونحوها,to have hollow hand made to put a gift etc. in,\r
31,emmer-s,إِمْمِرْس,v. V A 1,أن تُقبَض (اليد)؛ يد موضوعة على هيئة وعاء,to be clenched (fist); hand laid in form of a bowl,\r
31,amûs (sing. amûsá),أَمُوس,s.,حبوب ذرة لا تستطيع النضج (محروقة أو أكلها الدود),durra grain that cannot ripen (scorched or worm-eaten),\r
31,amasgan,أَمَسْجَن,v. 1,أن يمدح، يثني,"to praise, laud",\r
31,amziy,أَمْزِي,s. plur.,مساء,evening,\r
31,amát,أَمَت,s.,قوم، أمة؛ عادة,"people, nation; custom",\r
31,ad-'amát,أَدْءَمَت,s.,مكان القوم؛ عادة,place of the people; custom,\r
32,amatá māryám,أَمَتَ مَارْيَم,n. pr. f.,«خادمة مريم»,'handmaid of Mary',\r
32,-an,أَن,suffig. conj.,إذا، عندما,"if, when",ان\r
32,an I,أَن إِ,pr. pers.,أنا,I,\r
32,an-ā,أَنَا,pr. phrase,أنا على الأقل,I at least,\r
32,"an-ā-dī, am-bá (an-bá), abbá, am-má (an-má)",أَنَادِي أَمْبَ  أَبْبَ أَمْمَ,pr. phrase,أنا (صيغ توكيد)؛ هل أنا؟,I (emphatic forms); am I?,\r
32,ahā (an-ġā),أَهَا,pr. phrase,أنا مع ذلك,I however,\r
32,ahúr (an-ġer),أَهُر,pr. phrase,وأنا، أنا أيضًا,"and I, I too",\r
32,yin,يِن,pr. plur.,نحن,we,\r
32,an II (plur. ánen),أَن إِإِ,s.,جدّ,grandfather,\r
32,"en, in I",إِن إِن إِ,v. defect.,أن يكون، يوجد (لنفي المصدر الفعلي فقط),"to be, exist (only for negation of verbal substantive)",\r
32,"en-ġ-áux (fem. en-ġ-rárī, plur. enġ-aû)",إِنْغَأُخ,relat. / adj.,عارٍ، مجرّد، بلا,"bare, naked, being without",\r
32,en-ġā,إِنْغَا,nom.,حرمان، نقص,"privation, lack",\r
32,enġa-t,إِنْغَت,postpos. / adj.,بدون,without,\r
32,"en, in II",إِن إِن إِإِ,pr. dem.,الـ، هذا,"the, this",\r
32,iná,إِنَ,pr. dem.,هذا,this,\r
33,inán,إِنَن,pr. plur.,هؤلاء,these,\r
33,inán-d-uχ,إِنَنْدُخ,adj.,مثل هذا، من هذا النوع,"such, of this kind",\r
33,nin (nī + in),نِن,pr. phrase,هو، هذا,"he, this one",\r
33,inání (inā + nī),إِنَنِ,pr. phrase,هذا (للأشياء غالبًا): ذلك، مثل,"this (mostly of things): that, such",\r
33,"in-da-rā, in-dará-t",إِنْدَرَا إِنْدَرَت,adv.,هناك,there,\r
33,inġá,إِنْغَ,pr. dem. sing. and plur.,ذلك، أولئك,"that one, those",\r
33,"inġádi, inġáti",إِنْغَدِ إِنْغَتِ,pr. phrase,ذلك (تكوين مماثل),that one (analogous formation),\r
33,inġádi-d waqt-il,إِنْغَدِد وَقْتِل,adv. phrase,في ذلك الوقت,at that time,\r
33,inġádi-si hamat-id,إِنْغَدِسِ هَمَتِد,adv. phrase,في تلك الساعة,at that hour,\r
33,inġádi-nī (fem. inġádi-nírī),إِنْغَدِنِي,pr.,تلك هناك (مؤنث),that one there (fem.),\r
33,"inġá-hán, inġa-hán",إِنْغَهَن إِنْغَهَن,phrase,انظر هناك!,see there!,\r
33,inġá-hán-nī (fem. inġá-hàn-nírī),إِنْغَهَنْنِي,pr.,ذلك هناك,that one there,\r
33,"inā-hán, ina-hán",إِنَاهَن إِنَهَن,phrase,انظر هنا!,see here!,\r
33,"anab, annab",أَنَب أَنْنَب,v. 1,أن يحرس شخصًا / شيئًا,to guard someone / something,\r
33,annábná,أَنْنَبْنَ,inf.,الحراسة,guarding,\r
33,annabántā,أَنْنَبَنْتَا,nom. ag.,حارس، مراقب,"guard, watchman",\r
33,annab-īs,أَنْنَبِيس,v. III A 2,أن يجعل يُحرَس,to have guarded,\r
33,annab-s,أَنْنَبْس,v. V A 1,أن يُحرَس,to be guarded,\r
33,inbá,إِنْبَ,n. pr. m.,اسم جبل,name of a mountain,\r
33,anbab,أَنْبَب,v. 1,أن يزهر,to bloom,\r
33,anbarás,أَنْبَرَس,n. pr.,اسم نهر,name of a river,\r
33,anbas,أَنْبَس,n. pr.,اسم سلسلة جبال,name of a mountain range,\r
33,"anbat, ambat",أَنْبَت أَمْبَت,v. 1,أن يبدأ، يشرع,"to begin, commence",\r
33,anbat-á (plur. ánbat),أَنْبَتَ,nom.,بداية، أصل,"beginning, origin",\r
33,"anbát-r-uχ (fem. anbát-r-dī, plur. -û)",أَنْبَتْرُخ,adj.,ابتدائي، أصلي,"initial, original",\r
34,anbat-īs,أَنْبَتِيس,v. III A 2,أن يدع يبدأ,to let begin,\r
34,"anbat-s, anbas-s",أَنْبَتْس أَنْبَسْس,v. V A 1,أن يُبدَأ,to be begun,\r
34,anbatá (plur. andbet),أَنْبَتَ,s.,جرادة,locust,\r
34,"endá, indá",إِنْدَ إِنْدَ,adv.,هكذا، إذن، لذلك,"so, thus, therefore",\r
34,indén (inda + in),إِنْدِن,pr.,الـ، هذا هنا,"the, this one here",\r
34,indénir,إِنْدِنِر,pr. phrase,وهذا,and this one,\r
34,indahī,إِنْدَهِي,pr. fem.,هذه هنا (مؤنث),this one here (fem.),\r
34,"indawā, indá",إِنْدَوَا إِنْدَ,adv.,هكذا، إذن,"so, thus",\r
34,andál,أَنْدَل,s.,نوع نبات ذو ثمرة سامة,plant species with poisonous fruit,\r
34,andír (plur. andéder),أَنْدِر,s.,ناي، مزمار الراعي,"flute, shepherd's pipe",\r
34,endará,إِنْدَرَ,adv.,هناك,there,\r
34,endirbáb,إِنْدِرْبَب,n. pr. m.,حاكم عالم الظلال، أرواح الراحلين,"ruler of the shadow realm, departed souls",\r
34,endirdif,إِنْدِرْدِف,s.,نوع شجيرة يُستخدم خشبها لحمّام عرق النساء,shrub species whose wood is used for women's sweat-bath,\r
34,endáwāyát (?),إِنْدَوَايَت,adv.,عبثًا، بلا جدوى، بلا فائدة,"in vain, uselessly, futilely",\r
34,anaf,أَنَف,v. 1,أن يجبر، يُكرِه,"to force, compel",\r
34,anefníf y,أَنِفْنِف ي,v. 1,أن يتكلم من الأنف، يخنّ,"to speak through the nose, nasalise",\r
34,infá (plur. qǔrdáġǔr),إِنْفَ,s. m.,صبي، فتى (للنداء فقط: يا صبي!),"boy, lad (vocative only: O boy!)",\r
34,infit y,إِنْفِت ي,v. 1,أن يمخط أنفه,to blow one's nose,\r
34,eng I,إِنْج إِ,adj. / s.,بدون، مجرّد، عارٍ,"without, bare, naked",\r
34,eng II / eng-es,إِنْج إِإِ / إِنْجِس,rad. inus. / caus.,أن يحلب,to milk,\r
34,ingī (plur. -tāt),إِنْجِي,s. f.,حظيرة ماشية، زريبة، معسكر ماشية محاط بسور شوك,"cattle kraal, zeriba, camp of cattle enclosed by thorn fence",\r
35,iṅgi gasáux (?),إِجِ جَسَأُخ,s.,مشرف على حظيرة ماشية,overseer of a cattle enclosure,\r
35,"iṅgi-r-ux (fem. iṅgi-r-dī, plur. iṅgi-r-ū)",إِجِرُخ,adj.,المنتمي إلى حظيرة الماشية؛ القوم الخادمون لها,belonging to the cattle enclosure; people serving it,\r
35,uṅgá,أُجَ,adv./particle,بينما (في النصب uṅgā-sī مع فعل فقط، «بينما آكل» ونحوه),"while (only accusative uṅgā-sī with verb, 'while I eat' etc.)",\r
35,uṅgí II (plur. uṅgā́),أُجِ إِإِ,s. m.,ثدي، حلمة؛ ثديا المرأة، ضرع البقرة/حلمته,"breast, nipple; woman's breasts, cow's udder/teat",\r
35,"eng-es, iṅg-es",إِنْجِس إِجِس,v. III A 2,أن يحلب، يشدّ الحلمة,"to milk, draw the teat",\r
35,eng-es-īs,إِنْجِسِيس,v. III B 2,أن يجعل يُحلَب,to have milked,\r
35,"eng-īr, iṅg-īr",إِنْجِير إِجِير,v. IV A 4,أن يُحلَب,to be milked,\r
35,aṅgab (plur. aṅgaf and anágeb),أَجَب,s.,بلدة، مدينة,"town, city",\r
35,"aṅgab-ux (fem. -rī, plur. -û)",أَجَبُخ,adj. possess.,من البلدة (مثل عمدة البلدة),of the town (e.g. town mayor),\r
35,eṅgibibá (plur. eṅgíbīb),إِجِبِبَ,s.,نوع نسر أبيض,white vulture species,\r
35,aṅgaf,أَجَف,v. 1,أن يواسي، يساعد,"to comfort, help",\r
35,oṅgilá,أُجِلَ,s.,نوع نبات,a plant species,\r
36,anger y,أَنْجِر ي,v. 1,أن يصرخ، يزأر، يخور,"to cry out, roar, bellow",\r
36,ingerá,إِنْجِرَ,s.,ظهر، جزء خلفي؛ حرف جر: بعد، خلف,"back, back part; postposition: after, behind",آخر\r
36,ingerṯ-rā,إِنْجِرْثْرَا,adv.,خلف,behind,\r
36,engirgir-d,إِنْجِرْجِرْد,v. III A 3,أن يسيء المعاملة,to mistreat,\r
36,uṅguáš,أُجُأَش,s.,مصل اللبن (شرش),whey,\r
36,inçelélōt (?),إِنْإِلِلُوت,s.,ظل,"shade, shadow",\r
36,inçirár,إِنْإِرَر,s. coll.,صرصور الليل (حشرة),cricket (insect),صرصار\r
36,"anj, 'anj",أَنْي ءَنْي,v. 1,أن يدخل القرّاص في شرج/فرج البقرة لجعل الحليب يتدفق,to insert nettles into cow's anus/vulva to make milk flow,\r
36,anj-īs,أَنْيِيس,v. III A 2,أن يجعل يُدخَل,to have inserted,\r
36,anj-īst,أَنْيِيسْت,v. V A 2,أن يُدخَل,to be inserted,\r
36,injá,إِنْيَ,pron. dem.,ذلك,that one,\r
36,injibīnā (plur. injībīn),إِنْيِبِينَا,adj./s.,كريم؛ كرم,generous; generosity,نجب\r
36,injádṯ,إِنْيَدْث,pron. dem.,ذلك,that one,\r
36,"injáhān, injahán",إِنْيَهَان إِنْيَهَن,pron. dem.,ذلك هناك,that one there,\r
36,injáhāṯ,إِنْيَهَاث,n. pr.,جبل على الضفة اليمنى لأنصبا,mountain on right bank of Ansaba,\r
36,anjalhaṯ,أَنْيَلْهَث,v. 1,أن ينزلق، يتزحلق,"to slip, slide",\r
36,anjáy,أَنْيَي,adv.,مساء أمس,yesterday evening,\r
36,"ináhān, inahán",إِنَهَان إِنَهَن,adv.,هنا,here,\r
37,"enk, ink",إِنْك إِنْك,v. 1,أن يفتح، يفكّ، يرخي؛ يحرّر,"to open, untie, loosen; free",\r
37,ink-īs,إِنْكِيس,v. III A 2,أن يجعل يُفتَح,to have opened,\r
37,ink-īst,إِنْكِيسْت,v. V A 2,أن يُفتَح,to be opened,\r
37,"inká, inká",إِنْكَ إِنْكَ,adv.,الآن إذن، هكذا، أيضًا؛ نعم هكذا,"now then, so, also; yes so",\r
37,"inkád, iṅgád (plur. inké)",إِنْكَد إِجَد,s.,علقة,leech,علوق\r
37,inkí,إِنْكِ,s./pron.,واحد؛ كلّية، الكل، وحدة؛ كل الناس,"one; totality, all, unity; all people",\r
37,ankiúā,أَنْكِأُأَا,num. card.,خمسة,five,\r
37,ankiúā-tin (?),أَنْكِأُأَاتِن,num.,الخامس,fifth,\r
37,"ankiúān, ankiûin",أَنْكِأُأَان أَنْكِأُوإِن,adv.,خمس مرات,five times,\r
37,ankiúā-rā,أَنْكِأُأَارَا,s.,الخمسية، خمسة قطعان,"five-ness, five herds",\r
37,"ankiúārāhin, ankiûerāhin (?)",أَنْكِأُأَارَاهِن أَنْكِأُوإِرَاهِن,num.,خمسون,fifty,\r
37,ankiûerṯh (?),أَنْكِأُوإِرْثْه,s.,خُمس (جزء),a fifth (part),\r
37,ankúk,أَنْكُك,s.,سنّ,tooth,\r
37,"enkal, inkal",إِنْكَل إِنْكَل,v. 1,أن يحب,to love,\r
37,inkalná,إِنْكَلْنَ,nom. act.,المحبّة، حب,"loving, love",\r
37,inkalúx,إِنْكَلُخ,relat.,محبّ,loving,\r
37,inkalī,إِنْكَلِي,s. f.,حب,love,\r
37,inkal-īs,إِنْكَلِيس,v. III A 2,أن يوقظ / يسبب الحب,to awaken / cause love,\r
38,inkal-s,إِنْكَلْس,v. V A 1,أن يُحَبّ,to be loved,\r
38,inkalsenā,إِنْكَلْسِنَا,nom. act.,أن يكون محبوبًا,being loved,\r
38,inkalsáux,إِنْكَلْسَأُخ,relat.,محبوب,beloved,\r
38,inkal-sīṅ,إِنْكَلْسِي,v. VI A 1,أن يحب بعضهم بعضًا,to love one another,\r
38,inkal-īn-īs,إِنْكَلِينِيس,v. VI B,أن يخلق حبًّا متبادلًا,to create mutual love,\r
38,unkǔlkǔl,أُنْكُلْكُل,denom. v. 1,١) أن يجمع، يدعو للاجتماع ٢) يخلط، يجمع أشياء متنوعة معًا,"1) assemble, call together 2) mix, bring diverse things together",حاجل\r
38,unkǔlkǔl-nā,أُنْكُلْكُلْنَا,inf.,التجميع,assembling,\r
38,unkǔlkǔlā,أُنْكُلْكُلَا,nom.,حشد، جمهور,"crowd, multitude",\r
38,unkǔlkǔl-īs,أُنْكُلْكُلِيس,v. III A 2,أن يجعل يُجمَعون,to have assembled,\r
38,unkǔlkǔl-s-īs,أُنْكُلْكُلْسِيس,v. III B 1,أن يأمر بالاجتماع,to order to assemble,\r
38,unkǔlkǔl-s,أُنْكُلْكُلْس,v. V A 1,أن يُجمَع، يجتمع,"to be assembled, assemble",\r
38,inkīmá (plur. inkīm),إِنْكِيمَ,s.,نوع شجرة,a tree species,\r
38,inkīmatrī (?),إِنْكِيمَتْرِي,n. pr.,سلسلة جبلية جنوب غرب فالاستاوخ,mountain ridge southwest of Falastaux,\r
38,unkīṯā,أُنْكِيثَا,s.,العام الماضي، السنة الماضية,"last year, past year",\r
38,ankīrā (plur. ankīr and ankīrī),أَنْكِيرَا,s.,نوع نمل، صغير وأسود,"ant species, small and black",\r
38,inkerá (plur. inkér),إِنْكِرَ,s.,روح، حياة؛ ذات,"soul, life; self",\r
38,ankúat,أَنْكُأَت,v. 1,أن يحتمي من المطر (يطلب سقفًا/شجرة),to shelter from rain (seek roof/tree),\r
38,ankuat-īs,أَنْكُأَتِيس,v. III A 2,أن يدع يحتمي,to let shelter,\r
38,ankúatkiat,أَنْكُأَتْكِأَت,v. 1,أن يرتجف,to tremble,\r
38,anqí (plur. inqáq),أَنْقِ,s. f.,فتاة، ابنة,"girl, daughter",\r
38,inqagá qúertumá (?),إِنْقَجَ قُإِرْتُمَ,s.,نوع نبات، Vernonia abyssinica، يُستخدم في صنع نبيذ العسل,"plant species, Vernonia abyssinica, used in honey-wine making",\r
39,"engá, inqá",إِنْجَ إِنْقَ,rad. inus.,غسل (جذر),wash (root),حك\r
39,inqā-s,إِنْقَاس,v. III A 1,أن يغسل,to wash,\r
39,inqāsántā,إِنْقَاسَنْتَا,nom. ag.,غاسل,washer,\r
39,inqā-s-īs,إِنْقَاسِيس,v. III B 1,أن يجعل يُغسَل,to have washed,\r
39,inqā-r,إِنْقَار,v. IV A 3,أن يغسل نفسه,to wash oneself,\r
39,inqar-īs,إِنْقَرِيس,v. IV B 3,أن يجعل نفسه يُغسَل,to have oneself washed,\r
39,inqa-r-s,إِنْقَرْس,v. V D 2,أن يُغسَل,to be washed,\r
39,agá,أَجَ,s.,علقة,leech,\r
39,inqúā (plur. anqúq),إِنْقُأَا,s.,شجرة عرعر أفريقية,African juniper tree,\r
39,"enquá, unquá",إِنْقُأَ أُنْقُأَ,rad. inus.,ضحك (جذر),laughter (root),\r
39,"enquā-s, unquā-s",إِنْقُأَاس أُنْقُأَاس,v. III A 1,أن يجعل يضحك,to make laugh,\r
39,"enquā-r, unquā-r",إِنْقُأَار أُنْقُأَار,v. IV A 3,أن يضحك؛ يضحك على، يسخر,"to laugh; laugh at, mock",\r
39,"enquā-r-īs, unquā-r-īs",إِنْقُأَارِيس أُنْقُأَارِيس,v. IV B 3,أن يجعل يُسخَر,to have mocked,\r
39,enquā-r-īst,إِنْقُأَارِيسْت,v. V A 2,أن يُضحَك عليه,to be laughed at,\r
39,enquā-r-īst-īṅ,إِنْقُأَارِيسْتِي,v. VI A 2,أن يضحك بعضهم على بعض / يسخر بعضهم من بعض,to laugh at / mock one another,\r
39,unq,أُنْق,v. 1,أن يسعل,to cough,سعل\r
39,unquä-ná,أُنْقُأَنَ,nom. act.,السعال,coughing,\r
39,unquä-ántā,أُنْقُأَأَنْتَا,nom. ag.,ساعل,cougher,\r
39,unquä-īs,أُنْقُأَإِيس,v. III A 2,أن يثير السعال,to provoke coughing,\r
39,unqaf,أُنْقَف,rad. inus.,تعثّر (جذر),stumble (root),\r
39,unqaf-s,أُنْقَفْس,v. V A 1,أن يتعثّر بـ(حجر ونحوه),to stumble against (a stone etc.),\r
40,angalá (plur. ángal and anáġel),أَنْجَلَ,s.,نوع من النبات، لبلاب، عليق متسلق,"plant species, bindweed, convolvulus",\r
40,anqalqal,أَنْقَلْقَل,v. 1,أن يكون خاضعًا، تابعًا,"to be submissive, subject",\r
40,anqar (plur. andqer),أَنْقَر,s.,حلق، بلعوم,"throat, gullet",\r
40,"unqúāš, ungiáš",أُنْقُأَاش أُنْجِأَش,s.,مصل اللبن، لبن رائب,"whey, buttermilk",\r
40,anqatqaṯ,أَنْقَتْقَث,v. 1,أن يمزق، يضرب,"to tear, strike",\r
40,unqúicā (plur. unqīqā),أُنْقُإِتشَا,s.,أذن,ear,\r
40,angáy,أَنْجَي,s.,ثقب، كهف؛ داخل، وسط، مركز,"hole, cave; interior, middle, centre",\r
40,angáy-l,أَنْجَيْل,adv.,في الوسط، بين,"in the middle, between",\r
40,enánḏ (?),إِنَنْذ,adv.,لذلك,therefore,\r
40,unár (plur. únat),أُنَر,s.,أسبوع,week,\r
40,anzabá,أَنْزَبَ,n. pr. m.,نهر أنسابا,the Ansaba river,\r
40,"insaq, insaḏ, insāḏ",إِنْسَق إِنْسَذ إِنْسَاذ,v. 1,أن يملأ، يملأ تمامًا، يصب في,"to fill in, fill up, pour in",\r
40,insaq-īs,إِنْسَقِيس,v. III A 2,أن يكون قد ملأ,to have filled,\r
40,"intaq, intaḏ",إِنْتَق إِنْتَذ,v. IV A 1,أن يُملأ، يكون ممتلئًا,"to be filled, be full",\r
40,intaqá,إِنْتَقَ,nom.,امتلاء,fullness,\r
40,intaqáux,إِنْتَقَأُخ,relat.,ممتلئ,full,\r
40,insaq-s / insaḏ-īst,إِنْسَقْس / إِنْسَذِيسْت,v. V A 1 / V A 2,أن يُملأ,to be filled,\r
41,insas,إِنْسَس,v. 1,أن يربي الماشية، يقتني الماشية، يغتني بالماشية,"to breed cattle, acquire cattle, become rich in livestock",\r
41,ensḗd (?) (plur. ensús),إِنْسِيد,s.,حيوان؛ ماشية، قطيع,"animal; cattle, herd",\r
41,insáx (plur. inštīk),إِنْسَخ,s.,رمح، حربة,"lance, spear",\r
41,"insāq, inšāḏ",إِنْسَاق إِنْشَاذ,v. 1,أن يرسل,to send,\r
41,insīn (plur. -te),إِنْسِين,s.,قريب بالمصاهرة: أ) والد الزوج أو الزوجة ب) زوج الابنة,in-law: a) father-in-law b) son-in-law,ختن\r
41,ansīn-d-ux,أَنْسِينْدُخ,adj. possess.,خاص بوالد الزوج أو الزوجة / زوج الابنة,belonging to father-/son-in-law,\r
41,tansīn-ī (plur. -te),تَنْسِينِي,s.,والدة الزوج أو الزوجة,mother-in-law,\r
41,insīrširú (?),إِنْسِيرْشِرُ,s.,ذرة رفيعة مطحونة طحنًا خشنًا,coarsely ground durra,\r
41,insaw,إِنْسَو,v. 1,أن يربط، يشد؛ يأسر,"to bind, tie on; capture",\r
41,insaw-nā,إِنْسَوْنَا,nom. act.,ربط,binding,\r
41,insaw-ántā,إِنْسَوَنْتَا,nom. ag.,رابط,binder,\r
41,nisḗd (plur. nisā́),نِسِيد,s.,رباط، قيد,"band, bond",\r
41,insaw-īs,إِنْسَوِيس,v. III A 2,أن يكون قد ربط,to have bound,\r
41,insaw-s,إِنْسَوْس,v. V A 1,أن يُربط,to be bound,\r
41,insaw-s-nā,إِنْسَوْسْنَا,nom. act.,كونه مربوطًا,being bound,\r
41,insáudux (?),إِنْسَأُدُخ,relat.,مربوط,bound,\r
41,insuwá (plur. insḗ),إِنْسُوَ,s.,فأر,mouse,\r
41,"antā (plur. -ant, -anti)",أَنْتَا,suffix,لاحقة اسم الفاعل في الأفعال (مثل الزارع),agent-noun suffix on verbs (e.g. sower),\r
42,"ent, int",إِنْت إِنْت,v. 1,أن يأتي، يصل,"to come, arrive",أتى\r
42,int-īt,إِنْتِيت,v. V A 2,أن يُهاجم / يُكمن له (من عدو أو لصوص),"to be attacked / ambushed (by enemy, robbers)",\r
42,"entá, intá",إِنْتَ إِنْتَ,pron. pers. 2nd plur. oblique,أنتَ / أنتِ (في حالة الإضافة: خاصتك؛ مع حروف الجر اللاحقة),you (genitive your; with postpositions),\r
43,"entá-ux, intáux (fem. entárī, plur. ent-āû)",إِنْتَأُخ إِنْتَأُخ,pron./adj.,خاصتك، لك,"your, yours",\r
43,"entí, intí",إِنْتِ إِنْتِ,pron. pers.,أنتَ / أنتِ (مفرد),you (singular),أنت\r
43,"entín, intín",إِنْتِن إِنْتِن,pron. pers.,أنتم؛ هم,you (plural); they,أنتم\r
43,intiná (intin + ġā),إِنْتِنَ,pron.,هو,he,\r
43,intíṅer (intin-ġer),إِنْتِإِر,pron.,وهو,and he,\r
43,intaq,إِنْتَق,v. 1,أن يكون ممتلئًا,to be full,\r
43,"intár y, entár y, hantár y",إِنْتَر ي إِنْتَر ي هَنْتَر ي,denom. v. 1,أن يمسك، يهاجم، ينقض على، يقبض,"to seize, attack, fall upon, grasp",حجر\r
43,"entar, intar",إِنْتَر إِنْتَر,v. 1,أن يكره، يعادي، يلاحق بكراهية,"to hate, be hostile to, pursue with hatred",نظر\r
43,entár-nā,إِنْتَرْنَا,nom. act.,كراهية,hating,\r
43,entárī,إِنْتَرِي,nom. abstr.,كراهية,hatred,\r
43,entarántā,إِنْتَرَنْتَا,nom. ag.,عدو,enemy,\r
44,entar-īs,إِنْتَرِيس,v. III A 2,أن يثير الكراهية، يخلق العداوة,"to arouse hatred, create enmity",\r
44,entar-s,إِنْتَرْس,v. V A 1,أن يُكره، يُحتقر,"to be hated, despised",\r
44,entar-s-īṅ,إِنْتَرْسِي,v. VI A 1,أن يكره / يحتقر بعضهم بعضًا,to hate / despise one another,\r
44,entar-īn-īs,إِنْتَرِينِيس,v. VI B,أن يخلق كراهية متبادلة,to create mutual hatred,\r
44,anṯarṯaró,أَنْثَرْثَرُ,s.,سنا مكة، أوراق السنا,"senna of Mecca, senna leaves",\r
44,"entáṯe, hentáṯe, hintáṯe (indiv. entáṯe-rā)",إِنْتَثِ هِنْتَثِ هِنْتَثِ,s.,كتان؛ بذرة كتان,flax; a flax seed,\r
44,"anṯáālā (plur. anṯaûl, anáṯil)",أَنْثَأَالَا,s.,غزال، وتحديدًا ظبي البوهور أو الريدونكا,"gazelle, specifically bohor or redunca antelope",\r
44,uṅh (?),أُه,rad. inus.,كائن متكبر، عنيف,"haughty, vehement being",\r
44,uṅh-s,أُهْس,denom. v. III A 1,أن يغيظ، يعذب، يماحك,"to tease, plague, chicaner",\r
44,uṅh-t,أُهْت,v. IV A 1,أن يتسلط، يتكلم بعنف مع، ينهر,"to domineer, speak violently to, snap at",\r
44,uṅú,أُأُ,s.,صدر، ثدي,breast,\r
44,ar I,أَر إِ,v. 1,أن يجمع محاصيل الحقل، يحصد,"to gather field crops, harvest",\r
44,ar,أَر,s. coll.,حبوب، غلال، محاصيل حقلية، خاصة الذرة الرفيعة,"grain, cereals, field crops, esp. durra/sorghum",\r
44,ará,أَرَ,s. sing.,حبة ذرة,a grain of corn,\r
44,ár-ux,أَرُخ,adj. possess.,من الحبوب (امتلاء الحبوب),of grain (fullness of grain),\r
44,arar II,أَرَر إِإِ,v. 1,أن يجمع واحدًا تلو الآخر، يحصد كثيرًا,"to gather one after another, harvest much",\r
45,márver (?),مَرْڤِر,s.,مكان تجمع الماشية في ساعات الظهيرة الحارة,cattle gathering place during hot midday hours,\r
45,ar II,أَر إِإِ,v. 1,أ) أن يجد، يحصل على، يصل إلى ب) يقابل، يصادف,"a) find, obtain, reach b) meet, encounter",\r
45,arar II,أَرَر إِإِ,v. 1,أن يجد، يصل إلى,"to find, reach",\r
45,ar-īs,أَرِيس,v. III A 2,أن يدع يجد / يحصل,to let find / obtain,\r
45,ar-s-īs,أَرْسِيس,v. III B 1,أن يحصل / يوفر لشخص,to obtain / procure for someone,\r
45,arar-īs,أَرَرِيس,v. III C,أن يحصل على نعمة لشخص (صلاة),to obtain grace for someone (prayer),\r
45,ar-s,أَرْس,v. V A 1,أن يُوجد,to be found,\r
45,arar-s,أَرَرْس,v. V B,أن يُوجد (بتوكيد),to be found (emphatic),\r
45,arā (?),أَرَا,v. defect.,أن يخاف,to fear,\r
45,aragá (?),أَرَجَ,s. plur.,مخاوف (؟),fears (?),\r
45,"arī-ux (fem. -rī, plur. -ā)",أَرِيأُخ,adj.,آخر، غيره,"other, another",\r
46,arī-ux-d-ux,أَرِيأُخْدُخ,adj. possess.,خاص بآخر,belonging to another,\r
46,arī-rā,أَرِيرَا,s.,مكان آخر، في مكان آخر؛ مولود في الخارج,"another place, elsewhere; born abroad",\r
46,arvé-rāh (?),أَرْڤِرَاه,s.,صهر (أخو الزوج),brother-in-law (husband's brother),\r
46,irā y,إِرَا ي,denom. v. 1,أن يكون مستويًا، متساويًا,"to be level, equal",\r
46,"irw-īs, irā irwā is",إِرْوِيس إِرَا إِرْوَا إِس,v. 2,أن يجعل مستويًا/متساويًا، يسوّي,"to make level/equal, level",\r
46,er,إِر,rad. inus.,أن تحمل (حيوان),become pregnant (animal),\r
46,er-t,إِرْت,v. IV A 1,أن تحمل (إناث الحيوانات),to become pregnant (female animals),\r
46,er-t-īd,إِرْتِيد,v. IV B,أن يعتلي / يغطي (الثور البقرة إلخ),to mount / cover (bull cow etc.),\r
46,er-t-īd-īs,إِرْتِيدِيس,v. IV C,أن يكون قد اعتلى,to have mounted,\r
46,erá,إِرَ,s.,سكر، نشوة,"drunkenness, intoxication",\r
46,erī-t,إِرِيت,v. IV A 1,أن يسكر,to get drunk,\r
46,erītántā,إِرِيتَنْتَا,nom. ag.,سكير,drunkard,\r
46,erī-t-īs,إِرِيتِيس,v. IV B 1,أن يُسكر,to make drunk,\r
46,ar',أَرْء,v. 1,أن يتعرف، يفهم، يدرك، يلاحظ؛ يعرف,"to recognize, understand, perceive, notice; know",على\r
47,ar' ná,أَرْء نَ,nom. act.,تعرف، بصيرة، معرفة,"recognizing, insight, knowledge",\r
47,ar'ṯā (?),أَرْءْثَا,s.,معرفة,knowledge,\r
47,ar'á (plur. ar' ),أَرْءَ,s.,علم، معرفة,"science, knowledge",\r
47,ar'ántā,أَرْءَنْتَا,nom. ag.,عالم، رجل حكيم,"scholar, wise man",\r
47,ar'áux,أَرْءَأُخ,relat.,عارف، متعلم,"knowing, learned",\r
47,ar'igáux,أَرْءِجَأُخ,adj. negat.,جاهل,ignorant,\r
47,ar'-īs,أَرْءِيس,v. III A 2,أن يعلّم، يرشد,"to teach, instruct",\r
47,ar'-īs-īs,أَرْءِيسِيس,v. III B 1,أن يرشد، يُعرّف,"to instruct, make known",\r
47,ar'-īst,أَرْءِيسْت,v. V A 2,أن يصبح معروفًا، يُتعرف عليه,"to become known, be recognized",\r
47,ar'īstáux,أَرْءِيسْتَأُخ,relat.,معروف,known,\r
47,ar'istigáux,أَرْءِسْتِجَأُخ,adj. negat.,غير معروف، غريب,"unknown, foreign",\r
47,ar'-īst-īṅ,أَرْءِيسْتِي,v. VI A 2,أن يتعرف بعضهم على بعض,to get to know one another,\r
47,ar'-īn-īs,أَرْءِينِيس,v. VI B,أن يُعرّف بعضهم ببعض,to make known to one another,\r
47,ar'adóm,أَرْءَدُم,adj./nom. pr.,1) أخو 'Oqbés 2) ابن Aydakel، أبناء Ar'adom,"1) brother of 'Oqbés 2) son of Aydakel, sons of Ar'adom",\r
47,arab,أَرَب,v. 1,أن تغرب (الشمس)، يظلم؛ يكون أسود، داكن اللون، أسود مزرق,"to set (sun), become dark; be black, dark-coloured, black-blue",غرب\r
47,arabá (plur. aráb),أَرَبَ,s.,سواد، لون أسود/أزرق,"blackness, black/blue colour",\r
48,eráb-īr,إِرَبِير,denom. v. IV A 4,أن يكون أسود أو أزرق اللون,to be black or blue in colour,\r
48,eráb-rā (plur. eráb-īr),إِرَبْرَا,s.,طائر أزرق صغير طويل الذيل,small blue bird with long tail,\r
48,aráb (plur. -āt),أَرَب,s.,ظبي أرييل (Antilope Soemmeringii),Ariel antelope (Antilope Soemmeringii),\r
48,"ardbā (plur. aráb, arebá)",أَرْدْبَا,s.,سهب واسع غير مزروع، سهل، صحراء، وادٍ,"wide uncultivated steppe, plain, desert, wadi",\r
48,"arb, erb (plur. arf, erf)",أَرْب إِرْب,s.,قبر، مدفن,"grave, tomb",عرب\r
48,"arbá (plur. árfef, árfuf)",أَرْبَ,s.,1) قمر 2) شهر؛ أسماء المواسم/الأشهر مذكورة,1) moon 2) month; seasons/month names listed,\r
48,"erbánā, irbánā, rbánā (plur. erfán, irfán, rfán)",إِرْبَنَا إِرْبَنَا رْبَنَا,s.,سكة المحراث,ploughshare,حفر\r
49,arbīyā,أَرْبِييَا,num.,أربعون (في حساب الزمن فقط),forty (only in time reckoning),أربعون\r
49,arbī-rī,أَرْبِيرِي,adj. fem.,بقرة تُذبح بعد 40 يومًا من وفاة شخص إحياءً لذكراه,cow slaughtered 40 days after someone's death in memory,\r
49,arīd (plur. ares-án),أَرِيد,adj.,جديد,new,\r
49,urdī,أُرْدِي,s.,معسكر محصن للجنود,fortified camp for soldiers,اردو\r
49,arag,أَرَج,v. 1,أن يصعد، يرتقي (حوض حديقة مرتفع),"to climb up, ascend (raised garden bed)",عرج\r
49,aragná,أَرَجْنَ,nom. act.,صعود، تسلق,"ascent, climbing",\r
49,magábil aragná (?),مَجَبِل أَرَجْنَ,s. phrase,صعود الحضن (؟),ascent of the lap (?),\r
49,argná (plur. argán),أَرْجْنَ,s.,ارتفاع,height,\r
49,"arg-á, aríg (plur. árgeg)",أَرْجَ أَرِج,s.,سرير، منصة خشبية مرتفعة في مؤخرة منزل Bogos تُستخدم سريرًا للزواج,"bed, raised wooden platform in back of Bogos house used as marriage bed",\r
49,erga-t,إِرْجَت,s. abstr.,الصعود، عيد صعود المسيح,"Ascension, feast of Christ's Ascension",\r
49,arag-d,أَرَجْد,v. III A 3,أن يرفع,to lift up,\r
49,arag-s,أَرَجْس,v. V A 1,أن يُرفع، يُرفع عاليًا، يُسحب إلى أعلى,"to be raised, lifted, drawn up",\r
49,t-araga-s,تَرَجَس,v. passive,أن يصعد، يرتفع (جبل),"to ascend, rise (mountain)",\r
49,tárgasā (?),تَرْجَسَا,nom.,صعود، ارتفاع,"ascent, rise",\r
49,aragá,أَرَجَ,s.,ثمن، قيمة,"price, value",\r
49,aragī,أَرَجِي,interj.,لا تخف!,do not fear!,\r
49,argá (plur. árgeg),أَرْجَ,s.,علامة سن/مخلب أسد/نمر في لحم الحيوانات المهاجمة,tooth/claw mark of lion/panther in flesh of attacked animals,\r
49,erg,إِرْج,v. 1,أن يقضي النهار، يبقى/يتجول نهارًا,"to spend the day, stay/wander about during day",\r
50,erg-īs,إِرْجِيس,v. III A 2,أن يدع يقضي النهار؛ ينقذ، يحفظ من الهلاك,"to let spend the day; save, preserve from ruin",\r
50,erg-s-īs,إِرْجْسِيس,v. III B 2,أن يكون قد أنقذ / حمى,to have saved / protected,\r
50,erg-īst,إِرْجِيسْت,v. V A 2,أن ينقضي (النهار),(day) to be spent,\r
50,argīddi (indiv. argīddi-rā),أَرْجِيدْدِ,s. coll.,نوع من الأشجار، Celastrus inermis,"tree species, Celastrus inermis",\r
50,"arhó (plur. -t, indiv. arhó-rā)",أَرْهُ,s.,عجل عمره 1-2 سنة,calf 1-2 years old,\r
50,arak,أَرَك,v. 2,أن يصالح، يعقد سلامًا,"to reconcile, make peace",\r
50,erká,إِرْكَ,nom.,تسوية، وساطة سلام,"settlement, peace mediation",\r
50,arak-áux,أَرَكَأُخ,relat.,سفير سلام، صانع سلام,"ambassador of peace, peacemaker",\r
50,arak-ántā,أَرَكَنْتَا,nom. ag.,صانع سلام، وسيط,"peacemaker, mediator",\r
50,aragá (plur. arák),أَرَجَ,s.,ثمن، قيمة، موضوع مقارنة/تجارة,"price, value, object of comparison/trade",\r
50,arak-īs,أَرَكِيس,v. III A 2,أن يكون السلام قد تم بوساطة,to have peace mediated,\r
50,arak-s,أَرَكْس,v. V A 1,أن يتصالح، يعقد سلامًا,"to be reconciled, make peace",\r
50,arak-s-īṅ,أَرَكْسِي,v. VI A 1,أن يتصالح بعضهم مع بعض,to reconcile with one another,\r
50,erīk (plur. erkúk),إِرِيك,s.,سن,tooth,حنك\r
51,erkū-i (?),إِرْكُوإِ,s. fem.,سن صغير، خاصة القاطع,"small tooth, esp. incisor",\r
51,"erakúā, erakúā, rákkā, rákkā (plur. erúk, erúk)",إِرَكُأَا إِرَكُأَا رَكْكَا رَكْكَا,s.,كيس جلدي، جوال؛ متاع,"leather bag, sack; belongings",\r
51,aram,أَرَم,v. 2,أن يعشب، يقلع الأعشاب,"to weed, pull weeds",\r
51,arámend (?),أَرَمِنْد,nom. act.,تعشيب,weeding,\r
51,aram-īs,أَرَمِيس,v. III A 2,أن يكون قد عشّب,to have weeded,\r
51,aram-s,أَرَمْس,v. V A 1,أن يُعشّب,to be weeded,\r
51,eruhá (plur. erúh),إِرُهَ,s.,دمعة؛ جمع: نواح، دموع على المتوفى,"tear; plur. lamentation, tears for deceased",محن\r
51,eruh-r,إِرُهْر,v. IV A 3,أن يبكي، يذرف الدموع,"to weep, shed tears",\r
51,eruh-r-īs,إِرُهْرِيس,v. IV B 3,أن يُبكي,to make weep,\r
51,arará (plur. arár),أَرَرَ,s.,رصاصة، كرة رصاص للرمي,"bullet, lead ball for shooting",\r
51,arī-rā,أَرِيرَا,adv.,في مكان آخر,elsewhere,\r
51,erdárā (plur. erdár),إِرْدَرَا,s.,منصة حارس الحقل بجوار مخزن الذرة لإخافة الحيوانات/الطيور,field-watcher's scaffold by corn store to scare animals/birds,\r
51,"erérā, erdérā, réṛā",إِرِرَا إِرْدِرَا رِأَا,s.,1) غناء أنفي للصلوات 2) نوع نبات شجيري؛ شراب من الجذر ضد العين الشريرة/السحر,1) nasal singing of prayers 2) shrubby plant species; root drink against evil eye/bewitchment,\r
52,erérā másqal (?),إِرِرَا مَسْقَل,s.,نوع نبات ذو صلة يُستخدم للأغراض نفسها,related plant species used for same purposes,\r
52,arvérāh (?),أَرْڤِرَاه,s.,صهر,brother-in-law,\r
52,ervérā (plur. erót),إِرْڤِرَا,s.,ارتفاع، تل، جبل,"height, hill, mountain",\r
52,errá,إِرْرَ,s.,سكر، نشوة,"drunkenness, intoxication",\r
52,aras,أَرَس,v. 1,أن يحرث، يفلح,"to plough, till",حرث\r
52,arasā,أَرَسَا,s.,حرّاث، عامل زراعي مستأجر بأجر مشروع,"ploughman, farmhand hired for lawful wage",\r
52,arasā is (?),أَرَسَا إِس,v. phrase,أن يستأجر حرّاثًا,to take on a ploughman,\r
52,arasī-ux,أَرَسِيأُخ,adj. possess.,خاص بالحرّاث,belonging to the ploughman,\r
52,arás-ux,أَرَسُخ,relat. perf./nom. propr.,من شق الأخاديد؛ سيل في وادي Keren,one who has drawn furrows; torrent in Keren valley,\r
52,arasnár,أَرَسْنَر,s.,عمل حقلي؛ أجر الحرّاث,field work; wage for ploughman,\r
52,aras-t,أَرَسْت,v. IV A 1,أن يؤجر نفسه حرّاثًا,to hire oneself as ploughman,\r
52,arsaġī (?),أَرْسَغِي,s.,نملة سوداء,black ant,\r
52,arvánux (?),أَرْڤَنُخ,n. pr. m.,اسم سيول,name of torrents,\r
52,arat,أَرَت,v. 1,أن يرقد، يعسكر في الظل (ماشية ترعى في الساعات الحارة),"to lie down, camp in shade (grazing cattle in hot hours)",عرس\r
52,arat-īs,أَرَتِيس,v. III A 2,أن يدع يعسكر، يسوق الماشية إلى الظل للمعسكر,"to let camp, drive cattle into shade to camp",\r
53,"arát, 'arát (plur. -át)",أَرَت ءَرَت,s.,معسكر؛ سرير، هيكل سرير متنقل (angareb),"camp; bed, portable bedstead (angareb)",\r
53,ert,إِرْت,v. 1,أن تحمل (انظر er),to become pregnant (see er),\r
53,arwé (plur. arwáit),أَرْوِ,s.,حيوان بري؛ وحش، ثعبان,"wild animal; beast, serpent",\r
53,irû y,إِرُو ي,v. 1,أن يكون مستويًا، متساويًا (انظر arí-ux),"to be even, equal (see arí-ux)",\r
53,arawitá (plur. aráwit),أَرَوِتَ,s.,دودة شريطية,tapeworm,\r
53,arawdý,أَرَوْد,n. pr. m.,اسم مقاطعة في Mensa,name of a district in Mensa,\r
53,aryám,أَرْيَم,s.,ارتفاع، سماء,"height, heaven",\r
53,asó (plur. asís),أَسُ,s.,حمى متقطعة؛ نوبات حمى,intermittent fever; fever attacks,\r
53,-ēs,إِيس,suffix (in names),مختصر من Yasūs / يسوع، في أسماء الأعلام المركبة,"shortened from Yasūs / Jesus, in compound proper names",\r
53,"es, is",إِس إِس,v. 2,أن يصنع، يفعل؛ يؤسس/يبني؛ يحضّر (طعامًا)؛ يقضي (وقتًا)؛ يعيّن/يستأجر؛ يعطي/يضع؛ يعقد (اجتماعًا),"to make, do; found/build; prepare (food); spend (time); appoint/hire; give/put; hold (assembly)",\r
53,esná,إِسْنَ,nom. act.,صنع، فعل,"making, doing",\r
53,esáux,إِسَأُخ,relat. pres.,صانع، فاعل,"maker, doer",\r
54,is-īs,إِسِيس,v. III A 2,أن يكون قد صنع,to have made,\r
54,is-is-īs,إِسِسِيس,v. III B 2,أن يجعل شخصًا يصنع,to cause someone to make,\r
54,is-t,إِسْت,v. IV A 1,أن يُصنع,to be made,\r
54,ezé,إِزِ,adv.,الآن,now,\r
54,isí,إِسِ,n. pr. f.,جبل على الضفة اليمنى لـ Ansaba عند Tschabbab,mountain on right bank of Ansaba at Tschabbab,\r
54,us-árī,أُسَرِي,adj. fem.,أنثى (انظر nas),female (see nas),\r
54,asdamam,أَسْدَمَم,v. 1,أن يندهش (انظر damam),to be astonished (see damam),\r
54,asfar (fem. -ī),أَسْفَر,adj.,أصفر، وأيضًا أخضر,"yellow, also green",\r
54,assaqītō,أَسْسَقِيتُو,n. pr.,مكان في Mensa,place in Mensa,\r
54,estīja ibn kalb,إِسْتِييَ إِبْن كَلْب,s.,خفاش (يُسمى أيضًا girkā 'árab),bat (also called girkā 'árab),\r
54,eskí,إِسْكِ,interj.,انظر! انظر! بإذنك!,look! see! with permission!,\r
54,eskis y,إِسْكِس ي,v. 1,أن ترقص (امرأة، فتاة),"to dance (woman, girl)",\r
54,asqarōt-ux,أَسْقَرُوتُخ,nom. pr.,يهوذا الإسخريوطي,Judas Iscariot,\r
54,asallīl,أَسَلْلِيل,n. pr. m.,جبل جنوب غرب هضبة 'Amer,mountain southwest of plateau of 'Amer,\r
54,ismā,إِسْمَا,n. pr. f.,اسم علم (امرأة),proper name (woman),\r
54,ismā'ēl,إِسْمَاءِيل,n. pr. m.,إسماعيل؛ الإسماعيليون,Ishmael; Ishmaelites,\r
54,isrā'ēl,إِسْرَاءِيل,"n. pr. m., adj.",إسرائيل؛ يهودي؛ خاص بإسرائيل,Israel; Jewish; belonging to Israel,\r
54,azīmat,أَزِيمَت,s.,وجبة عظيمة، مهرجان، عيد,"great meal, festival, feast",\r
54,asrádī (plur. -t),أَسْرَدِي,s.,نحاس؛ نقود نحاسية، عملة نحاسية,"copper; copper money, a copper coin",\r
54,astantan,أَسْتَنْتَن,v. 1,أن يعتبر، يفكر (انظر natan),"to consider, reflect (see natan)",\r
54,astar,أَسْتَر,s.,سماء، فلك,"heaven, firmament",\r
55,ástar-ux,أَسْتَرُخ,adj. poss.,سماوي,heavenly,\r
55,astaryó,أَسْتَرْيُ,n. pr.,الشهر الثاني في hagay (انظر arbá),second month in hagay (see arbá),\r
55,ašā (plur. aš),أَشَا,s.,ورقة، ورقة شجرة,"leaf, tree leaf",\r
55,ašā baddán,أَشَا بَدْدَن,s.,نبات متسلق ذو أشواك ملتصقة ورائحة كريهة,climbing plant with burrs and bad smell,\r
55,ašā legáb,أَشَا لِجَب,s.,نوع من النباتات,a plant species,\r
55,ašā tiniqtá,أَشَا تِنِقْتَ,s.,نوع معين من النباتات,a particular plant species,\r
55,ašā,أَشَا,nom. pr. fem.,اسم علم (امرأة),proper name (woman),\r
55,"īš, eš",إِيش إِش,v. 2,أن يلعن، يشتم,"to curse, revile",\r
55,išná,إِشْنَ,nom. act.,لعن,cursing,\r
55,išá (plur. iš),إِشَ,subst.,كلمة لعن، إهانة,"curse word, insult",\r
55,iš-īs,إِشِيس,v. III A 2,أن يستفز للعن,to provoke to curse,\r
55,iš-t,إِشْت,v. IV A 1,أن يلعن نفسه؛ يُلعن,to curse oneself; be cursed,\r
55,oš y,أُش ي,v. 1,أن يتجول بلا هدف (انظر 'oš y),to wander aimlessly (see 'oš y),\r
55,"as'ál, aš'ál (plur. ašá'il)",أَسْءَل أَشْءَل,s.,حيوان، بقرة، حصان إلخ ذو شريط أبيض على الوجه,"animal, cow, horse etc. with white stripe on face",اشعل\r
55,tālā as'ál,تَالَا أَسْءَل,s. phrase,حيوان أحمر اللون ذو شريط أبيض على الوجه,red-coloured animal with white stripe on face,\r
55,arabá as'ál,أَرَبَ أَسْءَل,s. phrase,أسود ذو شريط أبيض,black with white stripe,\r
55,asīb,أَسِيب,v. 1,أن يضم، يضع معًا/فوق بعض؛ يضاعف، يعطي الضعف,"to join, lay together/over one another; double, give double",\r
55,esībā (plur. īsīf),إِسِيبَا,s.,زيادة، نسبة مئوية؛ مائة ضعف,"increase, percent; hundredfold",\r
55,asīb-īs,أَسِيبِيس,v. III A 2,أن يكون قد وضع معًا، ضاعف,"to have laid together, doubled",\r
56,asīb-s,أَسِيبْس,v. V A 1,أن يُضاعف، يُكرر، يُجدد,"to be doubled, repeated, renewed",\r
56,asībáux,أَسِيبَأُخ,relat.,مضاعف، مجدد,"doubled, renewed",\r
56,asīb-dībba,أَسِيبْدِيبْبَ,nom. pr.,«التل المزدوج»، سلسلة غرب وادي Baqlaux,"'double hill', ridge west of wadi Baqlaux",\r
56,asībīlō (plur. asábbel),أَسِيبِيلُو,s.,أمعاء، مصران (انظر sbīlō),"intestine, gut (see sbīlō)",\r
56,ishāqān,إِسْهَاقَان,n. pr. m.,سلف أسرة الزعامة في Mensa؛ Beni I.,ancestor of chiefly family in Mensa; Beni I.,\r
56,askalálā (plur. askalál),أَسْكَلَلَا,s.,عجل صغير جدًا، من بضعة أيام إلى سنة,"very young calf, few days to a year old",\r
56,"askará, 'askará",أَسْكَرَ ءَسْكَرَ,s.,تاجر متجول,itinerant trader,عسكر\r
56,asálā (plur. asál),أَسَلَا,s.,شجرة ذات ثمار صالحة للأكل، carissa edulis,"tree with edible fruits, carissa edulis",\r
56,asál-ux,أَسَلُخ,nom. pr.,جدول يصب في Da'ari، تصطف على جانبيه أشجار aschal,"brook flowing into Da'ari, lined with aschal trees",\r
56,"ašar, ašar",أَشَر أَشَر,v. 1,أن يقدم هدية (انظر 'ašar),to make a gift (see 'ašar),\r
56,asārá,أَسَارَ,nom. pr. loci,مكان عند مخرج وادي Bogos، هرم قبر Gabre-Tarqes,"place at exit of Bogos valley, tomb pyramid of Gabre-Tarqes",\r
56,aser,أَسِر,v. 2,أن يقطع الحبوب,to cut grain,\r
56,aser-īs,أَسِرِيس,v. III A 2,أن يكون قد قطع الحبوب,to have grain cut,\r
56,aser-s,أَسِرْس,v. V A 1,أن تُقطع (الحبوب),to be cut (grain),\r
56,māsīr,مَاسِير,s.,منجل,sickle,\r
56,esarīf,إِسَرِيف,s.,ذرة صفراء,maize,\r
56,asāš,أَسَاش,v. 1,أن يسرع، يعجل,"to hurry, hasten",حاشى\r
57,iššá,إِشْشَ,nom.,عجلة، سرعة,"haste, hurry",\r
57,asāšántā,أَسَاشَنْتَا,nom. ag.,من يسرع,one who hurries,\r
57,asāš-d,أَسَاشْد,v. III A 3,أن يحث على العجلة,to urge to haste,\r
57,asuw,أَسُو,v. 2,أن يخصي (الماشية الذكور),to castrate (male cattle),خصى\r
57,asūnā,أَسُونَا,nom. act.,إخصاء,castration,\r
57,asuw-ánā (plur. asuw-án),أَسُوَنَا,nom. concr.,حيوان مخصي,castrated animal,\r
57,asuw-īs,أَسُوِيس,v. III A 2,أن يكون قد خصى,to have castrated,\r
57,asū-s,أَسُوس,v. V A 1,أن يُخصى / يُقطع,to be castrated / cut,\r
57,et,إِت,v. 1,أن يكون ضعيفًا؛ يكون/يصبح متعبًا؛ يكون/يصبح لينًا,to be weak; be/become tired; be/become soft,\r
57,et-es,إِتِس,v. III A 2,أن يُتعب، يُليّن,"to make tired, soft",\r
57,"et-est, est",إِتِسْت إِسْت,v. V A 2,أن يصبح متعبًا، لينًا,"to become tired, softened",\r
57,-ūt,أُوت,gerundive suffix,لاحقة: على وشك / من أجل أن,suffix: about to / in order to,\r
57,"etobá, itūbá, itūb",إِتُبَ إِتُوبَ إِتُوب,s. m.,سرة,navel,\r
57,atmasal,أَتْمَسَل,v. 1,أن يقنع (انظر masal),to persuade (see masal),\r
57,atar,أَتَر,s.,حمص (انظر 'atar),chickpea (see 'atar),\r
57,atay,أَتَي,v. 1,أن يصل، يبلغ، يدخل,"to arrive, reach, enter",\r
57,atayná,أَتَيْنَ,nom. act.,وصول، دخول,"arrival, entry",\r
57,atay-s,أَتَيْس,v. III A 1,أن يدع يدخل، يُدخل,"to let enter, bring in",\r
57,itīyé (plur. -tāt),إِتِييِ,s. f.,سيدة نبيلة، رفيعة (= tadará),"noble, high lady (= tadará)",\r
57,atā',أَتَاء,v. 1,أن يحرر، يطلق (عبدًا)، يمنح الحرية,"to free, release (slave), grant freedom",\r
58,aû I,أَأُو إِ,pron. interrog.,من؟ أي؟,who? which?,\r
58,awá,أَوَ,pron.,ماذا؟,what?,\r
59,aû II,أَأُو إِإِ,v. 1,أن يكون فوق، أعلى من شيء؛ أعلى مكانة,"to be above, over something; higher placed",\r
59,awā-āux,أَوَاأَاأُخ,relat.,فوق، واقع أعلى,"above, situated over",\r
59,awā,أَوَا,s.,جانب علوي، قمة,"upper side, top",\r
59,awāy,أَوَاي,s.,ما هو فوق؛ فوق (في حالة النصب),what is above; above (accus.),\r
59,uw,أُو,v. 1,أن يعطي,to give,\r
59,āná,أَانَ,nom. act.,إعطاء,giving,\r
59,uwántā,أُوَنْتَا,nom. ag.,معطٍ,giver,\r
59,"ānā (plur. ān, uwā)",أَانَا,nom. abstr.,قربان، هدية,"offering, gift",\r
59,uw-īs,أُوِيس,v. III A 2,أن يكون قد أعطى,to have given,\r
59,â-st,أَاسْت,v. V A 2,أن يُعطى,to be given,\r
59,awdád,أَوْدَد,v. 1,أن يقرض مالًا أو أشياء ثمينة,to lend money or valuables,\r
59,awdád-s,أَوْدَدْس,v. V A 1,أن يتلقى قرضًا، يصبح مدينًا,"to receive a loan, become debtor",\r
59,awdúj,أَوْدُي,s.,إعلان، أمر رسمي,"proclamation, official order",\r
59,awshé (plur. -tāt),أَوْسْهِ,s.,نوع من الأشجار، cordia abessinica,"tree species, cordia abessinica",\r
59,aûqé,أَأُوقِ,n. pr. m.,سلف Halhal,ancestor of Halhal,\r
59,aûqé-qǔr,أَأُوقِقُر,n. pr.,أهل Halhal,people of Halhal,\r
60,awāl,أَوَال,s.,فيل صغير (انظر 'awal),young elephant (see 'awal),\r
60,aûlántō (plur. -t),أَأُولَنْتُو,s.,مشوي خاصرة / قطعة خاصرة (؟),loin roast / loin piece (?),\r
60,awiltō,أَوِلْتُو,s.,بظر (انظر 'awiltó),clitoris (see 'awiltó),\r
60,uwān,أُوَان,s.,وقت، ساعة,"time, hour",اوان\r
60,aûrā (plur. aûrar),أَأُورَا,s.,عراف، مفسر العلامات,"soothsayer, interpreter of signs",\r
60,awšarō (plur. -t),أَوْشَرُو,s.,نوع من الذرة الرفيعة، ينضج أبكر من ar، أقل جودة,"species of durra/sorghum, ripens earlier than ar, inferior quality",\r
60,"aût, 'aût",أَأُوت ءَأُوت,v. 1,أن يكون أقوى، أقدر,"to be stronger, mightier",\r
60,aûtā,أَأُوتَا,nom.,قوة متفوقة، سيادة,"superior power, supremacy",\r
60,aût-īs,أَأُوتِيس,v. III A 2,أن يساعد على السيادة / النصر,to help to supremacy / victory,\r
60,aût-t,أَأُوتْت,v. IV A 1,أن يثبت أنه الأقدر، ينتصر,"to prove mightier, conquer",\r
60,awšáwan-d,أَوْشَوَنْد,v. 1,أن يشك (انظر wawan),to doubt (see wawan),\r
60,awāy-sī,أَوَايْسِي,adv.,فوق (انظر aû II),above (see aû II),\r
60,aydákel,أَيْدَكِل,n. pr. m.,اسم علم (رجل),proper name (man),\r
60,ay-fal-ya,أَيْفَلْيَ,phrase,لا، لن أفعل (انظر fal),"no, I will not (see fal)",\r
60,aylat,أَيْلَت,n. pr. loci,مكان استحمام للبدو، على مسيرة يوم شمال غرب Massaua,"Bedouin bathing place, a day's journey NW of Massaua",\r
60,ayrás'ī,أَيْرَسْءِي,n. pr. m.,اسم علم (رجل، «المنسي»),"proper name (man, 'forgotten')",\r
60,'y y,ءْي ي,v. 1,أن يئن، يتنهد من الألم، الحزن,"to groan, sigh from pain, sadness",\r
60,'ablal,ءَبْلَل,v.,"أن يلف (اقرأ 'ablal, ablal؛ انظر balal)","to wrap up (read 'ablal, ablal; see balal)",\r
60,'ebalá,ءِبَلَ,s.,مكيال حبوب (انظر ebalá),a grain measure (see ebalá),\r
60,'obal,ءُبَل,s.,طرفاء (انظر obal),tamarisk (see obal),\r
61,"'abar, abar",ءَبَر أَبَر,v. 1,أن يكون/يصبح هزيلًا، جافًا؛ يذبل، يضمحل,"to be/become lean, dry; wither, waste away",\r
61,'abár,ءَبَر,s.,جفاف، هزال,"drought, leanness",\r
61,'abas-s,ءَبَسْس,v. III A 1,أن يجعل يذبل، يضمحل,"to make wither, waste away",\r
61,'abay,ءَبَي,v. 1,أن يصبح كبيرًا/عظيمًا,to become big/great,\r
61,ta'abay,تَءَبَي,v.,أن يجعل نفسه كبيرًا، يتباهى، يتكبر,"to make oneself big, boast, be proud",\r
61,ta'abayná,تَءَبَيْنَ,nom. act.,كبرياء، غطرسة,"pride, arrogance",\r
61,má'bay,مَءْبَي,n. pr. m.,ابن Damat,son of Damat,\r
61,'ad,ءَد,s.,قبيلة، عشيرة (انظر ad I),"tribe, clan (see ad I)",\r
61,'addal,ءَدْدَل,v. 1,أن يوزع، يسلم؛ يقارن، يجري مقارنة,"to distribute, hand out; compare, draw comparison",جذر جزل\r
61,'addal-īs,ءَدْدَلِيس,v. III A 2,أن يكون قد وزع، سلم,"to have distributed, handed out",\r
61,'addal-s,ءَدْدَلْس,v. V A 1,أن يُوزع؛ يقارن نفسه، يُساوى بـ,"to be distributed; compare oneself, be equated with",\r
61,"'idám, 'edám",ءِدَم ءِدَم,s.,موعد، مكان لقاء,"rendezvous, meeting place",\r
61,'idám y,ءِدَم ي,v. 1,أن يعطي موعدًا / يحدد لقاءً,to give a rendezvous / assign meeting,\r
61,'adat,ءَدَت,s.,عادة، استعمال، مظهر الشيء,"custom, usage, appearance of a thing",\r
61,'adday (sing. 'adayá),ءَدْدَي,s. coll.,نوع من الأشجار، تُستخدم ثماره ضد آلام المعدة,"tree species, fruits used against stomach pains",\r
61,'afay,ءَفَي,v. 1,أن ينظر، يراقب، يفحص عن قرب,"to look, watch, examine closely",\r
61,'afay-īs,ءَفَيِيس,v. III A 2,أن يدع ينظر؛ يُري,to let look; show,\r
61,'afay-s,ءَفَيْس,v. V A 1,أن يُنظر إليه، يُشاهد,"to be looked at, viewed",\r
61,máfay,مَفَي,s.,مرآة,mirror,\r
62,'afiyat,ءَفِيَت,s.,صحة,health,\r
62,"'afiyát-ux (fem. -rī, plur. -û)",ءَفِيَتُخ,adj.,صحي، سليم,healthy,\r
62,'agiā (plur. aug),ءَجِأَا,s.,لون بني (للماشية فقط),brown colour (of cattle only),\r
62,'agal,ءَجَل,v. 1,أن ينحني، يتقوس,"to bend, curve",\r
62,'aqlá,ءَقْلَ,nom.,انحناء، تقوس,"bending, curve",\r
62,'agal-īs,ءَجَلِيس,v. III A 2,أن يكون قد حنى,to have bent,\r
62,'agal-s,ءَجَلْس,v. V A 1,أن يُحنى,to be bent,\r
62,'agaû (sing. 'agaûá),ءَجَأُو,s.,شوفان بري النمو، نوع من الأندروبوجون,"wild-growing oats, an andropogon",\r
62,'aqab,ءَقَب,v. 1,أن يكون ثقيلًا (انظر aqab),to be heavy (see aqab),\r
62,'aqafá,ءَقَفَ,n. pr. loci,مكان في أراضي Ta'a-qur,place in territory of Ta'a-qur,\r
62,"'auq, 'auq",ءَأُق ءَأُق,s. collect.,ماء,water,\r
62,'áqǔä,ءَقُأَ,s. sing.,قطرة ماء,a drop of water,\r
62,"'auqǔ-āux (fem. -ārī, plur. -aû)",ءَأُقُأَاأُخ,adj.,حامل ماء,water carrier,\r
62,'aqab,ءَقَب,v. 1,أن يتسلق إلى أعلى,to climb up,\r
62,aqabá,أَقَبَ,nom.,مرتفع شديد الانحدار، صعود,"steep height, ascent",عقبة\r
62,ta'aqab,تَءَقَب,v.,أن يتسلق إلى أعلى,to climb up,\r
62,ti'qebá,تِءْقِبَ,nom.,صعود (جبل),ascent (of mountain),\r
62,ta'aqab-d,تَءَقَبْد,v. III A 3,أن يساعد على التسلق إلى أعلى,to help climb up,\r
62,ta'aqab-s,تَءَقَبْس,v. V A 1,أن يُحمل / يُنقل إلى أعلى,to be carried / conveyed up,\r
62,'oqbá,ءُقْبَ,nom. pr. m.,اسم علم، يستخدمه Tigre في Bogos بمعنى يحمي,"proper name, used by Tigre in Bogos for protect",\r
63,'oqbá-'aqatós,ءُقْبَءَقَتُس,n. pr. m.,ابن Ibtoy، صديق Tesa-Gergis (Agba-Christos),"son of Ibtoy, friend of Tesa-Gergis (Agba-Christos)",\r
63,'oqbá-gergis,ءُقْبَجِرْجِس,n. pr. m.,رجل من Habab,a Habab man,\r
63,'oqbés,ءُقْبِس,nom. prop. m.,ابن 'Oqbá-'aqatós؛ ابن Hadembes,son of 'Oqbá-'aqatós; son of Hadembes,\r
63,'aqaq,ءَقَق,v. inus.,جذر (انظر المشتق),root (see derivative),\r
63,'uqūq (plur. -ān),ءُقُوق,adj.,سمين، بدين,"fat, corpulent",\r
63,"'aqal, 'aqil",ءَقَل ءَقِل,s.,ذكاء، فطنة,"cleverness, intelligence",عقل\r
63,'aqel is,ءَقِل إِس,v. 2,أن يستخدم الذكاء، يكون ذكيًا,"to use cleverness, be clever",\r
63,"'aqal-ux (fem. -dī, plur. -û)",ءَقَلُخ,adj.,ذكي,clever,\r
63,"'aqal-t-ux (fem. -rī, plur. -û)",ءَقَلْتُخ,adj.,ذكي (صيغة انعكاسية),clever (reflexive form),\r
63,'uqār (plur. 'uqāq),ءُقَار,s.,قربة زبدة؛ كيس جلدي لحفظ السمن,butter skin; leather sack for keeping clarified butter,\r
63,'uqū-r-ux (plur. -aû),ءُقُورُخ,adj. poss.,مزود بالسمن (؟),ghee supplier (?),\r
63,'īl (plur. 'īlīl),ءِيل,s.,عين,eye,عين\r
63,'īl šebkā (plur. 'īlīl šibīk),ءِيل شِبْكَا,s. phrase,رمش,eyelash,\r
63,"'īl-ux (fem. -dī, plur. -û)",ءِيلُخ,adj. poss.,أعور (lá 'īl-ux),one-eyed (lá 'īl-ux),\r
63,"'ela, 'ála (plur. 'ál)",ءِلَ ءَلَ,s.,بئر، نبع (= abā),"well, spring (= abā)",عين\r
63,ála bār'ūt,أَلَ بَارْءُوت,n. pr.,صهريج في Tschendiq حفره Katum,cistern in Tschendiq dug by Katum,\r
63,ála çinqáy,أَلَ إِنْقَي,n. pr.,بئر في Mensa,well in Mensa,\r
63,'elbáy (plur. 'elábbe),ءِلْبَي,s.,رقبة؛ ظهر,neck; back,\r
63,'alal,ءَلَل,v.,"1) أن يصدأ، يصبح صدئًا 2) يميز، يتعرف (انظر alal II, III)","1) rust, become rusty 2) distinguish, recognise (see alal II, III)",\r
64,'alalá (plur. 'alál),ءَلَلَ,s.,قطعة ذيل الماشية، لحم عند قاعدة الذيل,"tail piece of cattle, meat at tail base",\r
64,'alam,ءَلَم,v. 1,أن يعلّم، يحدد,"to mark, designate",\r
64,'alamāux,ءَلَمَاأُخ,n. pr. m.,جدول بين جبال Darmusch وBambi يصب في Oqina kirdaux,brook between Darmusch and Bambi mountains flowing into Oqina kirdaux,\r
64,'elīm,ءِلِيم,s.,كومة حجرية اصطناعية حيث مات شخص فجأة / قُتل,artificial stone heap where someone died suddenly / was murdered,\r
64,'alam,ءَلَم,s.,عالم (كلمة Bilin هي brjär),world (Bilin word brjär),\r
64,"'alat, alat",ءَلَت أَلَت,s.,أصل، نسب، سلالة، فرع,"origin, descent, lineage, branch",\r
64,'alawāny-ā (plur. -ī),ءَلَوَانْيَا,s.,متشرد، جوال,"vagabond, tramp",\r
64,'alay,ءَلَي,v. 1,أن يهاجر؛ ينبذ الوطن والقوانين، يتمرد، يُنبذ,"to emigrate; renounce home and laws, rebel, be outlawed",\r
64,'alayná,ءَلَيْنَ,nom. act.,هجرة، تمرد,"emigration, rebellion",\r
64,'alayántā,ءَلَيَنْتَا,nom. ag.,متمرد، مهاجر,"rebel, emigrant",\r
64,'alay-d,ءَلَيْد,v. III A 3,أن يسبب الهجرة، التمرد، الانشقاق,"to cause emigration, rebellion, defection",\r
64,'alay-s,ءَلَيْس,v. V A 1,أن يُطرد من الوطن,to be expelled from home,\r
64,'alayantáux,ءَلَيَنْتَأُخ,relat.,متشرد هارب، كسول (إهانة),"runaway vagabond, idler (insult)",\r
64,'elā y,ءِلَا ي,v. denom. 1,أن يكون هاربًا مضطهدًا,to be a persecuted fugitive,\r
64,"'ambelá, 'anbelá (plur. 'anfel)",ءَمْبِلَ ءَنْبِلَ,s.,تيس,he-goat,\r
65,'amam,ءَمَم,v. 1,أن يغطي، يحجب؛ يكمم الفم لمنع الصراخ,"to cover, veil; gag mouth to prevent screaming",\r
65,'amámnā,ءَمَمْنَا,nom. act.,تغطية، حجب,"covering, veiling",\r
65,'amamántā,ءَمَمَنْتَا,nom. ag.,من يغطي,one who covers,\r
65,'emmá,ءِمْمَ,s.,قماش لتغطية شيء,cloth for covering an object,\r
65,'amam-īs,ءَمَمِيس,v. III A 2,أن يكون قد غطى، حجب,"to have covered, veiled",\r
65,'amam-s,ءَمَمْس,v. V A 1,أن يُغطى، يُحجب,"to be covered, veiled",\r
65,'amīr,ءَمِير,s.,قدر، مصير,"fate, destiny",امر\r
65,'amér,ءَمِر,n. pr. loci,مكان في Ad-damat,place in Ad-damat,\r
65,"'amér-d-ux (fem. -rī, plur. -ā)",ءَمِرْدُخ,adj. poss.,خاص بـ 'Amer (مثل ثعلب 'Amer),of 'Amer (e.g. fox of 'Amer),\r
65,"'īn, 'in",ءِين ءِن,s.,1) اسم مكان في Ad-Sta-Maryam 2) فضلات على شكل عين أو كرة (الماعز إلخ),1) place name in Ad-Sta-Maryam 2) eye- or ball-shaped excrement (goat etc.),\r
65,'onā,ءُنَا,n. pr. loci,عاصمة Schibot في Bogos,capital of Schibot in Bogos,\r
65,'anbelá,ءَنْبِلَ,s.,تيس (انظر 'ambelá),he-goat (see 'ambelá),\r
65,'ander (plur. 'andder),ءَنْدِر,s.,بخور، راتنج، صمغ,"incense, resin, gum",\r
65,'anef,ءَنِف,s.,1) أنف 2) إكراه، قوة,"1) nose 2) compulsion, force",\r
65,"'anaf, annaf",ءَنَف أَنْنَف,v. denom. 1,أن يجبر، يكره,"to force, compel",\r
66,"'anaf-īs, 'annaf-īs",ءَنَفِيس ءَنْنَفِيس,v. III A 2,أن يكون قد قاد من الأنف (جمل)؛ يجبر,to have led by nose (camel); compel,\r
66,"'anaf-s, 'annaf-s",ءَنَفْس ءَنْنَفْس,v. V A 1,أن يُجبر؛ يجبر نفسه,to be forced; force oneself,\r
66,'anefnīf y,ءَنِفْنِيف ي,v. 1,أن يتكلم من الأنف، يخنخن,"to speak through nose, nasalise",\r
66,"'er, 'ër",ءِر ءْر,v. 1,أن يستقر بعد التجوال؛ يصل، يعود إلى الوطن؛ يدخل حجرة العروس,"to settle after wandering; arrive, come home; enter bridal chamber",حار\r
66,'ërná,ءْرْنَ,nom. act.,استقرار، وصول، دخول,"settling, arrival, entry",\r
66,'ërántā,ءْرَنْتَا,nom. ag.,مستقر، من يصل,"settler, one who arrives",\r
66,'ërá (plur. 'ër),ءْرَ,s.,دخول، هجرة واردة,"entry, immigration",\r
66,'ë-s,ءْس,v. III A 1,أن يعيد إلى الوطن,to bring home,\r
66,'ë-s-īs,ءْسِيس,v. III B 2,أن يكون قد أعاد إلى الوطن,to have brought home,\r
66,'ër-s,ءْرْس,v. V A 1,أن يُعاد إلى الوطن,to be brought home,\r
66,'eré (plur. -tāt),ءِرِ,s.,صبار,aloe,\r
66,'arab,ءَرَب,v. 1,أن يصبح أعمى,to become blind,\r
66,'arabná,ءَرَبْنَ,nom. act.,أن يصبح أعمى,becoming blind,\r
66,'arbá,ءَرْبَ,nom. abstr.,عمى,blindness,\r
66,"'arab (fem. 'arabī, plur. 'áraf)",ءَرَب,adj.,أعمى,blind,\r
66,'arab-d,ءَرَبْد,v. III A 3,أن يُعمي، يفقأ العيون,"to blind, put out eyes",\r
66,'arab-s,ءَرَبْس,v. V A 1,أن يُعمى,to be blinded,\r
66,'arīb (plur. 'aráyib),ءَرِيب,s.,تل، جبل,"hill, mountain",\r
66,'arb (plur. 'árfif),ءَرْب,s.,الجمعة,Friday,\r
66,'arbá (plur. 'arb),ءَرْبَ,s.,رهن في رهانات قضائية,pledge in judicial bets,عرب\r
67,'arb-īs,ءَرْبِيس,v. denom. III A 2,أن يطالب برهن، يقترح رهانًا، يبدأ دعوى,"to demand pledge, propose bet, start lawsuit",\r
67,'arb-īt,ءَرْبِيت,v. IV A 1,أن يعطي رهنًا، يراهن، يتقاضى,"to give pledge, bet, litigate",\r
67,'arbītántā,ءَرْبِيتَنْتَا,nom. ag.,متقاضٍ، مشاكس، مشاغب,"litigant, quarreller, brawler",\r
67,'arát,ءَرَت,s.,سرير، angareb (انظر arat),"bed, angareb (see arat)",\r
67,'azā,ءَزَا,s. coll.,سمك,fish,\r
67,'oš y,ءُش ي,v. 1,أن يتجول بلا هدف,to wander aimlessly,\r
67,'ašaq,ءَشَق,v.,أن يحب حميمًا,to love intimately,عشق\r
67,"'ašar, ašar, ašar",ءَشَر أَشَر أَشَر,v. 1,أن يحضر هدية,to bring a gift,\r
67,"'ešrát, 'ašrát",ءِشْرَت ءَشْرَت,s.,هدية، هدية طوعية، تقدمة,"gift, voluntary gift, present",\r
67,'ešrát-id,ءِشْرَتِد,phrase,كهدية، من باب اللطف,"as a gift, out of kindness",\r
67,"'atár, atár (sing. 'atard)",ءَتَر أَتَر,s. coll.,حمص,chickpeas,\r
67,'eṭá y,ءِطَ ي,v. denom. 1,أن يقيم خيمة العروس,to erect bridal tent,\r
67,'eṭá-rō (plur. -t),ءِطَرُو,s.,خيمة العروس,bridal tent,\r
67,'atmayá (plur. 'atmáy),ءَتْمَيَ,s.,نوع من الأشجار,a tree species,\r
67,'atan,ءَتَن,v. 1,أن يبخر (وعاء الحليب),to fumigate (milk vessel),\r
67,"mi'ṭán, mi'ṭīn",مِءْطَن مِءْطِين,s.,مكان يُبخر فيه وعاء الحليب؛ مكان سقي الماشية,place where milk vessel is fumigated; cattle watering place,\r
68,'eṭárō,ءِطَرُو,s.,خيمة العروس (انظر 'eṭá y),bridal tent (see 'eṭá y),\r
68,'awad,ءَوَد,v. 1,أن يضل؛ يكون غبيًا، بسيطًا؛ يصبح أصم,"to go astray; be stupid, simple; become deaf",\r
68,"'awād (fem. -ī, plur. 'awās)",ءَوَاد,adj.,بسيط، غبي؛ أحمق؛ أصم,"simple, stupid; fool; deaf",\r
68,'awadnár,ءَوَدْنَر,s.,غباء,stupidity,\r
68,'awas-d,ءَوَسْد,v. III A 3,أن يسحر، يسلب العقل بالسحر,"to bewitch, rob of reason by magic",\r
68,'awas-t,ءَوَسْت,v. IV A 1,أن يصبح مجنونًا؛ يُسحر,to become mad; be bewitched,\r
68,"'awdī, 'awdī",ءَوْدِي ءَوْدِي,s.,حيوان صغير، صغير فيل؛ مكان على الضفة اليمنى لـ Ansaba,"young animal, elephant calf; place on right Ansaba bank",\r
68,'awiltō (plur. -t),ءَوِلْتُو,s.,بظر,clitoris,\r
68,'át,ءَت,v. 1,أن يكون أقوى (انظر aût),to be stronger (see aût),\r
68,"'ayā, 'áyā (plur. 'ay, 'ay)",ءَيَا ءَيَا,s.,نسر,vulture,\r
68,'áyā séf-ux,ءَيَا سِفُخ,s.,نسر السيف، نوع من النسور,"sword-vulture, a vulture species",\r
68,'ayé (plur. -t),ءَيِ,s.,شجرة ذات ثمار حمراء لذيذة، ثلاث نوى في كل منها,"tree with tasty red fruits, three kernels each",\r
68,'ayb,ءَيْب,s.,حماية يمكن لنبيل Bogos حر كامل الدم أن يمنحها لعميل,protection a free full-blood Bogos noble can grant a client,\r
69,'ayg (plur. -eg),ءَيْج,s.,بحيرة، بركة، مستنقع,"lake, pond, swamp",\r
69,'ayan,ءَيَن,v. 1,أن يتجسس، يستطلع (= alīb-r),"to spy, scout (= alīb-r)",\r
69,'ayná (plur. 'ayn),ءَيْنَ,s.,جاسوس,spy,\r
69,'iyat (plur. 'ayáyt),ءِيَت,s.,شعلة نار؛ قطعة خشب في النار,firebrand; part of wood in fire,\r
69,-bā,بَا,emphatic particle,أداة توكيد,emphatic particle,\r
69,"be-, bī-",بِ بِي,präpos.,عند، بـ، بواسطة إلخ,"at, by, through etc.",\r
69,bi,بِ,v. 3,أن يفشل، يعجز؛ لا يجد، ينقص، يكون مفقودًا,"to fail, be unable; not find, lack, be missing",\r
69,bi-s,بِس,v. III A 1,أن يحرج، يعيق,"to embarrass, hinder",\r
69,bi-s-īs,بِسِيس,v. III B 1,أن يسبب عوائق,to cause obstacles,\r
69,bi-st,بِسْت,v. V C 1,أن يكون ناقصًا، مفقودًا، غير موجود,"to be lacking, missing, not exist",\r
69,ba'ál,بَءَل,s.,1) سيد؛ وسيط، محكم؛ قديسو التقويم 2) مهرجان، يوم عيد,"1) lord; mediator, arbitrator; calendar saints 2) festival, feast day",\r
70,bi'ūl,بِءُول,s.,مشرف، حاكم,"overseer, ruler",\r
70,be'el-zebūl,بِءِلْزِبُول,n. pr.,بعلزبول,Beelzebub,\r
70,badā,بَدَا,s.,صحراء، أرض غير مزروعة (= kadan),"desert, uncultivated land (= kadan)",\r
70,badi-ux,بَدِأُخ,adj. poss.,خاص بالصحراء (؟),of the desert (?),\r
70,bádī (plur. badiyán),بَدِي,s.,متشرد، رجل بلا ملك أو أقارب، غريب,"vagabond, man without property or kin, stranger",\r
70,bid,بِد,v. 1,أن يفتح، يكشف؛ يشرح، يفسر,"to open, uncover; explain, interpret",\r
70,bid-īs,بِدِيس,v. III A 2,أن يكون قد فتح؛ يكون قد شرح,to have opened; have explained,\r
70,"bist, bid-s",بِسْت بِدْس,v. V A 1,أن يُفتح، ينفتح (باب، عيون)؛ يظهر؛ يكون عاريًا,"to be opened, open (door, eyes); appear; be naked",\r
70,"bidā, bidá-rā",بِدَا بِدَرَا,s.,نجمة الصباح,morning star,\r
70,bódā,بُدَا,s.,مستذئب (انظر baûdā),werewolf (see baûdā),\r
70,badad y,بَدَد ي,v. 1,أن يسقط خارجًا، مثل الحبوب من كيس,"to fall out, e.g. grain from sack",\r
70,badas-s,بَدَسْس,v. III A 1,أن يسكب، يريق، يدع يسقط خارجًا,"to pour out, spill, let fall out",\r
70,baddal,بَدْدَل,v. 1,أن يغير؛ يستبدل؛ يخدع، يغش؛ يبيع,"to change; exchange; deceive, cheat; sell",بدل\r
70,baddal-īs,بَدْدَلِيس,v. III A 2,أن يكون قد غير,to have changed,\r
70,baddal-s,بَدْدَلْس,v. V A 1,أن يُغير؛ يغير نفسه، يتحول,"to be changed; change oneself, transform",\r
71,Baddan,بَدْدَن,v. 1,أن يصبح نتنًا,to become stinking,\r
71,badán,بَدَن,nom. / s.,نتانة؛ مجازًا الشرج,stench; fig. the anus,\r
71,baddan-d,بَدْدَنْد,v. III A 3,أن يسبب نتانة,to cause a stench,\r
71,Badar,بَدَر,v. 1,أن يأتي قبل، يصل أبكر من الهدف,"to come before, arrive earlier than the goal",بدر\r
71,"badrar, badarar",بَدْرَر بَدَرَر,v. II 3,أن يتفوق بعضهم على بعض في سباق إلخ، يتقدم,"to outdo one another in a race etc., get ahead",\r
71,badarärín,بَدَرَرِن,s.,سباق، منافسة,"race, contest",\r
71,badarärī y,بَدَرَرِي ي,v.,أن يحاول التقدم على بعضهم بعضًا,to try to get ahead of one another,\r
71,badar-s,بَدَرْس,v. V A 1,أن يُتجاوز / يُسبق,to be overtaken / outstripped,\r
71,Bádra (plur. bāzir),بَدْرَ,s.,فرس، فرس للتربية,"mare, brood-mare",\r
71,Baftá,بَفْتَ,s.,قماش قطني أبيض,white cotton cloth,\r
71,Baggá (plur. bagg),بَجْجَ,s.,خروف,sheep,\r
71,bágg-ux,بَجْجُخ,adj.,راعٍ,shepherd,\r
71,Bäggü,بَجْج,n. pr.,وادٍ عميق جنوب غرب هضبة Dschufa,deep valley southwest of the Dschufa plateau,\r
71,Bäggü-gūbáná,بَجْجْجُوبَنَ,n. pr.,أرض ضفة مزروعة على نهر Haggaz في Boggu,cultivated bank-land on the Haggaz river in Boggu,\r
71,"bogüá (plur. bok, byx)",بُجْأَ,s.,حجر سهل التفتت,easily crumbling stone,\r
71,Bagága,بَجَجَ,s.,فزع، رعب، ذعر,"fright, terror, dismay",\r
71,bagāg-d,بَجَاجْد,v. denom. III A 3,أن يخيف شخصًا,to frighten someone,\r
72,bagāg-r,بَجَاجْر,v. IV A 3,أن يخاف، يذعر,"to be frightened, dismayed",\r
72,"Báger (fem. bāgri, plur. bāgīlít)",بَجِر,s.,طفل بكر,firstborn child,\r
72,bagernár,بَجِرْنَر,nom.,حق البكر في الميراث,birthright of the firstborn,\r
72,bāger-d,بَاجِرْد,v. denom. III A 3,أن تلد الطفل الأول؛ (للبقر) تلد لأول مرة,to bear the first child; (of cows) calve for the first time,\r
72,bāger-t,بَاجِرْت,v. IV A 1,أن يأتي إلى العالم طفلًا أول,to come into the world as first child,\r
72,Bigatáy,بِجَتَي,n. pr. m.,قبيلة Tigre في Bogos هاجرت من الحبشة في عصور مبكرة,a Tigre tribe in Bogos that immigrated from Abyssinia in early times,\r
72,Biç y,بِ ي,v. 1,أن يقفز، يثب,"to jump, make a leap",\r
72,Baçaq,بَأَق,v. 1,أن يبصق، يبصق على,"to spit out, spit upon",بصق\r
72,biçeqá (plur. biçíq),بِإِقَ,s.,بصاق، لعاب,"spittle, saliva",\r
72,Baçal,بَأَل,v. 1,أن يكون باطلًا، عديم الفائدة، عقيمًا,"to be vain, useless, futile",بطل\r
72,baçal-is,بَأَلِس,v. III A 2,أن يحبط، يفشل,"to thwart, frustrate",\r
72,baçal-s,بَأَلْس,v. V A 1,أن يُحبط؛ يمل من شيء,to be thwarted; be tired of a thing,\r
72,Baj,بَي,s. (in phrase),كيس ومتاع (في: وقعوا بالكيس والمتاع),sack and pack (in: they fell in with sack and pack),\r
72,Bajaq,بَيَق,v. 1,أن يزداد، يصبح كثيرًا,"to increase, become many",\r
72,bajaqúx,بَيَقُخ,relat.,كثير,many,\r
72,"bijīqá, bijáqa, bijáqat (plur. bijīk)",بِيِيقَ بِيَقَ بِيَقَت,s.,امتلاء، كثرة,"fullness, multitude",\r
72,bajaq-d,بَيَقْد,v. III A 3,أن يزيد، يكبر,"to increase, enlarge",\r
72,bajaq-d-is,بَيَقْدِس,v. III B 3,أن يدع يزيد,to let increase,\r
73,Bejúk,بِيُك,nom. pr.,الجيران الشرقيون لـ Bilin؛ المكان الرئيسي Wasenit,the eastern neighbours of the Bilin; chief place Wasenit,\r
73,Bah,بَه,interj.,صيحة تحية وفرح,cry of greeting and joy,\r
73,bah y,بَه ي,v. 1,أن يحيي؛ يفرح,to greet; be glad,\r
73,bah-s,بَهْس,v. III A 1,أن يعطي فرحًا، يُفرح,"to give joy, gladden",\r
73,Bahadir,بَهَدِر,n. pr.,كل الأرض غرب Mareya حتى Gasch,all land west of the Mareya to the Gasch,\r
73,Bahag,بَهَج,v. 1,أن يقع في الحب,to fall in love,\r
73,bahag-is,بَهَجِس,v. III A 2,أن يجعل يقع في الحب (غالبًا بجرعات الحب),to make fall in love (mostly by love-potions),\r
73,bahag-s,بَهَجْس,v. V A 1,أن يصبح صديقًا,to become befriended,\r
73,bahag-s-iṅ,بَهَجْسِ,v. VI A 1,أن يقع بعضهم في حب بعض,to fall in love with each other,\r
73,Behel,بِهِل,rad. inus.,أن يقول,to say,\r
73,bahīlat,بَهِيلَت,s.,معنى، مغزى,"meaning, sense",\r
73,mabaláy,مَبَلَي,s.,رسول,messenger,\r
73,Bihīl,بِهِيل,s.,نعمة، مغفرة,"grace, forgiveness",\r
73,bihīl y,بِهِيل ي,v. 1,أن يكون كريمًا، يغفر، يكون متساهلًا,"to be gracious, forgive, be lenient",\r
73,bihīl-s,بِهِيلْس,v. III A 1,أن يحصل على مغفرة، نعمة,"to obtain forgiveness, grace",\r
73,"Báhar, báhar, baher (plur. abhúr)",بَهَر بَهَر بَهِر,s.,بحر، بحيرة؛ نهر,"sea, lake; river",\r
73,baher tu'úm,بَهِر تُءُم,s. phrase,النهر الحلو، النيل,"the sweet river, the Nile",\r
74,bahar-ux,بَهَرُخ,adj. poss.,خاص بالبحر (مثل رمل البحر),of the sea (e.g. sea-sand),\r
74,"Bahár II, bahár (fem. baharí, plur. bahalīl)",بَهَر إِإِ بَهَر,adj. / s.,قديم، مبجل، عظيم، متميز، نبيل؛ أكبر,"old, venerable, great, distinguished, noble; greater",\r
74,Baharó,بَهَرُ,nom. pr. fem.,اسم علم أنثوي,female proper name,\r
74,Bahat,بَهَت,v. 1,أن يكون قويًا، قادرًا؛ يستولي، يمتلك، يغزو,"to be strong, mighty; take possession, appropriate, conquer",\r
74,bahat-is,بَهَتِس,v. III A 2,أن ينقل الملكية، يساعد على السيطرة,"to transfer possession, help to dominion",\r
74,"bahat-s, bahast",بَهَتْس بَهَسْت,v. V A 1,أن يُستولى عليه، يُغزى,"to be taken possession of, conquered",\r
74,Bīka (plur. bīk),بِيكَ,s.,نوع من الطيور، Ploceus larvatus، مصفر؛ عدو خطير لحقول الحبوب,"bird species, Ploceus larvatus, yellowish; dangerous enemy of grain fields",\r
74,Bākiá,بَاكِأَ,n. pr.,الجزء الشمالي الغربي من هضبة Magareh عند سفح Lalamba,northwestern part of the Magareh plateau at foot of Lalamba,\r
74,"Bokiánā, bukūānā (plur. bokián)",بُكِأَنَا بُكُوأَانَا,s.,سحابة مطر,rain-cloud,\r
74,Maryám-er bokiánā,مَرْيَمِر بُكِأَنَا,s. phrase,قوس قزح (سحابة مريم),rainbow (Mary's cloud),\r
74,Bekistán,بِكِسْتَن,s.,كنيسة,church,\r
74,"Bakit (fem. -ī, plur. -a)",بَكِت,adj.,محظوظ، مبارك بنجاح جيد في كل المساعي؛ جالب للحظ,"lucky, blessed with good success in all undertakings; luck-bringing",بخت\r
75,Ad-'Alī-Bakit,أَدْءَلِيبَكِت,n. pr.,قبيلة Tigre في Barka ترعى على ضفاف Haggaz,a Tigre tribe in Barka grazing on banks of Haggaz,\r
75,Bakīta,بَكِيتَ,nom. pr. fem.,اسم علم أنثوي,female proper name,\r
75,Baq,بَق,onomat. subst.,صفعة، صفعة مدوية,"a smack, a resounding slap",\r
75,baq y,بَق ي,v. 1,أن يتلقى صفعة مدوية,to receive a resounding slap,\r
75,baq-s,بَقْس,v. III A 1,أن يعطي صفعة مدوية,to give a resounding slap,\r
75,baqbaq,بَقْبَق,v. II 1,أن يصنع زبدة، يمخض,"to make butter, churn",\r
75,baqbaq-is,بَقْبَقِس,v. III C a 1,أن يكون قد صنع زبدة / مخض,to have butter made / churned,\r
75,baqbaq-s,بَقْبَقْس,v. V B,أن تُمخض (الزبدة),to be churned (butter),\r
75,"Baqá (plur. baq, indiv. baqá-rā, plur. -tat)",بَقَ,s.,وادٍ ضيق، ممر، وادٍ صغير تشكل بالانهيارات والسيول؛ برية، أرض يتعذر الوصول إليها,"ravine, gorge, small valley formed by landslips and torrents; wilderness, inaccessible terrain",\r
75,baq dimmá-rā,بَق دِمْمَرَا,s. phrase,قط بري,wild cat,\r
75,"boqūa (plur. boq), boqūá (plur. boχ)",بُقُوأَ  بُقُوأَ,s.,حجر سهل التفتت يتفكك في الأرض,easily crumbling stone that falls apart in earth,\r
75,boqūa-t,بُقُوأَت,v. denom. IV A 1,أن يصبح هشًا (صخر، حجر)، يتفتت إلى أنقاض وتراب، يتجوى,"to become brittle (rock, stone), crumble to rubble and earth, weather",\r
75,Boqūa-t-áux,بُقُوأَتَأُخ,nom. pr.,أرض صخرية شمال غرب Urdi قرب Keren باتجاه Lalamba,rocky terrain northwest of Urdi near Keren toward Lalamba,\r
75,"Bāqū, bauq I",بَاقُو بَأُق إِ,v. 1,(الحليب) أن يتخثر، يتجلط، يحمض,"(milk) to curdle, coagulate, turn sour",\r
76,bauqnā,بَأُقْنَا,nom. act.,تخثر، تجلط,"curdling, coagulation",\r
76,bauq-d,بَأُقْد,v. III A 3,أن يجعل يتخثر,to make curdle,\r
76,"Bāqū, bauq II",بَاقُو بَأُق إِإِ,s.,فراغ، بقعة صلعاء، صلع,"emptiness, bald spot, baldness",\r
76,bauq y,بَأُق ي,v. denom. 1,(الشعر) أن يتساقط، يصلع,"(hair) to fall out, go bald",\r
76,bāqū-s,بَاقُوس,v. III A 1,1) أن ينتزع (شعرًا، عشبًا)، ينتزع قطعة لحم (ضبع) 2) يغزو، يخطف بالقوة,"1) tear out (hair, grass), tear out a piece of flesh (hyena) 2) conquer, snatch away by force",\r
76,baqīsá,بَقِيسَ,s.,غازٍ؛ لقب Dschaula، الذي سميت أرض Bogos باسمه,"conqueror; epithet of Dschaula, after whom Bogos land is named",\r
76,Bāqis qurá,بَاقِس قُرَ,s. phrase,رجل من Bogos (من نسل الغزاة),a Bogos (descendant of conquerors),\r
76,babāqū-s,بَبَاقُوس,v. III C α,أن يقوم بغزوات متكررة,to make repeated conquests,\r
76,"Boq, bug (sing. boqá)",بُق بُج,s. coll.,قطرة من أي سائل (دم، ماء، حليب إلخ),"drop of any liquid (blood, water, milk etc.)",\r
76,boq y,بُق ي,v. 1,أن يقطر، ينقط، يتدفق، يتسرب,"to drop, drip, flow, trickle out",\r
76,"boq-s, boīn-s",بُقْس بُإِينْس,v. III A 1,أن يسكب، يريق,"to pour out, spill",\r
77,boq-s-is,بُقْسِس,v. III B 1,أن يكون قد سكب، نثر,"to have poured out, strewn",\r
77,boq-t,بُقْت,v. IV A 1,أن يُسكب، يُنثر,"to be spilled, scattered",\r
77,Bāqū',بَاقُوء,v. 1,أن يكون قويًا، قادرًا؛ مفيدًا، مجربًا، نفع، مساعدة,"to be strong, powerful; useful, proven, benefit, help",\r
77,bāqū'-d,بَاقُوءْد,v. III A 3,أن يرفع شخصًا من ظروف سيئة، يرقي، يعلي,"to raise someone from bad circumstances, promote, elevate",\r
77,bāqū'-st,بَاقُوءْسْت,v. V A 2,أن يُقوى، يُدعم، يُساعد,"to be strengthened, supported, helped",\r
77,Bāqla (plur. bāqīl),بَاقْلَ,s.,بغل، بغلة,"mule, she-mule",بغل\r
77,Baqlaux,بَقْلَأُخ,n. pr. loci,وادٍ وسيل شمال غرب Hami-mentel,wadi and torrent northwest of Hami-mentel,\r
77,Bāqīl-sabīnuχ,بَاقِيلْسَبِينُخ,n. pr. loci,منطقة وبلدة عند مخرج Guendabertina في Bogos,region and town at exit of Guendabertina in Bogos,\r
77,Baqīal,بَقِيأَل,v. 1,أن ينمو، ينبت، يتبرعم,"to grow, sprout, germinate",بقل\r
77,baqūlá (plur. baqūl),بَقُولَ,nom. concr. / s.,نمو، نبات,"growth, plant",\r
77,baqīal-d,بَقِيأَلْد,v. III A 3,أن يجعل ينمو، ينبت,"to make grow, sprout",\r
77,"baqūglī (plur. -t, indiv. -rā, plur. -tat)",بَقُوجْلِي,s.,فول، faba,"bean, faba",\r
77,Baqīrā (plur. baqīl),بَقِيرَا,s.,مشبك قدم أو ذراع، سوار,"foot- or arm-clasp, bracelet",\r
77,Bāqrót (plur. baqīārī),بَاقْرُت,s.,هراوة، عصا غليظة، فخذ، ساق من الورك إلى أسفل,"club, cudgel, thigh, leg from hip down",\r
77,"Buqūr, būqūr",بُقُور بُوقُور,v. 1,أن يحرك، يحضر العصيدة، يطبخ العصيدة,"to stir, prepare polenta, cook polenta",\r
77,buqrá,بُقْرَ,nom.,عصيدة دقيق، بولينتا,"meal-gruel, polenta",\r
77,buqūr-is,بُقُورِس,v. III A 2,أن يكون قد حرك / طبخ العصيدة,to have polenta stirred / cooked,\r
78,buqūr-s,بُقُورْس,v. V A 1,أن تُحرك، تُطبخ (العصيدة),"to be stirred, cooked (polenta)",\r
78,Bāqīs,بَاقِيس,v.,أن يخطف (انظر bāqū),to snatch away (see bāqū),\r
78,Bal,بَل,v. 1,أن يكون / يصبح قديمًا (ملابس، أشياء),"to be / become old (clothes, things)",\r
78,bal-is,بَلِس,v. III A 2,أن يُبلي,to wear out,\r
78,bal-ist,بَلِسْت,v. V A 2,أن يُبلى,to be worn out,\r
78,Bal',بَلْء,rad. inus.,أن يأكل,to eat,\r
78,belá,بِلَ,s.,طعام، غذاء، قوت,"food, fare, sustenance",\r
78,balā'ī,بَلَاءِي,s.,آكل (فقط في addám balā'ī، آكل لحم البشر),"eater (only in addám balā'ī, man-eater)",\r
78,mabáy,مَبَي,s.,مرعى، مرعى ماشية,"pasture, cattle pasture",\r
78,belá' maruóā,بِلَء مَرُأُأَا,s.,نوع معين من الخبز,a certain kind of bread,\r
78,"Baldānguá (plur. baldaung, indiv. baldānguá-rā, plur. -tat)",بَلْدَانْجُأَ,s.,فول، faba,"bean, faba",\r
78,baldānguaux,بَلْدَانْجَُوْخ,adj. poss.,خاص بالفول,of the bean,\r
78,Biliç y,بِلِ ي,v. 1,يلمع، يتألق، يبرق,"to flash, glitter, sparkle",\r
78,"biliç biliç y, biliçlic y",بِلِ بِلِ ي بِلِلِتش ي,v. II A,يومض بشدة، يسطع,"to flicker strongly, shine brightly",\r
78,Balāq (plur. abdleh),بَلَاق,s.,رمح، رمح قصير,"spear, short lance",\r
78,Bálka,بَلْكَ,n. pr. m.,رجل من منسا,a man in Mensa,\r
78,Belkū,بِلْكُو,v. 1,يغلي، ينضج (لازم),"to boil, cook (intr.)",\r
78,belkū-d,بِلْكُود,v. III A 3,يغلي، يطبخ (متعدٍّ),"to boil, cook (trans.)",\r
78,belkū-st,بِلْكُوسْت,v. V C 1,يُغلى,to be boiled,\r
78,Belāqā,بِلَاقَا,n. pr. m.,جد قبيلة بلاق من التيغري في بوغوس,ancestor of Tigre tribe of Belaq in Bogos,\r
78,Belaq,بِلَق,plur. / n. pr.,قوم بلاق,the Belaq people,\r
79,Belauq y,بِلَأُق ي,v. 1,يفور، يتدفق، ينبجس,"to bubble up, well forth, gush out",\r
79,Balal,بَلَل,rad. inus.,يخلط، يربك، يعقّد,"mix, confuse, entangle",\r
79,ablal,أَبْلَل,v. 1,يحزم معًا، يلفّ,"to bundle together, wrap up",\r
79,ablal-is,أَبْلَلِس,v. III C α,يجعل يُحزم معًا,to have wrapped up together,\r
79,ambalbal,أَمْبَلْبَل,v.,يتكور معًا، يتشابك، يتشاجر بالأيدي,"to ball together, entangle, get into hand-to-hand fight",\r
79,embīlbilā (plur. emfīfīl),إِمْبِيلْبِلَا,nom. / s.,كرة، جسم كروي,"ball, sphere",\r
79,embīlbilā y,إِمْبِيلْبِلَا ي,v. denom. 1,= ambalbal، يتكور معًا,"= ambalbal, ball together",\r
79,embīlbilā y-is,إِمْبِيلْبِلَا يِس,v. III A 2,يجعل يتشابك / يتكور معًا,to let entangle / ball together,\r
79,embīlbilā y-is-t,إِمْبِيلْبِلَا يِسْت,v. IV A 1,يتشابك، يتكور,"to be entangled, balled up",\r
79,Balamáy,بَلَمَي,s.,مئزر جلدي للعمال,leather apron of workers,\r
79,Bilīnā (plur. Bilīn),بِلِينَا,s.,شخص من بوغوس,a Bogos (person),\r
79,"Bilīn gāb, Bilīn",بِلِين جَاب بِلِين,s.,لغة البيلين,the Bilin language,\r
79,Balītā,بَلِيتَا,s.,نصف، شطر,"half, moiety",\r
79,Balas,بَلَس,v. 1,يرجع، يعود؛ يجيب,"to turn back, return; answer",\r
79,mablás,مَبْلَس,s.,كلمة، كلام,"word, speech",\r
79,balas-d,بَلَسْد,v. III A 3,يبتز، ينهب، يدمر,"to extort, plunder, destroy",\r
79,Balasá (plur. balás),بَلَسَ,s.,شجرة تين، Ficus pseudocarica,"fig tree, Ficus pseudocarica",بلس\r
79,Balát (plur. ablát),بَلَت,s.,حزام جلدي ترتديه الفتيات حول الوركين، وهو لباسهن الوحيد,"leather belt worn by girls around hips, their only garment",\r
80,Balteh,بَلْتِه,v. 1,يحدث شقوقًا في الجلد، يوشم,"to make incisions in skin, tattoo",\r
80,baltehā (plur. bālteh),بَلْتِهَا,nom. / s.,ندوب من تلك الشقوق,scars from such incisions,\r
80,balteh-is,بَلْتِهِس,v. III A 2,يجعل تُحدث الشقوق,to have incisions made,\r
80,balteh-ist,بَلْتِهِسْت,v. V A 2,يُوشم,to be tattooed,\r
80,Baluwá,بَلُوَ,n. pr.,وادٍ عند سفح معالدي,"valley, wadi at foot of Ma'aldi",\r
80,"Bāmb, banb",بَامْب بَنْب,v. 1,يسبح,to swim,\r
80,bāmbendá,بَامْبِنْدَ,nom. act.,سباحة,swimming,\r
80,bāmb-is,بَامْبِس,v. III A 2,يجعل / يدع يسبح,to make / let swim,\r
80,"Bāmbā, bānbā (plur. bānfī, bāmbī)",بَامْبَا بَانْبَا,s.,جميز,sycamore,\r
80,kidó,كِدُ,s.,ثمرة الجميز (بالبيلين),fruit of the sycamore (in Bilin),\r
80,Bāmbī,بَامْبِي,n. pr.,سلسلة جبال من دارموش شمالًا شرقيًا إلى أنسابا,mountain range from Darmusch northeast to Ansaba,\r
80,Ban,بَن,v. 2,يقسم: 1) يوزع، يخصص، يعطي، يهدي 2) يدفع (ضريبة، جباية),"to divide: 1) distribute, allot, give, present 2) pay (tax, levy)",\r
80,ban-ná,بَنْنَ,nom. act.,تقسيم، توزيع,"dividing, distribution",\r
80,ban-ántā,بَنَنْتَا,nom. ag.,موزّع (مثلًا للأنصبة في الولائم),distributor (e.g. of portions at feasts),\r
80,"ban-á (plur. ban, fan)",بَنَ,s.,1) نصف، شطر 2) جزء، نصيب؛ هدية، حصة مخصصة؛ أجر,"1) half, moiety 2) part, share; gift, allotted portion; wages",\r
80,"banī-ux (fem. -rī, plur. -û)",بَنِيأُخ,adj. poss.,في النصف / الوسط,in the half / middle,\r
80,balītā (plur. balīṅ),بَلِيتَا,s.,نصف، شطر,"half, moiety",\r
81,qtrā bālīṅ,قْتْرَا بَالِي,s. phrase,منتصف الليل,midnight,\r
81,girkā bālīṅ,جِرْكَا بَالِي,s. phrase,منتصف النهار، الظهر,"midday, noon",\r
81,siqā bālīṅ,سِقَا بَالِي,s. phrase,وسط الشتاء,middle of winter,\r
81,bālīṅ — bālīṅ,بَالِي  بَالِي,pron. phrase,بعضهم — الآخرون، هؤلاء — أولئك,"some — the others, the ones — the others",\r
81,"banban, banan",بَنْبَن بَنَن,v. II 1,يوزع قطعة قطعة، يعطي,"to distribute piece by piece, give",\r
81,ban-is,بَنِس,v. III A 2,يقسم، يجعل يوزّع,"to divide, let distribute",\r
81,ban-is,بَنِس,v. III B 1,يجعل شيئًا يُقسم,to cause something to be divided,\r
81,ban-s,بَنْس,v. V A 1,يُقسم، يُوزّع,"to be divided, distributed",\r
81,ban-s-iṅ,بَنْسِ,v. VI A 1,يتقاسمون فيما بينهم,to divide among themselves,\r
81,ban-ṅ-is,بَنْإِس,v. VI B,يقترح التقاسم فيما بينهم,to propose dividing among themselves,\r
81,Bīn,بِين,s.,كذب، باطل,"lie, falsehood",\r
81,biná,بِنَ,sing. / s.,كلمة كاذبة,a lying word,\r
81,"bīn-ūχ (fem. -dī, plur. -û)",بِينُوخ,adj.,كاذب، باطل,false,\r
81,bīn y,بِين ي,v. denom. 1,يكذب,to lie,\r
81,Būn,بُون,s.,حبوب البن,coffee beans,بن\r
81,būnā,بُونَا,sing. / s.,حبة بن,a coffee bean,\r
81,Bānb,بَانْب,v. 1,يسبح (انظر bāmb),to swim (see bāmb),\r
81,Bānbā,بَانْبَا,s.,جميز (انظر bāmbā),sycamore (see bāmbā),\r
81,Bandērā,بَنْدِيرَا,s.,راية، علم، لواء,"banner, flag, standard",بنديره\r
81,"Bānguā, bànguā",بَانْجُأَا بَنْجُأَا,s.,قفزة، وثبة,"a jump, leap",\r
81,"bānguā-s, bànguā-s",بَانْجُأَاس بَنْجُأَاس,v. III A 1,يجعل يقفز، ينط (مثلًا ضفدعًا ممسوكًا),"to make jump, hop (e.g. caught frog)",\r
81,"bānguā-r, bànguā-r",بَانْجُأَار بَنْجُأَار,v. IV A 3,يقفز، ينط,"to jump, hop",\r
81,bānguārná,بَانْجُأَارْنَ,nom. act.,قفز,jumping,\r
81,bānguā-s,بَانْجُأَاس,v. V D 2,يُقفز,to be jumped,\r
81,"Bānka (plur. bānkek, bānk)",بَانْكَ,s.,نمو دهني على ظهر الثور، سنام دهني,"fatty growth on back of bull, fat hump",\r
81,Būṅ (plur. būnūṅ),بُو,s.,كذب، باطل,"lie, falsehood",بنت\r
82,"būnūṅā (plur. buṅ, būnūk)",بُونُوأَا,s.,كذّاب,liar,\r
82,būnūṅ-s,بُونُوس,v. III A 1,يقود إلى الكذب,to lead into lying,\r
82,būnūṅ-t,بُونُوت,v. denom. IV A 1,يكذب,to lie,\r
82,būnūṅtáux,بُونُوتَأُخ,relat. / adj.,كاذب، مخادع,"false, lying",\r
82,Bar,بَر,s.,أرض بور، تربة لم تُزرع بعد,"fallow land, not yet cultivated soil",بور\r
82,Bar,بَر,v. 1,1) يسبب، يسمح، يأذن 2) يطلق، يخرج، يحرر 3) يترك، يتخلى، يسامح 4) يترك لشخص، يسلّم 5) يترك خلفه، يهجر,"1) cause, allow, permit 2) release, let out, set free 3) let go, give up, forgive 4) leave to someone, deliver 5) leave behind, abandon",\r
82,bārná,بَارْنَ,nom. act. / subst.,بقية، فضلة، ما تبقى,"rest, remainder, leftover",\r
82,bārānd,بَارَانْد,subst.,بقية، ما تبقى,"rest, remainder",\r
82,wokrā bārānd,وُكْرَا بَارَانْد,s. phrase,ما تركه الضبع، يا للأسف (شتيمة),"what hyena left over, too bad (insult)",\r
82,bārāux,بَارَاأُخ,relat.,ترك فضلة، سماح، منح,"leaving over, permitting, granting",\r
82,bār-is,بَارِس,v. III A 2,يجعل يسمح إلخ,to let permit etc.,\r
82,bār-ist,بَارِسْت,v. V A 2,يُسمح به إلخ,to be permitted etc.,\r
82,Bar,بَر,n. pr. m.,قوم باريا في باركا؛ فرد من باريا,the Barea people in Barka; a Barea,\r
82,Bīr,بِير,v. 1,يسخن، يغلي، ينضج (لازم),"to be hot, boil, cook (intr.)",\r
83,"birná, bṛná",بِرْنَ بْنَ,nom. act.,تسخين، حرارة,"heating, heat",\r
83,"br-áux (fem. br-dárī, plur. br-aû)",بْرَأُخ,relat. / adj.,دافئ، حار,"warm, hot",\r
83,bir (sing. birá),بِر,s. coll.,دم؛ قطرة دم,blood; drop of blood,\r
83,"br-ux (fem. br-dī, plur. br-û)",بْرُخ,adj.,من ارتكب ذنب سفك دم,one who has incurred blood-guilt,\r
83,br-d-ūχ (plur. br-d-û),بْرْدُوخ,adj. / s.,الملزم بالثأر للدم,one obliged to avenge blood,\r
83,brat,بْرَت,s.,حرارة، دفء,"heat, warmth",\r
83,br-s,بْرْس,v. III A 1,يسخّن، يدفئ، يطبخ (متعدٍّ),"to heat, warm, cook (trans.)",\r
83,br-s-is,بْرْسِس,v. III B 1,يجعل يُسخّن، يُطبخ,"to have heated, cooked",\r
83,"birbir, bṛbṛ",بِرْبِر بْب,v. II 1,يشتعل، يحترق، يحترق تمامًا (لازم),"to ignite, burn, burn up (intr.)",\r
83,bṛbṛ-d,بْبْد,v. III C α 2,يجعل يحترق، يشعل,"to make burn, kindle",\r
83,bṛbṛ-d-is,بْبْدِس,v. III C β 2,يجعل يُشعل,to have kindled,\r
83,Bīr y,بِير ي,v. 1,يستيقظ، يصحو، يكون يقظًا,"to wake up, awaken, be awake",\r
83,bṛ yindá,ب يِنْدَ,nom. act.,يقظة,waking,\r
83,br-s,بْرْس,v. III A 1,يوقظ (شخصًا),to wake (someone) up,\r
83,Birá I,بِرَ إِ,s.,قطرة دم,drop of blood,\r
83,"Birá II, berá, brā (plur. bir-tet)",بِرَ إِإِ بِرَ بْرَا,s.,أرض، بلد، قطر,"earth, land, country",\r
84,"berī keenā, brūkenā",بِرِي كِإِنَا بْرُوكِنَا,nom. act. / s.,صباح,morning,\r
84,berī fitēh,بِرِي فِتِيه,s. phrase,عرف / قانون البلد,custom / law of the land,\r
84,"birjār, berī-jār",بِرْيَار بِرِييَار,s. phrase,أفق (السماء والأرض والعالم، كل ما يُرى),"horizon (heaven, earth, world, all visible)",\r
84,Birā (plur. bīl),بِرَا,s.,ثور,"bull, ox",\r
84,Birī' (plur. abrā'),بِرِيء,s.,قلم كتابة، قلم قصبي,"writing pen, reed pen",\r
84,Barbar,بَرْبَر,v. 1,1) يأخذ العسل من خلية النحل 2) يبسط مثلًا قماشًا أو ثوبًا,"1) take honey from beehive 2) spread out e.g. cloth, garment",\r
84,barbará,بَرْبَرَ,nom. / s.,شيء مبسوط (ثوب)، ثوب موضوع ببساطة,"spread-out object (garment), simply laid garment",\r
84,burbár,بُرْبَر,part. perf. / adj.,ثوب بسيط خفيف,"simple, light garment",\r
84,barbar-is,بَرْبَرِس,v. III A 2,يجعل يؤخذ العسل؛ يجعل يُبسط,to have honey taken; have spread out,\r
84,barbar-s,بَرْبَرْس,v. V A 1,يؤخذ (العسل)؛ يُبسط,to be taken (honey); be spread out,\r
84,Birbīr y,بِرْبِير ي,v. 1,يحترق (انظر bīr),to burn (see bīr),\r
84,Būrbūr y,بُورْبُور ي,v. 1,يستكشف، يتحرى، يزور للمصادرة، يتشمم (الكلب) ويفتش كل شيء,"to explore, investigate, visit to confiscate, sniff around (dog) and search everything",\r
84,Barberī,بَرْبِرِي,s.,فلفل,pepper,\r
84,barberī nisiráux,بَرْبِرِي نِسِرَأُخ,s. phrase,فلفل أسود,black pepper,\r
84,barberī sardáux,بَرْبِرِي سَرْدَأُخ,s. phrase,فلفل أحمر,"red pepper, peperoni",\r
84,Barad I,بَرَد إِ,v. 1,1) يكون باردًا، يبرد 2) ينعش نفسه، يعاقر، يجلس في مجلس شراب,"1) be cold, cool, become cold 2) refresh oneself, carouse, sit at drinking bout",\r
84,"bird, bṛd",بِرْد بْد,nom. / s.,برد، برودة,"cold, coldness",\r
84,brd-ūχ,بْرْدُوخ,adj.,بارد,cold,\r
84,bārad,بَارَد,s.,بَرَد,hail,\r
84,"baralá, bardá",بَرَلَ بَرْدَ,sing. / s.,حبة بَرَد,hailstone,\r
84,bāred,بَارِد,nom. / s.,انتعاش، معاقرة / مجلس شراب,"refreshment, a carouse / drinking bout",\r
84,bāred gam-d,بَارِد جَمْد,v. phrase,يقيم مجلس شراب، يجلس,"to hold a carouse, sit down",\r
85,bardad,بَرْدَد,v. II 3,يصبح / يكون باردًا قليلًا,to become / be a little cold,\r
85,barad-is,بَرَدِس,v. III A 2,يقدم الانتعاش، يضيّف شخصًا,"to give refreshment, entertain someone",\r
85,Barad II,بَرَد إِإِ,v. 1,يبرد بالمبرد,to file,\r
85,mābrad,مَابْرَد,nom. / s.,مبرد (أداة),file (tool),\r
85,Bārūd,بَارُود,s.,بارود؛ نترات البوتاسيوم,powder; saltpetre,بارود\r
85,bārūd-ir suwā,بَارُودِر سُوَا,s. phrase,نترات البوتاسيوم,saltpetre,\r
85,bārūda,بَارُودَ,sing. / s.,حبة بارود,a grain of powder,\r
85,"Brf, birīf, birīf y",بْرْف بِرِيف بِرِيف ي,v. 1,ينطلق للذهاب، ينهض للرحيل,"to set out to go away, rise to depart",\r
85,"Bāraqā, Baraqā",بَارَقَا بَرَقَا,n. pr.,صحراء، قفر؛ أرض باركا,"desert, wilderness; land of Barka",\r
85,Bargalā,بَرْجَلَا,n. pr.,قبيلة من الجيمدشان في حماسين,a tribe of the Dschimedschan in Hamasen,\r
85,Barej,بَرِي,v. 1,يرقص، يقفز والرمح في يده في المناسبات الاحتفالية، يؤدي رقصة حرب في الأعراس,"to dance, jump with lance in hand at festive occasions, perform war dance at weddings",\r
85,Barh,بَرْه,v. 1,يصبح مضيئًا (الأرض ساطعة، الصباح حاضر),"to become light (earth bright, morning here)",\r
85,brhán,بْرْهَن,s.,نور، إشراق,"light, radiance",\r
85,brhánat,بْرْهَنَت,plur. / s.,أنوار، منارات,"lights, luminaries",\r
85,"brhán-āux (fem. -dárī, plur. -aû)",بْرْهَنَاأُخ,adj.,ساطع، مضيء,"bright, luminous",\r
85,barhá (plur. bāreh),بَرْهَ,s.,ثور ذو بقع بيضاء على جلده,ox with white spots on skin,\r
85,sará barhá,سَرَ بَرْهَ,s. phrase,بقرة حمراء ذات بقع بيضاء,red cow with white spots,\r
85,"Brhánā, Brhán oqūr",بْرْهَنَا بْرْهَن أُقُور,n. pr.,قبيلة من سوقينا في تنتاروا,tribe of Soquina in Tantarwa,\r
85,mabrāt,مَبْرَات,s.,مصباح,lamp,\r
86,barh-id,بَرْهِد,v. III A 4,يصنع النور، ينير,to make light,\r
86,barhiddántā,بَرْهِدْدَنْتَا,nom. ag.,قندلفت، خادم كنيسة يشعل الشموع فيها,"sacristan, sexton who lights candles in church",\r
86,barh-id-is,بَرْهِدِس,v. III B 3,يجعل يُصنع النور,to have light made,\r
86,barh-ist,بَرْهِسْت,v. V A 2,يُضاء,to be illuminated,\r
86,Barak,بَرَك,v. 1,يسقط على ركبتيه، يركع,"to fall on knees, kneel down",\r
86,"birk, bṛk",بِرْك بْك,nom. / s.,ركبة,knee,\r
86,bārak-d,بَارَكْد,v. III A 3,يجعل يركع (الجمل),to make kneel down (camel),\r
86,barak-s,بَرَكْس,v. V A 1 reflex.,يركع (مثل barak),kneel (same as barak),\r
86,bārak,بَارَك,v. 1,يبارك,to bless,\r
86,bārkat,بَارْكَت,nom. / s.,بركة,blessing,\r
86,bārak-s,بَارَكْس,v. V A 1,يُبارك,to be blessed,\r
86,Birakantīyā,بِرَكَنْتِييَا,n. pr.,مكان في حلحل,a place in Halhal,\r
86,"Birkītā (plur. -t, indiv. birkītā-rā, plur. -tat)",بِرْكِيتَا,s.,خبز فطير يُحضّر فقط في رحلات الصحراء، يُخبز بحجر متوهج في تجويف,"unleavened bread prepared only on desert journeys, baked with glowing stone in hollow",\r
86,Baraq I,بَرَق إِ,v. 1,يلمع، يتألق، يسطع,"to flash, glitter, shine",\r
86,barq,بَرْق,nom. / s.,برق، إشراق، شعاع نور,"lightning, radiance, light-beam",\r
86,"Baraq II, baraqū",بَرَق إِإِ بَرَقُو,v. 1,ينقذ؛ يقطع الحلق، يذبح,"to save; cut throat, slaughter",\r
86,baraqā,بَرَقَا,v. II 4,يقطع الحلوق واحدًا تلو الآخر,to cut throats one after another,\r
87,baraq-is,بَرَقِس,v. III A 2,يجعل يُذبح,to have slaughtered,\r
87,baraq-s,بَرَقْس,v. V A 1,يُذبح,to be slaughtered,\r
87,Bāralā,بَارَلَا,s.,إناء زجاجي,glass vessel,\r
87,Barnōs,بَرْنُوس,s.,عباءة، برنس,"cloak, burnoose",\r
87,Barar,بَرَر,v. 1,يفصل إلى أجزاء متساوية، يأخذ أجزاء متساوية من شيئين,"to separate into equal parts, take equal parts of two things",\r
87,barár,بَرَر,nom. / s.,خليط متساوٍ من الحليب والماء، شراب نصفه حليب ونصفه ماء,"equal mixture of milk and water, drink half milk half water",\r
87,barar-is,بَرَرِس,v. III A 2 (1),يفصل، يستخرج المكونات المذكورة من خليط الفول/البازلاء إلخ,"to separate out, produce named components from mixture of beans/peas etc.",\r
87,barar-is,بَرَرِس,v. III A 2 (2),يسامح,to forgive,\r
87,barar-s,بَرَرْس,v. V A 1,يُفصل بالطريقة المذكورة، نقي، بريء، مفروز,"to be separated in named way, pure, innocent, sorted",\r
87,barar-s-dux,بَرَرْسْدُخ,relat.,مفصول، محلل إلى مكونات,"separated, resolved into components",\r
87,bān bararáux,بَان بَرَرَأُخ,s. phrase,قهوة نقية (حبوب مفصولة عن القشور إلخ),pure coffee (beans separated from husks etc.),\r
87,Barāsā (?),بَرَاسَا,s. / adj.,جذام (؟)؛ أجذم,leprosy (?); leprous,جري\r
87,Birāsīa,بِرَاسِيأَ,s.,ثوب بالٍ، خرقة قديمة، عجوز شمطاء، عذراء (كشتيمة فقط),"threadbare garment, old rag, old hag, virgin (only as insult)",\r
87,Barat,بَرَت,v. 1,يغزو، يستولي، يمتلك بقوة السلاح,"to conquer, take possession, appropriate by force of arms",\r
87,barat-is,بَرَتِس,v. III A 2,يجعل / يساعد على الغزو,to let / help conquer,\r
87,"barat-s, barast",بَرَتْس بَرَسْت,v. V A 1,يُغزى,to be conquered,\r
88,Barta',بَرْتَء,v. 1,يكون قاسيًا، قاسي القلب، يظلم,"to be hard, hard-hearted, oppress",\r
88,Brat,بْرَت,s.,حرارة (انظر bīr),heat (see bīr),\r
88,Barāā y,بَرَاأَا ي,v. denom. 1,يصبح مضيئًا، ساطعًا؛ يستعيد بصره المفقود,"to become light, bright; regain lost sight",\r
88,baradṛā y,بَرَدْأَا ي,v. II 2,تصفو السماء تدريجيًا بعد المطر,sky gradually clears after rain,\r
88,barāā-s,بَرَاأَاس,v. III A 1,يجعل مبصرًا، مضيئًا، ساطعًا,"to make seeing, light, bright",\r
88,baradṛā-s,بَرَدْأَاس,v. III C α 1,يضيء تدريجيًا؛ يمنح البصر (الله),gradually brighten; grant sight (God),\r
88,Baray,بَرَي,v. 1,ينكر، ينازع,"to deny, dispute",\r
88,Basō,بَسُو,s.,حبوب محمصة (انظر basādū),roasted grain (see basādū),\r
88,Bis,بِس,v. 1,يكون منزعجًا، غاضبًا، شريرًا,"to be annoyed, angry, evil",\r
88,bis-d,بِسْد,v. III A 3,يغضب، يسبب الإحراج,"to make angry, cause embarrassment",\r
88,Bīsā (plur. bīs),بِيسَا,s.,شجيرة ذات أزهار صفراء وثمار قرنية، نوع من الكاسيا؛ لحاؤها المر دواء للإمساك ودباغة الجلود,"shrub with yellow flowers and pod fruit, cassia species; bitter bark as medicine for constipation and tanning hides",\r
88,ōbā-bīsā,أُوبَابِيسَا,s.,انظر ōbā,see ōbā,\r
88,Biabīs,بِأَبِيس,s.,مؤخرة الرأس، القذال,"back of head, occiput",\r
88,Biskūī (plur. biskūkīk),بِسْكُوإِي,s. f.,كلية,kidney,\r
88,Basikdīrā,بَسِكْدِيرَا,n. pr. loci,مكان في الدمات على الضفة اليمنى لأنسابا باتجاه منسا,place in Ad-damat on right Ansaba bank toward Mensa,\r
88,"Būsīnā (plur. būsīn, indiv. busīnā-rā, plur. -tat)",بُوسِينَا,s.,نوع شجر، Croton macrostachys؛ يُشرب لحاؤه كشاي ضد الدودة الشريطية والزهري,"tree species, Croton macrostachys; bark drunk as tea against tapeworm and syphilis",\r
88,Bassar,بَسْسَر,v. 1,تكون لديه فكرة جيدة؛ بصيرة، يكون عاقلًا، ذكيًا، ماكرًا، عمليًا,"to have a good idea; insight, be sensible, clever, cunning, practical",بصر\r
88,"bassará, basserd, bisserá (plur. bāsser, básser, bisser)",بَسْسَرَ بَسْسِرْد بِسْسِرَ,nom. / s.,خطة، طريقة، ميزة، حيلة,"plan, method, advantage, trick",\r
89,"bāssar-ux, bisr-ux (fem. -dī, plur. -û)",بَاسْسَرُخ بِسْرُخ,adj.,بصير، ماكر؛ محتال,"insightful, cunning; swindler",\r
89,bassar-d,بَسْسَرْد,v. III A 3,يدرب، يقدم نصيحة عاقلة، يعلّم مزايا التجارة,"to train, give sensible advice, teach advantages in trade",\r
89,abšīr,أَبْشِير,imp. caus. / interj.,ابتهج! تشجع!,be of good cheer! courage!,\r
89,Besōt,بِسُوت,s.,1) جبهة 2) حظ، نصيب,"1) forehead 2) luck, fortune",\r
89,ekāy besōt,إِكَاي بِسُوت,s. phrase,سوء حظ، نحس,"misfortune, bad luck",\r
89,"besōt-ux (fem. -rī, plur. -a)",بِسُوتُخ,adj.,محظوظ، في ظروف جيدة,"lucky, in good circumstances",\r
89,bižehō,بِإِهُو,s.,صيغة جانبية من besōt,side form of besōt,\r
89,"Basādū, basō (plur. -t, indiv. -rā, plur. -tat)",بَسَادُو بَسُو,s.,طعام من حبوب محمصة طازجة، خاصة الشعير,"food from freshly roasted grain, especially barley",\r
89,Baš,بَش,rad. inus.,يحلب؛ وعاء الحليب,milk (verb); milk vessel,\r
89,baš-d,بَشْد,v. 1,يحلب,to milk,\r
89,baš-d-is,بَشْدِس,v. III B 3,يجعل يحلب,to let milk,\r
89,baš-īr,بَشِير,v. IV A 4 pass.,يُحلب,to be milked,\r
89,Bīsker (plur. beāsker),بِيسْكِر,s.,عنق، رقبة,neck,\r
89,bāhīr-bīsker,بَاهِيرْبِيسْكِر,s. phrase,عنق غليظ,a thick neck,\r
89,bīskir-d-ux,بِيسْكِرْدُخ,adj.,غليظ العنق,thick-necked,\r
89,bāhīr bīskirdux,بَاهِير بِيسْكِرْدُخ,s. phrase,رجل غليظ العنق,man with thick neck,\r
89,Basāq y,بَسَاق ي,v. 1,يلعب، يتسلى,"to play, amuse oneself",\r
89,"Basāqū, basauqū",بَسَاقُو بَسَأُقُو,v. 1,يقضم، يمزق، يشق؛ يقرض,"to bite off, tear, rend; gnaw",\r
89,"basāqūx, basāqux",بَسَاقُوخ بَسَاقُخ,perf. / relat.,مقضوم، ممزق,"bitten off, torn",\r
90,bašâqŭ-īs,بَشَاقْإِيس,v. III A 2,يجعل (شيئًا) يُنتزع,have (something) torn off,\r
90,bašauq-s,بَشَأُقْس,v. V A 1,يُنتزع,be torn away,\r
90,Báṣiʿ und Báṭiʿ auch Báṣiʾ,بَصِع أُنْد بَطِع أَأُتشْه بَصِء,n. pr. loci,مصوع، مدينة ميناء على البحر الأحمر,"Massawa, port city on the Red Sea",\r
90,Bit,بِت,v. 1,يشبع؛ يكون غنيًا، ميسورًا,"be satiated; be rich, well-off",\r
90,bitná,بِتْنَ,s. nom. act.,شبع؛ رزق، وفرة، غنى,"satiation; livelihood, abundance, wealth",\r
90,bit-áux fem. -rárī plur. -aû,بِتَأُخ فِم رَرِي پْلُر أَأُو,adj. relat.,شبعان، غني,"satiated, rich",\r
90,"bit-s, bis-s",بِتْس بِسْس,v. III A 1,يشبع، يجعل في ظروف معيشة جيدة,"satiate, bring into good living conditions",\r
90,"Bitá, betá I",بِتَ بِتَ إِ,s.,غبار، رمل ناعم,"dust, fine sand",\r
90,bit (plur. of bitá I),بِت,pl.,سحب غبار,dust clouds,\r
90,"Bitá, betá II plur. bit",بِتَ بِتَ إِإِ پْلُر بِت,s.,قملة,louse,\r
90,bit-ir,بِتِر,"v. denom. 1, IV A 4",يفلّي نفسه,delouse oneself,\r
90,bit-ir-d,بِتِرْد,v. IV B,يفتش شخصًا عن القمل,search someone for lice,\r
90,"Bìtehó, auch bìṭehó",بِتِهُ أَأُتشْه بِطِهُ,s.,حظ سعيد، حدث سعيد,"good luck, fortunate event",\r
90,Batak I,بَتَك إِ,v. 1,يقطع,cut,بتك\r
90,betká,بِتْكَ,s. nom.,حصاد,harvest,\r
90,batak-s,بَتَكْس,v. V A 1,1) يُفصل، يُقطع؛ 2) يعزم في نفسه، يقرر شيئًا,"1) be separated, cut off; 2) be resolved in oneself, decide for something",\r
90,ta-batak,تَبَتَك,v.,يعزم في نفسه، يقرر,"be resolved in oneself, decide",\r
90,Batak II,بَتَك إِإِ,v. inus.,(غير مستعمل؛ الاسم: جيفة، جثة),"(unused; noun: carrion, corpse)",\r
90,bátek plur. abtúk,بَتِك پْلُر أَبْتُك,s. nom.,جيفة؛ جثة,carrion; corpse,\r
91,Batan,بَتَن,v. 1,يبذر؛ يرمي؛ يبدد؛ يضيع,scatter; throw away; squander; waste,\r
91,batan-ánta,بَتَنَنْتَ,nom. ag.,مبذر؛ مضيّع,squanderer; waster,\r
91,batan-is,بَتَنِس,v.,يجعل مبذرًا,make into a squanderer,\r
91,batan-s,بَتَنْس,v. V A 1,يُبدد؛ يُضيع,be squandered; be wasted,\r
91,Betrárā,بِتْرَرَا,s.,مؤخرة الرأس؛ القذال والقفا,back of the head; occiput and nape,\r
91,betrár,بِتْرَر,pl.,مؤخرات الرؤوس؛ الأقفاء,backs of heads; napes,\r
91,Batráy,بَتْرَي,s.,مشرف، ناظر,overseer,\r
91,Betátis,بِتَتِس,s. coll.,بطاطس,potatoes,\r
91,Bītwådəd,بِيتْوْدْد,s.,الوزير الأول,first minister,\r
91,Baṭ y,بَط ي,denom. v. 1,يكون ممدودًا؛ يتمدد؛ يتثاءب فاغرًا؛ يكون به شق أو جرح فاغر,be stretched out; stretch oneself; gape; have a crack or gaping wound,بط\r
91,baṭá,بَطَ,nom.,شق؛ صدع؛ فلق,cleft; crack; fissure,\r
91,baṭ,بَط,pl.,شقوق؛ صدوع,clefts; cracks,\r
91,baṭ-s,بَطْس,"v. 2, III A 1",يبسط؛ يمد (اليد)؛ يحدث شقًا أو صدعًا؛ ينتزع,spread out; stretch out (the hand); make a cleft or crack; tear out,\r
91,baṭ-ir,بَطِر,v. IV A 3,يشق؛ يفلق,split; cleave,\r
91,Beṭú,بِطُ,s.,نوع من السحالي,a species of lizard,\r
91,Baṭéḥ / baṭíḥ,بَطِح / بَطِح,s. m./f.,شاب؛ فتاة بلغت النضج؛ رجل أو فتاة في كامل الحيوية,youth; maiden come to maturity; man or girl in full vigour,\r
91,abáṭiḥ,أَبَطِح,pl.,شبان؛ فتيات,youths; maidens,\r
91,Bîṭehó,بِيطِهُ,s.,حظ؛ حسن طالع,luck; good fortune,\r
91,Baûdā / bôdā,بَأُودَا / بُودَا,s.,مستذئب؛ ساحر,werewolf; sorcerer,\r
91,båwád,بْوَد,pl.,مستذئبون؛ سحرة,werewolves; sorcerers,\r
92,Báwazá plur. báwaz,بَوَزَ پْلُر بَوَز,s.,نوع شجر، Cordia abyssinica,"tree species, Cordia abyssinica",\r
92,Bayt,بَيْت,s.,كنيسة (غالبًا bet-kristiyán),church (mostly bet-kristiyán),\r
92,bet-kristiyán,بِتْكْرِسْتِيَن,s.,كنيسة,church,\r
92,bekistân (?),بِكِسْتَان,s.,كنيسة (؟),church,\r
92,"betʿdlbō (?) plur. -t, indiv. -rā plur. -tāt",بِتْعْدْلْبُو پْلُر ت إِنْدِڤ رَا پْلُر تَات,s.,أرمل(ة)، خاصة أرملة؛ نادرًا شاب أعزب بلا بيت خاص,"widow(er), esp. widow; rarely unmarried young man without own house",\r
92,"bethébō plur. -t, indiv. -rā plur. -tāt",بِتْهِبُو پْلُر ت إِنْدِڤ رَا پْلُر تَات,s.,غرفة في المسكن مقسمة بالحصر لربة البيت,room in dwelling partitioned by mats for the housewife,\r
92,Biyét plur. biyáy,بِيِت پْلُر بِيَي,s. f.,بقرة جميلة خاصة مخصصة لمهر العروس,especially beautiful cow designated for bride-price,\r
92,-d,د,suffix,1) لاحقة إضافة؛ 2) أداة لاحقة: مع، من، إلخ؛ أيضًا علامة مفعول به,"1) genitive suffix; 2) postposition: with, from, etc.; also object marker",\r
98,dadakú-is (?),دَدَكُإِس,v. III A 2,يجعل (شخصًا) يُضرب (؟),have (someone) beaten,\r
98,dadauḵ-s (?),دَدَأُخْس,v. V A 1,يُضرب (؟),be beaten,\r
98,Diffā plur. difíf,دِفْفَا پْلُر دِفِف,s.,روث الحيوانات,excrement of animals,ضفث (?)\r
98,Dafʾ (?),دَفْء,v. 1,يوافق على شيء، يعطي الموافقة، يكون مسرورًا، راضيًا (؟),"agree with something, give consent, be pleased, content",\r
98,dafʾt-d,دَفْءْتْد,v. III B 3,يرضي، يهدئ، يسكن,"satisfy, appease, calm",\r
98,dafʾt-d-is,دَفْءْتْدِس,v. III B 3,يجعل (شخصًا) يُهدّأ,have (someone) calmed,\r
98,dafʾt-ist,دَفْءْتِسْت,v. V A 2,يُهدّأ,be calmed,\r
98,Dafṣaʿ (?),دَفْصَع,v. inus.,يضرب (انظر dalfʿ) (؟),strike (see dalfʿ),\r
98,Dafan,دَفَن,v. 1,يدفن,bury,\r
98,dafan-is,دَفَنِس,v. III A 2,يجعل يُدفن,have buried,\r
98,dafan-s,دَفَنْس,v. V A 1,يُدفن,be buried,\r
98,Dafar,دَفَر,v. 1,يكون وقحًا، بلا حياء، جريئًا,"be impudent, shameless, cheeky",\r
98,dafarúx (?),دَفَرُخ,adj. relat.,وقح، جريء (؟),"impudent, audacious",\r
98,dafará und defrá,دَفَرَ أُنْد دِفْرَ,s. nom.,وقاحة,impudence,\r
98,Dag,دَج,s.,ارتفاع؛ كأداة لاحقة: 1) على، فوق؛ 2) ضد؛ 3) بجانب، بالإضافة، علاوة على ذلك,"height; as postposition: 1) on, over, above; 2) against; 3) besides, in addition, moreover",\r
98,dag-il,دَجِل,postpos.,نحو شيء، عليه,"toward, onto an object",\r
98,dag-h,دَجْه,postpos.,على شيء، مستند إليه,"on, resting on an object",\r
98,"Dágā plur. -t, indiv. dagā-rā plur. -tat",دَجَا پْلُر ت إِنْدِڤ دَجَارَا پْلُر تَت,s.,نوع شجر، نوع من Cordia يشبه awah (؟),"tree species, a kind of Cordia similar to awah (?)",\r
98,Digg y,دِجْج ي,v. 1,يسمع، يطيع؛ يصغي إلى شيء، يتبع؛ ينتبه، يظهر الاعتبار لشخص,"hear, obey; listen to something, follow; heed, show regard to someone",\r
98,Diggá plur. digg und dagág,دِجْجَ پْلُر دِجْج أُنْد دَجَج,s.,بلدة، موضع؛ بلدة أكبر,"town, locality; larger town",\r
98,Diggí (?),دِجْجِ,n. pr. loci,مكان في الدمات جنوب هاشالا، أسسه أيداكل (؟),"place in Ad-damat south of Haschala, founded by Aydakel",\r
99,Dagaf,دَجَف,v. 1,يدعم، يسند مثلًا بيتًا مهددًا بالانهيار؛ يساعد، يعين,"prop up, support e.g. a house threatening to collapse; assist, help",\r
99,dagaf-is,دَجَفِس,v. III A 2,يجعل يُدعم، يُسند؛ يرسل المساعدة,"have propped up, supported; send help",\r
99,dagaf-s,دَجَفْس,v. V A 1,يُدعم؛ يتكئ على شيء/شخص,be propped up; lean on something/someone,\r
99,Dagah,دَجَه,v. 1,يدفع، يضرب,"push, strike",\r
99,dagah-is,دَجَهِس,v. III A 2,يجعل يدفع، يضرب,"cause to push, strike",\r
99,dagah-ist,دَجَهِسْت,v. V A 2,يُدفع، يُضرب؛ ينظر حوله بجنون، يكون مضطربًا,"be pushed, struck; look around wildly, be agitated",\r
99,Dagam auch daggam und dāgiam,دَجَم أَأُتشْه دَجْجَم أُنْد دَاجِأَم,v.,يكرر، يقول ثانية؛ يتلو صلاة نمطية؛ يلتقط سنابل الحبوب,"repeat, say again; recite a stereotyped prayer; glean ears of grain",\r
99,"dágum, dāgiúm",دَجُم دَاجِأُم,s. nom.,تكرار؛ التقاط السنابل,repetition; gleaning,\r
99,dágum plur. dágokum (?),دَجُم پْلُر دَجُكُم,s.,تكرار؛ فورًا، على الفور (صيغة الجمع) (؟),"repetition; immediately, on the spot (plur. form)",\r
99,"dagam-is, dāgiam-is",دَجَمِس دَاجِأَمِس,v. III A 2,يجعل يُكرر,have repeated,\r
99,"dagam-s, dāgiam-s",دَجَمْس دَاجِأَمْس,v. V A 1,يُكرر,be repeated,\r
99,Dagan,دَجَن,v. 1,يطرد، يطارد بعيدًا,"drive away, chase away",\r
99,dagan-is,دَجَنِس,v. III A 2,يجعل يُطرد,have driven away,\r
99,dagan-s,دَجَنْس,v. V A 1,يُطرد، يُطارد,"be driven away, pursued",\r
99,Dagrā plur. dáker,دَجْرَا پْلُر دَكِر,s.,روث، براز؛ براز الإنسان,"dung, excrement; human dung",\r
99,dager,دَجِر,v. denom. 2,1) يتبرز؛ 2) يحصل على شيء، ينتجه بالقوة/الإكراه,"1) defecate; 2) procure, produce something by force/compulsion",\r
104,adlal (?),أَدْلَل,v. 1,يعرض للبيع، ينادي علنًا للبيع (؟),"offer for sale, cry publicly for sale",\r
104,"adlalná, adlalántā (?)",أَدْلَلْنَ أَدْلَلَنْتَا,s. nom. act./ag.,عرض علني للبيع؛ منادٍ (؟),public offering for sale; crier,\r
104,adlal-is,أَدْلَلِس,v. III A 2,يجعل يُعرض/يُنادى علنًا للبيع,have publicly offered/cried for sale,\r
104,adlal-s,أَدْلَلْس,v. V A 1,يُعرض علنًا للبيع,be publicly offered for sale,\r
104,dalal y,دَلَل ي,v. denom. 1,يتبع الملذات، يمارس التجارة في السوق، يتجول في الشوارع للتسلية,"pursue pleasures, do business at market, stroll streets for amusement",دلل\r
104,dalalā plur. dalál,دَلَلَا پْلُر دَلَل,s.,نوع ببغاء، Poicephalus Meyeri,"parrot species, Poicephalus Meyeri",\r
104,Dalam,دَلَم,v. 1,يكون مستعدًا، راغبًا,"be ready, willing",\r
104,dallam,دَلْلَم,v. II 4,يكون مستعدًا على الفور لفعل شيء؛ يهيئ نفسه (تحدٍّ للمبارزة),be ready on the spot to do something; make oneself ready (challenge to duel),\r
104,dallum (?),دَلْلُم,s.,فرصة مناسبة لتنفيذ شيء (؟),suitable opportunity to carry out something,\r
104,Dalaw,دَلَو,v. 1,ينفذ، ينفذ خطة، يحقق شيئًا مسعى إليه,"carry through, execute a plan, achieve something striven for",\r
104,ta-dalaw,تَدَلَو,v.,ينفذ (صيغة انعكاسية),carry through (reflexive form),\r
104,Dam,دَم,s.,دم,blood,\r
104,"Dim, häufiger dïm und däm",دِم هَأُفِجِر دْم أُنْد دَم,v. 1,يكرر، يفعل مرة أخرى,"repeat, do once more",\r
104,"dimná, dumá plur. dum",دِمْنَ دُمَ پْلُر دُم,s. nom. act.,تكرار,repetition,\r
104,dum-is,دُمِس,v. III A 2,يجعل يُكرر,have repeated,\r
104,dum-ist,دُمِسْت,v. V A 2,يُكرر,be repeated,\r
104,Dïmä (?),دْمَ,partic.,دائمًا، باستمرار (؟),"always, constantly",دائما\r
104,Dámbe,دَمْبِ,s.,حضن (انظر dinbe),lap (see dinbe),\r
104,Dambí,دَمْبِ,s.,ظهر (انظر danbi),back (see danbi),\r
104,Damberá,دَمْبِرَ,s.,كتف، إبط (انظر danbi),"shoulder, armpit (see danbi)",\r
104,Dambáyt,دَمْبَيْت,s.,بقرة ذات قرون منحنية إلى أسفل (انظر danbáyt),cow with downward-bent horns (see danbáyt),\r
105,Damdam,دَمْدَم,v. 1,يصبح كليلًا,become blunt,\r
105,damdamná,دَمْدَمْنَ,s. nom. act.,إكلال / صيرورة كليلًا,blunting / becoming blunt,\r
105,damdám,دَمْدَم,partic.,مكلول، كليل,"blunted, blunt",\r
105,damdam-d,دَمْدَمْد,v. III A 3,يكلّ، يجعل كليلًا,"blunt, make blunt",\r
105,damdam-s,دَمْدَمْس,v. V A 1,يُكلّ,be blunted,\r
105,Dammal,دَمْمَل,v. 1,يكون على علاقة متوترة مع شخص، مريرًا، غاضبًا، يحمل ضغينة,"be on tense terms with someone, embittered, angry, bear a grudge",\r
105,dammalá,دَمْمَلَ,s. nom.,ضغينة، شعور داخلي سيئ تجاه شخص,"grudge, inner ill-feeling toward a person",\r
105,dammal-is,دَمْمَلِس,v. III A 2,يغرس النفور,instil aversion,\r
105,dammal-s,دَمْمَلْس,v. V A 1,يمتلئ بالضغينة,be filled with grudge,\r
105,Damam,دَمَم,rad. inus.,(السببي فقط: يكون خارجًا عن نفسه من الدهشة),(only causative: be beside oneself with astonishment),\r
105,asdamam (?),أَسْدَمَم,v. 1,يكون خارجًا عن نفسه من الذهول، الرعب، العجب (؟),"be beside oneself with amazement, horror, wonder",\r
105,"Dummā plur. demāmō, indiv. dummā-rā plur. -tāt",دُمْمَا پْلُر دِمَامُو إِنْدِڤ دُمْمَارَا پْلُر تَات,s.,قط,cat,\r
105,kédan dummā-rā (?),كِدَن دُمْمَارَا,s.,قط بري (؟),wild cat,\r
105,Demāmā (?),دِمَامَا,n. pr. loci,مجمع حقول غرب أوردي قرب كرن (؟),field complex west of Urdi near Keren,\r
105,Demnát plur. demán,دِمْنَت پْلُر دِمَن,s.,موضع مهجور، مقفر (مستوطنة موسمية لمراقبة الحقول),"abandoned, deserted locality (seasonal field-watch settlement)",\r
105,wās-ā demnát (?),وَاسَا دِمْنَت,s.,عشبة طبية تستخدم لالتهاب الحلق (؟),medicinal herb used for sore throat,\r
105,Damsā (?),دَمْسَا,n. pr. m.,ابن هادمبي، ابن عقبس (؟),"son of Hadembe, son of 'Oqbes",\r
109,Dangalqalā plur. dangálqal,دَنْجَلْقَلَا پْلُر دَنْجَلْقَل,s.,عجل صغير جدًا، حديث الولادة,"very young, just-born calf",\r
109,"Dunanitō plur. -t, indiv. -rā plur. -tāt",دُنَنِتُو پْلُر ت إِنْدِڤ رَا پْلُر تَات,s.,ظبي، Madoqua,"antelope, Madoqua",\r
109,Dánā plur. dans,دَنَا پْلُر دَنْس,s.,شجيرة، أجمة، غابة كثيفة لا تُخترق,"shrub, bush, thicket, impenetrable forest",\r
109,Dinsárā plur. dinsár,دِنْسَرَا پْلُر دِنْسَر,s.,نوع خنفساء، صغيرة سوداء البطن، ذهبية الجناحين، ضارة بالحبوب,"beetle species, small black-bellied, gold-winged, harmful to grain",\r
109,Dánā,دَنَا,s.,محكمة، قاضٍ (عربي),"court, judge (Arabic)",\r
109,dangánā (?),دَنْجَنَا,s.,تكاليف المحكمة (؟),court costs,\r
109,Duā (?),دُأَا,v. 1,1) ينهي، يكمل، يختم؛ 2) ينجز ما هو ممكن، يعمل بجد؛ 3) يحقق الفعل الرئيسي؛ 4) يقضي، يصرع في المعركة؛ 5) يدمر الممتلكات، ينهب، يخرب، يبدد (؟),"1) finish, complete, bring to end; 2) accomplish what is possible, work diligently; 3) realise main action; 4) finish off, cut down in battle; 5) destroy property, rob, devastate, squander",\r
109,duānā,دُأَانَا,s. nom. act.,إنهاء، إكمال,"finishing, completion",\r
109,duāntā (?),دُأَانْتَا,s. nom. ag.,منهٍ (؟),finisher,\r
109,duānáx (?),دُأَانَخ,adj. relat.,إنهاء (؟),finishing,\r
109,"duā, duāná (?)",دُأَا دُأَانَ,s. subst.,نهاية (؟),end,\r
109,duā-is,دُأَاإِس,v. III A 2,يجعل يُنهى,have finished,\r
109,duā-ist,دُأَاإِسْت,v. V A 2,يُنهى، يُختم؛ يُدمر,"be finished, brought to end; be destroyed",\r
109,"duā-istand, duā-stand (?)",دُأَاإِسْتَنْد دُأَاسْتَنْد,s. nom. act.,إنهاء / كون منتهيًا (؟),finishing / being finished,\r
110,Dār,دَار,s.,منطقة تابعة لقبيلة؛ قبيلة؛ مزرعة سكنية، أرض موروثة,"district belonging to a tribe; tribe; homestead, farm, inherited land",دار\r
110,Dir,دِر,v. 1,يكون به تمزق (قماش إلخ),have a tear (cloth etc.),\r
110,dir-s,دِرْس,"v. 2, III A 1",يمزق، ينتزع قطعة من الكل,"tear off, tear away a piece from the whole",\r
110,dir-s-is,دِرْسِس,"v. 2, III B 1",يجعل يُمزق,have torn off,\r
110,dir-ist,دِرِسْت,"v. 1, V A 2",يُنتزع، يُقطف,"be torn off, plucked off",\r
110,Dird plur. did (?),دِرْد پْلُر دِد,s.,أبكم؛ أصم؛ أصم أبكم (؟),mute; deaf; deaf-mute,\r
110,Dirā plur. dirā (?),دِرَا پْلُر دِرَا,s.,Adansonia digitata (باوباب) وثمرته الناضجة (؟),Adansonia digitata (baobab) and its ripe fruit,\r
110,Darit (?),دَرِت,n. pr. m.,ابن دامات، مؤسس حمّي-منتال (؟),"son of Damat, founder of Hammi-Mantal",\r
110,Derd plur. ader (?),دِرْد پْلُر أَدِر,s.,1) ذراع، ذراع قياس؛ 2) درع زرد (؟),"1) arm, ell (measure); 2) coat of mail",\r
110,Darab,دَرَب,rad. inus.,يتدفق، يقطر، يمطر,"flow, drip, rain",\r
110,darab-r,دَرَبْر,"v. 1, IV A 3",يقطر، يسقط قطرات,"drip, fall in drops",\r
110,darabó y,دَرَبُ ي,v. denom. 1,يقطر، يسقط قطرة قطرة,"drip, fall drop by drop",\r
110,"Darb, darb plur. dárbif",دَرْب دَرْب پْلُر دَرْبِف,s.,طريق، شارع,"road, street",درب\r
110,darbó-si,دَرْبُسِ,s.,الطريق (حالة النصب),the road (accusative),\r
110,darb-il,دَرْبِل,s.,على الطريق,on the road,\r
113,Dris,دْرِس,v. denom. 1,1) يعظ، يعلّم ويتعلم أي يقرأ بصوت عالٍ؛ 2) ينادي، يصيح ببضاعته في السوق أو الشوارع,"1) preach, teach and learn i.e. read aloud; 2) cry out, shout one's wares at market or in streets",درس\r
113,dris-is,دْرِسِس,v. III A 2,يجعل يُقرأ,have read,\r
113,dris-ist,دْرِسِسْت,v. V A 2,يُنادى علنًا، يُعلن,"be publicly cried out, announced",\r
113,madrás (?),مَدْرَس,s.,موقع مخيم حر غير مسيّج للماشية (؟),"free, unfenced camp site for cattle",\r
113,Dirasā plur. dirás,دِرَسَا پْلُر دِرَس,s.,نوع شجر ذو ثمار صالحة للأكل؛ يُستخدم لحاؤه لصنع الحبال,tree species with edible fruits; bast used for making ropes,\r
113,Darasáis (?),دَرَسَإِس,n. pr. loci,مكان في حماسين (؟),place in Hamasen,\r
113,Darváis (?),دَرْڤَإِس,n. pr. loci,مكان جنوب درموش (؟),place south of Dermusch,\r
113,Darát y,دَرَت ي,v. 1,يذهب سرًا، يتسلل داخلًا/خارجًا دون أن يُلاحظ,"go secretly, sneak in/out unnoticed",\r
113,Diruwā plur. dirā,دِرُوَا پْلُر دِرَا,s.,1) هدية تكريمية لكسب رضا شخص رفيع مؤثر؛ 2) دجاجة,"1) honorary gift to win favour of high influential person; 2) hen, chicken",\r
113,"dirkā, dirkó plur. dirki (?)",دِرْكَا دِرْكُ پْلُر دِرْكِ,s.,دجاجة (؟),"hen, chicken",\r
113,nasáq (?),نَسَق,s.,ديك (؟),cock (rooster),\r
113,Daray,دَرَي,v. 1,يذهب، يرحل، خاصة يسافر من المرتفعات إلى المناطق المنخفضة؛ يطلق زوجته,"go away, depart, esp. travel from highland to lower regions; repudiate wife",\r
113,daray-d,دَرَيْد,v. III A 3,يرسل بعيدًا,send away,\r
113,daray-s,دَرَيْس,v. V A 1,يُرسل بعيدًا,be sent away,\r
113,"Dóā plur. dos, auch dāsā plur. dās",دُأَا پْلُر دُس أَأُتشْه دَاسَا پْلُر دَاس,s.,كوخ,hut,\r
116,Dayī,دَيِي,v. 1,يكون ضعيفًا، محتقرًا، سيئًا، جبانًا؛ يكون خجولًا، خجلًا، خائفًا (= semár),"be weak, despised, bad, cowardly; be shy, ashamed, afraid (= semár)",\r
116,Fi,فِ,v. 3,يخرج، يذهب، يرحل,"go out, go forth, go away",\r
116,finā,فِنَا,s.,خروج، ذهاب، رحيل,"exit, going out, departure",\r
116,kádrā finā,كَدْرَا فِنَا,s.,شروق الشمس، شرق,"sunrise, east",\r
116,fi-d,فِد,"v. 1, III A 3",يجعل يخرج: 1) يرسل بعيدًا، يطرد؛ 2) يقود إلى الخارج؛ مع الانعكاسي: يفر؛ 3) يخرج من وعاء، يخلع، ينزع (الملابس، الزينة)؛ 4) يحفر بئرًا (يزيل التراب)؛ 5) يعطي، يدفع؛ 6) يحصل على ربح، يكسب مالًا؛ 7) ينظف، يزيل الوسخ,"let go out: 1) send away, drive out; 2) lead out; with reflexive: flee; 3) take out of a container, undress, take off (clothes, ornaments); 4) dig a well (remove earth); 5) give out, pay out; 6) obtain a profit, gain money; 7) clean, remove dirt",\r
116,fi-d-is,فِدِس,III B 3,سببي fi-d,causative of fi-d,\r
116,fi-r,فِر,IV A 2,يذهب، يرحل (= far),"go, go away (= far)",\r
116,fi-ist,فِإِسْت,V A 2,يُخرج، يصبح علنيًا,"be brought out, become public",\r
116,Fi' y,فِء ي,v. 1,ينتفض، يقفز فزعًا (= baġáġr),"start up, leap up in fright (= baġáġr)",\r
116,Fa'al,فَءَل,rad. inus.,انظر af'illa,see af'illa,\r
116,Fa'ad,فَءَد,rad. inus.,ينفخ، انظر af'óta,"blow, see af'óta",\r
116,Fad,فَد,v. 2,يبذر، ينثر البذور,"sow, scatter seed",\r
118,Fuġ,فُغ,v. 1,يرتاح، يلتقط أنفاسه؛ fuġ y يلهث، ينفخ (منفاخ لإشعال النار)؛ يتنفس، ينفخ، يزفر؛ يلتقط أنفاسه بعد عمل شاق,"rest, catch breath; fuġ y pant, blow (bellows for kindling fire); breathe, blow, breathe out; catch one's breath after strenuous work",\r
118,fuġná,فُغْنَ,nom. act.,استراحة، تنفس,"resting, breathing",\r
118,fuġiá (plur. fuġ),فُغِأَ,s.,1) نَفَس؛ راحة، استشفاء؛ 2) فصل، قسم (من كتاب),"1) breath; rest, recovery; 2) chapter, section (of a book)",\r
118,fuġz y,فُغْز ي,denom. v. 1,يصفّر، يتنفس بصعوبة,"whistle, breathe heavily",\r
118,fuġis-is,فُغِسِس,III A 2,يمنح الراحة، يجعل يرتاح,"grant rest, let rest",\r
118,fuġ-d,فُغْد,III A 3,ينزل الحمل حتى يستريح الحامل,take off the load so the carrier can rest,\r
118,fuġiá-t,فُغِأَت,IV A 1,يتنفس، يعيش,"breathe, live",\r
118,fuġiá-t-úχ,فُغِأَتُخ,relat.,شجاع، باسل، بطل,"courageous, brave, hero",\r
118,fuġiát,فُغِأَت,s.,1) نَفَس، حياة؛ 2) روح؛ 3) ذات، نفس؛ 4) روح، شيطان,"1) breath, life; 2) soul, spirit; 3) self, ipse; 4) spirit, demon",\r
118,fuġ-r,فُغْر,IV A 3,يتنفس بصعوبة، يشخر (عند حمل أحمال ثقيلة أو النوم),"breathe heavily, snore (when carrying heavy loads or sleeping)",\r
118,Faggad,فَجْجَد,v. 1,يخاف، يخشى، يحترم شيئًا,"be frightened, fear, have respect for something",\r
118,faggad-is,فَجْجَدِس,III A 2,يغرس الخوف، القلق، الاحترام,"instil fear, anxiety, respect",\r
118,faggas-s,فَجْجَسْس,V A 1,يخاف، يُحترم,"be frightened, be held in respect",\r
118,"Fagaq, fagaġ",فَجَق فَجَغ,v. 1,يتعفن، يصير عفنًا؛ ينتن,"rot, become mouldy; stink",\r
118,fagaḍ,فَجَض,nom.,عفن، رائحة الجثث,"mould, smell of corpses",\r
127,fark-id-is,فَرْكِدِس,III B 4,يجعل يُهيأ الفرح (سببي),have joy prepared (causative),\r
127,fark-is / farh-ist,فَرْكِس / فَرْهِسْت,V A 2,يُسرّ، يبتهج,"be gladdened, rejoice",\r
127,Farkén,فَرْكِن,n. pr. loci,قرية على الضفة اليمنى لأنسابا,village on the right bank of the Ansaba,\r
127,Firk,فِرْك,v. 1,يؤرجح الساقين (انظر fanca!),swing the legs (see fanca!),\r
127,Firvīngi (plur.),فِرْڤِينْجِ,s.,الفرنجة، الأوروبيون,"Franks, Europeans",\r
127,Firir,فِرِر,v. 1,يختار، انظر ferá,"choose, see ferá",\r
127,Faras,فَرَس,v. 1,يتفكك، ينهار (البناء)، يتآكل بالعوامل,"fall apart, fall into ruins (building), weather away",\r
127,faras-d,فَرَسْد,III A 3,يدمر، يبيد، يتلف,"destroy, annihilate, damage",\r
127,Farsá (plur. -át),فَرْسَ,s.,فراش، حصيرة,"mattress, mat",فرش\r
127,Fartat,فَرْتَت,v. 1,يكسر، يكسر شيئًا قطعًا,"break, break something in pieces",\r
127,fartat-is,فَرْتَتِس,III A 2,يجعل يُكسر,have broken,\r
127,fartas-s,فَرْتَسْس,V A 1,يُكسر قطعًا,be broken in pieces,\r
127,Fórtat / fartat (plur. fordétat),فُرْتَت / فَرْتَت,s.,خصيتان (= qúbila),testicles (= qúbila),\r
127,Fūsó,فُوسُ,s.,لحم مقطع شرائح، انظر fussatú,"meat cut in strips, see fussatú",\r
127,Fūsú,فُوسُ,s.,براز سائل في الإسهال,liquid stool in diarrhoea,\r
127,Fussatú,فُسْسَتُ,v. 1,1) يقطع اللحم شرائح لتجفيفه في الشمس؛ اسم الحدث fussatná، الاسم fussat، fūsó لحم شرائح، fūsat-rá شريحة واحدة كهذه,"1) cut meat in strips to dry it in the sun; nom. act. fussatná, subst. fussat, fūsó meat in strips, fūsat-rá a single such strip",\r
127,Fussatú,فُسْسَتُ,n. pr.,جبل على الضفة اليمنى لأنسابا قرب تشباب,mountain on the right bank of the Ansaba near Tschabbab,\r
127,fussau-is,فُسْسَأُإِس,III A 2,يجعل يُقطع اللحم شرائح,have meat cut in strips,\r
127,fussas-s,فُسْسَسْس,V A 1,يُقطع شرائح,be cut in strips,\r
128,Faẓ (plur. -átẓ),فَظ,s.,قدم أمامية لذوات الأربع,forefoot of quadrupeds,\r
128,Fáẓ y,فَظ ي,v. 1,يكون فخورًا (= fawáẓ),be proud (= fawáẓ),\r
128,Fasá (plur. fas),فَسَ,s.,قبضة؛ ضرطة,fist; fart,\r
128,fás y,فَس ي,denom. v. 1,يخرج ريحًا، يضرط (= tis y),"break wind, fart (= tis y)",\r
128,Fisik y,فِسِك ي,v. 1,يبتسم,smile,\r
128,fisik yinā,فِسِك يِنَا,nom. act.,ابتسام,smiling,\r
128,fisik-s,فِسِكْس,"v. 2, III A 1",يسبب ابتسامة,cause a smile,\r
128,fisik-ist,فِسِكِسْت,V A 2,يُبتسم له,be smiled at,\r
128,Faqam,فَقَم,v. 1,يكمل، يفي، يختم (= duh),"complete, fulfil, bring to an end (= duh)",\r
128,faqam-is,فَقَمِس,III A 2,يجعل يُنهى,have finished,\r
128,faqam-s,فَقَمْس,V A 1,يُنهى، يُنفذ,"be finished, be carried out",\r
128,Fatfat,فَتْفَت,v. 1,يكسر فاتحًا؛ يقتحم بيتًا أو خزانة لسرقة أشياء,break open; break into a house or cupboard to steal objects,\r
128,fatfat-is,فَتْفَتِس,III A 2,يجعل يُكسر فاتحًا,have broken open,\r
128,fatfas-s,فَتْفَسْس,V A 1,يُكسر فاتحًا,be broken open,\r
128,Fatag,فَتَج,v. 1,ينتزع، يمزق فاتحًا، يمزق قطعًا,"tear off, tear open, tear to pieces",\r
128,fatag-is,فَتَجِس,III A 2,يجعل يُمزق فاتحًا، يُمزق قطعًا بالكلاب إلخ,"have torn open, torn to pieces by dogs etc.",\r
128,fatag-s,فَتَجْس,V A 1,يُمزق، يُمزق قطعًا,"be torn, torn to pieces",\r
128,fatag-s-ih,فَتَجْسِه,VI A 1,يمزق بعضهما بعضًا قطعًا (مثلًا أسدان),tear each other to pieces (e.g. two lions),\r
128,Fatah,فَتَه,v. 1,يفتح، يشرح، يقرر,"open, explain, decide",\r
128,aftáh,أَفْتَه,s.,نوع نبات، plumbago zeylanica (انظر aftáhá),"a plant species, plumbago zeylanica (see aftáhá)",\r
128,fitéh,فِتِه,s.,عرف، قانون، حق، تشريع,"custom, law, right, statute",\r
128,feth-úχ,فِتْهُخ,adj.,قانوني، ملتزم بالواجب,"lawful, dutiful",\r
131,fayh-ed,فَيْهِد,III A 4,يزيد، يكبّر,"increase, enlarge",\r
131,fayh-ed-is,فَيْهِدِس,III B 4,يجعل يُزاد,have increased,\r
131,fayh-ist,فَيْهِسْت,V A 2,يُزاد، يُكبّر,"be increased, enlarged",\r
131,Faydaġ,فَيْدَغ,n. pr.,جبل غرب أفحاروم,mountain west of Afharom,\r
131,"Faytó (plur. faytát, indiv. faytó-rá plur. -tát)",فَيْتُ,s. f.,عاهرة، مومس (= māmáná، ogíná qabaróyó),"whore, prostitute (= māmáná, ogíná qabaróyó)",\r
131,-g,ج,particle,أداة نفي على الفعل في الصيغ: لا,negative particle on the verb in the moods: not,\r
131,-gā,جَا,partic.,أداة تأكيد: حقًا، لكن، مع ذلك؛ an-gā أنا مع ذلك,"emphasising particle: indeed, but, however; an-gā I however",\r
131,Ga,جَ,s.,عدد صغير، قليل، بعض؛ ga بضع علامات؛ تقريبًا، نحو، قرابة أربعة,"small number, a few, some; ga some few signs; approximately, about, nearly four",\r
131,Gi,جِ,v. 3,ينضج (الذرة الرفيعة)؛ gar-úχ طري، رقيق؛ ناضج؛ النفي ge-g-úχ غير ناضج (= qut-úχ),"become ripe, ripen (the durra); gar-úχ soft, tender; ripe; neg. ge-g-úχ unripe (= qut-úχ)",\r
131,giná,جِنَ,nom. act.,نضج,ripening,\r
133,gú-d,جُد,"v. 1, III A 3",يرفع: 1) يقيم، ينصب، يرفع؛ 2) يرفع بمعنى يواسي، يحيي الشجاعة، ينقذ؛ يرعى طفلًا، يربيه؛ 3) يوقظ (من النوم)؛ 4) يرفع بعيدًا، يزيل,"raise up: 1) set up, erect, lift up; 2) raise up in the sense of comfort, revive courage, save; tend a child, bring up; 3) wake up (from sleep); 4) lift away, remove",\r
133,gúnā,جُنَا,nom. act.,رفع، إعلاء,"raising, lifting",\r
133,gú-d-is,جُدِس,"v. 1, III B 3",يجعل يُرفع، يُنصب,"have raised up, erected",\r
133,gúdismā,جُدِسْمَا,nom. act.,ذكرى، تذكر شيء,"remembrance, memory of something",\r
133,gú-ist,جُإِسْت,"v. 1, V C 1",يُقام، يُنصب,"be set up, erected",\r
133,gístēnā,جِسْتِينَا,nom. act.,كون مقيمًا,being set up,\r
133,Ga' y / ga' y / ga' y,جَء ي / جَء ي / جَء ي,v. 1,1) يصل، يبلغ، يقترب من الهدف؛ 2) يحدث لشخص؛ 3) يكفي، يرضي,"1) arrive, reach, get close to the goal; 2) happen to someone; 3) be sufficient, satisfy",\r
133,ga' yinā,جَء يِنَا,nom. act.,وصول,arriving,\r
133,ga'-s,جَءْس,"v. 2, III A 1",1) يحضر إلى مكان، يقود، يجلب؛ 2) يوصل إلى نهاية الحياة، يجعل واهنًا، مسنًا,"1) bring somewhere, lead, bring; 2) bring to the end of life, make decrepit, aged",\r
133,ga'ēnd,جَءِينْد,nom. act.,إحضار,bringing,\r
133,ga'-s-is,جَءْسِس,"v. 2, III B 1",يجعل يُجلب,have brought,\r
133,ga'-it,جَءِت,"v. 1, IV A 2",يذهب بعيدًا، انظر ga'd,"go away, see ga'd",\r
133,Ge'á (plur. gi),جِءَ,s.,جمرة متقدة، جمر,"burning coal, embers",\r
133,Gúi,جُإِ,s.,خوف، رعب,"fear, terror",\r
140,gād (continuation),جَاد,s.,3) حقل، فدان (= kiddá),"3) field, acre (= kiddá)",\r
140,gād-is,جَادِس,III A 2,يجعل يُحرث، يُفلح,"have ploughed, tilled",\r
140,gāddismā,جَادْدِسْمَا,nom. act.,حراثة,ploughing,\r
140,gādist,جَادِسْت,V A 1,يُحرث,be ploughed,\r
140,Gádda (plur. gād),جَدْدَ,s.,صابونية حبشية، هجليج,"Abyssinian soapberry, balanites",\r
140,Gád (plur. gáẓe),جَد,s.,صفيحة حديد لخبز الخبز,iron plate for baking bread,\r
140,Gadá',جَدَء,v. 1,يحكم، يكون قويًا,"rule, be powerful",\r
140,gadá'nā,جَدَءْنَا,nom. act.,حكم,ruling,\r
140,ge'dā,جِءْدَا,nom. abstr.,سلطان، قوة,"dominion, power",\r
140,gadá'ntā,جَدَءْنْتَا,nom. ag.,سيد، حاكم,"lord, ruler",\r
140,gadá'-d,جَدَءْد,III A 3,يساعد على السلطان,help to dominion,\r
140,gadá'-ist,جَدَءِسْت,V A 2,يُحكم,be ruled,\r
140,Gadé',جَدِء,v. 1,يترك شخصًا، يتركه وحده؛ giddé' و gudé' (اسم فاعل) وحيد، مهجور,"leave someone, leave alone; giddé' and gudé' (part.) alone, forsaken",\r
140,gad'-ist,جَدْءِسْت,V A 2,يُتخلى عنه، يُترك وحده,"be given up, left alone",\r
140,Gaddá' y / giddé' y / giddé'-is,جَدْدَء ي / جِدْدِء ي / جِدْدِءِس,v. 1,يشتعل، يتشاجر، ينازع (= gad),"flare up, quarrel, dispute (= gad)",\r
140,Gaddab,جَدْدَب,v. 1,ينهب تمامًا، يسرق كل الأموال المنقولة؛ يقاتل بمرارة,"plunder completely, rob all movable goods; fight bitterly",\r
140,gaddabná,جَدْدَبْنَ,nom. act.,نهب,plundering,\r
140,gaddabó,جَدْدَبُ,subst.,غارة، حرب,"raid, war",\r
140,gaddab-is,جَدْدَبِس,III A 2,يجعل يُحارب، يُنهب,"have warred on, robbed",\r
140,gaddab-s,جَدْدَبْس,V A 1,يُنهب، يُحارب,"be robbed, warred on",\r
140,gaddab-s-ih,جَدْدَبْسِه,VI A 1,يتحاربون فيما بينهم,make war on each other,\r
140,Gádab (plur. agdáb),جَدَب,s.,فأس (انظر galawé),"axe, hatchet (see galawé)",\r
144,gafaf-is,جَفَفِس,III A 2,يجعل يُجرّد، يُنهب,"have stripped, plundered",\r
144,gafaf-s,جَفَفْس,V A 1,يُجرّد، يُسرق,"be stripped, robbed",\r
144,Gáfla (plur. gáfal),جَفْلَ,s.,قافلة,caravan,قافلة\r
144,"Gáġa, Góġa",جَغَ جُغَ,n. pr.,جبل مقبب على الحافة الجنوبية لهضبة الجوفا,dome-shaped mountain on the southern edge of the Dschufa plateau,\r
144,"Góġu, gaġgú",جُغُ جَغْجُ,v. 1,يدردش، يثرثر (انظر gah),"chat, chatter (see gah)",\r
144,góġid,جُغِد,nom.,ثرثرة، نميمة,"chatter, gossip",\r
144,góġidúχ,جُغِدُخ,relat.,ثرثار، نمام,"chatterer, gossip",\r
144,Góġó-rá (plur. guéġe),جُغُرَ,s.,قرص مستدير تُشكل فيه ثمار شجرة النبق والتمر الهندي للتجارة,round disc into which the fruits of the nabak tree and tamarind are formed for trade,\r
144,Gúg (plur. gúbek),جُج,s.,طريق؛ kirg gúg مجرى نهر، قناة,"way, road; kirg gúg riverbed, canal, channel",\r
144,Góẓ (plur. -eẓ),جُظ,s.,ثقب، نافذة، فتحة (انظر gáẓā),"hole, window, opening (see gáẓā)",\r
144,Gíj y,جِي ي,v. 1,يبقى، يظل، ينتظر، يمكث وقتًا قصيرًا؛ عادة مع اسم فاعل في صيغة التزامن,"stay, remain, wait, tarry a short time; usually with a participle in the simultaneity mood",\r
144,gijá,جِيَ,nom. act.,انتظار، بقاء,"waiting, staying",\r
144,gijá (plur. gíj),جِيَ,subst.,فترة قصيرة، لحظة؛ شخص موجود في البيت كل لحظة، أي جار صالح,"short space of time, moment; someone who is at home every moment, i.e. a good neighbour",\r
144,gíjij,جِيِي,II 1,يقف ساكنًا لحظة، يتباطأ؛ gíjij tibek kúnātigé-lan تعلّم تدريجيًا أشياء صغيرة معهم,"stand still a moment, linger; gíjij tibek kúnātigé-lan he gradually learned small things with them",\r
144,gíj-is,جِيِس,III A 2,يجعل ينتظر، يدع ينتظر,"have waited, let wait",\r
144,Gajaj,جَيَي,v. 1,يكمن لشخص (في التيغري ta-gajaj),lie in wait for someone (in Tigré ta-gajaj),\r
144,gajaj-is,جَيَيِس,III A 2,يجعل يكمن,have lain in wait,\r
149,gîlš (?),جِيلْش,adj.,أصلع في مقدمة الرأس (؟),bald on the front of the head,\r
149,Gîlšáy,جِيلْشَي,n. pr. m.,اسم علم (رجل),proper name (man),\r
149,gîlšáy,جِيلْشَي,s. f.,بقرة أو عنزة بلا قرون,cow or goat without horns,\r
149,gîlšáy-s,جِيلْشَيْس,"v. 2, III A 1",يحلق شعر مقدمة الرأس,to shave the hair on the front of the head,\r
149,Ɣalṣiā plur. ɣalṣiā,أَلْصِأَا پْلُر أَلْصِأَا,s.,نبات الخروع، Ricinus communis,"castor-oil plant, Ricinus communis",\r
149,"Ɣalal I, also gallal",أَلَل إِ أَلْسُ جَلْلَل,v. 1,يسوق قطعان الرعي معًا للانتقال؛ يجند جنودًا، يجمع الناس حشودًا لحملة؛ يرحل، يتجول، يفك المخيم,"to drive grazing herds together to move on; recruit soldiers, gather people in crowds for a campaign; move off, wander, break camp",جلّ\r
149,ɣalal-ṯs,أَلَلْثْس,III A 2,يجعل (القطعان/القوات) تُساق معًا ويفك المخيم,to have (herds/troops) driven together and break camp,\r
149,ɣalal-s,أَلَلْس,V A 1,(القطعان، القوات) تكون في المسير,"(herds, troops) to be on the march",\r
149,ɣalal II and jalál,أَلَل إِإِ أَنْد يَلَل,s.,براز كروي الشكل، كبراز الأغنام والماعز والجمال,"ball-shaped excrement, as of sheep, goats, camels",\r
149,ɣalalá,أَلَلَ,s. sing.,كرة روث واحدة,single ball of dung,\r
149,Ɣalīla,أَلِيلَ,n. pr. terr.,الجليل,Galilee,\r
149,ɣalīla-r-υχ,أَلِيلَرْخ,adj.,منتمٍ إلى الجليل,belonging to Galilee,\r
149,ɣalīla,أَلِيلَ,s.,سكين (انظر gabīda),knife (see gabīda),\r
149,Ɣalal,أَلَل,v. 1,يختار، ينتقي؛ يفضّل، يتحيز (كقاضٍ),"to choose, select; prefer, be partial (as a judge)",\r
149,gūlálnā,جُولَلْنَا,nom. act.,اختيار، انتقاء,"choosing, selection",\r
149,gūlālā,جُولَالَا,nom. abstr.,فعل التمييز/التفضيل,act of distinguishing/preferring,\r
149,galāl,جَلَال,s. coll.,سلوك متساهل، خدوم تجاه شخص,"accommodating, obliging behaviour toward someone",\r
161,grd-ṯs (?),جْرْدْثْس,III A 2,يجعل (شيئًا) يُكشط (؟),to have (something) scraped off,\r
161,gr-ṯst (?),جْرْثْسْت,V A 2,يُكشط (؟),to be scraped off,\r
161,Gṵrd,جْرْد,s.,تبن، قشور,"chaff, husks",\r
161,Gṵrd-'ale-bō,جْرْدْءَلِبُو,n. pr. loci,مكان على أنسابا,place on the Ansaba,\r
161,Garda' and garda',جَرْدَء أَنْد جَرْدَء,v. 1,يقيم مجلس شراب؛ يشرب بقوة، بنهم,"to hold a drinking bout; drink strongly, greedily",\r
161,garda'-ṯs,جَرْدَءْثْس,III A 2,يجعل تُقام وليمة/مجلس شراب,to have a feast/drinking bout arranged,\r
161,garda'-s,جَرْدَءْس,V A 1,يقيم مجلس شراب,to hold a drinking bout,\r
161,Gṵrgā plur. grkṯk,جْرْجَا پْلُر جْرْكْثْك,s.,انظر gārṯk,see gārṯk,\r
161,Gṵrgāš,جْرْجَاش,n. pr.,أرض غوراغي,the land of Gurague,\r
161,Gṵrgṵmā plur. gṵrkṵm and gṵrgṵm,جْرْجْمَا پْلُر جْرْكْم أَنْد جْرْجْم,s.,حلق، بلعوم؛ أيضًا تفاحة آدم,"throat, gullet; also Adam's apple",\r
161,Gargar,جَرْجَر,rad. inus. v. 1,يتحرك ذهابًا وإيابًا؛ يدور حول,to move back and forth; circle around,\r
161,gargarā plur. gargar,جَرْجَرَا پْلُر جَرْجَر,s.,سور دائري حول مزرعة سكنية,ring wall around a farmstead,\r
161,Gargar,جَرْجَر,nom. pr. loci,مكان في منسا,place in Mensa,\r
161,egṵrgṵr y and egṵrgṵr,إِجْرْجْر ي أَنْد إِجْرْجْر,denom. v. 1,يتجول هنا وهناك؛ يتأثر، يشعر بانفعال,"to wander hither and thither; be moved, feel emotion",\r
161,egṵrgṵr,إِجْرْجْر,s.,دوخة، دوار، ترنح (من شراب قوي أو مرض),"giddiness, vertigo, staggering (from strong drink or illness)",\r
161,egṵrgṵr-d,إِجْرْجْرْد,denom. v. 1,يقذف شخصًا ذهابًا وإيابًا,to toss someone back and forth,\r
161,Gṵrgṵr,جْرْجْر,v. 1,يسرق، ينهب,"to rob, plunder",\r
161,gṵrgṵrā,جْرْجْرَا,nom.,سرقة، غارة,"robbery, raid",\r
161,Gergṵs,جِرْجْس,n. pr. m.,جورج,George,\r
161,Garṵh,جَرْه,v. 1,يكون طيب الطبع، ودودًا، خدومًا,"to be good-natured, friendly, obliging",\r
167,gaṵrántā,جَرَنْتَا,nom. ag.,من يبارك/يحيي (؟),one who blesses/greets (?),\r
167,gaṵrā,جَرَا,nom. abstr.,بركة، تحية,"blessing, greeting",\r
167,gaṵr-ṯs,جَرْثْس,III A 2,يجعل شخصًا يبارك,to have someone bless,\r
167,gaṵr-s,جَرْس,V A 1,يُبارك,to be blessed,\r
167,"Gaṵṙ, gōr plur. aṵṙār",جَ جُور پْلُر أَأَار,s.,جار (مذكر ومؤنث),neighbour (m. and f.),\r
167,Gaṵz,جَز,s.,جوز؛ المفرد gaṵza,nuts; sing. gaṵza,\r
167,Ca'ā plur. ca',تشَءَا پْلُر تشَء,s.,أكاسيا مظلية، Acacia spirocarpa,"umbrella acacia, Acacia spirocarpa",\r
167,ca'ā sarṵυχ,تشَءَا سَرْخ,s.,أكاسيا مظلية حمراء,red umbrella acacia,\r
167,ca'ā nṵṯsṵrṵυχ (?),تشَءَا نْثْسْرْخ,s.,أكاسيا مظلية سوداء (؟),black umbrella acacia,\r
167,Ca'etát,تشَءِتَت,n. pr.,جزء من هضبة مغاره عند سفح السمانة؛ جبل في الدمات,part of the Magareh plateau at the foot of the Sammana; mountain in Ad-damat,\r
167,Ca'ed,تشَءِد,v. 1,يكون أبيض,to be white,\r
167,ca'ed-ṵυχ fem. -ārī plur. -āṵ,تشَءِدْخ فِم أَارِي پْلُر أَا,adj.,أبيض,white,\r
167,ca'dā,تشَءْدَا,nom.,بياض، لون أبيض,"whiteness, white colour",\r
167,ca'd-ṯs and ca'da-s,تشَءْدْثْس أَنْد تشَءْدَس,"v. 1, III A 2",يبيّض، يجعل أبيض,"to whiten, make white",\r
167,ca'd-ṵr,تشَءْدْر,IV A 4,يصبح أبيض,to become white,\r
167,ca'dṵr-ā,تشَءْدْرَا,nom.,شيء أبيض، قماش مُبيّض بالتبييض,"white object, cloth whitened by bleaching",\r
167,ca'd-ṵr-ṯs,تشَءْدْرْثْس,IV A 3,يجعل يصبح أبيض، يبيّض,"to let become white, bleach",\r
167,Ca'an and ca'an,تشَءَن أَنْد تشَءَن,v. 1,يحمّل؛ يمتطي (حيوان حمل),to load; mount (a pack animal),حصن\r
168,ca'an-ṯs,تشَءَنْثْس,III A 2,يجعل يُحمّل، يساعد على التحميل,"to have loaded, help load",\r
168,ca'an-s,تشَءَنْس,V A 1,يُحمّل,to be loaded,\r
168,ca'anṵυχ,تشَءَنْخ,relat.,محمّل؛ راكب,loaded; rider,\r
168,"Ca'endṵgṵā, ca'endṵgṵā plur. ca'endṵg",تشَءِنْدْجْأَا تشَءِنْدْجْأَا پْلُر تشَءِنْدْج,s.,قطن بري، Aerva lanata,"wild cotton, Aerva lanata",\r
168,Cṵbā,تشْبَا,s.,قبيلة، عائلة، عائلة الأب,"tribe, family, father's family",\r
168,Cṵb' plur. acṵbṵ',تشْبْء پْلُر أَتشْبْء,s.,إصبع,finger,\r
168,cṵb'-υχ,تشْبْءْخ,adj. poss.,منتمٍ إلى الإصبع,belonging to the finger,\r
168,Cabbāb,تشَبْبَاب,n. pr. loci,مضيق يدخل عبره أنسابا أراضي البجوك,gorge through which the Ansaba enters the Bedschuk territory,\r
168,Cabṵl,تشَبْل,n. pr.,وادٍ جانبي جنوب شرق هاشالا,a side valley southeast of Haschala,\r
168,Cabbar,تشَبْبَر,v. 1,ينتظر، يبقى، يجلس؛ يتخلى عن شيء، يسلّم,"to wait, stay, sit; give up a thing, hand over",صبر\r
168,"cabbarṵnā, cabbarā and cabbarā",تشَبْبَرْنَا تشَبْبَرَا أَنْد تشَبْبَرَا,nom. act./abstr.,انتظار، صبر، راحة,"waiting, patience, rest",\r
168,cabbar-s,تشَبْبَرْس,III A 1,يجعل ينتظر؛ يفقد الأمل,to make wait; give up hope,\r
169,cabbar-s,تشَبْبَرْس,V A 1,يُؤجّل (عند التهرب من طلب),to be put off (when a request is evaded),\r
169,Cādṵq plur. -ān,تشَادْق پْلُر أَان,adj.,صالح، عادل,"righteous, just",\r
169,cādṵq-υχ,تشَادْقْخ,adj.,منتمٍ إلى شخص صالح,belonging to a righteous person,\r
169,Cṵdānā plur. cṵdān,تشْدَانَا پْلُر تشْدَان,s.,بازلاء؛ فول سوداني,pea; peanut,صيدحان (?)\r
169,Caff y,تشَفْف ي,v. 1,يصفع، يصفق؛ ينفجر، ينشق بصوت من ضربة,"to slap, clap; burst, split with a noise from a blow",\r
169,caff-s,تشَفْفْس,"v. 2, III A 1",يجعل يصفع، يضرب حتى يصفع,"to make slap, strike so it slaps",\r
169,caff yṵ-ṯst,تشَفْف يْثْسْت,VI A 2,أن يضرب بعضهم بعضًا حتى يُسمَع صوت الضرب,to strike each other so it slaps,\r
169,caffaff II,تشَفْفَفْف إِإِ,v. 1,تحطيم شيء، تكسيره,"to smash, break something",\r
169,caffaff-ṯs,تشَفْفَفْفْثْس,III A 2,أن يُجعَل محطمًا,to have smashed,\r
169,caffaff-s,تشَفْفَفْفْس,V A 1,أن يُحطَّم,to be smashed,\r
169,Cafṵb,تشَفْب,v. 1,أن يكون عريضًا، واسعًا,"to be broad, wide",\r
169,cafṵbṵnā (?),تشَفْبْنَا,nom. act.,كونه عريضًا,being broad,\r
169,cafṵb fem. cafṵbṵ plur. cafṵbān,تشَفْب فِم تشَفْب پْلُر تشَفْبَان,adj.,عريض، واسع,"broad, wide",\r
169,cafṵbā,تشَفْبَا,s.,العرض، الاتساع,"breadth, width",\r
169,cafṵb-ṯd,تشَفْبْثْد,III A 4,جعله عريضًا,to make broad,\r
169,cafṵb-ṯd-ṯs,تشَفْبْثْدْثْس,III B 2,أن يُجعَل قد وُسِّع,to have widened,\r
169,cafṵb-ṯst,تشَفْبْثْسْت,V A 2,أن يُوسَّع,to be widened,\r
169,Cṵffṵr plur. acṵffṵr,تشْفْفْر پْلُر أَتشْفْفْر,s.,حافر، مخلب، ظفر,"hoof, claw, nail",\r
169,Cṵgā plur. cṵg,تشْجَا پْلُر تشْج,s.,زهرة,"flower, blossom",\r
169,Cāgṵār,تشَاجْأَار,s.,العمود الفقري (انظر jagṵār),"backbone, spine (see jagṵār)",\r
171,cṵlṵb y,تشْلْب ي,denom. v. 1,مثل calab,same as calab,\r
171,cṵlṵb-s,تشْلْبْس,"v. 2, III A 1",أن يرمش، أن يغمض عينيه بشدة,"to blink, squeeze the eyes shut",\r
171,calablab-s,تشَلَبْلَبْس,"v. 2, III C α",أن يرمش باستمرار,to blink continually,\r
171,calablab-s-ṯs,تشَلَبْلَبْسْثْس,"v. 2, III C β",جعله يرمش باستمرار (الضوء الساطع إلخ),to make blink constantly (bright light etc.),\r
171,Cṵlṵf plur. acṵlāf,تشْلْف پْلُر أَتشْلَاف,s.,حافر الحصان أو الماشية,hoof of horse or cattle,\r
171,Calṵh,تشَلْه,v. 1,أن يحول، ينظر شزرًا,"to squint, look askance",\r
171,"calṵhṵnā, calṵhāntā",تشَلْهْنَا تشَلْهَانْتَا,nom. act./ag.,الحَوَل؛ الأحول (مذكر),squinting; squinter (m.),\r
171,calṵh fem. -ṯ plur. -ān,تشَلْه فِم ث پْلُر أَان,adj.,أحول,squinting,\r
171,"Cṵlaṵṵā plur. cṵlṵṵ, indiv. cṵlaṵṵā-rā plur. -tāt",تشْلَأَا پْلُر تشْل إِنْدِڤ تشْلَأَارَا پْلُر تَات,s.,خبز حليب رقيق يُخبز غالبًا للأطفال,fine milk bread baked mostly for children,\r
171,Calal,تشَلَل,v. 1,أن يظلّل، يلقي ظلًا على,"to shade, overshadow",\r
171,calalā,تشَلَلَا,s.,الظل,"the shade, shadow",\r
171,"Celalē, also gelalē",تشِلَلِي أَلْسُ جِلَلِي,n. pr. loci,البلدة الرئيسة على هضبة دجوفا,chief town on the plateau of Dschufa,\r
171,ṵncelalot (?),نْتشِلَلُت,s.,الظل الذي يلقيه جسم متحرك (شخص، حيوان),"shadow cast by a moving object (person, animal)",\r
171,Calam,تشَلَم,v. 1,أن يصبح مظلمًا، كئيبًا,"to become dark, gloomy",\r
171,"calamā, cṵlmā",تشَلَمَا تشْلْمَا,nom.,ظلام يهبط فجأة؛ الظلام,"suddenly falling darkness; plur. cṵlm, cṵlem darkness",\r
171,calam-d,تشَلَمْد,III A 3,إظلام، حجب,"to darken, obscure",\r
171,Calay and ṣalay,تشَلَي أَنْد صَلَي,v. 1,أن يصلي,to pray,\r
171,ṣalōt ṯs,صَلُوت ثْس,v. 2,أداء الصلاة,to perform prayer,\r
171,Cṵmbṵrō plur. -t and cṵmbṵrā-rā plur. -tāt,تشْمْبْرُو پْلُر ت أَنْد تشْمْبْرَارَا پْلُر تَات,s.,الخنصر,little finger,\r
181,jṵmāṵ-ṯs (?),يْمَاثْس,IV A 3,أن ينام,to fall asleep,\r
181,Jṵmāṵn,يْمَان,n. pr.,قبيلة في حماسين,tribe in Hamasen,\r
181,Jṵmāṵnāy,يْمَانَاي,s.,فرد من قبيلة Jṵmāṵn,individual of the Jṵmāṵn tribe,\r
181,Jemṵm y,يِمْم ي,v. 1,أن يتصرف بهدوء، يرقد ساكنًا، يصمت,"to behave quietly, lie still, be silent",\r
181,Jamar and jammar,يَمَر أَنْد يَمْمَر,v. 1,غناء أغنية الحرب، التفاخر بشجاعته، الانتصار، التباهي,"to sing the war song, boast of one's bravery, triumph, brag",\r
181,jammarṵnā,يَمْمَرْنَا,nom. act.,غناء أغنية الحرب، التفاخر,"war-song singing, boasting",\r
181,"jammardṵntā, jammari",يَمْمَرْدْنْتَا يَمْمَرِ,nom. ag./subst.,مغني أغنية الحرب، المتفاخر,"war-song singer, boaster",\r
181,Jan plur. -ṯt,يَن پْلُر ثْت,s.,جرّة ماء كبيرة، من الطين,"large water jar, one of clay",\r
181,Jānd plur. jān,يَانْد پْلُر يَان,s.,فيل,elephant,\r
181,jān-d-υχ,يَانْدْخ,adj. poss.,خاص بالفيل,belonging to an elephant,\r
181,Jānā nāšṵdṵχ,يَانَا نَاشْدْخ,n. pr.,سلسلة جبلية شديدة الانحدار تمتد شمالًا غربيًا، تفصل بوغوس عن حماسين,"steep mountain ridge running northwest, separating Bogos from Hamasen",\r
181,Janaṵaf (?),يَنَأَف,v. 1,أن يشرب، يعربد جماعات,"to drink, carouse in masses",\r
181,"janaṵafṵnā, janaṵafṵntā, janaṵafṵ",يَنَأَفْنَا يَنَأَفْنْتَا يَنَأَف,nom. act./ag./subst.,العربدة؛ المعربد؛ جلسة شرب، وليمة,"carousing; carouser; drinking bout, banquet",\r
181,janaṵṵfṵy (?),يَنَفْي,v. 1,أن يجري جداول,to flow in streams,\r
181,janaṵaf-ṯs,يَنَأَفْثْس,III A 2,أن تُقام وليمة شرب غنية,to have a rich drinking bout held,\r
181,Jangṵlā,يَنْجْلَا,nom. pr.,مدينة دنقلة في النوبة؛ حصان من دنقلة يُستورد إلى بركة؛ نوع من الشجر، Kigelia abessinica,"city of Dongola in Nubia; horse from Dongola imported into Barka; a tree species, Kigelia abessinica",\r
181,Jangṵr,يَنْجْر,n. pr.,منطقة في حلحل؛ إقليم في حلحل سُمّي باسم التغرية الذين هاجروا من Zangarṵn في حماسين,district in Halhal; territory in Halhal named after Tigré who immigrated from Zangarṵn in Hamasen,\r
188,ta-haddar (?),تَهَدْدَر,v. refl.,الاستقرار؛ التملّك بالهجرة والاستيطان (تابع),settle; take possession by immigration and settlement (continuation),\r
188,heddár,هِدْدَر,s.,تربة بكر لم تُزرع قط؛ سهل؛ امتداد واسع,never-cultivated virgin soil; plain; wide expanse,\r
188,hedäder,هِدَدِر,pl.,ترب بكر؛ سهول,virgin soils; plains,\r
188,Haddar,هَدْدَر,v. 1,النهيق (الحمار، النعامة)؛ الزئير (الجمل، الأسد),"bray (donkey, ostrich); roar (camel, lion)",هدر\r
188,haddárnā,هَدْدَرْنَا,nom. act.,النهيق؛ الزئير,braying; roaring,\r
188,haddar-d,هَدْدَرْد,v. III A 3,جعله يزأر,make roar,\r
188,Hadrí Māryám,هَدْرِ مَارْيَم,n. pr. m.,اسم علم (مذكر),proper name (male),\r
188,Hedáreb / Hadárib,هِدَرِب / هَدَرِب,nom. pr.,شعب البشاري في بركة,the Bishari people in Barka,\r
188,Hedárebuχ,هِدَرِبُخ,adj.,خاص بالهيداريب,belonging to the Hedareb,\r
188,Haddas,هَدْدَس,v. 1,التكرار؛ الفعل مجددًا؛ الفعل من جديد,repeat; do again; do anew,حدث\r
188,hadis,هَدِس,adj.,جديد,new,\r
188,haddas-īs,هَدْدَسِيس,v. III A 2,التجديد؛ جعله يُكرَّر,renew; have repeated,\r
188,haddas-s,هَدْدَسْس,v. V A 1,أن يتجدد شبابه؛ أن يُجدَّد,be rejuvenated; be renewed,\r
188,Hadáy,هَدَي,nom. pr. m.,اسم علم (مذكر),proper name (male),\r
188,Xafad,خَفَد,rad. inus.,الحفظ؛ الصون (جذر غير مستعمل),keep; preserve (unused root),\r
188,máχfadat,مَخْفَدَت,s.,كيس نقود؛ محفظة جلدية للنقود,money-bag; leather purse for money,\r
188,maχfús,مَخْفُس,pl.,أكياس نقود؛ محافظ جلدية,money-bags; leather purses,\r
188,Hafaf,هَفَف,v. 2,القطع؛ القطع عن (العشب إلخ),cut; cut off (grass etc.),\r
188,hafaf-īs,هَفَفِيس,v. III A 2,جعله يُقطَع,have cut,\r
188,hafaf-s,هَفَفْس,"v. 2, V A 1",أن يُقطَع؛ أن يقطع لنفسه,be cut; cut for oneself,\r
188,Hafafló,هَفَفْلُ,s.,خيار بري شديد المرارة (Zehneria velutina),wild cucumber with very bitter taste (Zehneria velutina),\r
188,Hafhaf,هَفْهَف,v. 1,البحث عن أشياء نافعة للاستيلاء عليها؛ الزيارة/التفتيش؛ النهب؛ السلب,search for useful objects to appropriate them; visit/inspect; plunder; rob,جحف\r
188,hafhaf-īs,هَفْهَفِيس,v. III A 2,جعله يُزار/يُفتَّش؛ جعله يُنهَب,have visited/inspected; have plundered,\r
188,hafhaf-s,هَفْهَفْس,v. V A 1,أن يُزار/يُفتَّش؛ أن يُنهَب,be visited/inspected; be plundered,\r
189,Hafṵlā,هَفْلَا,n. pr.,جدول على هضبة ماغاريه,brook on the plateau of Magareh,\r
189,Hafār plur. hafṵt and akfṵr,هَفَار پْلُر هَفْت أَنْد أَكْفْر,s.,غرير العسل، الراتل؛ خنزير الأرض,"honey badger, ratel; aardvark",حفر\r
189,Hafṵtṵr y,هَفْتْر ي,v. 1,أن يكون مجتهدًا، نشيطًا (انظر faṵar),"to be diligent, active (see faṵar)",\r
189,"Hagga, seltener hagge",هَجْجَ سِلْتِنِر هَجْجِ,s.,الحق، القانون,"the right, law",حق\r
189,hagg-ṯt,هَجْجْثْت,"v. 1, IV A 2",أن يكون على حق، يعتمد على حقه الجيد,"to be in the right, rely on one's good right",\r
189,Hōg plur. hawāg,هُوج پْلُر هَوَاج,s.,الكاحل,ankle,\r
189,Haggad,هَجْجَد,v. 1,الصدّ، المنع، الحماية,"to ward off, hinder, protect",\r
189,haggad-ṯs,هَجْجَدْثْس,III A 2,أن يكون قد صدّ,to have warded off,\r
189,haggast,هَجْجَسْت,V A 1,حماية النفس,to protect oneself,\r
189,Hagag plur. -ān,هَجَج پْلُر أَان,adj.,سريع القدمين كالأرنب، جبان,"hare-footed, cowardly",\r
189,Haggag,هَجْجَج,v. 1,التدحرج إلى أسفل,to roll down,\r
189,hagga-d,هَجْجَد,III A 3,جعله يتدحرج إلى أسفل,to make roll down,\r
189,hagga-s,هَجْجَس,V A 1,أن يُدحرَج إلى أسفل,to be rolled down,\r
189,Hāgṵag,هَاجْأَج,v. 1,أن يجف، يذبل (خاصة الذرة الرفيعة),"to dry up, wither (esp. of durra)",\r
189,Hāgar,هَاجَر,n. pr.,جبال حدودية بين بوغوس وحماسين,border mountains between Bogos and Hamasen,\r
189,Haggṵtṵbā plur. haggṵtṵb,هَجْجْتْبَا پْلُر هَجْجْتْب,s.,جدول رافد,tributary stream,\r
189,Hagay,هَجَي,s.,موسم الجفاف، الصيف,"dry season, summer",\r
190,hagay,هَجَي,v.,قضاء الصيف,spend the summer,\r
190,hagay-d,هَجَيْد,v.,الإبقاء طوال الصيف؛ الدعم، الإعالة,"keep through the summer; support, maintain",\r
190,Haçaf,هَأَف,v.,الاحتكاك أثناء المرور؛ الدفع جانبًا بلا رحمة، الدفع بقوة,"brush against in passing; push aside ruthlessly, shove",حصب\r
190,haçaf-is,هَأَفِس,v.,التسبب في الاحتكاك أو الدفع,cause to brush against or push,\r
190,haçaf-s,هَأَفْس,v.,أن يُحتكّ به,be brushed against,\r
190,haçafü-rā,هَأَفْرَا,s.,السبد، مصاص الماعز (طائر يشبه الخفاش),"nightjar, goatsucker (a bat-like bird)",\r
190,ungüg haçafürā,أُنْجْج هَأَفْرَا,s.,السبد، مصاص الماعز,"nightjar, goatsucker",\r
190,Haçüf,هَف,adj.,وقح، عديم الحياء، صفيق,"insolent, shameless, impudent",خصوف\r
190,Haçaç,هَأَ,v.,التكسير إلى قطع صغيرة؛ الطحن الخشن للحبوب أول مرة,break into small pieces; coarse-grind grain the first time,حق\r
190,haçaç-is,هَأَإِس,v.,جعله يُطحن طحنًا خشنًا,have coarse-ground,\r
190,haçaç-s,هَأَس,v.,أن يُطحن طحنًا خشنًا,be coarse-ground,\r
190,Haçay,هَأَي,v.,الوعد بالزواج؛ إعلان خطبة ابنة أو ابن,promise in marriage; announce the betrothal of a daughter or son,\r
190,huçüy,هُي,adj.,مخطوب، موعود بالزواج,"betrothed, promised in marriage",\r
190,haçay-is,هَأَيِس,v.,ترتيب خطبة,arrange a betrothal,\r
190,haçay-s,هَأَيْس,v.,أن يُخطب؛ التعهد بزواج طفل,be betrothed; pledge oneself for a child's marriage,\r
190,haçay-s-ih,هَأَيْسِه,v.,التعهد المتبادل بشأن زواج الأطفال,mutually pledge regarding the marriage of children,\r
190,Höjeb,هْيِب,s.,الحاجب,eyebrow,حاجب\r
190,Hijíq y,هِيِق ي,v.,المحادثة، التسلية بالحديث,"converse, entertain oneself by conversation",\r
191,Hajirá,هَيِرَ,s.,ثمرة قرنية، بقولية,"pod fruit, legume",\r
191,Hah y,هَه ي,v.,فتح الفم واسعًا,open the mouth wide,\r
191,Hahá,هَهَ,interj.,نعم، هكذا، حسنًا إذن؛ الآن فهمت,"yes, so, well then; now I understand",\r
191,Hihí y,هِهِ ي,v.,البكاء (انظر hī),weep (see hī),\r
191,Hahay,هَهَي,interj.,صرخة ألم: أوه، ويلاه!,"cry of pain: oh, woe!",\r
191,Hak tüf y,هَك تْف ي,v.,تنظيف الحلق والبصق,clear the throat and spit,\r
191,Hakel,هَكِل,s.,مقبض فأس؛ مقبض خطاف,handle of an axe; hook handle,\r
191,Hakin,هَكِن,n. pr. m.,اسم علم مذكر,male proper name,\r
191,Hakay,هَكَي,v.,أن يكون متعبًا، كسولًا,"be tired, lazy",\r
191,ta-hakay,تَهَكَي,v.,أن يكون متعبًا، كسولًا,"be tired, lazy",\r
191,hukúy,هُكُي,adj.,كسول، متعب,"lazy, tired",\r
191,Haq y I,هَق ي إِ,v.,البلع؛ الفواق,swallow; hiccup,\r
191,Haq y II,هَق ي إِإِ,v.,أن يكون لصًا؛ ممارسة السرقة، العنف,"be a robber; practise robbery, be violent",\r
191,haq-s,هَقْس,v.,السرقة، النهب، أخذ الغنيمة,"rob, plunder, take booty",\r
191,Hiq y,هِق ي,v.,الانفتاح، الانشقاق، التمزق (لازم),"gape, split, tear (intransitive)",\r
191,hiq-s,هِقْس,v.,تمزيق شيء,tear something apart,\r
191,hiq y-ist / hiq-ist,هِق يِسْت / هِقِسْت,v.,أن يُمزَّق,be torn apart,\r
191,Haqaf,هَقَف,v.,البقاء، المكوث، الإقامة,"stay, remain, sojourn",\r
191,haqaf-d,هَقَفْد,v.,جعله يبقى,cause to stay,\r
191,Haqaq,هَقَق,v.,إصدار صوت خدش بالأسنان، الصرير,"make a scratching noise with the teeth, gnash",\r
191,haqaq-d,هَقَقْد,v.,صرير الأسنان,gnash the teeth,\r
191,haqaq-d-is,هَقَقْدِس,v.,جعل شخص يصرّ بأسنانه,make someone gnash the teeth,\r
191,Háqqe,هَقْقِ,s.,الحق، القانون (انظر hágge),"right, law (see hágge)",\r
192,Hal,هَل,s.,نوع من الخيزران,a bamboo species,\r
192,halá,هَلَ,s.,عصا خيزران (مفرد),bamboo stick (sing.),\r
192,hal abdá,هَل أَبْدَ,s.,نوع من الشجر,a tree species,\r
192,Hal I,هَل إِ,s.,العم/الخال,uncle,\r
192,hal-t,هَلْت,s.,العمة/الخالة,aunt,\r
192,yi hal,يِ هَل,phrase,صيغة قسم: بعمي/بخالي!,oath formula: by my uncle!,\r
192,Hal II,هَل إِإِ,s.,شيء، أمر، شأن,"thing, matter, affair",\r
192,Halb,هَلْب,v.,عمل شقوق في الجلد بسكين؛ الوشم,make cuts in the skin with a knife; tattoo,\r
192,halb-is,هَلْبِس,v.,جعله تُعمل شقوق,have incisions made,\r
192,halb-ist,هَلْبِسْت,v.,أن يُوشم,be tattooed,\r
192,halbistaux,هَلْبِسْتَأُخ,adj.,موشوم,tattooed,\r
192,Halaba,هَلَبَ,v.,الحليب,milk,\r
192,Halaf,هَلَف,v.,المرور؛ الاتباع، المجيء لاحقًا,"pass by; follow, come later",خلف\r
192,Halafláf y,هَلَفْلَف ي,v.,الكلام الهراء (انظر laflaf),talk nonsense (see laflaf),\r
192,Halhál,هَلْهَل,n. pr.,بلاد حلحل شمال بوغوس,the land Halhal north of Bogos,\r
192,mahálhal,مَهَلْهَل,s.,طريق شديد الصعود,steeply ascending path,\r
192,Halhál y,هَلْهَل ي,v.,اللمعان، التألق (الشمس، القمر، النجوم),"shine, glitter (sun, moon, stars)",\r
192,Halak I,هَلَك إِ,v.,ربط حبل حول أقدام الحيوانات لمنع المشي,tie a rope around animals' feet to hinder walking,حلق\r
192,halákna,هَلَكْنَ,s.,الربط، التقييد,"tying, hobbling",\r
192,mahlaká,مَهْلَكَ,s.,شرك للقدم، قيد للحيوانات,"foot-snare, hobble for animals",حقلة\r
192,Halak II,هَلَك إِإِ,v.,الذبول، الهزال، الضعف والوهن,"waste away, emaciate, become weak and frail",هلك\r
192,halak y,هَلَك ي,v.,الذبول، الهزال,"waste away, emaciate",\r
193,halká,هَلْكَ,s.,نوبة ضعف,attack of weakness,\r
193,hálek,هَلِك,s. pl.,حالات ضعف,states of weakness,\r
193,halik,هَلِك,adj.,ضعيف,weak,\r
193,halak-d,هَلَكْد,v.,الإضعاف، تركه يهلك,"weaken, let perish",\r
193,halak-s,هَلَكْس,v.,أن يُضعَف,be weakened,\r
193,Halkab,هَلْكَب,v.,المدّ، الإمساك؛ القبول بسهولة دون مراسم,"reach out, grab; accept readily without ceremony",\r
193,halkabántā,هَلْكَبَنْتَا,s.,شخص متطفل، ملحاح,"intrusive, pushy person",\r
193,halkab-is,هَلْكَبِس,v.,الدعوة للمساعدة الذاتية، الحث على الأخذ,"invite to help oneself, urge to take",\r
193,halkab-s,هَلْكَبْس,v.,أن يُعالج بحماس وحزم,be tackled energetically and resolutely,\r
193,Hálqum,هَلْقُم,s.,الحلق، البلعوم؛ الصوت,"throat, gullet; voice",حلقم\r
193,Halal,هَلَل,v.,الجفاف، الاختفاء، الذوبان؛ أن يصبح غير صالح، عديم القيمة,"dry up, vanish, dissolve; become unusable, worthless",ملّ\r
193,halalá,هَلَلَ,s.,عدم الفائدة، شيء عديم القيمة,"uselessness, worthless thing",\r
193,halal-s / hallal-s,هَلَلْس / هَلْلَلْس,v.,إتعب النفس عبثًا؛ العجز، عدم التدبير,"tire oneself in vain; be unable, not manage",\r
193,hallalsiná,هَلْلَلْسِنَ,s.,جهد عقيم,futile effort,\r
193,hallalsá,هَلْلَلْسَ,s.,ضعف، عجز,"weakness, inability",\r
193,Halál,هَلَل,s.,المجتمع الراقي، الناس المحترمون، النبلاء,"good society, respectable people, nobility",حلال\r
194,halál qürá,هَلَل قْرَ,s.,ابنة عائلة محترمة,daughter of a good family,\r
194,halál uqrá,هَلَل أُقْرَ,s.,شاب من بيت محترم، من أصل نبيل,"youth of a good house, of noble origin",\r
194,Halám,هَلَم,s.,فيضان سببه هطول غزير,flood caused by a downpour,\r
194,Hallangáy,هَلْلَنْجَي,s.,خصلات متدلية في تسريحة البدو,hanging locks in the Bedouin hairstyle,\r
194,Hal-t,هَلْت,s.,العمة/الخالة (انظر hal),aunt (see hal),\r
194,Hélat / hilat,هِلَت / هِلَت,s.,القوة (انظر hayal),strength (see hayal),\r
194,Halau y,هَلَأُ ي,v.,التجوال بحثًا، البحث في كل مكان,"roam about searching, search everywhere",\r
194,Halay,هَلَي,v.,الغناء مرتجلًا كراوٍ، الاحتفاء بالغناء,"sing improvising as a rhapsode, celebrate in song",\r
194,haláy,هَلَي,s.,ملحمة غنائية,rhapsody,\r
194,halayántā,هَلَيَنْتَا,s.,شاعر مغنٍّ، راوٍ,"bard, rhapsode",\r
194,halay-d,هَلَيْد,v.,جعله يُغنَّى، تركه يغني,"have sung, let sing",\r
194,halay-s,هَلَيْس,v.,أن يُغنَّى، يُحتفى به بالغناء,"be sung, celebrated in song",\r
194,Him y,هِم ي,v.,الهمهمة، الطنين؛ الزئير (الماشية، الأسد، النمر)؛ إصدار أصوات بفم مغلق,"hum, buzz; roar (cattle, lion, panther); make sounds with closed mouth",\r
194,Hémā,هِمَا,s.,الزوج الأول، الزوجة الأولى,"first husband, first wife",\r
194,Hemb / himb,هِمْب / هِمْب,v.,أن يكون، يوجد (انظر henb),"be, exist (see henb)",\r
194,Hámbō,هَمْبُو,s.,صهريج,cistern,\r
194,Hambaláy,هَمْبَلَي,adj.,أبلق أسود وأبيض (الماشية) (انظر hanbaláy),black-and-white spotted (cattle) (see hanbaláy),\r
194,Himbóy,هِمْبُي,s.,نوع من الشجيرات (انظر hinbóy),a shrub species (see hinbóy),\r
194,Hamad I / hammad,هَمَد إِ / هَمْمَد,v.,التحميص,"roast, toast",حمس\r
194,hammad-is,هَمْمَدِس,v.,جعله يُحمَّص,have roasted,\r
195,hammas-s,هَمْمَسْس,v.,أن يُحمَّص,be roasted,\r
195,Hamad II / hammad,هَمَد إِإِ / هَمْمَد,v.,المدح، الثناء,"praise, laud",حمد\r
195,hamdá,هَمْدَ,s.,مدح، شكر,"praise, thanks",\r
195,el-hámdu lillāh,إِلْهَمْدُ لِلْلَاه,phrase,الحمد لله!,praise be to God!,\r
195,hammad-is,هَمْمَدِس,v.,الدعوة إلى المدح,summon to praise,\r
195,hammas-s,هَمْمَسْس,v.,أن يُمدح,be praised,\r
195,Hámed,هَمِد,n. pr. m.,أحمد؛ أيضًا محمود، محمد,"Ahmed; also Mahmud, Muhammad",\r
195,Hámda,هَمْدَ,s.,الندى,dew,\r
195,Hamadáy,هَمَدَي,n. pr.,جبل شمال شرق عامر,a mountain northeast of Amer,\r
195,Hamaj / hamaç,هَمَي / هَمَ,v.,أن يكون ضعيفًا، عاجزًا، عديم الفائدة، سيئًا، محتقرًا,"be weak, powerless, useless, bad, despised",\r
195,Hamham,هَمْهَم,v.,الصهيل,neigh,حمحة\r
195,hamhámna / hamhamá,هَمْهَمْنَ / هَمْهَمَ,s.,الصهيل,neighing,\r
195,hamham-d,هَمْهَمْد,v.,جعله يصهل,make neigh,\r
195,Hamhám,هَمْهَم,s.,قرع القارورة؛ مكان في منسا,bottle gourd; a place in Mensa,\r
195,Hamhám y,هَمْهَم ي,v.,النواح (انظر hamám y),lament (see hamám y),\r
195,Hamil,هَمِل,adj.,رقيق، ناعم، دقيق,"tender, soft, fine",حلم\r
195,Hamlá / hamilá,هَمْلَ / هَمِلَ,s.,عشب؛ عشب أندروبوجون يُستخدم لتسقيف البيوت,"herb, grass; an andropogon grass used for roofing houses",\r
195,hamalmál ntúk,هَمَلْمَل نْتُك,s.,كل أنواع العشب,all kinds of herb,\r
195,Hamalmil,هَمَلْمِل,adj.,بني؛ برتقالي اللون,brown; orange-coloured,\r
195,Hamám y / hamhám y,هَمَم ي / هَمْهَم ي,v.,النواح، العويل، الشكوى,"lament, wail, complain",\r
196,Hammimántal,هَمْمِمَنْتَل,n. pr. loci,مكان في الدمت أسسه Dar'ay,place in Ad-damat founded by Dar'ay,\r
196,Ginday Hammimántal,جِنْدَي هَمْمِمَنْتَل,n. pr. loci,هاميمنتال الصغيرة، مكان شرق هاميمنتال,"Little Hammimental, place east of Hammimental",\r
196,Hammár,هَمْمَر,s.,خيمة حصير للهيداريب في بركة,mat tent of the Hedareb in Barka,\r
196,Hemrarib,هِمْرَرِب,s./adj.,قائد فرقة، زعيم لصوص؛ الثور القائد في قطيع,"leader of a troop, robber chief; lead ox of a herd",حرب\r
196,Hamis,هَمِس,adj.,محمرّ اللون (الماشية، الحصان),"reddish-coloured (cattle, horse)",\r
196,Himez / himz,هِمِز / هِمْز,s.,الأعضاء التناسلية، منطقة العانة,"genitals, pubic region",\r
196,Hamāsén,هَمَاسِن,n. pr.,مقاطعة حبشية جنوب بوغوس,an Abyssinian province south of Bogos,\r
196,Húmat,هُمَت,s.,وقت، ساعة؛ مرات (مرة، مرتين، إلخ),"time, hour; times (once, twice, etc.)",\r
196,Hamtá,هَمْتَ,s.,نوع من الشجر,a tree species,\r
196,Henb / hinb / hemb / himb / humb,هِنْب / هِنْب / هِمْب / هِمْب / هُمْب,v.,البقاء، الإقامة، الوجود، الحضور، أن يكون,"stay, sojourn, exist, be present, be",سبت، ثبت\r
196,himbá,هِمْبَ,s.,الوجود,existence,\r
196,himb-aux,هِمْبَأُخ,adj.,موجود، كائن,"existing, being",\r
196,henb-is,هِنْبِس,v.,تركه يبقى، تركه يسكن,"let stay, let dwell",\r
196,henb-ist-ih,هِنْبِسْتِه,v.,البقاء معًا,stay together,\r
196,Hanbaláy / hambaláy,هَنْبَلَي / هَمْبَلَي,adj.,أبلق أبيض (الماشية، الحصان),"white-spotted (cattle, horse)",\r
197,Hinbóy / himbóy,هِنْبُي / هِمْبُي,s.,نوع من الشجيرات,a shrub species,\r
197,Handé y / handi y,هَنْدِ ي / هَنْدِ ي,v.,أن يكون موجودًا بوفرة غنية؛ أن يكون كريمًا,be present in rich abundance; be generous,\r
197,handi yā,هَنْدِ يَا,s.,الوفرة، الثروة؛ الكرم,"abundance, wealth; generosity",\r
197,handé y-is,هَنْدِ يِس,v.,الإغناء بسخاء، التوزيع بكرم,"richly endow, distribute generously",\r
197,handay-s,هَنْدَيْس,v.,أن يُغنى بسخاء,be richly endowed,\r
197,Hendaqá,هِنْدَقَ,s.,فرج الأنثى، مكان شعر العانة,"female pudenda, place of the pubic hair",\r
197,hendaqi sugür,هِنْدَقِ سُجْر,s.,شعر عانة الأنثى,female pubic hair,\r
197,Handaká,هَنْدَكَ,s.,حصير منسوج من أوراق نخيل الدوم,mat woven from doum-palm leaves,\r
197,Hendóra,هِنْدُرَ,s.,ثمرة غير ناضجة من الباوباب,unripe fruit of the adansonia,\r
197,dirā,دِرَا,s.,ثمرة باوباب جافة ناضجة,"dry, ripe adansonia fruit",\r
197,Hánfil,هَنْفِل,s.,حفرة,"hole, pit",حفر\r
197,hanfil is / hanfil-s,هَنْفِل إِس / هَنْفِلْس,v.,عمل حفرة,make a pit,\r
197,Hanfas,هَنْفَس,v.,التدمير، الهدم، هدم مبنى,"destroy, demolish, pull down a building",\r
197,hanfásna,هَنْفَسْنَ,s.,التدمير، الهدم,"destruction, demolishing",\r
197,hanfas-is,هَنْفَسِس,v.,جعله يُدمَّر,have destroyed,\r
197,hanfas-t,هَنْفَسْت,v.,أن يُدمَّر,be destroyed,\r
197,Hengig y,هِنْجِج ي,v.,الشخير,snore,\r
197,hengig yindá,هِنْجِج يِنْدَ,s.,الشخير,snoring,\r
197,hengig yántā,هِنْجِج يَنْتَا,s.,الشخّار,snorer,\r
197,Hángüel,هَنْجْإِل,s.,الدماغ,brain,\r
197,Hongüilá / ongüilá,هُنْجْإِلَ / أُنْجْإِلَ,s.,نوع من النبات، solanum campylacanthum,"a plant species, solanum campylacanthum",\r
198,Hangüat,هَنْجْأَت,v.,الخدش بالمخالب كالقط,scratch with the claws like a cat,\r
198,hangüátnā,هَنْجْأَتْنَا,s.,الخدش,scratching,\r
198,hyngüá,هْيْنْجْأَ,s.,الخدش (مجرد),scratching (abstract),\r
198,hangüat-is,هَنْجْأَتِس,v.,جعله يخدش,make scratch,\r
198,hangüat-s,هَنْجْأَتْس,v.,أن يُخدش,be scratched,\r
198,Hençá,هِنْأَ,s.,وعاء شرب منسوج، إناء شرب منسوج,"woven drinking bowl, woven drinking vessel",\r
198,Hençünā,هِنْنَا,s.,حجر أبيض صغير؛ اسم علم لجوقة في حلحل,small white stone; proper name of a choir in Halhal,\r
198,Henjinduq,هِنْيِنْدُق,n. pr.,جبل بين بوغوس وبركة,a mountain between Bogos and Barka,\r
198,Henjārá,هِنْيَارَ,s.,نوع من الخنافس,a beetle species,\r
198,Hankiak,هَنْكِأَك,v.,الخدش,scratch,حكّ\r
198,hankiak-is / hankákü-is,هَنْكِأَكِس / هَنْكَكْإِس,v.,جعله يخدش,make scratch,\r
198,hankiak-s / hankákü-s,هَنْكِأَكْس / هَنْكَكْس,v.,أن يُخدش,be scratched,\r
198,Hanküal,هَنْكْأَل,v.,عرقلة شخص، إعاقة مشيه؛ الخداع,"trip someone, hinder in walking; deceive",\r
198,hanküalántā,هَنْكْأَلَنْتَا,s.,دسّاس، مكّار,"intriguer, schemer",\r
198,hanküal-is,هَنْكْأَلِس,v.,العرقلة، نصب شرك,"trip, lay a snare",\r
198,hanküal-s,هَنْكْأَلْس,v.,أن يُعرقل، يُسقَط,"be tripped, brought to fall",\r
198,Hankas,هَنْكَس,v.,العرج,limp,\r
198,hankás,هَنْكَس,adj.,العرج,limping,\r
198,hankas-d,هَنْكَسْد,v.,جعله يعرج,make limp,\r
198,Hanqüal,هَنْقْأَل,v.,نبش الخدش، إخراج الوسخ من الأنف؛ تنظيف الشرج,"scratch out, dig out dirt from the nose; clean the anus",\r
199,Hinsirsirú / insirsirú,هِنْسِرْسِرُ / إِنْسِرْسِرُ,s.,ذرة رفيعة مطحونة طحنًا خشنًا,coarse-ground durra,\r
199,hinsirsirürā,هِنْسِرْسِرْرَا,s.,حبة ذرة رفيعة واحدة انكسرت من حجر الرحى,a single durra grain broken from the millstone,\r
199,Hanót,هَنُت,s.,جنين,"embryo, foetus",\r
199,hanót saq / hanót is,هَنُت سَق / هَنُت إِس,phrase,أن تصبح حاملًا، تحمل,"become pregnant, conceive",\r
199,Hintan,هِنْتَن,v.,أن يكون رقيقًا، نحيفًا، ضعيفًا,"be delicate, thin, weak",\r
199,hintánnār,هِنْتَنْنَار,s.,الرقة، اللطف,"delicacy, tenderness",\r
199,hintan-aux,هِنْتَنَأُخ,adj.,رقيق، لطيف,"delicate, tender",\r
199,hintan-d,هِنْتَنْد,v.,جعله رقيقًا، دقيقًا، نحيفًا,"make delicate, fine, thin",\r
199,hintan-t,هِنْتَنْت,v.,أن يصبح رقيقًا، نحيفًا، هزيلًا,"become delicate, thin, lean",\r
199,Hantár y,هَنْتَر ي,v.,الهجوم (انظر antár y),attack (see antár y),\r
199,Hentáte,هِنْتَتِ,s.,الكتان (انظر entáte),flax (see entáte),\r
199,Harab / harrab,هَرَب / هَرْرَب,v.,ذبح حيوان لضيافة ضيف,slaughter an animal to entertain a guest,\r
199,harb / heráb,هَرْب / هِرَب,s.,الضيافة، إكرام الضيف,"entertainment, hospitality toward a guest",\r
199,harab-is,هَرَبِس,v.,جعله يُضيَّف,have entertained,\r
199,harab-s,هَرَبْس,v.,أن يُضيَّف كضيف,be entertained as a guest,\r
199,Harb,هَرْب,s.,ربلة الساق؛ قربة ماء، جربة,"calf of the leg; waterskin, girba",حربة\r
199,Hárbat,هَرْبَت,s.,حصير من القش,straw mat,\r
199,Haraf,هَرَف,v.,أن يكون جشعًا، بخيلًا,"be greedy, stingy",\r
199,háraf,هَرَف,s.,الجشع، البخل,"greed, stinginess",\r
199,haraf-aux,هَرَفَأُخ,adj.,جشع,greedy,\r
199,Hirgit y,هِرْجِت ي,v.,أن ينام، يغفو,"fall asleep, slumber",جهد\r
199,hirgit yindá,هِرْجِت يِنْدَ,s.,النوم,falling asleep,\r
199,hirgit yántā,هِرْجِت يَنْتَا,s.,النائم,sleeper,\r
199,Hurúç,هُرُ,part.,حليب سُخّن بواسطة حجارة ساخنة,milk warmed by means of hot stones,\r
200,Harhará,هَرْهَرَ,s.,نوع من النباتات المتسلقة، helicacavum,"a climbing-plant species, helicacavum",\r
200,Harkákyā,هَرْكَكْيَا,n. pr.,جبل بين الدمت وحماسين على الأنسبا,mountain between Ad-damat and Hamasen on the Ansaba,\r
200,Haraq / haraqü,هَرَق / هَرَق,v.,أن يكون منزعجًا، حزينًا,"be annoyed, sad",حقر\r
200,haraqat / harauqat,هَرَقَت / هَرَأُقَت,s.,الحزن، الأسى,"grief, sorrow",\r
200,haraq-d,هَرَقْد,v.,الإساءة، الإحزان,"offend, sadden",\r
200,haraq-r,هَرَقْر,v.,الحزن، الدخول في الحداد,"grieve, fall into mourning",\r
200,haraq-er-s,هَرَقِرْس,v.,أن يُساء إليه، يُغرق في الحزن,"be offended, plunged into grief",\r
200,Harám,هَرَم,s.,خطيئة؛ سرقة,sin; robbery,\r
200,harám-ux,هَرَمُخ,adj.,آثم,sinful,\r
200,herím / harím,هِرِم / هَرِم,s.,لعنة,curse,\r
200,Harar I,هَرَر إِ,v.,الجري، السباق، السير,"run, race, march",\r
200,harárnā,هَرَرْنَا,s.,الجري,running,\r
200,harará,هَرَرَ,s.,جري، سباق,"run, race",\r
200,harar-is,هَرَرِس,v.,جعله يجري,make run,\r
200,Harar II,هَرَر إِإِ,v.,الاحتراق (لازم),burn (intransitive),حرّ\r
200,harar-d,هَرَرْد,v.,الحرق، التحميص (متعدٍّ),"burn, roast (active)",\r
200,Harir,هَرِر,s.,الحرير,silk,\r
200,harir-ux / harir-d-ux,هَرِرُخ / هَرِرْدُخ,adj.,حريري,silken,\r
200,Herórā,هِرُرَا,s.,خصلة شعر الصبيان، شعر الرأس محلوق إلا خصلة على التاج,"boys' hair tuft, head hair shaved except a tuft on the crown",\r
200,Herúr y,هِرُر ي,v.,التقطير، التسرب؛ أن يصبح رطبًا، مبللًا,"drip, trickle; become moist, wet",\r
200,herúr yā,هِرُر يَا,s.,الرطوبة، البلل,"moisture, wetness",\r
200,herür-s,هِرْرْس,v.,الترطيب، التبليل؛ إعطاء متسول قليلًا من الحليب,"moisten, wet; give a beggar a little milk",\r
201,herür-t,هِرْرْت,v.,الحصول على رطوبة، الانتعاش؛ التسول لقليل من الحليب,"obtain moisture, refresh oneself; beg a little milk",\r
201,Haras,هَرَس,v.,الولادة,give birth,\r
201,harási,هَرَسِ,adj./s.,امرأة أو أنثى حيوان ولدت,woman or female animal that has given birth,\r
201,harásnār,هَرَسْنَار,s.,الولادة، الوضع,"birth, delivery",\r
201,Harat I,هَرَت إِ,v.,السحب، مثلًا السيف من غمده,"draw out, e.g. the sword from its sheath",خرط\r
201,hartá,هَرْتَ,s.,السحب,drawing out,\r
201,harat-is,هَرَتِس,v.,جعله يُسحب,have drawn out,\r
201,harat-s,هَرَتْس,v.,أن يُسحب,be drawn out,\r
201,Harat II / hirit y,هَرَت إِإِ / هِرِت ي,v.,الجري، الإسراع؛ الانسلال سرًا، الهرب دون أن يُلاحظ,"run, hurry; slip away secretly, escape unnoticed",خرط\r
201,Harat III,هَرَت إِإِإِ,v.,أن يكون صغيرًا، نحيفًا، رقيقًا، خفيفًا,"be small, thin, delicate, light",\r
201,hárat-ux,هَرَتُخ,adj.,صغير، نحيف، رقيق، خفيف,"small, thin, delicate, light",\r
201,Hórya,هُرْيَ,s.,أغنية النصر,"victory song, triumphal song",\r
201,hórya is,هُرْيَ إِس,v.,بدء أغنية النصر، الانتصار,"strike up the victory song, triumph",\r
201,Hasab,هَسَب,v.,التقدير، الحساب، التفكير، التأمل، التذكر، الاعتناء,"estimate, reckon, think, ponder, remember, take care",حسب\r
201,hasábna,هَسَبْنَ,s.,الحساب، التفكير,"reckoning, thinking",\r
201,hasab-ge-ná,هَسَبْجِنَ,s.,عدم الحساب، عدم التفكير (نفي),"not reckoning, not thinking (neg.)",\r
201,hesáb,هِسَب,s.,الحساب,"reckoning, account",\r
201,hasab-is,هَسَبِس,v.,تذكير شخص,remind someone,\r
201,hasab-s,هَسَبْس,v.,أن يُعدّ، يُحسب، يُعتبر,"be counted, reckoned, considered",\r
201,ta-hasab,تَهَسَب,v.,عدّ النفس ضمن، الانضمام؛ وضع النفس تحت حماية شخص,"count oneself in, join; place oneself under someone's protection",\r
201,Hizb,هِزْب,s.,الناس,the people,\r
201,Hashas,هَسْهَس,v.,الفرك، الاحتكاك (الوجه، اليدان، إلخ),"rub, frottage (face, hands, etc.)",\r
201,hasásna,هَسَسْنَ,s.,الفرك,rubbing,\r
202,hashas-is,هَسْهَسِس,v.,جعله يُفرك,have rubbed,\r
202,hashas-t,هَسْهَسْت,v.,فرك النفس؛ أن يُفرك,rub oneself; be rubbed,\r
202,Hazan / hadan,هَزَن / هَدَن,v.,الحزن، أن يكون حزينًا,"grieve, be sad",\r
202,hazán-nā,هَزَنْنَا,s.,الحزن,"grieving, sadness",\r
202,házan (?),هَزَن,s.,الحزن,"grief, sadness",\r
202,hazan-d,هَزَنْد,v.,الإحزان، جعله حزينًا,"sadden, make sad",\r
202,hazan-s,هَزَنْس,v.,أن يُحزن، يُغرق في الحزن,"be saddened, plunged into grief",\r
202,hazansaux (?),هَزَنْسَأُخ,adj.,حزين,"grieving, sad",\r
202,Hasas I / hazaz,هَسَس إِ / هَزَز,v.,التجسس، الاستطلاع,"spy out, scout, reconnoitre",\r
202,máhsas,مَهْسَس,s.,مرقب؛ عمل الكشاف، التجسس,"lookout; business of the scout, spying",\r
202,Hasas II / hazaz,هَسَس إِإِ / هَزَز,v.,الحصاد,"harvest, reap",\r
202,hasas-t,هَسَسْت,v.,أن يُحصد (الحقل),be harvested (the field),\r
202,táhsas,تَهْسَس,s.,شهر الحصاد,harvest month,\r
202,Hasas III / hashas,هَسَس إِإِإِ / هَسْهَس,v.,المسح، التمسيد، المداعبة؛ دهن الشعر بالزبدة,"wipe off, stroke, caress; smear butter on the hair",\r
202,hassá,هَسْسَ,s.,التمسيد، المداعبة,"stroking, caressing",\r
202,hasas-is,هَسَسِس,v.,جعله يُمسح,have wiped off,\r
202,hasas-t,هَسَسْت,v.,أن يُمسح، يُنظّف,"be wiped off, cleaned",\r
202,hassá y,هَسْسَ ي,v.,فرك سنابل الحبوب، درسها,"rub out, thresh out the grain ears",\r
202,Hasas IV,هَسَس إِڤ,v.,أن يصبح غبيًا، أحمق,"become stupid, foolish",\r
202,hasásna,هَسَسْنَ,s.,الغباء,"stupidity, foolishness",\r
202,hasis,هَسِس,adj.,غبي، ضعيف العقل، أحمق,"stupid, weak-minded, a fool",\r
202,Hastaná,هَسْتَنَ,s.,نوع من الشجر,a tree species,\r
202,Hassay,هَسْسَي,v.,إغواء فتاة,seduce a girl,\r
202,hassay-s,هَسْسَيْس,v.,أن تُغوى، تسقط (فتاة),"be seduced, fall (of a girl)",\r
203,Hása,هَسَ,interj.,ابتعد! اذهب! حفظ الله!,away! be gone! God protect!,حاشى\r
203,hása-ká / hása-ū,هَسَكَ / هَسَأُو,interj.,ابتعد عنك! حفظ الله!,away with you! God protect!,\r
203,Húsā,هُسَا,s.,هاوية، مكان يبدأ فيه منحدر شديد,"precipice, place where a steep abyss begins",\r
203,Hásgül,هَسْجْل,s.,جلد ماعز (انظر haškül),goat skin (see haškül),\r
203,Hašák-ux,هَشَكُخ,adj.,فقير، مسكين,"poor, pitiable",خشع، خضع\r
203,Haškab,هَشْكَب,v.,الإقناع، التفوق بالحيلة، جعله أحمق,"persuade, outwit, make a fool of",\r
203,haškab-s,هَشْكَبْس,v.,أن يُقنع,be persuaded,\r
203,Haškül / hásgül,هَشْكْل / هَسْجْل,s.,جلد ماعز صغير؛ قربة ماء صغيرة، كيس جلدي؛ كيس تبغ,"skin of a young goat; small waterskin, leather sack; tobacco pouch",\r
203,Hešukšúk y,هِشُكْشُك ي,v.,الهمس، الكلام بهدوء، بصوت مكتوم,"whisper, speak softly, in a muffled voice",\r
203,Haškitó,هَشْكِتُ,s.,نوع من النبات، من الفصيلة الخسية,"a plant species, a lactucacea",\r
203,Hašalá,هَشَلَ,n. pr. loci,مكان في الدمت أسسته Bakita أرملة Ar'adom,place in Ad-damat founded by Ar'adom's widow Bakita,\r
203,Hašil,هَشِل,s.,ثعلب؛ لص ماكر، سارق,"fox; cunning robber, thief",\r
203,Haššam,هَشْشَم,v.,التكريم، إظهار الشرف، إدخال السرور,"honour, show honour, give pleasure",\r
203,haššám-nā,هَشْشَمْنَا,s.,التكريم,honouring,\r
203,hešmá,هِشْمَ,s.,الشرف,honour,\r
203,haššam-is,هَشْشَمِس,v.,جعله يُكرَّم,have honour shown,\r
203,haššam-s,هَشْشَمْس,v.,أن يُكرَّم,be honoured,\r
203,Hažžar,هَأَر,s.,قش، قش مدروس,"chaff, threshed-out straw",\r
203,h. sikmáux,ه سِكْمَأُخ,s.,قش الشعير,barley chaff,\r
203,Hazáy,هَزَي,s.,الإمبراطور، سيد الحبشة,"the emperor, overlord of Abyssinia",\r
203,Het-ekáy,هِتِكَي,interj.,يا ويلي المسكين!,O poor me!,\r
203,Hetú,هِتُ,pron.,هو,he,\r
204,Haté',هَتِء,v.,أن يصبح فقيرًا، يكون فقيرًا؛ أن يكون في ضيق,"become poor, be poor; be in straits",\r
204,hat'á / hát'e,هَتْءَ / هَتْءِ,s.,الفقر، الضيق,"poverty, straits",\r
204,hatí'at,هَتِءَت,s.,خطيئة,sin,\r
204,hatí'at-ux,هَتِءَتُخ,s.,خاطئ,sinner,\r
204,Hatán / hetán,هَتَن / هِتَن,s.,خادم، عبد، مرافق,"servant, slave, attendant",\r
204,Hater,هَتِر,v.,أن يكون شجاعًا، رجوليًا,"be brave, manly",خطر\r
204,hátir,هَتِر,adj./s.,شجاع؛ بطل,brave; hero,\r
204,hater-d,هَتِرْد,v.,التشجيع، الحث على الشجاعة,"embolden, encourage, inspire courage",\r
204,hater-s,هَتِرْس,v.,أن يُقوّى بالشجاعة,be strengthened with courage,\r
204,Hetíš y,هِتِش ي,v.,العطس,sneeze,عطس، همس\r
204,hetíš yindá,هِتِش يِنْدَ,s.,العطس,sneezing,\r
204,Haú,هَأُ,s.,الأخ,brother,\r
204,het,هِت,s.,الأخت,sister,\r
204,het ekáy,هِت إِكَي,phrase,يا أخت الشقاء!,O sister of misfortune!,\r
204,Haú y I,هَأُ ي إِ,v.,الاختفاء، الذهاب إلى الأبد، الضياع,"disappear, go away forever, be lost",هوى\r
204,Haú y II,هَأُ ي إِإِ,v.,الاشتعال، الاحتراق (لازم),"catch fire, burn (intransitive)",\r
204,haú-s,هَأُس,v.,الإشعال، حرق شيء,"light, burn something",\r
204,haú-s-is,هَأُسِس,v.,جعله يُشعل,have lit,\r
204,haú-s-t,هَأُسْت,v.,أن يُحرق,be burned,\r
204,Haú y III,هَأُ ي إِإِإِ,v.,الزئير، الصراخ (النمر، الفهد),"roar, cry (leopard, panther)",\r
204,Hāwā,هَاوَا,n. pr. m.,آدم، سلف البشرية التوراتي,"Adam, biblical ancestor of mankind",\r
204,Héwā,هِوَا,n. pr. f.,حواء,Eve,\r
205,Hawaç / hawdj / hawwaç,هَوَ / هَوْدْي / هَوْوَ,v.,الارتفاع؛ رفع الرأس للنظر؛ الإنبات,"rise; lift the head to look out; sprout, germinate",\r
205,hawecá,هَوِتشَ,s.,جرثومة، برعم,"germ, sprout",\r
205,hawić y,هَوِ ي,v.,الارتفاع، الإنبات (مثل hawaç),"rise, sprout (same as hawaç)",\r
205,hawaç-d,هَوَد,v.,جعله يرتفع (مثلًا الدخان)؛ جعله ينبت,make rise (e.g. smoke); make sprout,\r
205,Hawak,هَوَك,v.,التحريك، الإثارة، التحريض؛ الحث على الإسراع,"move, excite, stir up; urge to haste",\r
205,hawáknā,هَوَكْنَا,s.,الحركة، الإثارة,"movement, excitement",\r
205,haúk,هَأُك,s.,ضجة، إثارة، هيجان,"uproar, excitement, agitation",\r
205,haúkā,هَأُكَا,s.,مناسبة إثارة معينة,occasion of a particular excitement,\r
205,haúk is,هَأُك إِس,v.,القلق، الانزعاج,"worry, be troubled",\r
205,hawak-s,هَوَكْس,v.,أن يُثار، يهيج؛ الإسراع,"be excited, agitated; hurry",يعجل\r
205,hawaksaux,هَوَكْسَأُخ,adj.,مثار، مسرع,"excited, hurrying",\r
205,Hawán,هَوَن,v.,أن يكون ضعيفًا، سيئًا، عديم القيمة,"be weak, bad, worthless",\r
205,hawán,هَوَن,adj.,سيئ، بائس، تعيس,"bad, wretched, miserable",\r
205,Huwér,هُوِر,s.,حمار صغير، جحش,"young donkey, donkey foal",\r
205,Hawárya,هَوَرْيَ,s.,رسول,apostle,\r
205,Hawdš y,هَوْدْش ي,v.,التفاخر، التباهي، التكبر,"boast, swagger, be arrogant",\r
205,Háwät,هَوَت,s.,قربة ماء، كيس جلدي لتخزين الماء والحليب,"waterskin, leather sack for storing water and milk",\r
205,Háwayt,هَوَيْت,s.,لون بنفسجي,violet colour,\r
205,hawáytux,هَوَيْتُخ,adj.,بنفسجي,violet,\r
206,Hay!,هَي,interj.,هيّا! تعال!,up! come on!,\r
206,Hayé!,هَيِ,interj.,آه! ويلاه! إلى الجحيم به!,ah! woe! to the devil with it!,\r
206,Hayal,هَيَل,v.,أن يكون قويًا، عنيفًا,"be strong, powerful, violent",\r
206,hilat / hélat,هِلَت / هِلَت,s.,القوة، القدرة,"power, strength, might",\r
206,hilát-ux,هِلَتُخ,adj.,قوي,"strong, powerful",\r
206,Háylū,هَيْلُو,n. pr. m.,قوته، أي قوة الله,"His strength, i.e. God's",\r
206,Haylankél,هَيْلَنْكِل,n. pr. m.,اسم علم مذكر,male proper name,\r
206,hayal-s,هَيَلْس,v.,أن يُغلب,be overpowered,\r
206,Hayam,هَيَم,v.,أن يكون ضعيفًا، عديم الفائدة، عديم القيمة، محتقرًا,"be weak, useless, worthless, despised",خيم\r
206,hayám-nā,هَيَمْنَا,s.,الضعف، عدم الفائدة,"weakness, uselessness",\r
206,hayám,هَيَم,adj.,ضعيف، عديم الفائدة,"weak, useless",\r
206,hayamántā,هَيَمَنْتَا,s.,ضعيف، جبان,"weakling, coward",\r
206,hayam-d,هَيَمْد,v.,الإضعاف، جعله ضعيفًا,"weaken, make weak",\r
206,Haymánōt,هَيْمَنُوت,s.,الإيمان، الاعتقاد,"faith, belief",\r
206,haymänót-ux,هَيْمَنُتُخ,adj.,مؤمن,"believing, faithful",\r
206,Hiyát / háyat,هِيَت / هَيَت,s.,الحياة، أسلوب الحياة,"life, way of life",\r
206,-k,ك,suffix,كل، كلّ، كامل,"all, every, whole",كلّ\r
207,-kā,كَا,pron. suffix,لك؛ إياك (مفعول به مفرد مذكر، شخص ثانٍ),to you; you (2nd pers. sg. masc. object),كَ\r
207,-kī,كِي,pron. suffix,لكِ؛ إياكِ (مفعول به مفرد مؤنث، شخص ثانٍ),to you; you (2nd pers. sg. fem. object),كِ\r
207,-kŭm,كْم,pron. suffix,لكم؛ إياكم (مفعول به جمع مذكر، شخص ثانٍ),to you; you (2nd pers. pl. masc. object),كُمْ\r
207,-kin,كِن,pron. suffix,لكنّ؛ إياكنّ (مفعول به جمع مؤنث، شخص ثانٍ),to you; you (2nd pers. pl. fem. object),كُنَّ\r
208,Kā,كَا,rad. inus.,جذر: عبور نهر,root: cross a river,\r
208,kā-s,كَاس,v. III A 1,حمل/قيادة عبر النهر,carry/lead across the river,\r
208,kā-r,كَار,"v. 1, IV A 3",عبور النهر؛ عبور الحدود,cross the river; cross the border,\r
208,kárnā,كَرْنَا,nom. act.,العبور,crossing,\r
208,kárih (?),كَرِه,s.,الضفة البعيدة,the far bank,\r
208,kā-r-ist,كَارِسْت,v. V D 3,أن يُعبَر به بالعبّارة,be ferried across,\r
208,Kī I,كِي إِ,rad. inus.,جذر: الموت,root: die,\r
208,ki-r,كِر,"v. 1, IV A 3",الموت,die,\r
208,kir-ná,كِرْنَ,nom. act.,الموت,dying; death,\r
208,"kerá, krä",كِرَ كْرَ,s.,الموت,death,\r
208,kr-áux,كْرَأُخ,relat.,محتضر,dying,\r
208,ker-t-áux,كِرْتَأُخ,relat. perf.,ميت,dead,\r
208,ker-áux-d-ux,كِرَأُخْدُخ,adj.,خاص بشخص محتضر,belonging to a dying person,\r
208,keriuχ-d-ux (?),كِرِأُخْدُخ,adj.,خاص بشخص متوفى,belonging to a deceased person,\r
208,ki-r-d,كِرْد,v. IV B 4,تركه يموت,let die,\r
208,Kī II,كِي إِإِ,v. 3,قضاء الليل,spend the night,\r
209,kiná,كِنَ,nom. act.,قضاء الليل,spending the night,\r
209,qir,قِر,s.,الليل (انظر qir),night (see qir),\r
209,ki-s,كِس,"v. 1, III A 1",إيواء شخص ليلًا؛ ضيافته لليلة,lodge someone overnight; entertain for the night,\r
209,ki-s-is,كِسِس,v. III B 1,جعله يُؤوى ليلًا,have someone lodged overnight,\r
209,ki-s-t,كِسْت,v. V C 1,أن يُؤوى ليلًا,be lodged overnight,\r
209,-ki,كِ,pron. suffix,لاحقة مؤنث للشخص الثاني (انظر -kā),2nd pers. fem. suffix (see -kā),\r
209,Kô,كُو,s.,الناس؛ المكان (انظر kaū),people; place (see kaū),\r
209,Kü,ك,pron.,أنت (شخص ثانٍ مفرد، حالات غير الفاعل)؛ لك,"you (2nd pers. sg., oblique cases); your",\r
209,Küā y,كْأَا ي,v. 1,الصراخ، القوقأة، الصياح، الخوار، الزئير,"scream, cackle, crow, low, roar",صياح\r
209,küā,كْأَا,s.,الصراخ؛ صرخة,screaming; cry,\r
209,küä-qürá,كْأَقْرَ,s. m.,غراب,raven,\r
209,Kä'bat,كَءْبَت,s.,قرض بفائدة 100%,a loan at 100% interest,\r
210,ka'bat,كَءْبَت,denom. v. 1,الإقراض بفائدة 100%,lend at 100% interest,\r
210,"Kä'ad, kä'ad",كَءَد كَءَد,pl. kä'as; s.,الأمعاء، المعدة؛ الأحشاء؛ محتويات المعدة، الروث,"intestine, stomach; entrails; stomach contents, dung",\r
210,käd,كَد,pl. käs; s.,الأمعاء (صيغة مختصرة),intestine (short form),\r
210,Kab,كَب,v. 1,القطع؛ فتح عذراء مختونة؛ عمل شقوق في الجلد,"cut, cut off; open an infibulated virgin; make incisions in the skin",كاف، جبت، جاب\r
210,kábnā,كَبْنَا,nom. act.,القطع,cutting,\r
210,kabá,كَبَ,pl. kab; s.,قطع,cut,\r
210,kabántä,كَبَنْتَ,nom. ag.,قاطع؛ حطاب,cutter; woodcutter,\r
210,kabáux,كَبَأُخ,relat.,قاطع,cutting,\r
210,kab-īs,كَبِيس,v. III A 2,جعله يُقطع,have cut,\r
210,kab-t,كَبْت,v. IV A 1,أن يُقطع,be cut,\r
210,kab-s,كَبْس,"v. 2, V A 1",أن يكون صلبًا، حاسمًا، عازمًا,"be hard, decided, resolute",\r
210,kānā-kabá,كَانَاكَبَ,nom. pr.,سلسلة جبلية بين واديي كرن وحشالا,mountain ridge between Keren and Haschala valleys,\r
210,kānā-kabú,كَانَاكَبُ,pl. -t; s.,نوع من الخنافس,a beetle species,\r
210,Kab,كَب,v. 2,المساعدة، تقديم العون,"help, give help",\r
210,kábnā,كَبْنَا,nom. act.,المساعدة,help,\r
210,kábáux,كَبَأُخ,relat.,مساعد,helper,\r
210,káb-īs,كَبِيس,"v. 2, III A 2",جعله تُرسل مساعدة؛ إرسال مساعدة,have help sent; send help,\r
210,káb-ist,كَبِسْت,"v. 2, V A 2",أن يُساعد,be helped,\r
210,Kab,كَب,präp.,عند، من,"at, from",\r
211,Kabá,كَبَ,pl. kab; s.,خرزة زجاجية,glass bead,\r
211,Kabô,كَبُو,s.,الخاصرتان (انظر kabat),the flanks (see kabat),\r
211,"Kib, kibb y",كِب كِبْب ي,v. 1,الارتفاع، النهوض، رفع النفس,"rise, get up, raise oneself",\r
211,kibb yáux,كِبْب يَأُخ,relat.,عالٍ، مرتفع (الصوت)؛ عالٍ,"high, raised (voice); loud",\r
211,kib-s,كِبْس,v. III A 1,الرفع، الإقامة,"lift, raise, set up",\r
211,kib-s-is,كِبْسِس,v. III B 1,جعله يُرفع,have lifted/raised,\r
211,kib-ist,كِبِسْت,v. V A 2,أن يُرفع,be raised up,\r
211,Kabab,كَبَب,v. 1,الإحاطة,surround,\r
211,"kebbá, kábbá",كِبْبَ كَبْبَ,s.,قرص,disc,\r
211,ma-kababyá,مَكَبَبْيَ,s.,سياج، حظيرة,"fence, enclosure",\r
211,kibbi saná,كِبْبِ سَنَ,s.,قرص صغير؛ غطاء خبز من الطين/الحديد,small disc; clay/iron bread-baking lid,\r
211,Kabgá,كَبْجَ,"pl. kábeg, kábek; s.",جاموس؛ درع من جلد الجاموس,buffalo; shield of buffalo hide,\r
211,"káfeg, káfek",كَفِج كَفِك,pl.; s.,جواميس؛ دروع,buffaloes; shields,\r
211,Kabeh,كَبِه,v. 1,الإعاقة، المنع، الربط؛ سحر/تشويش العقل,"hinder, prevent, bind; bewitch/confuse the mind",\r
211,kabeh-ná,كَبِهْنَ,nom. act.,الإعاقة,hindering,\r
211,kabhá,كَبْهَ,nom. abstr.,عائق,hindrance,\r
211,kabh-is,كَبْهِس,v. III A 2,جعله يُعاق,have hindered,\r
211,kabeh-s-is,كَبِهْسِس,v. III B 1,جعله يُعاق,have hindered,\r
211,kabh-ist,كَبْهِسْت,v. V A 2,أن يُعاق؛ أن يجن، يهذي,"be hindered; go mad, become raving",\r
211,Kábla,كَبْلَ,pl. káfel; s.,مبولة,chamber pot,\r
211,Kaban,كَبَن,v. 1,الولادة,give birth,\r
212,kabán-nā,كَبَنْنَا,nom. act.,فعل الولادة,act of giving birth,\r
212,kabaná,كَبَنَ,s.,الولادة,birth,\r
212,kaban-i,كَبَنِ,pl. -ā; adj./s.,امرأة في النفاس,woman in childbed,\r
212,káfan,كَفَن,pl.; s.,نساء في النفاس,women in childbed,\r
212,kaban-t,كَبَنْت,v. IV A 1,أن يُولد,be born,\r
212,kabánt-ux,كَبَنْتُخ,adj. poss.,هدية ولادة (عادة بقرة صغيرة),birth gift (usually a young cow),\r
212,Kabar,كَبَر,rad. inus.,جذر: الشرف,root: honour,كبر\r
212,kebrá,كِبْرَ,s.,الشرف، الكرامة، التقدير,"honour, dignity, esteem",\r
212,kiber,كِبِر,denom. v. 1,الانحناء، التحية، إظهار الشرف,"bow, greet, show honour",\r
212,kabbar,كَبْبَر,v. 1,الوقوف بشرف؛ أن يُكرَّم,stand in honour; be honoured,\r
212,kabbar-áux,كَبْبَرَأُخ,relat.,محترم، مميز، ثمين,"esteemed, distinguished, precious",\r
212,kabbar-d,كَبْبَرْد,v. III A 3,التكريم، التبجيل؛ العبادة,"honour, revere; worship",\r
212,Kábar,كَبَر,pl. káfat; s.,إناء حليب؛ سلة حلب من أوراق النخيل مقاومة للماء,milk vessel; watertight palm-leaf milking basket,\r
212,kábar-ux,كَبَرُخ,adj. poss.,خاص بإناء الحليب,belonging to the milk vessel,\r
212,Käbrōn,كَبْرُون,n. pr. loci,الخليل,Hebron,\r
212,Kibbes,كِبْبِس,v. 1,القلب، الإسقاط؛ الإذلال، التدمير، الإدانة,"overturn, topple; humiliate, ruin, condemn",\r
212,kibbs-is,كِبْبْسِس,v. III A 2,جعله يُقلب,have overturned,\r
212,kibbs-ist,كِبْبْسِسْت,v. V A 2,أن يُقلب,be overturned,\r
212,Kábsūl,كَبْسُول,s. coll.,كبسولات تفجير,percussion caps,\r
212,kabsūlä,كَبْسُولَ,s. sing.,كبسولة تفجير,percussion cap,\r
212,Kibbisanā,كِبْبِسَنَا,s.,غطاء خبز (انظر kibbá، kabab),"bread lid (see kibbá, kabab)",\r
212,"Kibt, kibút",كِبْت كِبُت,s.,الماشية؛ الملكية، الممتلكات,"cattle; property, possessions",\r
212,"Kabat, kabô",كَبَت كَبُو,pl. kabaw-āt; s.,الخاصرتان فوق عظام الورك,flanks above the hip bones,\r
212,Kad,كَد,pl. käs; s.,الأمعاء (انظر kä'ad),intestines (see kä'ad),\r
213,Kid,كِد,v. 1,البيع,sell,\r
213,kedná,كِدْنَ,nom. act.,البيع,selling,\r
213,kedá,كِدَ,subst.,بيع,sale (?),\r
213,kidántä,كِدَنْتَ,nom. ag.,تاجر؛ تاجر مستقر؛ بائع,trader; settled merchant; seller,\r
213,keddáux,كِدْدَأُخ,relat.,بائع,selling,\r
213,kid-is,كِدِس,v. III A 2,جعله يُباع,have sold,\r
213,kid-s (kist),كِدْس,v. V A 1,أن يُباع,be sold,\r
213,kistáux,كِسْتَأُخ,relat.,مباع,sold,\r
213,Kid,كِد,v. 1,أن يكون أفضل، أجمل، أجود,"be better, more beautiful, more excellent",خير\r
213,kidná,كِدْنَ,nom. act.,كونه أفضل,being better,\r
213,kisérä,كِسِرَ,subst.,الجودة؛ نوع أفضل؛ أسلوب ممتاز,goodness; better kind; excellent manner,\r
213,kisérī-sī (?),كِسِرِيسِي,adv.,بأفضل أسلوب,in the best manner,\r
213,kidántä,كِدَنْتَ,nom. ag.,الأفضل,the better one (?),\r
213,kidáux,كِدَأُخ,relat.,أفضل,better,\r
213,kid-is,كِدِس,v. III A 2,التفضيل؛ إعلانه أفضل,prefer; declare better,\r
213,kid-ist,كِدِسْت,v. V A 2,أن يُفضَّل,be preferred,\r
213,Kídó,كِدُ,pl. -t; s.,ثمرة الجميز (bâmbâ),fruit of the sycamore (bâmbâ),\r
213,Kōd,كُود,s.,القيمة، التقدير (انظر kôt),"value, esteem (see kôt)",\r
213,Ködä,كْدَ,pl. kös; s.,مكان تخييم؛ مكان نوم؛ مخيم ماشية ليلي,camping place; sleeping place; night cattle camp,\r
213,Küad,كْأَد,v. 1,الإضافة، إعطاء المزيد، الفعل مجددًا؛ مجددًا، أيضًا,"add, give more, do again; again, also",\r
213,küäd-nā,كْأَدْنَا,nom. act.,الإضافة,adding,\r
213,küäddá,كْأَدْدَ,nom. abstr.,إضافة,addition,\r
213,küäd-is,كْأَدِس,v. III A 2,جعله يُضاف,have added,\r
214,küäd-s (küast),كْأَدْس,v. V A 1,أن يُضاف/يُزاد؛ الانضمام، الاتباع,"be added/increased; join, follow",\r
214,küastáux,كْأَسْتَأُخ,relat.,مضاف,added,\r
214,küastená,كْأَسْتِنَ,nom. act.,إضافة,addition,\r
214,Küd,كْد,pl. kis; s.,غطاء (انظر kis),lid (see kis),\r
214,Kadab,كَدَب,v. 1,بلوغ هدف بطرق ملتوية؛ عدم الجرأة على قول الحقيقة الصريحة؛ الخجل/الحياء,reach a goal by roundabout ways; not dare tell plain truth; be shy/ashamed,كذب\r
214,kadab-is,كَدَبِس,v. III A 2,التخويف,intimidate,\r
214,kadab-s,كَدَبْس,v. V A 1,أن يُخوَّف,be intimidated,\r
214,kadabsáux,كَدَبْسَأُخ,relat.,مخوَّف,intimidated,\r
214,"Kadam, kaddam",كَدَم كَدْدَم,v. 1,الخدمة,serve,خدم\r
214,kadámnā,كَدَمْنَا,nom. act.,الخدمة,serving,\r
214,"kadmá, kedmá",كَدْمَ كِدْمَ,nom. abstr.,خدمة، عمل,"service, work",\r
214,kadamántä,كَدَمَنْتَ,nom. ag.,خادم,servant,\r
214,kadam-is,كَدَمِس,v. III A 2,جعله يُخدم؛ تدبير خدمة؛ جعله خادمًا,have served; procure service; make a servant,\r
214,kadam-s,كَدَمْس,v. V A 1,أن يُخدم,be served,\r
214,Kedmá,كِدْمَ,pl. kedúm; s.,قراد,tick,قمل\r
214,Kadan I,كَدَن إِ,v. 1,التغطية، الحجب,"cover, veil",\r
214,kadánnā,كَدَنْنَا,nom. act.,التغطية,covering,\r
214,"kadaná, kadná",كَدَنَ كَدْنَ,subst.,لباس,garment,\r
214,mákdan,مَكْدَن,s.,غطاء، حجاب,"cover, veil",\r
214,kadan-is,كَدَنِس,v. III A 2,جعله يُغطى/يُحجب,have covered/veiled,\r
214,kadan-s,كَدَنْس,v. V A 1,أن يُغطى/يُحجب,be covered/veiled,\r
214,kadansáux,كَدَنْسَأُخ,relat.,مغطى,covered,\r
214,Kadán II (gadán),كَدَن إِإِ,s.,سهل، أرض مسطحة واسعة، برية، صحراء,"plain, wide flat land, prairie, desert",\r
215,kadán-ux,كَدَنُخ,adj. poss.,منتمٍ إلى الصحراء,belonging to the desert,\r
215,kadánū,كَدَنُو,s.,حيوانات برية,wild animals,\r
215,Kidán,كِدَن,s.,عهد,covenant,\r
215,kidán hadiux,كِدَن هَدِأُخ,s.,العهد الجديد,the New Testament,\r
215,qāl-kidán,قَالْكِدَن,s.,سرّ الزواج,sacrament of marriage,\r
215,Kidín,كِدِن,pl. kizín; s.,حقل، أرض زراعية,"field, arable land",\r
215,"Küädeh, güddeh",كْأَدِه جْدْدِه,v. 2,تدبّر، تأمّل,"deliberate, consider",\r
215,küädehená,كْأَدِهِنَ,nom. act.,تدبّر,deliberation,\r
215,"küädehá, küädná",كْأَدِهَ كْأَدْنَ,nom. abstr.,مشورة، تدبّر,"counsel, deliberation",\r
215,küädhántä,كْأَدْهَنْتَ,nom. ag.,مستشار في مجلس الشعب,councillor in the people's assembly,\r
215,küädh-is,كْأَدْهِس,v. III A 2,دعا إلى مشاورة,cause a consultation,\r
215,küädh-ist,كْأَدْهِسْت,v. V A 2,نوقش (الأمر),be discussed (a matter),\r
215,Kadaräy,كَدَرَي,adj.,أصفر؛ اللون الأصفر,yellow; yellow colour,\r
215,Käf y,كَف ي,v. 1,جلس، قعد؛ استقرّ، استوطن,"sit down, sit; settle, colonise",\r
215,kaf yind (?),كَف يِنْد,nom. act.,جلوس,sitting,\r
215,kaf,كَف,subst.,مقعد,seat,\r
215,kaf yáux,كَف يَأُخ,relat.,جالس,seated,\r
215,kaf-s,كَفْس,"v. 2, III A 1",عيّن مقعدًا,assign a seat,\r
215,kaf-s-is,كَفْسِس,v. III B 1,عُيّن له مقعد,have a seat assigned,\r
215,kaf-ist,كَفِسْت,v. V A 2,أُجلس / وُضع,be seated/placed,\r
215,Kafkaf,كَفْكَف,v. 1,هزّ، نفض، طرح عنه,"shake, shake off, throw off",\r
215,kafkáfnā,كَفْكَفْنَا,nom. act.,نفض,shaking off,\r
215,kafkafá,كَفْكَفَ,nom. abstr.,نفض,shaking off,\r
215,kafkaf-is,كَفْكَفِس,v. III A 2,جعله يُنفض,have shaken off,\r
215,kafkaf-s,كَفْكَفْس,v. V A 1,نُفض,be shaken off,\r
215,Kiflōm,كِفْلُوم,n. pr. m.,اسم علم (رجل),proper name (man),\r
215,Kafráy,كَفْرَي,s.,كافر، ملحد، بائس,"heathen, unbeliever, wretch",كافر\r
215,Kagál,كَجَل,pl. kagálel; s.,حجر الموقد,hearthstone,\r
216,Kagalūnä,كَجَلُونَ,pl. kagalún; s.,بيضة,egg,\r
216,Kaganá,كَجَنَ,pl. kágan; s.,حجر الكوارتز,quartz stone,\r
216,Keján,كِيَن,s.,زواج، عرس؛ جماع,"marriage, wedding; intercourse",\r
216,keján-d,كِيَنْد,"denom. v. 2, III A 3",زوّج؛ رتّب زواجًا,marry off; arrange a marriage,\r
216,keján-d-is,كِيَنْدِس,"v. 2, III B 4",جعل الوالدين يزوّجان ابنة/ابنًا,cause parents to marry off a daughter/son,\r
216,keján-t,كِيَنْت,"v. 2, IV A 1",تزوّج (للرجل),marry (of the man),\r
216,kejan-s,كِيَنْس,"v. 2, V A 1",تزوّجت؛ تزوّج (للمرأة/الفتاة),be married; marry (of the woman/girl),\r
216,Kejin,كِيِن,pl. kekin; s./adj.,بطل؛ شجاع,hero; brave,\r
216,kejin-när,كِيِنْنَر,nom. abstr.,شجاعة,bravery,\r
216,kejin-d,كِيِنْد,"denom. v. 1, III A 3",ألهم الشجاعة,inspire bravery,\r
216,kejin-t,كِيِنْت,v. IV A 1,كان شجاعًا؛ كان أقوى,be brave; be stronger,\r
216,kejin-s,كِيِنْس,v. V A 1,امتلأ شجاعة,be filled with bravery,\r
216,Kagar,كَجَر,v. 1,نحت في الحجر/الصخر؛ إزميل,hew in stone/rock; chisel,\r
216,kagar-is,كَجَرِس,v. III A 2,جعله يُنحت في الحجر,have hewn in stone,\r
216,kagar-s,كَجَرْس,v. V A 1,نُحت في الحجر,be hewn in stone,\r
216,kagarsáux,كَجَرْسَأُخ,relat.,منحوت,hewn out,\r
216,Kagas,كَجَس,v. 1,تثاءب,yawn,\r
217,Kajal,كَيَل,v. 1,خجل,be ashamed,\r
217,Küax y,كْأَخ ي,v. 1,دوّى (انظر güax y),resound (see güax y),\r
217,Kahad,كَهَد,v. 1,أنكر,deny,\r
217,kahádnā,كَهَدْنَا,nom. act.,إنكار,denying,\r
217,kahadá,كَهَدَ,nom. abstr.,إنكار,denial,\r
217,kahadántä,كَهَدَنْتَ,nom. ag.,منكر,denier,\r
217,kahad-is,كَهَدِس,v. III A 2,جعله ينكر,cause to deny,\r
217,kahas-s,كَهَسْس,v. V A 1,أُنكر,be denied,\r
217,kahas-s-in,كَهَسْسِن,v. VI A 1,أنكر كلٌّ منهما الآخر؛ تخاصما أمام المحكمة,deny mutually; dispute before court,\r
217,Kahal,كَهَل,v. 1,قدر، استطاع,"be able, can",\r
217,kahálnā,كَهَلْنَا,nom. act.,قدرة,ability,\r
217,kahal-s,كَهَلْس,v. V A 1,كان ممكنًا,be possible,\r
217,Kōk,كُوك,pl. -ek; s.,خوخ؛ شجرة خوخ,peach; peach tree,\r
217,Kóka y,كُكَ ي,v. 1,رجّ؛ غربل,shake up; sift,\r
217,kóka y-is,كُكَ يِس,v. III A 2,جعله يُرجّ/يُغربل,have shaken/sifted,\r
217,kóka yi-st,كُكَ يِسْت,v. V A 1,غُربل/رُجّ؛ اهتزّ (الأرض),be sifted/shaken; tremble (earth),\r
217,Kükübä,كْكْبَ,pl. küküf; s.,خصلة شعر (علامة الفتيان غير الناضجين),hair tuft/lock (sign of immature boys),\r
217,kükübi-ux,كْكْبِأُخ,adj.,فتى ذو خصلة شعر؛ فتى غير ناضج,youth with hair lock; immature boy,\r
217,Küdküäl,كْدْكْأَل,v. 1,تفتّح (البرعم)؛ أزهر، بدأ يزهر,"unfold (bud); come into blossom, begin to bloom",\r
217,Küäqürá,كْأَقْرَ,s.,غراب (انظر küā y),raven (see küā y),\r
217,Kála,كَلَ,pl. kal; s.,عصيدة، أسيدا، عصيدة دقيق,"polenta, asida, flour porridge",اكل\r
217,kālā dägüs-ux,كَالَا دَجْسُخ,s.,عصيدة الإليوسين داغوسا,polenta of eleusine dagussa,\r
217,kālā járu kux (?),كَالَا يَرُ كُخ,s.,عصيدة قمح,wheat polenta,\r
218,Küälé,كْأَلِ,pl. -l; s.,نوع من الطيور,a bird species,\r
218,Kil'ót,كِلْءُت,s.,كلية؛ خاصرة، منطقة الخاصرة، جنب,"kidney; loins, loin region, side",\r
218,Kalá,كَلَ,s.,كثرة، كمية؛ عظمة,"multitude, quantity; greatness",\r
218,Kalab,كَلَب,rad. inus.,جذر: تلقّى (في الصيغ المشتقة فقط),root: receive (only in derived forms),\r
218,kalab-ir,كَلَبِر,"v. 1, IV A 3",أخذ لنفسه؛ تلقّى,take to oneself; receive,\r
218,kalab-ir-ná,كَلَبِرْنَ,nom. act.,تلقٍّ,receiving,\r
218,kalab-r-áux,كَلَبْرَأُخ,relat.,تلقٍّ,receiving,\r
218,"ta-kalab, ta-klab",تَكَلَب تَكْلَب,v. 1,أخذ على عاتقه (عملًا/مهمة)؛ تولّى,take upon oneself (a business/task); undertake,\r
218,kalab-r-is,كَلَبْرِس,v. IV B 3,جعله يتلقى/يأخذ لنفسه,have received/taken to oneself,\r
218,kalab-ir-s,كَلَبِرْس,v. V D 2,تُلُقّي/أُخذ,be received/taken in,\r
218,kalab-ir-s-in,كَلَبِرْسِن,v. VI A 1,تلقّى كلٌّ منهما الآخر؛ حيّا كلٌّ منهما الآخر,receive each other; greet each other,\r
218,Kálab,كَلَب,"pl. kálaf, akilfát; s.",زريبة، حظيرة ماشية مسيّجة للمبيت؛ سياج، سور شوك,"seriba, fenced cattle night enclosure; hedge, fence, thorn wall",\r
218,Küälaf,كْأَلَف,v. 1,أمسك بقوة باليد,hold fast in the hand,\r
218,küälaf-d,كْأَلَفْد,"v. 1, III A 3",أمسك بالكتف علامةً على الاستعباد,seize by the shoulder as sign of enslaving,\r
218,küälaf-s,كْأَلَفْس,v. V A 1,جُعل عبدًا,be made a slave,\r
218,Kalkálti,كَلْكَلْتِ,n. pr.,جدّ قبيلة من التيغري؛ مكان في حماسين,ancestor of a Tigre tribe; place in Hamasen,\r
219,Kalal,كَلَل,v. 1,أحاط، طوّق، شمل,"surround, encircle, encompass",\r
219,tiklél,تِكْلِل,pl. tegálil; s.,شيخ، أمير، زعيم,"sheikh, prince, chief",\r
219,tiklél-d-ux,تِكْلِلْدُخ,adj.,منتمٍ إلى أمير,belonging to a prince,\r
219,tegálil-á-ux,تِجَلِلَأُخ,adj.,منتمٍ إلى الأمراء,belonging to the princes,\r
219,Kelál,كِلَل,s.,إبرة/دبوس لضفر الشعر,hair-plaiting needle/pin,\r
219,"Kalam, kallam",كَلَم كَلْلَم,v. 1,قطع، قطع، قصّ الأطراف العليا فقط (الشعر، الحبوب),"cut, cut off, trim only the top tips (hair, grain)",\r
219,kilmá,كِلْمَ,nom.,قصّ (؟),trimming (?),\r
219,kalam-is,كَلَمِس,v. III A 2,جعله يُقصّ,have trimmed,\r
219,kalam-s,كَلَمْس,v. V A 1,قُصّ,be trimmed,\r
219,Küälalam,كْأَلَلَم,v. 1,طرح ذبيحة الذبح أرضًا لذبحها,throw down the slaughter animal to slaughter it,خرم\r
219,küälalam-is,كْأَلَلَمِس,v. III A 2,جعله يُطرح أرضًا,have thrown down,\r
219,küälalam-s,كْأَلَلَمْس,v. V A 1,طُرح أرضًا,be thrown down,\r
219,Kalambúra,كَلَمْبُرَ,pl. kalanfút; s.,طبل صغير، نقّارة,"small drum, kettledrum",كبر\r
219,Küälammar,كْأَلَمْمَر,pl. küälamämet; s.,كيس جلدي صغير من جلد جدي صغير,small leather sack/bag of young goat skin,\r
219,Kalanšáy,كَلَنْشَي,s.,شعر متدلٍّ على جانبي رأس الفتيات؛ خصلات جانبية,hair hanging at both sides of girls' heads; side locks,\r
220,"Killín, šillín",كِلْلِن شِلْلِن,s.,رنين، جلجلة، قرع الأجراس,"ringing, tinkling, peal of bells",صل\r
220,"killín y, šillín y",كِلْلِن ي شِلْلِن ي,denom. v. 1,رنّ، صوّت، قرع (الجرس، لازم),"ring, sound, toll (bell, intrans.)",\r
220,"killín-s, šillín-s",كِلْلِنْس شِلْلِنْس,"v. 2, III A 1",رنّ/قرع (بفاعلية),ring/toll (actively),\r
220,Kelaū,كِلَأُو,n. pr.,قبيلة تيغري في بركة,a Tigre tribe in Barka,\r
220,"Kelaū-d-ux, Kelawá-ux",كِلَأُودُخ كِلَوَأُخ,adj. poss.,منتمٍ إلى قبيلة كيلاو,belonging to the Kelau tribe,\r
220,Kelawä,كِلَوَ,nom. sing.,شخص من كيلاو,a Kelau person,\r
220,Kluwá,كْلُوَ,pl. klā; s.,محيط، دائرة، استدارة,"circumference, circuit, roundness",\r
220,Klaúdiōs,كْلَأُدِأُوس,n. prop. m.,كلاوديوس,Claudius,\r
220,Kam,كَم,rad. inus.,جذر: اكتسب، امتلك,"root: acquire, possess",\r
220,kim,كِم,s. coll.,ملكية، قوة؛ ماشية، قطيع ماشية؛ زريبة/حظيرة ماشية,"property, power; cattle, cattle herd; seriba/cattle park",\r
220,"kim-tät, kamám",كِمْتَت كَمَم,pl.; s.,قطعان,herds,\r
220,kim,كِم,denom. v. 2,استولى، اكتسب؛ ملك، امتلك,"take possession, acquire; have, possess",\r
220,kimná,كِمْنَ,nom. act.,اكتساب,acquiring,\r
220,kimáux,كِمَأُخ,relat. präs.,استيلاء,taking possession,\r
220,kimíux,كِمِأُخ,relat. perf.,مالك (بعد الاكتساب),possessing (having acquired),\r
220,kim-ántä,كِمَنْتَ,nom. ag.,مالك، سيّد,"owner, lord",\r
221,Käm,كَم,conj./pron. suffix,كما، مثل؛ لاحقة ضمير الشخص الثاني الجمع,"as, like; 2nd pers. pl. pronoun suffix",\r
221,Kamb,كَمْب,v. 1,برد (انظر kanb),be cold (see kanb),\r
221,Küämküäm,كْأَمْكْأَم,v. 1,حصد، أدخل ثمار الحقل,"harvest, bring in the field fruits",\r
221,küämküäm-is,كْأَمْكْأَمِس,v. III A 2,جعله يُحصد,have harvested,\r
221,küämküäm-s,كْأَمْكْأَمْس,v. V A 1,حُصد؛ استقرّ بأسرته وملكه,be harvested; settle with household and property,\r
221,Küämküämá,كْأَمْكْأَمَ,pl. küämküäm; s.,ظبي الكليبسبرينغر,klipspringer antelope,\r
221,Kümkümá,كْمْكْمَ,pl. kümdúküm; s.,كرش (انظر kunkünä),tripe (see kunkünä),\r
221,Kümölä,كْمْلَ,pl. kümöl; s.,ماشية بنية اللون,brown-coloured cattle,\r
221,Küämmar,كْأَمْمَر,v. 1,جمع، حشد، كوّم (الحبوب، الكنوز),"collect, gather in, heap up (grain, treasures)",\r
221,küämmar-is,كْأَمْمَرِس,v. III A 2,جعله يُجمع,have collected,\r
221,küämmar-s,كْأَمْمَرْس,v. V A 1,جُمع,be collected,\r
221,Kamatú,كَمَتُ,pl. -t; s.,نوع من النمل الأسود,a species of black ant,\r
221,kamatúr-ux (?),كَمَتُرُخ,adj.,شبيه بالنمل (؟),ant-like (?),\r
221,"Küämtat, küämtaṭ",كْأَمْتَت كْأَمْتَط,v. 1,حصد؛ جمع كل ما يصلح,harvest; gather everything usable,\r
221,küämtat-is,كْأَمْتَتِس,v. III A 2,جعله يُحصد,have harvested,\r
221,küämtas-s,كْأَمْتَسْس,v. V A 1,حُصد,be harvested,\r
221,Kánā,كَنَا,pl. kan; s.,شجرة، خشب؛ ساق أنبوب الماء؛ نسب، أسرة,"tree, wood; water-pipe stem; lineage, family",\r
222,kānā šáqáux,كَانَا شَقَأُخ,s.,ربّ الأسرة/رئيس الأسرة,family holder/head of family,\r
222,kāniux (?),كَانِأُخ,adj. poss.,منتمٍ إلى شجرة/أسرة (؟),belonging to tree/family (?),\r
222,kān-árī,كَانَرِي,adj. relat. fem.,فتاة تجلب الحطب من الغابة,girl who fetches firewood from forest,\r
222,Kānā-kabá,كَانَاكَبَ,n. pr.,سلسلة جبلية بين واديي كرن وهاشالا,mountain ridge between Keren and Haschala valleys,\r
222,Kānā-kabú,كَانَاكَبُ,s.,نوع من الخنافس (انظر kab),a beetle species (see kab),\r
222,Kānā sardáux,كَانَا سَرْدَأُخ,s.,«الشجرة الحمراء»، نوع شجر ذو ثمار صالحة للأكل,"'red tree', tree species with edible fruits",\r
222,Kin,كِن,s.,عادة، أخلاق، عادة شعبية؛ مجموع حكم الحياة,"custom, manners, folk custom; sum of life maxims",\r
222,kend,كِنْد,s. sing.,عادة معينة,a particular habit,\r
222,kin-s,كِنْس,"denom. v. 2, III A 1",علّم، أرشد، درّس؛ عوّد,"instruct, show, teach; accustom",\r
222,kin-se-ná,كِنْسِنَ,nom. act.,تعليم,teaching,\r
222,kinsá,كِنْسَ,subst.,مذهب، تعليم,"doctrine, instruction",\r
222,kin-s-ántä,كِنْسَنْتَ,nom. ag.,معلّم، أستاذ,"teacher, master",\r
222,kin-s-is,كِنْسِس,v. III B 1,جعله يُعلَّم,have taught,\r
222,kin-t,كِنْت,v. IV A 1,تعلّم، خبر؛ عوّد نفسه,"learn, experience; accustom oneself",\r
222,kin-t-ántä,كِنْتَنْتَ,nom. ag.,تلميذ,pupil,\r
222,kin-t-ist,كِنْتِسْت,v. V D 1,تُعلّم,be learned,\r
222,kin-t-ist-in,كِنْتِسْتِن,v. VI A 2,تعرّف كلٌّ منهما على الآخر,get to know each other,\r
222,Kün I,كْن إِ,v. 1,كان، وُجد (في الماضي فقط، استعمال قديم),"be, exist (only perfect, old usage)",كان\r
223,küñán (?),كْنيَن,v. perf.,كنتُ (؟),I was,\r
223,akán,أَكَن,pl. -āt; s.,مكان، موقع؛ منزل، ملكية أرض,"place, site; home, landed property",مكان\r
223,akán-li-k,أَكَنْلِك,adv.,في كل مكان,everywhere,\r
223,qárif akán,قَرِف أَكَن,s.,بستان/مكان فاكهة,orchard/fruit place,\r
223,wasá akán,وَسَ أَكَن,s.,مكان وقوف الماشية,cattle standing place,\r
223,akání,أَكَنِ,s. deminut.,مكان صغير,small place,\r
223,akán-ux,أَكَنُخ,adj.,منتمٍ إلى منزل/أسرة؛ تابع يدفع جزية,belonging to a home/family; tributary,\r
223,Kün II,كْن إِإِ,v. 1,آمن، وثق,"believe, trust",\r
223,Künbu'ús,كْنْبُءُس,n. prop. m.,اسم علم (إيمان صارم),proper name (strict faith),\r
223,Kün III,كْن إِإِإِ,v. 1,قضى المساء؛ فعل في المساء,spend the evening; do in the evening,\r
223,künáh,كْنَه,nom.,مساء,evening,\r
223,"Kamb, kamb",كَمْب كَمْب,v. 1,برد,be cold,\r
223,kanbá,كَنْبَ,nom.,برد,cold,\r
223,kanbáux,كَنْبَأُخ,relat.,بارد,cold,\r
223,kanb-is,كَنْبِس,v. III A 2,سبّب البرد,cause cold,\r
223,kanb-it,كَنْبِت,v. IV A 2,عانى البرد؛ أصيب بالبرد,suffer cold; catch cold,\r
223,Künbu'ús,كْنْبُءُس,n. pr. m.,اسم علم (انظر kün II),proper name (see kün II),\r
223,Kándō,كَنْدُو,adv.,عبثًا، بلا فائدة، بلا مقابل؛ ربما,"in vain, uselessly, for nothing; perhaps",\r
224,Kánfè,كَنْفِ,s.,جناح,wing,كنف\r
224,Künfü,كْنْف,n. pr. loci,مكان في أدّامات,place in Ad-damat,\r
224,Kanfar I,كَنْفَر إِ,v. 1,غضب؛ شعر بالإهانة من كلمة,become angry; feel offended by a word,\r
224,kanfar-d,كَنْفَرْد,v. III A 3,أهان؛ شتم بكلمة قاسية,offend; insult with a harsh word,\r
224,kanfar-s,كَنْفَرْس,v. V A 1,أُهين,be offended,\r
224,Kánfar II,كَنْفَر إِإِ,s.,شفة,lip,\r
224,Kìngelá,كِنْجِلَ,s.,حجر الموقد (انظر kagál و kinjilá),hearthstone (see kagál and kinjilá),\r
224,Kinjilá,كِنْيِلَ,s.,حجر الموقد (انظر kinzílā),hearthstone (see kinzílā),\r
224,Künküná I,كْنْكْنَ إِ,s.,عثّة (انظر qünqünā),moth (see qünqünā),\r
224,Künküná II,كْنْكْنَ إِإِ,s.,كرش؛ أحشاء,tripe; entrails,\r
224,Küḏnan (?),كْدْنَن,v. 1,حكم؛ قضى (؟),rule; judge,\r
224,màküḏnan (?),مَكْدْنَن,s.,قاضٍ؛ أمير (؟),judge; prince,\r
224,Kúnín,كُنِن,s.,مساء (انظر kün III),evening (see kün III),\r
224,Kanísā,كَنِسَا,s.,كنيسة,church,\r
224,Kinzílā,كِنْزِلَا,s.,حجر الموقد,hearthstone,\r
224,Kantíbā,كَنْتِبَا,s.,لقب شيخ / أمير قبيلة / قاضي سلام في المدن الكبيرة,title of a sheikh / tribal prince / peace judge in larger towns,\r
224,Kǔań,كُأَ,v. 1,مضغ؛ عضّ,chew; bite,حنك\r
224,kǔańá,كُأَأَ,s.,خدّ؛ عظم الخدّ,cheek; cheekbone,\r
224,Kǔń,كُ,v. 1,كان عظيمًا / جبارًا / قويًا؛ فاق,be great / mighty / powerful; surpass,\r
224,kǔńnār,كُنَار,s. abstr.,عظمة؛ جبروت,greatness; might,\r
224,kǔńāuχ,كُأَاأُخ,relat.,عظيم؛ جبار,great; mighty,\r
224,Kar,كَر,v. 2,كسر شيئًا (متعدٍّ),break something (active),\r
225,kar-is,كَرِس,v. III A 2,جعله يُكسر؛ سبّب الكسر,have broken; cause to break,\r
225,kar-t,كَرْت,v. IV A 1,انكسر؛ تكسّر (لازم),break; break apart (intransitive),\r
225,kartiń,كَرْتِ,s.,شظية؛ قطعة,fragment; piece,\r
225,kar-ist,كَرِسْت,v. V A 2,كُسر؛ قُطع,be broken; be felled,\r
225,Kar I (?),كَر إِ,v. 1,عبر (انظر kā) (؟),cross over (see kā),\r
225,Kar II (?),كَر إِإِ,s.,حساء دقيق (؟),flour soup,\r
225,Karú (?),كَرُ,s.,ببغاء مطوّق العنق (؟),ring-necked parakeet,\r
225,Ker (?),كِر,adv.,جيّد؛ صواب (؟),good; right,خير\r
225,Kir (?),كِر,v. 1,مات (انظر ki I) (؟),die (see ki I),\r
225,Kor (?),كُر,s.,سرج (؟),saddle,كر\r
225,Kuārá (?),كُأَارَ,s.,شمس؛ يوم (؟),sun; day,خور\r
225,kuārá finá,كُأَارَ فِنَ,s.,شروق الشمس؛ شرق,sunrise; east,\r
225,kuārī lab,كُأَارِي لَب,s.,غروب الشمس؛ غرب,sunset; west,\r
225,Kuārá (?),كُأَارَ,s.,نهر (؟),river,\r
225,kuārī gūg,كُأَارِي جُوج,s.,قناة؛ مجرى ماء,canal; water conduit,\r
225,kuārī-s,كُأَارِيس,v. III A 1,جعله يتدفق؛ تركه يجري,make flow; let stream,\r
225,kuārī-t,كُأَارِيت,v. IV A 1,تدفق؛ جرى,flow; stream,\r
225,Kuādrá (?),كُأَادْرَ,s.,قائمة السرير؛ قدم سرير ثابت (؟),bed foot; foot of a fixed bed,كراع\r
226,Karbé,كَرْبِ,s.,مرّ,myrrh,\r
226,Kū́drab,كُودْرَب,s.,القضبان الجانبية للنير,side bars of a yoke,\r
226,Kū́rbī,كُورْبِي,s. fem.,نوع نباتي (acanthodium spicatum),a plant species (acanthodium spicatum),\r
226,Kū́drbar,كُودْرْبَر,s.,نعل سكة المحراث من جلد الفيل,ploughshare shoe of elephant hide,\r
226,Kū́drad,كُودْرَد,s.,ذراع؛ طول الذراع؛ ذراع قياس,arm; length of arm; ell,\r
226,Karaf,كَرَف,v. 1,أحاط؛ طوّق,surround; encircle,\r
226,karaf-is,كَرَفِس,v. III A 2,جعله يُحاط به,have surrounded,\r
226,karaf-s,كَرَفْس,v. V A 1,أُحيط به,be surrounded,\r
226,Kū́rgūg,كُورْجُوج,s.,قناة؛ مجرى ماء (انظر kūārá و gūg),canal; water conduit (see kūārá and gūg),\r
226,Kū́drakū,كُودْرَكُو,v. 1,أعطى قليلًا؛ قدّم تنازلًا صغيرًا,give a little; make a small concession,\r
226,Kū́drkū,كُودْرْكُو,n. pr. m.,كيرياكوس,Cyriacus,\r
226,kū́drkū-r arbá,كُودْرْكُور أَرْبَ,s.,شهر عيد القديس كيرياكوس؛ أول شهر مطر,month of St Cyriacus's feast; first rainy month,\r
226,Kūrukum y,كُورُكُم ي,v. 1,جلس القرفصاء متقاطع الساقين,squat with legs crossed,\r
226,Karkar,كَرْكَر,v. 1,تعلّق (لازم),hang (intransitive),\r
226,karkar-d,كَرْكَرْد,v. III A 3,علّق شخصًا / شيئًا,hang someone / something,\r
226,karkard-ā́nā,كَرْكَرْدَانَا,s.,مشنقة,gallows,\r
226,karkar-d-is,كَرْكَرْدِس,v. III B 3,جعله يُعلَّق,have hanged,\r
226,karkar-s,كَرْكَرْس,v. V A 1,عُلّق,be hanged,\r
226,Kirkir,كِرْكِر,s.,شجار؛ عداوة؛ نزاع,quarrel; feud; strife,\r
226,Kirkirá,كِرْكِرَ,s.,نوع من الشجر,a tree species,\r
226,Kirkirtá,كِرْكِرْتَ,s.,جمجمة؛ رأس؛ قمة؛ تاج,skull; head; top; crown,\r
226,Kūārikaū,كُوأَارِكَأُو,n. pr. loci,مكان في أدّامات على نهر أنسابا,place in Ad-damat on the Ansaba,\r
226,kūārikāuχ,كُوأَارِكَاأُخ,adj.,منتمٍ إلى Kūārikaū,belonging to Kūārikaū,\r
227,Karīm,كَرِيم,s.,ملكية أرض,landed property,\r
227,Kirmá,كِرْمَ,s.,رقبة وقفا,neck and nape,\r
227,krmuχ,كْرْمُخ,adj.,منتمٍ إلى الرقبة,belonging to the neck,\r
227,Karamā́nā,كَرَمَانَا,s.,ملكية أرض موروثة؛ ضيعة,hereditary landed property; estate,\r
227,Karamā́nā,كَرَمَانَا,n. pr. loci,بلدة الأبريهي على الضفة اليمنى لنهر أنسابا,town of the Abrehe on the right bank of the Ansaba,\r
227,Kardmat,كَرْدْمَت,s.,كلمة يُطلب بها الصدقة,word with which one begs alms,كرامة\r
227,kardmat y,كَرْدْمَت ي,v. 1,تسوّل,beg,\r
227,Kā́ran,كَارَن,n. pr. loci,عاصمة بوغوس عند سفح دبّان,capital of Bogos at foot of Debban,\r
227,Kriń,كْرِ,s. coll.,حجر,stone,\r
227,Karúrā,كَرُرَا,s.,ببغاء مطوّق العنق (انظر karú),ring-necked parakeet (see karú),\r
227,Krā́r,كْرَار,s.,ستارة,curtain,\r
227,Kū́rīr-uχ,كُورِيرُخ,adj.,عاجز جنسيًا؛ عقيم,impotent; infertile,\r
227,kū́rīr-nār,كُورِيرْنَار,s. abstr.,عجز جنسي؛ عقم,impotence; infertility,\r
227,kū́rīr-t,كُورِيرْت,v. IV A 1,كان / أصبح عاجزًا جنسيًا أو عقيمًا,be / become impotent or infertile,\r
227,Kristós,كْرِسْتُس,n. pr.,المسيح,Christ,\r
227,kristiyā́n,كْرِسْتِيَان,s.,مسيحي,Christian,\r
227,kistā́n,كِسْتَان,s.,مسيحي,Christian,\r
227,bēkistā́n,بِيكِسْتَان,s.,كنيسة,church,\r
227,Kīršim,كِيرْشِم,s.,عظم مفصل؛ عظم الساعد؛ ساعد؛ يد,joint bone; forearm bone; forearm; hand,\r
228,Kṓritrā,كُورِتْرَا,s. fem.,كرة لعب من الخرق,play ball of rags,\r
228,Krā́ū,كْرَاأُو,s. plur.,جيش؛ حملة؛ عصابة لصوص منظمة,army; campaign; organized robber band,\r
228,Kīrdāy,كِيرْدَاي,s.,أجر؛ مقابل خدمات,wages; payment for services,أجر\r
228,Kas I,كَس إِ,v. 1,أصبح نورًا / صباحًا؛ قضى الصباح,become light / morning; spend the morning,\r
228,kesnā́,كِسْنَا,s.,صباح,morning,\r
228,kesá,كِسَ,s.,صباح,morning,\r
228,kas-is,كَسِس,v. III A 2,قضى الصباح,spend the morning,\r
228,Kas II,كَس إِإِ,v. 1,رقص (نادر؛ انظر kaskas),dance (rare; see kaskas),\r
228,Kas III,كَس إِإِإِ,s.,كتف,shoulder,\r
228,Kū́s,كُوس,v. 1,لفّ؛ غلّف,wrap up; envelop,\r
228,kū́d,كُود,s.,غطاء؛ خاصة غطاء منسوج من سعف النخل لوعاء الحليب,lid; esp. woven palm-leaf lid for milk vessel,\r
228,Kaskas,كَسْكَس,v. 1,رقص,dance,\r
228,eskīs y,إِسْكِيس ي,v. 1,رقص,dance,\r
228,Kīsādrā,كِيسَادْرَا,s.,نوع جيّد / أفضل (انظر kīd),good / best kind (see kīd),\r
228,Kasas,كَسَس,v. 1,اتّهم,accuse,\r
229,kasasá,كَسَسَ,s.,اتّهام,accusation,\r
229,kasasā́uχ,كَسَسَاأُخ,relat.,متّهِم,accuser,\r
229,kasasā́ntā,كَسَسَانْتَا,s.,خصم في دعوى؛ مدّعٍ,litigant; prosecutor,\r
229,kasas-is,كَسَسِس,v. III A 2,جعله يُتّهم,have accused,\r
229,kasas-t,كَسَسْت,v. IV A 1,اتُّهم,be accused,\r
229,Kistā́n (?),كِسْتَان,s.,مسيحي (انظر kristós) (؟),Christian (see kristós),\r
229,Kīš-ir (?),كِيشِر,v. 1,عبر (انظر kīšir) (؟),cross over (see kīšir),\r
229,Kašaf (?),كَشَف,v. 1,نقص؛ أصبح شحيحًا (حليب البقرة) (؟),decrease; become scarce (cow's milk),\r
229,Kašmaš y (?),كَشْمَش ي,v. 1,زال؛ ذاب؛ اختفى (؟),pass away; melt away; disappear,\r
229,Kīšir (?),كِيشِر,v. 1,خطا / وضع فوق شيء (؟),step / set over an object,\r
229,kīš-is,كِيشِس,v. III A 2,عبّر بالمعدية؛ حمل عبر؛ ساعد على العبور,ferry across; carry over; help across,\r
229,kīšir-s,كِيشِرْس,v. V A 1,حُمل عبر,be carried across,\r
229,Kat I (?),كَت إِ,v. 1,كان من طبيعة مماثلة؛ كان معادلًا (؟),be of like nature; be equivalent,\r
229,kṓt,كُوت,s.,قيمة مساوية؛ تشابه,equal worth; likeness,\r
229,Kat II (?),كَت إِإِ,v. 2,ضلّ؛ كان جاهلًا / عديم الخبرة؛ لم يعرف (؟),go astray; be ignorant / inexperienced; not know,\r
229,katenā́,كَتِنَا,s.,خطأ,error,\r
229,katiń,كَتِ,s. abstr.,خطأ؛ خداع,error; deception,\r
229,kateń,كَتِ,v. 2,ضلّ؛ أخطأ,go astray; err,\r
229,kat-is,كَتِس,v. III A 2,أضلّ؛ خدع,lead astray; deceive,\r
229,kat-s,كَتْس,v. V A 1,أُضلّ,be led astray,\r
229,kat-ist,كَتِسْت,v. V A 2,أُضلّ؛ كان مخفيًا / مجهولًا,be led astray; be hidden / unknown,\r
230,Katú,كَتُ,s.,أبو قرن الأرضي الحبشي,Abyssinian ground hornbill,\r
230,Kū́t,كُوت,v. 1,غطّى؛ حجّب,cover; veil,\r
230,kū́tānā,كُوتَانَا,s.,حجاب,veil,\r
230,kū́t-is,كُوتِس,v. III A 2,جعله يُغطّى,have covered,\r
230,kū́a-s,كُوأَس,v. V A 1,غُطّي,be covered,\r
230,Katab I,كَتَب إِ,v. 1,قطّع؛ مزّق إلى قطع,cut up; tear into pieces,\r
230,katab-is,كَتَبِس,v. III A 2,جعله يُقطّع,have cut up,\r
230,katab-s,كَتَبْس,v. V A 1,قُطّع / مُزّق؛ تمزّق (لازم),be cut up / torn; tear (intransitive),\r
230,Katab II,كَتَب إِإِ,v. 1,كتب,write,كتب\r
230,katā́bnā,كَتَابْنَا,s.,كتابة,writing,\r
230,katbā́,كَتْبَا,s.,خطّ؛ كتابة,script; writing,\r
230,ketā́b,كِتَاب,s.,خطّ؛ كتابة,script; writing,\r
230,ā́ktebat,أَاكْتِبَت,s.,خطّ؛ كتابة,script; writing,\r
230,katabā́ntā,كَتَبَانْتَا,s.,عالِم,scholar,\r
230,katabā́n,كَتَبَان,s.,عالِم,scholar,\r
230,katabā́uχ,كَتَبَاأُخ,relat.,كاتب؛ عالِم,writer; scholar,\r
230,katab-is,كَتَبِس,v. III A 2,جعله يُكتب,have written,\r
230,katab-s,كَتَبْس,v. V A 1,كُتب,be written,\r
230,Katkat,كَتْكَت,v. 1,دفع؛ ختم (انظر qatqat),push; stamp (see qatqat),\r
230,Kū́tikū́št,كُوتِكُوشْت,v. 1,هزّ (انظر qūatqūat),shake (see qūatqūat),\r
230,Kitkit y,كِتْكِت ي,v. 1,برد,be cold,\r
230,Katal,كَتَل,v. 1,تبع؛ سار خلف شخص,follow; go behind someone,كتل\r
230,kītil,كِيتِل,s. abstr.,حماية ممنوحة,protection granted,\r
230,ta-katal,تَكَتَل,v. 1,وضع نفسه تحت حماية شخص,place oneself under someone's protection,\r
230,takatalā́uχ,تَكَتَلَاأُخ,relat.,طالب حماية,one seeking protection,\r
230,katal-s,كَتَلْس,v. V A 1,انضمّ إلى قائد (انعكاسي),join a leader (reflexive),\r
231,Katam,كَتَم,v. 1,خيّم؛ استقرّ لفترة؛ ختم,camp; settle for a time; seal,ختم\r
231,Kā́tum,كَاتُم,n. pr. m.,جدّ شعب التيغري في كاتيم,ancestor of the Tigre people of Katim,\r
231,Katar,كَتَر,v. 1,سرق,rob,خطر\r
231,katrā́,كَتْرَا,s.,سرقة,robbery,\r
231,katarā́ntā,كَتَرَانْتَا,s.,سارق,robber,\r
231,katā́rnā,كَتَارْنَا,s.,سرقة,robbery,\r
231,Kū́ātrā,كُوأَاتْرَا,s.,حمامة,dove,\r
231,kuātrīuχ,كُأَاتْرِيأُخ,adj.,منتمٍ إلى حمامة,belonging to a dove,\r
231,Kaū I,كَأُو إِ,s.,شعب؛ قوم؛ قبيلة؛ قرية؛ بلدة؛ حشد؛ كمية,people; folk; tribe; village; town; crowd; quantity,\r
231,eger-īs kaū,إِجِرِيس كَأُو,s.,أقارب من جهة الأب,paternal relatives,\r
231,gandā́ kaū,جَنْدَا كَأُو,s.,أقارب من جهة الأم,maternal relatives,\r
231,rān-īs kaū,رَانِيس كَأُو,s.,أقارب الزوج/الزوجة,spouse's relatives,\r
231,kṓ uqrā́,كُو أُقْرَا,s.,ابن أسرة مميزة,son of a distinguished family,\r
231,Kaū II,كَأُو إِإِ,rad. inus.,كان دافئًا,be warm,\r
231,kaū-s,كَأُوس,v. III A 1,دافئ,warm,\r
231,kaū-r,كَأُور,v. IV A 3,تدفّأ,warm oneself,\r
231,kaūrnā,كَأُورْنَا,s.,دفء,warmth,\r
232,kaū-r-s,كَأُورْس,v. IV B 3,ترك نفسه يُدفَّأ؛ دُفّئ,let oneself be warmed; be warmed,\r
232,Kuw,كُو,v. 1,قتل؛ اغتال؛ مجازًا عذّب / سبّب الألم,kill; murder; figuratively torment / cause pain,\r
232,kū́-nā,كُونَا,s.,قتل,killing,\r
232,kuw-ā́ntā,كُوَانْتَا,s.,قاتل,killer,\r
232,kuw-ā́uχ,كُوَاأُخ,relat.,قاتل,killer,\r
232,kū́-s,كُوس,v. III A 1,جعله يُقتل,have killed,\r
232,kū́-st,كُوسْت,v. V A 2,قُتل,be killed,\r
232,Kiwā,كِوَا,s.,مُزيل أعشاب يقتلعها,weeder who pulls up weeds,\r
232,Kaūr,كَأُور,v.,تدفّأ (انظر kaū II),warm oneself (see kaū II),\r
232,Kā́yā,كَايَا,s. / adv.,خراب؛ فراغ؛ فقط؛ مجرد؛ وحيد؛ عارٍ؛ مجرّد,desolation; emptiness; only; merely; alone; naked; stripped,\r
232,Kṓyā,كُويَا,s.,درّاج,francolin,\r
232,Kaybōsā,كَيْبُوسَا,n. pr.,جبل غرب مغاريه,mountain west of Magareh,\r
232,Kā́ymat,كَايْمَت,s.,خيمة؛ الثريا,tent; the Pleiades,خيمة\r
232,Kiyāū,كِيَاأُو,v. 1,كان قبيحًا / منفّرًا,be ugly / repulsive,\r
232,kiyāúnār,كِيَاأُنَار,s.,قبح,ugliness,\r
233,kiyāū-ā́uχ,كِيَاأُوأَاأُخ,relat.,قبيح,ugly,\r
233,kiyāū-d,كِيَاأُود,v. III A 3,جعله قبيحًا؛ شوّه؛ أعلنه قبيحًا,make ugly; disfigure; declare ugly,\r
233,kiyāū-s,كِيَاأُوس,v. V A 1,شُوّه,be disfigured,\r
233,Qūā,قُوأَا,rad. inus.,دهن (جذر),anoint (root),\r
233,qūā-s,قُوأَاس,v. III A 1,دهن؛ مسح الدهن على شعر الرأس,anoint; smear fat on head hair,\r
233,qūā-r,قُوأَار,v. IV A 3,دهن نفسه؛ مسح الدهن على شعره,anoint oneself; smear fat on one's hair,\r
233,qūā́rā,قُوأَارَا,s.,مرهم؛ دهان شعر؛ زبدة طازجة,ointment; hair pomade; fresh butter,\r
233,qūā-s-t,قُوأَاسْت,v. V C 1,دُهن,be anointed,\r
233,qūā-r-ist,قُوأَارِسْت,v. V D 2,دُهن,be anointed,\r
233,Qūi,قُوإِ,v. 3,أكل؛ وضع التبغ أو الطعام في الفم,eat; put tobacco or food in mouth,أكل\r
233,qūā́uχ,قُوأَاأُخ,relat.,آكل,eater,\r
233,qūi-s,قُوإِس,v. III A 1,جعله يأكل؛ أعطى طعامًا,let eat; give food,\r
233,qūi-s-t,قُوإِسْت,v. V C 1,أُكل؛ ترك نفسه يُطعَم,be eaten; let oneself be fed,\r
233,qūistā́uχ,قُوإِسْتَاأُخ,relat.,صالح للأكل,edible,\r
233,Qūń,قُو,s.,زوجة؛ زوج/زوجة؛ أنثى الحيوانات,wife; spouse; female of animals,\r
234,Qā́'rat,قَاءْرَت,s.,فناء؛ مكان مسيّج أمام المنزل,courtyard; fenced place before house,\r
234,Qabā́,قَبَا,s.,مرض عمومًا؛ استسقاء,illness in general; dropsy,\r
234,qab,قَب,v. 2,مرض,be ill,\r
234,Qōb,قُوب,s.,صندوق؛ وعاء صغير لحفظ التبغ,box; small vessel for keeping tobacco,\r
234,Qūb'ā́t,قُوبْءَات,s.,كأس شرب؛ إبريق,drinking cup; tankard,\r
234,Qabab,قَبَب,v. 1,احتقَر؛ شتم؛ سخر,despise; revile; mock,\r
234,qabab-is,قَبَبِس,v. III A 2,عرّضه للاحتقار / السخرية,expose to contempt / mockery,\r
234,qabab-s,قَبَبْس,v. V A 1,احتُقر,be despised,\r
234,qababsā́uχ,قَبَبْسَاأُخ,relat.,محتقَر,despised,\r
234,Qabilā́,قَبِلَا,s.,جانب أمامي؛ خمسة أيام كبيسة؛ حرف جر: قبل,front side; five epagomenal days; postposition: before,قبل\r
234,qā́bqabil,قَابْقَبِل,adv.,متقابلان,opposite each other,\r
234,Qabalīl,قَبَلِيل,s.,خاتم؛ قرط؛ حلقة أنف؛ خاتم إصبع,ring; earring; nose ring; finger ring,\r
234,Qā́bat,قَابَت,s.,كرش؛ نقانق كبيرة محشوة؛ تجويف في الأرض؛ وادٍ,tripe; large stuffed sausage; hollow in terrain; valley,قبة\r
234,Qabtar,قَبْتَر,v. 1,غطّى؛ أخفى؛ جلب هدية سرًا,cover; hide; secretly bring a gift,كفر\r
234,qabtar-is,قَبْتَرِس,v. III A 2,أرسل هدايا سرًا,secretly send gifts,\r
234,qabtar-s,قَبْتَرْس,v. V A 1,حُفظ سرًا,be kept secret,\r
234,Qadā́,قَدَا,s.,كاهن (انظر qaded),priest (see qaded),\r
234,Qadad,قَدَد,v. 1,مزّق؛ شقّ,tear; rip open,قد\r
234,qadad-nā́,قَدَدْنَا,s.,تمزيق,tearing,\r
234,qaddā́,قَدْدَا,s.,مزق؛ شقّ,tear; rip,\r
235,qadad-is,قَدَدِس,v. III A 2,جعله يُمزّق,have torn,\r
235,qadas-s,قَدَسْس,v. V A 1,مُزّق؛ تمزّق / انفجر (لازم),be torn; tear / burst (intransitive),\r
235,Qaded (?),قَدِد,v. 1,كان عظيمًا / أكبر / مميزًا / أول؛ كان غنيًا (؟),be great / older / distinguished / first; be rich,\r
235,qā́ded-nā,قَادِدْنَا,s.,عظمة؛ بِكورية,greatness; first birth,\r
235,qiddūńtī (?),قِدْدُوتِي,s.,عظمة؛ بِكورية (؟),greatness; first birth,\r
235,qadd-ā́uχ,قَدْدَاأُخ,relat.,أكبر؛ بِكر,older; firstborn,\r
235,qedd-ā́uχ,قِدْدَاأُخ,relat.,أكبر؛ بِكر,older; firstborn,\r
235,sā́nbar q.,سَانْبَر ق,s.,الأحد,Sunday,\r
235,qadā́,قَدَا,s.,كاهن,priest,\r
235,aqsā́tā sīm,أَقْسَاتَا سِيم,s.,كاهن أكبر,high priest,\r
235,qadd-is,قَدْدِس,v. III A 2,نصّبه في حقوق البِكر,install in firstborn rights,\r
235,qadd-it,قَدْدِت,v. IV A 2,دخل في حقوق البِكر,enter firstborn rights,\r
235,Qadaf (?),قَدَف,v. 1,جدّف (؟),row,قذف\r
235,mā́qdaf,مَاقْدَف,s.,مجداف,oar,\r
235,qadafā́ntā,قَدَفَانْتَا,s.,مجدّف,rower,\r
235,Qadaqū (?),قَدَقُو,v. 1,سحب / صبّ سائلًا (؟),draw / pour in liquid,قدح\r
235,qadaqū-s,قَدَقُوس,v. III A 1,جعله يُسحب / يُصبّ,have drawn / poured,\r
235,qadauq-s,قَدَأُقْس,v. V A 1,سُحب / صُبّ,be drawn / poured,\r
235,Qadā́nā,قَدَانَا,s.,حدّاد؛ عرّاف,smith; fortune-teller,قسم\r
235,Qaddas,قَدْدَس,v. 1,قدّس,sanctify,\r
235,qaddas-ā́uχ,قَدْدَسَاأُخ,relat.,مقدّس,holy,\r
235,qedā́s,قِدَاس,s.,مقدّس,holy,\r
235,qudā́s,قُدَاس,s.,مقدّس,holy,\r
235,mā́qdas,مَاقْدَس,s.,حرم؛ معبد,sanctuary; temple,\r
235,mā́qdas-uχ,مَاقْدَسُخ,adj.,منتمٍ إلى الحرم,belonging to sanctuary,\r
236,Qaf,قَف,s.,لحاء؛ لحاء شجر,bark; tree bark,\r
236,qaf-d,قَفْد,v. III A 3,قشر اللحاء,peel bark,\r
236,qaf-d-is,قَفْدِس,v. III B 3,جعله يُقشر لحاؤه,have bark peeled,\r
236,qaf-s,قَفْس,v. V A 1,قُشر,be peeled,\r
236,Qaffō,قَفْفُو,s.,وعاء كبير بيضوي من ليف النخل لحفظ الحبوب,large egg-shaped palm-bast vessel for storing grain,\r
236,Qafar,قَفَر,v. 1,حشا غليونًا بالتبغ,stuff a pipe with tobacco,\r
236,qafar-nā,قَفَرْنَا,s.,حشو الغليون,pipe-stuffing,\r
236,qafar-ā́ntā,قَفَرَانْتَا,s.,حاشي الغليون,pipe-stuffer,\r
236,qafar-is,قَفَرِس,v. III A 2,جعله يُحشى غليونه,have pipe stuffed,\r
236,qafar-s,قَفَرْس,v. V A 1,حُشي (الغليون),be stuffed (pipe),\r
236,Qaftan,قَفْتَن,v. 1,نظّف؛ جمّل,clean; make beautiful,\r
236,qaftā́n-nār,قَفْتَانْنَار,s. abstr.,جمال,beauty,\r
236,qaftā́n,قَفْتَان,adj.,جميل,beautiful,\r
236,qaftan-d,قَفْتَنْد,v. III A 3,جعله يُجمَّل,have made beautiful,\r
236,qaftan-s,قَفْتَنْس,v. V A 1,نُظّف / جُمّل,be cleaned / made beautiful,\r
236,Qūäugmēnā,قُوأَأُجْمِينَا,s.,خمسة أيام كبيسة في نهاية السنة,five epagomenal days at year's end,\r
236,Qaç,قَ,v. 1,تسلّل خلف (انظر qaçau),sneak after (see qaçau),\r
236,Qaç',قَء,v. 1,حدّد بدقة؛ حدّد السعر,delimit sharply; fix price,\r
236,qaç'-is,قَءِس,v. III A 2,جعله يُحدَّد سعره,have price set,\r
236,qaç'-ist,قَءِسْت,v. V A 2,حُدّد (السعر),be fixed (price),\r
236,Qūaçab,قُوأَأَب,v. 1,رمش؛ غمز,blink; wink,\r
236,Qaçaw,قَأَو,v. 1,تسلّل خلف؛ تسلّل كالقط,sneak after; steal up like a cat,\r
236,Qūāχ,قُوأَاخ,v. 1,انفتح؛ ظهر شقّ؛ فغر,open up; a crack appears; gape,\r
236,qūāχ-s,قُوأَاخْس,v. III A 1,فتح,open,\r
237,Qahūā́,قَهُوأَا,s.,قهوة مُعدّة,prepared coffee,قهوة\r
237,Qahab,قَهَب,v. 1,أحبّ جنسيًا؛ أقام علاقة حب,love sexually; have a love affair,\r
237,qahab-ā́rī,قَهَبَارِي,s. fem.,حبيبة؛ خليلة,beloved; concubine,قحبة\r
237,Qūä́hum,قُوأَهُم,s. coll.,فحم؛ فحم نباتي,coals; charcoal,فحم\r
237,qūähemā́,قُوأَهِمَا,s.,قطعة فحم,piece of charcoal,\r
237,Qāq y,قَاق ي,v. 1,قاق؛ نعق (الضفادع)؛ صاح / قاق (الدجاج),cackle; croak (frogs); cry / cackle (hens),نق\r
237,Qōq'ā,قُوقْءَا,s.,درّاج (انظر kōyā),francolin (see kōyā),\r
237,Qūäqal,قُوأَقَل,v. 1,تحرّك ذهابًا وإيابًا؛ ارتخى,move back and forth; loosen,\r
237,Qāl,قَال,s.,كلام؛ صوت؛ عهد؛ عقد؛ زواج,speech; voice; covenant; contract; marriage,قول\r
237,qāl-kīdā́n,قَالْكِيدَان,s.,عهد؛ عقد؛ زواج,covenant; contract; marriage,\r
237,Qil,قِل,v. 1,كان خفيفًا / ضعيفًا,be light / weak,\r
237,qil-nā,قِلْنَا,s.,خفّة؛ ضعف,lightness; weakness,\r
237,qil-ā,قِلَا,s. abstr.,خفّة؛ ضعف,lightness; weakness,\r
237,qil-s,قِلْس,v. V A 1,بدا خفيفًا؛ ضعف؛ تعب؛ عجز,appear light; become weak; tire; be unable,\r
237,qils-enā́,قِلْسِنَا,s.,إتعاب,tiring,\r
237,qilsā́,قِلْسَا,s.,مشقة؛ جهد,trouble; effort,\r
237,qil-s-ā́uχ,قِلْسَاأُخ,relat.,ضعيف,weak,\r
237,qil-s-is,قِلْسِس,v. V E,عذّب؛ ضايق,torment; harass,\r
237,Qūäl,قُوأَل,v. 1,رأى؛ نظر,see; look,\r
237,qūäl-nā,قُوأَلْنَا,s.,رؤية,seeing,\r
237,qūäl-ā,قُوأَلَا,s.,بصر؛ منظر,sight; view,\r
238,qūäl-ā́ntā,قُوأَلَانْتَا,s.,متفرّج,spectator,\r
238,qūäl-ā́uχ,قُوأَلَاأُخ,relat.,رائي,seeing,\r
238,qūäl-is,قُوأَلِس,v. III A 2,جعله يرى؛ أرى,let see; show,\r
238,qūäl-ist,قُوأَلِسْت,v. V A 2,رُئي؛ أظهر نفسه؛ ظهر,be seen; show oneself; appear,\r
238,qūäl-ist-īń,قُوأَلِسْتِي,v. VI A 2,نظر كلٌّ منهما إلى الآخر,look at each other,\r
238,Qūälā,قُوأَلَا,s.,وادٍ (انظر qalāqil),valley (see qalāqil),\r
238,Qūelā,قُوإِلَا,s.,خصيتان,testicles,\r
238,Qal',قَلْء,v. 1,كشف؛ أعلن,uncover; make public,\r
238,qal'-ist,قَلْءِسْت,v. V A 2,أصبح علنيًا؛ ظهر للنور,become public; come to light,\r
238,Qūäl'ā,قُوأَلْءَا,s.,طفل صغير,small child,\r
238,Qilī' y,قِلِيء ي,v. 1,نظر حوله؛ التفت,look around; turn,\r
238,Qalā́b,قَلَاب,s.,أنبوب ماء؛ نرجيلة,water pipe; narghile,\r
238,Qā́lbe,قَالْبِ,s.,إرادة؛ رغبة,will; desire,\r
238,qā́leb-uχ,قَالِبُخ,adj.,راغب؛ مشتهٍ,willing; desiring,\r
238,Qilīç y,قِلِي ي,v. 1,نظر حوله (انظر qilī'),look around (see qilī'),\r
238,Qalkīdā́n,قَلْكِيدَان,s.,عهد؛ زواج (انظر qāl),covenant; marriage (see qāl),\r
238,Qalqal,قَلْقَل,rad. inus.,تحرّك (جذر؛ انظر qūäqal),move (root; see qūäqal),\r
238,an-qalqal,أَنْقَلْقَل,v. 1,ارتجف؛ اهتزّ؛ خضع؛ أطاع,tremble; quake; submit; obey,\r
238,anqalā́,أَنْقَلَا,s.,نبات متسلّق؛ لبلاب,climbing plant; bindweed,\r
238,anqalqal-d,أَنْقَلْقَلْد,v. III A 3,جعله يرتجف؛ حكم؛ ضبط,make tremble; rule; keep in check,\r
239,Qalā́qil (?),قَلَاقِل,s. plur.,سهل سمهار (؟),Samhar lowland,\r
239,Qalal (?),قَلَل,v. 1,كان خفيفًا / تافهًا / عديم الأهمية (؟),be light / trifling / insignificant,قل\r
239,qalalā́uχ,قَلَلَاأُخ,relat.,تافه؛ عديم الأهمية,trifling; insignificant,\r
239,Qūälalahā́ (?),قُوأَلَلَهَا,s.,نوع نباتي (arnebia) (؟),a plant species (arnebia),\r
239,Qālam (?),قَالَم,s.,لون؛ حبر (؟),colour; ink,\r
239,Qalanqalāy (?),قَلَنْقَلَاي,nom. prop. loci,مكان في أدّامات (؟),place in Ad-damat,\r
239,Qūelāńqūälā (?),قُوإِلَاقُوأَلَا,s.,شجرة الشمعدان؛ فربيون (؟),candelabra tree; euphorbia,\r
239,Qaltan (?),قَلْتَن,v. 1,فعل شيئًا خاطئًا (؟),do something wrong,\r
239,qaltan-s,قَلْتَنْس,v. V A 1,كان خاطئًا / منحرفًا,be wrong / perverse,\r
239,Qūeltī (?),قُوإِلْتِي,s. fem.,دم مع البراز؛ بواسير (؟),blood passed with stool; haemorrhoids,\r
239,Qūeloṭadarā (?),قُوإِلُطَدَرَا,s.,نوع من الشجيرات (؟),a shrub species,\r
239,Qā́lwāt (?),قَالْوَات,s.,حصيرة؛ حصيرة قش للفّ الأمتعة في السفر (؟),mat; straw mat for wrapping belongings on journeys,جلب\r
239,Qām (?),قَام,s.,سلسلة جبلية؛ سرج؛ قمة؛ تلّ منعزل (؟),mountain ridge; saddle; peak; isolated hill,\r
239,Qūmbā (?),قُومْبَا,s.,أنف (انظر qūnbā) (؟),nose (see qūnbā),\r
239,Qā́mbar (?),قَامْبَر,s.,وعاء منسوج (انظر qanbar) (؟),woven vessel (see qanbar),\r
239,Qamad,قَمَد,v. 1,وضع في النار؛ حمّص؛ قلى,put in fire; roast; fry,قبس\r
239,qamad-nā́,قَمَدْنَا,s.,تحميص,roasting,\r
239,qamdū́,قَمْدُو,s.,شيء محمّص / محروق,singed / burnt object,\r
239,qamdā́,قَمْدَا,s.,حرق,burning,\r
239,qamad-is,قَمَدِس,v. III A 2,جعله يُحمّص,have roasted,\r
240,qamas-s,قَمَسْس,v. VA 1,حُمّص، حُرق,"be roasted, burnt",\r
240,qamamas-s,قَمَمَسْس,v.,احترق تمامًا,be burnt up entirely,\r
240,Qamárā,قَمَرَا,s. (pl. qámar),طائر الحبّاك، Ploceus curvatus,"weaver-bird, Ploceus curvatus",\r
240,Qamis,قَمِس,s. (pl. aqmāys),قميص,shirt,قميص\r
240,qamiš,قَمِش,s. (rare variant),قميص,shirt,قميص\r
240,Qimiš y,قِمِش ي,v. 1,همس، تكلّم بهدوء، سرًا,"whisper, speak softly, secretly",\r
240,Qümiš,قْمِش,s. (pl. qümšis),خدّ,cheek,\r
240,at-qüämaṭ,أَتْقْأَمَط,v. 1,راقب بحدة، شاهد بعناية، بقلق أو بارتياب,"observe sharply, watch carefully, anxiously or mistrustfully",\r
240,Qienní / qienné,قِإِنْنِ / قِإِنْنِ,nom. propr. loci,مكان في أدّامات,place in Ad-damat,\r
240,Qan' / gan',قَنْء / جَنْء,v. 1,حسد، حسد؛ غار، حرس بعناية,"be envious, envy; be jealous, guard carefully",\r
240,qan'-ená,قَنْءِنَ,nom. act.,حسد، حراسة بغيرة,"envying, guarding jealously",\r
240,qan'à,قَنْءَ,nom. abstr.,حسد، بغضاء,"envy, ill-will",\r
240,qan'ántā,قَنْءَنْتَا,nom. ag.,حاسد,envious person,\r
240,qan'-áux (?),قَنْءَأُخ,relat.,حاسد (؟),envious,\r
240,qan'-ed,قَنْءِد,v. III A 3,جعله يحسد، أثار الحسد,"make envious, arouse envy",\r
240,qan'-ist,قَنْءِسْت,v. VA 2,حُسد,be envied,\r
240,Qünbá / qümbá,قْنْبَ / قْمْبَ,s. (pl. qünfef),أنف، خرطوم,"nose, trunk",أنف\r
240,qünbì naś,قْنْبِ نَ,s.,عظم الأنف,nasal bone,\r
240,qünbì qabalál,قْنْبِ قَبَلَل,s.,حلقة أنف,nose-ring,\r
240,qünbiux,قْنْبِأُخ,adj.,منتمٍ إلى الأنف,belonging to the nose,\r
240,qabalál qünbiux,قَبَلَل قْنْبِأُخ,s.,حلقة أنف,nose-ring,\r
240,Qánbar / qámbar / qánbir,قَنْبَر / قَمْبَر / قَنْبِر,"s. (pl. qánfef, qanífit)",وعاء حليب منسوج مانع للماء,watertight woven milk vessel,\r
240,qámbar-ux,قَمْبَرُخ,adj.,متعلق بوعاء الحليب,relating to the milk vessel,\r
240,Qandíl,قَنْدِل,s. (pl. qanádil),مصباح، شمعدان,"lamp, candlestick",قنديل\r
241,Qünqüná,قْنْقْنَ,s. (pl. qúnqün),عثّة,moth,\r
241,Qánsā / qánšā,قَنْسَا / قَنْشَا,s. (pl. qánšiš),قش، سيقان الذرة الرفيعة,"straw, durra stalks",قش\r
241,Qüanšálā,قْأَنْشَلَا,s. m. f. (pl. qüanšal),ثعلب، ابن آوى,"fox, jackal",\r
241,qüanšál-d-ux,قْأَنْشَلْدُخ,adj.,شبيه بالثعلب، شبيه بابن آوى,"fox-like, jackal-like",\r
241,qüanšálā 'Amérdux,قْأَنْشَلَا ءَمِرْدُخ,phrase,ثعلب أمير (؟),fox of Amer (?),\r
241,qüanšú,قْأَنْشُ,s.,ثعلب، ابن آوى,"fox, jackal",\r
241,qüanšú-r-ux,قْأَنْشُرُخ,adj.,شبيه بالثعلب، شبيه بابن آوى,"fox-like, jackal-like",\r
241,Qüánṭā,قْأَنْطَا,s. (pl. qüánṭiṭ),لحم مقطّع شرائح للتجفيف والحفظ,meat cut in strips to dry and store,\r
241,Qinte'ó-rā / qante'ó-rā,قِنْتِءُرَا / قَنْتِءُرَا,s. (pl. -t),قدر، قدر طبخ,"pot, cooking-pot",\r
241,Qantab,قَنْتَب,v. 1,قطف، نزع، التقط,"pluck off, tear off, pick",\r
241,qantab-is,قَنْتَبِس,v. III A 2,جعله يُقطف,have plucked off,\r
241,qantab-s,قَنْتَبْس,v.,قُطف,be plucked off,\r
241,Qantal,قَنْتَل,v. 1,مزّق إلى قطع صغيرة، فتّت,"tear into small pieces, shred",\r
241,qintiṭil y,قِنْتِطِل ي,denom. v. 1,تمزّق إلى قطع صغيرة، كان في فتات,"be torn into small pieces, lie in shreds",\r
241,qintiṭil-s,قِنْتِطِلْس,v. 2,مزّق صغيرًا,tear up small,\r
241,Qantaṭ,قَنْتَط,v. 1,عرّى شخصًا، نزع ملابس شخص,"undress someone, take off someone's clothes",\r
241,qantaṭá,قَنْتَطَ,nom. abstr.,تعرية، نزع الملابس,"undressing, removal of clothes",\r
241,qantaṭ-is,قَنْتَطِس,v. III A 2,جعله يُعرّى,have undressed,\r
241,qantaṭ-s,قَنْتَطْس,v. VA 1,نُزعت ملابسه,have one's clothes taken off,\r
241,Qantaṭafé / qataṭafé,قَنْتَطَفِ / قَتَطَفِ,s. (pl. -tāt),شجرة/شجيرة شوكية، Pterolobium abyssinicum,"thorny tree/shrub, Pterolobium abyssinicum",\r
242,Qüárā,قْأَرَا,s. (pl. qüär),شجرة، Erythrina tomentosa، ذات ثمار حمراء صغيرة غير صالحة للأكل تستخدم الفتيات بذورها الشبيهة بالفاصوليا خرزًا,"tree, Erythrina tomentosa, with small red inedible fruits whose bean-like seeds girls use as beads",\r
242,qüárā,قْأَرَا,s.,مرهم (انظر qüá-rā),ointment (see qüá-rā),\r
242,Qir,قِر,s. (pl. -tāt),ليل,night,\r
242,qirā bálün,قِرَا بَلْن,s.,منتصف الليل,midnight,\r
242,qiršux (?),قِرْشُخ,adj.,ليلي (؟),nocturnal,\r
242,Qirā,قِرَا,s.,رائحة، عبير؛ عطر، توابل، زيت عطري معطّر,"smell, scent; fragrance, spice, fragrant salve-oil",\r
242,eqār,إِقَار,denom. v. 2,1) شمّ شيئًا 2) شمّ (لازم),1) smell something 2) smell (intransitive),\r
242,eqārāux,إِقَارَاأُخ,relat. II,ما يُشمّ، عطر,"what one smells, fragrance",\r
242,eqār-is,إِقَارِس,"v. 2, III A 2",أعطى ليشمّ، جعله يشمّ,"give to smell, let smell",\r
242,eqār-ist,إِقَارِسْت,v. VA 2,بُخّر / عُطّر,be fumigated / scented,\r
242,Qiwà,قِوَ,s. (pl. qìr),طفل (انظر oqār),child (see oqār),\r
242,Qar',قَرْء,v. 1,قرأ، تعلّم,"read, learn",قرأ\r
242,qer'ánā,قِرْءَنَا,nom. (pl. qer'án),قطعة قراءة، درس,"reading piece, lesson",\r
242,qer'à,قِرْءَ,s.,علم، تعلّم,"science, learning",\r
242,qar'áux,قَرْءَأُخ,relat.,تلميذ، طالب,"pupil, student",\r
242,qar'-id,قَرْءِد,v. III A 4,علّم، درّس,"teach, instruct",\r
242,qar'idáux,قَرْءِدَأُخ,relat.,معلّم,teacher,\r
242,qar'idántā,قَرْءِدَنْتَا,nom. ag.,معلّم,teacher,\r
242,qar'-id-is,قَرْءِدِس,v. III B 3,جعله يُعلَّم,have taught,\r
242,Qür'adá,قْرْءَدَ,"s. (pl. qür'ád; indiv. qür'adá-rā, pl. -tāt)",قراد (حشرة),tick (insect),قراض\r
243,Qará' y,قَرَء ي,denom. v. 1,قطع، قطع,"cut, cut off",\r
243,Qüdre',قْدْرِء,"s. collect. (indiv. qüdre'-rā, pl. -tāt)",ضفدع؛ علجوم,frog; toad,\r
243,Qüdrab,قْدْرَب,v. 1,تناول القربان المقدس، تناول,"take Holy Communion, communicate",\r
243,qürbán,قْرْبَن,nom.,قربان؛ ذبيحة، قربان,"communion; sacrifice, offering",\r
243,qüdrab-ántā,قْدْرَبَنْتَا,nom. ag.,من يتناول القربان بانتظام,one who regularly goes to communion,\r
243,qüdrab-is,قْدْرَبِس,v. III A 2,ناول القربان (الكاهن),administer communion (priest),\r
243,Qürd,قْرْد,v. 1,كان صوابًا، لائقًا؛ كان على حق,"be right, proper; stand in the right",\r
243,qürd-is,قْرْدِس,v. III A 2,جعله صوابًا، حسنًا؛ جعله يزدهر بحق,"make right, good; let prosper rightly",\r
243,Qaraf / qarif / qaref,قَرَف / قَرِف / قَرِف,v. 1,جمع لحاءً ثمينًا، قرفة للبيع؛ جمع ثمار الشجر,"collect precious barks, cinnamon to sell; collect tree fruits",\r
243,qarfá,قَرْفَ,nom. (pl. qárif),لحاء، قرفة؛ جذر شجرة (يجمعه الرهبان ويأكلونه)؛ ثمار، ثمرة شجرة,"bark, cinnamon; tree root (collected and eaten by monks); fruits, tree fruit",\r
243,Qaraç,قَرَ,v. 1,قطع، قطع، نحت,"cut, cut off, hew",\r
243,qaraç-nā,قَرَنَا,nom. act.,قطع,cutting,\r
243,qarçá,قَرْأَ,subst.,قطعة مقطوعة (؟),cut piece (?),\r
243,qaráçit,قَرَإِت,s.,قطعة,piece,\r
243,qaraç-áux,قَرَأَأُخ,relat.,قاطع (؟),cutter (?),\r
243,qararaç,قَرَرَ,v. II 4,قطع تباعًا,cut off in succession,\r
243,qaraç-is,قَرَإِس,v. III A 2,جعله يُقطع,have cut off,\r
243,qaraç-š,قَرَش,v. VA 1,قُطع,be cut off,\r
243,Qüd rqù' (?),قْد رْقُء,v. 1,تجعّد (الجلد)، ظهرت فيه طيّات (؟),"become wrinkled (skin), get folds",\r
243,Qarim,قَرِم,s. (pl. qardayim),ملكية أرض موروثة,hereditary landed property,\r
243,Qaran,قَرَن,v. 1,قرن الثيران بالنير، ربط معًا,"yoke oxen, tie together",\r
243,qaran-d,قَرَنْد,v. III A 3,جعله يُقرن بالنير,have yoked,\r
243,qaran-s,قَرَنْس,v. VA 1,قُرن بالنير,be yoked,\r
244,Qerár,قِرَر,s.,هاوية، شقّ عميق,"abyss, deep cleft",\r
244,Qrôrat (?),قْرُورَت,s.,زجاجة، قارورة (؟),"bottle, flask",قارورة\r
244,Qarsaqi / arsaqi,قَرْسَقِ / أَرْسَقِ,s. (indiv. -rā),نوع من النمل الأسود الصغير,kind of small black ants,\r
244,Qarašā,قَرَشَا,s. (pl. qáraš),نوع معين من الشجر,a certain tree species,\r
244,Qerši,قِرْشِ,"s. collect. (qirš, pl. aqrúš)",ريال ماريا تيريزا؛ مال جماعيًا؛ فضة,Maria Theresa thaler; money collectively; silver,قرش\r
244,qirš-ux,قِرْشُخ,adj.,فضة، من الفضة,"silver, of silver",\r
244,Qüdraṭam,قْدْرَطَم,v. 1,يعاني من النقرس، الروماتيزم,"suffer from gout, rheumatism",\r
244,qürṭemāt / maqüdraṭam,قْرْطِمَات / مَقْدْرَطَم,nom.,النقرس، الروماتيزم,"gout, rheumatism",\r
244,Qüdṛtam,قْدْتَم,v. 1,يمضغ، يعضّ شيئًا صلبًا، يقضم بأسنانه,"chew, bite a hard object, crunch with teeth",\r
244,qürtúm is,قْرْتُم إِس,denom. v. 2,يمضغ شيئًا صلبًا,chew a hard object,\r
244,inqáqā qürtumā,إِنْقَقَا قْرْتُمَا,s. (pl. -qürtám),فيرنونيا حبشية (Vernonia abyssinica),Vernonia abyssinica,\r
244,farzā qürtumā,فَرْزَا قْرْتُمَا,s.,نوع معين من الشجيرات,a certain shrub species,\r
244,Qartaṭ,قَرْتَط,rad. inus.,يمضغ شيئًا صلبًا,chew a hard object,\r
244,qurtúṭā,قُرْتُطَا,s. (pl. qurfúṭ),حبوب محمّصة، أقدم طعام وطني عند البوغوس,"roasted grain, oldest national food of the Bogos",\r
244,Qüdṛtaṭamá,قْدْتَطَمَ,"s. (pl. qüdṛtaṭám; indiv. qüdṛtaṭamá-rā, pl. -tāt)",عثّة,moth,\r
244,Qas,قَس,v. 1,يعمل في الصباح الباكر، يقضي الصباح الباكر في العمل,"do in early morning, spend early morning on work",\r
244,Qasbá,قَسْبَ,s.,عمل عنف، إكراه,"act of violence, compulsion",\r
244,Qüsqüs,قْسْقْس,s. (pl. qüsáqüs),١) عظم الأنف ٢) وعاء,1) nasal bone 2) vessel,\r
245,Qasan I,قَسَن إِ,v. 1,١) يُقتل في ثأر دموي ٢) يكون تحت وزر الدم، يعيش في خوف دائم,"1) be killed in blood revenge 2) be under blood-guilt, live in constant fear",\r
245,qasan-d,قَسَنْد,v. III A 3,يأخذ بالثأر لقريب قُتل، ينتقم,"take blood revenge for a killed relative, avenge",\r
245,Qasan II,قَسَن إِإِ,v. 1,ينام، يكون بلا همّ، يشعر بالارتياح,"sleep, be carefree, feel well",\r
245,qasaná,قَسَنَ,nom.,العافية، الرفاه,well-being,\r
245,qasan-áux,قَسَنَأُخ,relat.,بخير، راضٍ (؟),"well, content (?)",\r
245,qesín / qesín / qisín,قِسِن / قِسِن / قِسِن,adj.,صحيح، راضٍ، مرتاح,"healthy, content, comfortable",\r
245,Qist,قِسْت,s.,قوس، قوس منحنٍ,"bow, arc",قوس\r
245,Qaš / qāš,قَش / قَاش,s. (pl. qāšis),خدّ، ملامح جانبية، جانب الوجه كله,"cheek, profile, whole side of face",\r
245,Qaši,قَشِ,s.,كاهن (انظر qaded),priest (see qaded),\r
245,Qešá,قِشَ,s. (pl. qiš),دودة,worm,عث\r
245,Qüš,قْش,v. 1,يحفر، يثقب، يصنع ثقبًا؛ يفتضّ البكارة,"dig up, pierce, make a hole; deflower",\r
245,qüšná,قْشْنَ,nom. act.,ثقب، حفر,"piercing, digging",\r
245,qüštín,قْشْتِن,nom. conc.,ثقب، فتحة,"hole, opening",\r
245,qüš-is,قْشِس,v. III A 2,جعله يُثقب,have pierced,\r
245,qüš-t,قْشْت,v. IV A 1,يُثقب,be pierced,\r
245,Qüšà,قْشَ,s. (pl. qüš),رمل,sand,حصب، حصى\r
245,Qažqaž,قَقَ,v. 1,يُبرَّد، يصبح باردًا، يكون باردًا,"be cooled, become cold, be cold",خشاش\r
245,qažqážná,قَقَنَ,nom. act.,تبريد,cooling,\r
245,qažqažá,قَقَأَ,nom. abstr.,بارد، برودة,cold,\r
245,qažqaž-d,قَقَد,v. III A 3,يبرّد، يدع يصبح باردًا,"cool, let become cold",\r
246,qažqaž-d-is,قَقَدِس,v. III B 3,يأمر بالتبريد، يجعل الطعام يبرد,"order to cool, have food let grow cold",\r
246,Qašqaš,قَشْقَش,s.,نوع من القصب,kind of reed,\r
246,Qášem,قَشِم,s. (sing. qašmá),حطب؛ قطعة خشب,firewood; a piece of wood,حطب، خشب\r
246,Qüdšar,قْدْشَر,v. 1,١) يعقد، يربط، يربط المال ونحوه في طرف الثوب ٢) يحدّد موعدًا، يعيّن، يتفق,"1) knot, bind, tie money etc. in corner of garment 2) fix a deadline, appoint, agree",\r
246,qüdšár-nā,قْدْشَرْنَا,nom. act.,ربط، تحديد,"binding, fixing",\r
246,qüdšrá,قْدْشْرَ,subst.,رابطة، موعد (؟),"bond, appointment (?)",\r
246,qüdšar-is,قْدْشَرِس,v. III A 2,جعله مربوطًا، محدّدًا,"have bound, fixed",\r
246,qüdšar-d,قْدْشَرْد,v. III A 3,يربط، يحدّد؛ يعطي مهرًا,"bind, fix; give a dowry",\r
246,qüdšar-s,قْدْشَرْس,v. VA 1,يُربط، يُوعَد,"be bound, promised",\r
246,qüdšar-t,قْدْشَرْت,v. IV A 1,يحلّ محلّ أبٍ لشخص، يتحمّل الالتزامات لرفاه شخص,"take a father's place for someone, assume obligations for someone's welfare",\r
246,Qišót,قِشُت,s. (pl. qašáwi),مزرعة صغيرة، نجع، قرية صغيرة,"small farmstead, hamlet, small village",\r
246,qašú y,قَشُ ي,denom. v. 1,يعيش منفردًا عن الآخرين في نجع، يسكن مزرعة معزولة,"live apart from others in a hamlet, inhabit an isolated farmstead",\r
246,Qat y,قَت ي,v. 1,يشرب بشراهة (انظر qat y),drink greedily (see qat y),\r
246,Qatláy,قَتْلَي,s.,قاتل,murderer,\r
246,Qatar,قَتَر,v. 1,يحصر، يحبس,"enclose, lock in",\r
246,qatará / qatrá,قَتَرَ / قَتْرَ,nom.,حصر، احتجاز,"enclosure, custody",\r
246,qatar-is / qatar-d,قَتَرِس / قَتَرْد,v. III A 2 / III A 3,جعله محصورًا,have enclosed,\r
246,qatar-s,قَتَرْس,v. VA 1,يُحصر,be enclosed,\r
246,Qatat,قَتَت,v. 1,يجعل أمرًا صحيحًا رسميًا وقانونيًا أمام شهود بطقوس عرفية، يعقد اتفاقًا,"make a matter formally and legally valid before witnesses with customary rites, make an agreement",\r
246,Qat y / qat y,قَت ي / قَت ي,v. 1,يشرب حتى الشبع، يشرب كثيرًا جدًا,"drink oneself full, drink very much",\r
247,Qit / giṭ,قِت / جِط,s.,١) شرج ٢) فرج (في الكلام المهذّب) ٣) الجزء السفلي من شيء,1) anus 2) vulva (decent speech) 3) lower part of an object,\r
247,qit inqásántā,قِت إِنْقَسَنْتَا,s.,مسلم (لفظ مهين، «من يغسل شرجه»),"Mohammedan (abusive term, 'one who washes his anus')",\r
247,qitrì,قِتْرِ,adj.,امرأة ذات فرج كبير,woman with large vulva,\r
247,Qiet / qüt,قِإِت / قْت,v. 1,١) يكون رطبًا، مبلّلًا ٢) يكون أخضر، غضًّا (العشب) ٣) يكون طازجًا، غير مطبوخ، نيئًا (اللحم)؛ مجازًا آثم,"1) be damp, wet 2) be green, juicy (grass) 3) be fresh, uncooked, raw (meat); fig. sinful",\r
247,qütánnār,قْتَنْنَار,nom.,فعل طازج؛ بمعنى سيئ غير مطبوخ، نيئ أي آثم,"fresh deed; in bad sense uncooked, raw i.e. sinful",\r
247,qütán,قْتَن,adj.,مبلّل، أخضر، طازج، نيئ,"wet, green, fresh, raw",\r
247,qütán-d,قْتَنْد,"denom. v. 1, III A 3",يقول، يرتكب شيئًا آثمًا,"say, commit something sinful",\r
247,qüt-id,قْتِد,v. III A 4,يبلّل,make wet,\r
247,qüt-id-is,قْتِدِس,v. III B 4,جعله يبلّل,have made wet,\r
247,qüt-s,قْتْس,v. VA 1,يُبلَّل، يصبح مبلّلًا,"be wetted, become wet",\r
247,Qate',قَتِء,v. 1,يؤدّب، يعاقب,"chastise, punish",\r
247,qat'á,قَتْءَ,nom. (pl. qáte),عقاب,punishment,\r
247,qat'-is,قَتْءِس,v. III A 2,جعله يؤدّب,have chastised,\r
247,qat'-ist,قَتْءِسْت,v. VA 2,يُؤدَّب,be chastised,\r
247,Qatab,قَتَب,v. 1,يجمع، يضمّ؛ يدعو معًا، يحشد,"collect, bring together; call together, assemble",\r
248,qatab-is,قَتَبِس,v. III A 2,جعله يجمع,have collected,\r
248,qatab-s,قَتَبْس,v. VA 1,يُجمع، يُحشد,"be collected, assembled",\r
248,Qatqat / katkat,قَتْقَت / كَتْكَت,v. 1,يمزّق، يفرك، يضرب، يدقّ ناعمًا (الفلفل، القهوة إلخ)؛ يسيء المعاملة، يدوس، يضرب باليدين,"tear, rub, beat, pound fine (pepper, coffee etc.); mistreat, trample, strike with hands",قطقط\r
248,qatqat-is,قَتْقَتِس,v. III A 2,جعله يدقّ,have pounded,\r
248,qatqat-š,قَتْقَتْش,v. VA 1,يُدقّ,be pounded,\r
248,an-qatqat,أَنْقَتْقَت,caus.,يدقّ، يسيء المعاملة,"pound, mistreat",\r
248,Qüatqüat / küatküat,قْأَتْقْأَت / كْأَتْكْأَت,v. 1,ينقر، يضرب (الطائر بمنقاره)، يهزّ,"peck, strike (bird with beak), shake",\r
248,an-qüatqüat,أَنْقْأَتْقْأَت,v.,يرتجف، يهتزّ (الأرض),"tremble, quake (earth)",\r
248,Qatatò,قَتَتُ,"s. (indiv. -rā, pl. -tāt)",أرقطيون، لاصق (نبات),"burdock, cleavers",\r
248,Qataṭafé,قَتَطَفِ,s.,نوع من الأشجار (انظر qantaṭafé),tree species (see qantaṭafé),\r
248,Qataṭamá,قَتَطَمَ,"s. (pl. qataṭám; indiv. qataṭamá-rā, pl. -tāt)",نوع معين من الأشجار,a certain tree species,\r
248,Qay / qāy,قَي / قَاي,v. 1,١) يصطاد، يخرج للصيد ٢) يطارد، يلاحق شخصًا,"1) hunt, go hunting 2) pursue, chase after someone",\r
248,qay-ná,قَيْنَ,nom. act.,صيد، مطاردة,"hunting, pursuing",\r
248,qay-à,قَيَ,subst. (pl. qay),صيد,hunt,\r
248,qay-ántā,قَيَنْتَا,nom. ag.,صيّاد,hunter,\r
248,Qayas,قَيَس,v. 1,يقيس، يقدّر، يقيس,"measure out, estimate, measure",\r
248,qayas-is,قَيَسِس,v. III A 2,جعله يقيس,have measured,\r
248,qayas-t,قَيَسْت,v. IV A 1,يُقاس,be measured,\r
248,-l,ل,postpos.,نحو، إلى؛ عند، في (اتجاه أو بقاء عند مكان/شيء),"towards, to; at, in (direction or remaining at a place/object)",ل\r
249,Lā,لَا,s.,وحدة، جماعة؛ معًا، بالاشتراك,"unity, community; together, jointly",\r
249,lā girgá,لَا جِرْجَ,s.,يوم واحد (يوم الوحدة),one day (unity-day),\r
249,la-ux (fem. -rì),لَأُخ,adj. num.,واحد,one,\r
250,-lā / -lì,لَا / لِ,negat. partik.,لا، لم (أداة نفي تلحق الفعل في الحاضر والتام),not (negative particle on verb in present and perfect),\r
250,Le'é / lì'é,لِءِ / لِءِ,nom. pr. fem.,اسم علم شائع للأبقار فاتحة اللون، «أبيض»,"common proper name for light-coloured cows, 'white'",لعلع\r
250,La'af,لَءَف,v. 1,يكون متعبًا جدًا، منهكًا من العمل إلخ,"be very tired, exhausted from work etc.",رخف\r
250,la'af-s,لَءَفْس,v. VA 1,يبذل جهدًا كبيرًا، يُتعب نفسه,"exert oneself greatly, tire oneself",\r
250,Lab I,لَب إِ,rad. inus.,يصل، يربط معًا,"join, connect together",لف\r
250,lab-ánā,لَبَنَا,nom. (pl. lafán),وصلة؛ دعامات جانبية للعنقريب تمسك الإطار معًا,connection; side braces of angareb holding frame together,\r
250,Lab II,لَب إِإِ,v. 1,١) يغوص، يسقط، يهوي ٢) يغرب، يأفل (الشمس) ٣) ينقضّ على شخص بعداوة ٤) يصيب شخصًا (مصيبة),"1) sink, fall, plunge 2) sink, set (sun) 3) fall upon someone hostilely 4) befall someone (misfortune)",\r
250,lab-ná,لَبْنَ,nom. act.,سقوط، غوص,"falling, sinking",\r
250,lab-á,لَبَ,subst. (pl. lab),سقوط,fall,\r
250,lab-d,لَبْد,v. III A 3,يُسقط، يطرح أرضًا، يقطع شجرة,"bring to fall, throw down, fell a tree",\r
250,lab-d-is,لَبْدِس,v. III B 3,جعله يطرح أرضًا، يقطع,"have thrown down, felled",\r
250,lablab y,لَبْلَب ي,denom. v. 1,يتمايل، يتذبذب,"sway, wobble",\r
250,Libbá,لِبْبَ,s.,حذر، احتياط، تروٍّ,"caution, prudence, circumspection",\r
250,libbi-sì,لِبْبِسِ,adv.,بحذر، بعناية، بتروٍّ، ببطء,"with caution, carefully, prudently, slowly",\r
251,Libíd (?),لِبِد,s. (pl. lebáyid),درع، سلاح (؟),"cuirass, armour",\r
251,Labaká / labbaká (?),لَبَكَ / لَبْبَكَ,s. (pl. láffak),١) قلب ٢) فهم، بصيرة، ذكاء (؟),"1) heart 2) understanding, insight, cleverness",\r
251,"labbaki-ux (fem. -rì, pl. -ù)",لَبْبَكِأُخ,adj.,ذكي، بصير,"clever, insightful",\r
251,labbak-nār,لَبْبَكْنَار,subst.,فهم، احتياط,"understanding, prudence",\r
251,labbak-it,لَبْبَكِت,"denom. v. 1, IV A 2",يصبح عاقلًا؛ يكون بصيرًا، محترسًا,"become sensible; be insightful, prudent",\r
251,labbakitáux,لَبْبَكِتَأُخ,relat.,صار بصيرًا، جُعل حكيمًا,"having become insightful, made wise",\r
251,Lid (?),لِد,postpos.,من، من داخل؛ إضافة/تبعيض؛ مقارنة؛ ثمن يُقتنى به شيء (؟),"from, out of; genitive/partitive; comparative; price for which something acquired",\r
251,lid-il-ák,لِدِلَك,adv.,من أيّ مكان,from wherever,\r
251,Ledát (?),لِدَت,s.,ميلاد المسيح، عيد الميلاد (انظر walad) (؟),"birth of Christ, Christmas feast (see walad)",\r
251,Laflaf (?),لَفْلَف,v. 1,ثرثرة، هذر، لغو (؟),"chatter, babble, prattle",\r
251,halafláf y,هَلَفْلَف ي,denom. v. 1,يتحدثون معًا باضطراب، يثرثرون هراء,"talk confusedly together, chatter nonsense",\r
251,Laǧ I,لَج إِ,rad. inus.,يجرح (جذر),wound (root),نكى\r
251,laǧ-án,لَجَن,s. (pl. lak-án),جرح,wound,\r
251,laǧan-d,لَجَنْد,"denom. v. 1, III A 3",يجرح,wound,\r
251,laǧan-t,لَجَنْت,v. IV A 1,يجرح نفسه,wound oneself,\r
251,laǧan-s,لَجَنْس,v. VA 1,يُجرح,be wounded,\r
252,Laǧ II,لَج إِإِ,v. 1,يعادي، يتّهم، يوبّخ,"be hostile to, accuse, scold",لحج\r
252,láǧ-nā,لَجْنَا,nom. act.,اتّهام، توبيخ,"accusing, scolding",\r
252,laǧ-á,لَجَ,subst. (pl. lak),اتّهام، إهانة، سبّ,"accusation, insult, abuse",\r
252,laǧ-ántā,لَجَنْتَا,nom. ag.,مشاجر، عربيد,"quarreller, brawler",\r
252,laǧ-is,لَجِس,v. III A 2,جعله يتّهم,have accused,\r
252,laǧ-ist,لَجِسْت,v. VA 2,يُوبَّخ، يُتّهم,"be scolded, accused",\r
252,Láǧā,لَجَا,s. (pl. lāk),نار,fire,\r
252,Legáb,لِجَب,s.,نوع معين من النبات,a certain plant species,\r
252,Lagad,لَجَد,v. 1,يكبر، يبلغ الرجولة، يصبح عظيمًا، قادرًا على حمل السلاح، محترمًا,"grow up, reach manhood, become great, capable of bearing arms, respected",\r
252,lagadáux,لَجَدَأُخ,relat.,شاب، فتى,"youth, young man",\r
252,Lugüám,لُجْأَم,s. (pl. -āt),لجام، عنان,"bridle, rein",\r
252,lugám,لُجَم,adj.,أبكم، أخرس,"mute, dumb",\r
252,lāgüām-s,لَاجْأَامْس,v. VA 1,يصبح أبكم,become mute,\r
252,Laǧán,لَجَن,s.,جرح (انظر laǧ I),wound (see laǧ I),\r
252,Laçe',لَإِء,v. 1,يكون نقيًا (انظر laçeh),be pure (see laçeh),\r
252,Laçaç,لَأَ,v. 1,يتردّد، يتمايل، يتردد، يحرج,"waver, sway, hesitate, be embarrassed",\r
252,laçaç-is,لَأَإِس,v. III A 2,يحرج، يضغط (الدائن على المدين إلخ),"embarrass, oppress (creditor debtor etc.)",\r
253,laçaç-s,لَأَس,v. VA 1,١) يقع في ضيق، يُغلب، يفزع ٢) يتزاحم، يندفع,"1) get into distress, be overpowered, dismayed 2) crowd, press forward",\r
253,Laçeh / laçe',لَإِه / لَإِء,v. 1,يكون نقيًا,be pure,نصح\r
253,laçeh-nār,لَإِهْنَار,nom. abstr.,نقاء، براءة,"purity, innocence",\r
253,"laçíh (fem. laçehì, pl. laçehán)",لَإِه,adj.,نقي,pure,\r
253,laçeh-d,لَإِهْد,v. III A 3,ينقّي، ينظّف,"purify, cleanse",\r
253,Láh y,لَه ي,v. 1,يكون ليّنًا، طريًا,"be soft, tender",لح\r
253,lāh-s,لَاهْس,"v. 2, III A 1",يجعل طريًا، ليّنًا (اللحم بالطهي إلخ),"make tender, soft (meat by cooking etc.)",\r
253,Lahú / lauh / laux,لَهُ / لَأُه / لَأُخ,imperative (pl. láuh-ā),تعال! تعالوا!,come! come (plural)!,\r
253,Līχ,لِيخ,num.,مائة,hundred,\r
253,Leheçá,لِهِأَ,s. (pl. lìhéç; indiv. leheçá-rā),لحاء؛ ليف؛ قطعة واحدة من اللحاء/الليف,bark; bast; a single piece of bark/bast,\r
253,Lahaq / laheq,لَهَق / لَهِق,v. 1,يطارد، يصل، يلحق، يمسك,"pursue, reach, catch up, catch",لحق\r
253,làheqná,لَهِقْنَ,nom. act.,مطاردة، وصول,"pursuing, reaching",\r
253,laheq-is,لَهِقِس,v. III A 2,جعله يلحق، دعاه يأتي,"have caught up, let come",\r
253,laheq-s,لَهِقْس,v. VA 1,يُلْحَق به، يُوصَل إليه,"be caught up, reached",\r
253,Laham,لَهَم,v. 1,يلصق معًا (النجار الألواح إلخ),glue together (joiner boards etc.),لحم\r
253,laham-is,لَهَمِس,v. III A 2,جعله يلصق,have glued,\r
254,laham-s,لَهَمْس,v. VA 1,يُلصق,be glued,\r
254,Lehungüá,لِهُنْجْأَ,s. (pl. lehúngüe),١) نبات زيتي، Guizotia oleifera ٢) الزيت المستخرج منه,"1) oil-bearing plant, Guizotia oleifera 2) oil obtained from it",\r
254,qüárā lehungüux,قْأَرَا لِهُنْجْأُخ,s.,زيت من الغويزوتيا,oil from Guizotia,\r
254,Luk,لُك,s. (pl. -uk),ساق، قدم,"leg, foot",\r
254,lukú-áux / lukukú-áux,لُكُأَأُخ / لُكُكُأَأُخ,adj. poss.,ذو ساقين/قدمين (؟),having legs/feet (?),\r
254,Líkuā,لِكُأَا,s. (pl. lìuk),زاد للرحلة,provisions for journey,\r
254,likü-s / liukü-s,لِكْس / لِأُكْس,v. III A 1,يجهّز شخصًا بزاد الرحلة,provide someone with journey provisions,\r
254,likü-r / liukü-r,لِكْر / لِأُكْر,v. IV A 3,يجهّز نفسه بزاد الرحلة,provide oneself with journey provisions,\r
254,likü-r-s,لِكْرْس,v. V D 2,يدع نفسه يُجهَّز بزاد الرحلة؛ يُجهَّز,let oneself be provided with journey provisions; be provided,\r
254,Laq / laq,لَق / لَق,v. 2,يبصق، يبصق على,"spit, spit upon",\r
254,laq,لَق,nom.,بصاق، لعاب,"spittle, saliva",\r
254,laq-á,لَقَ,s.,قطرة بصاق,drop of spittle,\r
254,laq-ist,لَقِسْت,v. VA 2,يُبصق عليه,be spat upon,\r
254,Láqā,لَقَا,s. (pl. laq),دقيق ناعم، دقيق مطحون ناعمًا,"fine flour, finely ground flour",دقيق\r
254,laqa-t / laqa-t,لَقَت / لَقَت,"denom. v. 1, IV A 1",يطحن جيدًا، يصنع دقيقًا ناعمًا,"grind well, make fine flour",\r
254,Laqaq,لَقَق,v. 1,يخنق، يخنق (انظر lalaq I),"strangle, suffocate (see lalaq I)",\r
254,Láqlā,لَقْلَا,s. (pl. láqel),نحلة,bee,\r
255,Laqam (?),لَقَم,v. 2,يجمع، يلمّ، يلتقط (؟),"collect, gather up, pick up",\r
255,laqam-is,لَقَمِس,"v. 2, III A 2",جعله يجمع,have collected,\r
255,laqam-t,لَقَمْت,"v. 2, IV A 1",يجمع لنفسه,collect for oneself,\r
255,laqam-s,لَقَمْس,"v. 2, VA 1",يُجمع,be collected,\r
255,Laqínjā (?),لَقِنْيَا,s. (pl. laqínže),سوسة الحبوب (؟),grain weevil,\r
255,Laqes (?),لَقِس,v. 1,يبكي على الميت، يرفع النياحة (؟),"weep for the dead, raise lamentation",\r
255,làqes-ná,لَقِسْنَ,nom. act.,نياحة على الميت,lamenting the dead,\r
255,laqes-á,لَقِسَ,subst. (pl. láqes),نياحة (؟),lamentation (?),\r
255,laqs-ántā,لَقْسَنْتَا,nom. ag.,نادبة، نائحة,"mourning woman, keener",\r
255,laqs-is,لَقْسِس,v. III A 2,يستأجر نادبات,engage mourning women,\r
255,laqes-t,لَقِسْت,v. IV A 1,يُندب (مبني للمجهول),be lamented (pass.),\r
255,Lilò (?),لِلُ,"s. (indiv. lìlò-rā, pl. -tāt)",صقر، حدأة (Milvus parasiticus و M. regalis) (؟),"falcon, kite (Milvus parasiticus and M. regalis)",\r
255,Lolá y (?),لُلَ ي,v. 1,يتأرجح (انظر ladlá y) (؟),swing (see ladlá y),\r
255,Lúlā (?),لُلَا,s. (pl. lùl),لؤلؤة (؟),pearl,\r
255,Lalaq I / lalak (?),لَلَق إِ / لَلَك,v. 1,١) يهزّ، يرجّ، يضرب ٢) يمخض، يصنع الزبدة ٣) يخنق، يخنق (؟),"1) shake, jolt, strike 2) churn, make butter 3) strangle, suffocate",\r
255,lalaq-is,لَلَقِس,v. III A 2,جعله يهزّ (يمخض، يشنق),"have shaken (churned, hanged)",\r
255,lalaq-s,لَلَقْس,v. VA 1,يُهزّ، يُخنق؛ انعكاسيًا يشنق نفسه,"be shaken, suffocated; reflex. hang oneself",\r
256,Lalaq II,لَلَق إِإِ,v. 1,يبيّض، يطلي بالطين/الدهان؛ يجهّز بيدر الدرس,"whitewash, coat with clay/paint; prepare threshing floor",\r
256,Lalámbā,لَلَمْبَا,nom. pr.,سلسلة جبال طويلة عالية بين هضبة مغاريه وحلحال,long high mountain range between Magareh plateau and Halhal,\r
256,Lām,لَام,rad. inus.,يلمس، يأخذ (جذر),"touch, take (root)",\r
256,lām-s,لَامْس,v. III A 1,يدع يلمس = يسلّم، يمرّر، يعطي في اليد,"let touch = hand over, pass, give into hand",\r
256,lām-r,لَامْر,v. IV A 3,يستلم,receive,\r
256,lām-er-s,لَامِرْس,v. V D 2,يُسلَّم,be handed over,\r
256,Lam,لَم,v. 1,يغطّي، يضفر في (البيت بالعشب),"cover, plait in (house with grass)",لب\r
256,lam-s,لَمْس,v. III A 2,جعله يضفر في، يلفّ,"have plaited in, wrapped",\r
256,lam-ist,لَمِسْت,v. VA 2,يُضفر في,be plaited in,\r
256,-lōm,لُوم,pron. suffix,هم، إياهم: ١) لهم (مفعول غير مباشر) ٢) إياهم (مفعول مباشر),"them, eos: 1) dative to them 2) accusative them",لهم\r
256,Lōmi,لُومِ,s. f.,أترج، ليمون,"citron, lemon",ليمون\r
256,Lum y,لُم ي,v. 1,يميل، ينحني، ينحني,"incline, bend, bow",\r
256,lum-s,لُمْس,v. III A 1,يخفض، يميل، يحني,"lower, incline, bend down",\r
256,lum-ist,لُمِسْت,v. VA 2,يُظهَر له الخضوع، التكريم,"be shown obeisance, homage",\r
256,Lámbe / lèmbe,لَمْبِ / لِمْبِ,s. (pl. lámfef),حصان ذو خط أبيض على وجهه,horse with white stripe over face,\r
256,Lāmlām y,لَامْلَام ي,v. 1,يتشابك، يتعقّد بعضه ببعض؛ يعادي,"be intertwined, entangled with each other; be hostile",لحم\r
257,lámlām-ā,لَمْلَامَا,pl.,(جمع المدخل السابق: ينمون معًا؛ يتشاجرون، يتصارعون),"(plural of preceding entry: grow together; fight, wrestle with one another)",\r
257,lámlamā-rā,لَمْلَمَارَا,s.,نوع من النباتات المتسلقة السميكة الغضة جدًا يؤكل عصيره,very juicy thick climbing-plant species whose juice is eaten,\r
257,Lāmmādirā,لَامْمَادِرَا,s.,نوع من العشب، نوع من عشب الأرز,"a grass species, a kind of rice-grass",\r
257,Lāmmāšálli,لَامْمَاشَلْلِ,nom. pr. m.,اسم قبيلة من التغراي في بوغوس,name of a Tigré tribe in Bogos,\r
257,Lāmmāšálli-r-ux,لَامْمَاشَلْلِرُخ,Adj.,منتمٍ إلى قبيلة اللاماشالي,belonging to the Lammashalli tribe,\r
257,Lēmsó,لِيمْسُ,s.,مرض معدٍ معين بين الماعز,a certain contagious disease among goats,\r
257,-lan,لَن,pron. suff. gen. fem.,ها، هم (لاحقة مفعول غير مباشر/مباشر),"her, them (dative/accusative suffix)",لَنّ\r
257,Langar,لَنْجَر,v. 1,يقوم برحلات تجارية؛ يسافر تاجرًا، خاصة يتاجر بالحبوب,"make trading journeys; travel as merchant, esp. trade in grain",\r
257,langará / lingerá,لَنْجَرَ / لِنْجِرَ,nom.,رحلة تجارية / تجارة الحبوب,trading journey / grain trade,\r
257,línger,لِنْجِر,s.,تاجر، تاجر حبوب,"merchant, grain dealer",\r
257,langar-is,لَنْجَرِس,III A 2,يرسل في رحلات تجارية,send on trading journeys,\r
257,langar-s,لَنْجَرْس,V A 1,يُرسل في بعثة تجارية,be sent on a trading expedition,\r
257,Linger,لِنْجِر,v. 1,يومئ، يعطي إشارة باليد أو العينين,"beckon, make a sign with hand or eyes",\r
257,lingerá,لِنْجِرَ,nom.,الغمزة، إشارة الإيماء,"the wink, beckoning sign",\r
257,ling-is,لِنْجِس,III A 2,يدع يومئ,let beckon,\r
257,linger-s,لِنْجِرْس,V A 1,يُومأ إليه,be beckoned to,\r
257,lánqi / lánqeq,لَنْقِ / لَنْقِق,s.,لسان,tongue,لعق\r
258,Lanž,لَن,v. 1,يلعق؛ مجازًا يتملّق,lick; fig. flatter,لمس\r
258,lanž-is,لَنْإِس,III V 2,يدع يلعق، يتملّق,"let lick, flatter",\r
258,lanž-ist,لَنْإِسْت,V A 2,يُلعق,be licked,\r
258,Lañá,لَنيَ,num.,اثنان,two,\r
258,lañálañá,لَنيَلَنيَ,adv.,اثنان اثنان، في أزواج,"two each, in pairs",\r
258,lañák,لَنيَك,num.,كلاهما,both,\r
258,līnar,لِينَر,fem.,ثانية (مؤنث),second (f.),\r
258,līnar fem. -ī,لِينَر فِم إِي,s.,الثانية (مؤنث),second one (f.),\r
258,līnrā,لِينْرَا,s.,ازدواجية؛ خاصة قطيعان من الماشية,duality; esp. two herds of cattle,\r
258,lanatá,لَنَتَ,num.,سبعة,seven,\r
258,lanaták,لَنَتَك,num.,السبعة كلهم,all seven,\r
258,lánatan / lañatin,لَنَتَن / لَنيَتِن,adv.,سبع مرات,seven times,\r
258,lánatan,لَنَتَن,s.,النجوم السبعة (الثريا),the seven stars (Pleiades),\r
258,lánatar,لَنَتَر,s.,سبعة (مجموعة من سبعة),a seven (group of seven),\r
258,lañátrīn,لَنيَتْرِين,s.,سُبع,a seventh part,\r
258,lañatrá,لَنيَتْرَ,s.,سباعية؛ سبعة قطعان,sevenfoldness; seven herds,\r
259,lañarāñin,لَنيَرَانيِن,num.,عشرون,twenty,\r
259,Līñ / līñen,لِيني / لِينيِن,s.,بيت,house,\r
259,līñen adará,لِينيِن أَدَرَ,s.,ربّ البيت,master of the house,\r
259,máqdas-er līñen / jār-ed līñen,مَقْدَسِر لِينيِن / يَارِد لِينيِن,s.,معبد,temple,\r
259,jakál līñen,يَكَل لِينيِن,s.,عشّ طائر,bird's nest,\r
259,sēf līñ,سِيف لِيني,s.,غمد,scabbard,\r
259,līñen-ux,لِينيِنُخ,Adj.,منتمٍ إلى البيت,belonging to the house,\r
259,id līñenux,إِد لِينيِنُخ,s.,باب البيت,house door,\r
259,līñen-t-ux,لِينيِنْتُخ,Adj.,متعلّق بالبيوت,relating to houses,\r
259,Las,لَس,rad. inus.,يكون طريًا، ليّنًا، لطيفًا (جذر غير مستعمل),"be tender, soft, gentle (unused root)",لثى\r
259,lis,لِس,denom. v. 1,يكون ناعمًا، طريًا، جميلًا، حسنًا,"be fine, tender, pretty, beautiful",\r
259,Lažá,لَأَ,s.,تبن، عشب جاف؛ عشب عمومًا,"hay, dry grass; grass in general",\r
259,Liš,لِش,v. 1,يحلق (اللحية أو الشعر),shave (beard or hair),\r
259,lišnā / liš-ā,لِشْنَا / لِشَا,nom. act.,مهنة الحلاقة,trade of shaving,\r
259,liš-ántā,لِشَنْتَا,nom. ag.,حلّاق,barber,\r
259,liš-is,لِشِس,III A 2,يدع يحلق,let shave,\r
259,liš-t,لِشْت,IV A 1,يحلق لنفسه؛ يُحلق,shave oneself; be shaved,\r
259,Lašaq / lašak,لَشَق / لَشَك,v. 1,يأتي بعد، يلحق، يصل,"come after, catch up, reach",\r
259,lašaq-d,لَشَقْد,III A 3,يطارد، يدع يلحق,"pursue, let catch up",\r
259,lašaq-s,لَشَقْس,V A 1,يُلْحَق به,be caught up with,\r
259,lisqá / lišká,لِسْقَ / لِشْكَ,s.,فتى أو فتاة بلغ النضج؛ فتى بالغ,youth or girl who has reached maturity; grown youth,\r
260,Latah / natah,لَتَه / نَتَه,v. 1,يوسّع، يحفر (حجرة صخرية للأشياء الثمينة),"widen, dig out (rock chamber for valuables)",\r
260,maletahé / manetahó,مَلِتَهِ / مَنِتَهُ,s.,قدر فخاري كبير لخزن الحبوب؛ حجرة صخرية,large earthen pot for storing grain; rock chamber,\r
260,Lataq / rataq,لَتَق / رَتَق,v. 1,يكسب دعوى أو رهانًا,win a lawsuit or a bet,\r
260,lataqá / letqá,لَتَقَ / لِتْقَ,nom.,مكسب، ربح,"winnings, gain",\r
260,lataq-is,لَتَقِس,III A 2,يدع يكسب دعوى؛ يمنح الحق (القاضي),let win a lawsuit; award the right (judge),\r
260,lataq-s,لَتَقْس,V A 1,يخسر الدعوى,lose the lawsuit,\r
260,Laû I,لَأُو إِ,v. 1,يرث، يكون وارثًا,"inherit, be heir",\r
260,lawá / lawí,لَوَ / لَوِ,nom.,ميراث، إرث، نصيب,"inheritance, heritage, share",\r
260,lawádux,لَوَدُخ,relat.,وارث,heir,\r
260,law-is,لَوِس,III A 2,يعيّن وارثًا,appoint as heir,\r
260,lawisáux,لَوِسَأُخ,relat.,موصٍ، من يترك ميراثًا,"testator, one who leaves inheritance",\r
260,laû-t,لَأُوت,IV A 1,يدخل في الميراث؛ يُورَث,enter on inheritance; be inherited,\r
260,laûtená,لَأُوتِنَ,nom. act.,وراثة,inheriting,\r
260,Laû II,لَأُو إِإِ,v. 1,يدور حول شيء، يطوّق,"go around something, encircle",\r
260,lawá,لَوَ,nom.,التفاف، طريق حول,"detour, way around",\r
260,lawí-s,لَوِس,denom.,ما يدور حول,that which goes around,\r
260,Laû I,لَأُو إِ,s.,قطيع، قطيع ماشية؛ مجموع، كثرة,"herd, cattle herd; totality, multitude",\r
261,Laû II,لَأُو إِإِ,s.,كينونة، شخصية؛ النفس (مع -d وضمائر الشخص),"being, personality; oneself (with -d and personal prefixes)",\r
261,Laû III,لَأُو إِإِإِ,s.,الجهة اليمنى,right side,\r
261,láw-ux,لَوُخ,Adj.,يمنى، أيمن,"right-hand, dexter",\r
261,Luwí,لُوِ,s. f.,بقرة,cow,\r
261,wasá,وَسَ,pl.,أبقار,cows,\r
261,luwí-r-ux / wasá-ux,لُوِرُخ / وَسَأُخ,Adj.,منتمٍ إلى بقرة/أبقار,belonging to cow(s),\r
261,Lawáh,لَوَه,adj.,رحيم، طيّب القلب، رحيم,"compassionate, kind-hearted, merciful",\r
261,Lawál,لَوَل,rad. inus.,يلفّ حول (جذر غير مستعمل),wind around (unused root),لول\r
261,lawál-ā / lalaw-á,لَوَلَا / لَلَوَ,nom.,عمامة، عصابة ملفوفة,"turban, wound band",\r
261,lawálá y / laûlá y,لَوَلَ ي / لَأُولَ ي,denom. v. 1,يضع حول، يلفّ، يرمي بالمقلاع، يؤرجح,"lay around, wind, sling, swing",\r
261,Laûzā,لَأُوزَا,s.,لوز,almond,لوز\r
261,Lawát / lawat,لَوَت / لَوَت,v. 1,يغيّر، يبادل، يقايض؛ تغيير,"change, exchange, swap; change",\r
261,lawátá,لَوَتَ,nom.,مبادلة، تغيير,"exchange, change",\r
261,lawát-áux,لَوَتَأُخ,relat.,صرّاف,money-changer,\r
261,lawát-is,لَوَتِس,III A 2,يدع يغيّر,let change,\r
261,lawás-s,لَوَسْس,V A 1,يُغيَّر؛ يغيّر نفسه,be changed; change oneself,\r
262,-mā,مَا,particle,أداة استفهام؛ أداة تعليل: لـ، لأن,"interrogative particle; causal particle: for, because",ما\r
262,Mā'eb,مَاءِب,v. 2,يلعب، يضحك؛ يسخر، يهزأ,"play, laugh; deride, mock",\r
262,Mā'bay,مَاءْبَي,s.,انظر 'abay,see 'abay,\r
262,Mā'dani,مَاءْدَنِ,s.,لؤلؤة؛ عقد لؤلؤ,pearl; pearl necklace,معدن\r
262,Mā'fay,مَاءْفَي,s.,مرآة؛ انظر 'afay,mirror; see 'afay,\r
262,Mā'kalá,مَاءْكَلَ,s.,رفيق؛ انظر akal,companion; see akal,\r
262,Mā'áldā,مَاءَلْدَا,n. pr.,اسم جبل في دجيميدجان في حماسين,name of a mountain in Dschimedschan in Hamasen,\r
262,Mā'langó,مَاءْلَنْجُ,s.,نوع كبير لكن متناثر غير ضار من الجراد؛ جندب,large but sparse harmless locust species; grasshopper,\r
262,Mā'min,مَاءْمِن,n. pr. m.,انظر amen,see amen,\r
262,Mā'rō,مَاءْرُو,s.,شجيرة ذات جذر حلو طعمه كالفانيليا؛ «عسل الغراب»,shrub with sweet root tasting like vanilla; 'raven honey',\r
262,Mā'rar,مَاءْرَر,s.,مكان تجمّع، معسكر ماشية؛ انظر ar I,"collecting place, camp of cattle; see ar I",\r
262,Mā'át,مَاءَت,s.,قدر ثقيل يفرضه الله، مثل أسراب الجراد,"heavy fate God imposes, e.g. locust swarms",\r
262,Mā'tab,مَاءْتَب,s.,رباط عنق قطني أزرق يلبسه المسيحيون فقط,blue cotton neckband worn only by Christians,\r
262,Mā'tīn / mā'tán,مَاءْتِين / مَاءْتَن,s.,مكان سقي؛ ماء؛ انظر 'atan,watering place; water; see 'atan,\r
262,Mabeldánā,مَبِلْدَنَا,s.,أرمل وأرملة,widower and widow,\r
263,Máblas,مَبْلَس,s.,كلمة، جواب؛ انظر balas,"word, answer; see balas",\r
263,Mabeláy,مَبِلَي,s.,رسول؛ انظر behel,messenger; see behel,\r
263,Mábrad,مَبْرَد,s.,مبرد؛ انظر barad II,file; see barad II,\r
263,Mabráṯ,مَبْرَث,s.,مصباح؛ انظر baṯ,lamp; see baṯ,\r
263,Mabáy,مَبَي,s.,مرعى؛ انظر baṯ (؟),pasture; see baṯ (?),\r
263,Mad I,مَد إِ,s.,إشراف، قيادة عليا على شخص؛ مشرف,"supervision, chief command over someone; overseer",وعد\r
263,Mād II / mad,مَاد إِإِ / مَد,v. 1,يضرب على الرأس، يضرب رأس شخص حتى يدمى,"strike on the head, strike someone's head bloody",\r
263,mād-ā,مَادَا,nom.,جرح في الرأس,head wound,\r
263,mast,مَسْت,V A 1,يُضرب على الرأس فيسيل الدم,be struck on head so blood flows,\r
263,Mádā,مَدَا,s.,صديق، رفيق الزوج الشاب أثناء شهر العسل,"friend, companion of young husband during honeymoon",صاحب العريس\r
263,mád,مَد,v. 1,يعطي هدية ليكسب شخصًا,make a gift to win someone over,\r
263,mād-is,مَادِس,III A 2,يجعل شخصًا صديقًا لآخر,make someone friends with another,\r
263,mād-it,مَادِت,IV A 2,يجعل نفسه صديقًا؛ يكون/يصبح صديقًا,make oneself a friend; be/become friend,\r
263,Medá,مِدَ,s.,وجبة منتصف النهار نحو الساعة ١١ صباحًا,midday meal about 11 a.m.,مسح\r
263,meda-s,مِدَس,"denom. v. 1, III A 1",يأكل وجبة منتصف النهار؛ يعدّ/يعطي وجبة؛ مجازًا يخصّص أرضًا للمعيشة,eat midday meal; prepare/give a meal; fig. assign land for livelihood,\r
264,meda-t,مِدَت,IV A 1,يتناول الوجبة الرئيسية,take main meal,\r
264,masīh,مَسِيه,s.,المسيح,Messiah,\r
264,Mid I,مِد إِ,s. collect.,نبيذ العسل، شراب العسل المخمّر,"honey wine, hydromel",\r
264,midā,مِدَا,s. sing.,قطرة منه,a drop of it,\r
264,māz,مَاز,s.,صيغة بديلة من mid (نبيذ العسل),variant of mid (honey wine),\r
264,Mid II,مِد إِإِ,s.,ضرع، ضرع بقرة,"udder, cow's udder",\r
264,Mid III,مِد إِإِإِ,s.,مائدة,table,\r
264,Madaká,مَدَكَ,s.,نوع من الأشجار (Grewia populifolia)؛ اسم جبل شمال غرب لالامبا,a tree species (Grewia populifolia); name of mountain NW of Lalamba,\r
264,Mádil,مَدِل,s.,صنف من الذرة الرفيعة (غالبًا ar mádil),a durra variety (mostly ar mádil),\r
264,Madīn,مَدِين,nom. prop. m.,اسم علم,proper name,\r
264,Mider-ráyat,مِدِرْرَيَت,nom. prop.,اسم منطقة في منسا,name of a district in Mensa,\r
264,Mádras,مَدْرَس,s.,مكان معسكر القطعان؛ انظر dris,camp place of herds; see dris,\r
264,Madás,مَدَس,s.,صنادل ذات نعال قوية ناعمة,sandals with strong fine soles,\r
264,madāsát esántā,مَدَاسَت إِسَنْتَا,s.,إسكافي,shoemaker,\r
264,Meği / maği,مِإِ / مَإِ,rad. inus.,ينسى (جذر غير مستعمل),forget (unused root),خفي\r
264,meğī-r,مِإِير,"v. 1, IV A 1",ينسى,forget,\r
264,meğī-r-s,مِإِيرْس,V D 2,يُنسى,be forgotten,\r
264,Magáb,مَجَب,s.,فخذ؛ حجر المرأة,thigh; woman's lap,\r
264,Magbáb,مَجْبَب,s.,حزن؛ انظر gabab II,sorrow; see gabab II,\r
264,Magád,مَجَد,s.,رحلة، طريق,"journey, way",\r
264,magad,مَجَد,denom. v. 1,يسافر,travel,\r
265,Magüdgü (?),مَجْدْج,v. 1,يحرس، يحمي، يحفظ؛ يعتني بالرفاه، ينصح، يوبّخ (؟),"guard, protect, preserve; care for welfare, advise, reprove",\r
265,muğáux,مُأَأُخ,s.,سياج/سور شوك حول بيت أو مزرعة ضد اللصوص والوحوش,thorn hedge/fence/wall around house or farm against thieves and wild animals,\r
265,muğáug,مُأَأُج,denom. v. 1,يحيط بسور شوك,enclose with thorn wall,\r
265,muğáugü-s,مُأَأُجْس,III A 1,يدع يحيط,let enclose,\r
265,muğáux-s,مُأَأُخْس,V A 1,يُحاط,be enclosed,\r
265,Maggal,مَجْجَل,v. 1,يمسك درعًا أمامه لصدّ الطعنات أو الضربات,hold shield before to catch thrusts or blows,\r
265,Mágnad,مَجْنَد,s.,كفن؛ انظر ganādat,shroud; see ganādat,\r
265,Magár,مَجَر,adj.,رمادي,grey,\r
265,Magár,مَجَر,s. collect.,شعير بري على الجبال في الأدّامات؛ المفرد magará,wild barley on mountains in Ad-Damat; sing. magará,\r
265,Magīr / magīr qūrá / magīrux,مَجِير / مَجِير قُورَ / مَجِيرُخ,s.,عامّي، تابع، ضد adará سيد / simgar نبيل,"commoner, subject, opp. adará lord / simgar noble",\r
265,Magáreh,مَجَرِه,nom. prop. loci,عاصمة على هضبة تحمل الاسم نفسه، أسّسها غابري-تيرقي,"capital on plateau of same name, founded by Gabre-Terqe",\r
265,Magásses,مَجَسْسِس,nom. prop. loci,انظر gasas,see gasas,\r
265,Magzīt,مَجْزِيت,s. f.,مرضعة، مربية، أم بالرضاعة,"wet-nurse, aya, foster-mother",\r
265,Maç y,مَ ي,v. 1,يسوق الماشية إلى الأمام,drive cattle on,\r
265,Maçaç,مَأَ,v. 1,يكون مريرًا، غاضبًا؛ يحزن,"be embittered, angry; grieve oneself",\r
265,Maçeh,مَإِه,v. 1,ينتزع، يمزّق,"pull out, tear away",مصح، مشق، مسك\r
266,maçehná,مَإِهْنَ,nom. act.,انتزاع، سلخ، تقشير الفاكهة/القشور,"pulling away, skinning, peeling fruit/husks",\r
266,maçeh-is,مَإِهِس,III A 2,يدع ينتزع، يأخذ,"let pull away, take away",\r
266,maçeh-ist,مَإِهِسْت,V A 2,يُنتزع,be pulled away,\r
266,Maçháf,مَهَف,s.,كتاب؛ انظر şahaf,book; see şahaf,\r
266,Majajó,مَيَيُ,s.,نوع من الأشجار ذو ثمار تؤكل,tree species with edible fruits,\r
266,Majmaj,مَيْمَي,v. 1,يغسل شيئًا بالماء لتنظيفه,rinse an object with water to clean it,\r
266,majmaj-is,مَيْمَيِس,III A 2,يدع يغسل,let rinse,\r
266,majmaj-t,مَيْمَيْت,IV A 1,يُغسل,be rinsed,\r
266,Mejwán,مِيْوَن,s.,ثوب خارجي، قماش أسود تلفّ به النساء الجزء العلوي من الجسم والوجه,"outer garment, black cloth women wrap upper body and face in",\r
266,mezwár,مِزْوَر,s.,صيغة بديلة من mejwán,variant of mejwán,\r
266,Mahad,مَهَد,v. 1,يوفّر، يعدّ، يقتني؛ يساعد، يعين,"procure, prepare, acquire; help, assist",\r
266,mahadá,مَهَدَ,nom.,اقتناء؛ مساعدة,acquisition; help,\r
266,mahad-is,مَهَدِس,III A 2,يدع يقتني، يساعد,"let acquire, help",\r
266,mahas-s,مَهَسْس,V A 1,يُقتنى,be acquired,\r
266,Máxfadat,مَخْفَدَت,s.,محفظة نقود، كيس؛ انظر xafad,"money purse, bag; see xafad",\r
266,Mahaç,مَهَ,v. 1,يضرب، يضطهد، يضايق,"strike, oppress, harass",\r
266,mahaçá,مَهَأَ,nom.,ضيق، حاجة,"distress, need",\r
266,Mahálhal,مَهَلْهَل,s.,ممرّ وعر صاعد جبلًا,steep path up a mountain,\r
266,Mahlal,مَهْلَل,v. 1,يدعو الله في الصلاة، يصلّي,"call on God in prayer, pray",\r
266,Mahar,مَهَر,v. 1,يرحم,have mercy,\r
266,Mahré,مَهْرِ,nom. pr. m.,اسم علم,proper name,\r
266,Máhsabit / mahásib,مَهْسَبِت / مَهَسِب,s.,بوابة، باب إلى زريبة/إسطبل ماشية,"gate, door to seriba/cattle stall",\r
266,Máhsas,مَهْسَس,s.,مرقب؛ انظر hasas I,lookout; see hasas I,\r
266,Mahet,مَهِت,v. 1,يكون/يقع في ضيق,be/come into distress,\r
266,Mahat,مَهَت,v. 1,يضرب؛ يحدث ثقبًا بالضرب، يحفر,"strike; knock out a hole, dig out",\r
267,Mākuā,مَاكُأَا,s.,ردفان، عجيزة,"buttocks, podex",\r
267,Mīkā'el,مِيكَاءِل,n. pr. m.,ميخائيل,Michael,\r
267,Makababyá,مَكَبَبْيَ,s.,سياج؛ انظر kabab,fence; see kabab,\r
267,Maklát,مَكْلَت,s.,كيس علف للخيول والبغال,feed bag for horses and mules,مخلاة\r
267,Makar,مَكَر,v. 1,يقيس، يكيل الحبوب إلخ,"measure, measure out grain etc.",\r
267,makará,مَكَرَ,nom.,مكيال، قياس,measure,\r
267,makar-is,مَكَرِس,III A 2,يدع يقيس,let measure,\r
267,makar-s,مَكَرْس,V A 1,يُقاس,be measured,\r
267,Makrúh,مَكْرُه,verbal adj.,ملعون؛ بائس,accursed; wretched,\r
267,Mákit,مَكِت,s.,يخصي، تيس أو كبش مخصي,"castrate, castrated goat or ram",\r
267,Mākuatá,مَاكُأَتَ,s.,عجين؛ خميرة,dough; leaven,\r
267,Māq,مَاق,v. 2,يُظهر سلوكًا محتقرًا نحو شخص,show contemptuous behaviour toward someone,\r
267,maq-d,مَقْد,III A 3,يرفض/يردّ هدية بازدراء,contemptuously reject/return a gift,\r
267,māq-ist,مَاقِسْت,V A 2,يُرفض بازدراء,be rejected with contempt,\r
267,Muq,مُق,rad. inus.,يرفع حملًا (جذر غير مستعمل),lift a load (unused root),وقى\r
267,muqū',مُقُوء,s.,حمل,load,\r
267,muq-s,مُقْس,"v. 1, III A 1",يدع يرفع حملًا، يدع يحمل,"let lift load, let carry",\r
267,muq-s-is,مُقْسِس,III B 1,يدع يحمل (كما muq-s),let carry (as muq-s),\r
267,mūq-r,مُوقْر,IV A 3,يحمل,carry,\r
267,muqūrnā / muqrá,مُقُورْنَا / مُقْرَ,s.,حمل الأحمال؛ حمل,load-carrying; load,\r
267,muqūr,مُقُور,pl.,حمل؛ أسلحة يحملها كل رجل بالغ,load; weapons every adult man carries,\r
267,amoqūār,أَمُقُوأَار,pl.,أمتعة سفر,travel effects,\r
268,amoqūār,أَمُقُوأَار,s.,كيس جلدي كبير لنقل المؤن,large leather sack for transporting provisions,\r
268,muqū-r-s,مُقُورْس,IV B 4,يدع نفسه يُحمل، يُحمل,"let oneself be carried, be carried",\r
268,Móqeh,مُقِه,s.,سلسلة,chain,\r
268,Meqáqā / meqáq,مِقَقَا / مِقَق,s.,راعٍ، راعٍ,"herdsman, shepherd",وقى\r
268,meqáq-nār,مِقَقْنَار,s.,خدمة الراعي,herdsman's service,\r
268,meqáq çōmārá,مِقَق أُومَارَ,s.,نوع من النبات,a plant species,\r
268,meqáq-d / meqaq-d,مِقَقْد / مِقَقْد,"denom. v. 2, III A 3",يجعل/يعيّن راعيًا,make/appoint as herdsman,\r
268,meqáq-d-is,مِقَقْدِس,III B 3,يوصي/يعيّن راعيًا,recommend/appoint as herdsman,\r
268,meqáq-r,مِقَقْر,IV A 3,يكون راعيًا,be herdsman,\r
268,meqáq-ir-s,مِقَقِرْس,IV B 3,يُزوَّد بخدمة راعٍ,be provided with herdsman service,\r
268,meqáq-ist,مِقَقِسْت,V A 2,يُتّخذ راعيًا,be taken on as herdsman,\r
268,Maqló-rā,مَقْلُرَا,s.,صفيحة حديدية لخبز الخبز,iron plate for baking bread,\r
268,Muqlá / muqūl,مُقْلَ / مُقُول,s.,إساءة، جريمة,"offence, crime",\r
268,muqūl,مُقُول,adj.,سيئ، غير صالح، فاسد,"bad, unusable, spoiled",\r
268,muqūl-nār,مُقُولْنَار,nom. abstr.,سوء,badness,\r
268,muqūl-t,مُقُولْت,"denom. v. 1, IV A 1",يكون سيئًا، فاسدًا، غير صالح,"be bad, spoiled, unusable",\r
268,Māqmāqó,مَاقْمَاقُ,s.,نوع من النبات، Rumex abyssinicus، يستخدم جذره لصبغ الزبدة أصفر,"plant species, Rumex abyssinicus, root used to dye butter yellow",\r
268,Maqará,مَقَرَ,s.,نوع من عشب الأرز، Cenchrus,"rice-grass species, Cenchrus",\r
269,Máqreb,مَقْرِب,s.,مساء,evening,مغرب\r
269,am-máqrīb,أَمْمَقْرِيب,s.,في المساء,in the evening,\r
269,Máqreh,مَقْرِه,s.,مجلس مستشارين يُضيَّفون بطعام وشراب,assembly of councillors entertained with food and drink,قرح\r
269,maqreh,مَقْرِه,denom. v. 1,يقيم وليمة؛ يدعو إلى البيت للمداولة,give a feast; invite to house for deliberation,\r
269,maqreh-s-ūñ,مَقْرِهْسُوني,VI A 1,يتداولون معًا,deliberate with one another,\r
269,Máqraz,مَقْرَز,s.,حامل مصباح، شمعدان,"lampstand, candlestick",\r
269,Máqtan,مَقْتَن,s.,لحم طري غضّ من الخاصرة,tender juicy meat from loin,\r
269,Māl,مَال,s.,ملك، بضائع، ثروة؛ خاصة ثروة في الماشية؛ رجل غني,"possession, goods, wealth; esp. wealth in cattle; rich man",\r
269,Māl,مَال,v. 1,يرمي,throw,\r
269,mál-nā,مَلْنَا,nom. act.,رمي,throwing,\r
269,málā,مَلَا,subst.,رمية,throw,\r
269,māl-is,مَالِس,III A 2,يدع يرمي,let throw,\r
269,māl-s,مَالْس,V A 1,يُرمى,be thrown,\r
269,māl-s-ūñ,مَالْسُوني,VI A 1,يرمون إلى بعضهم,throw to one another,\r
269,Mil,مِل,v. 2,يسخر من، يخدع، يغشّ؛ يهزأ، يعامل بازدراء,"make fool of, deceive, cheat; mock, treat contemptuously",\r
269,mil y,مِل ي,denom. v. 1,يفعل كما mil,do as mil,\r
269,Mālā,مَالَا,s.,وعاء غرف لسحب الماء من الصهريج للماشية,scoop vessel to draw water from cistern for cattle,\r
269,Mil' y,مِلْء ي,v. 1,ينظر نحو، ينظر حوله,"look toward, look around",\r
269,Māl'ak,مَالْءَك,s.,ملاك,angel,\r
269,Málbat,مَلْبَت,s.,قدر زبدة,butter pot,\r
269,Malbató,مَلْبَتُ,n. pr. loci,جبل جنوب هضبة «أمير»,mountain south of plateau of 'Amér,\r
269,Mūlád,مُولَد,s.,قرابة؛ انظر wālad,kinship; see wālad,\r
270,Malfat,مَلْفَت,v. 1,يقنع بالكلام، يكسب بتملّق ثرثار,"talk over, win by chatty flattery",\r
270,Málgab,مَلْجَب,n. pr. loci,مكان في منسا,place in Mensa,\r
270,Málaqat,مَلَقَت,s.,ترومبون، بوق طويل,"trombone, long trumpet",\r
270,Milgīta,مِلْجِيتَ,s. f.,بقرة زفاف تتلقّاها العروس من أبيها يوم الزفاف,wedding cow bride receives from father on wedding day,\r
270,Maleh,مَلِه,v. 1,ملح,salt,\r
270,Málhas,مَلْهَس,n. pr. loci,وادٍ على المنحدر الجنوبي لدارموش في الأدّامات,valley on south slope of Darmusch in Ad-Damat,\r
270,Malak,مَلَك,v. 1,يحكم، يدير,"rule, govern",\r
270,milk,مِلْك,nom.,سلطة,power,\r
270,malkáy,مَلْكَي,nom.,حاكم,ruling,\r
270,amlák,أَمْلَك,s.,الله,God,\r
270,Melúq y,مِلُق ي,v. 1,يهرب، يفرّ، ينجو,"escape, run away, get away",ملق، بلق\r
270,Maldí,مَلْدِ,s.,مصيبة؛ ويلي/ويلك إلخ,misfortune; woe to me/you etc.,ويل\r
270,Milmilí,مِلْمِلِ,adj. fem.,جميلة، رشيقة (عن الفتيات والنساء),"beautiful, graceful (of girls and women)",\r
270,Maletahé,مَلِتَهِ,s.,قدر لخزن الحبوب؛ انظر latah,pot for storing grain; see latah,\r
270,Malaṭ,مَلَط,v. 1,ينتف الشعر/الريش؛ يدبغ,pull out hair/feathers; tan,ملط\r
270,milṭá,مِلْطَ,nom.,دباغة,tanning,\r
270,malaṭántā,مَلَطَنْتَا,nom. ag.,دبّاغ,tanner,\r
270,malaṭ-is,مَلَطِس,III A 2,يدع يدبغ,let tan,\r
270,malaṭ-s,مَلَطْس,V A 1,يُدبغ,be tanned,\r
270,malaṭsáux,مَلَطْسَأُخ,relat.,مدبوغ,tanned,\r
270,Mām,مَام,s.,قضيب,penis,\r
270,mām-ux / mām qūnbá,مَامُخ / مَام قُونْبَ,s.,حشفة القضيب,glans penis,\r
270,māmán,مَامَن,s.,عشيق,lover,\r
270,māmání,مَامَنِ,fem.,عاهرة,whore,\r
270,Mámbā,مَمْبَا,s.,سيد، مولى,"lord, master",\r
271,Mimb,مِمْب,v. 1,يحجم؛ انظر minb,cup (bleed); see minb,\r
271,Māmán,مَامَن,"s., adj.",عشيق؛ انظر mām,lover; see mām,\r
271,Man'īs,مَنْءِيس,s.,خادم، غلام,"servant, lad",\r
271,Minb / mimb,مِنْب / مِمْب,v. 1,يحجم، يسحب الدم بقرن الحجامة,"cup, draw blood with cupping horn",\r
271,minbá,مِنْبَ,nom.,حجامة؛ قرن الحجامة,cupping; cupping horn,\r
271,minbáux / minbántā,مِنْبَأُخ / مِنْبَنْتَا,nom. ag.,من يمارس الحجامة,one who practises cupping,\r
271,minb-is,مِنْبِس,III A 2,يدع يحجم,let cup,\r
271,minb-ist,مِنْبِسْت,V A 1,يُحجم,be cupped,\r
271,Mánbar,مَنْبَر,s.,كرسي، مقعد؛ انظر nabar,"chair, seat; see nabar",\r
271,Mandīq,مَنْدِيق,s.,بندقية ذات زند صواني,flintlock gun,بندقية\r
271,Mandīl,مَنْدِيل,s.,منديل,handkerchief,\r
271,Mandaláy,مَنْدَلَي,s.,شاب,youth,\r
271,Mándar,مَنْدَر,s.,مسكن، إقامة، بقاء,"dwelling, residence, stay",\r
271,mandar-d,مَنْدَرْد,"v. 1, III A 3",يعطي إقامة/مسكنًا,give residence/dwelling,\r
271,mandar-t,مَنْدَرْت,"v. 1, IV A 1",يستقرّ، يبقى، يسكن,"settle, stay, dwell",\r
271,Mánfas,مَنْفَس,s.,روح؛ انظر nafes,soul; see nafes,\r
271,Māngū,مَانْجُو,s.,الجزء الأوسط، وسط؛ وسيط، محكّم,"middle part, middle; mediator, arbitrator",\r
271,māngū-l,مَانْجُول,adv.,في الوسط، بين,"in the middle, between",\r
271,Mangad,مَنْجَد,v. 1,يزور، يقوم بزيارة، يعتني بشخص,"visit, pay a visit, look after someone",\r
271,mangad-is,مَنْجَدِس,III A 2,يدع يزور,let visit,\r
271,mangas-s,مَنْجَسْس,V A 1,يُزار,be visited,\r
271,Mānj,مَانْي,v. 1,يكون كسولًا، خاملًا,"be lazy, idle",\r
271,Mánjīž,مَنْيِي,s.,حجر طحن يُطحن عليه الحبّ على maqṭán,grinding stone grain is ground on maqṭán with,\r
271,Manjöb,مَنْيْب,s.,صيّاد؛ انظر wānšūbā,hunter; see wānšūbā,\r
271,Manjalhaṭ,مَنْيَلْهَط,s.,ممرّ زلق؛ انظر jalhaṭ,slippery path; see jalhaṭ,\r
271,Manh,مَنْه,v. 2,يعطي شخصًا في ضيق وسائل عيش، يخصّص أبقارًا حلوبًا,"give someone in distress means of subsistence, assign milch cows",\r
272,manh-is,مَنْهِس,III A 2,يدع يخصّص نفقة,let assign maintenance,\r
272,manh-ist,مَنْهِسْت,V A 2,يُعال,be maintained,\r
272,Minharáy,مِنْهَرَي,adj.,هدير؛ انظر nahar,roaring; see nahar,\r
272,Mánkā,مَنْكَا,s.,ملعقة,spoon,\r
272,Munk,مُنْك,rad. inus.,ينتزع، يمزّق (جذر غير مستعمل),"pull out, tear off (unused root)",ملخ\r
272,munkū-d,مُنْكُود,III A 3,ينتزع، يقتلع,"pull out, tear out",\r
272,munkū-d-is,مُنْكُودِس,III B 3,يدع يقتلع,let uproot,\r
272,munkū-r,مُنْكُور,IV A 3,يخرج، يسقط (الشعر، الأسنان),"go out, fall out (hair, teeth)",\r
272,munkū-r-s,مُنْكُورْس,IV B 3,يجعل يسقط,make fall out,\r
272,munkū-ist,مُنْكُوإِسْت,V A 2,يُنتزع,be pulled out,\r
272,Mánqā,مَنْقَا,s.,قدر، قدر لحم,"pot, meat pot",\r
272,Minīn y,مِنِين ي,v. 1,يكره، يحتقر، يعيش في عداوة مع شخص,"hate, despise, live in enmity with someone",\r
272,Mánzā,مَنْزَا,n. prop.,مرتفعات منسا جنوب شرق بوغوس,highland Mensa southeast of Bogos,\r
272,Manš,مَنْش,v. 1,حامض، يصبح حامضًا؛ خبز مخمّر,"sour, become sour; leavened bread",\r
272,manšáux,مَنْشَأُخ,relat.,محمّض، مخمّر,"soured, leavened",\r
272,manš-id,مَنْشِد,III A 4,يحمّض، يخمّر,"sour, leaven",\r
272,Mánžā,مَنْأَا,nom. pr.,جبل جنوب غرب هضبة مغاريه، جبل عالٍ وعر,"mountain southwest of Magareh plateau, steep high mountain",\r
272,Mūnat,مُونَت,s.,طعام، غذاء، مؤن,"food, nourishment, provisions",\r
272,mūnat-t,مُونَتْت,IV A 1,يعيش، يتغذّى,"live, nourish oneself",\r
272,Manetahó,مَنِتَهُ,s.,قدر/وعاء حبوب؛ انظر latah,grain pot/vessel; see latah,\r
272,Mantal,مَنْتَل,v. 1,يخطف، ينتزع، ينتزع من اليد,"snatch away, tear away, tear from hand",\r
272,mantalá,مَنْتَلَ,nom.,سرقة، عمل عنف,"robbery, act of violence",\r
272,mantal-is,مَنْتَلِس,III A 2,يدع يخطف,let snatch away,\r
272,mantal-s,مَنْتَلْس,V A 1,يُخطف,be snatched away,\r
273,Mantalé-rā,مَنْتَلِرَا,s.,أرنب بري,hare,\r
273,Manay,مَنَي,v. 1,يخلق,create,\r
273,manay-s,مَنَيْس,V A 1,يُخلق,be created,\r
273,Mar I,مَر إِ,s.,جذوة نار، نار كبيرة,"firebrand, large fire",\r
273,Mar II,مَر إِإِ,s.,زريبة، حظيرة ماشية (في المركّبات),"seriba, cattle pen (in compounds)",\r
273,mēr'ab,مِيرْءَب,s.,بوابة إلى الزريبة,gate to seriba,\r
273,Mār,مَار,s.,كيس جلدي؛ جلد ماعز مدبوغ يستخدم خرطومًا أو كيسًا,leather sack; tanned goatskin used as hose or sack,\r
273,Márā,مَرَا,s.,مساحة أمام البيت/المزرعة مباشرة، أمام الباب؛ باب؛ ممرّ بين الأسوار إلى بوابة الزريبة,"space immediately before house/farm, before door; door; path between fences to seriba gate",\r
273,Mōrā,مُورَا,s.,معسكر ماشية؛ انظر maûrā,cattle camp; see maûrā,\r
273,Mīre',مِيرِء,interj. cohortat.,انهض! إلى السلاح!,up! to arms!,\r
273,Mār'ab,مَارْءَب,s.,بوابة إلى الزريبة؛ انظر mar II,gate to seriba; see mar II,\r
273,Mar'awī-rā,مَرْءَوِيرَا,s.,عريس,bridegroom,\r
273,Márbā,مَرْبَا,s.,إبرة,needle,\r
273,marbī-ux,مَرْبِيأُخ,adj.,شبيه بالإبرة (؟),needle-like (?),\r
273,Mīrbe',مِيرْبِء,s.,رمح، رأس رمح,"lance, spearhead",\r
273,Márbab,مَرْبَب,s.,شبكة,net,\r
273,Marbáṯ,مَرْبَث,s.,انتقام، ثأر دموي,"revenge, blood revenge",\r
273,Mardad,مَرْدَد,v. 1,يسير طوال الليل ليشنّ هجومًا في الصباح الباكر,march all night to make attack early morning,\r
273,mardadá,مَرْدَدَ,nom.,هجوم، غارة,"attack, raid",\r
274,Mardáy,مَرْدَي,s.,رمح احتفالي، رمح زخرفي فاخر,"ceremonial lance, fine ornamental lance",\r
274,marádde,مَرَدْدِ,pl.,رماح احتفالية,ceremonial lances,\r
274,Marg,مَرْج,v. 1,يلطّخ/ينشر بالطين، يطلي,"smear/spread with clay, daub",\r
274,margá,مَرْجَ,nom.,طين، مارل,"clay, marl",\r
274,marg-is,مَرْجِس,v. III A 2,جعله يلطّخ/يطلي,have smeared/daubed,\r
274,marg-ist,مَرْجِسْت,v. V A 2,يُلطّخ/يُطلى,be smeared/daubed,\r
274,Marh,مَرْه,v. 2,يقود، يدلّ على الطريق، يرشد,"lead, show the way, guide",\r
274,marhená,مَرْهِنَ,nom. act.,قيادة، إرشاد,"leading, guidance",\r
274,marh-ántā,مَرْهَنْتَا,nom. ag.,قائد، مرشد,"leader, guide",\r
274,marháy,مَرْهَي,s.,قائد، مرشد,"leader, guide",\r
274,marh-id,مَرْهِد,v. III A 4,يجعل (شخصًا) قائدًا,make (someone) a leader,\r
274,marh-ist,مَرْهِسْت,v. V A 2,يُقاد/يُرشد,be led/guided,\r
274,Marhabá,مَرْهَبَ,s.,شكرًا، تحية؛ كلمة تردّ على تحية,"thanks, greeting; word answering a greeting",\r
274,Márak,مَرَك,interj.,صرخة المطارد: ألقوا أسلحتكم!,cry of pursuer: lay down your weapons!,\r
274,mirgá,مِرْجَ,s.,غنيمة، غنائم حرب,"booty, spoils of war",\r
274,mirík,مِرِك,pl.,غنيمة,booty,\r
274,ta-mārak,تَمَارَك,v. 1,يستسلم، يسلّم نفسه أسيرًا,"surrender, give oneself up as prisoner",\r
274,Mark,مَرْك,v. 1,وميض، برق (صيغة أندر من mirk),"flash, lightning (rarer variant of mirk)",\r
274,mirká,مِرْكَ,nom.,برق,lightning,\r
274,mirík,مِرِك,pl.,ومضات برق,lightning flashes,\r
274,Marká,مَرْكَ,nom. prop. m.,اسم علم مذكّر,male proper name,\r
274,mark-is,مَرْكِس,v. III A 2,يلمح، ينظر إلى، يراقب,"glance, look at, observe",\r
274,Márkab,مَرْكَب,s.,سفينة؛ تجهيزات، ممتلكات,"ship; equipment, property",\r
274,Márkan,مَرْكَن,s.,حوض سقي، حفرة بجانب صهريج لسقي الحيوانات,"watering trough, pit by cistern for watering animals",مركن\r
274,Maraqá,مَرَقَ,s.,حساء لحم، مرق لحم,"meat soup, meat broth",\r
274,máraq,مَرَق,pl.,أنواع حساء لحم,meat soups,\r
275,Murquá,مُرْقُأَ,s.,عمود خشبي، لوح رفيع,"wooden pole, lath",\r
275,merúq,مِرُق,pl.,أعمدة خشبية، ألواح رفيعة,"wooden poles, laths",\r
275,Marar,مَرَر,v. 1,يكون مرًّا,be bitter,\r
275,Gaž mararúχ,جَ مَرَرُخ,n. pr.,«وجه مرّ»، جبل في أدامات,"'bitter face', mountain in Addamat",\r
275,Merārā,مِرَارَا,n. pr.,مكان في منسا,place in Mensa,\r
275,marar-d,مَرَرْد,v. III A 3,يجعل مرًّا، يمرّر,"make bitter, embitter",\r
275,Meráwā,مِرَوَا,s.,ثعبان,snake,\r
275,merdúti,مِرْدُتِ,pl.,ثعابين,snakes,\r
275,Márwåd,مَرْوْد,s.,خاتم، خاصة خاتم إصبع,"ring, especially finger-ring",\r
275,maráwud,مَرَوُد,pl.,خواتم,rings,\r
275,Māreyá,مَارِيَ,nom. pr.,شعب التغراي شمال بدشوك وحلحال,Tigré people north of Bedschuk and Halhal,\r
275,Māreyá sarāå,مَارِيَ سَرَا,n. pr.,الماريّا الحمر,the red Mareya,\r
275,M. nišīr,م نِشِير,n. pr.,الماريّا السود,the black Mareya,\r
275,Māryám,مَارْيَم,n. pr. f.,مريم، أم المسيح؛ أيضًا مكان في سلابا,"Mary, mother of Christ; also place in Salaba",\r
275,Māryám-er arbá,مَارْيَمِر أَرْبَ,s.,شهر مريم، شهر المطر الثاني,"month of Mary, second rainy month",\r
275,Māryám-er debābā,مَارْيَمِر دِبَابَا,s.,قوس قزح («مظلّة مريم»),rainbow ('Mary's canopy'),\r
275,māryāmāt,مَارْيَامَات,pl.,قدّيسون، آلهة القدر,"saints, gods of fate",\r
275,Māryám y,مَارْيَم ي,v. 1,يتسوّل,beg,\r
275,Mássā,مَسْسَا,s.,خشب الرمح، ساق الرمح,"wood of lance, shaft",\r
275,másses,مَسْسِس,pl.,سيقان الرماح,lance shafts,\r
275,Māz,مَاز,s.,نبيذ العسل,"honey-wine, mead",\r
275,māzā,مَازَا,s.,قطرة من نبيذ العسل,a drop of honey-wine,\r
275,Mīzé,مِيزِ,s.,المساء,evening,\r
275,amzīy,أَمْزِيي,pl.,أمسيات,evenings,\r
275,Músā,مُسَا,s.,مدح، ثمن,"praise, price",\r
275,Masób,مَسُب,s.,سلّة,basket,\r
275,Masgíd,مَسْجِد,s.,معبد (انظر sagad),temple (see sagad),\r
275,Masgan,مَسْجَن,v. 1,يكون مكرَّمًا، يحظى بالتقدير,"be in honour, stand in esteem",\r
275,mūsā,مُوسَا,nom.,مدح,praise,\r
275,amasgan-d,أَمَسْجَنْد,v. III A 3,يمدح، يُثني,"praise, extol",\r
275,Masīh,مَسِيه,s.,المسيح (انظر medā),the Messiah (see medā),\r
276,Meskūb,مِسْكُوب,s.,مكان، مسكن,"place, dwelling-place",\r
276,mesákeb,مِسَكِب,pl.,أماكن، مساكن,"places, dwelling-places",\r
276,Meskīn,مِسْكِين,adj.,فقير,poor,\r
276,mesākīn,مِسَاكِين,pl.,فقراء,poor people,\r
276,Másqal,مَسْقَل,s.,صليب؛ عيد رفع الصليب,cross; Feast of the Exaltation of the Cross,\r
276,Másqal arbá,مَسْقَل أَرْبَ,s.,الشهر الممطر الثالث، الذي يُقام فيه ذلك العيد,"third rainy month, when that feast is held",\r
276,Masal,مَسَل,v. 1,يكون مساويًا/مشابهًا؛ يكون لائقًا، صالحًا، مباحًا؛ يأتي، يولد,"be equal/similar; be fitting, proper, permitted; come, be born",\r
276,másal,مَسَل,nom.,مشابهة، مساواة؛ مَثَل,"likeness, equality; proverb",\r
276,masal-d,مَسَلْد,v. III A 3,يجد لائقًا، يفعل ما هو مناسب,"find fitting, do what is suitable",\r
276,at-masal,أَتْمَسَل,v.,يتدخّل بنفسه، ينضمّ، ينفّذ,"intervene oneself, join in, execute",\r
276,mesīl-māy-çalót,مِسِيلْمَايْأَلُت,s.,عشب طبي يُستخدم لقروح الحلق,medicinal herb used for throat ulcers,\r
276,Meslāl,مِسْلَال,s.,سلّم، درج، درجات (انظر sallal),"ladder, stair, steps (see sallal)",\r
276,Mázmer,مَزْمِر,nom. pr. m.,اسم علم مذكّر,male proper name,\r
276,Mismis,مِسْمِس,v. 1,يطلب/يجد ذريعة أو فرصة، يلتصق,"seek/find a pretext or occasion, attach oneself",\r
276,mismisá,مِسْمِسَ,nom.,فرصة، سبب، علّة,"occasion, cause, reason",\r
276,mísmis,مِسْمِس,pl.,فرص، أسباب,"occasions, causes",\r
276,Masinā,مَسِنَا,s.,عارضة داعمة، عمود خشبي متشعّب يحمل عارضة سقف البيت؛ مقطرة/عمود للمجرمين أو العبيد,"supporting beam, wooden post with fork holding crossbeam of house roof; stocks/post for criminals or slaves",\r
276,masīn,مَسِين,pl.,عارضات داعمة/أعمدة,supporting beams/posts,\r
276,Mazānquā-rā / mazāngō-rā,مَزَانْقُأَارَا / مَزَانْجُورَا,s.,قيثارة,harp,\r
276,Masrāreh (?),مَسْرَارِه,s.,أسلوب المعالجة، طريقة,"manner of treatment, method",\r
277,Miṣṭīr,مِصْطِير,s.,سرّ (انظر saṭar),secret (see saṭar),\r
277,Masū,مَسُو,s.,شبيه، مساوٍ، معاصر/نظير,"likeness, equal, contemporary/peer",\r
277,maswāt,مَسْوَات,pl.,متساوون، نظراء,"equals, peers",\r
277,masū-r-uχ,مَسُورُخ,adj.,مشابه، مساوٍ,"similar, equal",\r
277,Mazwā'et,مَزْوَاءِت,s.,قربان، تقدِمة,"sacrifice, offering",\r
277,Mezwān,مِزْوَان,s.,غطاء، لباس خارجي للنساء (انظر mejwān),"covering, women's outer garment (see mejwān)",\r
277,Múžā,مُأَا,nom. pr.,جدّ البيلين؛ يسكن ذرّيّته مرتفعات موشا,ancestor of the Bilin; his descendants inhabit Muscha highland,\r
277,Múži kaū,مُإِ كَأُو,n. pr.,أهل موشا/أرضها,Muscha people/land,\r
277,Mašaká,مَشَكَ,s.,سكين حجرية، سكين من الكوارتز,"stone knife, quartz knife",\r
277,mášak,مَشَك,pl.,سكاكين حجرية,stone knives,\r
277,Màšelā,مَشِلَا,s.,ذرة,maize,\r
277,Mišullúqit,مِشُلْلُقِت,s. collect.,نوع من السحالي بأربع أرجل ضامرة,lizard species with four stunted legs,\r
277,mišullúqitá,مِشُلْلُقِتَ,sing.,سحلية من هذا النوع,such a lizard,\r
277,Mišmiš,مِشْمِش,v. 1,ينتن,stink,\r
277,mišmišá,مِشْمِشَ,nom.,نتانة,stench,\r
277,Máser / māšir,مَسِر / مَاشِر,s.,منجل (انظر ašer),sickle (see ašer),\r
277,Mišrī-rā,مِشْرِيرَا,s.,جرس صغير,small bell,\r
277,Mážreh,مَرِه,s.,بقرة صغيرة ولدت مرّة؛ بقرة حامل لأوّل مرّة,young cow that has calved once; cow pregnant first time,\r
277,mašāreh,مَشَارِه,pl.,أبقار من هذا النوع,such cows,\r
277,Mašaš,مَشَش,v. 1,يترك دون اعتبار، يهمل، يغفل,"leave unconsidered, omit, neglect",\r
277,Mašuw / mašū,مَشُو / مَشُو,s.,موسم نضج الحبوب وحصادها بعد الأمطار، من أكتوبر إلى ديسمبر,"season of grain ripening and harvest after rains, October to December",\r
277,mašuw,مَشُو,denom. v. 1,يقضي الربيع (الموسم),spend the spring (season),\r
278,mašuwāuχ,مَشُوَاأُخ,relat.,مكان قضاء الربيع,place where one spends the spring,\r
278,Mat'át,مَتْءَت,nom. pr.,أرض منخفضة عند أيلات ذات ينابيع حارّة,lowland by Aylat with hot springs,\r
278,Mathāgēt,مَتْهَاجِيت,s.,جماعة، مجتمع,"company, society",\r
278,Methát,مِتْهَت,s.,شبح، طيف,"ghost, spectre",\r
278,Matlū,مَتْلُو,s.,مهر يعطيه الأب لابنته يوم الزفاف؛ وأيضًا ثمن العروس,dowry father gives daughter on wedding day; also bride-price,\r
278,matlū-r-uχ,مَتْلُورُخ,adj.,من يتلقّى المهر,one who receives the dowry,\r
278,matlay,مَتْلَي,denom. v. 1,يدفع المهر,pay out the dowry,\r
278,Máttā,مَتْتَا,s.,توأم,twin,\r
278,mátt-et,مَتْتِت,pl.,توأمان,twins,\r
278,mattá-nār,مَتْتَنَار,s.,ولادة توأم,twin birth,\r
278,Maṭū,مَطُو,s.,صفّ، تسلسل، ترتيب,"row, sequence, order",\r
278,Mátgan,مَتْجَن,s.,حجر رحى (انظر ṭa'an),millstone (see ṭa'an),\r
278,maṭágen,مَطَجِن,pl.,أحجار رحى,millstones,\r
278,Maṭán,مَطَن,s.,سبب، مناسبة؛ بسبب,"cause, occasion; because of",\r
278,Máṭerar,مَطِرَر,s.,العمود الفقري,"backbone, spine",\r
278,Maṭāṭā,مَطَاطَا,s.,خلّ؛ حامض (جعة، نبيذ، عجين، خبز)؛ عجين مخمّر أو خلّ,"vinegar; sour (beer, wine, dough, bread); sourdough or vinegar",\r
278,Maū'ī,مَأُوءِي,s.,صياح، صرخة (انظر wā' y),"shouting, cry (see wā' y)",\r
278,Maūrā / môrā,مَأُورَا / مُورَا,s.,معسكر ماشية، مكان مبيت الماشية ليلًا؛ قطيع,"cattle camp, night resting place of livestock; herd",\r
278,môt,مُوت,pl.,معسكرات ماشية، قطعان,"cattle camps, herds",\r
278,maûrī-uχ,مَأُورِيأُخ,adj.,منتمٍ إلى معسكر الماشية/القطيع,belonging to cattle camp/herd,\r
278,Māy,مَاي,s.,ماء,water,\r
278,māy çá'dā,مَاي أَءْدَا,s.,ماء المطر,rainwater,\r
278,Māy Gáber,مَاي جَبِر,nom. pr. loci,مكان في دجيمنشان به بئر مقدّسة للقديس غابر,place in Dschimedschan with holy well of St Gaber,\r
278,Māy-çalót / -galót,مَايْأَلُت / جَلُت,s.,نوع من الشجيرات (انظر erérā),shrub species (see erérā),\r
279,-n,ن,particle,أداة استفهام,question particle,\r
279,-nī,نِي,particle,أداة استفهام بعد النهايات الساكنة,question particle after consonantal endings,\r
279,-nā,نَا,pron. suffix,نا (لاحقة ضمير المتكلّمين),us (1st person plural pronominal suffix),\r
279,-lnā,لْنَا,pron. suffix,لنا، من أجلنا (غالبًا للمفعول غير المباشر),"to us, for us (mostly dative)",\r
279,Nā,نَا,pron. possess. 3. plur.,خاصّتهم/خاصّتهنّ,their,\r
279,nāuχ,نَاأُخ,pron. possess.,خاصّتهم/خاصّتهنّ (بعد الاسم),their (after noun),\r
279,Nā,نَا,pron. personale 3. plur.,هم، إيّاهم (قبل حروف الجرّ اللاحقة),"they, them (before postpositions)",\r
279,Nī,نِي,pron. personale 3. sing. masc.,هو,he,\r
279,nī,نِي,pron. possess. 3. sing. masc.,خاصّته,his,\r
279,nīuχ,نِيأُخ,pron. possess.,خاصّته (بعد الاسم),his (after noun),\r
279,Na' y,نَء ي,v. 1,ينظر إلى أعلى وهو مستلقٍ على ظهره,look up lying on one's back,\r
279,nā'-s,نَاءْس,"v. 2, III A 1",يُضجع شخصًا على ظهره,lay someone on his back,\r
279,nā' yi-st,نَاء يِسْت,v. V A 2,يُضجَع على ظهره,be laid on one's back,\r
279,Na'ab,نَءَب,v. 1,جوع، يكون صائمًا/غير سكران,"hunger, be fasting/sober",رغب\r
279,nā'eb,نَاءِب,nom.,جوع، حالة صيام,"hunger, state of fasting",\r
280,Nā'et,نَاءِت,s.,عيد الفطير,Feast of Unleavened Bread,\r
280,Nā'wā,نَاءْوَا,s.,طريدة، فريسة صيد,"game, hunting prey",\r
280,Nab,نَب,v. 1,يرضع,suck,روى\r
280,nab-ná,نَبْنَ,nom. act.,رضاعة,sucking,\r
280,nab-ántā,نَبَنْتَا,nom. ag.,راضع؛ بخيل (يشرب كلّ الحليب),sucker; miser (who drinks all the milk),\r
280,nab-s,نَبْس,v. III A 1,يُرضع، يغذّي بالرضاعة,"suckle, nurse",\r
280,nabsū-rā,نَبْسُورَا,nom. ag.,امرأة مُرضعة,nursing woman,\r
280,nab-s-is,نَبْسِس,v. III B 1,يُرضع (يكلّف بالإرضاع),have suckled,\r
280,nab-ist,نَبِسْت,v. V A 2,يُرضَع,be sucked,\r
280,Nabab,نَبَب,v. 1,يقرأ,read,\r
280,Nabāgī,نَبَاجِي,s.,حلم,dream,\r
280,nabāg-r,نَبَاجْر,"denom. v. 2, IV A 3",يحلم,dream,\r
280,nabāg-er-ná,نَبَاجِرْنَ,nom. act.,حالم,dreaming,\r
280,Nabakā,نَبَكَا,s.,الجزء الأوسط، الوسط,"middle part, middle",\r
280,nābak,نَابَك,pl.,أجزاء وسطى,middle parts,\r
280,nābak-il,نَابَكِل,adv.,في الوسط، بين,"in the middle, between",\r
280,Nabar,نَبَر,v. 1,يبقى، يستقرّ، يعتاد,"stay, settle, become accustomed",\r
280,nabrá,نَبْرَ,nom.,بقاء، وجود؛ معيشة، طعام,"staying, existence; livelihood, food",\r
280,nabarāuχ,نَبَرَاأُخ,relat.,ما اعتاده المرء؛ عادة، عرف,"what one is used to; custom, usage",\r
280,mānbar / wānbar,مَانْبَر / وَانْبَر,s.,مقعد,seat,\r
280,wānáber,وَانَبِر,pl.,مقاعد,seats,\r
280,Nabiy / nabī,نَبِي / نَبِي,s.,نبيّ,prophet,\r
280,nabiyát,نَبِيَت,pl.,أنبياء,prophets,\r
280,tinbīt,تِنْبِيت,s.,نبوّة,prophecy,\r
280,Nadō,نَدُو,s.,حزمة سنابل,sheaf,\r
280,Nid,نِد,v. 1,يرفع؛ ينتهك تعسّفًا حقًّا أو عرفًا,lift up; arbitrarily transgress/violate a right or custom,\r
281,Nádda,نَدْدَ,v.,يذبل، يجفّ,"wither, dry up",\r
281,andáda,أَنْدَدَ,caus.,يُذبل,make wither,\r
281,naddáda,نَدْدَدَ,pass.,يكون ذابلًا,be withered,\r
281,Nadīf,نَدِيف,adj.,نظيف، طاهر,"clean, pure",نظيف\r
281,Naday,نَدَي,v. 1,يتبع شخصًا لمهاجمته/نهبه، يذهب لغزو الماشية,"follow someone to attack/rob him, go cattle-raiding",\r
281,nadáy-r-uχ,نَدَيْرُخ,adj.,لصّ ماشية,cattle thief,\r
281,Naf',نَفْء,v. 1,يرقّع، يصلح,"patch, mend",\r
281,Naf',نَفْء,v. 1,يكون نافعًا، يفيد,"be useful, benefit",نفع\r
281,naf'á,نَفْءَ,nom.,منفعة، فائدة,"use, benefit",\r
281,tamfīn,تَمْفِين,s.,فائدة مكتسبة من نشاط,benefit gained from an activity,\r
281,naf'-ist,نَفْءِسْت,v. V A 2,يُحصَل عليه كفائدة,be obtained as benefit,\r
281,Nifnīf,نِفْنِيف,s.,مطر خفيف، سقوط الندى,"fine rain, dew-fall",\r
281,Nafafītō / -rā,نَفَفِيتُو / رَا,s.,عاصفة عنيفة، زوبعة، إعصار,"violent storm, whirlwind, hurricane",\r
281,Nafag,نَفَج,v. 1,يكون بخيلًا,be stingy,\r
281,nafagántā,نَفَجَنْتَا,s.,بخيل,miser,\r
281,Nafhō-rā,نَفْهُورَا,s.,كرة فضّية تلبسها النساء زينة على قمّة الرأس,silver ball worn by women as ornament on crown of head,\r
281,Nafs,نَفْس,v. 1,يبذل جهدًا، يعذّب نفسه، يُكره,"exert oneself, torment oneself, force",\r
281,mánfas,مَنْفَس,s.,روح، نفس,"soul, spirit",\r
281,Naftī,نَفْتِي,s.,بندقية ذات زند صوّاني,flintlock gun,\r
281,Nagā / nigā,نَجَا / نِجَا,postp.,إلّا، ما عدا، باستثناء,"except, besides, apart from",\r
281,Nagad,نَجَد,v. 1,يتجوّل تاجرًا,travel about as a trader,\r
281,Nāgūdād,نَاجُودَاد,v. 1,يهتزّ، يرتجف (الأرض),"tremble, quake (earth)",\r
282,nāgūd,نَاجُود,nom.,زلزال,earthquake,\r
282,Nagaf,نَجَف,v. 1,يضع، ينفض، يطرح,"lay down, shake off, throw off",نقف\r
282,angaf-d,أَنْجَفْد,v. III A 3,يواسي، يقف بجانب، يساعد,"comfort, stand by, assist",\r
282,Nāgūdāgū,نَاجُودَاجُو,v. 1,يتزوّج من أسرة، يصاهر أسرة,"intermarry, become related by marriage to a family",لحق\r
282,nugāduχ,نُجَادُخ,s.,مصاهرة؛ صهر (أب/أم/أخ/أخت الزوج أو الزوجة),relationship by marriage; in-law (father/mother/brother/sister of spouse),\r
282,nugādū-ī,نُجَادُوإِي,fem.,صهرة (أنثى),female in-law,\r
282,nugāduχ-t,نُجَادُخْت,pl.,أصهار,in-laws,\r
282,Nager,نَجِر,v. 1,يتكلّم؛ يصيح، يزأر,"speak; shout, roar",\r
282,anger y,أَنْجِر ي,denom. v. 1,يصيح، يزأر,"shout, roar",\r
282,Nagaz,نَجَز,v. 1,يحكم، يملك,"rule, reign",\r
282,nagāznā,نَجَازْنَا,nom. act.,حكم؛ سلطان، حكم,"ruling; dominion, rule",\r
282,nugūz,نُجُوز,s.,ملك,king,\r
282,nagaztāt,نَجَزْتَات,pl.,ملوك,kings,\r
282,nugūz-uχ,نُجُوزُخ,adj. poss.,ملكيّ,"royal, kingly",\r
282,mangizt,مَنْجِزْت,s.,مملكة,kingdom,\r
282,nagaz-d,نَجَزْد,v. III A 3,يُملّك، يجعل ملكًا,"let rule, make king",\r
282,Nāgūaš,نَاجُوأَش,v. 1,يأخذ العجل من البقرة، يفطم عجلًا,"take calf from cow, wean a calf",\r
282,nāgūašá,نَاجُوأَشَ,nom.,فطام؛ بقرة حلوب، بقرة ذات حليب طازج,"weaning; milk cow, cow with fresh milk",\r
282,nāgūaš,نَاجُوأَش,pl.,فطامات؛ أبقار حلوب,weanings; milk cows,\r
282,nāgūaš-ārī,نَاجُوأَشَارِي,relat.,بقرة حلوب,milk cow,\r
282,nāgūaš-is,نَاجُوأَشِس,v. III A 2,يبعد العجل عن أمّه البقرة، يكون قد فطم,"remove calf from mother cow, have weaned",\r
282,nāgūaš-t,نَاجُوأَشْت,v. IV A 1,يُبعَد (العجل)، يُفطَم,"be removed (calf), be weaned",\r
282,Nugūāt / nugāt,نُجُوأَات / نُجَات,s.,خرطوم الفيل,elephant's trunk,\r
283,Naçar,نَأَر,v. 1,يمزّق، يمزّق إربًا، ينهش اللحم,"tear, tear to pieces, rend flesh",\r
283,naçarnā,نَأَرْنَا,inf.,تمزيق,tearing,\r
283,naçar-is,نَأَرِس,v. III A 2,يكون قد مزّق,have torn,\r
283,naçar-s,نَأَرْس,v. V A 1,يُمزَّق,be torn,\r
283,Najab,نَيَب,v. 1,ينتف الشعر، اللحية، الريش إلخ,"pull out hair, beard, feathers etc.",\r
283,nijbā,نِيْبَا,nom.,نتف,pulling out,\r
283,nijīb,نِيِيب,pl.,نتفات,pullings out,\r
283,najajab,نَيَيَب,v. II 4,ينتف واحدًا تلو الآخر,pull out one after another,\r
283,nijīb-s,نِيِيبْس,"denom. v. 2, III A 1",ينتف,pull out,\r
283,nijījīb-s,نِيِييِيبْس,"v. 2, III B",ينتف واحدًا تلو الآخر,pull out one after another,\r
283,Niht,نِهْت,pron. dem. fem.,هذه (مؤنّث)؛ هذا، ذلك (للأشياء المحايدة),"this (fem.); this, that (neuter things)",\r
283,Nahar,نَهَر,v. 1,يزأر، يشخر,"roar, snort",\r
283,minharāy,مِنْهَرَاي,adj.,زئير (الأسد),roaring (lion),\r
283,Nehār,نِهَار,s.,صدر؛ حلق، صوت,"breast; throat, voice",\r
283,nehālel,نِهَالِل,pl.,صدور,breasts,\r
283,Nahās,نَهَاس,s.,نحاس,copper,\r
283,Nāhes / nihīs,نَاهِس / نِهِيس,s.,جدار؛ بيت حجري ذو سقف مسطّح,wall; stone house with flat roof,\r
283,anhōs / anhīs,أَنْهُوس / أَنْهِيس,pl.,جدران، بيوت حجرية,"walls, stone houses",\r
283,Nikī,نِكِي,s. f.,اليوم، هذا اليوم,"today, this day",\r
283,nikī,نِكِي,adv.,اليوم، الآن,"today, now",\r
283,Nákak,نَكَك,s.,ضرس، طاحنة,"cheek-tooth, molar",\r
283,ankūk,أَنْكُوك,pl.,أضراس,molars,\r
283,Naknak,نَكْنَك,v. 1,يهزّ، يرجّ (انظر naqnaq، naynā y),"shake, jolt (see naqnaq, naynā y)",\r
283,Nakat,نَكَت,v. 1,يعضّ، يلدغ,"bite, sting",\r
283,naktā,نَكْتَا,nom.,عضّة، لدغة,"bite, sting",\r
283,nakas-s,نَكَسْس,v. V A 1,يُعضّ/يُلدَغ,be bitten/stung,\r
284,Nāq,نَاق,v. 1,يعطي,give,\r
284,nāqnā,نَاقْنَا,nom. act.,عطاء,giving,\r
284,nāq-s,نَاقْس,v. III A 1,يجلب,bring,\r
284,nāq-s-is,نَاقْسِس,v. III B 1,يكون قد جلب,have brought,\r
284,nāq-ist,نَاقِسْت,v. V A 2,يُقدَّم/يُهدى، يُبارَك بـ,"be presented/gifted, be blessed with",\r
284,Naqaf,نَقَف,v. 1,يلوم، يوبّخ,"blame, reproach",\r
284,naqaf-d,نَقَفْد,v. III A 3,يطرد، يُبعد,"drive away, shoo away",\r
284,Naqnaq / naknak,نَقْنَق / نَكْنَك,v. 1,يهزّ، يرجّ,"shake, jolt",\r
284,Nuqsīnī,نُقْسِينِي,s. f.,ليلة أول أمس؛ أول أمس,night before last; day before yesterday,\r
284,Nān,نَان,s.,يد,hand,\r
284,nān-tet,نَانْتِت,pl.,أيدٍ,hands,\r
284,nān-tan,نَانْتَن,pl. pl.,أيدٍ,hands,\r
284,nān ráhat,نَان رَهَت,s.,باطن راحة اليد,inner palm of hand,\r
284,nān zag,نَان زَج,s.,ظهر اليد,back of hand,\r
284,nān-uχ / nántet-uχ / nánta-uχ,نَانُخ / نَنْتِتُخ / نَنْتَأُخ,adj. poss.,منتمٍ إلى اليد/الأيدي,belonging to hand/hands,\r
284,Nān,نَان,adv.,هنا، في المتناول، في المكان (الآن),"here, to hand, in place (now)",\r
284,Nīn,نِين,pron. dem.,هذا (مذكّر),this (masc.),\r
284,nīn-ī,نِينِي,pron. dem. fem.,هذه (مؤنّث),this (fem.),\r
284,nan / īnnan,نَن / إِينْنَن,pl.,هؤلاء,these,\r
285,Naynī (?),نَيْنِي,s. f.,هذا العام الحالي,this current year,\r
285,-nār,نَار,nominal suffix,لاحقة لتكوين الأسماء المجرّدة,suffix forming abstract nouns,\r
285,nārā,نَارَا,adv.,هنا، إلى هنا,"here, hither",\r
285,nīrā,نِيرَا,adv.,هناك، إلى هناك,"there, thither",\r
285,nīrī,نِيرِي,pron. pers. 3. fem. sing.,هي,she,\r
285,nir,نِر,pron. possess.,خاصّتها,her,\r
285,niruχ,نِرُخ,pron. possess.,خاصّتها (بعد الاسم),her (after noun),\r
285,Nas,نَس,rad. inus.,جذر: شخص ذكر,root: male person,ناس\r
285,nas-ūχ,نَسُوخ,adj. relat.,ذكر، مذكّر,"male, masculine",\r
285,nas-āū,نَسَاأُو,pl.,ذكور,males,\r
285,ūs-ārī,أُوسَارِي,adj. fem.,أنثى، مؤنّث,"female, feminine",\r
285,ūs-aū / ūs-ō,أُوسَأُو / أُوسُو,pl.,إناث,females,\r
285,nasāgū-r,نَسَاجُور,"denom. v. 2, IV A 3",يكون/يصبح رجوليًّا، قويًّا؛ يصبح رجلًا,"be/become manly, strong; become a man",\r
285,nasāgū-r-nā,نَسَاجُورْنَا,nom. act.,دخول الرجولة/النضج,entry into manhood/maturity,\r
285,Naseh I,نَسِه إِ,v. 1,يدير بيد منظّمة، يحفظ كلّ شيء في حالة جيّدة,"manage with ordering hand, keep everything in good condition",\r
285,nash-id,نَسْهِد,v. III A 4,يكون قد وضع كلّ شيء في حالة جيّدة,have everything put in good condition,\r
285,nash-ist,نَسْهِسْت,v. V A 2,يكون منظّمًا جيّدًا,be well ordered,\r
285,Naseh II,نَسِه إِإِ,v. 1,يتوب، يصوم,"do penance, fast",\r
285,neshā,نِسْهَا,nom.,توبة، صيام,"penance, fasting",\r
285,nīseh,نِيسِه,pl.,توبات، أصوام,"penances, fasts",\r
286,Nasalā,نَسَلَا,s.,لسان، لسان ثور (كطعام),"tongue, ox-tongue (as food)",\r
286,násal,نَسَل,pl.,ألسنة,tongues,\r
286,Nasar,نَسَر,v. 1,ينزف من الأنف,bleed from the nose,\r
286,nasárnā,نَسَرْنَا,nom. act.,نزيف الأنف,nosebleed,\r
286,nasará,نَسَرَ,s.,نزيف، دم من الأنف,"bleeding, blood from nose",\r
286,nasar-d,نَسَرْد,v. III A 3,يجعل ينزف من الأنف (بضربة إلخ),make bleed from nose (by a blow etc.),\r
286,Nīser,نِيسِر,s.,نسر كبير,great eagle,\r
286,Nāzaz,نَازَز,v. 1,يعترف,confess,\r
286,nāzáz-nā,نَازَزْنَا,nom. act.,اعتراف,confessing,\r
286,nàzazā,نَزَزَا,s.,اعتراف,confession,\r
286,nāzaz-ántā,نَازَزَنْتَا,nom. ag.,من يذهب إلى الاعتراف كثيرًا,one who goes to confession frequently,\r
286,Naž,نَ,s.,عظم,bone,\r
286,nážež,نَإِ,pl.,عظام,bones,\r
286,Jānā nāžīzāuχ,يَانَا نَاإِيزَاأُخ,nom. pr.,«الفيل العظمي»، جبال حدودية عالية شديدة الانحدار بين بوغوس وحماسين,"'the bony elephant', high steep border mountains between Bogos and Hamasen",\r
286,Našaq,نَشَق,rad. inus.,جذر: خدمة، إرسال,"root: service, sending",\r
286,nišqā,نِشْقَا,nom.,خدمة، مهمّة/إرسال,"service, mission/sending",\r
286,nīšiq,نِيشِق,pl.,خدمات، مهمّات,"services, missions",\r
286,nišqā,نِشْقَا,s.,خادم، خادم أو خادمة؛ رسول,"servant, manservant or maid; messenger",\r
286,inšāq / inšāq,إِنْشَاق / إِنْشَاق,v. 1,يرسل، يبعث,"send, dispatch",\r
286,inšāq-is,إِنْشَاقِس,v. III A 2,يكون قد أرسل,have sent,\r
286,nišger-t,نِشْجِرْت,denom. v. IV A 1,يخدم، يرافق,"serve, attend",\r
286,inšāq-s,إِنْشَاقْس,v. V A 1,يُرسَل,be sent,\r
286,inšāq-s-ih,إِنْشَاقْسِه,v. VI A 1,يتبادل الخدمات,render services to each other,\r
286,Nišīr,نِشِير,s.,سواد، لون أسود,"blackness, black colour",\r
286,nišīr luwī,نِشِير لُوِي,s.,بقرة سوداء اللون,cow of black colour,\r
286,nišīr-ūχ,نِشِيرُوخ,relat.,أسود,black,\r
286,nišīr-ārī,نِشِيرَارِي,fem.,سوداء (مؤنّث),black (fem.),\r
286,nišīr-d,نِشِيرْد,"denom. v. 1, III A 3",يُسوّد، يجعل أسود، يصبغ بالأسود,"blacken, make black, dye black",\r
286,nišīr-d-is,نِشِيرْدِس,v. III B 3,يكون قد صبغ بالأسود,have dyed black,\r
287,nišīr-ir,نِشِيرِر,v. IV A 2,يصبح أسود,become black,\r
287,nišīr-s,نِشِيرْس,v. V A 1,يُسوَّد,be blackened,\r
287,Nišwā,نِشْوَا,s.,شريط، رباط (انظر inšaw),"band, ribbon (see inšaw)",\r
287,Naṣ'ā,نَصْءَا,s.,إعفاء من الضريبة، إعفاء ضريبي,"tax remission, exemption from tax",\r
287,Nat,نَت,adv.,هنا، إلى هنا,"here, hither",\r
287,Natāb,نَتَاب,nom. pr.,قبيلة حاكمة من بني عامر في بركة,ruling tribe of the Beni-Amer in Barka,\r
287,Nataf,نَتَف,v. 1,يمزّق، يعضّ قاطعًا، يقطع,"tear, bite off, sever",\r
287,Natah,نَتَه,v.,يوسّع، يحفر (انظر latah),"widen, dig out (see latah)",\r
287,Nátik,نَتِك,pron.,إيّاهم جميعًا (حالة مفعول nāū «هم» + k),them all (object case of nāū 'they' + k),\r
287,nītik,نِيتِك,pron.,كلّ، كلّ واحد، الجميع (حالة مفعول nī «هو» + k),"each, whole, all (object case of nī 'he' + k)",\r
287,Natan,نَتَن,rad. inus.,جذر غير مستعمل,unused root,\r
287,astantan,أَسْتَنْتَن,v. 1,ينكبّ بحماس على أمر، ينظر، يتأمّل,"devote oneself eagerly to a matter, consider, ponder",\r
287,Natal,نَتَل,v. 1,يترك عادة، يتبنّى عادات أخرى، يتحوّل,"lay aside a custom, adopt other customs, transform oneself",نصل\r
287,nitīfīl y,نِتِيفِيل ي,"denom. v. 1, II 2",يتمزّق إربًا,be torn to shreds,\r
287,nitīfīl-s / nitītīl-s,نِتِيفِيلْس / نِتِيتِيلْس,"denom. v. 2, III C",يمزّق إربًا، يمزّق قطعًا صغيرة,"tear to shreds, tear into small pieces",\r
287,Naū,نَأُو,pron. pers. 3. plur.,هم,they,\r
287,Naū y,نَأُو ي,v. 1,يفرّ، يغادر على عجل,"make off, depart hastily",\r
287,Nawā y,نَوَا ي,v. 1,يكون هكذا، يكون مكوّنًا هكذا، يكون مشابهًا؛ يقول هكذا,"be so, be constituted so, be similar; say so",\r
288,Nuw / nū,نُو / نُو,s.,أدوات، خاصّة أدوات الزراعة؛ سكّة المحراث (مفرد),"implements, especially farming implements; ploughshare (sing.)",\r
288,nū-tet,نُوتِت,pl.,أدوات,implements,\r
288,Nawīt,نَوِيت,s.,جدي، عنزة صغيرة؛ حمل,"kid, young goat; lamb",\r
288,nawāyit,نَوَايِت,pl.,جداء، حملان,"kids, lambs",\r
288,Naynā y / nawāna y,نَيْنَا ي / نَوَانَ ي,denom. v. 1,يهزّ، يرجّ,"shake, jolt",\r
288,Nīyat,نِييَت,s.,مزاج، طبع، نزوة,"mood, humour, caprice",نية\r
288,nīyát-uχ,نِييَتُخ,adj.,متقلّب المزاج، نزويّ,"moody, capricious",\r
288,-r / -er / -ir,ر / إِر / إِر,suffix,لاحقة إضافة؛ لاحقة صفة ملكية؛ أداة عطف «و»؛ لاحقة فعل انعكاسي,genitive suffix; possessive adjective suffix; conjunction 'and'; reflexive verb suffix,\r
288,-rā,رَا,suffix,لاحقة مكان (هنا/هناك)؛ لاحقة اسمية تدلّ على فرد من نوع,place suffix (here/there); nominal suffix denoting individual of a kind,\r
288,Rabe'ī,رَبِءِي,s. f.,بقرة في سنتها الرابعة، بقرة عمرها ثلاث سنوات,"cow in fourth year, cow three years old",\r
288,Rabeh,رَبِه,v. 1,يكسب، يجني ربحًا؛ يكون راضيًا، يكون شبعان,"gain, draw profit; be content, be satiated",ربح\r
288,rabhenā,رَبْهِنَا,nom. act.,كسب,gaining,\r
288,rabhā,رَبْهَا,nom. abstr.,كسب، ربح,"gain, profit",\r
289,rabeh-is,رَبِهِس,v. III A 2,يمنح فائدة، يعزّز، يدفع إلى الأمام,"confer benefit, promote, further",\r
289,rabeh-ist,رَبِهِسْت,v. V A 2,يُعزَّز، يكون راضيًا,"be promoted, be satisfied",\r
289,Radā,رَدَا,s.,وردة,rose,ورد\r
289,rádīd,رَدِيد,pl.,ورود,roses,\r
289,Radab,رَدَب,v. 1,يضغط، يعرّض للخطر، يطرد، يطارد؛ يلحق هزيمة عظيمة بالعدوّ في المعركة، يهزمه/يشتّته,"press, endanger, chase away, pursue; inflict great defeat on enemy in battle, rout/disperse him",\r
289,radōb,رَدُوب,s.,هزيمة كاملة، إبادة، حمّام دم,"complete defeat, annihilation, bloodbath",\r
289,Raday,رَدَي,v. 1,يوافق، يكون راغبًا، يعطي الموافقة,"agree, be willing, give consent",\r
289,at-raday,أَتْرَدَي,caus.,يوافق، يعطي الموافقة,"agree, give consent",\r
289,at-raday-d,أَتْرَدَيْد,v. III A 3,يرضي، يحصل على الموافقة، يكسب لتنازل,"satisfy, obtain consent, win for a concession",\r
289,Ragad,رَجَد,v. 1,يذبح، يقطع الحلق,"slaughter, cut the throat",\r
289,ragadā / ragdā,رَجَدَا / رَجْدَا,nom.,ذبح,slaughtering,\r
289,ragadántā,رَجَدَنْتَا,nom. ag.,ذابح، جزّار,"slaughterer, butcher",\r
289,ragad-is,رَجَدِس,v. III A 2,يكون قد ذبح,have slaughtered,\r
289,ragas-s,رَجَسْس,v. V A 1,يُذبَح,be slaughtered,\r
289,Rogrōg y,رُجْرُوج ي,v. 1,يكون رقيقًا، حسّاسًا؛ متواضع، كئيب، يزحف بائسًا,"be tender, delicate; humble, despondent, creep along wretchedly",\r
289,Ragas,رَجَس,v. 1,يتحرّك,move,ركض\r
289,ragas-t,رَجَسْت,v. IV A 1,يتمايل ذهابًا وإيابًا من الألم/الحزن؛ يكون منفعلًا، مضطربًا,"rock oneself back and forth in pain/grief; be excited, agitated",\r
289,Rajas,رَيَس,v. 1,يكون نجسًا,be unclean,\r
289,rujūs,رُيُوس,adj.,نجس، غير طاهر,"unclean, impure",\r
289,rajas-d,رَيَسْد,v. III A 3,ينجّس، يدنّس,"make unclean, defile",\r
289,Ráhad,رَهَد,s.,راحة اليد أو باطن القدم,palm of hand or sole of foot,\r
289,arhūd,أَرْهُود,pl.,راحات، بواطن أقدام,"palms, soles",\r
289,nān ráhad,نَان رَهَد,s.,راحة اليد,palm of hand,\r
289,luk ráhad,لُك رَهَد,s.,باطن القدم,sole of foot,\r
289,Rákūā,رَكُوأَا,s.,كيس (انظر erákūā),sack (see erákūā),\r
289,Rákba,رَكْبَ,v.,يجد,find,\r
289,Rakrak,رَكْرَك,v. 1,انظر raqaq,see raqaq,\r
290,raqag / rogrōg y,رَقَج / رُجْرُوج ي,v.,يقنع شخصًا بشيء بالكلام، يقنع، يليّن بالكلام,"talk someone into something, persuade, soften by talking",\r
290,Raqaq,رَقَق,v. 1,يكون ليّنًا؛ يكون خجولًا، قلقًا، مضطربًا,"be soft; be timid, anxious, distressed",\r
290,Rōm,رُوم,nom. pr.,اليونانيون (شعب غازٍ في شرق أفريقيا),the Greeks (conquering people in East Africa),\r
290,Ramad,رَمَد,v. 1,تكون عيناه ملتهبتين، التهاب العين,"have inflamed eyes, eye inflammation",\r
290,"ramad-nā / ramdā, rumdā",رَمَدْنَا / رَمْدَا رُمْدَا,s.,التهاب العين,eye inflammation,\r
290,ramaddūta,رَمَدْدُوتَ,nom. ag.,من يعاني التهاب عين مزمن / عينين حسّاستين,one suffering chronic eye inflammation / sensitive eyes,\r
290,ramadūχ,رَمَدُوخ,relat.,يعاني التهاب العين,suffering from eye inflammation,\r
290,ramad-is,رَمَدِس,III A 2,يسبّب التهاب العين,cause eye inflammation,\r
290,ramas-s (?),رَمَسْس,V A 1,تلتهب العينان,eyes become inflamed,\r
290,ramadī,رَمَدِي,"plur. -t, indiv. -rā plur. -tat",تبن، عشب جاف (= almat),"hay, dry grass (= almat)",\r
290,ramāš,رَمَاش,s.,جمر، رماد متوهّج؛ رمل سخّنته الشمس,"embers, glowing ashes; sand heated by sun",\r
290,Rān,رَان,plur. -tet s.,1) زوج 2) خطيب، عريس,"1) husband, spouse 2) fiancé, bridegroom",\r
290,rān-ir-uχ,رَانِرُخ,adj.,منتمٍ إلى الزوج,belonging to husband,\r
290,Rērā,رِيرَا,s.,أغنية، صلاة (انظر erērā),"song, prayer (see erērā)",\r
290,Rās,رَاس,s.,عارضة في البيت، عارضة سقف,"crossbeam in house, roof beam",\r
290,Rasan,رَسَن,v. 1,يكون دافئًا، حارًّا,"be warm, hot",\r
290,rasan-nā,رَسَنْنَا,nom. act.,حرارة، دفء,"heat, warmth",\r
290,rasanā,رَسَنَا,subst.,حرارة، دفء,"heat, warmth",\r
290,rasanūχ,رَسَنُوخ,relat.,مسبّب للحرارة؛ خاصّة صداع شديد، شقيقة,"causing heat; spec. strong headache, migraine",\r
290,rasan-d,رَسَنْد,III A 3,يدفّئ، يسبّب الحرارة,"warm, cause heat",\r
291,rasan-s,رَسَنْس,V A 1,يُسخَّن,be heated,\r
291,rasansūχ,رَسَنْسُوخ,relat.,مسخَّن,heated,\r
291,Rasas,رَسَس,v. 1,يزني، يفسق,"commit adultery, fornicate",\r
291,rusis,رُسِس,adj.,شهوانيّ، فاسق,"lustful, lecherous",\r
291,Reeds (?),رِإِدْس,s.,رصاص؛ رصاصة للرماية,lead; lead bullet for shooting,\r
291,Riste,رِسْتِ,s.,ملكية موروثة,hereditary possession,\r
291,Rāti',رَاتِء,nom. pr. m.,راتي (أهراماته الثلاثة عند هشالة),Rati (his three pyramids at Haschala),\r
291,Rataq,رَتَق,v. 1,يفوز (انظر lataq),win (see lataq),\r
291,-s,س,suffix,1) لاحقة إضافة 2) لاحقة مفعول 3) لاحقة سببية 4) لاحقة مبني للمجهول,1) genitive suffix 2) object suffix 3) causative suffix 4) passive suffix,\r
291,Sa,سَ,rad. inus.,قماش، لباس (جذر),"cloth, garment (root)",\r
291,sa-s,سَس,"v. 1, III A 1",يكسو، يلبس شخصًا,"clothe, dress someone",\r
291,sasūχ,سَسُوخ,relat.,كسوة، إلباس,"clothing, dressing",\r
291,sasi-rā / tāwiṇā sasīrā,سَسِرَا / تَاوِأَا سَسِيرَا,nom.,«مُلبس القماش»: العنكبوت,'cloth-dresser': the spider,\r
291,sa-s-is,سَسِس,III B 1,يكلّف بإكساء شخص,have someone clothed,\r
291,sa-r,سَر,IV A 3,يلبس بنفسه، يرتدي لباسًا,"dress oneself, put on a garment",\r
291,sar-nā / sar-ānā,سَرْنَا / سَرَانَا,nom. act. / subst.,لباس، ملابس,"garment, clothing",\r
292,sa-r-ist,سَرِسْت,V D,يُكسى,be clothed,\r
292,saristūχ,سَرِسْتُوخ,relat.,مكسوّ,clothed,\r
292,Si-d,سِد,v. 2,يسوق (انظر sid),drive (see sid),\r
292,Sa'eb,سَءِب,s.,سبب (سبب ذبول ورقة خضراء),cause (reason a green leaf withered),\r
292,Sa'an,سَءَن,v. 1,يكون عاجزًا، عاجزًا جنسيًّا، غير قادر على الإنجاب,"be unable, impotent, incapable of procreation",\r
292,Sa'ar,سَءَر,v. 1,يعزل، يطرد؛ الاسم sa'ará / sa'rá عزل، طرد,"depose, drive out; nom. sa'ará / sa'rá deposition, expulsion",\r
292,sa'ar-is,سَءَرِس,III A 2,يكون قد طرد,have expelled,\r
292,sa'ar-s,سَءَرْس,V A 1,يُعزَل من المنصب، يُطرَد,"be deposed from office, expelled",\r
292,Si'r,سِءْر,s.,أنبوب جلدي لحفظ الماء أو الحليب,leather tube for keeping water or milk,\r
292,Sa'sa' / sasa',سَءْسَء / سَسَء,v. 1,يرقص,dance,\r
292,sa'sa'-nā,سَءْسَءْنَا,nom. act.,رقص,dancing,\r
292,sa's'ā,سَءْسْءَا,subst.,الرقص,the dance,\r
292,Sa'at,سَءَت,s.,وقت، ساعة,"time, hour",ساعة\r
292,Sab,سَب,v. 2,يطعن، يثقب، يقتل,"stab, pierce, kill",\r
292,sab-nā,سَبْنَا,nom. act.,الطعنة، الدفعة,"the stab, thrust",\r
292,sab-ānā,سَبَانَا,subst.,لدغة، رمح، رمح طويل,"sting, spear, lance",\r
292,sabūχ,سَبُوخ,relat.,طعن,stabbing,\r
292,sab-kānā,سَبْكَانَا,s.,«شجرة الطعن»، نوع من الأكاسيا,"'stab-tree', a kind of acacia",\r
292,sab-is,سَبِس,III A 2,يكون قد طعن,have stabbed,\r
293,sab-t,سَبْت,IV A 1,يطعن نفسه، يطعن حتى الموت,"stab oneself, stab to death",\r
293,sab-ist,سَبِسْت,V A 2,يُطعَن حتى الموت,be stabbed to death,\r
293,sabistūχ,سَبِسْتُوخ,relat.,مطعون، مثقوب,"stabbed, pierced",\r
293,sab-ist-iṅ,سَبِسْتِ,VI A 2,يتطاعنون,stab one another,\r
293,sabā,سَبَا,plur. saf s.,سلّة عريضة مسطّحة على شكل صحن,broad flat plate-shaped basket,\r
293,sab,سَب,v. 2,يستحضر الأرواح؛ يمدح، يمجّد,"invoke spirits; praise, glorify",\r
293,sābā,سَابَا,nom.,مدح، مجد,"praise, glory",\r
293,sābur,سَابُر,s.,كلام مدح,speech of praise,\r
293,sāb-s,سَابْس,III A 1,يكون قد مدح,have praised,\r
293,sāb-ist,سَابِسْت,V A 2,يُمدَح,be praised,\r
293,sib,سِب,rad. inus.,(جذر صيغ الوداع),(root of farewell forms),\r
293,sib-d,سِبْد,III A 3,يودّع، يصرف، يرافق إلى خارج البيت,"bid farewell, dismiss, escort out of house",\r
293,sib-d-anā,سِبْدَنَا,nom. act.,وداع، مرافقة,"farewell, escort",\r
293,sib-d-is,سِبْدِس,III A 3,يرسل بعيدًا,send away,\r
293,sib-ist,سِبِسْت,V A 2,يُصرَف / يُودَّع,be dismissed / farewelled,\r
293,sib-ist-iṅ,سِبِسْتِ,VI A 2,يتوادعون,take leave of one another,\r
293,sabab,سَبَب,s.,مناسبة، سبب,"occasion, cause",\r
293,sabit,سَبِت,s. coll.,عنب مجفّف، زبيب؛ المفرد sabībā,"dried grapes, raisins; sing. sabībā",زبيب\r
293,sabak,سَبَك,v. 1,1) ينزل من المرتفعات إلى المنخفضات/الساحل 2) يمثل أمام المحكمة 3) يعظ,1) go down from highland to lowland/coast 2) come before court 3) preach,\r
293,sabik,سَبِك,nom.,السمهار، الأرض المنخفضة,"the Samhar, lowland",\r
293,sabak-d,سَبَكْد,III A 3,يرسل شخصًا إلى السمهار,send someone to Samhar,\r
293,sabak-s,سَبَكْس,V A 1,يُستدعى أمام القاضي؛ يُوعَظ,be summoned before judge; be preached to,\r
294,sabak-s-iṅ,سَبَكْسِ,VI A 1,يستدعي بعضهم بعضًا إلى المحكمة، يتنازعون,"summon each other to court, dispute",\r
294,Sabar,سَبَر,v. Ti.,يكسر؛ صفة sibūr مكسور,break; adj. sibūr broken,\r
294,Sabār,سَبَار,s.,جوع، مجاعة (انظر safrā),"hunger, famine (see safrā)",\r
294,Sabará,سَبَرَ,plur. séfel s.,نوع من الثعابين، شبيه بالبوا، أصغر من almā,"a kind of snake, boa-like, smaller than almā",\r
294,Sabará,سَبَرَ,s.,ناي (= dyngūāsā / andīr),flute (= dyngūāsā / andīr),\r
294,Sabbarā / sabbaré,سَبْبَرَا / سَبْبَرِ,plur. -t s.,بقول: 1) حمّص / جلبان 2) نوع قريب,legume: 1) chickpea / grass pea 2) related species,\r
294,Sābra,سَابْرَ,plur. sāfel s.,بركة ماء مطر متبقٍّ,pool of leftover rainwater,\r
294,Sibti,سِبْتِ,"plur. sībet, indiv. sībti-rā plur. -tat s.",شجرة (Pircunia abyssinica، شجرة الصابون الحبشية)؛ يُستخدم دقيق ثمرها صابونًا,"tree (Pircunia abyssinica, Abyssinian soap tree); fruit flour used as soap",\r
294,Sad,سَد,v. 1,يأمل، يتوقّع,"hope, expect",\r
294,sāda (?),سَادَ,nom.,أمل,hope,\r
294,sad-is,سَدِس,III A 2,يعطي الأمل,give hope,\r
294,sad-ist,سَدِسْت,V A 2,يُؤمَل، يُتوقَّع,"be hoped for, expected",\r
294,Sid,سِد,v. 2,يطرد بعيدًا (الماشية إلخ),drive away (cattle etc.),\r
294,sid-nā,سِدْنَا,nom.,طرد بعيدًا,driving away,\r
294,sid-is,سِدِس,III A 2,يكون قد طرد بعيدًا,have driven away,\r
294,si-r,سِر,IV A 3,يبعد نفسه، ينفصل,"remove oneself, separate",\r
294,sid-ist / si-r-ist,سِدِسْت / سِرِسْت,V C 2 / V D,يُطرَد بعيدًا؛ يُفصَل,be driven away; be separated,\r
295,Sadad,سَدَد,v. 1,يضع في حرج، ضيق، قلق؛ الاسم sādad ضيق، كرب,"put in embarrassment, straits, worry; nom. sādad straits, distress",\r
295,sadad-is,سَدَدِس,III A 2,يكون قد أوقع في الضيق,have brought into distress,\r
295,sadas-s (?),سَدَسْس,V A 1,يُقهَر، يقع في الضيق، وضع يائس,"be oppressed, come into distress, desperate situation",\r
295,Sadag y,سَدَج ي,v. 1,يصبح عاجزًا جنسيًّا,become impotent,\r
295,Sadaqā,سَدَقَا,plur. sādaq s.,طاولة,table,\r
295,Sidiq,سِدِق,s.,عرق,sweat,\r
295,sidiq-d,سِدِقْد,"denom. v. 1, III A 3",يجعله يعرق,bring into sweat,\r
295,sidiq-r,سِدِقْر,IV A 3,يعرق، يتصبّب عرقًا,"sweat, perspire",\r
295,Sidamā,سِدَمَا,nom. pr.,شعب جنوب الحبشة (سيداما),a people south of Abyssinia (Sidama),\r
295,Sidar,سِدَر,s.,صدر,"breast, chest",صدر\r
295,Sidai,سِدَإِ,v. 1,يكون خفيفًا، طائشًا، خفيف العقل,"be light, frivolous, light-minded",\r
295,sidai-d,سِدَإِد,III A 3,يجعل خفيفًا/طائشًا,make light/frivolous,\r
295,sidai-s,سِدَإِس,V A 1,يُخفَّف عنه؛ يُغوى,be relieved; be seduced,\r
295,Saf / sef,سَف / سِف,s.,سيف؛ asyūf سيف، sēf-ir līēn / līēn sēfūχ غمد,"sword; asyūf sword, sēf-ir līēn / līēn sēfūχ scabbard",\r
295,Sif,سِف,s.,نبات يُعصر منه زيت عالي القيمة,plant from which highly valued oil is pressed,\r
295,Sifagūla,سِفَجُولَ,s.,منقار (الطائر),beak (of bird),\r
295,Safah,سَفَه,v. 1,ينتشر، يصبح عريضًا؛ صفة sefīh عريض,"spread out, become broad; adj. sefīh broad",\r
295,sefāh y,سِفَاه ي,denom. v. 1,يكون عريضًا,be broad,\r
296,safh-id,سَفْهِد,III A 4,ينشر، يمدّ,"spread out, stretch",\r
296,safh-ist,سَفْهِسْت,V A 2,يُنشَر,be spread out,\r
296,Saflal,سَفْلَل,v. 1,يشتاق، يتوق؛ الاسم saflalā شوق، توق,"long for, yearn; nom. saflalā longing, yearning",\r
296,saflal-t,سَفْلَلْت,IV A 1,= saflal (يشتاق),= saflal (long for),\r
296,Sefnaq,سِفْنَق,s.,إسفنج,sponge,\r
296,Safar I,سَفَر إِ,v. 1,يسافر، يتجوّل,"travel, wander",\r
296,Safar II,سَفَر إِإِ,v. 1,يعسكر؛ safar المعسكر,camp; safar the camp,\r
296,Safrā,سَفْرَا,s.,جوع، مجاعة,"hunger, famine",\r
296,safrī-t,سَفْرِيت,IV A 1,يعاني الجوع,suffer hunger,\r
296,Safat,سَفَت,v. 1,يخيط معًا، يربط,"sew together, bind",\r
296,safat-is,سَفَتِس,III A 2,يكون قد خاط,have sewn,\r
296,safas-s,سَفَسْس,V A 1,يُخاط,be sewn,\r
296,safas-s-iṅ,سَفَسْسِ,VI A 1,يصل/يربط واحدًا بآخر,join/bind one to another,\r
296,Zeq,زِق,plur. zēgāg s.,لوح الكتف؛ ظهر، عمود فقري,"shoulder blade; back, backbone",\r
296,Zegū,زِجُو,plur. zik s.,لحم؛ جسد، جثّة,"meat, flesh; body, corpse",\r
296,zegū-ūχ,زِجُوأُوخ,adj.,لحيم، بدين,"fleshy, corpulent",\r
296,Siga,سِجَ,nom. pr.,مكان وجبل جنوب غرب «عامر»,place and mountain southwest of 'Amer,\r
296,Saqūā,سَقُوأَا,num.,ثلاثة؛ saqūā-k الثلاثة جميعًا,three; saqūā-k all three,\r
297,saqūār,سَقُوأَار,fem. -ī num. ord.,ثالث؛ وأيضًا المرّة الثالثة,third; also third time,\r
297,saqūarīṅ,سَقُوأَرِي,s.,ثُلث (كسر),a third (fraction),\r
297,saqūarīṅā,سَقُوأَرِيأَا,s.,مكيال سعة معيّن,a certain measure of capacity,\r
297,saqūān,سَقُوأَان,adv.,ثلاث مرّات,thrice,\r
297,saqūātā / saqūatá,سَقُوأَاتَا / سَقُوأَتَ,num.,ثمانية؛ saqūatá-k الثمانية جميعًا,eight; saqūatá-k all eight,\r
297,saqūatār,سَقُوأَتَار,fem. -ī num. ord.,ثامن,eighth,\r
297,saqūatá-n,سَقُوأَتَن,adv.,ثماني مرّات,eight times,\r
297,saqūarāṅen / saqūā-rāṅin (?),سَقُوأَرَاإِن / سَقُوأَارَاإِن,num.,ثلاثون؛ ثمانون,thirty; eighty,\r
297,sagad,سَجَد,v. 1,يعبد، يقدّس,"worship, adore",\r
297,masgīd,مَسْجِيد,s.,معبد، مسجد,"temple, mosque",\r
297,masgīd-ūχ,مَسْجِيدُوخ,adj.,خاصّ بالمعبد/المسجد,of the temple/mosque,\r
297,sagem,سَجِم,v. 1,ينتقل من البحر/الأرض المنخفضة إلى المرتفعات (ضدّ sabak)؛ الاسم segūm مرتفعات,move from sea/lowland up to highland (opp. sabak); nom. segūm highland,\r
297,sagan,سَجَن,plur. asgān s.,نعامة (طائر),ostrich (bird),\r
297,Zagūānā,زَجُوأَانَا,"plur. zagūān, zakūān s.",باطن القدم؛ كعب؛ حافر، قدم,"sole of foot; heel; hoof, foot",\r
297,Sagar / zagar,سَجَر / زَجَر,v. 1,يخرج، يذهب، ينطلق؛ للنساء/الفتيات: يذهبن إلى الغابة لجمع الحطب,"go out, go forth, set out; of women/girls: go to forest for firewood",\r
298,sagará,سَجَرَ,nom.,حملة,expedition,\r
298,saga-s,سَجَس,III A 1,يقود/يرسل/يسوق إلى الخارج,lead/send/drive out,\r
298,sagar-s,سَجَرْس,V A 1,يُقاد إلى الخارج,be led out,\r
298,sagar-s-iṅ,سَجَرْسِ,VI A 1,ينطلق بعضهم ضدّ بعض,set out against one another,\r
298,Sagrinā,سَجْرِنَا,nom. pr.,جدّ قبيلة من التغراي,ancestor of a Tigré tribe,\r
298,Sugūirti,سُجُوإِرْتِ,plur. -t s.,بصل؛ المفرد sugūrta، sōrta,"onion; sing. sugūrta, sōrta",\r
298,"Sajá / sayyá, sayyā",سَيَ / سَيْيَ سَيْيَا,num. card.,أربعة؛ sajá-k الأربعة جميعًا,four; sajá-k all four,\r
298,sajar,سَيَر,fem. -ī num. ord.,رابع,fourth,\r
298,sajrā,سَيْرَا,s.,أربعة قطعان,four herds,\r
298,sajrīṅā,سَيْرِيأَا,s.,الجزء الرابع، ربع,"fourth part, quarter",\r
298,sassā,سَسْسَا,num. card.,تسعة؛ sāssa-n تسع مرّات,nine; sāssa-n nine times,\r
298,sāssar,سَاسْسَر,num. ord.,تاسع,ninth,\r
298,sassa-rā,سَسْسَرَا,s.,تسعة قطعان,nine herds,\r
298,saja-rāṅin,سَيَرَاإِن,num. card.,أربعون,forty,\r
298,sajū-rā,سَيُورَا,plur. sajūr s.,مكيال حبوب معيّن,a certain grain measure,\r
298,Sahā,سَهَا,nom. pr.,مكان في الحباب,place in the Habab,\r
298,Sahad,سَهَد,v. 1,يغوي، يضلّل (انظر sahat),"seduce, lead astray (see sahat)",\r
299,saxax y,سَخَخ ي,v. 1,يكون فاترًا، دافئًا؛ الاسم sexá ماء دافئ/فاتر,"be lukewarm, warm; nom. sexá warm/lukewarm water",\r
299,saxax-s,سَخَخْس,"v. 2, III A 1",يجعل فاترًا/دافئًا,make lukewarm/warm,\r
299,sahel,سَهِل,nom. pr.,أرض منخفضة، سهل، خاصّة سهل الحباب المنخفض,"lowland, plain, esp. Sahel lowland of Habab",\r
299,sahar,سَهَر,v. 1,يغضب، يمتعض؛ يقع في الحزن؛ الاسم saharā غضب، حزن,"be angry, embittered; fall into grief; nom. saharā anger, grief",\r
299,sahat,سَهَت,v. 1,يرتكب خطأ، يخطئ، يأثم,"commit a fault, err, sin",\r
299,sahatā,سَهَتَا,plur. sāhat s.,خطأ، ذنب,"error, fault",\r
299,sahatatūχ (?),سَهَتَتُوخ,relat.,من يرتكب خطأ,one who commits a fault,\r
299,sahatatāntā (?),سَهَتَتَانْتَا,nom. ag.,آثم معتاد,habitual sinner,\r
299,sahad,سَهَد,v. 1,1) يضلّل، يغوي 2) يخدع، يؤذي، يسبّب ضررًا,"1) lead astray, seduce 2) deceive, harm, cause damage",\r
299,sihīd,سِهِيد,s.,الشيطان,the devil,\r
299,sahatā,سَهَتَا,plur. sāhat s.,شجرة ذات ثمر يؤكل (Grewia ferruginea)؛ يُستخدم لحاؤها صابونًا لغسل الملابس,tree with edible fruit (Grewia ferruginea); bast used as soap for washing clothes,\r
299,sakā / saqū,سَكَا / سَقُو,v. 2,يربط، يضفر؛ الاسم sakūānā، sakūān حزام، رباط؛ عمل مضفور,"bind, plait; nom. sakūānā, sakūān strap, band; plaited work",\r
299,sika,سِكَ,s.,الماضي، الزمن السابق؛ sika ظرف: مرّة، سابقًا، منذ زمن بعيد,"past, former time; sika adv. once, formerly, long ago",\r
299,sik,سِك,suffix,لاحقة المفاعيل المتتابعة/الحصرية,suffix of consecutive/exclusive objects,\r
299,Suk / sekā,سُك / سِكَا,rad. inus.,يكون قريبًا؛ الاسم القرب,be near; s. the nearness,\r
300,suk-s,سُكْس,"v. 1, III A 1",يقرّب، يقود إلى، يقدّم، يضع أمام,"bring near, lead to, present, lay before",\r
300,suk-ūē-nā (?),سُكُوإِينَا,nom. act.,تقديم، تقدِمة,"presentation, offering",\r
300,suk-r / sukū-r,سُكْر / سُكُور,IV A 3,يقترب، يأتي قريبًا، يخطو خلف,"approach, come near, step behind",\r
300,sukū-nā,سُكُونَا,nom. act.,اقتراب,approach,\r
300,sukūr-ūχ / sukur-dārī,سُكُورُوخ / سُكُرْدَارِي,relat. / fem.,قريب,near,\r
300,sukīr y,سُكِير ي,denom. v. 1,= suk-r، يقترب,"= suk-r, approach",\r
300,Suk / sūk,سُك / سُوك,v. 2,يذبح الماشية مباشرة بعد الدفن قربانًا جنائزيًّا,slaughter cattle immediately after burial as funeral offering,\r
300,sūkā,سُوكَا,plur. sūk s.,قربان جنائزي، وليمة جنائزية,"funeral offering, funeral feast",\r
300,sūk-ārī,سُوكَارِي,relat. fem.,بقرة مذبوحة قربانًا,cow slaughtered as offering,\r
300,sūk-is,سُوكِس,III A 2,يكون قد ذبح,have slaughtered,\r
300,sūk-ist,سُوكِسْت,V A 1,يُذبَح,be slaughtered,\r
300,Sekmā,سِكْمَا,s.,حبوب شعير؛ المفرد sikīm شعير؛ sikemā جمع sekūm شعير,barley grains; sing. sikīm barley; sikemā plur. sekūm barley,\r
300,sikmānyū (?),سِكْمَانْيُو,adj.,من الشعير,of barley,\r
300,Sikān,سِكَان,plur. sekīken s.,مسكن، إقامة,"dwelling, residence",\r
300,Sakūānā,سَكُوأَانَا,s.,حزام، رباط (انظر sakā),"strap, band (see sakā)",\r
300,Sukīr y,سُكِير ي,v. 1,يتقدّم قليلًا (انظر suk),go a little forward (see suk),\r
300,"Saq / saq, zaq / saqū, sakū",سَق / سَق زَق / سَقُو سَكُو,v. 2,1) يضفر، ينسج 2) يخيط لباسًا معًا؛ الاسم saqūānā، sakūānā جمع saqūān حزام، رباط,"1) plait, weave 2) sew together a garment; nom. saqūānā, sakūānā plur. saqūān strap, band",\r
301,saq-ist,سَقِسْت,V A 2,يُضفَر، يُخاط,"be plaited, sewn",\r
301,Saqū I,سَقُو إِ,v. 1,1) يكون سمينًا 2) يكون شبعان، غنيًّا، مميّزًا، جميلًا,"1) be fat 2) be satiated, rich, distinguished, beautiful",\r
301,saqūā,سَقُوأَا,nom.,دهن، قطعة دهن، شحم، دهن خنزير,"fat, piece of fat, tallow, lard",\r
301,saqūīa-s,سَقُوإِيأَس,denom. v. 1,يُسمّن، يدهن,"make fat, grease",\r
301,saqūīa-r,سَقُوإِيأَر,IV A 3,يصبح/يكون سمينًا، يدهن نفسه,"become/be fat, grease oneself",\r
301,saqūīa-r-s,سَقُوإِيأَرْس,V D 2,يُجعَل سمينًا,be made fat,\r
301,saqū II,سَقُو إِإِ,v.,يكون منخفضًا (انظر suqūāy),be low (see suqūāy),\r
301,suqūī,سُقُوإِي,rad. inus.,عطش (جذر),thirst (root),\r
301,suqūīānā / suqūānā,سُقُوإِيأَانَا / سُقُوأَانَا,nom.,عطش,thirst,\r
301,suqūīan-t,سُقُوإِيأَنْت,"denom. v. 1, IV A 1",يكون عطشان، يعاني العطش,"be thirsty, suffer thirst",\r
301,suqūīan-tūχ,سُقُوإِيأَنْتُوخ,relat.,عطشان,thirsty,\r
301,suqūīan-t-is,سُقُوإِيأَنْتِس,IV B 1,يسبّب العطش,cause thirst,\r
301,suq / sūg,سُق / سُوج,s.,سوق، بازار,"marketplace, bazaar",\r
301,suqūā,سُقُوأَا,s.,الجانب السفلي (انظر suqūāy),underside (see suqūāy),\r
301,saqūab / sawqab,سَقُوأَب / سَوْقَب,v. 1,يبقى ساكنًا/هادئًا، يبقى مختبئًا، يختبئ,"keep still/quiet, stay hidden, hide oneself",\r
301,suqūq,سُقُوق,fem. -ī plur. -ān adj.,ممتعض، غاضب، نافر,"embittered, angry, averse",\r
302,Saqīōt,سَقِيأُوت,plur. saqīālet s.,شبكة,net,\r
302,Suqīānā,سُقِيأَانَا,s.,عطش (انظر suqūī),thirst (see suqūī),\r
302,Saqītāṅā (?),سَقِيتَاأَا,nom. pr.,1) قبيلة تغراي في بوغوس 2) ابن غبري-ترقي,1) a Tigré tribe in Bogos 2) son of Gabre-Terqe's,\r
302,Saqārā,سَقَارَا,plur. sāqal s.,عسل,honey,\r
302,Suqūīrtā,سُقُوإِيرْتَا,plur. suqūīrtī s.,سوار نسائي من جلد الفيل,armband of women made of elephant hide,\r
302,Saqūīat,سَقُوإِيأَت,s.,نوع نبات، Itibinus,"a plant species, Itibinus",\r
302,"Suqūāy / saqūāy, suqīā",سُقُوأَاي / سَقُوأَاي سُقِيأَا,s.,أرض منخفضة، منخفض، جانب سفلي، أسفل؛ saqūāy-si في الأسفل، saqūāy-l تحت,"lowland, depression, underside, below; saqūāy-si below, saqūāy-l under",\r
302,saqūī,سَقُوإِي,v.,يكون منخفضًا، وضيعًا (فقط في صيغة الوصل),"be low, lowly (only in relative)",\r
302,saqūāyūχ / suqīāyūχ (?),سَقُوأَايُوخ / سُقِيأَايُوخ,relat.,منخفض، وضيع,"low, lowly",\r
302,Sal',سَلْء,v. 1,يكسر شيئًا قطعًا صغيرة، يكسر قاطعًا,"break something into small pieces, break off",\r
302,sal'-is,سَلْءِس,III A 2,يجعل/يكون قد كسر,make/have broken,\r
302,sal'-ist,سَلْءِسْت,V A 2,يُكسَر، ينكسر (لازم),"be broken, break (intr.)",\r
302,sāle',سَالِء,plur. aslī' s.,نبات متسلّق ذو توت سامّ قليلًا، زهرة آلام,"climbing plant with slightly poisonous berries, a passiflora",\r
302,sal'ū-rā,سَلْءُورَا,"plur. sal'ū-t, sil'ū-rā plur. -t s.",مكيال حبوب معيّن، نصف sajū-rā,"a certain grain measure, 1/2 of sajū-rā",\r
302,sal'ū-r-ūχ,سَلْءُورُوخ,adj.,مكوّن لـ sal'ū-rā,making up a sal'ū-rā,\r
303,salab,سَلَب,v. 2,ينزع السلاح، يجرّد، ينهب، يسلب، يغزو؛ الاسم salabā غزو,"disarm, strip, rob, plunder, conquer; nom. salabā conquest",\r
303,salalab,سَلَلَب,II 4,يغزو واحدًا تلو الآخر,conquer one after another,\r
303,salaf,سَلَف,v. 1,يتقدّم، في رأس قافلة، يقود؛ الاسم salfā الصفّ الأوّل، الطليعة,"go ahead, at head of a train, lead; nom. salfā first line, vanguard",\r
303,salef-ūχ / salīf,سَلِفُوخ / سَلِيف,adj.,في الصفّ الأمامي؛ بطل، مقاتل طليعة,"in front row; champion, vanguard fighter",\r
303,salagūādt (?),سَلَجُوأَادْت,nom. pr.,وادٍ عند أنسابا,a wadi at Ansaba,\r
303,salh,سَلْه,v. 1,يكون كريمًا، حسن النيّة، يفضّل؛ الاسم salhā نعمة,"be gracious, well-disposed, favour; nom. salhā grace",\r
303,salh-id,سَلْهِد,III A 4,يظهر النعمة,show grace,\r
303,salhā y,سَلْهَا ي,denom. v. 1,= salh، يكون كريمًا,"= salh, be gracious",\r
303,"salaqā / salaqā, sallaqā",سَلَقَا / سَلَقَا سَلْلَقَا,plur. sēlaq s.,جعة,beer,\r
303,sallal,سَلْلَل,v. 1,يسير في تعرّجات، يصعد تلًّا متعرّجًا لتجنّب الصعود الحادّ؛ الاسم sellalā جمع sellāl طريق متعرّج,"go in windings, zigzag up a hill to avoid steep ascent; nom. sellalā plur. sellāl zigzag path",\r
303,meslāl,مِسْلَال,s.,درج، سلّم,"staircase, ladder",\r
303,Salam,سَلَم,v. 1,يحيّي، يقبّل؛ الاسم salmā قبلة، تحيّة؛ salām تحيّة؛ salām 'uē يحيّي,"greet, kiss; nom. salmā kiss, greeting; salām greeting; salām 'uē greet",سلام\r
303,salam-is,سَلَمِس,III A 2,يكون قد قبّل / حيّا,have kissed / greeted,\r
303,salam-s,سَلَمْس,V A 1,يُقبَّل,be kissed,\r
304,salam-s-iṅ,سَلَمْسِ,VI A 1,يتقابَلون بالقبل,kiss one another,\r
304,Selām,سِلَام,plur. -āt s.,سنام (الجمل إلخ),hump (of camel etc.),\r
304,Salamīn,سَلَمِين,nom. pr.,جبل جنوب غرب مغاره,mountain southwest of Magareh,\r
304,Silēn,سِلِين,plur. -te s.,حصيرة نخيل (= handakā),palm mat (= handakā),\r
304,Selāndā,سِلَانْدَا,s.,كبش، ذكر غنم,"ram, male sheep",\r
304,Sallūn,سَلْلُون,s.,الثلاثاء,Tuesday,\r
304,Selāsē,سِلَاسِي,s.,الثالوث المقدّس,Holy Trinity,\r
304,Salsalā,سَلْسَلَا,plur. sālsal s.,سلسلة؛ عصا ملتوية اصطناعيًّا,chain; artificially twisted stick,\r
304,Silēt,سِلِيت,s.,مشيمة,afterbirth,\r
304,Seltān,سِلْتَان,s.,سلطة، سلطان,"power, dominion",\r
304,Salāy y,سَلَاي ي,v. 1,يمضي ببطء، يجرّ نفسه بمشقّة,"go slowly, drag oneself laboriously",\r
304,Sam y,سَم ي,v. 1,يمشي منحنيًا، بعينين مطرقتين، يقف مذلولًا,"walk bent over, with downcast eyes, stand humiliated",\r
304,sam-s,سَمْس,"v. 2, III A 1",يضغط/يثني إلى أسفل (مثل العشب الطويل),press/bend down (e.g. tall grass),\r
304,Sēmā,سِيمَا,adv.,أبدًا، إطلاقًا,"by no means, not at all",\r
304,Sīm,سِيم,s.,زعيم، أمير (انظر sayam),"chief, prince (see sayam)",\r
304,Sam',سَمْء,v. 1,يشهد، يدلي بشهادة؛ الاسم sam'ā شهادة,"bear witness, testify; nom. sam'ā testimony",\r
304,Sambī',سَمْبِيء,adj.,مسلول (انظر sanbī),consumptive (see sanbī),\r
304,Sambī-kōdā,سَمْبِيكُودَا,nom. pr.,قرية مقابل غاجيلا,village opposite Gajīla,\r
304,Sāmbar,سَامْبَر,s.,السبت (انظر sanbar),Sabbath (see sanbar),\r
304,Sammad,سَمْمَد,v. 1,يزور؛ فقط زيارات رسمية من العريس لأقاربه قبل الزفاف,visit; only official visits of bridegroom to relatives before wedding,\r
304,Simfī,سِمْفِي,s.,حبّ الرشاد (انظر sinfī),garden cress (see sinfī),\r
304,Samfīlla,سَمْفِيلْلَ,s.,أمعاء (انظر sanfīlla),intestine (see sanfīlla),\r
304,Simgar,سِمْجَر,plur. sīmāgal / simāgal s.,نبيل (ضدّ العامّي، التغراي),"nobleman (opp. commoner, Tigré)",\r
305,Sāmhār,سَامْهَار,nom. pr.,أرض منخفضة عند البحر من زولا إلى بلاد الحباب,lowland by sea from Zula to land of Habab,\r
305,sammānā (?),سَمْمَانَا,nom. pr.,جبل غرب هضبة Magareh,mountain west of Magareh plateau,\r
305,samar,سَمَر,v. 1,حرس، راقب؛ انغلق، أُغلق؛ اسم simrā إغلاق، قفل,"guard, watch; be shut, closed; nom. simrā closure, lock",\r
305,sama-s,سَمَس,III A 1,أغلق، أقفل، حفظ، حرس,"shut, close, keep, guard",\r
305,samar-s,سَمَرْس,V A 1,أُغلق، حُفظ,"be closed, kept",\r
305,sammar,سَمْمَر,v. 1,ابتهج بشخص؛ انضمّ إلى شخص / التحق به,take pleasure in someone; join/attach oneself to someone,\r
305,semār,سِمَار,v. 1,خجل؛ اسم semrā خجل، حياء,"be ashamed; nom. semrā shame, sense of shame",\r
305,semtraqūχ (?),سِمْتْرَقُوخ,relat. neg.,عديم الحياء,shameless,\r
305,semā-s,سِمَاس,III A 1,أخجل شخصًا,shame someone,\r
305,semar-s,سِمَرْس,V A 1,أُخجل,be shamed,\r
305,semar-s-iṅ,سِمَرْسِ,VI A 1,أخجل بعضهم بعضًا,shame one another,\r
305,Sīmīr,سِيمِير,plur. selām s.,بطانية صوفية كبيرة، قماش، عباءة (= sefāt),"large woollen blanket, cloth, mantle (= sefāt)",\r
305,Sīmīt / simīt,سِيمِيت / سِمِيت,s.,جانب,side,\r
305,Samatar,سَمَتَر,v. 1,قطع، ختن؛ اسم فعل samatīr-nā؛ اسم فاعل samatarāntā خاتن,"cut off, circumcise; nom. act. samatīr-nā; nom. ag. samatarāntā circumciser",\r
305,samatīrā,سَمَتِيرَا,subst.,1) ختان 2) قلفة,1) circumcision 2) foreskin,\r
306,samatar-is,سَمَتَرِس,III A 2,جعل يُختن,have circumcised,\r
306,samatar-s,سَمَتَرْس,V A 1,خُتن,be circumcised,\r
306,samatarūχ,سَمَتَرُوخ,relat.,مختون؛ نفي samatarsaūχ غير مختون,circumcised; neg. samatarsaūχ uncircumcised,\r
306,Zamaw,زَمَو,v.,زنى؛ zamāwī فاسق، zemīt زنا,"fornicate; zamāwī lecherous, zemīt fornication",\r
306,Samawā,سَمَوَا,plur. samawā s.,خفاش,bat,\r
306,Samūy / samūy,سَمُوي / سَمُوي,s.,حوض ماء بجانب صهريج لسقي الماشية,water basin beside cistern for watering cattle,\r
306,Sanā,سَنَا,s.,شبه، صورة، نوع، كيفية؛ مثل، كـ؛ أيضًا صيغة تصغير,"likeness, image, kind, manner; like, as; also diminutive formation",\r
306,sanā y,سَنَا ي,denom. v. 1,شابه، كان مثل,"resemble, be like",\r
306,Sanō,سَنُو,s.,الاثنين,Monday,\r
306,Zānā,زَانَا,plur. zān s.,1) حدبة، أحدب؛ صفة zānūχ أحدب 2) حدبة دهنية، لحم الحدبة,"1) hump, hunchback; adj. zānūχ hunchbacked 2) fat hump, hump flesh",\r
306,Zanī,زَنِي,adv.,جيد، صحيح (ظرفيًا فقط، مثل kēr),"good, right (only adverbial, like kēr)",\r
306,Senā / sinā,سِنَا / سِنَا,s. collect.,زبدة طازجة جديدة؛ senā fin كرة زبدة,fresh new butter; senā fin butter ball,\r
306,sentūχ,سِنْتُوخ,adj.,زبدي / من الزبدة,buttery / of butter,\r
306,Sinā,سِنَا,s.,زمن ماضٍ، أبدية؛ لحظة، ثانية؛ جمع sin زمن,"past time, eternity; moment, second; plur. sin time",\r
306,sinūχ,سِنُوخ,adj.,زمني / من الزمن,of time / temporal,\r
306,Sanbī,سَنْبِي,plur. sānīfīf s.,مصدور (شخص),consumptive (person),\r
307,[continued from previous page],تشُنْتِنُإِد فْرُم پْرِڤُِوْس پَجِ,s.,رئة,lung,\r
307,sunbū',سُنْبُوء,adj.,مصدور؛ مصاب بمرض الرئة,consumptive; suffering from lung disease,\r
307,"sánbar, sámbar (plur. sanä́bet)",سَنْبَر سَمْبَر,s.,السبت,Sabbath,سبت\r
307,sánbar šugáuχ,سَنْبَر شُجَأُخ,s. compound,السبت الصغير، أي يوم السبت,"the small Sabbath, i.e. Saturday",\r
307,sánbar qaddáuχ,سَنْبَر قَدْدَأُخ,s. compound,السبت الكبير، أي يوم الأحد,"the great Sabbath, i.e. Sunday",\r
307,šandúq,شَنْدُق,s.,صندوق، علبة، حقيبة / حقيبة سفر (من العربية),"chest, box, trunk / suitcase (from Arabic)",\r
307,šinfi (plur. senáfe),شِنْفِ,s.,رشاد الحديقة (Lepidium sativum L.),garden cress (Lepidium sativum L.),حلف\r
307,šanfillā,شَنْفِلْلَا,s.,أمعاء؛ اسم الأمعاء الدقيقة,intestine; name of the small intestines,\r
307,šinfitfít y,شِنْفِتْفِت ي,v. 1,القلق بشدة على طفل؛ دلّله، أفسده بالدلال,"to be anxiously concerned for a child; pamper, spoil it",\r
307,zangádā (plur. zangād),زَنْجَدَا,s.,نوع معين من الحبوب (Eleusine multiflora),a certain kind of grain (Eleusine multiflora),\r
307,zingiríz,زِنْجِرِز,s.,تبغ فاخر,fine tobacco,\r
307,sanh,سَنْه,v. 1,أرجح الرمح، اليدين أثناء المشي، عصا، إلخ,"to swing the lance, hands while walking, a stick, etc.",\r
307,senhát,سِنْهَت,nom. pr.,اسم أرض Bogos,name of the Bogos land,صلح\r
307,sunkǔ,سُنْكُ,v. 2,ضفر، جدل,"to braid, plait",\r
307,sǔnkǔá (plur. sunkǔe),سُنْكُأَ,s.,ضفيرة؛ حبل مصنوع من لحاء الباوباب,braid; cord made from adansonia (baobab) bast,\r
307,"sunkǔí-uχ (fem. -rī, plur. -û)",سُنْكُإِأُخ,adj.,مضفور / مجدول,braided / plaited,\r
307,sánkruχ,سَنْكْرُخ,nom. pr.,جبل جنوب شرق 'Amer,a mountain southeast of 'Amer,\r
307,sånkǔǎtá (plur. sånkǔǎt),سْنْكُتَ,s.,فأس، بلطة، معزقة,"axe, hatchet, hoe",\r
307,sankǔǎtí kánā,سَنْكُتِ كَنَا,s. compound,مقبض الفأس,axe handle,\r
308,Zanqī / sanqī,زَنْقِي / سَنْقِي,plur. zūnuq s.,كبد,liver,\r
308,Sināqnāq y,سِنَاقْنَاق ي,v. 1,عوى، بكى، ناح,"howl, weep, lament",\r
308,Zānzā,زَانْزَا,"plur. zānzī, nebenf. sānkūtā s.",نوع من النمل الأسود ذي العضة القوية؛ أرضة,kind of black ants with strong bite; termites,\r
308,Zinzā,زِنْزَا,plur. zinzī s.,نوع شجرة (Boscia reticulata),a tree species (Boscia reticulata),\r
308,Zinzā'ū,زِنْزَاءُو,plur. zinzī-t s.,خبز,bread,\r
308,Sah,سَه,v. 2,1) بقي، ظلّ 2) وُجد، كان؛ فعل مساعد للاستمرار / الماضي التام,"1) stay, remain 2) have existed, been; auxiliary for durative/pluperfect",\r
308,Sīh I,سِيه إِ,plur. sīāh s.,الجزء الخلفي من الساق من الورك إلى أسفل,back part of leg from hip down,\r
308,Sīh II,سِيه إِإِ,postp.,لعلامة المقارنة,for comparative marking,\r
308,Sīh I,سِيه إِ,plur. suūh s.,اسم,name,\r
308,Sīh II,سِيه إِإِ,v. 1,ابتلع، ازدرد,"swallow, gulp down",\r
308,suūhūχ,سُأُوهُوخ,II 1,ابتلع بشراهة، على عجل,"greedily, hastily swallow",\r
308,suūhūχ-s,سُأُوهُوخْس,"v. 2, III C α",= suūhūχ، ابتلع بشراهة,"= suūhūχ, swallow greedily",\r
308,suūh-ist,سُأُوهِسْت,V A 2,ابُتلع,be swallowed,\r
308,Suhdārā,سُهْدَارَا,plur. suhdār s.,شجرة ذات ثمرة صالحة للأكل مثل الزعرور,tree with edible fruit like medlar,\r
309,"syhūt, syhīt",سْيْهُوت سْيْهِيت,v. 1,كان بعيدًا، نائيًا؛ بقي في البعد,"be far, distant, away; stay in the distance",\r
309,"syhūt-ux, syhīt-ux",سْيْهُوتُخ سْيْهِيتُخ,adj.,منتمٍ إلى البعد، ساكن بعيدًا,"belonging to the distance, dwelling far away",\r
309,syht-is,سْيْهْتِس,v. III A 2,أبعد، أزال,"remove, take away",\r
309,syht-id,سْيْهْتِد,v. III A 4,أزال (مثل الخطايا),remove (e.g. sins),\r
309,syht-id-is,سْيْهْتِدِس,v. III B 4,جعل يُزال,have removed,\r
309,syht-it,سْيْهْتِت,v. IV A 2,انسحب، ابتعد,"withdraw, go far away",\r
309,syht-it-nā,سْيْهْتِتْنَا,s.,إزالة، رحيل,"removal, departure",\r
309,syht-ist,سْيْهْتِسْت,v. V A 2,سُحب / حُمل إلى البعد,be dragged/carried off into the distance,\r
309,šar I,شَر إِ,v. 1,لبس؛ انظر sa,dress oneself; see sa,\r
309,šar II,شَر إِإِ,v. 1,1) كان أحمر؛ 2) كان جميلًا، عزيزًا، متميزًا، نبيلًا,"1) be red; 2) be beautiful, dear, distinguished, noble",\r
309,sarādux,سَرَادُخ,adj.,أحمر,red,\r
309,šar-s,شَرْس,v. III A 1,حمّر، صبغ بالأحمر,"redden, dye red",\r
309,šar-er,شَرِر,v. IV A 2,احمرّ,become red,\r
309,šar-er-ā,شَرِرَا,s.,لون أحمر,red colour,\r
309,šir I,شِر إِ,v. 2,فصل؛ انظر sid,separate; see sid,\r
309,šir II,شِر إِإِ,v. 2,حملت,be pregnant,\r
309,šir-dī (plur. šurū),شِرْدِي,adj. fem.,حامل,pregnant,\r
309,šir-is,شِرِس,v. V A 2,أصبحت حاملًا,become pregnant,\r
309,šir III,شِر إِإِإِ,v. 2,بكى، ذرف الدموع,"weep, shed tears",\r
309,širnā,شِرْنَا,s.,بكاء,weeping,\r
309,šir-s,شِرْس,v. III A 1,أبكى,make weep,\r
309,šir-ist,شِرِسْت,v. V A 2,بُكي عليه,be wept for,\r
309,žir (plur. žilā),إِر,s.,جذر,root,\r
309,žārā (plur. žār),أَارَا,s.,سنبلة حبوب (تابع ص.310),ear of grain (continued p.310),\r
310,žārā,أَارَا,s.,سنبلة حبوب، لم تنضج تمامًا بعد,"ear of grain, not yet fully ripe",\r
310,žār-it,أَارِت,v. IV A 2,قارب النضج (سنابل الحبوب),come soon to ripeness (grain ears),\r
310,sīrrī,سِيرْرِي,s.,لباس ساق للرجال، مثل سروال سباحة,"men's leg garment, like swimming trunks",\r
310,zar',زَرْء,v. 1,حرّم، أعلن مخالفًا للعرف,"forbid, declare contrary to custom",\r
310,zerē,زِرِي,s.,فعل محرّم، مخالف للعرف والحق,"act forbidden, contrary to custom and right",\r
310,zer'āt,زِرْءَات,s.,وصية / أمر,commandment,\r
310,serbā (plur. širīb),سِرْبَا,s.,قسم، عهد / تحالف مهيب,"oath, solemn covenant/alliance",\r
310,šarad,شَرَد,v. 1,تنبأ، قرأ الطالع (بالأصداف / الحجارة),"prophesy, tell fortunes (by shells/stones)",\r
310,šerdā,شِرْدَا,s.,نبوءة,prophecy,\r
310,šarad-āntā,شَرَدَانْتَا,s.,عرّافة (امرأة),fortune-teller (woman),\r
310,šarad-is,شَرَدِس,v. III A 2,جعل يُقرأ طالعه,have fortune told,\r
310,šarad-s (šarašt),شَرَدْس,v. V A 1,تُنبئ به,be prophesied,\r
310,šārda (plur. šārdet),شَارْدَ,s.,موسى حلاقة,razor,\r
310,zarīf (plur. -at),زَرِيف,s.,زرافة,giraffe,\r
310,šarfā,شَرْفَا,s.,جوع,hunger,\r
310,šarfīt,شَرْفِيت,"v. denom. 1, IV A 2",جوع، أصبح جائعًا,"hunger, become hungry",\r
310,"šargā, šargō",شَرْجَا شَرْجُو,s.,زينة، مجوهرات,"ornament, jewellery",\r
310,"širgūā, šurgī",شِرْجُوأَا شُرْجِي,s.,عروس,bride,\r
310,šargā yī,شَرْجَا يِي,v. denom. 1,زيّن,adorn,\r
310,šargā-s,شَرْجَاس,v. V A 1,تزيّن,adorn oneself,\r
310,šargawā,شَرْجَوَا,s.,تزيين,adornment,\r
310,širg y,شِرْج ي,v. 1,خطا خطوة، مشى بخطى واسعة,"take a step, stride",\r
310,šaragalā (plur. šaragalīl),شَرَجَلَا,s.,عربة,"wagon, cart",\r
310,zerkā (plur. zerāk),زِرْكَا,s.,حزام حذاء، سير جلدي,"shoe-strap, thong",\r
311,šaraq,شَرَق,v. 1,سرق,steal,سرق\r
311,šarāq-nā,شَرَاقْنَا,s.,سرقة (فعل),"stealing, theft (act)",\r
311,šaraqāntā,شَرَقَانْتَا,s.,سارق,thief,\r
311,"šaraqā, šerqā",شَرَقَا شِرْقَا,s.,سرقة,theft,\r
311,šaraq-is,شَرَقِس,v. III A 2,جعل يُسرق، أمر بالسرقة,"have stolen, order to steal",\r
311,šaraq-s,شَرَقْس,v. V A 1,سُرق,be stolen,\r
311,šaraqādux,شَرَقَادُخ,adj.,مسروق,stolen,\r
311,ta-šāraq,تَشَارَق,v. refl.,تسلل للسرقة، انسلّ كسارق,"sneak in to steal, slip in as a thief",\r
311,šarāmbā,شَرَامْبَا,n. pr. m.,«الجبل الأحمر» (اسم علم),'Red Mountain' (proper name),\r
311,šarinā (plur. šarīn),شَرِنَا,s.,نوع شجرة، كاسيا,"tree species, cassia",سليخة\r
311,"šarirō (plur. -t, indiv. -rā plur. -tat)",شَرِرُو,s.,عنكبوت,spider,\r
311,širyā,شِرْيَا,s.,أول حليب لزج غير صالح للأكل قبل الولادة / بعدها، لبأ,"first slimy inedible milk before/after birth, colostrum",\r
311,šas,شَس,"v. 1, III A 1",لبس، كسا؛ انظر sa,"dress, clothe; see sa",\r
311,šasā-rā,شَسَارَا,s.,عنكبوت,spider,\r
311,šās (plur. -at),شَاس,s.,جدار جبلي، سلسلة جبلية,"mountain wall, ridge",\r
311,šāsā-hadīmā,شَاسَاهَدِيمَا,s.,نوع نبات، Barleria diacantha,"plant species, Barleria diacantha",\r
311,šūsā,شُوسَا,n. pr. fem.,شوشا (لقب تشريفي للأسد في الحكاية),Susa (honorific title of lion in fable),\r
311,šasa',شَسَء,v. 1,رقص؛ انظر sa'sa',dance; see sa'sa',\r
311,šisk,شِسْك,v. 1,سلخ الجلد، سلخ,"strip off the skin, flay",\r
311,šisk-is,شِسْكِس,v. III A 2,جعل يُسلخ,have flayed,\r
311,šisk-ist,شِسْكِسْت,v. V A 2,سُلخ,be flayed,\r
311,šassā,شَسْسَا,num. card.,تسعة,nine,\r
311,šasīm,شَسِيم,s.,صندوق كنز، كنز,"treasure chest, treasure",\r
311,"šat, zēt, zayt",شَت زِيت زَيْت,s.,زيت زيتون، زيت,"olive oil, oil",زيت\r
311,šutyū (?),شُتْيُو,nom. pr.,جبل شرق Hagar,mountain east of Hagar,\r
311,šōtal (plur. šawātil),شُوتَل,s.,خنجر، سكين ذبح كبيرة منحنية (تابع ص.312),"dagger, large curved slaughter knife (continued p.312)",\r
312,šōtal,شُوتَل,s.,خنجر، سكين كبيرة منحنية للذبح,"dagger, large curved knife for slaughtering",\r
312,šat y,شَت ي,v. 1,هدأ، خمد (العاصفة),"become calm, subside (storm)",\r
312,šetān,شِتَان,s.,الشيطان؛ انظر šaytān,the devil; see šaytān,\r
312,šatar,شَتَر,v. 1,غطى، حجب؛ اختبأ، سكن، صمت,"cover, veil; hide oneself, be still, be silent",ستر\r
312,mištir,مِشْتِر,s.,سرّ,secret,\r
312,šatar-d,شَتَرْد,v. III A 3,غطى، أخفى، لم يدع يصبح علنيًا,"cover, hide, not let become public",\r
312,šatar-s,شَتَرْس,v. V A 1,غُطي، أُخفي,"be covered, hidden",\r
312,zetrā (plur. ziter),زِتْرَا,s.,ظبي قزم، Cephalophus,"dwarf antelope, Cephalophus",\r
312,šuw,شُو,v. 1,سرق,steal,\r
312,šū-nā,شُونَا,s.,سرقة,stealing,\r
312,šuw-ānā,شُوَانَا,s.,سرقة,theft,\r
312,šuwān (plur. šukūān),شُوَان,s.,سارق,thief,\r
312,šuwān-ux,شُوَانُخ,adj.,عاشق سرّي,secret lover,\r
312,šū-s,شُوس,v. III A 1,قاد إلى السرقة,lead into stealing,\r
312,šū-ist,شُوإِسْت,v. V A 2,سُرق,be stolen,\r
312,zuwā (plur. zū),زُوَا,s.,مطر,rain,\r
312,zawāb,زَوَاب,s.,صدقة,alms,ثواب\r
312,zawād,زَوَاد,s.,تاج، إكليل,"crown, diadem",\r
313,šaūh,شَأُوه,v. 1,وجده لذيذًا، اشتهى الطعام,"find tasty, have appetite",\r
313,šaūh-is,شَأُوهِس,v. III A 2,أعطى شهية,give appetite,\r
313,šaūh-ist,شَأُوهِسْت,v. V A 2,اكتسب شهية,get appetite,\r
313,šawak,شَوَك,v. 1,نظّف الأسنان,clean the teeth,\r
313,meswāk,مِسْوَاك,s.,فرشاة أسنان / مسواك,toothbrush,\r
313,zayā,زَيَا,s.,لثة,gums,\r
313,šiyakī (plur. šiyāyik),شِيَكِي,s.,حفرة ماء، صهريج,"water hole, cistern",\r
313,šayam,شَيَم,v. 1,جعله موظفًا رسميًا / أميرًا,make an official/prince,\r
313,šim (plur. šim-tet),شِم,s.,ملك، أمير، شيخ,"king, prince, sheikh",\r
313,šimar,شِمَر,s.,منصب، وظيفة شيخ / أمير,"office, position of sheikh/prince",\r
313,šayam-s,شَيَمْس,v. V A 1,نُصّب في منصب,be installed in an office,\r
313,zayt,زَيْت,s.,زيت؛ انظر zat,oil; see zat,\r
313,"šaytān, šetān (plur. šatān, -at)",شَيْتَان شِتَان,s.,الشيطان,the devil,\r
313,šād-zagā,شَادْزَجَا,s.,«المدينة البيضاء»، عاصمة Hamasen (اسم علم),"'white city', capital of Hamasen (proper name)",\r
313,šābir (plur. ašbir),شَابِر,s.,نوع نبات («بصل الضبع»),plant species ('hyena onion'),\r
313,šādiq,شَادِق,adj.,عادل، صالح؛ انظر cādiq,"just, righteous; see cādiq",\r
313,šāgir (?),شَاجِر,nom. pr. loci,مكان في Hamasen,place in Hamasen,\r
313,"šahaf, cahaf",شَهَف تشَهَف,v. 1,كتب (نادر),write (rare),\r
313,machāf,مَتشْهَاف,s.,كتاب,book,\r
313,šelālē,شِلَالِي,nom. pr. loci,عاصمة Dschufa؛ انظر calal,capital of Dschufa; see calal,\r
314,šalay,شَلَي,v.,صلى؛ انظر calay,pray; see calay,\r
314,žušū y,أُشُو ي,v.,طقطق بلسانه علامة على الرفض / الاستنكار,click tongue as sign of refusal/disapproval,\r
314,šucū',شُتشُوء,s.,كوب، كأس,"cup, chalice",\r
314,šū,شُو,pron. stem,نفس (نفسي، نفسك، نفسه إلخ)؛ تبادلي,"self (myself, yourself, himself etc.); reciprocal",\r
314,šā'bar (plur. aš'ūb),شَاءْبَر,s.,براري، سهل عشبي,"prairie, grassy plain",\r
314,šā'd,شَاءْد,v. 1,ضرب؛ انظر šāqed,strike; see šāqed,\r
314,"šā'lot, šā'lot (?)",شَاءْلُت شَاءْلُت,s.,عنب؛ عنقود عنب,grape; bunch of grapes,\r
314,"šab, šib",شَب شِب,v. 2,خرج في غارة (فرقة),go out on a raid (troop),\r
314,šābā,شَابَا,s.,غارة، حملة حربية,"raid, war expedition",\r
314,"šāf, šīf (plur. šīfā)",شَاف شِيف,s.,غارة، حرب,"raid, war",\r
314,šib-ā-nā,شِبَانَا,s.,نهب، حياة اللصوصية,"robbery, robber life",\r
314,šib-ist,شِبِسْت,v. V A 2,نُهب، أُسر كغنيمة,"be robbed, captured as booty",\r
314,"šab, šabb",شَب شَبْب,s. collect.,حليب,milk,\r
314,šabb bāqux,شَبْب بَاقُخ,s.,حليب حامض,sour milk,\r
315,šabb krītuχ (?),شَبْب كْرِيتُخ,s.,«حليب الحجر»، حليب غُلي بحجارة متوهجة,"'stone milk', milk boiled by glowing stones",\r
315,šabb wašāqux,شَبْب وَشَاقُخ,s.,حليب بقرة,cow's milk,\r
315,šab istā,شَب إِسْتَا,s.,قطرات حليب,milk drops,\r
315,"šib, šeb",شِب شِب,v. 1,عدّ، حسب,"count, reckon, calculate",\r
315,šibāntā,شِبَانْتَا,s.,حاسب، عدّاد,"calculator, reckoner",\r
315,šib-nā,شِبْنَا,s.,عدّ / حساب,counting,\r
315,šibā (plur. šīf),شِبَا,s.,1) عدد؛ 2) مرة (مرات)، مناسبة,"1) number; 2) time(s), occasion",\r
315,šib-is,شِبِس,v. III A 2,جعل يُعدّ، قيّم,"have counted, appraised",\r
315,šib-s-is,شِبْسِس,v. III B 1,جعل شخصًا يعدّ,have someone count,\r
315,šib-ir,شِبِر,v. IV A 4,عدّ نفسه ضمن، حسب لنفسه,"count oneself in, reckon for oneself",\r
315,šib-ist,شِبِسْت,v. V A 2,عُدّ، حُسب,"be counted, calculated",\r
315,šāblib (plur. šabāyib),شَابْلِب,s.,خصلة شعر ذيل، شعر ذيل حصان,"tuft of tail hair, horse tail hair",\r
315,šebbā (plur. šibik),شِبْبَا,s.,شعر؛ رموش,hair; eyelashes,\r
315,šabalā,شَبَلَا,s.,زمن الأشهر الثلاثة Fajigā وGumbōt وMika'el,"time of the three months Fajigā, Gumbōt and Mika'el",\r
316,"šibilō, ašibilō (plur. ašābbel, indiv. šibilō-rā)",شِبِلُو أَشِبِلُو,s.,أمعاء دقيقة؛ سجق من الأمعاء الدقيقة,small intestines; sausage of small intestines,\r
316,šablak,شَبْلَك,v. 1,ربط، جدل، قيّد، أمسك في شرك؛ حزّم,"bind, plait, fetter, catch in snare; gird",\r
316,šablak-is,شَبْلَكِس,v. III A 2,جعل يُحزّم,have girded,\r
316,šablak-s,شَبْلَكْس,v. V A 1,حُزّم,be girded,\r
316,šābar,شَابَر,v. 1,ارتشف، شرب قليلًا من إناء قبل تقديمه للضيف,"sip, drink a little from vessel before handing to guest",شرب\r
316,šābar-is,شَابَرِس,v. III A 2,جعل الضيف يرتشف شرابًا قبل تقديمه,have guest sip drink before presenting it,\r
316,šābar-s,شَابَرْس,v. V A 1,ارتُشف (من المضيف),be sipped (by host),\r
316,šīber (plur. šīfet),شِيبِر,s.,حزام جلدي,leather strap,\r
316,šebār (plur. šebāt),شِبَار,s.,رماد؛ غبار,ash; dust,\r
316,"šibbār, šibār, šibārīr",شِبْبَار شِبَار شِبَارِير,s.,أنبوب زبدة، خرطوم جلدي لحفظ الزبدة,"butter tube, leather hose for keeping butter",\r
316,šaberig (?),شَبِرِج,s.,عاصفة رعدية,thunderstorm,\r
316,šibrār,شِبْرَار,s.,كيس جلدي؛ انظر šibbār,leather sack; see šibbār,\r
316,šabutā (plur. šābut),شَبُتَا,s.,نوع شجرة، Canthium Schimperianum,"tree species, Canthium Schimperianum",\r
316,šabōt,شَبُوت,nom. pr. loci,الجزء الجنوبي من Magareh؛ قبيلة هناك,southern part of Magareh; tribe there,\r
316,šabātat,شَبَاتَت,s.,كيس جلدي كبير للحبوب,large leather grain sack,\r
316,"šabaṭ, šabbāṭ",شَبَط شَبْبَاط,v. 1,كان ضيقًا,"be narrow, tight",\r
316,šebuw-ā,شِبُوَا,s.,ممر ضيق، مضيق,"narrow pass, defile",\r
317,šabbaṭ-d,شَبْبَطْد,v. III A 3,ضيّق، حصر,"narrow, constrict",\r
317,šabbaṭ-s,شَبْبَطْس,v. V A 1,ضُيّق، حُصر,"be narrowed, constricted",\r
317,šadaf,شَدَف,v. 1,سقط في هاوية,fall into an abyss,\r
317,šadif,شَدِف,s.,هاوية، عمق,"abyss, depth",\r
317,šāfa (plur. šāf),شَافَ,s.,صنادل,sandals,\r
317,šafaq,شَفَق,v. 1,كان ودودًا، مخلصًا,"be well-disposed, devoted",شفق\r
317,"šafāq, šefāq",شَفَاق شِفَاق,s.,مودة، تعاطف، شفقة,"affection, sympathy, pity",\r
317,"šefāt (plur. šefīf, ašfāt)",شِفَات,s.,قماش صوفي، نوع أخشن / عادي,"woollen cloth, coarser/ordinary kind",\r
317,"šafat, šafat",شَفَت شَفَت,v. 1,كان ناسيًا للواجب، مرتدًا، قاسيًا، خشنًا,"be duty-forgetting, renegade, hard, rough",\r
317,šaftā,شَفْتَا,s.,تمرد,rebellion,\r
317,šaftādux,شَفْتَادُخ,s.,متمرد,rebel,\r
317,"šāg, šīg",شَاج شِيج,v. 2,بال، تبوّل,"urinate, make water",\r
317,"šāy, šīy",شَاي شِيي,s.,بول,urine,\r
317,šāg-mišā,شَاجْمِشَا,s.,سيلان,gonorrhoea,\r
317,šāg rākiā,شَاج رَاكِأَا,s.,مبولة (إناء منسوج للتبول),chamber pot (woven vessel for urinating),\r
317,šīg y,شِيج ي,v. 1,ازداد، كان غنيًا / وفيرًا، تدفق بغزارة,"increase, be rich/abundant, flow richly",\r
317,šīg-s,شِيجْس,"v. 2, III A 1",كال بغزارة، تبرع,"measure out richly, donate",\r
317,"šug, šuġ",شُج شُغ,v. 1,كان صغيرًا، رقيقًا، شابًا؛ كان قليلًا، تافهًا,"be small, tender, young; be little, insignificant",\r
317,šug-ux (fem. -rārī plur. -aū),شُجُخ,adj.,صغير، أصغر، الأصغر,"small, younger, youngest",\r
318,šāqed,شَاقِد,v. 1,ضرب؛ انظر šāqed,strike; see šāqed,\r
318,"šagar, šegar",شَجَر شِجَر,v. 1,كان جميلًا,be beautiful,\r
318,šegār,شِجَار,s.,جمال,beauty,\r
318,šegār-ux (fem. -dī plur. -ā),شِجَارُخ,adj.,جميل,beautiful,\r
318,šegār-d,شِجَارْد,"v. denom. 1, III A 1",جمّل,beautify,\r
318,šegār-d-is,شِجَارْدِس,v. III B 1,جعل يُجمّل,have beautified,\r
318,šegār-t,شِجَارْت,v. IV A 1,أصبح جميلًا,become beautiful,\r
318,šegār-s,شِجَارْس,v. V A 1,جُمّل,be beautified,\r
318,šāgūer (?),شَاجُوإِر,v. 1,كان أشعر,be hairy,شعر\r
318,šāgūr-dux,شَاجُورْدُخ,adj.,أشعر,hairy,\r
318,šugūr,شُجُور,s.,شعر,hair,\r
318,šagdāsā,شَجْدَاسَا,s.,بيت صغير، كوخ,"small house, hut",\r
318,"šah, šax y",شَه شَخ ي,v. 1,خشخش، صلصل من حركة الجسم,"rattle, clink from body movement",\r
318,"šīh, šīh",شِيه شِيه,num. card.,ألف,thousand,\r
318,šīhld (?),شِيهْلْد,s.,الشيطان؛ انظر sahat,the devil; see sahat,\r
318,šahag,شَهَج,v. 1,زحف، زلق قدميه، جرّ نفسه على مؤخرته (الأطفال),"crawl, slide feet, shuffle on buttocks (children)",\r
318,šahal,شَهَل,rad. inus.,انظر salh,see salh,\r
318,ta-šāhal,تَشَاهَل,v. refl.,شعر بالشفقة، التعاطف,"feel pity, compassion",\r
318,tašāhalāntā,تَشَاهَلَانْتَا,s.,شخص شفوق,compassionate person,\r
318,šāhdāy,شَاهْدَاي,nom. pr. m.,اسم علم (رجل),proper name (man),\r
318,šak I,شَك إِ,v. 1,1) تسلق؛ 2) خطا في الماء، خاض,"1) climb up; 2) step into water, wade",\r
318,šak II,شَك إِإِ,v. 1,كان سائلًا، تدفق,"be liquid, flow",\r
319,šak-id,شَكِد,v. III A 4,جعله سائلًا، أذاب,"make liquid, melt",\r
319,šak-ir,شَكِر,v. IV A 4,أصبح سائلًا، ذاب,"become liquid, melt",\r
319,šakīrādux,شَكِيرَادُخ,adj.,زبدة ذائبة، مذابة,"melted, dissolved butter",\r
319,šak-ist,شَكِسْت,v. V A 2,أُذيب,be melted,\r
319,"šākā, šēkā (plur. šak)",شَاكَا شِيكَا,s.,سهل، براري,"plain, steppe",\r
319,"šekā, šīkā",شِكَا شِيكَا,num. card.,عشرة,ten,\r
319,šik-šikā,شِكْشِكَا,num.,عشرة لكل، بالعشرات,"ten each, by tens",\r
319,šikār,شِكَار,num. ord.,عاشر,tenth,\r
319,šikān,شِكَان,adv.,عشر مرات,ten times,\r
319,šikā lāxu,شِكَا لَاخُ,num.,أحد عشر,eleven,\r
319,šikā lañā,شِكَا لَنيَا,num.,اثنا عشر,twelve,\r
319,šikā saġūā,شِكَا سَغُوأَا,num.,ثلاثة عشر,thirteen,\r
319,šikā zajā,شِكَا زَيَا,num.,أربعة عشر,fourteen,\r
319,šikā ankiā,شِكَا أَنْكِأَا,num.,خمسة عشر,fifteen,\r
319,šikā waštā,شِكَا وَشْتَا,num.,ستة عشر,sixteen,\r
319,šikā lañatā,شِكَا لَنيَتَا,num.,سبعة عشر,seventeen,\r
319,šikā saġūatā,شِكَا سَغُوأَتَا,num.,ثمانية عشر,eighteen,\r
319,šikā sassā,شِكَا سَسْسَا,num.,تسعة عشر,nineteen,\r
319,šek (plur. šekatat),شِك,s.,رجل يُشاع أنه مقدس,man reputed holy,شيخ\r
319,šik y,شِك ي,v. 1,1) اخترق فرقة مغلقة، هاجم العدو؛ 2) فتح فتحة، كشف سرًا,"1) penetrate closed troop, attack enemy; 2) make opening, reveal secret",\r
319,šik-s,شِكْس,"v. 2, III A 1",دفع إلى الداخل,drive in,\r
319,šekām (plur. šekekām),شِكَام,s.,ذقن,chin,\r
319,šakin (plur. šakāken),شَكِن,s.,سكين، سكين منحنية,"knife, curved knife",\r
319,šakenā (plur. šāken),شَكِنَا,s.,إبريق ماء، قرعة,"water jug, calabash",\r
319,šōkan,شُوكَن,s.,غزال؛ انظر šāūkan,gazelle; see šāūkan,\r
319,šakar,شَكَر,v. 1,سكر، ثمل (تابع ص.320),"be drunk, intoxicated (continued p.320)",سكر\r
320,šakar,شَكَر,v. 1,سكر، أصبح سكرانًا,"be drunk, become drunk",\r
320,šakārnā,شَكَارْنَا,s.,سُكر,drunkenness,\r
320,šakār,شَكَار,s.,ثمالة، حالة سُكر,"intoxication, drunken state",\r
320,šakarādux,شَكَرَادُخ,adj.,سكران,drunk,\r
320,šakar-āntā,شَكَرَانْتَا,s.,سكّير، جريء في الشراب,"drunkard, bold in drink",\r
320,šakar-is,شَكَرِس,v. III A 2,أسكر,make drunk,\r
320,šukār,شُكَار,s.,سكر,sugar,سكر\r
320,šikarāt,شِكَرَات,s.,كعب,heel,\r
320,šākis,شَاكِس,v. 1,أشعل كومة حطب، أوقد نارًا كبيرة,"kindle wood pile, light large fire",\r
320,"šāg, šāg",شَاج شَاج,v. 1,لمس، أمسك، قبض، أخذ؛ امتلك، كان عنده,"touch, seize, catch, take; possess, have",\r
320,šāg-nā,شَاجْنَا,s.,1) قبض، ملكية، بضائع؛ 2) حديد؛ فضة، مال,"1) catch, possession, goods; 2) iron; silver, money",\r
320,šāg-is,شَاجِس,v. III A 2,جعل يُمسك، يُؤخذ,"have seized, taken",\r
320,šāg-ist,شَاجِسْت,v. V A 2,أُخذ، أُسر، قُبض عليه,"be taken, captured, seized",\r
320,šāgistādux,شَاجِسْتَادُخ,adj.,مأخوذ، مأسور,"seized, captured",\r
320,šāg-ist-in,شَاجِسْتِن,v. VI A 2,أخذ بعضهم من بعض,take from one another,\r
320,"šāgū, šawgū",شَاجُو شَوْجُو,v. 1,طبخ,cook,\r
320,šāwg-nā,شَاوْجْنَا,s.,طبخ,cooking,\r
320,"šāwg-ā, kāgū-ā",شَاوْجَا كَاجُوأَا,s.,طعام، طبق,"food, dish",\r
320,šāwg-āntā,شَاوْجَانْتَا,s.,طبّاخ,cook,\r
320,"kāgū-s, šāwgū-is",كَاجُوس شَاوْجُوإِس,v. III A 2,جعل يُطبخ,have cooked,\r
321,šāwg-t,شَاوْجْت,v. IV A 1,طبخ، نضج الطعام,"cook, food becomes done",\r
321,šāwg-ist,شَاوْجِسْت,v. V A 2,طُبخ,be cooked,\r
321,šigūā (plur. šawg),شِجُوأَا,s.,قذارة، روث؛ فضلات الماشية,"dirt, dung; cattle excrement",\r
321,šig,شِج,s.,موسم مطر، شتاء (يونيو إلى نهاية سبتمبر),"rainy season, winter (June to end September)",\r
321,šig,شِج,v. denom. 1,قضى موسم المطر,spend rainy season,\r
321,šigūā (plur. šīug),شِجُوأَا,s.,عقرب,scorpion,\r
321,"šāqed, šāqed, šā'd, ta'el",شَاقِد شَاقِد شَاءْد تَءِل,v. 1,1) تجاهل الحق / العرف؛ 2) ضرب، روّض؛ عامل بقسوة,"1) disregard right/custom; 2) strike, beat, tame; treat harshly",\r
321,šāqdā,شَاقْدَا,s.,خشونة، فظاظة,"roughness, incivility",\r
321,šuglā,شُجْلَا,s.,مكر، دهاء، خداع,"list, cunning, deceit",\r
321,šugl-ux (fem. -ī plur. -ū),شُجْلُخ,adj.,ماكر، محتال، كاذب,"cunning, sly, false",\r
321,šuglā-s,شُجْلَاس,v. denom. 1,علّم حيل المكر,teach tricks of cunning,\r
321,šuglā-t,شُجْلَات,v. IV A 1,صُقل، نُفّذ، تظاهر,"be refined, driven through, dissembled",\r
321,šugis,شُجِس,v. 1,مرض (تابع ص.322),"be sick, ill (continued p.322)",\r
322,šugis,شُجِس,v. 1,مرض؛ غاص، سقط، هلك,"be sick; sink down, fall, perish",\r
322,šugisā,شُجِسَا,s.,مرض، حادث,"sickness, accident",\r
322,šugis-d,شُجِسْد,v. III A 3,سبب ألمًا (مثل šugis),cause pain (as šugis),\r
322,šugis-t,شُجِسْت,v. IV A 1,أصبح مريضًا، مرض، عانى,"become sick, fall ill, suffer",\r
322,"šugis-te-nā, šugistēnā",شُجِسْتِنَا شُجِسْتِينَا,s.,المرض، مرض,"falling ill, sickness",\r
322,"šugistādux, šugistōdux",شُجِسْتَادُخ شُجِسْتُودُخ,adj.,مريض,"sick, ill",\r
322,šugist-āntā,شُجِسْتَانْتَا,s.,شخص مريض مزمنًا,chronically sick person,\r
322,šāqat,شَاقَت,v. 1,باع بضائع متجولًا، تاجر بالتجزئة,"peddle wares, trade retail",\r
322,šāqatā,شَاقَتَا,s.,تجارة صغيرة,small trade,\r
322,šāqat (plur.),شَاقَت,s.,بضائع صغيرة,small wares,\r
322,šāqatāntā,شَاقَتَانْتَا,s.,تاجر صغير، بائع متجول,"small trader, pedlar",\r
322,šāgutā (plur. šāguet),شَاجُتَا,s.,دلو غرف لسحب الماء من صهريج,scoop bucket for drawing water from cistern,\r
322,"šalt, šaltī",شَلْت شَلْتِي,s.,خوف، قلق,"fear, anxiety",\r
322,šaltī-s,شَلْتِيس,"v. denom. 1, III A 1",خوّف، أقلق,"frighten, make anxious",\r
322,šaltī-t,شَلْتِيت,v. IV A 1,أصبح قلقًا، خائفًا,"become anxious, afraid",\r
322,šaltāntā,شَلْتَانْتَا,s.,جبان («قدم أرنب»),coward ('hare-foot'),\r
322,šal'ū-rā,شَلْءُورَا,s.,مقياس؛ انظر sal'ū-rā,a measure; see sal'ū-rā,\r
322,šal,شَل,v. 1,كان ضعيفًا، نحيفًا، نقص؛ كان بخيلًا (تابع ص.323),"be weak, lean, diminish; be stingy (continued p.323)",\r
323,šal,شَل,v. 1,كان ضعيفًا، نحيفًا، نقص؛ أعطى ببخل، بشحّ,"be weak, lean, decrease; give stingily, sparingly",\r
323,šallag-s,شَلْلَجْس,v. V A 1,أُعطي بشحّ، بقلة,"be given sparingly, scantily",\r
323,šalaḥā (plur. šōlab),شَلَحَا,s.,مقلاة، وعاء,"pan, bowl",\r
323,šalaqā (plur. šalaq-āt),شَلَقَا,s.,رئيس، قائد,"chief, commander",\r
323,"šalgū, šalgū",شَلْجُو شَلْجُو,v. 1,ذهب بعيدًا، خاصة انسلّ سرًا، هرب؛ تسلل,"go away, especially secretly slip away, escape; sneak",\r
323,šilgūā (plur. šilgū),شِلْجُوأَا,s.,تسلل، هروب سرّي,"sneaking, secret escape",\r
323,šilgū y,شِلْجُو ي,v. denom. 1,تسلل، انسلّ,"sneak, slip away",\r
323,šilgū-r,شِلْجُور,v. IV A 3,تسلل بعيدًا، نظر حوله خلسة,"sneak away, look round furtively",\r
323,šallal I,شَلْلَل إِ,v. 1,ربط، خاط بغرز قليلة,"attach, sew with few stitches",\r
323,šallal II,شَلْلَل إِإِ,v. 1,ترك دون انتباه جانبًا، لم يبالِ؛ ذهب جانبًا بعيدًا عن الأنظار,"leave unnoticed aside, not heed; go aside out of sight",\r
323,šallalā (plur. šall),شَلْلَلَا,s.,1) حافة، ضفة، مكان مجهول، مخبأ؛ 2) غصن,"1) edge, rim, bank, unknown place, hiding place; 2) branch",\r
323,"šillū (plur. -t, indiv. -rā plur. -tat)",شِلْلُو,s.,نوع سنجاب؛ نمس,squirrel species; mongoose,\r
323,šillit y,شِلْلِت ي,v.,صوّت، رنّ؛ انظر killit y,"sound, ring; see killit y",\r
323,šillūm,شِلْلُوم,nom. pr.,وادٍ صغير، جدول في Āsaluχ,"small gorge, stream in Āsaluχ",\r
324,šillūt (plur. šelātet),شِلْلُوت,s.,خرق، أسمال، رعاع,"rags, tatters, riffraff",\r
324,šilliyā (plur. šillī),شِلْلِيَا,s.,مسلم Tigre,Tigre Muslim,\r
324,šām,شَام,s.,حب، مودة,"love, affection",\r
324,šām is,شَام إِس,v. 2,وقع في الحب,fall in love,\r
324,šāmā I (plur. šām),شَامَا إِ,s.,ظلمة؛ ظل,"darkness; shadow, shade",\r
324,šāmī-ux,شَامِيأُخ,adj.,مظلّل,shady,\r
324,šāmī-s,شَامِيس,"v. denom. 1, III A 1",ظلّل، أظلم,"shade, darken",\r
324,šām-er,شَامِر,v. IV A 3,أصبح مظلّلًا، مظلمًا,"become shady, dark",\r
324,"šāmā II, šāmā (plur. šām)",شَامَا إِإِ شَامَا,s.,مرض، ألم,"sickness, pain",\r
324,šāmī-ux,شَامِيأُخ,adj.,مريض,sick,\r
324,šīmā (plur. šīm),شِيمَا,s.,لون أشقر,blond colour,\r
324,šām,شَام,v. 1,صام,fast,\r
324,šūmnā,شُومْنَا,s.,صيام,fasting,\r
324,šūmāntā,شُومَانْتَا,s.,صائم,one who fasts,\r
324,šūmādux,شُومَادُخ,adj.,صائم,fasting,\r
324,šōmā,شُومَا,s.,يوم صوم؛ موسم صيام، الشهر الثالث في Hagay,"fast day; fasting season, third month in Hagay",\r
324,šūm-is,شُومِس,v. III A 2,جعله يصوم,make fast,\r
324,šimbelōlā (plur. šimbelōl),شِمْبِلُولَا,s.,نوع شجيرة، Jasminum floribundum,"shrub species, Jasminum floribundum",\r
324,šimbelōlō,شِمْبِلُولُو,nom. pr. m.,اسم علم (رجل),proper name (man),\r
324,šimbrēb (plur. šuwanrib),شِمْبْرِيب,s. f.,فتاة في سن الزواج,marriageable girl,\r
324,šimlā,شِمْلَا,nom. pr. m.,اسم علم (رجل),proper name (man),\r
324,šamar,شَمَر,v. 1,ربط، نير؛ أخضع؛ صاد (تابع ص.325),"bind, yoke; subjugate; hunt (continued p.325)",\r
325,šamar,شَمَر,v. 1,1) ربط / نير الثيران معًا؛ 2) أخضع، ظلم؛ أمسك صيدًا، صاد؛ 3) صاد، طرد,"1) bind/yoke oxen together; 2) subjugate, oppress; catch game, hunt; 3) hunt, drive away",\r
325,šīmer (plur. šīmed),شِيمِر,s.,زوج، نير ثيران للحرث,"pair, yoke of oxen for ploughing",\r
325,šamar-is,شَمَرِس,v. III A 2,1) جعل يُنير؛ 2) جعل يُصاد,1) have yoked; 2) have hunted,\r
325,šamar-s,شَمَرْس,v. V A 1,نُير؛ صيد,be yoked; be hunted,\r
325,šēmār (plur. šēmāt),شِيمَار,s.,صوف؛ ذيل، ذيل الحيوانات الطويل,"wool; tail, train of animals",\r
325,šimrān,شِمْرَان,s. plur.,زينة، مجوهرات,"ornament, jewellery",\r
325,šims,شِمْس,v. 1,هاجم، اندفع نحو,"attack, rush upon",\r
325,šims-is,شِمْسِس,v. III A 2,جعل يُهاجم,have attacked,\r
325,šims-ist,شِمْسِسْت,v. V A 2,أُمسك، هُوجم,"be seized, attacked",\r
325,šims-ist-in,شِمْسِسْتِن,v. VI A 2,اندفع بعضهم نحو بعض,rush upon one another,\r
325,šamat,شَمَت,v. 1,دهن الزبدة / الدهن كمرهم على الشعر,smear butter/fat as pomade on hair,\r
325,šīmtā,شِيمْتَا,s.,1) عمل الدهن بالمرهم؛ 2) مرهم,1) business of pomading; 2) pomade,\r
325,šamat-is,شَمَتِس,v. III A 2,جعل يُدهن بالمرهم,have pomade smeared on,\r
325,šamas-s,شَمَسْس,v. V A 1,دُهن بالمرهم,be smeared with pomade,\r
325,šammat,شَمْمَت,v. 1,هاجم (= cammad),attack (= cammad),\r
325,šanā (plur. šan),شَنَا,s.,شهادة، شاهد (دليل),"testimony, witness (evidence)",\r
326,šani-s,شَنِس,"v. denom. 1, III A 1",طالب بشهادة، بحث عن شاهد,"demand testimony, seek a witness",\r
326,šani-t,شَنِت,v. IV A 1,ظهر كشاهد,appear as witness,\r
326,"šāni, šāni (plur. žān)",شَانِ شَانِ,s.,أخت؛ انظر dān,sister; see dān,\r
326,"šanū, šanū",شَنُو شَنُو,s.,انظر šanuw,see šanuw,\r
326,"šanfi, šanfif (plur. šanfif)",شَنْفِ شَنْفِف,s.,باطن القدم؛ صندل,sole of foot; sandal,\r
326,šāfa (plur. šāf),شَافَ,s.,باطن القدم؛ صندل,sole of foot; sandal,\r
326,šāngab,شَانْجَب,s.,الجانب الأيسر,left side,\r
326,šāngab-ux,شَانْجَبُخ,adj.,واقع على اليسار,situated on left,\r
326,šangal,شَنْجَل,v. 1,بلغ الرجولة، بلغ سن الرشد,"reach manhood, come of age",\r
326,šangal-ā,شَنْجَلَا,s.,وقت إعلان الشاب راشدًا؛ سن الرشد,time when youth is declared of age; majority,\r
326,šangal-dux,شَنْجَلْدُخ,adj.,داخل في سن الرشد، بالغ سن الرشد,"entering majority, coming of age",\r
326,šanginā (plur. šangīn),شَنْجِنَا,s.,أنثى ظبي الكودو,female kudu antelope,\r
326,šingruwā (plur. šingrā),شِنْجْرُوَا,s.,نجم؛ نجم الصباح؛ نجم المساء,star; morning star; evening star,\r
326,šanh,شَنْه,v. 1,وقف من أجل شيء، كفل,"stand up for something, vouch for",\r
327,šanh-is,شَنْهِس,v. III A 2,كسب شخصًا لقضية / عمل,win someone over for a matter/business,\r
327,šanh-ist,شَنْهِسْت,v. V A 1,اتُّفق، أُبرمت صفقة,"be agreed, a deal is concluded",\r
327,šānka (plur. šānki),شَانْكَ,s.,عشب، تبن,"grass, hay",\r
327,šānka qūydux,شَانْكَ قُويْدُخ,s.,عشب أخضر,green grass,\r
327,šānka tādux,شَانْكَ تَادُخ,s.,عشب جاف، تبن,"dry grass, hay",\r
327,šankar,شَنْكَر,v. 1,سمّر، ثبّت بالمسامير,"nail, fasten with nails",\r
327,šenkar (plur. šenāker),شِنْكَر,s.,مسمار,nail,\r
327,šankar-is,شَنْكَرِس,v. III A 2,جعل يُسمّر,have nailed,\r
327,šankar-s,شَنْكَرْس,v. V A 1,سُمّر,be nailed,\r
327,šinkrā (plur. šinkit),شِنْكْرَا,s.,عصا طويلة تصل فوق الرأس، تُؤخذ فقط في رحلات المحكمة؛ عصا دعم للعجوز / الأعمى,"long staff reaching over head, taken only on court journeys; support staff for old/blind",\r
327,šinkri-ux,شِنْكْرِأُخ,adj.,رجل لديه دعوى معلقة، مستدعى إلى المحكمة بالعصا,"man with pending lawsuit, cited to court with staff",\r
327,šanaq,شَنَق,v. 1,خنق,"strangle, choke",\r
327,šanaq-is,شَنَقِس,v. III A 2,جعل يُخنق,have strangled,\r
327,šanaq-s,شَنَقْس,v. V A 1,خُنق,be strangled,\r
327,šannān y,شَنْنَان ي,v. 1,تصرّف بهدوء، بوقار فخور، سحب الانتباه,"behave calmly, with proud composure, withdraw attention",\r
327,šinnārā (plur. šinnār),شِنْنَارَا,s.,نوع شجرة يُستخدم خشبها للنحت، في Hamas,"tree species whose wood used for carving, in Hamas",\r
327,šinnār,شِنْنَار,nom. pr.,وادٍ بين Lalamba وMadaka,valley between Lalamba and Madaka,\r
327,šinrāy,شِنْرَاي,s.,قمح (في Hamas),wheat (in Hamas),\r
327,žinžā (plur. žinž),إِنْأَا,s.,ذبابة,fly,\r
328,Šanšútā (plur. šanšút),شَنْشُتَا,s.,نملة؛ انظر zānzā,ant; see zānzā,\r
328,Šanuw,شَنُو,rad. inus.,استماع، إصغاء (جذر),"listening, hearkening (root)",\r
328,šanú y,شَنُ ي,v. 1,استمع، أصغى، انتبه,"listen, hearken, pay attention",\r
328,šanú-r,شَنُر,"v. 1, IV A 3",استمع، أصغى بانتباه؛ سمع، أطاع,"listen, hearken attentively; hear, obey",\r
328,šanú-r-s,شَنُرْس,V D 2,اسُتمع إليه، سُمع,"be listened to, be heard",\r
328,Šin,شِن,v. 1,1) نادى، استدعى؛ 2) سمّى، نادى بالاسم,"1) call, summon, call to; 2) name, call by name",\r
328,"šin, šuh, zuh (plur. zuhuh)",شِن شُه زُه,s.,اسم,name,\r
328,šin-is,شِنِس,III A 2,جعل (شخصًا) يُنادى / يُسمّى,have (someone) called/named,\r
328,šin-ist,شِنِسْت,V A 2,نُودي، سُمّي,"be called, be named",\r
328,šiništáuχ,شِنِشْتَأُخ,relat.,مشهور، ذائع الصيت,"famous, renowned",\r
328,Šar,شَر,s.,أذى، مصيبة,"harm, misfortune",\r
328,Šar I,شَر إِ,s.,شيء، قليل (في عبارات فقط: أعطني قليلًا),"something, a little (only in phrases: give me a little)",\r
328,Šar II,شَر إِإِ,v. 1,حلف، أقسم,"swear, take an oath",\r
328,šárnā,شَرْنَا,nom. act.,حلف، قسم,"swearing, oath",\r
329,šar (plur. šará),شَر,s.,قسم,oath,\r
329,šar-ántā,شَرَنْتَا,nom. ag.,من يحلف في كل لحظة,one who swears at every moment,\r
329,šar-id,شَرِد,III A 4,جعل (شخصًا) يحلف قسمًا,make (someone) swear an oath,\r
329,šaridáuχ,شَرِدَأُخ,relat.,من يحثّ على قسم / يطالب به,one who urges to / demands an oath,\r
329,šar-id-is,شَرِدِس,III B 4,جعل يُنتزع قسم,have an oath exacted,\r
329,šar-ist,شَرِسْت,V A 2,حُلف,be sworn,\r
329,šer (also šar),شِر,s.,صحة (مع حرف الجر اللاحق -wā فقط: بصحة؛ هل أنت بخير؟),health (only with following postposition -wā: in health; are you well?),\r
329,Šir,شِر,v. 1,امتد، كان طويلًا / عاليًا / بعيدًا، ابتعد,"extend, be long/high/far, move away",\r
329,širā,شِرَا,nom.,امتداد، طول، ارتفاع، مسافة,"extension, length, height, distance",\r
329,širáuχ,شِرَأُخ,relat.,عالٍ، طويل، بعيد,"high, long, far",\r
329,šir-d,شِرْد,III A 3,مدّ، جعله طويلًا / عاليًا,"extend, make long/high",\r
329,šir-ist,شِرِسْت,V A 2,مُدّ,be extended,\r
329,Šur (plur. ašwár; sing. šúrā),شُر,s.,أمتعة منقولة؛ عدّة الرجل، أسلحة يحملها كل رجل قادر؛ سلاح، خاصة رمح,"movable goods; a man's gear, weapons every able man carries; weapon, esp. lance",\r
329,Šar',شَرْء,v. 1,قصّ / شذّب الشعر، اللحية,"trim/cut the hair, the beard",\r
329,šar'-is,شَرْءِس,III A 2,جعل يُشذّب الشعر / اللحية,have the hair/beard trimmed,\r
329,šar'-ist,شَرْءِسْت,V A 2,شُذّب,be trimmed,\r
329,Šarab I,شَرَب إِ,v. 1,قطع، شقّ بالفأس,"hew, chop with an axe",\r
329,šarabá (plur. šárab),شَرَبَ,s.,نجارة,carpentry,\r
329,šarab-ántā,شَرَبَنْتَا,s.,نجّار,carpenter,\r
329,šarab-s,شَرَبْس,V A 1,قُطع بالفأس,be hewn,\r
330,Šarab II,شَرَب إِإِ,v. 1,ازدرد، ابتلع,"gulp down, swallow",\r
330,širib y,شِرِب ي,denom. v. 1,غاص في الماء إلخ,sink in water etc.,\r
330,šarab-s,شَرَبْس,V A 1,ابُتلع؛ غاص (= širib y),be swallowed; sink (= širib y),\r
330,Šaraf,شَرَف,v. 1,كسر خبزًا إلخ، كسر قطعة صغيرة من الكل,"break bread etc., break off a small piece from the whole",\r
330,šaráfā (plur. šaráf),شَرَفَا,s.,قطعة، جزء,"piece, fragment",\r
330,šararaf,شَرَرَف,II 4,كسر إلى قطع صغيرة,break into small pieces,\r
330,šararafá (plur. šáraraf),شَرَرَفَ,s.,قطعة صغيرة، فتات خبز,"small piece, crumb of bread",\r
330,šaraf-is,شَرَفِس,III A 1,جعل (قطعة) تُكسر,have (a piece) broken off,\r
330,šaraf-s,شَرَفْس,V A 1,كُسر,be broken off,\r
330,"Žiržiritā (plur. žiržirit, žerážer; indiv. žiržirit-rā, plur. -etat)",إِرْإِرِتَا,s.,الصغير، فرخ الدجاج الحبشي,"the young, chick of the guineafowl",\r
330,Šaraṭ,شَرَط,v. 1,نقش، حفر، قطع علامة في الرمل بعصا,"inscribe, engrave, cut a sign in the sand with a stick",\r
330,šaraṭá (plur. šaráṭ),شَرَطَ,s.,علامة,sign,\r
330,šarúṭ,شَرُط,s.,تحالف، عهد,"alliance, covenant",شرط\r
330,šaraṭ-is,شَرَطِس,III A 2,جعل يُنقش؛ دخل في تحالف,have inscribed; enter into an alliance,\r
330,šaraṭ-s,شَرَطْس,V A 1,نُقش؛ أُبرم تحالف,be inscribed; an alliance be concluded,\r
330,šaraṭ-s-ih,شَرَطْسِه,VI A 1,اتفقوا مع بعضهم، تحالفوا معًا,"agree with one another, ally together",\r
330,"Šarīṭ, šaráyṭ",شَرِيط شَرَيْط,s.,قضيب، سوط,"rod, switch",\r
330,Šeruwā,شِرُوَا,s.,= šer + wā؛ انظر šer (صحة),= šer + wā; see šer (health),\r
330,Žašá (plur. žášē),أَشَ,s.,جدار صخري، صخرة (= šiś),"rock wall, rock (= šiś)",\r
330,Šis,شِس,v. 1,تأخر، تباطأ، قضى وقتًا طويلًا,"delay, linger, spend a long time",\r
330,šisnā,شِسْنَا,nom. act.,تأخير,delaying,\r
330,šisā,شِسَا,nom. abst.,تأخير,delay,\r
330,šis-id,شِسِد,III A 4,احتجزه، جعله ينتظر,"detain, make wait",\r
330,šis-ist,شِسِسْت,V A 2,أُخّر,be delayed,\r
330,"Šiš y, šuš y (shortened šiš y)",شِش ي شُش ي,v. 1,قاد، أخرج الماشية (تابع ص.331),"drive, drive out the cattle (continued p.331)",\r
331,šiš y (cont.),شِش ي,v. 1,قاد، أخرج الماشية,"drive, drive out the cattle",\r
331,šiš yindā,شِش يِنْدَا,nom. act.,قيادة (الماشية),driving (of cattle),\r
331,Žašabá (plur. žašáb),أَشَبَ,s.,أرضة بيضاء,white termites,\r
331,Šašará (plur. šášar),شَشَرَ,s.,رمل، رمل خشن في الصحراء,"sand, coarse sand in the desert",\r
331,Šut I,شُت إِ,s.,شخص، جسد؛ انظر šū,"person, body; see šū",\r
331,Šut II,شُت إِإِ,s.,تحدٍّ للمعركة؛ تحدٍّ متبادل (šutsút، šuššút),"challenge to battle; mutual challenge (šutsút, šuššút)",\r
331,šut y,شُت ي,denom. v. 1,صمد أمام العدو، خاض القتال، تحدّى، هدّد,"stand up to the enemy, take up the fight, challenge, threaten",\r
331,šuššút yi-st-ih,شُشْشُت يِسْتِه,VI A 2,تحدّى بعضهم بعضًا,challenge one another,\r
331,Šataf y,شَتَف ي,v. 1,أمسك بقوة في اليد (= kitalaf),hold fast in the hand (= kitalaf),\r
331,šataf-s,شَتَفْس,"v. 2, III A 1",أمسك، قبض، أخذ,"seize, take hold of, grasp",\r
331,Šitóra (plur. šitór),شِتُرَ,s.,نوع نبات يُدخّن جذره ضد الصداع,a plant species whose root is smoked against headache,\r
331,Šatat,شَتَت,v. 1,اختفى، زال كروح، كدخان / ضباب متبدد,"vanish, disappear like a spirit, like dissipating smoke/fog",\r
331,šatatá,شَتَتَ,nom.,اختفاء (šatatá aǧ = šatat),vanishing (šatatá aǧ = šatat),\r
331,Šaṭán,شَطَن,s.,شيطان؛ انظر sayṭán,devil; see sayṭán,\r
331,Šawdā (plur. šad),شَوْدَا,s.,تمر هندي (شجرة وثمرة),tamarind (tree and fruit),\r
331,Šuw,شُو,v. 2,سأل، طلب؛ توسّل؛ صلى,"ask, request; beg; pray",\r
332,šuw-nā,شُوْنَا,nom. act.,سؤال / طلب,asking,\r
332,šiwā,شِوَا,subst.,طلب، صلاة,"request, prayer",\r
332,šiw-ántā,شِوَنْتَا,nom. ag.,طالب، متسوّل (مؤنث oqinä šiwántā متسوّلة),"petitioner, beggar (fem. oqinä šiwántā beggar-woman)",\r
332,šiw-is,شِوِس,"v. 2, III A 2",جعل (شخصًا) يسأل / يتوسّل,have (someone) ask/beg,\r
332,šiw-ist,شِوِسْت,V A 2,سُئل، طُلب,"be asked for, be requested",\r
332,Šuwá (plur. šú),شُوَ,s.,ملح,salt,\r
332,"Šaúkan, šókan (plur. šawáken)",شَأُكَن شُكَن,s.,غزال شائع، ظبي دوركاس,"common gazelle, dorcas antelope",الغزال\r
332,"Šawulehā, šawulehá-rā",شَوُلِهَا شَوُلِهَرَا,s.,مكر، حيلة (= šugla),"cunning, trick (= šugla)",\r
332,Šawat,شَوَت,v. 1,ضرب، وجّه ضربة (= šaqed)؛ درس الحبوب,"beat, strike a blow (= šaqed); thresh grain",\r
332,-t,ت,suffix,1) لاحقة إضافة مهجورة؛ 2) لاحقة مفعول بعد نهايات ساكنة؛ 3) لاحقة تكوين أفعال انعكاسية,1) obsolete genitive suffix; 2) object suffix after consonantal endings; 3) suffix forming reflexive verbs,\r
332,-tā,تَا,demonstr. suffix,هناك، هنا (مثل اليوم فقط، في هذه السنة، انتظر هناك!),"there, here (e.g. just today, in this year, wait there!)",\r
332,-tā-bā,تَابَا,suffix,تقوية إضافية (انظر -bā),further strengthening (see -bā),\r
332,-tā-di,تَادِ,suffix with postpos. -di,لـ، إلى (مثل لا نصدقك هناك),"for, to (e.g. we do not believe you there)",\r
332,Tū,تُو,s.,انظر tá، tuw,"see tá, tuw",\r
332,Ta'dnge (plur. -g),تَءْدْنْجِ,s.,حنك,palate,\r
332,"Ta'as, ta'es",تَءَس تَءِس,v. 1,حزن، أصبح حزينًا,"be sad, become sad",\r
333,"Ta'is, te'is, te'is",تَءِس تِءِس تِءِس,v. 1,تاب، لام نفسه,"repent, reproach oneself",\r
333,ata'is,أَتَءِس,caus. refl.,لام (شخصًا),reproach (someone),\r
333,Ta'ráši,تَءْرَشِ,n. pr.,منطقة زراعية خصبة في Ad-damat,a fertile arable district in Ad-damat,\r
333,Ta' y,تَء ي,v. 1,انظر tá' y,see tá' y,\r
333,Tab (mostly tabb),تَب,v. 1,كان رجوليًا، شجاعًا، ثابتًا، صلبًا,"be manly, brave, firm, hard",\r
333,tabbáuχ,تَبْبَأُخ,relat.,صلب,hard,\r
333,tabb-nār,تَبْبْنَار,nom. abst.,صلابة,hardness,\r
333,tabb-id,تَبْبِد,III A 4,قوّى، حصّن,"strengthen, fortify",\r
333,tabb-is,تَبْبِس,III A 2,قوّى (نفسه),strengthen (same),\r
333,Tib,تِب,v. 1,انظر dib,see dib,\r
333,Tubā (plur. táf),تُبَا,s.,إناء منسوج بدقة يُخضّ فيه كريم الحليب إلى زبدة,finely woven vessel in which milk-cream is churned to butter,\r
333,Tabe',تَبِء,v. 1,كان قويًا، نشيطًا، فخورًا,"be strong, vigorous, proud",\r
333,teb'dt,تِبْءْدْت,nom.,قوة,strength,\r
333,"teb'á, tebb'á",تِبْءَ تِبْبْءَ,s.,إيماءة فخورة، كلام متعجرف,"proud gesture, haughty utterance",\r
333,tibbá (plur.),تِبْبَ,s.,فخر، غرور، أخلاق متعجرفة,"pride, arrogance, proud manners",\r
333,tab'áuχ,تَبْءَأُخ,relat.,ثابت، قوي,"firm, strong",\r
333,tab'-id,تَبْءِد,III A 4,قوّى، ساعد؛ واسى، رفع الشجاعة الساقطة,"strengthen, assist; comfort, raise sunken courage",\r
333,Tabab,تَبَب,v. 1,كان قويًا، عديدًا,"be strong, numerous",\r
333,tabab-s,تَبَبْس,V A 1,ازداد، صمد,"increase, hold one's own",\r
333,"Tabal, tabbal, tibel",تَبَل تَبْبَل تِبِل,v. 1,لفّ، غلّف,"roll up, wrap up",\r
333,teblá (plur. tibíl),تِبْلَ,s.,حصيرة ملفوفة,rolled-up mat,\r
333,tabal-is,تَبَلِس,III A 2,جعل يُلفّ,have rolled up,\r
333,tabal-s,تَبَلْس,V A 1,لُفّ,be rolled up,\r
333,Tabáš y,تَبَش ي,v. 1,عاد، رجع إلى البيت,"turn back, return home",\r
333,Tābót,تَابُت,s.,تابوت، ضريح للخبز المقدس,"tabernacle, shrine for the holy bread",\r
333,Tabaṭ,تَبَط,v. 1,كان حادًا، قاطعًا,"be sharp, cutting",\r
334,tebṭá (plur. tibíṭ),تِبْطَ,s.,حدة,sharpness,\r
334,tabaṭáuχ,تَبَطَأُخ,relat.,حاد (موساي حاد),sharp (my razor is sharp),\r
334,tabaṭ-is,تَبَطِس,III A 2,شحذ السكين,sharpen the knife,\r
334,Tedā (plur. tíd),تِدَا,s.,دخان,smoke,\r
334,tidih,تِدِه,s.,دخان (= tedā),smoke (= tedā),\r
334,tidih,تِدِه,denom. v. 1,دخّن (لازم),smoke (intransitive),\r
334,tidih-d,تِدِهْد,III A 3,بخّر، دخّن (متعدٍّ),"fumigate, smoke (transitive)",\r
334,tidih-s,تِدِهْس,V A 1,دُخّن / بُخّر,be smoked/fumigated,\r
334,Tadará (plur. tadárt),تَدَرَ,s.,سيد، مولى؛ انظر adará,"lord, master; see adará",\r
334,Tēdrós,تِيدْرُس,n. pr. m.,(اسم علم),(proper name),\r
334,Tīf y,تِيف ي,v. 1,بصق؛ انظر tif y,spit out; see tif y,\r
334,"Tōfeló (plur. -t; indiv. -rā, plur. -tat)",تُوفِلُ,s.,زهرة الباوباب,blossom of the adansonia (baobab),\r
334,Tafanay,تَفَنَي,v. 1,عمل وصية؛ انظر fanay,make a will/testament; see fanay,\r
334,Taǧ,تَج,rad. inus.,كان قريبًا (جذر)؛ اسم taǧā جانب، بجانب؛ taǧ جوار,"be near (root); nom. taǧā side, beside; taǧ neighbourhood",\r
334,taǧa-t,تَجَت,"denom. v. 1, IV A 1",اقترب، دنا,"approach, come near",\r
334,taǧdti (?),تَجْدْتِ,nom.,قرب,nearness,\r
334,taǧdt-ux (?),تَجْدْتُخ,adj.,قريب,near,\r
334,"Taglá, tuglá (plur. tágel, tígel)",تَجْلَ تُجْلَ,s.,ذئب,wolf,\r
334,"Tuǧúān, tuχán",تُجُأَان تُخَن,s. coll.,بقّ الفراش (مفرد tuǧuānā),bedbugs (sing. tuǧuānā),\r
334,"Tāgar, Tāgar-ux",تَاجَر تَاجَرُخ,nom. pr.,قبيلة Tigré,a Tigré tribe,\r
334,Tāgrī,تَاجْرِي,s.,أخت الأب؛ انظر ejer,father's sister; see ejer,\r
334,"Tegirá, tigirá",تِجِرَ تِجِرَ,s.,جوع، مجاعة، ضيق,"hunger, famine, distress",\r
334,tegir-s,تِجِرْس,III A 1 denom.,سبب الجوع / المجاعة,cause hunger/famine,\r
334,tegir-t,تِجِرْت,IV A 1,عانى الجوع,suffer hunger,\r
334,Tigré,تِجْرِ,s.,إقليم Tigré؛ لغة Tigré (Tigré gáb),the province Tigré; Tigré language (Tigré gáb),\r
334,Tigráy (plur. -t),تِجْرَي,s.,رجل Tigré,a Tigré man,\r
335,Tāgróryā (plur. tāgróri),تَاجْرُرْيَا,s.,لباس ساق للنساء، سروال,"women's leg garment, trousers",\r
335,Tajar,تَيَر,v. 1,تاجر؛ أصبح غنيًا,trade; become rich,\r
335,Tīχ y,تِيخ ي,v. 1,كان مدببًا؛ فتح أذنيه للاستماع,be pointed; open the ears to listen,\r
335,tiχ-s,تِخْس,"v. 2, III A 1",نصب، وجّه (الأذنين، للحمار),"prick up, point (the ears, of the donkey)",\r
335,Tuχán,تُخَن,s.,بقّ الفراش؛ انظر tuǧuān,bedbugs; see tuǧuān,\r
335,Tābasá,تَابَسَ,s.,وقت الحصاد؛ انظر arbá، basas II,"harvest time; see arbá, basas II",\r
335,Tahat,تَهَت,v. 1,كان غير ملحوظ، مخفيًا,"be unnoticed, hidden",\r
335,tahatá,تَهَتَ,nom.,خفاء، سرية,"hiddenness, secrecy",\r
335,tahat-d,تَهَتْد,denom. v. 1,فعل سرًا,do secretly,\r
335,Tak,تَك,v. 2,1) حلّ محل شخص، شابه، ساوى؛ 2) بدا، ظهر، ظُنّ,"1) replace someone, resemble, be equal; 2) seem, appear, be thought",\r
335,tāk-nā,تَاكْنَا,nom. act.,بدوّ، مظهر,"seeming, appearance",\r
335,takā,تَكَا,subst.,نفس الطبع / الطبيعة,same character/nature,\r
335,tak (plur.),تَك,s.,تشابه,similarity,\r
335,takáux,تَكَأُخ,relat.,مشابه، مثل,"similar, like",\r
335,ták,تَك,adv.,ربما، على الأرجح,"perhaps, probably",\r
335,tak-is,تَكِس,III A 2,يعتقد، يظن، يعدّ,"believe, think, hold to be",\r
335,Taká y,تَكَ ي,v. 1,يجمع، يتسوّل مجتمعًا,"collect, beg together",\r
335,Tik y,تِك ي,v. 1,يكون حسنًا، جميلًا,"be good, beautiful",\r
335,tikyáuχ,تِكْيَأُخ,relat.,حسن، جميل,"good, beautiful",\r
335,tik-s,تِكْس,"v. 2, III A 1",يُحسّن، يفعل الخير,"make good, do good",\r
336,tik-s-is,تِكْسِس,III B 1,يرتّب، يصنع على الوجه الصحيح,"put in order, make properly",\r
336,Tōk,تُوك,adv.,ربما، لعلّ، شيء من قبيل,"perhaps, maybe, something like",\r
336,Takab,تَكَب,v. 1,انظر taqab,see taqab,\r
336,Takabá (plur. tíkab),تَكَبَ,s.,درنة تنمو تحت الأرض,a tuber growing underground,\r
336,Takiūad,تَكِأُوأَد,v. 1,يكون حارًّا، ساخنًا؛ يحترق، يشتعل,"be hot, heated; burn, kindle",\r
336,takīuadá (plur. takīuad),تَكِيُوَادَ,s.,وسم، علامة حرق,"brand, burn mark",\r
336,takīuadá (plur.),تَكِيُوَادَ,s.,تحميص، وخاصة الحبوب المحمّصة طعامًا (takīuadá sikmáux شعير محمّص),"roasting, esp. roasted grain as food (takīuadá sikmáux roasted barley)",\r
336,takīuad-is,تَكِيُوَادِس,III A 2,يسخّن، يجعل يُحمّص,"heat, have roasted",\r
336,takīuast,تَكِيُوَاسْت,V A 1,يُحرق/يُحمّص,be burned/roasted,\r
336,Takaḥ y,تَكَح ي,v. 1,يستيقظ، لا ينام، يكون يقظًا، متنبّهًا (= bir y),"wake, not sleep, be on guard, watchful (= bir y)",\r
336,Takal,تَكَل,v. 1,يُدخل، يغرس في الأرض، يدقّ (وتدًا في الحائط إلخ),"insert, plant in the earth, drive in (a peg in the wall etc.)",\r
336,takal-nā,تَكَلْنَا,nom. act.,إدخال، غرس,"inserting, planting",\r
336,takíl (plur. atkíl),تَكِل,subst.,وتد مُدخَل، سدادة,"inserted peg, plug",\r
336,tiklā (plur. tíkíl),تِكْلَا,s.,غرس، حقل، حديقة,"planting, field, garden",\r
336,tikl-ux,تِكْلُخ,adj.,متعلّق بالحقل,belonging to the field,\r
336,tákal,تَكَل,s.,أحمق، مختلّ، بسيط العقل، غبي,"foolish, deranged, simple-minded, stupid",\r
336,tākal,تَاكَل,s.,نبات، غرس (في أسماء الأعلام فقط),"plant, planting (only in proper names)",\r
336,takaláuχ,تَكَلَأُخ,relat.,مغروس,planted,\r
337,takal-is,تَكَلِس,III A 2,يجعل يُدخَل/يُغرس,have inserted/planted,\r
337,takal-s,تَكَلْس,V A 1,يُدخَل/يُغرس,be inserted/planted,\r
337,takalsáuχ,تَكَلْسَأُخ,relat.,مُدخَل، مغروس,"inserted, planted",\r
337,Tiklél,تِكْلِل,s.,لقب رؤساء باركا؛ انظر kalal,title of the chiefs in Barka; see kalal,\r
337,Taklés,تَكْلِس,nom. pr.,سلف قبيلة حباب (Taklési kaū)؛ قوم أد-تاكليس,ancestor of the Habab tribe (Taklési kaū); Ad-Takles people,\r
337,Takīūam,تَكِيأُوأَم,v. 1,ينظر إلى كل شيء عن قرب، يلاحظ بعناية، يرى,"look at everything closely, observe carefully, see",\r
337,tákīūam,تَكِيأُوأَم,nom.,مراقب، جاسوس,"lookout, spy",\r
337,Takan,تَكَن,v. 1,يلتصق، يلتصق (لازم),"stick, adhere (intransitive)",\r
337,takanā,تَكَنَا,nom.,اسم نوع من النبات,name of a plant species,\r
337,takan-d,تَكَنْد,III A 3,يُلصق شيئًا (متعدٍّ),stick something on (active),\r
337,takan-s,تَكَنْس,V A 1,يُلصق,be stuck on,\r
337,Tykín (?),تْيْكِن,s.,طعام معيّن، بليلة السودانيين,"a certain food, the belila of the Sudanese",\r
337,Takes,تَكِس,v. 1,يقسم، يشقّ، يقطع,"divide, split, cut apart",\r
337,taks-ux,تَكْسُخ,relat.,قسّم,he divided,\r
337,takeená (?),تَكِإِنَ,nom. act.,تقسيم,dividing,\r
337,taks-is,تَكْسِس,III A 2,يجعل يُقسّم,have divided,\r
337,taks-ist,تَكْسِسْت,V A 2,يُقسّم,be divided,\r
337,taksistáuχ,تَكْسِسْتَأُخ,relat.,مقسّم,divided,\r
337,Takau,تَكَأُ,v. 1,يتربّص، يراقب (= tákīam)؛ يحرس، يحمي؛ يراعي، يحفظ، يتبع؛ ينتظر فرصة,"lie in wait, watch (= tákīam); guard, protect; observe, keep, follow; await an opportunity",\r
337,takau-nā,تَكَأُنَا,nom. act.,مراقبة، حراسة,"watching, guarding",\r
337,takaváuχ (?),تَكَڤَأُخ,relat.,حارس مؤقت، مشرف,"temporary guard, overseer",\r
337,takavántā (?),تَكَڤَنْتَا,nom. ag.,حارس دائم، مشرف,"permanent guard, overseer",\r
337,takau-is,تَكَأُإِس,III A 2,يجعل يُحرس,have guarded,\r
337,takau-s,تَكَأُس,V A 1,يُحرس,be guarded,\r
338,takau-s (cont.),تَكَأُس,v. 1,يحرس نفسه، يحترس، يكون حذرًا,"guard oneself, take care, be cautious",\r
338,Taq (rarely taq),تَق,v. 1,يكون ثقيلًا، ماديًّا ومعنويًّا,"be heavy, physically and morally",\r
338,taqnā,تَقْنَا,nom. act.,كونه ثقيلًا,being heavy,\r
338,taqā,تَقَا,subst.,ثقل، عبء,"heaviness, burden",\r
338,taqáuχ,تَقَأُخ,relat.,ثقيل,heavy,\r
338,taq-d,تَقْد,III A 3,يُثقل، يعطي أكثر,"make heavy, give more",\r
338,taq-ist,تَقِسْت,V A 1,يُثقَل، يُجعَل ثقيلًا,"be burdened, made heavy",\r
338,Tāqūar,تَاقُوأَر,v. 1,يكون لذيذًا (طعام),be tasty (food),\r
338,tuqār,تُقَار,nom.,طعم حسن؛ طعام فاخر، لقمة شهية,"good taste; delicacy, dainty morsel",\r
338,-til,تِل,postp.,إلى، نحو,"to, towards",\r
338,-tilid,تِلِد,postp.,من، خارج,"from, out of",\r
338,Tal y,تَل ي,v.,يكون صافيًا؛ انظر ṭal y,be clear; see ṭal y,\r
338,Telá (plur. tílíl),تِلَ,s.,1) دواء؛ 2) سمّ,1) medicine; 2) poison,\r
338,tilil,تِلِل,denom. v. 1,1) يشفي، يجعل صحيحًا؛ 2) يسمّم,"1) heal, make healthy; 2) poison",\r
338,tililáuχ,تِلِلَأُخ,relat.,طبيب، معالج,"doctor, physician",\r
338,tilil-s,تِلِلْس,V A 1,يُشفى، يصبح صحيحًا,"be healed, become healthy",\r
338,Tāllux,تَالْلُخ,nom. pr.,مكان في وادي غوراروتش,place in Wadi Guraruch,\r
338,Talauk y,تَلَأُك ي,v. 1,يترنّح، يقوم بأول محاولات ضعيفة للوقوف والمشي (أطفال)، يكون ضعيف الساقين,"toddle, make first weak attempts to stand and walk (children), be weak in the legs",\r
338,talauk talauk y,تَلَأُك تَلَأُك ي,II 1,يترنّح,toddle,\r
338,Talam,تَلَم,v. 1,يرسم أول الأخاديد قبل الحرث، يبدأ عمل الحقل,"draw the first furrows before ploughing, begin field work",\r
338,"telmá, talamá (plur. tilm, tálam)",تِلْمَ تَلَمَ,nom.,أول أخدود,first furrow,\r
338,talám y,تَلَم ي,denom. v. 1,= talam (يبدأ الحرث),= talam (begin ploughing),\r
339,talam-is,تَلَمِس,III A 2,يجعل تُجهّز استعدادات الحرث,have preparations for ploughing made,\r
339,talam-s,تَلَمْس,V A 1,يُبدأ الحرث,ploughing be begun,\r
339,Talám,تَلَم,s.,وابل مطر؛ انظر halám,downpour of rain; see halám,\r
339,Talānnā,تَلَانْنَا,s.,خدمة/أداء خلال مدة محددة، استعمال، سلوك، اجتهاد,"service/performance during a fixed period, use, conduct, diligence",\r
339,Taltal,تَلْتَل,v. 1,يخيط، يخيط معًا,"sew, stitch together",\r
339,taltál-nā,تَلْتَلْنَا,inf.,خياطة,sewing,\r
339,tilelá,تِلِلَ,nom.,خياطة، امرأة تخيط,"seamstress, woman who sews",\r
339,taltal-ántā,تَلْتَلَنْتَا,nom. ag.,خياط، خياطة,"tailor, seamstress",\r
339,taltal-is,تَلْتَلِس,III A 2,يجعل يُخاط,have sewn,\r
339,taltal-s,تَلْتَلْس,V A 1,يُخاط,be sewn,\r
339,Talaū y,تَلَأُو ي,v. 1,يكون مخلوطًا، ممزوجًا (ماء في حليب، خمر إلخ),"be mixed, mingled (water in milk, wine etc.)",\r
339,talaū-s,تَلَأُوس,"v. 2, III A 1",يخلط، يضيف,"mix, add",\r
339,Taluoāb y (?),تَلُأُأَاب ي,v. 1,برق صفائحي من جميع الجهات,sheet lightning from all directions,\r
339,Talay,تَلَي,v. 1,يتبع، يطارد,"follow, pursue",\r
339,talay-d,تَلَيْد,III A 3,يجعل يُتبع,have followed,\r
339,talay-t,تَلَيْت,IV A 1,ينضم إلى شخص,join someone,\r
339,talaytó-rā,تَلَيْتُرَا,nom.,رفيق، صديق,"companion, friend",\r
339,talay-s-ih,تَلَيْسِه,VI A 1,يرتبطون ببعضهم، يكوّنون رفقة، يتآخون، يختلطون,"bind themselves to one another, form a fellowship, fraternise, mix",\r
339,Tām,تَام,v. 1,طعم؛ انظر ṭām,taste; see ṭām,\r
339,Tim y,تِم ي,v. 1,يصمت، يسكت؛ مع اسم الفاعل: فقط، مجرد، ببساطة,"be silent, keep quiet; with participle: only, merely, simply",\r
340,tim-s,تِمْس,"v. 2, III A 1",يُسكت، يجعل يصمت,"silence, make silent",\r
340,Tambukā (plur. tambúk),تَمْبُكَا,s.,نوع شجر يُشرب لحاؤه شايًا ضد الزهري,tree species whose bark is drunk as tea against syphilis,\r
340,Timbáuk,تِمْبَأُك,s.,تبغ؛ انظر tinbáuk,tobacco; see tinbáuk,\r
340,Timbil y,تِمْبِل ي,v.,يجري متقاطعًا؛ انظر tinbil,run criss-cross; see tinbil,\r
340,"Tamad, timd",تَمَد تِمْد,v. 1,يحسّ، يلمس، يتناول، يمسك,"feel, touch, handle, grasp",\r
340,tamad-is,تَمَدِس,III A 2,يجعل يُلمس/يُحسّ,have touched/felt,\r
340,tamas-s,تَمَسْس,V A 1,يُلمس,be touched,\r
340,Tamfin,تَمْفِن,s.,محصول كبير، عائد مرتفع؛ انظر naf',"great yield, high return; see naf'",\r
340,Tamfyā,تَمْفْيَا,s.,نوع شجر؛ انظر tankyā,tree species; see tankyā,\r
340,Tamam,تَمَم,v. 1,1) يتمّ، يكتمل؛ 2) يُكمل، يضع في حالة حسنة,"1) be fulfilled, complete; 2) complete, put in good condition",\r
340,tamam-d,تَمَمْد,III A 3,يُكمل,make complete,\r
340,tamam-s,تَمَمْس,V A 1,يُنهى؛ يُدمّر,be finished; be destroyed,\r
340,Timtā (plur. timit),تِمْتَا,s.,ثور صغير,young bull,\r
340,Tānā (plur. tān),تَانَا,s.,وليمة تذكارية لقريب متوفّى (تذكار حبشي),memorial feast for a deceased relative (Abyssinian tazkar),\r
340,"Tinbáuk, timbáuk, tumbáuk",تِنْبَأُك تِمْبَأُك تُمْبَأُك,s.,تبغ,tobacco,\r
341,"Tinbil y, timbil y",تِنْبِل ي تِمْبِل ي,v. 1,يدور ليتجسّس على شيء، يذهب ويعود، متقاطعًا,"go round to spy something out, go back and forth, criss-cross",\r
341,"Tankyā, tamfyā (plur. tánf)",تَنْكْيَا تَمْفْيَا,s.,نوع شجر ذو عصارة سامة، Calotropis procera,"tree species with poisonous sap, Calotropis procera",\r
341,Tanāǧ,تَنَاج,v. 1,يكون محرجًا، خجلًا، مقيّدًا,"be embarrassed, ashamed, constrained",\r
341,Tanaka (plur. tanákes),تَنَكَ,s.,كأس من قصدير أو صفيح أو حديد بشكل أسطواني,"beaker of tin, sheet metal or iron in cylindrical form",تنكة\r
341,Tinkib,تِنْكِب,denom. v. 1,يدفع بعيدًا، يزيح، يشقّ طريقه عبر زحام؛ يتخلّص من أشخاص مزعجين؛ (قضائيًّا) يحيل المتنازعين إلى قاضٍ آخر,"push away, shove aside, push through a crowd; get rid of inconvenient people; (judicial) refer disputing parties to another judge",\r
341,tinkebá,تِنْكِبَ,nom.,دفع، زحام,"pushing, crowd",\r
341,tinkib-is,تِنْكِبِس,III A 2,يسبّب ازدحامًا/زحامًا,cause a crush/crowd,\r
341,tinkib-s,تِنْكِبْس,V A 1,يقع في ازدحام، يُدفع بعيدًا,"get into a crush, be pushed away",\r
341,tinkib-s-ih,تِنْكِبْسِه,VI A 1,يدفع بعضهم بعضًا,push one another,\r
341,Tankal (plur. tanákel),تَنْكَل,s.,ذراع؛ مرفق، ذراع (قياس),"arm; elbow, ell (measure)",\r
341,Tankaūad y (?),تَنْكَأُوأَد ي,v. 1,يسير خلف فرقة/قطيع، يختم الموكب,"march behind a troop/herd, close the procession",\r
341,Tunkrá (plur. tunkír),تُنْكْرَ,s.,حجر متدحرج,rolling stone,\r
341,tunkri-s,تُنْكْرِس,"denom. v. 1, III A 1",يُدحرج,set rolling,\r
342,tunkri-r,تُنْكْرِر,IV A 3,يأتي متدحرجًا، متقلّبًا,"come rolling, tumbling",\r
342,tunkri-r-s,تُنْكْرِرْس,v.,يجعل يُدحرج، يُدحرج,"have rolled, be rolled",\r
342,Tankáy,تَنْكَي,v. 1,1) يعرج؛ 2) يتسلّل بجهد,1) limp; 2) sneak in laboriously,\r
342,"Teneqṭá (indiv. -rā, plur. -tat)",تِنِقْطَ,s.,نوع نبات، Guizotia villosa,"plant species, Guizotia villosa",\r
342,Tenzā,تِنْزَا,s.,قيامة، بعث,resurrection,\r
342,Tanšina,تَنْشِنَ,s.,حماة؛ انظر anšin,mother-in-law; see anšin,\r
342,Tantan I,تَنْتَن إِ,v. 1,يعتني بمريض بعناية,care for a sick person carefully,\r
342,tantan-is,تَنْتَنِس,III A 2,يسلّم إلى رعاية حسنة,give into good care,\r
342,tantan-s,تَنْتَنْس,V A 1,يُعتنى به جيدًا,be well cared for,\r
342,Tantan II,تَنْتَن إِإِ,v. 1,يحقّق، يستفسر؛ انظر ṭanṭan,"investigate, inquire; see ṭanṭan",\r
342,Tantúrä (plur. tantúr),تَنْتُرَ,s.,نوع نحل؛ tantúrúχ عسل هذا النحل,bee species; tantúrúχ honey of this bee,\r
342,Tantaruwá,تَنْتَرُوَ,nom. pr.,مكان على هضبة كرن,place on the plateau of Keren,\r
342,Tuḥān,تُحَان,s.,موسم بعد منتصف الصيف حين يستعد المطر المداري ببرق صفائحي، ثم يبدأ موسم المطر؛ مفرد tuḥāná شهر من ذلك الموسم,"season after midsummer when tropical rain prepares with sheet lightning, then rainy season begins; sing. tuḥāná a month of that season",\r
342,tuḥāniux,تُحَانِأُخ,adj.,متعلّق بموسم التونغان (مثل Mika'el tuḥāniux arbá),belonging to the tungan season (e.g. Mika'el tuḥāniux arbá),\r
342,Tar y,تَر ي,v. 1,1) ينطلق في الطريق، يرحل؛ 2) يبدأ، يشرع (أيضًا tar aǧ، tar y),"1) set out on the way, depart; 2) begin, commence (also tar aǧ, tar y)",\r
342,tar-s,تَرْس,"v. 2, III A",يبدأ، يشرع,"begin, commence",\r
342,Tarí,تَرِ,s. f.,وقت محدد، نقطة زمنية معيّنة؛ تتابع، ترتيب,"fixed time, appointed point in time; sequence, order",\r
342,Tōr'ā (plur. -t),تُورْءَا,s.,نوع شجيرة، cissus,"shrub species, cissus",\r
343,Tar'id,تَرْءِد,nom. pr. m.,(اسم علم),(proper name),\r
343,Tor'uwá,تُرْءُوَ,nom. pr.,قبيلة ساهو,a Saho tribe,\r
343,Taref (plur. atráf),تَرِف,s.,حفيد، نسل، جيل,"grandchild, descendant, generation",\r
343,Tarjam,تَرْيَم,v. 1,يفسّر، يترجم، يشرح,"interpret, translate, explain",ترجمة\r
343,tarjám-nā,تَرْيَمْنَا,nom. act.,تفسير,interpreting,\r
343,tirjím,تِرْيِم,subst.,ترجمة، تفسير,"translation, interpretation",\r
343,tarjamáuχ,تَرْيَمَأُخ,relat.,مترجم، مفسّر,"interpreter, translator",\r
343,Terkán (plur. terdken),تِرْكَن,s.,سكّة المحراث,ploughshare,\r
343,Tarangí (plur. tarángeg),تَرَنْجِ,s. f.,رواق، قاعة، غرفة متاحة لجميع الزوار,"porch, hall, room accessible to all visitors",\r
343,Tarunkúi (plur. tarinkúk),تَرُنْكُإِ,s. f.,أخت الزوجة، سلفتها,"sister-in-law, wife's sister",\r
343,Taras,تَرَس,v. 1,يسأل، يستفسر (= wānqar)؛ tarras II يسأل كثيرًا,"ask, inquire (= wānqar); tarras II ask often",درس\r
343,tarrasá,تَرْرَسَ,nom.,استجواب مؤلم,painful interrogation,\r
343,tarras-d,تَرْرَسْد,denom. v. 1,يعذّب بالأسئلة، يزعج,"torment with questions, molest",\r
343,Tars,تَرْس,v. 2,يبدأ، يشرع؛ انظر tar y,"begin, commence; see tar y",\r
343,Tart,تَرْت,v. 1,يتناوب، يأخذ أدوارًا، يأتي بالترتيب,"alternate, take turns, come in order",\r
343,tartá,تَرْتَ,nom.,صفّ، ترتيب,"row, order",\r
343,tart-id,تَرْتِد,III A 4,يتبع الترتيب الثابت المقرر,follow the prescribed fixed order,\r
343,tart-is,تَرْتِس,III A 2,يتبع الترتيب الثابت المقرر,follow the prescribed fixed order,\r
343,Tart-ux (?),تَرْتُخ,adj.,يتيم الوالدين، يتيم؛ انظر ṭarar,"parentless, orphaned; see ṭarar",\r
343,Tartar,تَرْتَر,v. 1,يُشرر، يبعث شررًا (نار),"spark, emit sparks (fire)",\r
343,terterá,تِرْتِرَ,nom.,شررة,spark,\r
343,tirtir y,تِرْتِر ي,denom. v. 1,= tartar (يُشرر),= tartar (spark),\r
343,Tesá-Gērgis,تِسَجِيرْجِس,nom. pr. m.,(اسم علم),(proper name),\r
343,Tasfá,تَسْفَ,s.,أمل، توقّع,"hope, expectation",\r
343,Taskal,تَسْكَل,v. 1,يشعر باشمئزاز/نفور من طعام تناول منه كثيرًا,feel disgust/loathing for a food one has taken too much of,\r
344,Tāsás,تَاسَس,s. coll.,نوع شجيرة، Dodonea viscosa؛ مفرد tāsāsā؛ أوراق مضغوطة في ماء مسهّلًا، خشب راتنجي للمشاعل/حمّام الدخان,"shrub species, Dodonea viscosa; sing. tāsāsā; pressed leaves in water as purgative, resinous wood for torches/smoke-bath",\r
344,Taziz y,تَزِز ي,v. 1,يُخرج ريحًا، يفسو؛ انظر tiz y,"break wind, let a fart escape; see tiz y",\r
344,Testús (plur. teštites),تِسْتُس,s.,كذّاب (= buḥnā),liar (= buḥnā),\r
344,"Tās (indiv. -rā, plur. -t)",تَاس,s.,أبو طيط، زقزاق (Hoplopterus tectus),"lapwing, kibitz (Hoplopterus tectus)",\r
344,Tis y,تِس ي,v. 1,يُخرج ريحًا (= taziz y),break wind (= taziz y),\r
344,Taskiliyá (plur. taskilí),تَسْكِلِيَ,s.,رجل من حماسين؛ حبشي عمومًا,man from Hamasen; Abyssinian in general,\r
344,Tā,تَا,adj.,واحد، الواحد — الآخر؛ وحده، مفرد,"one, the one — the other; alone, single",\r
344,Tuw,تُو,v. 1,يدخل، يدخل (= atay),"enter, go in (= atay)",\r
344,tū-s,تُوس,III A 1,يُدخل، يجلب إلى الداخل,"lead in, bring in",\r
344,tū-s-is,تُوسِس,III B 1,يجعل يُدخَل,have led in,\r
344,tā-s-t,تَاسْت,V C 1,يُقدّم، يُدخَل,be introduced,\r
344,"Tāwinā (plur. tāwin, u. tāwinā)",تَاوِنَا,s.,قماش، ثوب,"cloth, garment",\r
344,Tāinā,تَاإِنَا,s.,1) دخان، حمّام دخان، دخان من حرق أخشاب عطرة؛ 2) عرق يُنتج صناعيًّا في حمّام الدخان,"1) smoke, smoke-bath, smoke from burning fragrant woods; 2) sweat artificially produced in smoke-bath",\r
345,tāina-t,تَاإِنَت,"denom. v. 1, IV A 1",يأتي ليعرق في حمّام الدخان,come to sweat in the smoke-bath,\r
345,Tay,تَي,adv.,انظر هناك، ها هو (tay abú-ka = an kū ejer أنا أبوك),"see there, voilà (tay abú-ka = an kū ejer I am your father)",\r
345,Ṭa'ā,طَءَا,nom. pr.,سلف الهلهل,ancestor of the Halhal,\r
345,Ṭa'á birá,طَءَ بِرَ,s.,أرض هلهل,the land Halhal,\r
345,Ṭa'á-qūr (adj. Ṭa'á-qūr-d-ux),طَءَقُور,s.,بنو Ṭa'a، سكان هلهل,"the Beni-Ṭa'a, inhabitants of Halhal",\r
345,Ṭa'ed,طَءِد,s.,ذرة محمّصة، تُحمّص في مقلاة حتى تنفجر القشور ويظهر اللب الأبيض؛ طعام فاخر,"roasted durra, roasted in a pan until husks burst and white kernel shows; delicacy",\r
345,Ṭa'an,طَءَن,v. 1,يطحن، يسحق الحبوب على حجر إلى دقيق,"grind, crush grain on stone to meal",طحن\r
345,ṭe'nā,طِءْنَا,nom. act.,عمل الطحن، طحن الحبوب,"work of grinding, grain-grinding",\r
345,ṭa'an-dári,طَءَنْدَرِ,relat.,طاحنة، خادمة تطحن الحبوب,"female grinder, maid who grinds grain",\r
345,matqán (plur. matqáqen),مَتْقَن,s.,حجر رحى، الحجر الكبير السفلي الذي تُطحن عليه الحبوب بـ manji,"millstone, lower large stone on which grain is ground with manji",\r
345,matqán-ux,مَتْقَنُخ,adj.,متعلّق بحجر الرحى,belonging to millstone,\r
345,ṭa'an-is,طَءَنِس,III A 2,يجعل يُطحن,have ground,\r
345,ṭa'an-s,طَءَنْس,V A 1,يُطحن,be ground,\r
345,ṭa'ansáuχ (?),طَءَنْسَأُخ,relat.,مطحون,ground,\r
345,Ṭa' y,طَء ي,v. 1,يخرج إلى سهب واسع، إلى المرعى (ماشية)، يذهب راعيًا إلى المرعى (= zagar),"go out into wide steppe, to pasture (cattle), go as herdsman to pasture (= zagar)",\r
345,ṭa'-nā,طَءْنَا,nom. act.,خروج,going out,\r
345,"ṭe'á, ṭi'á",طِءَ طِءَ,nom. abst.,خروج في مهمة/عمل,going out on an errand/business,\r
346,ṭa'-s,طَءْس,"v. 2, III A 1",يُخرج، يطرد؛ يجعل يذهب، ينتزع (= dir-s),"lead out, drive out; make go away, tear away (= dir-s)",\r
346,Ṭa'ed,طَءِد,v. 1,يضرب، يضرب (= šaqed),"beat, strike (= šaqed)",\r
346,Ṭu'úm,طُءُم,adj.,حلو (báher ṭu'úm النيل)؛ انظر ṭām,sweet (báher ṭu'úm the Nile); see ṭām,\r
346,"Ṭa'anb, ṭa'amb",طَءَنْب طَءَمْب,v. 1,يضرب، يضرب؛ يدرس الحبوب؛ مجازًا يتخذ اتجاهًا/طريقًا,"beat, strike; thresh grain; fig. take a direction/road",\r
346,ṭa'anb-endá (?),طَءَنْبِنْدَ,nom. act.,ضرب,beating,\r
346,ṭa'anbá,طَءَنْبَ,subst.,ضربة، ضربة,"blow, stroke",\r
346,ṭa'anb-is,طَءَنْبِس,III A 2,يجعل يُضرب,have beaten,\r
346,ṭa'anb-ist,طَءَنْبِسْت,V A 2,يُضرب؛ انعكاسيًّا ينطلق في اتجاه,be beaten; reflex. strike in a direction,\r
346,ṭa'anb-ist-ih,طَءَنْبِسْتِه,VI A 2,يضرب بعضهم بعضًا,beat one another,\r
346,ṭa'anb-ih-is,طَءَنْبِهِس,VI B,يعطي مناسبة لشجار، يثير قتالًا,"give occasion for a brawl, provoke a fight",\r
346,Ṭāba (plur. ṭaf),طَابَ,s.,نوع حبوب، Poa abessinica (تيف),"grain species, Poa abessinica (teff)",\r
346,Ṭibb y,طِبْب ي,v. 1,يمطر ضعيفًا، يرذّ؛ يقطر، يسيل قطرة قطرة,"rain weakly, drizzle; drip, trickle down",\r
346,ṭibb ṭibb y,طِبْب طِبْب ي,v.,يقطر، يسيل,"drip, trickle",\r
346,Ṭub (plur. ṭaf),طُب,s.,طوب، آجر,brick,طوب\r
346,Ṭabe',طَبِء,v. 1,يكون فخورًا؛ انظر a. tab',be proud; see a. tab',\r
346,Ṭabaq,طَبَق,rad. inus.,(جذر؛ انظر ṭamaq، tinbáuk),"(root; see ṭamaq, tinbáuk)",\r
346,ṭabaq-s,طَبَقْس,"v. 2, III A 1",يغمس، يغمر,"dip in, immerse",\r
346,"Ṭabanjá, ṭabanyá",طَبَنْيَ طَبَنْيَ,s.,مسدّس,pistol,\r
346,Ṭabas,طَبَس,v. 1,يصبح مبللًا,become wet,\r
346,ṭebsá,طِبْسَ,nom.,بلل، رطوبة,"wetness, moisture",\r
346,ṭabasáuχ,طَبَسَأُخ,relat.,مبلل,wet,\r
347,tabas-d,تَبَسْد,v. III A 3,يبلّل؛ يجعل مبللًا,to wet; make wet,\r
347,tabas-ist,تَبَسِسْت,v. V A 2,يُبلّل؛ يُرطّب,to be wetted; be moistened,\r
347,ṭabītā (plur. ṭabīt; indiv. ṭabitā-rā),طَبِيتَا,s.,خبز ناعم,fine bread,\r
347,ṭibīt and dibīt (plur. aṭbāt),طِبِيت أَنْد دِبِيت,s.,أرض اكتُسبت بالحرب، أو أرض/قطعان أُخذت أولًا في الحيازة؛ غنيمة حرب، خاصة القطعان المأسورة,"land acquired by war, or land/herds first taken into possession; war booty, esp. captured herds",\r
347,ṭebīt (plur. ṭebāyīt),طِبِيت,s.,رهينة,hostage,\r
347,ṭaf,طَف,s. collect.,تيف (حبوب)؛ انظر ṭābā,tef (grain); see ṭābā,\r
347,ṭif / ṭiff and ṭif y,طِف / طِفْف أَنْد طِف ي,v. 1,يبصق؛ يبصق,to spit out; spit,تف\r
347,ṭafeh,طَفِه,v. 1,1) ينتشر، يتخذ مكانًا، يجلس؛ 2) يكون جاهزًا، مرتبًا، راغبًا,"1) to spread out, take a place, sit down; 2) be ready, in order, willing",\r
347,ṭafhā,طَفْهَا,nom.,اتساع؛ استعداد,breadth; readiness,\r
347,ṭafhāux,طَفْهَاأُخ,adj.,واسع، عريض؛ راغب,"broad, wide; willing",\r
347,ṭafh-id,طَفْهِد,v. III A 4,ينشر، يجهّز,"to spread out, prepare",\r
347,ṭafh-id-is,طَفْهِدِس,v. III B 4,يجعل يُجهّز، يجعل جاهزًا,"to have prepared, have made ready",\r
347,ṭafh-ist,طَفْهِسْت,v. V A 2,يُنشَر، يُرتّب، يُجهّز,"to be spread out, put in order, prepared",\r
347,ṭefrā (plur. ṭifir),طِفْرَا,s.,جندي,soldier,\r
347,ṭagab,طَجَب,v. 1,يكون شبعان، ميسورًا، غنيًّا,"to be sated, well-off, rich",شبّع (?) / شبع\r
347,ṭaq,طَق,v. 1,يكون ثقيلًا؛ انظر ṭaq,to be heavy; see ṭaq,\r
347,ṭaqab and takab,طَقَب أَنْد تَكَب,v. 1,يخيط، يخيط معًا,"to sew, sew together",\r
347,ṭaqab-nā,طَقَبْنَا,nom. act.,خياطة,sewing,\r
347,ṭaqabá and ṭaqbá,طَقَبَ أَنْد طَقْبَ,subst.,درز، خياطة,seam,\r
348,ṭaqab-is,طَقَبِس,v. III A 2,يجعل يُخاط,to have sewn,\r
348,ṭaqab-s,طَقَبْس,v. V A 1,يُخاط,to be sewn,\r
348,ṭaqlal,طَقْلَل,v. 1,1) يلفّ، يلفّ؛ 2) يخترق، يطعن عبر,"1) to wind up, roll up; 2) to pierce, stab through",\r
348,ṭigená (plur. ṭiqin),طِجِنَ,s.,مطر مستمر,persistent rain,\r
348,ṭuqūrō,طُقُورُو,nom. pr. m.,اسم علم,proper name,\r
348,ṭal y,طَل ي,v. 1,1) يكون نقيًّا، صافيًا (ماء)؛ 2) يحوم، يتدلّى، مثلًا على جذع شجرة,"1) to be pure, clear (water); 2) to hover, hang, e.g. on a tree trunk",\r
348,ṭāla (plur. ṭal),طَالَ,s.,لون أحمر داكن؛ ماشية مصبوغة هكذا,dark-red colour; cattle dyed so,\r
348,ṭil,طِل,s.,روث الجمال/الماعز/الغنم (براز كروي الشكل)؛ مفرد ṭelá,dung of camels/goats/sheep (ball-shaped excrement); sing. ṭelá,\r
348,ṭala',طَلَء,v. 1,يُخرج؛ انظر ṭalaq,to let out; see ṭalaq,\r
348,ṭilūχ,طِلُوخ,n. pr.,اسم جبل في أد-دمات,name of a mountain in Ad-damat,\r
348,ṭalaq / ṭaluq and ṭala',طَلَق / طَلُق أَنْد طَلَء,v. 1,1) يحرّر (من سلطة الأب)، يعلن بالغًا؛ يحرّر/يطلّق/ينبذ امرأة؛ 2) يطلق، يحلّ ما هو مربوط؛ 3) يبرئ من دين,"1) to release (from paternal authority), declare of age; release/divorce/repudiate a woman; 2) let go, loosen what is bound; 3) acquit of a debt",طلق\r
348,ṭalaqá,طَلَقَ,nom.,حرية,freedom,\r
348,ṭalaq-āuχ,طَلَقَاأُخ,relat./adj.,حرّ,free,\r
348,ṭalaq-is,طَلَقِس,v. III A 2,يجعل مستقيمًا/سالكًا (طريقًا)؛ يشفي، يجعل صالحًا للاستعمال,"to make straight/passable (a road); heal, make usable",\r
348,ṭalaq-d and ṭala'-d,طَلَقْد أَنْد طَلَءْد,v. III A 3,يجعل تُعطى الحرية، يتوسّل إطلاق الأسرى، يجعل يُحرّر,"to have freedom given, beg prisoners free, have freed",\r
348,ṭalaq-s,طَلَقْس,v. V A 1,يُحلّ، يُحرّر، يُطلق؛ يُطلق سراحه,"to be loosened, freed, released; be let loose",\r
348,ṭalaqāuχ,طَلَقَاأُخ,relat.,محرّر؛ مطلق,freed; released,\r
348,ṭalaq-s-īn,طَلَقْسِين,v. VI A 1,يتهاجمون,to go at each other,\r
349,ṭalgīsā (plur. ṭalqīs),طَلْجِيسَا,s.,شجرة تين (Ficus lutea),fig tree (Ficus lutea),\r
349,ṭelālē and Ṣelātē,طِلَالِي أَنْد صِلَاتِي,n. pr.,اسم المكان الرئيسي في جوشوفا,name of the chief place of Dschufa,\r
349,ṭellā (plur. ṭilil),طِلْلَا,s.,مرشّة؛ قطرات خفيفة,sprinkler; light drops,\r
349,ṭilil y,طِلِل ي,denom. v. 1,يرشّ، يقطر (لازم)؛ يتسرّب عبر (ماء)؛ يكون رطبًا؛ أخضر,"to spray, drip (intrans.); seep through (water); be moist; green",\r
349,ṭalam,طَلَم,v. 1,يخدع، يغشّ، يخون، يكون غير وفي، ينقض كلمته؛ يختلس,"to deceive, cheat, betray, be faithless, break one's given word; embezzle",ظلم\r
349,ṭalam-d,طَلَمْد,v. III A 3,يغوي، يحثّ,"to seduce, incite",\r
349,ṭalam-d-is,طَلَمْدِس,v. III B 3,يجعل يُغوى,to have seduced,\r
349,ṭalam-s,طَلَمْس,v. V A 1,يُخدع,to be deceived,\r
349,ṭalṭal,طَلْطَل,v. 1,يتدلّى، يتدلّى,"to dangle, hang",\r
349,ṭalṭal-s,طَلْطَلْس,v. V A 1,يُشنق,to be hanged,\r
349,ṭildy,طِلْدْي,s.,حليب بقرة دافئ طازج الحلب,freshly milked warm cow's milk,\r
349,ṭām,طَام,v. 1,1) يستمتع، يناسب، يُرضي؛ 2) يتذوّق، يجرّب (طعامًا),"1) to enjoy, agree with, please; 2) to taste, try (food)",طعم\r
349,ṭāmá,طَامَ,nom. act.,طعم,taste,\r
349,ṭu'īm,طُءِيم,adj.,حلو,sweet,\r
349,ṭāmtām,طَامْتَام,v. II 1,يُرضي كثيرًا؛ يجد متعة كبيرة في,to please greatly; find great pleasure in,\r
349,ṭāmtāmá (plur. ṭāmtām),طَامْتَامَ,nom.,متعة كبيرة,great pleasure,\r
349,ṭām-is / ṭām-s,طَامِس / طَامْس,v. III A 2 / III A 1,يجعل يتذوّق، يجرّب,"to let taste, try",\r
350,ṭām-it,طَامِت,v. IV A 2,يُجعَل لذيذًا,to be made tasty,\r
350,ṭam',طَمْء,v. 1,يمسك بقوة، لا يترك من اليد؛ يكون جشعًا,"to hold fast, not let out of hand; be greedy",\r
350,ṭam'á (plur. ṭame'),طَمْءَ,nom.,ملكية؛ حيازة,property; possession,\r
350,ṭambaluq,طَمْبَلُق,v. 1,يسقط/يغوص في الماء ويغرق فيه، ينزل تحت,"to fall/plunge into water and sink in it, go under",\r
350,ṭamballaq,طَمْبَلْلَق,v. (intens.),يغرق ببطء في الماء من السطح إلى القاع,to sink slowly in water from surface to bottom,\r
350,ṭambillāq,طَمْبِلْلَاق,partic.,غارق؛ مختفٍ في العمق,sunk; vanished in the depth,\r
350,timbilīq y / tinbilīq y,تِمْبِلِيق ي / تِنْبِلِيق ي,denom. v. 1,يغوص متناثرًا في الماء ويغرق فيه,to plunge splashing into water and sink in it,\r
350,ṭamaq,طَمَق,v. 1,يعمّد,to baptize,\r
350,ṭamqát,طَمْقَت,nom.,معمودية,baptism,\r
350,ṭamaq-s,طَمَقْس,v. V A 1,يُعمّد,to be baptized,\r
350,ṭammū / ṭammū-rā (plur. ṭamdmin) (?),طَمْمُو / طَمْمُورَا,s.,محفظة جلدية صغيرة للنقود إلخ,small leather purse for money etc.,\r
350,ṭin and ṣin,طِن أَنْد صِن,s.,اشمئزاز، كراهية، احتقار,"disgust, hatred, contempt",\r
350,ṭanṭ,طَنْط,v. 1,يرعد ويبرق بعنف,to thunder and lighten violently,\r
350,ṭanṭá,طَنْطَ,nom.,قصف رعد أو ضربة برق,thunderclap or lightning stroke,\r
350,ṭanṭan and tantan y / ṭūnṭūn y,طَنْطَن أَنْد تَنْتَن ي / طُونْطُون ي,v. 1,يتجسّس، يبحث؛ يسأل,"to spy out, search; question",\r
350,ṭanṭuná,طَنْطُنَ,nom.,بحث، استفسار,"search, inquiry",\r
350,ṭanṭan-is,طَنْطَنِس,v. III A 2,يجعل يُبحث,to have searched,\r
350,ṭanṭan-s,طَنْطَنْس,v. V A 1,يُبحث عنه,to be sought,\r
350,ṭanṭan-s-īn,طَنْطَنْسِين,v. VI A 1,يسأل بعضهم بعضًا,to question each other,\r
350,ṭar y,طَر ي,v. 1,1) يقفز، يقفز إلى أسفل؛ 2) يبدأ,"1) to spring, jump down; 2) to begin",\r
350,ṭarī (plur. ṭadil),طَرِي,s.,لحم الظهر، مشوي الخاصرة، قطعة خاصرة,"back meat, loin roast, loin piece",\r
351,ṭir,طِر,s.,قطن؛ خيط؛ مفرد ṭerá,cotton; thread; sing. ṭerá,\r
351,ṭir y,طِر ي,v. 1,يرشّ/يُشرر (نار),to spray/spark (fire),\r
351,ṭare' and ṭare' I,طَرِء أَنْد طَرِء إِ,v. 1,يصرخ، ينوح,"to cry out, lament",\r
351,ṭer'á,طِرْءَ,nom.,صرخة؛ نواح,cry; lament,\r
351,ṭar'āuχ,طَرْءَاأُخ,relat.,صارخ؛ نائح,crying; lamenting,\r
351,ṭare' II,طَرِء إِإِ,rad. inus.,(جذر غير مستعمل؛ انظر ṭar'-id),(unused root; see ṭar'-id),\r
351,ṭar'-id,طَرْءِد,v. III A 3,يُرضي، يُشبع,to satisfy,\r
351,ṭrif y,طْرِف ي,v. 1,يرشّ الماء (لازم),to spray water (intrans.),\r
351,trif-s,تْرِفْس,v. 2,يرشّ (متعدٍّ),to spray (trans.),\r
351,ṭaraq,طَرَق,v. 1,يدفع دية عن رجل مقتول لأقاربه,to pay blood-money for a slain man to his relatives,\r
351,ṭāreq,طَارِق,nom.,دية؛ تطهير؛ عائلات مرتبطة بالدم,blood-money; purification; families bound by blood,\r
351,Gabra-Ṭarqé,جَبْرَطَرْقِ,nom. pr.,اسم علم لسلف البيلين,proper name of the Bilin ancestor,\r
351,ṭarar I and tarar y,طَرَر إِ أَنْد تَرَر ي,v. 1,يكون تعيسًا، مهجورًا، بلا والدين؛ يكون يتيمًا,"to be unfortunate, forsaken, have no parents; be an orphan",\r
351,ṭrar,طْرَر,nom.,حالة اليتم,state of orphanhood,\r
351,ṭrár-uχ / ṭrát-uχ (fem. ṭrát-rī),طْرَرُخ / طْرَتُخ,adj.,1) طفل يتيم؛ 2) شخص لا يهتم به أحد، متشرّد، جوّال,"1) orphan child; 2) person nobody cares for, tramp, vagabond",\r
351,ṭarar-d,طَرَرْد,v. III A 3,يُيتّم، يسلب الأطفال والديهم,"to make orphans, rob children of parents",\r
351,ṭarār II,طَرَار إِإِ,s.,تاج الرأس؛ أعلى التاج,crown of the head; top of crown,\r
351,ṭarṭar and tartar y,طَرْطَر أَنْد تَرْتَر ي,v. 1,يتمايل ذهابًا وإيابًا؛ يذرّي، يغربل، ينظّف؛ يكون سريعًا، رشيقًا، سريعًا,"to sway to and fro; wind, sift, clean; be quick, nimble, fast",\r
351,anṭarṭarō,أَنْطَرْطَرُو,s.,ورقة سنا (مسهّل),senna leaf (purgative),سنا\r
351,ṭaray,طَرَي,rad. inus.,(جذر غير مستعمل؛ انظر a-ṭray-d),(unused root; see a-ṭray-d),\r
351,a-ṭray-d,أَطْرَيْد,v. caus.,يجعل يكتسب,to let acquire,\r
351,ṭiṭi / ṭiṭi-rā,طِطِ / طِطِرَا,s.,كمان,violin,\r
351,ṭeṭe'á (plur. ṭiṭe'),طِطِءَ,s.,خنفساء (حشرة),cockchafer (beetle),\r
352,ṭaṭālō / ṭaṭālō-rā,طَطَالُو / طَطَالُورَا,s.,نوع شجيرة (Rhus viminalis),shrub species (Rhus viminalis),\r
352,ṭaṭam,طَطَم,v. 1,يكسر/يعضّ جسمًا صلبًا، من جذور، أغصان، فاكهة,"to crack/bite a hard object, of roots, twigs, fruit",\r
352,finṭirā ṭaṭam,فِنْطِرَا طَطَم,s.,نوع نبات معيّن تأكله الماعز بسرور,a certain plant species gladly eaten by goats,\r
352,-wā,وَا,postp.,إلى، عند، بجانب؛ هكذا، بهذا الشكل,"to, at, by; so, thus",\r
352,endā-wā,إِنْدَاوَا,adv.,هكذا,so,\r
352,na-wā,نَوَا,adv.,أيضًا؛ هكذا,also; so,\r
352,šer-wā,شِرْوَا,phrase,بالصحة! (تحية),by health! (greeting),\r
352,ajá-wā,أَيَوَا,interj.,كلمة تهديد: انتظر!,threatening word: wait!,\r
352,wō,وُو,interj.,يا! آه! هيه!,o! oh! he!,\r
352,wā'ad,وَاءَد,v. 1,يؤكّد، يمثّل قضيته؛ انظر waqad,"to assert, represent one's cause; see waqad",\r
352,wā' y,وَاء ي,v. 1,يبكي، يصرخ باكيًا,"to cry, cry aloud",\r
352,maā'ī,مَأَاءِي,nom.,بكاء؛ صراخ,cry; shouting,\r
352,wā'ab / wa'ab and wa'eb / ma'eb / ma'eb,وَاءَب / وَءَب أَنْد وَءِب / مَءِب / مَءِب,v. 2,يلعب، يضحك، يتسلّى؛ يضحك على، يسخر,"to play, laugh, amuse oneself; laugh at, mock",لعب\r
352,wa'ab-d,وَءَبْد,v. III A 3,يدعو إلى اللعب؛ يحثّ على الضحك,to invite to play; incite to laugh,\r
352,wa'ab-s,وَءَبْس,v. V A 1,يُضحك عليه,to be laughed at,\r
352,wā'āga / wa'āga (plur. wa'āg),وَاءَاجَ / وَءَاجَ,s.,قرد غينون رمادي مخضرّ (Cercopithecus griseo-viridis),grey-green guenon monkey (Cercopithecus griseo-viridis),ابو (?) / نسناس صغير\r
352,wā'ila,وَاءِلَ,s.,مجلس، اجتماع مجلس,council assembly,\r
352,wa'īl (plur.),وَءِيل,s.,أجر يوم,day's wages,\r
352,wābrā (plur. wāfer),وَابْرَا,s.,نوع سحلية,a kind of lizard,\r
353,wad I,وَد إِ,1) s.; 2) interj.,1) ابن؛ انظر walad؛ 2) مرحى!,1) son; see walad; 2) hurrah!,\r
353,wad II,وَد إِإِ,v. 1,ينشر، يبسط,"to spread out, spread",\r
353,wadad,وَدَد,v. 1,لا يريد، يرفض,"to not want, refuse",\r
353,waddadnā,وَدْدَدْنَا,nom. act.,رفض,refusal,\r
353,waddad-is,وَدْدَدِس,v. III A 2,يغرس النفور,to instil aversion,\r
353,waddas-s,وَدْدَسْس,v. V A 1,يُرفض,to be refused,\r
353,wadāh,وَدَاه,1) interj.; 2) s.,1) تحية: سلام! بركة!؛ 2) مرعى صباحي للأبقار قبل الحلب,1) greeting: hail! blessing!; 2) morning pasture of cows before milking,\r
353,wadaq (plur. addāq),وَدَق,s.,شقّ جبلي، وادٍ ضيق,"mountain cleft, gorge",\r
353,wudāq y,وُدَاق ي,v. 1,يجامع,to have intercourse (coire),\r
353,wadan (plur. wazan),وَدَن,s.,1) بطن، قلب؛ 2) غرفة داخلية في البيت لا يصلها الغرباء، حجرة نوم، أيضًا مخزن,"1) belly, heart; 2) inner room of house inaccessible to strangers, sleeping chamber, also storeroom",بطن\r
353,wadintet,وَدِنْتِت,nom. pr. loci,المكان الرئيسي للبدشوك,chief place of the Bedschuk,\r
353,wāg (plur. wāg-āt),وَاج,s.,وهج نار؛ لمعان نار,fire-glow; gleam of fire,\r
353,wag,وَج,rad. inus.,(جذر غير مستعمل؛ انظر wadā),(unused root; see wadā),\r
353,wadā,وَدَا,nom.,غضب، نزاع، ثورة، معركة,"anger, strife, revolt, battle",\r
353,wādī-s,وَادِيس,v. III A 1,يثير الغضب,to excite anger,\r
353,wādī-s-is,وَادِيسِس,v. III B 2,يجعل يُثار الغضب,to have anger instigated,\r
353,wādī-t,وَادِيت,v. IV A 1,يغضب، يتشاجر، يقاتل,"to be angry, quarrel, fight",\r
353,wagarā (plur. wāgar),وَجَرَا,s. collect.,شجرة زيتون (Olea chrysophylla),olive tree (Olea chrysophylla),\r
353,wagarā duqūāla,وَجَرَا دُقُوأَالَ,s.,viscum tuberculatum (هدال على الزيتون),viscum tuberculatum (mistletoe on olive),\r
353,wagard-lābduχ,وَجَرْدْلَابْدُخ,nom. pr.,اسم جبل جنوب شرق مرتفعات عامر,name of a mountain southeast of the 'Amer highland,\r
354,wāger,وَاجِر,s.,صدى,echo,\r
354,wāgr-uχ,وَاجْرُخ,adj./relat.,يسخر من آخر بتقليد صوته؛ مهرّج,mocking another by imitating his voice; joker,\r
354,wījūw,وِييُوو,v.,يرعى، يرعى,"to graze, pasture",\r
354,wījūd,وِييُود,nom.,مرعى؛ مرج,pasture; meadow,\r
354,galā wījūd,جَلَا وِييُود,s.,مرعى عجول,calf pasture,\r
354,gar-wījūχ,جَرْوِييُوخ,s.,وادٍ في أدمات (مرعى عجول),a wadi in Adamat (calf pasture),\r
354,wah,وَه,s.,سقوط، دمار,"downfall, destruction",\r
354,wah,وَه,v. 2,يدمّر؛ يبيد,to destroy; annihilate,\r
354,wuh y,وُه ي,v. 1,ينبح,to bark,\r
354,wahad,وَهَد,v. 1,(وجود الجذع غير مؤكد؛ انظر المناقشة),(existence of stem uncertain; see discussion),\r
354,duāuχ / duāuχ (?) ,دُأَاأُخ / دُأَاأُخ,relat.,فقير، بائس؛ أصمّ أبكم,"poor, wretched; deaf-mute",\r
354,tawahāri,تَوَهَارِ,relat. fem.,فقيرة (مؤنث),poor (fem.),\r
354,wuhtr,وُهْتْر,s.,ثور؛ تعجّب حثّ: هيا! إلى المعركة!,bull; interj. exhortation: up! to battle!,\r
354,wāhram (plur. wāhdrem),وَاهْرَم,s.,مستقيم؛ سجق كبير يُصنع منه,rectum; large sausage made from it,\r
354,walaṭ,وَلَط,v. 1,يبتلع، يزدرد,"to swallow, gulp down",\r
355,walaṭ-s,وَلَطْس,v. V A 1,يُبتلع؛ يغرق في الماء,to be swallowed; drown in water,\r
355,wāhāy,وَاهَاي,intj.,هوي! هيه!,ho! he!,\r
355,wāka / wāka (plur. wāak),وَاكَ / وَاكَ,s.,ضبع مرقّط (Hyaena crocuta),spotted hyena (Hyaena crocuta),\r
355,wāki-ux,وَاكِأُخ,adj. poss.,متعلّق بالضبع,belonging to hyena,\r
355,wakaf,وَكَف,v. 1,يأخذ لنفسه، يقبل، ويتنازل عن جزء من ملكه,"to take to oneself, accept, and cede part of one's property",\r
355,wāqi,وَاقِ,nom. pr.,اسم مكان في حماسين,name of a place in Hamasen,\r
355,waqad (nebenform wa'ad),وَقَد,v. 1,يدردش، يتحدث، يجادل؛ يؤكّد شيئًا، يدافع عن رأيه,"to chat, talk, argue; assert something, stand up for one's opinion",\r
355,waq-ist-īn,وَقِسْتِين,v. VI A 2,يتجادلون بالكلمات,to dispute with each other in words,\r
355,wāqdəm (plur. wāqdəm),وَاقْدْم,s.,نير؛ نير على سكّة المحراث العارية,yoke; yoke on the naked ploughshare,\r
355,waqac,وَقَتش,v. 1,يدوس إلى قطع، يقطع، يضرب,"to stamp to pieces, cut down, strike down",\r
355,waqet,وَقِت,s.,وقت؛ ساعة,time; hour,\r
355,waqay,وَقَي,v. 1,يكون حكيمًا، مدبّرًا، قادرًا، كفؤًا في أي مهمة، يستحق التفضيل على الآخرين,"to be prudent, domestic, capable, efficient in any task, deserve preference over others",\r
355,waqdy,وَقْدْي,nom.,قدرة، اجتهاد، حماس,"capability, diligence, zeal",\r
355,walā y,وَلَا ي,v. 1,يُسرع، يعجل، يجري بسرعة,"to hurry, hasten, run fast",ولى\r
355,wul',وُلْء,v. 1,يحرّك، يحرّك، يلمس,"to stir, move, touch",\r
355,wul'ib y,وُلْءِب ي,v. 1,ينظر إلى الوراء، يستدير لينظر,"to look back, turn round to look",\r
355,waləd,وَلْد,s.,طفل، ابن؛ مؤنث walat، جمع wulad، walālel,"child, son; fem. walat, plur. wulad, walālel",\r
355,wālda-nkēl,وَالْدَنْكِيل,nom. pr.,اسم علم (صيغة حماسين),proper name (Hamasen form),\r
356,wālda-gāber,وَالْدَجَابِر,nom. pr.,اسم علم,proper name,\r
356,wād-damāt,وَادْدَمَات,nom. pr.,اسم علم (صيغة تغري),proper name (Tigré form),\r
356,wād-jīmē,وَادْيِيمِي,nom. pr.,اسم علم,proper name,\r
356,wəd-fāris,وْدْفَارِس,s.,بطل,a hero,\r
356,wəd-māy,وْدْمَاي,s.,اسم نبات مائي,name of a water plant,\r
356,mulād,مُلَاد,s.,نسب؛ سلالة,descent; lineage,\r
356,ledāt,لِدَات,s.,عيد الميلاد,Christmas feast,\r
356,ledāt arbā,لِدَات أَرْبَا,s.,شهر ديسمبر,month of December,\r
356,wālekā (plur. wālek),وَالِكَا,s.,جلد، جلد؛ حزام/مئزر جلدي للنساء مصنوع من جلد ماعز مدبوغ أحمر,"skin, hide; leather belt/apron of women made of red-tanned goatskin",\r
356,wālaq,وَالَق,v. 1,يقطر؛ اسم walaqā الصوت الذي تصدره الكلاب عند الشرب,to drip; nom. walaqā sound dogs make when drinking,\r
356,walaq-s,وَلَقْس,denom. v. 2,يشرب (كلب)؛ يلعق,to drink (of dog); lap,\r
356,wulq,وُلْق,v. 1,يرتجف، يتحرّك,"to tremble, stir, move",\r
356,wuliqliq y,وُلِقْلِق ي,denom. v. II 2,يتحرّك في كل مكان، يعجّ، يحتشد,"to stir everywhere, teem, swarm",\r
356,wuliqliq,وُلِقْلِق,nom.,هوام؛ سرب,vermin; swarm,\r
356,wulq-ed,وُلْقِد,v. III A 4,يهزّ,to shake,\r
356,wālqāyt,وَالْقَايْت,nom.,اسم مقاطعة حبشية,name of an Abyssinian province,\r
356,wālta,وَالْتَ,num. card.,ستة,six,\r
356,wālta-n,وَالْتَن,num.,ست مرات,six times,\r
356,wālta-r,وَالْتَر,num. ord.,سادس,sixth,\r
356,wāltrā,وَالْتْرَا,s.,ستّية؛ ستة قطعان,six-ness; six herds,\r
356,wālta-rāhen,وَالْتَرَاهِن,num.,ستون,sixty,\r
356,wāluwā (plur. wālā and a-wālā),وَالُوَا,s.,لون أبيض؛ ماشية بيضاء اللون,white colour; white-coloured cattle,\r
356,wālwal,وَالْوَل,v. 1,1) يتحرّك، يكون حيويًّا؛ 2) يكون نقيًّا، جافًّا (وعاء منظّف),"1) to stir, be lively; 2) be pure, dry (cleaned vessel)",\r
356,wālwal,وَالْوَل,nom.,هواء، الحرّ، مسافة، خارج، أمام البيت,"air, the free, distance, outside, in front of house",\r
356,wālwal-d,وَالْوَلْد,v. III A 3,يمسح وعاءً إلخ بقطعة قماش؛ ينظّف,to wipe out a vessel etc. with a cloth; clean,\r
357,walwal-d-is,وَلْوَلْدِس,v. III B 3,يجعل يُمسح,to have wiped out,\r
357,walwal-s,وَلْوَلْس,v. V A 1,يُمسح,to be wiped out,\r
357,walay,وَلَي,v. 1,يُسرع؛ انظر walā y,to hurry; see walā y,\r
357,wāmbar,وَامْبَر,s.,مقعد؛ انظر wanbar / nabar,seat; see wanbar / nabar,\r
357,wān,وَان,v. 2,يسكن، يبقى، يقضي وقتًا,"to dwell, stay, spend time",\r
357,wān-nā,وَانْنَا,nom.,حضور,presence,\r
357,wan-s,وَنْس,v. III A 1,يمنح مأوى، يجعل يبقى، يؤوي,"to grant lodging, let stay, shelter",\r
357,wan-t,وَنْت,v. IV A 1,يسكن؛ يبقى,to dwell; stay,\r
357,wāntend,وَانْتِنْد,nom. act.,مسكن,dwelling,\r
357,wāntā,وَانْتَا,nom. abstr.,وجود، إمداد، إقامة، حضور,"existence, supply, stay, presence",\r
357,wānti-s / wānti,وَانْتِس / وَانْتِ,accus.,في حضور,in presence,\r
357,wānti — wānti,وَانْتِ  وَانْتِ,phrase,ليكن هذا — ليكن ذاك,be it this — be it that,\r
357,wanbar,وَنْبَر,s.,مقعد؛ انظر nabar,seat; see nabar,\r
357,wāndā (plur. wānd),وَانْدَا,s.,قريب؛ قرابة، نوع، عائلة,"relative; kinship, kind, family",\r
357,wāngal,وَانْجَل,s.,ظلم، إساءة,"injustice, offence",\r
357,wāngēl,وَانْجِيل,s.,إنجيل,gospel,\r
357,wānqā (plur. wānqey),وَانْقَا,s.,كأس شرب من قرن؛ قرن شرب,drinking cup of horn; drinking horn,\r
357,wānk,وَانْك,v. 1,يضرب/يركل بالقدم (حصان بحافره),to strike/kick out with foot (horse with hoof),\r
357,wānk-id,وَانْكِد,v. III A 4,يجعل يركل,to make kick out,\r
357,wānk-ist,وَانْكِسْت,v. V A 2,يُضرب/يُركَل,to be struck/kicked,\r
357,wānkitra (plur. wānkitr),وَانْكِتْرَ,s.,خنزير بري؛ خنزير بري؛ خنزير حبشي ذو ثآليل,boar; wild pig; Abyssinian wart-hog,خنزير\r
357,wāngar,وَانْجَر,v. 1,يسأل,to ask,\r
358,wāngār-nā,وَانْجَارْنَا,nom. act.,سؤال,asking,\r
358,wāngar-ā,وَانْجَرَا,nom. abstr.,سؤال,question,\r
358,wāngar-is,وَانْجَرِس,v. III A 2,يجعل يُسأل,to have asked,\r
358,wāngar-s,وَانْجَرْس,v. V A 1,يُسأل,to be asked,\r
358,wānan,وَانَن,v. 1,يمقت، يحتقر,"to loathe, despise",\r
358,wānan-ā,وَانَنَا,nom.,اشمئزاز؛ نفور,disgust; aversion,\r
358,wānan-is,وَانَنِس,v. III A 2,يغرس النفور,to instil aversion,\r
358,wānan-s,وَانَنْس,v. V A 1,يُمقَت,to be loathed,\r
358,wānin,وَانِن,s.,بري؛ حيوانات برية,wild; wild animals,\r
358,wānz,وَانْز,v. 1,1) يعود، يعيد؛ 2) يجيب (نادر),"1) to return, put back; 2) answer (rare)",\r
358,wānšibā (plur. wānšif),وَانْشِبَا,s.,مقلاع,sling,\r
358,wānt,وَانْت,rad. inus.,(جذر غير مستعمل؛ انظر wānta-s),(unused root; see wānta-s),\r
358,wānta-s,وَانْتَس,denom. v. III A 1,1) يعيد، يرجع، يقود عائدًا؛ 2) يجيب,"1) to give back, return, lead back; 2) answer",\r
358,wānta-s-is,وَانْتَسِس,v. III B 1,يجعل يُعاد؛ يجعل يُجاب,to have given back; have answered,\r
358,wānta-r,وَانْتَر,v. IV A 3,يستدير، يعود,"to turn round, return",\r
358,wāntata-r,وَانْتَتَر,v. reflex. iter.,يتمشّى ذهابًا وإيابًا,to stroll back and forth,\r
358,wāntabā (plur. wāntāf),وَانْتَبَا,s.,غربال,sieve,\r
358,wāntab,وَانْتَب,denom. v. 1,يغربل، يصفّي,"to sieve, strain",\r
358,wānṭīh,وَانْطِيه,denom. v. 2,يصبح غاضبًا، غير راغب,"to become angry, unwilling",\r
358,wānṭīh-is,وَانْطِيهِس,v. III A 2,يُغضب,to make angry,\r
359,wānṭīh-ist,وَانْطِيهِسْت,v. V A 2,يُغضَب,to be angered,\r
359,wānwan,وَانْوَن,v. 1,يفحص بدقة، يفحص، يختبر، يقدّر,"to inspect exactly, examine, test, estimate",\r
359,wānwanā,وَانْوَنَا,nom.,تقدير؛ تقييم,estimate; valuation,\r
359,wānwan-is,وَانْوَنِس,v. III A 2,يجعل يُقدّر,to have estimated,\r
359,wānwan-s,وَانْوَنْس,v. V A 1,يُقدّر,to be estimated,\r
359,wārē,وَارِي,s.,أخبار، تقرير، أنباء، شائعة، فضول,"news, report, tidings, rumour, curiosity",\r
359,wāray-s / wāri-s,وَارَيْس / وَارِس,denom. v. 2,يعلن، يبلّغ، يخبر,"to announce, report, tell",\r
359,ādrā / a-ārā,أَادْرَا / أَأَارَا,s.,عرّاف، معلّم، سيّد، كاهن؛ متنبّئ، عرّاف,"seer, teacher, master, priest; soothsayer, diviner",\r
359,wāri,وَارِ,partik.,أو,or,\r
359,wāri — wāri,وَارِ  وَارِ,conj.,إما — أو,either — or,\r
359,wurā,وُرَا,pron. interrog.,ماذا؟ أي شيء؟,what? which thing?,أي شيء\r
359,wurī-d,وُرِيد,adv.,من ماذا؟ لماذا؟,from what? why?,\r
359,wurī-l,وُرِيل,adv.,إلى ماذا؟ لماذا؟,to what? why?,\r
359,wur-ux,وُرُخ,adj.,متعلّق بماذا؟ أي لماذا؟,belonging to what? i.e. why?,\r
360,wuriux-d-ux (fem. -d-rī; plur. -d-ū),وُرِأُخْدُخ,adj.,أي نوع؟,what kind of?,\r
360,wuri-d-ux,وُرِدُخ,adj.,متعلّق بماذا؟ = أي نوع؟,belonging to what? = what kind?,\r
360,wuri-kañ / wuri-kō,وُرِكَني / وُرِكُو,adv.,كم؟ = كم عدد؟,how much? = how many?,\r
360,wārābā (plur. wāraf),وَارَابَا,s.,1) نهر؛ 2) طريق، شارع (مجرى نهر جاف طريقًا في الصيف),"1) river; 2) road, street (dry riverbed as path in summer)",\r
360,wārad,وَارَد,v. 1,ينزل إلى النهر ليجلب الماء,to go down to river to fetch water,\r
360,wārdā,وَارْدَا,nom.,1) جلب الماء؛ 2) نزاع، حرب,"1) fetching water; 2) strife, war",\r
360,wārdā-t,وَارْدَات,denom. v. IV A 1,يتشاجر (حرفيًّا ينزل من قلعة إلى وادٍ)؛ يتورّط في نزاع/حرب,to quarrel (lit. go down from castle into valley); be entangled in strife/war,\r
360,wārkā (plur. wārk),وَارْكَا,s.,جمال، بهاء,"beauty, loveliness",\r
360,wāryā (plur. wārq / wāreq),وَارْيَا,s.,فضة، نقود فضية، ذهب، مجوهرات,"silver, silver money, gold, jewellery",\r
360,wārqī-ux (fem. -rī; plur. -ū),وَارْقِيأُخ,adj.,فضي (صفة),silver (adj.),\r
360,wāraqat,وَارَقَت,s.,ورق؛ كتاب,paper; book,ورق\r
360,wāranā (plur. wāran),وَارَنَا,s.,بيدر، أرض درس,threshing floor,\r
360,wurānā,وُرَانَا,pron.,ما هذا؟ = ما كان ذاك؟,what is it? = what was that?,\r
360,wurinā,وُرِنَا,pron.,ما هذا؟,what is this?,\r
360,wārar,وَارَر,v. 1,يخرج في غارة، يشنّ حربًا، ينهب,"to go out on raid, make war, rob",\r
361,wārar-nā,وَارَرْنَا,nom. act.,إغارة,raiding,\r
361,wārarā (plur. wārar),وَارَرَا,nom. abstr.,نهب، سلب، حرب,"plundering, robbery, war",\r
361,wārarāuχ,وَارَرَاأُخ,relat.,مغير؛ لص,raiding; robber,\r
361,wārar-āntā,وَارَرَانْتَا,nom. ag.,من يعيش بالنهب؛ لص,one who lives by robbery; robber,\r
361,wārar-ī-rā,وَارَرِيرَا,adj.,ناشئ من الحرب؛ غنيمة,stemming from war; booty,\r
361,wārar-is,وَارَرِس,v. III A 2,يجعل يُنهب، يقود غارة,"to have plundered, lead a raid",\r
361,wārar-s,وَارَرْس,v. V A 1,يُنهب، يُسلب,"to be plundered, robbed",\r
361,wārar-sāuχ,وَارَرْسَاأُخ,relat.,منهوب؛ مسلوب,robbed; plundered,\r
361,wārar-s-āuχ-uχ / wārar-s-āuχ / wārar-s-aúχ-uχ,وَارَرْسَاأُخُخ / وَارَرْسَاأُخ / وَارَرْسَأُخُخ,adj.,متعلّق بشخص منهوب,belonging to a robbed person,\r
361,wāras,وَارَس,v. 1,يرث,to inherit,\r
361,wārsā,وَارْسَا,nom.,ميراث,inheritance,\r
361,wāras-āntā,وَارَسَانْتَا,nom. ag.,وارث,heir,\r
361,wāras-āuχ,وَارَسَاأُخ,relat.,وارث,heir,\r
361,wāras-is,وَارَسِس,v. III A 2,يعيّن وارثًا,to appoint as heir,\r
361,wārasāuχ,وَارَسَاأُخ,relat.,موصٍ؛ من يترك ميراثًا,testator; one who leaves inheritance,\r
361,wāras-t,وَارَسْت,v. IV A 1,يُورَث,to be inherited,\r
361,wārs,وَارْس,v. 1,يمسح، يزيل بالمسح، يفرك، يملّس، يجفّف,"to wipe off, wipe away, rub off, smooth, dry",\r
361,wārs-is,وَارْسِس,v. III A 2,يجعل يُمسح,to have wiped off,\r
361,wārs-ist,وَارْسِسْت,v. V A 2,يُمسح,to be wiped off,\r
361,wārāt,وَارَات,s.,عمل؛ شغل,work; business,\r
361,wārāt-ux,وَارَاتُخ,adj.,مجتهد، مشغول,"industrious, busy",\r
361,wārat-s,وَارَتْس,denom. v. III A 1,يعمل,to work,\r
361,wārat-ist,وَارَتِسْت,v. V A 2,يعمل,to work,\r
361,wārtik,وَارْتِك,adv.,دائمًا، أبدًا، في كل الأوقات,"always, ever, at all times",\r
362,wārtik-r-ux,وَارْتِكْرُخ,adj.,أبدي,eternal,\r
362,wārau,وَارَأُ,v. 1,يذرّي، يفصل القش عن الحبوب,"to winnow, separate chaff from grain",\r
362,wās and wās,وَاس أَنْد وَاس,s. plur.,أبقار؛ ماشية؛ انظر luwī,cows; cattle; see luwī,\r
362,was and waš y,وَس أَنْد وَش ي,v. 1,يوزّع، يبلّغ، يعطي هدية/صدقة,"to distribute, communicate, give a gift/alms",\r
362,wās,وَاس,v. 1,1) يسمع؛ 2) يطيع، يصغي؛ 3) يفهم,"1) to hear; 2) obey, listen; 3) understand",\r
362,wāsnā,وَاسْنَا,nom. act.,سماع,hearing,\r
362,wāsāuχ,وَاسَاأُخ,relat.,سامع؛ فاهم,hearing; understanding,\r
362,wās-is,وَاسِس,v. III A 2,يجعل الآخرين يسمعون؛ يحصل على إصغاء,to make hear others; obtain a hearing,\r
362,wās-ist,وَاسِسْت,v. V A 2,يُسمَع,to be heard,\r
362,wās-ist-end,وَاسِسْتِنْد,nom. act.,كونه مسموعًا,being heard,\r
362,wāsistāuχ,وَاسِسْتَاأُخ,relat.,مسموع؛ مشهور,heard; famous,\r
362,wās-ist-īn,وَاسِسْتِين,v. VI A 2,يصغي بعضهم إلى بعض,to listen to each other,\r
362,wasō (plur. -t; indiv. -rā plur. -tāt),وَسُو,s.,سنونو,swallow,\r
362,waš y,وَش ي,v. 1,يعطي شيئًا تافهًا,to give a trifle,\r
362,wāš,وَاش,v. 1,يعطي ضربة بحيث تُصفع,to give a blow/stroke so it smacks,\r
362,wāšā,وَاشَا,nom.,ضربة؛ ضربة,blow; stroke,\r
362,wāš-is,وَاشِس,v. III A 2,يجعل تُعطى ضربة,to have a blow given,\r
362,waš-ist,وَشِسْت,v. V A 2,يتلقّى ضربة,to receive a blow,\r
362,wāšaqā (plur. wāšaq),وَاشَقَا,s.,جلد بقرة مدبوغ يُبسط للنوم عليه,tanned cowhide spread out to sleep on,مسك\r
363,wāšaq-d,وَاشَقْد,denom. v. III A 3,يبسط (جلدًا للنوم),to spread out (hide for sleeping),\r
363,wāšaq-s,وَاشَقْس,v. V A 1,يُبسط,to be spread out,\r
363,wāšaq y / wašaq aǧ,وَاشَق ي / وَشَق أَج,denom. v. 1,يكون مبسوطًا/ممدودًا (مقاتلون في ساحة المعركة),to be spread out/stretched (fighters on battlefield),\r
363,wāta',وَاتَء,v. 1,يكون أبكم، عاجزًا عن الكلام,"to be mute, unable to speak",\r
363,wāt'āuχ,وَاتْءَاأُخ,relat.,أبكم,mute,\r
363,wāt'á,وَاتْءَ,nom. abstr.,عجز عن الكلام,speechlessness,\r
363,wātar,وَاتَر,v. 1,يسحب، يشدّ إلى عربة,"to pull, harness",\r
363,wātarnā,وَاتَرْنَا,nom. act.,سحب,pulling,\r
363,wātrā,وَاتْرَا,nom.,سحب، شدّ؛ حماس، جهد,"pull, tension; zeal, effort",\r
363,wātrat,وَاتْرَت,s.,عمل (انظر wārāt),work (see wārāt),\r
363,wātar-is,وَاتَرِس,v. III A 2,يجعل يُسحب,to have pulled,\r
363,wātar-s,وَاتَرْس,v. V A 1,يُسحب,to be pulled,\r
363,wāṭā (plur. wāṭet) / wāṭa,وَاطَا / وَاطَ,s.,مغنٍّ، منشد؛ أغنية,"singer, minstrel; song",\r
363,wāṭan,وَاطَن,v. 1,يبدأ، يشرع في شيء، يحاول، يحاول,"to begin, set about something, try, attempt",\r
363,wāṭan-ā,وَاطَنَا,nom.,محاولة؛ تجربة,attempt; trial,\r
363,wāṭan-is,وَاطَنِس,v. III A 2,يحاول، يجعل يُحاوَل,"to try, have attempted",\r
363,wāṭan-s,وَاطَنْس,v. V A 1,يُحاوَل,to be tried,\r
363,wāṭaq,وَاطَق,v. 1,يحدّق، يثقب بعينيه، ينظر بعداء,"to stare at, bore eyes into, look hostilely",\r
363,wāū,وَاأُو,v. 1,يطير,to fly,\r
363,wāū-nā,وَاأُونَا,nom.,طيران,flight,\r
363,wāū-d,وَاأُود,v. III A 3,يجعل يطير، يجعل يطير,"to let fly, make fly",\r
363,wāwan,وَاوَن,v. 1,يتذبذب، يشكّ، يكون مترددًا,"to waver, doubt, be irresolute",\r
363,wāwanā (plur. wāwan and awāwan),وَاوَنَا,nom.,تردد؛ شك,irresolution; doubt,\r
363,awāwan-d,أَوَاوَنْد,denom. v. III A 3,يتذبذب؛ يشكّ,to waver; doubt,\r
364,wāy,وَاي,intj.,يا ويلاه!,o woe!,\r
364,wāyn,وَايْن,s.,خمر,wine,\r
364,wāynāux,وَايْنَاأُخ,adj.,خمري (صفة),wine (adj.),\r
364,wāyntra,وَايْنْتْرَ,s.,كرم عنب,vineyard,\r
364,wāyṣarō,وَايْصَرُو,s.,نبيل؛ لقب يسبق أيضًا أسماء سيدات نبيلات؛ مدام دي —,nobleman; title also prefixed to names of noble ladies; madame de —,\r
364,y,ي,v. 1,يقول، يتكلم؛ أيضًا يكون، يوجد,"to say, speak; also be, exist",\r
364,yinā,يِنَا,nom. act.,قول,saying,\r
364,yāntā,يَانْتَا,nom. ag.,متكلم,speaker,\r
364,yi-s,يِس,v. III A 1,يجعل يُقال (نادر),to have said (rare),\r
364,yi-st,يِسْت,v. V A 2,يُقال، يُسمّى,"to be said, named",\r
364,yi-st-īn,يِسْتِين,v. VI A 2,يقول بعضهم لبعض,to say to each other,\r
364,-ya,يَ,suff. poss.,لي (لاحقة ملكية للمتكلم المفرد),my (1st pers. sing. possessive suffix),\r
365,yī,يِي,pron. pers. 1 sing.,أنا (في حالات التبعية)؛ لي؛ إياي؛ إليّ؛ معي؛ مني,I (in dependent cases); my; me; to me; with me; from me,ي\r
365,y-ux (fem. y-rī; plur. y-ū),يُخ,adj.,لي، خاصتي,mine,\r
365,yi-t,يِت,pron.,إليّ,to me,\r
365,yi-l,يِل,pron.,إليّ,to me,\r
365,yi-lid,يِلِد,pron.,مني,from me,\r
365,yā,يَا,interj.,يا ويلاه!,o woe!,\r
365,yā' y,يَاء ي,v. 1,يزيل، يطرد، يطارد بعيدًا,"to remove, drive away, chase away",\r
365,yā' y-is,يَاء يِس,v. III A 2,يجعل يُطرد بعيدًا,to have driven away,\r
365,yā' yi-st,يَاء يِسْت,v. V A 2,يُطرد بعيدًا,to be driven away,\r
365,yība (plur. yīf),يِيبَ,s.,نمر؛ فهد,leopard; panther,\r
365,yība duqūāla,يِيبَ دُقُوأَالَ,s.,فهد صياد؛ انظر duqūāla,cheetah; see duqūāla,\r
365,yābsa,يَابْسَ,v.,يكون جافًّا,to be dry,\r
365,yeābús,يِأَابُس,adj.,جاف,dry,\r
365,yīqā and yiqā,يِيقَا أَنْد يِقَا,partik.,لكن؛ مع ذلك,but; however,\r
365,yāqannī arbā,يَاقَنْنِي أَرْبَا,s.,شهر يوحنا (?) / شهر يناير (?)؛ انظر arbā,month of John (?) / January (?) month; see arbā,\r
365,yāq / yāq y,يَاق / يَاق ي,v. 1,يكون مضيئًا، يصبح مضيئًا، يلمع,"to be light, become light, shine",\r
365,yāq-s,يَاقْس,v. III A 1,يضيء، يجعل مضيئًا,"to light, make light",\r
365,yīqēr,يِيقِير,nom. pr.,اسم قرية في الجزء الجنوبي الشرقي من عامر,name of a village in southeastern part of 'Amér,\r
365,yīn,يِين,pron. pers. 1 plur.,نحن,we,\r
365,yīnā,يِينَا,pron.,نحن (توكيد),we (emphatic),\r
365,yin-ā-dī,يِنَادِي,pron.,نحن (توكيد),we (emphatic),\r
`,Uo=(e,r)=>{const n=e.__vccOpts||e;for(const[a,t]of r)n[a]=t;return n},Wo={class:"dashboard"},Jo={class:"stat"},Zo={class:"stat"},Yo={class:"stat"},Xo={class:"stat"},el={class:"bar"},rl={class:"controls"},nl=["value"],al={class:"check"},tl=["disabled"],sl={key:0,class:"card summary"},il={class:"bar"},ol={class:"face front"},ll={class:"word"},dl={class:"pos"},ul={class:"trans"},cl={class:"face back"},hl={class:"meaning"},ml={key:0,class:"eq"},fl={class:"en"},bl={class:"page"},pl={class:"grade"},gl=["disabled"],vl={__name:"Flashcards",props:{entries:{type:Array,required:!0}},setup(e){const r=e,n=Ce(()=>["الكل",...new Set(r.entries.map(E=>E["Part of Speech"]).filter(Boolean))]),a=xe("الكل"),t=Ce(()=>a.value==="الكل"?r.entries:r.entries.filter(E=>E["Part of Speech"]===a.value)),s=xe([]),i=xe(0),o=xe(!1),l=xe(new Set),h=xe(new Set),c=xe(!0),m=xe(!1);function k(E){const V=[...E];for(let Z=V.length-1;Z>0;Z--){const or=Math.floor(Math.random()*(Z+1));[V[Z],V[or]]=[V[or],V[Z]]}return V}function B(E=t.value){s.value=c.value?k(E):[...E],i.value=0,o.value=!1,m.value=!1}function _(){if(!t.value.length)return;const E=t.value[Math.floor(Math.random()*t.value.length)];s.value=[E],i.value=0,o.value=!1,m.value=!1}const x=Ce(()=>s.value[i.value]),z=E=>E.Word+"|"+E.Page,D=Ce(()=>l.value.size),K=Ce(()=>h.value.size),R=Ce(()=>r.entries.length?Math.round(D.value/r.entries.length*100):0),F=Ce(()=>s.value.length?Math.round((i.value+1)/s.value.length*100):0);function ae(){o.value=!1,i.value+1>=s.value.length?m.value=!0:i.value++}function C(){o.value=!1,m.value=!1,i.value>0&&i.value--}function X(E){if(!x.value)return;const V=z(x.value);E?(l.value.add(V),h.value.delete(V)):(h.value.add(V),l.value.delete(V)),l.value=new Set(l.value),h.value=new Set(h.value),ae()}function ue(){const E=r.entries.filter(V=>h.value.has(z(V)));E.length&&B(E)}function ye(E){E.code==="Space"?(E.preventDefault(),o.value=!o.value):E.key==="ArrowRight"?ae():E.key==="ArrowLeft"?C():E.key.toLowerCase()==="k"?X(!0):E.key.toLowerCase()==="u"?X(!1):E.key.toLowerCase()==="r"&&_()}return Rt(()=>window.addEventListener("keydown",ye)),Pt(()=>window.removeEventListener("keydown",ye)),B(),(E,V)=>(le(),pe("section",null,[q("div",Wo,[q("div",Jo,[q("strong",null,P(e.entries.length.toLocaleString("ar-EG")),1),V[9]||(V[9]=q("span",null,"إجمالي البطاقات",-1))]),q("div",Zo,[q("strong",null,P(D.value.toLocaleString("ar-EG")),1),V[10]||(V[10]=q("span",null,"كلمات تعلّمتها",-1))]),q("div",Yo,[q("strong",null,P(K.value.toLocaleString("ar-EG")),1),V[11]||(V[11]=q("span",null,"كلمات للمراجعة",-1))]),q("div",Xo,[q("strong",null,P(R.value)+"٪",1),V[12]||(V[12]=q("span",null,"نسبة التعلّم",-1))])]),q("div",el,[q("div",{class:"fill learn",style:Or({width:R.value+"%"})},null,4)]),q("div",rl,[q("label",null,[V[13]||(V[13]=tr("التصنيف ",-1)),Gn(q("select",{"onUpdate:modelValue":V[0]||(V[0]=Z=>a.value=Z),onChange:V[1]||(V[1]=Z=>B())},[(le(!0),pe(de,null,Ft(n.value,Z=>(le(),pe("option",{key:Z,value:Z},P(Z),9,nl))),128))],544),[[Oo,a.value]])]),q("label",al,[Gn(q("input",{type:"checkbox","onUpdate:modelValue":V[2]||(V[2]=Z=>c.value=Z),onChange:V[3]||(V[3]=Z=>B())},null,544),[[Lo,c.value]]),V[14]||(V[14]=tr(" وضع الخلط",-1))]),q("button",{onClick:V[4]||(V[4]=Z=>B())},"خلط / إعادة"),q("button",{onClick:_},"بطاقة عشوائية"),q("button",{disabled:!K.value,onClick:ue},"مراجعة الصعب ("+P(K.value)+")",9,tl)]),m.value?(le(),pe("div",sl,[V[15]||(V[15]=q("h2",null,"انتهت الجولة",-1)),q("p",null,"تعلّمت "+P(D.value)+" · للمراجعة "+P(K.value)+" · نسبة التعلّم "+P(R.value)+"٪",1),K.value?(le(),pe("button",{key:0,onClick:ue},"مراجعة الصعب")):wr("",!0),q("button",{onClick:V[5]||(V[5]=Z=>B())},"جولة جديدة")])):x.value?(le(),pe(de,{key:1},[q("p",null,"بطاقة "+P(i.value+1)+" من "+P(s.value.length)+" · "+P(F.value)+"٪",1),q("div",il,[q("div",{class:"fill",style:Or({width:F.value+"%"})},null,4)]),q("div",{class:"scene",onClick:V[6]||(V[6]=Z=>o.value=!o.value)},[q("div",{class:yr(["flip",{flipped:o.value}])},[q("div",ol,[q("div",ll,[tr(P(x.value.Word)+" ",1),q("span",dl,P(x.value["Part of Speech"]),1)]),q("div",ul,P(x.value["Arabic Transcription"]),1),V[16]||(V[16]=q("div",{class:"hint"},"انقر لقلب البطاقة",-1))]),q("div",cl,[q("div",hl,P(x.value["Arabic Meaning"]),1),x.value["Arabic Equivalent"]?(le(),pe("div",ml,"المقابل المطبوع: "+P(x.value["Arabic Equivalent"]),1)):wr("",!0),q("div",fl,P(x.value["English Meaning"]),1),q("div",bl,"صفحة "+P(x.value.Page),1)])],2)]),q("div",pl,[q("button",{onClick:C,disabled:i.value===0},"السابق ←",8,gl),q("button",{class:"no",onClick:V[7]||(V[7]=Z=>X(!1))},"لا أعرف (U)"),q("button",{class:"yes",onClick:V[8]||(V[8]=Z=>X(!0))},"أعرف (K)"),q("button",{onClick:ae},"التالي →")]),V[17]||(V[17]=q("p",{class:"hint"},"Space للقلب · الأسهم للتنقّل · K أعرف · U لا أعرف · R عشوائي",-1))],64)):wr("",!0)]))}},kl=Uo(vl,[["__scopeId","data-v-daf92b80"]]),wl={class:"word"},yl={class:"pos"},Il={class:"trans"},Al={class:"meaning"},ql={key:0,class:"eq"},xl={class:"en"},jl={class:"page"},Vl={__name:"App",setup(e){function r(h){const c=[];let m=[],k="",B=!1;for(let z=0;z<h.length;z++){const D=h[z];B?D==='"'?h[z+1]==='"'?(k+='"',z++):B=!1:k+=D:D==='"'?B=!0:D===","?(m.push(k),k=""):D===`
`?(m.push(k),c.push(m),m=[],k=""):D!=="\r"&&(k+=D)}(k||m.length)&&(m.push(k),c.push(m));const[_,...x]=c;return x.filter(z=>z.length>1).map(z=>Object.fromEntries(_.map((D,K)=>[D,z[K]??""])))}const n=r($o),a=xe(location.hash==="#/flashcards"?"flashcards":"dictionary");window.addEventListener("hashchange",()=>{a.value=location.hash==="#/flashcards"?"flashcards":"dictionary"});const t=xe(""),s=xe(60),i=h=>h.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه"),o=Ce(()=>{const h=i(t.value.trim());return h?n.filter(c=>i(Object.values(c).join(" ")).includes(h)):n}),l=Ce(()=>o.value.slice(0,s.value));return(h,c)=>(le(),pe("main",null,[a.value!=="flashcards"?(le(),pe(de,{key:0},[c[7]||(c[7]=q("h1",null,"قاموس البيلين — النسخة العربية",-1)),q("p",null,[tr(P(Qn(n).length.toLocaleString("ar-EG"))+" مدخلًا من قاموس راينيش للغة البيلين، بمعانٍ عربية ونطق مكتوب بالحروف العربية. ",1),c[3]||(c[3]=q("a",{href:"../index.html"},"English",-1)),c[4]||(c[4]=tr(" · ",-1)),c[5]||(c[5]=q("a",{href:"../arabic.html"},"النسخة الثابتة",-1))]),q("nav",null,[q("a",{href:"#/",class:yr({active:a.value==="dictionary"})},"القاموس",2),c[6]||(c[6]=tr(" · ",-1)),q("a",{href:"#/flashcards",class:yr({active:a.value==="flashcards"})},"بطاقات تعليمية",2)])],64)):wr("",!0),a.value==="flashcards"?(le(),us(kl,{key:1,entries:Qn(n)},null,8,["entries"])):(le(),pe(de,{key:2},[Gn(q("input",{"onUpdate:modelValue":c[0]||(c[0]=m=>t.value=m),type:"search",placeholder:"ابحث بالكلمة أو النطق أو المعنى العربي…",onInput:c[1]||(c[1]=m=>s.value=60)},null,544),[[Eo,t.value]]),q("p",null,P(o.value.length.toLocaleString("ar-EG"))+" نتيجة",1),(le(!0),pe(de,null,Ft(l.value,(m,k)=>(le(),pe("article",{key:k,class:"card"},[q("div",wl,[tr(P(m.Word)+" ",1),q("span",yl,P(m["Part of Speech"]),1)]),q("div",Il,P(m["Arabic Transcription"]),1),q("div",Al,P(m["Arabic Meaning"]),1),m["Arabic Equivalent"]?(le(),pe("div",ql,"المقابل المطبوع: "+P(m["Arabic Equivalent"]),1)):wr("",!0),q("div",xl,P(m["English Meaning"]),1),q("div",jl,"صفحة "+P(m.Page),1)]))),128)),o.value.length>s.value?(le(),pe("button",{key:0,onClick:c[2]||(c[2]=m=>s.value+=60)},"عرض المزيد")):wr("",!0)],64))]))}};Fo(Vl).mount("#app");
