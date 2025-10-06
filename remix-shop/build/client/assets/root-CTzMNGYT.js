import{o as Wa,p as ki,q as Ua,t as Ba,r as De,_ as Va,n as B,O as Ya,M as Xa,L as qa,S as Ga}from"./components-CC0qtFjH.js";/**
 * @remix-run/react v2.17.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */let ho="positions";function Ja({getKey:e,...t}){let{isSpaMode:n}=Wa(),r=ki(),o=Ua();Ba({getKey:e,storageKey:ho});let i=De.useMemo(()=>{if(!e)return null;let l=e(r,o);return l!==r.key?l:null},[]);if(n)return null;let s=((l,c)=>{if(!window.history.state||!window.history.state.key){let d=Math.random().toString(32).slice(2);window.history.replaceState({key:d},"")}try{let p=JSON.parse(sessionStorage.getItem(l)||"{}")[c||window.history.state.key];typeof p=="number"&&window.scrollTo(0,p)}catch(d){console.error(d),sessionStorage.removeItem(l)}}).toString();return De.createElement("script",Va({},t,{suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${s})(${JSON.stringify(ho)}, ${JSON.stringify(i)})`}}))}/**
 * @license bippy
 *
 * Copyright (c) Aiden Bai
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */const Ka="0.3.27",Dr=`bippy-${Ka}`,fo=Object.defineProperty,Za=Object.prototype.hasOwnProperty,Mt=()=>{},_i=e=>{try{Function.prototype.toString.call(e).indexOf("^_^")>-1&&setTimeout(()=>{throw new Error("React is running in production mode, but dead code elimination has not been applied. Read how to correctly configure React for production: https://reactjs.org/link/perf-use-production-build")})}catch{}},Si=(e=ot())=>"getFiberRoots"in e;let Ci=!1,tn;const ur=(e=ot())=>Ci?!0:(typeof e.inject=="function"&&(tn=e.inject.toString()),!!(tn!=null&&tn.includes("(injected)"))),hn=new Set,pr=new Set,Qa=e=>{const t=new Map;let n=0,r={checkDCE:_i,supportsFiber:!0,supportsFlight:!0,hasUnsupportedRendererAttached:!1,renderers:t,onCommitFiberRoot:Mt,onCommitFiberUnmount:Mt,onPostCommitFiberRoot:Mt,on:Mt,inject(o){const i=++n;return t.set(i,o),pr.add(o),r._instrumentationIsActive||(r._instrumentationIsActive=!0,hn.forEach(s=>s())),i},_instrumentationSource:Dr,_instrumentationIsActive:!1};try{fo(globalThis,"__REACT_DEVTOOLS_GLOBAL_HOOK__",{get(){return r},set(s){if(s&&typeof s=="object"){const l=r.renderers;r=s,l.size>0&&(l.forEach((c,d)=>{pr.add(c),s.renderers.set(d,c)}),hr(e))}},configurable:!0,enumerable:!0});const o=window.hasOwnProperty;let i=!1;fo(window,"hasOwnProperty",{value:function(){try{if(!i&&arguments[0]==="__REACT_DEVTOOLS_GLOBAL_HOOK__")return globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__=void 0,i=!0,-0}catch{}return o.apply(this,arguments)},configurable:!0,writable:!0})}catch{hr(e)}return r},hr=e=>{e&&hn.add(e);try{const t=globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!t)return;if(!t._instrumentationSource){if(t.checkDCE=_i,t.supportsFiber=!0,t.supportsFlight=!0,t.hasUnsupportedRendererAttached=!1,t._instrumentationSource=Dr,t._instrumentationIsActive=!1,t.on=Mt,t.renderers.size){t._instrumentationIsActive=!0,hn.forEach(r=>r());return}const n=t.inject;ur(t)&&!Si()&&(Ci=!0,t.inject({scheduleRefresh(){}})&&(t._instrumentationIsActive=!0)),t.inject=r=>{const o=n(r);return pr.add(r),t._instrumentationIsActive=!0,hn.forEach(i=>i()),o}}(t.renderers.size||t._instrumentationIsActive||ur())&&(e==null||e())}catch{}},es=()=>Za.call(globalThis,"__REACT_DEVTOOLS_GLOBAL_HOOK__"),ot=e=>es()?(hr(e),globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__):Qa(e),ts=()=>{var e,t;return!!(typeof window<"u"&&((e=window.document)!=null&&e.createElement||((t=window.navigator)==null?void 0:t.product)==="ReactNative"))},ns=()=>{try{ts()&&ot()}catch{}},Rn=0,st=1,Ti=3,rs=5,os=6,is=7,as=9,Pn=11,$n=13,qt=14,Gt=15,ss=18,ls=22,cs=23,ds=26,us=27,ps=60111,hs="Symbol(react.concurrent_mode)",fs="Symbol(react.async_mode)",mo=1,ms=2,gs=4096,ws=4,go=8,vs=16,xs=32,bs=1024,ys=8192,wo=ms|ws|vs|xs|gs|ys|bs,Lt=e=>{switch(e.tag){case rs:case ds:case us:return!0;default:return typeof e.type=="string"}},Dn=e=>{switch(e.tag){case Rn:case st:case Gt:case qt:case Pn:return!0;default:return!1}},ks=(e,t)=>{var n;try{const r=e.dependencies,o=(n=e.alternate)==null?void 0:n.dependencies;if(!r||!o||typeof r!="object"||!("firstContext"in r)||typeof o!="object"||!("firstContext"in o))return!1;let i=r.firstContext,s=o.firstContext;for(;i&&typeof i=="object"&&"memoizedValue"in i||s&&typeof s=="object"&&"memoizedValue"in s;){if(t(i,s)===!0)return!0;i=i==null?void 0:i.next,s=s==null?void 0:s.next}}catch{}return!1},Lr=e=>{var o;const t=e.memoizedProps,n=((o=e.alternate)==null?void 0:o.memoizedProps)||{},r=e.flags??e.effectTag??0;switch(e.tag){case st:case Rn:case as:case Pn:case qt:case Gt:return(r&mo)===mo;default:return e.alternate?n!==t||e.alternate.memoizedState!==e.memoizedState||e.alternate.ref!==e.ref:!0}},Or=e=>(e.flags&(wo|go))!==0||(e.subtreeFlags&(wo|go))!==0,_s=e=>{const t=[],n=[e];for(;n.length;){const r=n.pop();r&&(Lt(r)&&Or(r)&&Lr(r)&&t.push(r),r.child&&n.push(r.child),r.sibling&&n.push(r.sibling))}return t},jr=e=>{switch(e.tag){case ss:return!0;case os:case is:case cs:case ls:return!0;case Ti:return!1;default:{const t=typeof e.type=="object"&&e.type!==null?e.type.$$typeof:e.type;switch(typeof t=="symbol"?t.toString():t){case ps:case hs:case fs:return!0;default:return!1}}}},Ss=e=>{const t=[],n=[];for(Lt(e)?t.push(e):e.child&&n.push(e.child);n.length;){const r=n.pop();if(!r)break;Lt(r)?t.push(r):r.child&&n.push(r.child),r.sibling&&n.push(r.sibling)}return t};function Ni(e,t,n=!1){return e&&t(e)instanceof Promise?zi(e,t,n):Ei(e,t,n)}const Ei=(e,t,n=!1)=>{if(!e)return null;if(t(e)===!0)return e;let r=n?e.return:e.child;for(;r;){const o=Ei(r,t,n);if(o)return o;r=n?null:r.sibling}return null},zi=async(e,t,n=!1)=>{if(!e)return null;if(await t(e)===!0)return e;let r=n?e.return:e.child;for(;r;){const o=await zi(r,t,n);if(o)return o;r=n?null:r.sibling}return null},et=e=>{const t=(e==null?void 0:e.actualDuration)??0;let n=t,r=(e==null?void 0:e.child)??null;for(;t>0&&r!=null;)n-=r.actualDuration??0,r=r.sibling;return{selfTime:n,totalTime:t}},Ot=e=>{var t;return!!((t=e.updateQueue)!=null&&t.memoCache)},lt=e=>{const t=e;return typeof t=="function"?t:typeof t=="object"&&t?lt(t.type||t.render):null},ve=e=>{const t=e;if(typeof t=="string")return t;if(typeof t!="function"&&!(typeof t=="object"&&t))return null;const n=t.displayName||t.name||null;if(n)return n;const r=lt(t);return r&&(r.displayName||r.name)||null},Cs=e=>{try{if(typeof e.version=="string"&&e.bundleType>0)return"development"}catch{}return"production"},Ts=()=>!!ot()._instrumentationIsActive||Si()||ur();let Ai=0;const _t=new WeakMap,Ns=(e,t=Ai++)=>{_t.set(e,t)},qe=e=>{let t=_t.get(e);return!t&&e.alternate&&(t=_t.get(e.alternate)),t||(t=Ai++,Ns(e,t)),t},Xe=(e,t,n)=>{let r=t;for(;r!=null;){if(_t.has(r)||qe(r),!jr(r)&&Lr(r)&&e(r,"mount"),r.tag===$n)if(r.memoizedState!==null){const s=r.child,l=s?s.sibling:null;if(l){const c=l.child;c!==null&&Xe(e,c,!1)}}else{let s=null;r.child!==null&&(s=r.child.child),s!==null&&Xe(e,s,!1)}else r.child!=null&&Xe(e,r.child,!0);r=n?r.sibling:null}},fr=(e,t,n,r)=>{var c,d,p;if(_t.has(t)||qe(t),!n)return;_t.has(n)||qe(n);const o=t.tag===$n;!jr(t)&&Lr(t)&&e(t,"update");const s=o&&n.memoizedState!==null,l=o&&t.memoizedState!==null;if(s&&l){const u=((c=t.child)==null?void 0:c.sibling)??null,f=((d=n.child)==null?void 0:d.sibling)??null;u!==null&&f!==null&&fr(e,u,f)}else if(s&&!l){const u=t.child;u!==null&&Xe(e,u,!0)}else if(!s&&l){Ii(e,n);const u=((p=t.child)==null?void 0:p.sibling)??null;u!==null&&Xe(e,u,!0)}else if(t.child!==n.child){let u=t.child;for(;u;){if(u.alternate){const f=u.alternate;fr(e,u,f)}else Xe(e,u,!1);u=u.sibling}}},mr=(e,t)=>{(t.tag===Ti||!jr(t))&&e(t,"unmount")},Ii=(e,t)=>{const n=t.tag===$n&&t.memoizedState!==null;let r=t.child;if(n){const o=t.child,i=(o==null?void 0:o.sibling)??null;r=(i==null?void 0:i.child)??null}for(;r!==null;)r.return!==null&&(mr(e,r),Ii(e,r)),r=r.sibling};let Es=0;const vo=new WeakMap,zs=(e,t)=>{const n="current"in e?e.current:e;let r=vo.get(e);r||(r={prevFiber:null,id:Es++},vo.set(e,r));const{prevFiber:o}=r;if(!n)mr(t,n);else if(o!==null){const i=o&&o.memoizedState!=null&&o.memoizedState.element!=null&&o.memoizedState.isDehydrated!==!0,s=n.memoizedState!=null&&n.memoizedState.element!=null&&n.memoizedState.isDehydrated!==!0;!i&&s?Xe(t,n,!1):i&&s?fr(t,n,n.alternate):i&&!s&&mr(t,n)}else Xe(t,n,!0);r.prevFiber=n},As=e=>ot(()=>{var i;const t=ot();(i=e.onActive)==null||i.call(e),t._instrumentationSource=e.name??Dr;const n=t.onCommitFiberRoot;e.onCommitFiberRoot&&(t.onCommitFiberRoot=(s,l,c)=>{var d;n&&n(s,l,c),(d=e.onCommitFiberRoot)==null||d.call(e,s,l,c)});const r=t.onCommitFiberUnmount;e.onCommitFiberUnmount&&(t.onCommitFiberUnmount=(s,l)=>{var c;r&&r(s,l),(c=e.onCommitFiberUnmount)==null||c.call(e,s,l)});const o=t.onPostCommitFiberRoot;e.onPostCommitFiberRoot&&(t.onPostCommitFiberRoot=(s,l)=>{var c;o&&o(s,l),(c=e.onPostCommitFiberRoot)==null||c.call(e,s,l)})});ns();var Ln,D,Mi,Fi,Qe,xo,Ri,Pi,$i,Hr,gr,wr,Di,jt={},Li=[],Is=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Jt=Array.isArray;function He(e,t){for(var n in t)e[n]=t[n];return e}function Wr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function it(e,t,n){var r,o,i,s={};for(i in t)i=="key"?r=t[i]:i=="ref"?o=t[i]:s[i]=t[i];if(arguments.length>2&&(s.children=arguments.length>3?Ln.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)s[i]===void 0&&(s[i]=e.defaultProps[i]);return fn(e,s,r,o,null)}function fn(e,t,n,r,o){var i={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Mi,__i:-1,__u:0};return o==null&&D.vnode!=null&&D.vnode(i),i}function V(e){return e.children}function ze(e,t){this.props=e,this.context=t}function St(e,t){if(t==null)return e.__?St(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?St(e):null}function Oi(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return Oi(e)}}function vr(e){(!e.__d&&(e.__d=!0)&&Qe.push(e)&&!bn.__r++||xo!=D.debounceRendering)&&((xo=D.debounceRendering)||Ri)(bn)}function bn(){for(var e,t,n,r,o,i,s,l=1;Qe.length;)Qe.length>l&&Qe.sort(Pi),e=Qe.shift(),l=Qe.length,e.__d&&(n=void 0,r=void 0,o=(r=(t=e).__v).__e,i=[],s=[],t.__P&&((n=He({},r)).__v=r.__v+1,D.vnode&&D.vnode(n),Ur(t.__P,n,r,t.__n,t.__P.namespaceURI,32&r.__u?[o]:null,i,o??St(r),!!(32&r.__u),s),n.__v=r.__v,n.__.__k[n.__i]=n,Wi(i,n,s),r.__e=r.__=null,n.__e!=o&&Oi(n)));bn.__r=0}function ji(e,t,n,r,o,i,s,l,c,d,p){var u,f,h,g,v,y,m,x=r&&r.__k||Li,S=t.length;for(c=Ms(n,t,x,c,S),u=0;u<S;u++)(h=n.__k[u])!=null&&(f=h.__i==-1?jt:x[h.__i]||jt,h.__i=u,y=Ur(e,h,f,o,i,s,l,c,d,p),g=h.__e,h.ref&&f.ref!=h.ref&&(f.ref&&Br(f.ref,null,h),p.push(h.ref,h.__c||g,h)),v==null&&g!=null&&(v=g),(m=!!(4&h.__u))||f.__k===h.__k?c=Hi(h,c,e,m):typeof h.type=="function"&&y!==void 0?c=y:g&&(c=g.nextSibling),h.__u&=-7);return n.__e=v,c}function Ms(e,t,n,r,o){var i,s,l,c,d,p=n.length,u=p,f=0;for(e.__k=new Array(o),i=0;i<o;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(c=i+f,(s=e.__k[i]=typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?fn(null,s,null,null,null):Jt(s)?fn(V,{children:s},null,null,null):s.constructor==null&&s.__b>0?fn(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):s).__=e,s.__b=e.__b+1,l=null,(d=s.__i=Fs(s,n,c,u))!=-1&&(u--,(l=n[d])&&(l.__u|=2)),l==null||l.__v==null?(d==-1&&(o>p?f--:o<p&&f++),typeof s.type!="function"&&(s.__u|=4)):d!=c&&(d==c-1?f--:d==c+1?f++:(d>c?f--:f++,s.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<p;i++)(l=n[i])!=null&&(2&l.__u)==0&&(l.__e==r&&(r=St(l)),Bi(l,l));return r}function Hi(e,t,n,r){var o,i;if(typeof e.type=="function"){for(o=e.__k,i=0;o&&i<o.length;i++)o[i]&&(o[i].__=e,t=Hi(o[i],t,n,r));return t}e.__e!=t&&(r&&(t&&e.type&&!t.parentNode&&(t=St(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function yn(e,t){return t=t||[],e==null||typeof e=="boolean"||(Jt(e)?e.some(function(n){yn(n,t)}):t.push(e)),t}function Fs(e,t,n,r){var o,i,s,l=e.key,c=e.type,d=t[n],p=d!=null&&(2&d.__u)==0;if(d===null&&e.key==null||p&&l==d.key&&c==d.type)return n;if(r>(p?1:0)){for(o=n-1,i=n+1;o>=0||i<t.length;)if((d=t[s=o>=0?o--:i++])!=null&&(2&d.__u)==0&&l==d.key&&c==d.type)return s}return-1}function bo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Is.test(t)?n:n+"px"}function nn(e,t,n,r,o){var i,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||bo(e.style,t,"");if(n)for(t in n)r&&n[t]==r[t]||bo(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace($i,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=n,n?r?n.u=r.u:(n.u=Hr,e.addEventListener(t,i?wr:gr,i)):e.removeEventListener(t,i?wr:gr,i);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function yo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t.t==null)t.t=Hr++;else if(t.t<n.u)return;return n(D.event?D.event(t):t)}}}function Ur(e,t,n,r,o,i,s,l,c,d){var p,u,f,h,g,v,y,m,x,S,C,T,A,H,G,P,Y,L=t.type;if(t.constructor!=null)return null;128&n.__u&&(c=!!(32&n.__u),i=[l=t.__e=n.__e]),(p=D.__b)&&p(t);e:if(typeof L=="function")try{if(m=t.props,x="prototype"in L&&L.prototype.render,S=(p=L.contextType)&&r[p.__c],C=p?S?S.props.value:p.__:r,n.__c?y=(u=t.__c=n.__c).__=u.__E:(x?t.__c=u=new L(m,C):(t.__c=u=new ze(m,C),u.constructor=L,u.render=Ps),S&&S.sub(u),u.props=m,u.state||(u.state={}),u.context=C,u.__n=r,f=u.__d=!0,u.__h=[],u._sb=[]),x&&u.__s==null&&(u.__s=u.state),x&&L.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=He({},u.__s)),He(u.__s,L.getDerivedStateFromProps(m,u.__s))),h=u.props,g=u.state,u.__v=t,f)x&&L.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),x&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(x&&L.getDerivedStateFromProps==null&&m!==h&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(m,C),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(m,u.__s,C)===!1||t.__v==n.__v){for(t.__v!=n.__v&&(u.props=m,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(R){R&&(R.__=t)}),T=0;T<u._sb.length;T++)u.__h.push(u._sb[T]);u._sb=[],u.__h.length&&s.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(m,u.__s,C),x&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(h,g,v)})}if(u.context=C,u.props=m,u.__P=e,u.__e=!1,A=D.__r,H=0,x){for(u.state=u.__s,u.__d=!1,A&&A(t),p=u.render(u.props,u.state,u.context),G=0;G<u._sb.length;G++)u.__h.push(u._sb[G]);u._sb=[]}else do u.__d=!1,A&&A(t),p=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++H<25);u.state=u.__s,u.getChildContext!=null&&(r=He(He({},r),u.getChildContext())),x&&!f&&u.getSnapshotBeforeUpdate!=null&&(v=u.getSnapshotBeforeUpdate(h,g)),P=p,p!=null&&p.type===V&&p.key==null&&(P=Ui(p.props.children)),l=ji(e,Jt(P)?P:[P],t,n,r,o,i,s,l,c,d),u.base=t.__e,t.__u&=-161,u.__h.length&&s.push(u),y&&(u.__E=u.__=null)}catch(R){if(t.__v=null,c||i!=null)if(R.then){for(t.__u|=c?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i[i.indexOf(l)]=null,t.__e=l}else{for(Y=i.length;Y--;)Wr(i[Y]);xr(t)}else t.__e=n.__e,t.__k=n.__k,R.then||xr(t);D.__e(R,t,n)}else i==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Rs(n.__e,t,n,r,o,i,s,c,d);return(p=D.diffed)&&p(t),128&t.__u?void 0:l}function xr(e){e&&e.__c&&(e.__c.__e=!0),e&&e.__k&&e.__k.forEach(xr)}function Wi(e,t,n){for(var r=0;r<n.length;r++)Br(n[r],n[++r],n[++r]);D.__c&&D.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(i){i.call(o)})}catch(i){D.__e(i,o.__v)}})}function Ui(e){return typeof e!="object"||e==null||e.__b&&e.__b>0?e:Jt(e)?e.map(Ui):He({},e)}function Rs(e,t,n,r,o,i,s,l,c){var d,p,u,f,h,g,v,y=n.props,m=t.props,x=t.type;if(x=="svg"?o="http://www.w3.org/2000/svg":x=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((h=i[d])&&"setAttribute"in h==!!x&&(x?h.localName==x:h.nodeType==3)){e=h,i[d]=null;break}}if(e==null){if(x==null)return document.createTextNode(m);e=document.createElementNS(o,x,m.is&&m),l&&(D.__m&&D.__m(t,i),l=!1),i=null}if(x==null)y===m||l&&e.data==m||(e.data=m);else{if(i=i&&Ln.call(e.childNodes),y=n.props||jt,!l&&i!=null)for(y={},d=0;d<e.attributes.length;d++)y[(h=e.attributes[d]).name]=h.value;for(d in y)if(h=y[d],d!="children"){if(d=="dangerouslySetInnerHTML")u=h;else if(!(d in m)){if(d=="value"&&"defaultValue"in m||d=="checked"&&"defaultChecked"in m)continue;nn(e,d,null,h,o)}}for(d in m)h=m[d],d=="children"?f=h:d=="dangerouslySetInnerHTML"?p=h:d=="value"?g=h:d=="checked"?v=h:l&&typeof h!="function"||y[d]===h||nn(e,d,h,y[d],o);if(p)l||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),ji(t.type=="template"?e.content:e,Jt(f)?f:[f],t,n,r,x=="foreignObject"?"http://www.w3.org/1999/xhtml":o,i,s,i?i[0]:n.__k&&St(n,0),l,c),i!=null)for(d=i.length;d--;)Wr(i[d]);l||(d="value",x=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[d]||x=="progress"&&!g||x=="option"&&g!=y[d])&&nn(e,d,g,y[d],o),d="checked",v!=null&&v!=e[d]&&nn(e,d,v,y[d],o))}return e}function Br(e,t,n){try{if(typeof e=="function"){var r=typeof e.__u=="function";r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(o){D.__e(o,n)}}function Bi(e,t,n){var r,o;if(D.unmount&&D.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||Br(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){D.__e(i,t)}r.base=r.__P=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&Bi(r[o],t,n||typeof e.type!="function");n||Wr(e.__e),e.__c=e.__=e.__e=void 0}function Ps(e,t,n){return this.constructor(e,n)}function Rt(e,t,n){var r,o,i,s;t==document&&(t=document.documentElement),D.__&&D.__(e,t),o=(r=!1)?null:t.__k,i=[],s=[],Ur(t,e=t.__k=it(V,null,[e]),o||jt,jt,t.namespaceURI,o?null:t.firstChild?Ln.call(t.childNodes):null,i,o?o.__e:t.firstChild,r,s),Wi(i,e,s)}function Vi(e){function t(n){var r,o;return this.getChildContext||(r=new Set,(o={})[t.__c]=this,this.getChildContext=function(){return o},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&r.forEach(function(s){s.__e=!0,vr(s)})},this.sub=function(i){r.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){r&&r.delete(i),s&&s.call(i)}}),n.children}return t.__c="__cC"+Di++,t.__=e,t.Provider=t.__l=(t.Consumer=function(n,r){return n.children(r)}).contextType=t,t}Ln=Li.slice,D={__e:function(e,t,n,r){for(var o,i,s;t=t.__;)if((o=t.__c)&&!o.__)try{if((i=o.constructor)&&i.getDerivedStateFromError!=null&&(o.setState(i.getDerivedStateFromError(e)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,r||{}),s=o.__d),s)return o.__E=o}catch(l){e=l}throw e}},Mi=0,Fi=function(e){return e!=null&&e.constructor==null},ze.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=He({},this.state),typeof e=="function"&&(e=e(He({},n),this.props)),e&&He(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),vr(this))},ze.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),vr(this))},ze.prototype.render=V,Qe=[],Ri=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Pi=function(e,t){return e.__v.__b-t.__v.__b},bn.__r=0,$i=/(PointerCapture)$|Capture$/i,Hr=0,gr=yo(!1),wr=yo(!0),Di=0;var at,se,Un,ko,Ht=0,Yi=[],ue=D,_o=ue.__b,So=ue.__r,Co=ue.diffed,To=ue.__c,No=ue.unmount,Eo=ue.__;function Kt(e,t){ue.__h&&ue.__h(se,e,Ht||t),Ht=0;var n=se.__H||(se.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function W(e){return Ht=1,$s(Xi,e)}function $s(e,t,n){var r=Kt(at++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Xi(void 0,t),function(l){var c=r.__N?r.__N[0]:r.__[0],d=r.t(c,l);c!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=se,!se.__f)){var o=function(l,c,d){if(!r.__c.__H)return!0;var p=r.__c.__H.__.filter(function(f){return!!f.__c});if(p.every(function(f){return!f.__N}))return!i||i.call(this,l,c,d);var u=r.__c.props!==l;return p.forEach(function(f){if(f.__N){var h=f.__[0];f.__=f.__N,f.__N=void 0,h!==f.__[0]&&(u=!0)}}),i&&i.call(this,l,c,d)||u};se.__f=!0;var i=se.shouldComponentUpdate,s=se.componentWillUpdate;se.componentWillUpdate=function(l,c,d){if(this.__e){var p=i;i=void 0,o(l,c,d),i=p}s&&s.call(this,l,c,d)},se.shouldComponentUpdate=o}return r.__N||r.__}function j(e,t){var n=Kt(at++,3);!ue.__s&&Xr(n.__H,t)&&(n.__=e,n.u=t,se.__H.__h.push(n))}function Vr(e,t){var n=Kt(at++,4);!ue.__s&&Xr(n.__H,t)&&(n.__=e,n.u=t,se.__h.push(n))}function M(e){return Ht=5,Re(function(){return{current:e}},[])}function Re(e,t){var n=Kt(at++,7);return Xr(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function de(e,t){return Ht=8,Re(function(){return e},t)}function Yr(e){var t=se.context[e.__c],n=Kt(at++,9);return n.c=e,t?(n.__==null&&(n.__=!0,t.sub(se)),t.props.value):e.__}function Ds(){for(var e;e=Yi.shift();)if(e.__P&&e.__H)try{e.__H.__h.forEach(mn),e.__H.__h.forEach(br),e.__H.__h=[]}catch(t){e.__H.__h=[],ue.__e(t,e.__v)}}ue.__b=function(e){se=null,_o&&_o(e)},ue.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Eo&&Eo(e,t)},ue.__r=function(e){So&&So(e),at=0;var t=(se=e.__c).__H;t&&(Un===se?(t.__h=[],se.__h=[],t.__.forEach(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.forEach(mn),t.__h.forEach(br),t.__h=[],at=0)),Un=se},ue.diffed=function(e){Co&&Co(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Yi.push(t)!==1&&ko===ue.requestAnimationFrame||((ko=ue.requestAnimationFrame)||Ls)(Ds)),t.__H.__.forEach(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Un=se=null},ue.__c=function(e,t){t.some(function(n){try{n.__h.forEach(mn),n.__h=n.__h.filter(function(r){return!r.__||br(r)})}catch(r){t.some(function(o){o.__h&&(o.__h=[])}),t=[],ue.__e(r,n.__v)}}),To&&To(e,t)},ue.unmount=function(e){No&&No(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.forEach(function(r){try{mn(r)}catch(o){t=o}}),n.__H=void 0,t&&ue.__e(t,n.__v))};var zo=typeof requestAnimationFrame=="function";function Ls(e){var t,n=function(){clearTimeout(r),zo&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);zo&&(t=requestAnimationFrame(n))}function mn(e){var t=se,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),se=t}function br(e){var t=se;e.__c=e.__(),se=t}function Xr(e,t){return!e||e.length!==t.length||t.some(function(n,r){return n!==e[r]})}function Xi(e,t){return typeof t=="function"?t(e):t}var Os=Symbol.for("preact-signals");function qr(){if(vt>1)vt--;else{for(var e,t=!1;Pt!==void 0;){var n=Pt;for(Pt=void 0,yr++;n!==void 0;){var r=n.o;if(n.o=void 0,n.f&=-3,!(8&n.f)&&Gi(n))try{n.c()}catch(o){t||(e=o,t=!0)}n=r}}if(yr=0,vt--,t)throw e}}var Q=void 0;function Wt(e){var t=Q;Q=void 0;try{return e()}finally{Q=t}}var Pt=void 0,vt=0,yr=0,kn=0;function qi(e){if(Q!==void 0){var t=e.n;if(t===void 0||t.t!==Q)return t={i:0,S:e,p:Q.s,n:void 0,t:Q,e:void 0,x:void 0,r:t},Q.s!==void 0&&(Q.s.n=t),Q.s=t,e.n=t,32&Q.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=Q.s,t.n=void 0,Q.s.n=t,Q.s=t),t}}function ye(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.W=t==null?void 0:t.watched,this.Z=t==null?void 0:t.unwatched,this.name=t==null?void 0:t.name}ye.prototype.brand=Os;ye.prototype.h=function(){return!0};ye.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n!==void 0?n.e=e:Wt(function(){var r;(r=t.W)==null||r.call(t)}))};ye.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&Wt(function(){var o;(o=t.Z)==null||o.call(t)}))}};ye.prototype.subscribe=function(e){var t=this;return On(function(){var n=t.value,r=Q;Q=void 0;try{e(n)}finally{Q=r}},{name:"sub"})};ye.prototype.valueOf=function(){return this.value};ye.prototype.toString=function(){return this.value+""};ye.prototype.toJSON=function(){return this.value};ye.prototype.peek=function(){var e=Q;Q=void 0;try{return this.value}finally{Q=e}};Object.defineProperty(ye.prototype,"value",{get:function(){var e=qi(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(yr>100)throw new Error("Cycle detected");this.v=e,this.i++,kn++,vt++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{qr()}}}});function fe(e,t){return new ye(e,t)}function Gi(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Ji(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Ki(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function ct(e,t){ye.call(this,void 0),this.x=e,this.s=void 0,this.g=kn-1,this.f=4,this.W=t==null?void 0:t.watched,this.Z=t==null?void 0:t.unwatched,this.name=t==null?void 0:t.name}ct.prototype=new ye;ct.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===kn))return!0;if(this.g=kn,this.f|=1,this.i>0&&!Gi(this))return this.f&=-2,!0;var e=Q;try{Ji(this),Q=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(n){this.v=n,this.f|=16,this.i++}return Q=e,Ki(this),this.f&=-2,!0};ct.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}ye.prototype.S.call(this,e)};ct.prototype.U=function(e){if(this.t!==void 0&&(ye.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}};ct.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}};Object.defineProperty(ct.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var e=qi(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function dt(e,t){return new ct(e,t)}function Zi(e){var t=e.u;if(e.u=void 0,typeof t=="function"){vt++;var n=Q;Q=void 0;try{t()}catch(r){throw e.f&=-2,e.f|=8,Gr(e),r}finally{Q=n,qr()}}}function Gr(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,Zi(e)}function js(e){if(Q!==this)throw new Error("Out-of-order effect");Ki(this),Q=e,this.f&=-2,8&this.f&&Gr(this),qr()}function Ct(e,t){this.x=e,this.u=void 0,this.s=void 0,this.o=void 0,this.f=32,this.name=t==null?void 0:t.name}Ct.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t=="function"&&(this.u=t)}finally{e()}};Ct.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Zi(this),Ji(this),vt++;var e=Q;return Q=this,js.bind(this,e)};Ct.prototype.N=function(){2&this.f||(this.f|=2,this.o=Pt,Pt=this)};Ct.prototype.d=function(){this.f|=8,1&this.f||Gr(this)};Ct.prototype.dispose=function(){this.d()};function On(e,t){var n=new Ct(e,t);try{n.c()}catch(o){throw n.d(),o}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var Bn;function Tt(e,t){D[e]=t.bind(null,D[e]||function(){})}function _n(e){Bn&&Bn(),Bn=e&&e.S()}function Qi(e){var t=this,n=e.data,r=Ws(n);r.value=n;var o=Re(function(){for(var i=t.__v;i=i.__;)if(i.__c){i.__c.__$f|=4;break}return t.__$u.c=function(){var s,l=t.__$u.S(),c=o.value;l(),Fi(c)||((s=t.base)==null?void 0:s.nodeType)!==3?(t.__$f|=1,t.setState({})):t.base.data=c},dt(function(){var s=r.value.value;return s===0?0:s===!0?"":s||""})},[]);return o.value}Qi.displayName="_st";Object.defineProperties(ye.prototype,{constructor:{configurable:!0,value:void 0},type:{configurable:!0,value:Qi},props:{configurable:!0,get:function(){return{data:this}}},__b:{configurable:!0,value:1}});Tt("__b",function(e,t){if(typeof t.type=="string"){var n,r=t.props;for(var o in r)if(o!=="children"){var i=r[o];i instanceof ye&&(n||(t.__np=n={}),n[o]=i,r[o]=i.peek())}}e(t)});Tt("__r",function(e,t){_n();var n,r=t.__c;r&&(r.__$f&=-2,(n=r.__$u)===void 0&&(r.__$u=n=(function(o){var i;return On(function(){i=this}),i.c=function(){r.__$f|=1,r.setState({})},i})())),_n(n),e(t)});Tt("__e",function(e,t,n,r){_n(),e(t,n,r)});Tt("diffed",function(e,t){_n();var n;if(typeof t.type=="string"&&(n=t.__e)){var r=t.__np,o=t.props;if(r){var i=n.U;if(i)for(var s in i){var l=i[s];l!==void 0&&!(s in r)&&(l.d(),i[s]=void 0)}else n.U=i={};for(var c in r){var d=i[c],p=r[c];d===void 0?(d=Hs(n,c,p,o),i[c]=d):d.o(p,o)}}}e(t)});function Hs(e,t,n,r){var o=t in e&&e.ownerSVGElement===void 0,i=fe(n);return{o:function(s,l){i.value=s,r=l},d:On(function(){var s=i.value.value;r[t]!==s&&(r[t]=s,o?e[t]=s:s?e.setAttribute(t,s):e.removeAttribute(t))})}}Tt("unmount",function(e,t){if(typeof t.type=="string"){var n=t.__e;if(n){var r=n.U;if(r){n.U=void 0;for(var o in r){var i=r[o];i&&i.d()}}}}else{var s=t.__c;if(s){var l=s.__$u;l&&(s.__$u=void 0,l.d())}}e(t)});Tt("__h",function(e,t,n,r){(r<3||r===9)&&(t.__$f|=2),e(t,n,r)});ze.prototype.shouldComponentUpdate=function(e,t){var n=this.__$u,r=n&&n.s!==void 0;for(var o in t)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){if(!(r||2&this.__$f||4&this.__$f)||1&this.__$f)return!0}else if(!(r||4&this.__$f)||3&this.__$f)return!0;for(var i in e)if(i!=="__source"&&e[i]!==this.props[i])return!0;for(var s in this.props)if(!(s in e))return!0;return!1};function Ws(e){return Re(function(){return fe(e)},[])}function Ut(e){var t=M(e);t.current=e,j(function(){return On(function(){return t.current()})},[])}function ea(e,t){for(var n in t)e[n]=t[n];return e}function kr(e,t){for(var n in e)if(n!=="__source"&&!(n in t))return!0;for(var r in t)if(r!=="__source"&&e[r]!==t[r])return!0;return!1}function Us(e,t){var n=t(),r=W({t:{__:n,u:t}}),o=r[0].t,i=r[1];return Vr(function(){o.__=n,o.u=t,Vn(o)&&i({t:o})},[e,n,t]),j(function(){return Vn(o)&&i({t:o}),e(function(){Vn(o)&&i({t:o})})},[e]),n}function Vn(e){var t,n,r=e.u,o=e.__;try{var i=r();return!((t=o)===(n=i)&&(t!==0||1/t==1/n)||t!=t&&n!=n)}catch{return!0}}function Ao(e,t){this.props=e,this.context=t}function jn(e,t){function n(o){var i=this.props.ref,s=i==o.ref;return!s&&i&&(i.call?i(null):i.current=null),t?!t(this.props,o)||!s:kr(this.props,o)}function r(o){return this.shouldComponentUpdate=n,it(e,o)}return r.displayName="Memo("+(e.displayName||e.name)+")",r.prototype.isReactComponent=!0,r.__f=!0,r.type=e,r}(Ao.prototype=new ze).isPureReactComponent=!0,Ao.prototype.shouldComponentUpdate=function(e,t){return kr(this.props,e)||kr(this.state,t)};var Io=D.__b;D.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),Io&&Io(e)};var Bs=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;function Jr(e){function t(n){var r=ea({},n);return delete r.ref,e(r,n.ref||null)}return t.$$typeof=Bs,t.render=e,t.prototype.isReactComponent=t.__f=!0,t.displayName="ForwardRef("+(e.displayName||e.name)+")",t}var Vs=D.__e;D.__e=function(e,t,n,r){if(e.then){for(var o,i=t;i=i.__;)if((o=i.__c)&&o.__c)return t.__e==null&&(t.__e=n.__e,t.__k=n.__k),o.__c(e,t)}Vs(e,t,n,r)};var Mo=D.unmount;function ta(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),e.__c.__H=null),(e=ea({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(r){return ta(r,t,n)})),e}function na(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(r){return na(r,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function Yn(){this.__u=0,this.o=null,this.__b=null}function ra(e){var t=e.__.__c;return t&&t.__a&&t.__a(e)}function rn(){this.i=null,this.l=null}D.unmount=function(e){var t=e.__c;t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),Mo&&Mo(e)},(Yn.prototype=new ze).__c=function(e,t){var n=t.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var o=ra(r.__v),i=!1,s=function(){i||(i=!0,n.__R=null,o?o(l):l())};n.__R=s;var l=function(){if(!--r.__u){if(r.state.__a){var c=r.state.__a;r.__v.__k[0]=na(c,c.__c.__P,c.__c.__O)}var d;for(r.setState({__a:r.__b=null});d=r.o.pop();)d.forceUpdate()}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(s,s)},Yn.prototype.componentWillUnmount=function(){this.o=[]},Yn.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=ta(this.__b,n,r.__O=r.__P)}this.__b=null}var o=t.__a&&it(V,null,e.fallback);return o&&(o.__u&=-33),[it(V,null,t.__a?null:e.children),o]};var Fo=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!=="t"||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function Ys(e){return this.getChildContext=function(){return e.context},e.children}function Xs(e){var t=this,n=e.h;if(t.componentWillUnmount=function(){Rt(null,t.v),t.v=null,t.h=null},t.h&&t.h!==n&&t.componentWillUnmount(),!t.v){for(var r=t.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;t.h=n,t.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},insertBefore:function(o,i){this.childNodes.push(o),t.h.insertBefore(o,i)},removeChild:function(o){this.childNodes.splice(this.childNodes.indexOf(o)>>>1,1),t.h.removeChild(o)}}}Rt(it(Ys,{context:t.context},e.__v),t.v)}function qs(e,t){var n=it(Xs,{__v:e,h:t});return n.containerInfo=t,n}(rn.prototype=new ze).__a=function(e){var t=this,n=ra(t.__v),r=t.l.get(e);return r[0]++,function(o){var i=function(){t.props.revealOrder?(r.push(o),Fo(t,e,r)):o()};n?n(i):i()}},rn.prototype.render=function(e){this.i=null,this.l=new Map;var t=yn(e.children);e.revealOrder&&e.revealOrder[0]==="b"&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},rn.prototype.componentDidUpdate=rn.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){Fo(e,n,t)})};var Gs=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Js=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ks=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Zs=/[A-Z0-9]/g,Qs=typeof document<"u",el=function(e){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(e)};ze.prototype.isReactComponent={},["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(ze.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Ro=D.event;function tl(){}function nl(){return this.cancelBubble}function rl(){return this.defaultPrevented}D.event=function(e){return Ro&&(e=Ro(e)),e.persist=tl,e.isPropagationStopped=nl,e.isDefaultPrevented=rl,e.nativeEvent=e};var ol={enumerable:!1,configurable:!0,get:function(){return this.class}},Po=D.vnode;D.vnode=function(e){typeof e.type=="string"&&(function(t){var n=t.props,r=t.type,o={},i=r.indexOf("-")===-1;for(var s in n){var l=n[s];if(!(s==="value"&&"defaultValue"in n&&l==null||Qs&&s==="children"&&r==="noscript"||s==="class"||s==="className")){var c=s.toLowerCase();s==="defaultValue"&&"value"in n&&n.value==null?s="value":s==="download"&&l===!0?l="":c==="translate"&&l==="no"?l=!1:c[0]==="o"&&c[1]==="n"?c==="ondoubleclick"?s="ondblclick":c!=="onchange"||r!=="input"&&r!=="textarea"||el(n.type)?c==="onfocus"?s="onfocusin":c==="onblur"?s="onfocusout":Ks.test(s)&&(s=c):c=s="oninput":i&&Js.test(s)?s=s.replace(Zs,"-$&").toLowerCase():l===null&&(l=void 0),c==="oninput"&&o[s=c]&&(s="oninputCapture"),o[s]=l}}r=="select"&&o.multiple&&Array.isArray(o.value)&&(o.value=yn(n.children).forEach(function(d){d.props.selected=o.value.indexOf(d.props.value)!=-1})),r=="select"&&o.defaultValue!=null&&(o.value=yn(n.children).forEach(function(d){d.props.selected=o.multiple?o.defaultValue.indexOf(d.props.value)!=-1:o.defaultValue==d.props.value})),n.class&&!n.className?(o.class=n.class,Object.defineProperty(o,"className",ol)):(n.className&&!n.class||n.class&&n.className)&&(o.class=o.className=n.className),t.props=o})(e),e.$$typeof=Gs,Po&&Po(e)};var $o=D.__r;D.__r=function(e){$o&&$o(e),e.__c};var Do=D.diffed;D.diffed=function(e){Do&&Do(e);var t=e.props,n=e.__e;n!=null&&e.type==="textarea"&&"value"in t&&t.value!==n.value&&(n.value=t.value==null?"":t.value)};var il=0;function a(e,t,n,r,o,i){t||(t={});var s,l,c=t;if("ref"in c)for(l in c={},t)l=="ref"?s=t[l]:c[l]=t[l];var d={type:e,props:c,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--il,__i:-1,__u:0,__source:o,__self:i};if(typeof e=="function"&&(s=e.defaultProps))for(l in s)c[l]===void 0&&(c[l]=s[l]);return D.vnode&&D.vnode(d),d}Array.prototype.toSorted||Object.defineProperty(Array.prototype,"toSorted",{value:function(e){return[...this].sort(e)},writable:!0,configurable:!0});function al(e,t){return t-e}function sl(e){let t=e[0].name;const n=e.length,r=Math.min(4,n);for(let o=1;o<r;o++)t+=`, ${e[o].name}`;return t}function ll(e){let t=e[0].time;for(let n=1,r=e.length;n<r;n++)t+=e[n].time;return t}function cl(e){for(let t=0,n=e.length;t<n;t++)if(e[t].forget)return!0;return!1}var dl=e=>{let t="";const n=new Map;for(const s of e){const{forget:l,time:c,aggregatedCount:d,name:p}=s;n.has(d)||n.set(d,[]);const u=n.get(d);u&&u.push({name:p,forget:l,time:c??0})}const r=Array.from(n.keys()).sort(al),o=[];let i=0;for(const s of r){const l=n.get(s);if(!l)continue;let c=sl(l);const d=ll(l),p=cl(l);i+=d,l.length>4&&(c+="…"),s>1&&(c+=` × ${s}`),p&&(c=`✨${c}`),o.push(c)}return t=o.join(", "),t.length?(t.length>40&&(t=`${t.slice(0,40)}…`),i>=.01&&(t+=` (${Number(i.toFixed(2))}ms)`),t):null};function Ge(e,t){return e===t||e!==e&&t!==t}var Kr=e=>{const t=e.createOscillator(),n=e.createGain();t.connect(n),n.connect(e.destination);const r={type:"sine",freq:[392,600],duration:.3,gain:.12},o=r.freq,i=r.duration/o.length;o.forEach((s,l)=>{t.frequency.setValueAtTime(s,e.currentTime+l*i)}),t.type=r.type,n.gain.setValueAtTime(r.gain,e.currentTime),n.gain.setTargetAtTime(0,e.currentTime+r.duration*.7,.05),t.start(),t.stop(e.currentTime+r.duration)},ul=e=>new Promise(t=>{const n=new Map,r=new IntersectionObserver(o=>{for(const i of o){const s=i.target,l=i.boundingClientRect;n.set(s,l)}r.disconnect(),t(n)});for(const o of e)r.observe(o)}),pl={mount:1,update:2,unmount:4},le=Jr(({size:e=15,name:t,fill:n="currentColor",stroke:r="currentColor",className:o,externalURL:i="",style:s},l)=>{const c=Array.isArray(e)?e[0]:e,d=Array.isArray(e)?e[1]||e[0]:e,p=`${i}#${t}`;return a("svg",{ref:l,width:`${c}px`,height:`${d}px`,fill:n,stroke:r,className:o,style:{...s,minWidth:`${c}px`,maxWidth:`${c}px`,minHeight:`${d}px`,maxHeight:`${d}px`},children:[a("title",{children:t}),a("use",{href:p})]})}),$=24,he={width:550,height:350,initialHeight:400},Me=240,We="react-scan-widget-settings-v2",gn="react-scan-widget-collapsed-v1",pt="react-scan-widget-last-view-v1",Le=typeof window<"u";function oa(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=oa(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function hl(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=oa(e))&&(r&&(r+=" "),r+=t);return r}var Zr="-",fl=e=>{const t=gl(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:s=>{const l=s.split(Zr);return l[0]===""&&l.length!==1&&l.shift(),ia(l,t)||ml(s)},getConflictingClassGroupIds:(s,l)=>{const c=n[s]||[];return l&&r[s]?[...c,...r[s]]:c}}},ia=(e,t)=>{var s;if(e.length===0)return t.classGroupId;const n=e[0],r=t.nextPart.get(n),o=r?ia(e.slice(1),r):void 0;if(o)return o;if(t.validators.length===0)return;const i=e.join(Zr);return(s=t.validators.find(({validator:l})=>l(i)))==null?void 0:s.classGroupId},Lo=/^\[(.+)\]$/,ml=e=>{if(Lo.test(e)){const t=Lo.exec(e)[1],n=t==null?void 0:t.substring(0,t.indexOf(":"));if(n)return"arbitrary.."+n}},gl=e=>{const{theme:t,prefix:n}=e,r={nextPart:new Map,validators:[]};return vl(Object.entries(e.classGroups),n).forEach(([i,s])=>{_r(s,r,i,t)}),r},_r=(e,t,n,r)=>{e.forEach(o=>{if(typeof o=="string"){const i=o===""?t:Oo(t,o);i.classGroupId=n;return}if(typeof o=="function"){if(wl(o)){_r(o(r),t,n,r);return}t.validators.push({validator:o,classGroupId:n});return}Object.entries(o).forEach(([i,s])=>{_r(s,Oo(t,i),n,r)})})},Oo=(e,t)=>{let n=e;return t.split(Zr).forEach(r=>{n.nextPart.has(r)||n.nextPart.set(r,{nextPart:new Map,validators:[]}),n=n.nextPart.get(r)}),n},wl=e=>e.isThemeGetter,vl=(e,t)=>t?e.map(([n,r])=>{const o=r.map(i=>typeof i=="string"?t+i:typeof i=="object"?Object.fromEntries(Object.entries(i).map(([s,l])=>[t+s,l])):i);return[n,o]}):e,xl=e=>{if(e<1)return{get:()=>{},set:()=>{}};let t=0,n=new Map,r=new Map;const o=(i,s)=>{n.set(i,s),t++,t>e&&(t=0,r=n,n=new Map)};return{get(i){let s=n.get(i);if(s!==void 0)return s;if((s=r.get(i))!==void 0)return o(i,s),s},set(i,s){n.has(i)?n.set(i,s):o(i,s)}}},aa="!",bl=e=>{const{separator:t,experimentalParseClassName:n}=e,r=t.length===1,o=t[0],i=t.length,s=l=>{const c=[];let d=0,p=0,u;for(let y=0;y<l.length;y++){let m=l[y];if(d===0){if(m===o&&(r||l.slice(y,y+i)===t)){c.push(l.slice(p,y)),p=y+i;continue}if(m==="/"){u=y;continue}}m==="["?d++:m==="]"&&d--}const f=c.length===0?l:l.substring(p),h=f.startsWith(aa),g=h?f.substring(1):f,v=u&&u>p?u-p:void 0;return{modifiers:c,hasImportantModifier:h,baseClassName:g,maybePostfixModifierPosition:v}};return n?l=>n({className:l,parseClassName:s}):s},yl=e=>{if(e.length<=1)return e;const t=[];let n=[];return e.forEach(r=>{r[0]==="["?(t.push(...n.sort(),r),n=[]):n.push(r)}),t.push(...n.sort()),t},kl=e=>({cache:xl(e.cacheSize),parseClassName:bl(e),...fl(e)}),_l=/\s+/,Sl=(e,t)=>{const{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:o}=t,i=[],s=e.trim().split(_l);let l="";for(let c=s.length-1;c>=0;c-=1){const d=s[c],{modifiers:p,hasImportantModifier:u,baseClassName:f,maybePostfixModifierPosition:h}=n(d);let g=!!h,v=r(g?f.substring(0,h):f);if(!v){if(!g){l=d+(l.length>0?" "+l:l);continue}if(v=r(f),!v){l=d+(l.length>0?" "+l:l);continue}g=!1}const y=yl(p).join(":"),m=u?y+aa:y,x=m+v;if(i.includes(x))continue;i.push(x);const S=o(v,g);for(let C=0;C<S.length;++C){const T=S[C];i.push(m+T)}l=d+(l.length>0?" "+l:l)}return l};function Cl(){let e=0,t,n,r="";for(;e<arguments.length;)(t=arguments[e++])&&(n=sa(t))&&(r&&(r+=" "),r+=n);return r}var sa=e=>{if(typeof e=="string")return e;let t,n="";for(let r=0;r<e.length;r++)e[r]&&(t=sa(e[r]))&&(n&&(n+=" "),n+=t);return n};function Tl(e,...t){let n,r,o,i=s;function s(c){const d=t.reduce((p,u)=>u(p),e());return n=kl(d),r=n.cache.get,o=n.cache.set,i=l,l(c)}function l(c){const d=r(c);if(d)return d;const p=Sl(c,n);return o(c,p),p}return function(){return i(Cl.apply(null,arguments))}}var ae=e=>{const t=n=>n[e]||[];return t.isThemeGetter=!0,t},la=/^\[(?:([a-z-]+):)?(.+)\]$/i,Nl=/^\d+\/\d+$/,El=new Set(["px","full","screen"]),zl=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Al=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Il=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,Ml=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Fl=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Oe=e=>xt(e)||El.has(e)||Nl.test(e),Be=e=>Nt(e,"length",Hl),xt=e=>!!e&&!Number.isNaN(Number(e)),Xn=e=>Nt(e,"number",xt),Et=e=>!!e&&Number.isInteger(Number(e)),Rl=e=>e.endsWith("%")&&xt(e.slice(0,-1)),O=e=>la.test(e),Ve=e=>zl.test(e),Pl=new Set(["length","size","percentage"]),$l=e=>Nt(e,Pl,ca),Dl=e=>Nt(e,"position",ca),Ll=new Set(["image","url"]),Ol=e=>Nt(e,Ll,Ul),jl=e=>Nt(e,"",Wl),zt=()=>!0,Nt=(e,t,n)=>{const r=la.exec(e);return r?r[1]?typeof t=="string"?r[1]===t:t.has(r[1]):n(r[2]):!1},Hl=e=>Al.test(e)&&!Il.test(e),ca=()=>!1,Wl=e=>Ml.test(e),Ul=e=>Fl.test(e),Bl=()=>{const e=ae("colors"),t=ae("spacing"),n=ae("blur"),r=ae("brightness"),o=ae("borderColor"),i=ae("borderRadius"),s=ae("borderSpacing"),l=ae("borderWidth"),c=ae("contrast"),d=ae("grayscale"),p=ae("hueRotate"),u=ae("invert"),f=ae("gap"),h=ae("gradientColorStops"),g=ae("gradientColorStopPositions"),v=ae("inset"),y=ae("margin"),m=ae("opacity"),x=ae("padding"),S=ae("saturate"),C=ae("scale"),T=ae("sepia"),A=ae("skew"),H=ae("space"),G=ae("translate"),P=()=>["auto","contain","none"],Y=()=>["auto","hidden","clip","visible","scroll"],L=()=>["auto",O,t],R=()=>[O,t],pe=()=>["",Oe,Be],me=()=>["auto",xt,O],we=()=>["bottom","center","left","left-bottom","left-top","right","right-bottom","right-top","top"],w=()=>["solid","dashed","dotted","double","none"],k=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],_=()=>["start","end","center","between","around","evenly","stretch"],N=()=>["","0",O],z=()=>["auto","avoid","all","avoid-page","page","left","right","column"],F=()=>[xt,O];return{cacheSize:500,separator:":",theme:{colors:[zt],spacing:[Oe,Be],blur:["none","",Ve,O],brightness:F(),borderColor:[e],borderRadius:["none","","full",Ve,O],borderSpacing:R(),borderWidth:pe(),contrast:F(),grayscale:N(),hueRotate:F(),invert:N(),gap:R(),gradientColorStops:[e],gradientColorStopPositions:[Rl,Be],inset:L(),margin:L(),opacity:F(),padding:R(),saturate:F(),scale:F(),sepia:N(),skew:F(),space:R(),translate:R()},classGroups:{aspect:[{aspect:["auto","square","video",O]}],container:["container"],columns:[{columns:[Ve]}],"break-after":[{"break-after":z()}],"break-before":[{"break-before":z()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:[...we(),O]}],overflow:[{overflow:Y()}],"overflow-x":[{"overflow-x":Y()}],"overflow-y":[{"overflow-y":Y()}],overscroll:[{overscroll:P()}],"overscroll-x":[{"overscroll-x":P()}],"overscroll-y":[{"overscroll-y":P()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:[v]}],"inset-x":[{"inset-x":[v]}],"inset-y":[{"inset-y":[v]}],start:[{start:[v]}],end:[{end:[v]}],top:[{top:[v]}],right:[{right:[v]}],bottom:[{bottom:[v]}],left:[{left:[v]}],visibility:["visible","invisible","collapse"],z:[{z:["auto",Et,O]}],basis:[{basis:L()}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["wrap","wrap-reverse","nowrap"]}],flex:[{flex:["1","auto","initial","none",O]}],grow:[{grow:N()}],shrink:[{shrink:N()}],order:[{order:["first","last","none",Et,O]}],"grid-cols":[{"grid-cols":[zt]}],"col-start-end":[{col:["auto",{span:["full",Et,O]},O]}],"col-start":[{"col-start":me()}],"col-end":[{"col-end":me()}],"grid-rows":[{"grid-rows":[zt]}],"row-start-end":[{row:["auto",{span:[Et,O]},O]}],"row-start":[{"row-start":me()}],"row-end":[{"row-end":me()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":["auto","min","max","fr",O]}],"auto-rows":[{"auto-rows":["auto","min","max","fr",O]}],gap:[{gap:[f]}],"gap-x":[{"gap-x":[f]}],"gap-y":[{"gap-y":[f]}],"justify-content":[{justify:["normal",..._()]}],"justify-items":[{"justify-items":["start","end","center","stretch"]}],"justify-self":[{"justify-self":["auto","start","end","center","stretch"]}],"align-content":[{content:["normal",..._(),"baseline"]}],"align-items":[{items:["start","end","center","baseline","stretch"]}],"align-self":[{self:["auto","start","end","center","stretch","baseline"]}],"place-content":[{"place-content":[..._(),"baseline"]}],"place-items":[{"place-items":["start","end","center","baseline","stretch"]}],"place-self":[{"place-self":["auto","start","end","center","stretch"]}],p:[{p:[x]}],px:[{px:[x]}],py:[{py:[x]}],ps:[{ps:[x]}],pe:[{pe:[x]}],pt:[{pt:[x]}],pr:[{pr:[x]}],pb:[{pb:[x]}],pl:[{pl:[x]}],m:[{m:[y]}],mx:[{mx:[y]}],my:[{my:[y]}],ms:[{ms:[y]}],me:[{me:[y]}],mt:[{mt:[y]}],mr:[{mr:[y]}],mb:[{mb:[y]}],ml:[{ml:[y]}],"space-x":[{"space-x":[H]}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":[H]}],"space-y-reverse":["space-y-reverse"],w:[{w:["auto","min","max","fit","svw","lvw","dvw",O,t]}],"min-w":[{"min-w":[O,t,"min","max","fit"]}],"max-w":[{"max-w":[O,t,"none","full","min","max","fit","prose",{screen:[Ve]},Ve]}],h:[{h:[O,t,"auto","min","max","fit","svh","lvh","dvh"]}],"min-h":[{"min-h":[O,t,"min","max","fit","svh","lvh","dvh"]}],"max-h":[{"max-h":[O,t,"min","max","fit","svh","lvh","dvh"]}],size:[{size:[O,t,"auto","min","max","fit"]}],"font-size":[{text:["base",Ve,Be]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:["thin","extralight","light","normal","medium","semibold","bold","extrabold","black",Xn]}],"font-family":[{font:[zt]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:["tighter","tight","normal","wide","wider","widest",O]}],"line-clamp":[{"line-clamp":["none",xt,Xn]}],leading:[{leading:["none","tight","snug","normal","relaxed","loose",Oe,O]}],"list-image":[{"list-image":["none",O]}],"list-style-type":[{list:["none","disc","decimal",O]}],"list-style-position":[{list:["inside","outside"]}],"placeholder-color":[{placeholder:[e]}],"placeholder-opacity":[{"placeholder-opacity":[m]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"text-color":[{text:[e]}],"text-opacity":[{"text-opacity":[m]}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...w(),"wavy"]}],"text-decoration-thickness":[{decoration:["auto","from-font",Oe,Be]}],"underline-offset":[{"underline-offset":["auto",Oe,O]}],"text-decoration-color":[{decoration:[e]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:R()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",O]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",O]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-opacity":[{"bg-opacity":[m]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:[...we(),Dl]}],"bg-repeat":[{bg:["no-repeat",{repeat:["","x","y","round","space"]}]}],"bg-size":[{bg:["auto","cover","contain",$l]}],"bg-image":[{bg:["none",{"gradient-to":["t","tr","r","br","b","bl","l","tl"]},Ol]}],"bg-color":[{bg:[e]}],"gradient-from-pos":[{from:[g]}],"gradient-via-pos":[{via:[g]}],"gradient-to-pos":[{to:[g]}],"gradient-from":[{from:[h]}],"gradient-via":[{via:[h]}],"gradient-to":[{to:[h]}],rounded:[{rounded:[i]}],"rounded-s":[{"rounded-s":[i]}],"rounded-e":[{"rounded-e":[i]}],"rounded-t":[{"rounded-t":[i]}],"rounded-r":[{"rounded-r":[i]}],"rounded-b":[{"rounded-b":[i]}],"rounded-l":[{"rounded-l":[i]}],"rounded-ss":[{"rounded-ss":[i]}],"rounded-se":[{"rounded-se":[i]}],"rounded-ee":[{"rounded-ee":[i]}],"rounded-es":[{"rounded-es":[i]}],"rounded-tl":[{"rounded-tl":[i]}],"rounded-tr":[{"rounded-tr":[i]}],"rounded-br":[{"rounded-br":[i]}],"rounded-bl":[{"rounded-bl":[i]}],"border-w":[{border:[l]}],"border-w-x":[{"border-x":[l]}],"border-w-y":[{"border-y":[l]}],"border-w-s":[{"border-s":[l]}],"border-w-e":[{"border-e":[l]}],"border-w-t":[{"border-t":[l]}],"border-w-r":[{"border-r":[l]}],"border-w-b":[{"border-b":[l]}],"border-w-l":[{"border-l":[l]}],"border-opacity":[{"border-opacity":[m]}],"border-style":[{border:[...w(),"hidden"]}],"divide-x":[{"divide-x":[l]}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":[l]}],"divide-y-reverse":["divide-y-reverse"],"divide-opacity":[{"divide-opacity":[m]}],"divide-style":[{divide:w()}],"border-color":[{border:[o]}],"border-color-x":[{"border-x":[o]}],"border-color-y":[{"border-y":[o]}],"border-color-s":[{"border-s":[o]}],"border-color-e":[{"border-e":[o]}],"border-color-t":[{"border-t":[o]}],"border-color-r":[{"border-r":[o]}],"border-color-b":[{"border-b":[o]}],"border-color-l":[{"border-l":[o]}],"divide-color":[{divide:[o]}],"outline-style":[{outline:["",...w()]}],"outline-offset":[{"outline-offset":[Oe,O]}],"outline-w":[{outline:[Oe,Be]}],"outline-color":[{outline:[e]}],"ring-w":[{ring:pe()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:[e]}],"ring-opacity":[{"ring-opacity":[m]}],"ring-offset-w":[{"ring-offset":[Oe,Be]}],"ring-offset-color":[{"ring-offset":[e]}],shadow:[{shadow:["","inner","none",Ve,jl]}],"shadow-color":[{shadow:[zt]}],opacity:[{opacity:[m]}],"mix-blend":[{"mix-blend":[...k(),"plus-lighter","plus-darker"]}],"bg-blend":[{"bg-blend":k()}],filter:[{filter:["","none"]}],blur:[{blur:[n]}],brightness:[{brightness:[r]}],contrast:[{contrast:[c]}],"drop-shadow":[{"drop-shadow":["","none",Ve,O]}],grayscale:[{grayscale:[d]}],"hue-rotate":[{"hue-rotate":[p]}],invert:[{invert:[u]}],saturate:[{saturate:[S]}],sepia:[{sepia:[T]}],"backdrop-filter":[{"backdrop-filter":["","none"]}],"backdrop-blur":[{"backdrop-blur":[n]}],"backdrop-brightness":[{"backdrop-brightness":[r]}],"backdrop-contrast":[{"backdrop-contrast":[c]}],"backdrop-grayscale":[{"backdrop-grayscale":[d]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[p]}],"backdrop-invert":[{"backdrop-invert":[u]}],"backdrop-opacity":[{"backdrop-opacity":[m]}],"backdrop-saturate":[{"backdrop-saturate":[S]}],"backdrop-sepia":[{"backdrop-sepia":[T]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":[s]}],"border-spacing-x":[{"border-spacing-x":[s]}],"border-spacing-y":[{"border-spacing-y":[s]}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["none","all","","colors","opacity","shadow","transform",O]}],duration:[{duration:F()}],ease:[{ease:["linear","in","out","in-out",O]}],delay:[{delay:F()}],animate:[{animate:["none","spin","ping","pulse","bounce",O]}],transform:[{transform:["","gpu","none"]}],scale:[{scale:[C]}],"scale-x":[{"scale-x":[C]}],"scale-y":[{"scale-y":[C]}],rotate:[{rotate:[Et,O]}],"translate-x":[{"translate-x":[G]}],"translate-y":[{"translate-y":[G]}],"skew-x":[{"skew-x":[A]}],"skew-y":[{"skew-y":[A]}],"transform-origin":[{origin:["center","top","top-right","right","bottom-right","bottom","bottom-left","left","top-left",O]}],accent:[{accent:["auto",e]}],appearance:[{appearance:["none","auto"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",O]}],"caret-color":[{caret:[e]}],"pointer-events":[{"pointer-events":["none","auto"]}],resize:[{resize:["none","y","x",""]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":R()}],"scroll-mx":[{"scroll-mx":R()}],"scroll-my":[{"scroll-my":R()}],"scroll-ms":[{"scroll-ms":R()}],"scroll-me":[{"scroll-me":R()}],"scroll-mt":[{"scroll-mt":R()}],"scroll-mr":[{"scroll-mr":R()}],"scroll-mb":[{"scroll-mb":R()}],"scroll-ml":[{"scroll-ml":R()}],"scroll-p":[{"scroll-p":R()}],"scroll-px":[{"scroll-px":R()}],"scroll-py":[{"scroll-py":R()}],"scroll-ps":[{"scroll-ps":R()}],"scroll-pe":[{"scroll-pe":R()}],"scroll-pt":[{"scroll-pt":R()}],"scroll-pr":[{"scroll-pr":R()}],"scroll-pb":[{"scroll-pb":R()}],"scroll-pl":[{"scroll-pl":R()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",O]}],fill:[{fill:[e,"none"]}],"stroke-w":[{stroke:[Oe,Be,Xn]}],stroke:[{stroke:[e,"none"]}],sr:["sr-only","not-sr-only"],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]}}},Vl=Tl(Bl),b=(...e)=>Vl(hl(e));typeof navigator<"u"&&navigator.userAgent.includes("Firefox");var da=(e,t)=>{let n=0;return r=>{const o=Date.now();if(o-n>=t)return n=o,e(r)}},Ue=e=>{if(!Le)return null;try{const t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}},Se=(e,t)=>{if(Le)try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}},jo=e=>{if(Le)try{window.localStorage.removeItem(e)}catch{}},Yl=24,Xl=12,Bt=e=>{if(!e)return{name:"Unknown",wrappers:[],wrapperTypes:[]};const{tag:t,type:n,elementType:r}=e;let o=ve(n);const i=[],s=[];if(Ot(e)||t===Gt||t===qt||(n==null?void 0:n.$$typeof)===Symbol.for("react.memo")||(r==null?void 0:r.$$typeof)===Symbol.for("react.memo")){const l=Ot(e);s.push({type:"memo",title:l?"This component has been auto-memoized by the React Compiler.":"Memoized component that skips re-renders if props are the same",compiler:l})}if(t===Yl&&s.push({type:"lazy",title:"Lazily loaded component that supports code splitting"}),t===$n&&s.push({type:"suspense",title:"Component that can suspend while content is loading"}),t===Xl&&s.push({type:"profiler",title:"Component that measures rendering performance"}),typeof o=="string"){const l=/^(\w+)\((.*)\)$/;let c=o;for(;l.test(c);){const d=c.match(l);if(d!=null&&d[1]&&(d!=null&&d[2]))i.unshift(d[1]),c=d[2];else break}o=c}return{name:o||"Unknown",wrappers:i,wrapperTypes:s}},Hn=fe(!1),Sr=fe(null),Pe={corner:"bottom-right",dimensions:{isFullWidth:!1,isFullHeight:!1,width:he.width,height:he.height,position:{x:$,y:$}},lastDimensions:{isFullWidth:!1,isFullHeight:!1,width:he.width,height:he.height,position:{x:$,y:$}},componentsTree:{width:Me}},ql=()=>{const e=Ue(We);return e?{corner:e.corner??Pe.corner,dimensions:e.dimensions??Pe.dimensions,lastDimensions:e.lastDimensions??e.dimensions??Pe.lastDimensions,componentsTree:e.componentsTree??Pe.componentsTree}:(Se(We,{corner:Pe.corner,dimensions:Pe.dimensions,lastDimensions:Pe.lastDimensions,componentsTree:Pe.componentsTree}),Pe)},I=fe(ql()),qn=()=>{if(!Le)return;const{dimensions:e}=I.value,{width:t,height:n,position:r}=e;I.value={...I.value,dimensions:{isFullWidth:t>=window.innerWidth-$*2,isFullHeight:n>=window.innerHeight-$*2,width:t,height:n,position:r}}},ie=fe({view:"none"}),Gl=Ue(gn),Ce=fe(Gl??null);function Jl(){return!1}function Qr(e){function t(n){return this.shouldComponentUpdate=Jl,it(e,n)}return t.displayName=`Memo(${e.displayName||e.name})`,t.prototype.isReactComponent=!0,t._forwarded=!0,t}var Kl=e=>{const{count:t,getScrollElement:n,estimateSize:r,overscan:o=5}=e,[i,s]=W(0),[l,c]=W(0),d=M(),p=M(null),u=M(null),f=r(),h=de(m=>{var S;if(!p.current)return;const x=((S=m==null?void 0:m[0])==null?void 0:S.contentRect.height)??p.current.getBoundingClientRect().height;c(x)},[]),g=de(()=>{u.current!==null&&cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{h(),u.current=null})},[h]);j(()=>{const m=n();if(!m)return;p.current=m;const x=()=>{p.current&&s(p.current.scrollTop)};h(),d.current||(d.current=new ResizeObserver(()=>{g()})),d.current.observe(m),m.addEventListener("scroll",x,{passive:!0});const S=new MutationObserver(g);return S.observe(m,{attributes:!0,childList:!0,subtree:!0}),()=>{m.removeEventListener("scroll",x),d.current&&d.current.disconnect(),S.disconnect(),u.current!==null&&cancelAnimationFrame(u.current)}},[n,h,g]);const v=Re(()=>{const m=Math.floor(i/f),x=Math.ceil(l/f);return{start:Math.max(0,m-o),end:Math.min(t,m+x+o)}},[i,f,l,t,o]);return{virtualItems:Re(()=>{const m=[];for(let x=v.start;x<v.end;x++)m.push({key:x,index:x,start:x*f});return m},[v,f]),totalSize:t*f,scrollTop:i,containerHeight:l}};Ue("react-scann-pinned");var Zl=e=>{const t=[];let n=e;for(;n;){const r=n.elementType,o=typeof r=="function"?r.displayName||r.name:typeof r=="string"?r:"Unknown",i=n.index!==void 0?`[${n.index}]`:"";t.unshift(`${o}${i}`),n=n.return??null}return t.join("::")},Je=new WeakMap,Ql=(e,t)=>{const n=t.bind(null,e);return document.addEventListener("scroll",n,{passive:!0,capture:!0}),()=>{document.removeEventListener("scroll",n,{capture:!0})}},ec={activeFlashes:new Map,create(e){const t=e.querySelector(".react-scan-flash-overlay"),n=t instanceof HTMLElement?t:(()=>{const o=document.createElement("div");o.className="react-scan-flash-overlay",e.appendChild(o);const i=Ql(e,()=>{e.querySelector(".react-scan-flash-overlay")&&this.create(e)});return this.activeFlashes.set(e,{element:e,overlay:o,scrollCleanup:i}),o})(),r=Je.get(n);r&&(clearTimeout(r),Je.delete(n)),requestAnimationFrame(()=>{n.style.transition="none",n.style.opacity="0.9";const o=setTimeout(()=>{n.style.transition="opacity 150ms ease-out",n.style.opacity="0";const i=setTimeout(()=>{n.parentNode&&n.parentNode.removeChild(n);const s=this.activeFlashes.get(e);s!=null&&s.scrollCleanup&&s.scrollCleanup(),this.activeFlashes.delete(e),Je.delete(n)},150);Je.set(n,i)},300);Je.set(n,o)})},cleanup(e){const t=this.activeFlashes.get(e);if(t){const n=Je.get(t.overlay);n&&(clearTimeout(n),Je.delete(t.overlay)),t.overlay.parentNode&&t.overlay.parentNode.removeChild(t.overlay),t.scrollCleanup&&t.scrollCleanup(),this.activeFlashes.delete(e)}},cleanupAll(){for(const[,e]of this.activeFlashes)this.cleanup(e.element)}},Ho=1e3,ua={updates:[],currentFiber:null,totalUpdates:0,windowOffset:0,currentIndex:0,isViewingHistory:!1,latestFiber:null,isVisible:!1,playbackSpeed:1},_e=fe(ua),eo=fe(0),tt=[],Ke=null,tc=()=>{if(tt.length===0)return;const e=[...tt],{updates:t,totalUpdates:n,currentIndex:r,isViewingHistory:o}=_e.value,i=[...t];let s=n;for(const{update:p}of e)i.length>=Ho&&i.shift(),i.push(p),s++;const l=Math.max(0,s-Ho);let c;o?r===n-1?c=i.length-1:r===0?c=0:l===0?c=r:c=r-1:c=i.length-1;const d=e[e.length-1];_e.value={..._e.value,latestFiber:d.fiber,updates:i,totalUpdates:s,windowOffset:l,currentIndex:c,isViewingHistory:o},tt=tt.slice(e.length)},pa={showTimeline:()=>{_e.value={..._e.value,isVisible:!0}},hideTimeline:()=>{_e.value={..._e.value,isVisible:!1,currentIndex:_e.value.updates.length-1}},updateFrame:(e,t)=>{_e.value={..._e.value,currentIndex:e,isViewingHistory:t}},updatePlaybackSpeed:e=>{_e.value={..._e.value,playbackSpeed:e}},addUpdate:(e,t)=>{if(tt.push({update:e,fiber:t}),!Ke){const n=()=>{tc(),Ke=null,tt.length>0&&(Ke=setTimeout(n,96))};Ke=setTimeout(n,96)}},reset:()=>{Ke&&(clearTimeout(Ke),Ke=null),tt=[],_e.value=ua}},ke=fe({query:"",matches:[],currentMatchIndex:-1}),Gn=fe(!1),ha=(e,t=0,n=null)=>e.reduce((r,o,i)=>{var d,p;const s=o.element?Zl(o.fiber):`${n}-${i}`,l=(d=o.fiber)!=null&&d.type?Ca(o.fiber):void 0,c={...o,depth:t,nodeId:s,parentId:n,fiber:o.fiber,renderData:l};return r.push(c),(p=o.children)!=null&&p.length&&r.push(...ha(o.children,t+1,s)),r},[]),nc=e=>e.reduce((t,n)=>Math.max(t,n.depth),0),rc=(e,t)=>{if(t<=0)return 24;const i=Math.max(0,e-Me);if(i<24)return 0;const l=Math.min(i*.3,t*24)/t;return Math.max(0,Math.min(24,l))},oc=["memo","forwardRef","lazy","suspense"],fa=e=>{const t=e.match(/\[(.*?)\]/);if(!t)return null;const n=[],r=t[1].split(",");for(const o of r){const i=o.trim().toLowerCase();i&&n.push(i)}return n},ic=e=>{if(e.length===0)return!1;for(const t of e){let n=!1;for(const r of oc)if(r.toLowerCase().includes(t)){n=!0;break}if(!n)return!1}return!0},ma=(e,t)=>{if(e.length===0)return!0;if(!t.length)return!1;for(const n of e){let r=!1;for(const o of t)if(o.type.toLowerCase().includes(n)){r=!0;break}if(!r)return!1}return!0},ac=(e,t)=>Re(()=>{const{query:n,matches:r}=t,o=r.some(d=>d.nodeId===e.nodeId),i=fa(n)||[],s=n?n.replace(/\[.*?\]/,"").trim():"";if(!n||!o)return{highlightedText:a("span",{className:"truncate",children:e.label}),typeHighlight:!1};let l=!0;if(i.length>0)if(!e.fiber)l=!1;else{const{wrapperTypes:d}=Bt(e.fiber);l=ma(i,d)}let c=a("span",{className:"truncate",children:e.label});if(s)try{if(s.startsWith("/")&&s.endsWith("/")){const d=s.slice(1,-1),p=new RegExp(`(${d})`,"i"),u=e.label.split(p);c=a("span",{className:"tree-node-search-highlight",children:u.map((f,h)=>p.test(f)?a("span",{className:b("regex",{start:p.test(f)&&h===0,middle:p.test(f)&&h%2===1,end:p.test(f)&&h===u.length-1,"!ml-0":h===1}),children:f},`${e.nodeId}-${f}`):f)})}else{const d=e.label.toLowerCase(),p=s.toLowerCase(),u=d.indexOf(p);u>=0&&(c=a("span",{className:"tree-node-search-highlight",children:[e.label.slice(0,u),a("span",{className:"single",children:e.label.slice(u,u+s.length)}),e.label.slice(u+s.length)]}))}}catch{}return{highlightedText:c,typeHighlight:l&&i.length>0}},[e.label,e.nodeId,e.fiber,t]),Wo=e=>e>0?e<.1-Number.EPSILON?"< 0.1":e<1e3?Number(e.toFixed(1)).toString():`${(e/1e3).toFixed(1)}k`:"0",sc=({node:e,nodeIndex:t,hasChildren:n,isCollapsed:r,handleTreeNodeClick:o,handleTreeNodeToggle:i,searchValue:s})=>{var h,g;const l=M(null),c=M(((h=e.renderData)==null?void 0:h.renderCount)??0),{highlightedText:d,typeHighlight:p}=ac(e,s);j(()=>{var m;const v=(m=e.renderData)==null?void 0:m.renderCount,y=l.current;!y||!c.current||!v||c.current===v||(y.classList.remove("count-flash"),y.offsetWidth,y.classList.add("count-flash"),c.current=v)},[(g=e.renderData)==null?void 0:g.renderCount]);const u=Re(()=>{if(!e.renderData)return null;const{selfTime:v,totalTime:y,renderCount:m}=e.renderData;return m?a("span",{className:b("flex items-center gap-x-0.5 ml-1.5","text-[10px] text-neutral-400"),children:a("span",{ref:l,title:`Self time: ${Wo(v)}ms
Total time: ${Wo(y)}ms`,className:"count-badge",children:["×",m]})}):null},[e.renderData]),f=Re(()=>{if(!e.fiber)return null;const{wrapperTypes:v}=Bt(e.fiber),y=v[0];return a("span",{className:b("flex items-center gap-x-1","text-[10px] text-neutral-400 tracking-wide","overflow-hidden"),children:[y&&a(V,{children:[a("span",{title:y==null?void 0:y.title,className:b("rounded py-[1px] px-1","bg-neutral-700 text-neutral-300","truncate",y.type==="memo"&&"bg-[#8e61e3] text-white",p&&"bg-yellow-300 text-black"),children:y.type},y.type),y.compiler&&a("span",{className:"text-yellow-300 ml-1",children:"✨"})]}),v.length>1&&`×${v.length}`,u]})},[e.fiber,p,u]);return a("button",{type:"button",title:e.title,"data-index":t,className:b("flex items-center gap-x-1","pl-1 pr-2","w-full h-7","text-left","rounded","cursor-pointer select-none"),onClick:o,children:[a("button",{type:"button","data-index":t,onClick:i,className:b("w-6 h-6 flex items-center justify-center","text-left"),children:n&&a(le,{name:"icon-chevron-right",size:12,className:b("transition-transform",!r&&"rotate-90")})}),d,f]})},lc=()=>{const e=M(null),t=M(null),n=M(null),r=M(null),o=M(null),i=M(0),s=M(!1),l=M(!1),c=M(null),[d,p]=W([]),[u,f]=W(new Set),[h,g]=W(void 0),[v,y]=W(ke.value),m=Re(()=>{const w=[],k=d,_=new Map(k.map(N=>[N.nodeId,N]));for(const N of k){let z=!0,F=N;for(;F.parentId;){const U=_.get(F.parentId);if(!U)break;if(u.has(U.nodeId)){z=!1;break}F=U}z&&w.push(N)}return w},[u,d]),x=28,{virtualItems:S,totalSize:C}=Kl({count:m.length,getScrollElement:()=>e.current,estimateSize:()=>x,overscan:5}),T=de(w=>{var N;s.current=!0,(N=r.current)==null||N.blur(),Gn.value=!0;const{parentCompositeFiber:k}=nt(w);if(!k)return;E.inspectState.value={kind:"focused",focusedDomElement:w,fiber:k};const _=m.findIndex(z=>z.element===w);if(_!==-1){g(_);const z=_*x,F=e.current;if(F){const U=F.clientHeight,X=F.scrollTop;(z<X||z+x>X+U)&&F.scrollTo({top:Math.max(0,z-U/2),behavior:"instant"})}}},[m]),A=de(w=>{const k=w.currentTarget,_=Number(k.dataset.index);if(Number.isNaN(_))return;const N=m[_].element;N&&T(N)},[m,T]),H=de(w=>{f(k=>{const _=new Set(k);return _.has(w)?_.delete(w):_.add(w),_})},[]),G=de(w=>{w.stopPropagation();const k=w.target,_=Number(k.dataset.index);if(Number.isNaN(_))return;const N=m[_].nodeId;H(N)},[m,H]),P=de(w=>{var U,X,ee,J,re;(U=n.current)==null||U.classList.remove("!border-red-500");const k=[];if(!w){ke.value={query:w,matches:k,currentMatchIndex:-1};return}if(w.includes("[")&&!w.includes("]")&&w.length>w.indexOf("[")+1){(X=n.current)==null||X.classList.add("!border-red-500");return}const _=fa(w)||[];if(w.includes("[")&&!ic(_)){(ee=n.current)==null||ee.classList.add("!border-red-500");return}const N=w.replace(/\[.*?\]/,"").trim(),z=/^\/.*\/$/.test(N);let F=K=>!1;if(N.startsWith("/")&&!z&&N.length>1){(J=n.current)==null||J.classList.add("!border-red-500");return}if(z)try{const K=N.slice(1,-1),Z=new RegExp(K,"i");F=te=>Z.test(te)}catch{(re=n.current)==null||re.classList.add("!border-red-500");return}else if(N){const K=N.toLowerCase();F=Z=>Z.toLowerCase().includes(K)}for(const K of d){let Z=!0;if(N&&(Z=F(K.label)),Z&&_.length>0)if(!K.fiber)Z=!1;else{const{wrapperTypes:te}=Bt(K.fiber);Z=ma(_,te)}Z&&k.push(K)}if(ke.value={query:w,matches:k,currentMatchIndex:k.length>0?0:-1},k.length>0){const K=k[0],Z=m.findIndex(te=>te.nodeId===K.nodeId);if(Z!==-1){const te=Z*x,be=e.current;if(be){const ut=be.clientHeight;be.scrollTo({top:Math.max(0,te-ut/2),behavior:"instant"})}}}},[d,m]),Y=de(w=>{const k=w.currentTarget;k&&P(k.value)},[P]),L=de(w=>{const{matches:k,currentMatchIndex:_}=ke.value;if(k.length===0)return;const N=w==="next"?(_+1)%k.length:(_-1+k.length)%k.length;ke.value={...ke.value,currentMatchIndex:N};const z=k[N],F=m.findIndex(U=>U.nodeId===z.nodeId);if(F!==-1){g(F);const U=F*x,X=e.current;if(X){const ee=X.clientHeight;X.scrollTo({top:Math.max(0,U-ee/2),behavior:"instant"})}}},[m]),R=de(w=>{if(t.current&&(t.current.style.width=`${w}px`),e.current){e.current.style.width=`${w}px`;const k=rc(w,i.current);e.current.style.setProperty("--indentation-size",`${k}px`)}},[]),pe=de(w=>{if(!c.current)return;const k=I.value.dimensions.width,_=Math.floor(k-Me/2);c.current.classList.remove("cursor-ew-resize","cursor-w-resize","cursor-e-resize"),w<=Me?c.current.classList.add("cursor-w-resize"):w>=_?c.current.classList.add("cursor-e-resize"):c.current.classList.add("cursor-ew-resize")},[]),me=de(w=>{if(w.preventDefault(),w.stopPropagation(),!e.current)return;e.current.style.setProperty("pointer-events","none"),l.current=!0;const k=w.clientX,_=e.current.offsetWidth,N=I.value.dimensions.width,z=Math.floor(N-Me/2);pe(_);const F=X=>{const ee=k-X.clientX,J=_+ee;pe(J);const re=Math.min(z,Math.max(Me,J));R(re)},U=()=>{e.current&&(e.current.style.removeProperty("pointer-events"),document.removeEventListener("pointermove",F),document.removeEventListener("pointerup",U),I.value={...I.value,componentsTree:{...I.value.componentsTree,width:e.current.offsetWidth}},Se(We,I.value),l.current=!1)};document.addEventListener("pointermove",F),document.addEventListener("pointerup",U)},[R,pe]);j(()=>{if(!e.current)return;const w=e.current.offsetWidth;return pe(w),I.subscribe(()=>{e.current&&pe(e.current.offsetWidth)})},[pe]);const we=de(()=>{s.current=!1},[]);return j(()=>{let w=!0;const k=U=>{const X=new Map,ee=[];for(const{element:J,name:re,fiber:K}of U){if(!J)continue;let Z=re;const{name:te,wrappers:be}=Bt(K);te&&(be.length>0?Z=`${be.join("(")}(${te})${")".repeat(be.length)}`:Z=te),X.set(J,{label:te||re,title:Z,children:[],element:J,fiber:K})}for(const{element:J,depth:re}of U){if(!J)continue;const K=X.get(J);if(K)if(re===0)ee.push(K);else{let Z=J.parentElement;for(;Z;){const te=X.get(Z);if(te){te.children=te.children||[],te.children.push(K);break}Z=Z.parentElement}}}return ee},_=()=>{const U=o.current;if(!U)return;const X=Ec(),ee=k(X);if(ee.length>0){const J=ha(ee),re=nc(J);if(i.current=re,R(I.value.componentsTree.width),p(J),w){w=!1;const K=J.findIndex(Z=>Z.element===U);if(K!==-1){const Z=K*x,te=e.current;te&&setTimeout(()=>{te.scrollTo({top:Z,behavior:"instant"})},96)}}}},N=E.inspectState.subscribe(U=>{if(U.kind==="focused"){if(Gn.value)return;P(""),o.current=U.focusedDomElement,_()}});let z=0;const F=eo.subscribe(()=>{if(E.inspectState.value.kind==="focused"){if(cancelAnimationFrame(z),l.current)return;z=requestAnimationFrame(()=>{Gn.value=!1,_()})}});return()=>{N(),F(),ke.value={query:"",matches:[],currentMatchIndex:-1}}},[]),j(()=>{const w=k=>{if(s.current&&h)switch(k.key){case"ArrowUp":{if(k.preventDefault(),k.stopPropagation(),h>0){const _=m[h-1];_!=null&&_.element&&T(_.element)}return}case"ArrowDown":{if(k.preventDefault(),k.stopPropagation(),h<m.length-1){const _=m[h+1];_!=null&&_.element&&T(_.element)}return}case"ArrowLeft":{k.preventDefault(),k.stopPropagation();const _=m[h];_!=null&&_.nodeId&&H(_.nodeId);return}case"ArrowRight":{k.preventDefault(),k.stopPropagation();const _=m[h];_!=null&&_.nodeId&&H(_.nodeId);return}}};return document.addEventListener("keydown",w),()=>{document.removeEventListener("keydown",w)}},[h,m,T,H]),j(()=>ke.subscribe(y),[]),j(()=>I.subscribe(k=>{var _;(_=t.current)==null||_.style.setProperty("transition","width 0.1s"),R(k.componentsTree.width),setTimeout(()=>{var N;(N=t.current)==null||N.style.removeProperty("transition")},500)}),[]),a("div",{className:"react-scan-components-tree flex",children:[a("div",{ref:c,onPointerDown:me,className:"relative resize-v-line",children:a("span",{children:a(le,{name:"icon-ellipsis",size:18})})}),a("div",{ref:t,className:"flex flex-col h-full",children:[a("div",{className:"p-2 border-b border-[#1e1e1e]",children:a("div",{ref:n,title:`Search components by:

• Name (e.g., "Button") — Case insensitive, matches any part

• Regular Expression (e.g., "/^Button/") — Use forward slashes

• Wrapper Type (e.g., "[memo,forwardRef]"):
   - Available types: memo, forwardRef, lazy, suspense
   - Matches any part of type name (e.g., "mo" matches "memo")
   - Use commas for multiple types

• Combined Search:
   - Mix name/regex with type: "button [for]"
   - Will match components satisfying both conditions

• Navigation:
   - Enter → Next match
   - Shift + Enter → Previous match
   - Cmd/Ctrl + Enter → Select and focus match
`,className:b("relative","flex items-center gap-x-1 px-2","rounded","border border-transparent","focus-within:border-[#454545]","bg-[#1e1e1e] text-neutral-300","transition-colors","whitespace-nowrap","overflow-hidden"),children:[a(le,{name:"icon-search",size:12,className:" text-neutral-500"}),a("div",{className:"relative flex-1 h-7 overflow-hidden",children:a("input",{ref:r,type:"text",value:ke.value.query,onClick:w=>{w.stopPropagation(),w.currentTarget.focus()},onPointerDown:w=>{w.stopPropagation()},onKeyDown:w=>{w.key==="Escape"&&w.currentTarget.blur(),ke.value.matches.length&&(w.key==="Enter"&&w.shiftKey?L("prev"):w.key==="Enter"&&(w.metaKey||w.ctrlKey?(w.preventDefault(),w.stopPropagation(),T(ke.value.matches[ke.value.currentMatchIndex].element),w.currentTarget.focus()):L("next")))},onChange:Y,className:"absolute inset-y-0 inset-x-1",placeholder:"Component name, /regex/, or [type]"})}),ke.value.query?a(V,{children:[a("span",{className:"flex items-center gap-x-0.5 text-xs text-neutral-500",children:[ke.value.currentMatchIndex+1,"|",ke.value.matches.length]}),!!ke.value.matches.length&&a(V,{children:[a("button",{type:"button",onClick:w=>{w.stopPropagation(),L("prev")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(le,{name:"icon-chevron-right",className:"-rotate-90",size:12})}),a("button",{type:"button",onClick:w=>{w.stopPropagation(),L("next")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(le,{name:"icon-chevron-right",className:"rotate-90",size:12})})]}),a("button",{type:"button",onClick:w=>{w.stopPropagation(),P("")},className:"button rounded w-4 h-4 flex items-center justify-center text-neutral-400 hover:text-neutral-300",children:a(le,{name:"icon-close",size:12})})]}):!!d.length&&a("span",{className:"text-xs text-neutral-500",children:d.length})]})}),a("div",{className:"flex-1 overflow-hidden",children:a("div",{ref:e,onPointerLeave:we,className:"tree h-full overflow-auto will-change-transform",children:a("div",{className:"relative w-full",style:{height:C},children:S.map(w=>{var z;const k=m[w.index];if(!k)return null;const _=E.inspectState.value.kind==="focused"&&k.element===E.inspectState.value.focusedDomElement,N=w.index===h;return a("div",{className:b("absolute left-0 w-full overflow-hidden","text-neutral-400 hover:text-neutral-300","bg-transparent hover:bg-[#5f3f9a]/20",(_||N)&&"text-neutral-300 bg-[#5f3f9a]/40 hover:bg-[#5f3f9a]/40"),style:{top:w.start,height:x},children:a("div",{className:"w-full h-full",style:{paddingLeft:`calc(${k.depth} * var(--indentation-size))`},children:a(sc,{node:k,nodeIndex:w.index,hasChildren:!!((z=k.children)!=null&&z.length),isCollapsed:u.has(k.nodeId),handleTreeNodeClick:A,handleTreeNodeToggle:G,searchValue:v})})},k.nodeId)})})})})]})]})},Sn=jn(({text:e,children:t,onCopy:n,className:r,iconSize:o=14})=>{const[i,s]=W(!1);j(()=>{if(i){const d=setTimeout(()=>s(!1),600);return()=>{clearTimeout(d)}}},[i]);const l=de(d=>{d.preventDefault(),d.stopPropagation(),navigator.clipboard.writeText(e).then(()=>{s(!0),n==null||n(!0,e)},()=>{n==null||n(!1,e)})},[e,n]),c=a("button",{onClick:l,type:"button",className:b("z-10","flex items-center justify-center","hover:text-dev-pink-400","transition-colors duration-200 ease-in-out","cursor-pointer",`size-[${o}px]`,r),children:a(le,{name:`icon-${i?"check":"copy"}`,size:[o],className:b(i&&"text-green-500")})});return t?t({ClipboardIcon:c,onClick:l}):c}),cc=({length:e,expanded:t,onToggle:n,isNegative:r})=>a("div",{className:"flex items-center gap-1",children:[a("button",{type:"button",onClick:n,className:"flex items-center p-0 opacity-50",children:a(le,{name:"icon-chevron-right",size:12,className:b("transition-[color,transform]",r?"text-[#f87171]":"text-[#4ade80]",t&&"rotate-90")})}),a("span",{children:["Array(",e,")"]})]}),Cr=({value:e,path:t,isNegative:n})=>{const[r,o]=W(!1);if(!(e!==null&&typeof e=="object"&&!(e instanceof Date)))return a("div",{className:"flex items-center gap-1",children:[a("span",{className:"text-gray-500",children:[t,":"]}),a("span",{className:"truncate",children:En(e)})]});const s=Object.entries(e);return a("div",{className:"flex flex-col",children:[a("div",{className:"flex items-center gap-1",children:[a("button",{type:"button",onClick:()=>o(!r),className:"flex items-center p-0 opacity-50",children:a(le,{name:"icon-chevron-right",size:12,className:b("transition-[color,transform]",n?"text-[#f87171]":"text-[#4ade80]",r&&"rotate-90")})}),a("span",{className:"text-gray-500",children:[t,":"]}),!r&&a("span",{className:"truncate",children:e instanceof Date?En(e):`{${Object.keys(e).join(", ")}}`})]}),r&&a("div",{className:"pl-5 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:s.map(([l,c])=>a(Cr,{value:c,path:l,isNegative:n},l))})]})},Cn=({value:e,expanded:t,onToggle:n,isNegative:r})=>{const{value:o,error:i}=Ic(e);return i?a("span",{className:"text-gray-500 font-italic",children:i}):o!==null&&typeof o=="object"&&!(o instanceof Promise)?Array.isArray(o)?a("div",{className:"flex flex-col gap-1 relative",children:[a(cc,{length:o.length,expanded:t,onToggle:n,isNegative:r}),t&&a("div",{className:"pl-2 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:o.map((l,c)=>a(Cr,{value:l,path:c.toString(),isNegative:r},c.toString()))}),a(Sn,{text:Xo(o),className:"absolute top-0.5 right-0.5 opacity-0 transition-opacity group-hover:opacity-100 self-end",children:({ClipboardIcon:l})=>a(V,{children:l})})]}):a("div",{className:"flex items-start gap-1 relative",children:[a("button",{type:"button",onClick:n,className:b("flex items-center","p-0 mt-0.5 mr-1","opacity-50"),children:a(le,{name:"icon-chevron-right",size:12,className:b("transition-[color,transform]",r?"text-[#f87171]":"text-[#4ade80]",t&&"rotate-90")})}),a("div",{className:"flex-1",children:t?a("div",{className:"pl-2 border-l border-[#333] mt-0.5 ml-1 flex flex-col gap-0.5",children:Object.entries(o).map(([l,c])=>a(Cr,{value:c,path:l,isNegative:r},l))}):a("span",{children:En(o)})}),a(Sn,{text:Xo(o),className:"absolute top-0.5 right-0.5 opacity-0 transition-opacity group-hover:opacity-100 self-end",children:({ClipboardIcon:l})=>a(V,{children:l})})]}):a("span",{children:En(o)})},dc=50;fe({fiber:null,fiberProps:{current:[],changes:new Set},fiberState:{current:[],changes:new Set},fiberContext:{current:[],changes:new Set}});var Tr=e=>{switch(e.kind){case"initialized":return e.changes.currentValue;case"partially-initialized":return e.value}},Uo=(e,t)=>{for(const n of e){const r=t.get(n.name);if(r){t.set(r.name,{count:r.count+1,currentValue:n.value,id:r.name,lastUpdated:Date.now(),name:r.name,previousValue:n.prevValue});continue}t.set(n.name,{count:1,currentValue:n.value,id:n.name,lastUpdated:Date.now(),name:n.name,previousValue:n.prevValue})}},uc=(e,t)=>{for(const n of e){const r=t.contextChanges.get(n.contextType);if(r){if(Ge(Tr(r),n.value))continue;if(r.kind==="partially-initialized"){t.contextChanges.set(n.contextType,{kind:"initialized",changes:{count:1,currentValue:n.value,id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,previousValue:r.value}});continue}t.contextChanges.set(n.contextType,{kind:"initialized",changes:{count:r.changes.count+1,currentValue:n.value,id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,previousValue:r.changes.currentValue}});continue}t.contextChanges.set(n.contextType,{kind:"partially-initialized",id:n.contextType.toString(),lastUpdated:Date.now(),name:n.name,value:n.value})}},pc=e=>{const t={contextChanges:new Map,propsChanges:new Map,stateChanges:new Map};return e.forEach(n=>{uc(n.contextChanges,t),Uo(n.stateChanges,t.stateChanges),Uo(n.propsChanges,t.propsChanges)}),t},Bo=(e,t)=>{const n=new Map;return e.forEach((r,o)=>{n.set(o,r)}),t.forEach((r,o)=>{const i=n.get(o);if(!i){n.set(o,r);return}n.set(o,{count:i.count+r.count,currentValue:r.currentValue,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:r.previousValue})}),n},hc=(e,t)=>{const n=new Map;return e.contextChanges.forEach((r,o)=>{n.set(o,r)}),t.contextChanges.forEach((r,o)=>{const i=n.get(o);if(!i){n.set(o,r);return}if(Tr(r)!==Tr(i))switch(i.kind){case"initialized":switch(r.kind){case"initialized":{n.set(o,{kind:"initialized",changes:{...r.changes,count:r.changes.count+i.changes.count+1,currentValue:r.changes.currentValue,previousValue:r.changes.previousValue}});return}case"partially-initialized":{n.set(o,{kind:"initialized",changes:{count:i.changes.count+1,currentValue:r.value,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:i.changes.currentValue}});return}}case"partially-initialized":switch(r.kind){case"initialized":{n.set(o,{kind:"initialized",changes:{count:r.changes.count+1,currentValue:r.changes.currentValue,id:r.changes.id,lastUpdated:r.changes.lastUpdated,name:r.changes.name,previousValue:i.value}});return}case"partially-initialized":{n.set(o,{kind:"initialized",changes:{count:1,currentValue:r.value,id:r.id,lastUpdated:r.lastUpdated,name:r.name,previousValue:i.value}});return}}}}),n},fc=(e,t)=>{const n=hc(e,t),r=Bo(e.propsChanges,t.propsChanges),o=Bo(e.stateChanges,t.stateChanges);return{contextChanges:n,propsChanges:r,stateChanges:o}},Nr=e=>Array.from(e.propsChanges.values()).reduce((t,n)=>t+n.count,0)+Array.from(e.stateChanges.values()).reduce((t,n)=>t+n.count,0)+Array.from(e.contextChanges.values()).filter(t=>t.kind==="initialized").reduce((t,n)=>t+n.changes.count,0),mc=e=>{const t=M({queue:[]}),[n,r]=W({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),o=E.inspectState.value.kind==="focused"?E.inspectState.value.fiber:null,i=o?qe(o):null;return j(()=>{const s=setInterval(()=>{t.current.queue.length!==0&&(r(l=>{const c=pc(t.current.queue),d=fc(l,c);return Nr(l),Nr(d),d}),t.current.queue=[])},dc);return()=>{clearInterval(s)}},[o]),j(()=>{if(!i)return;const s=c=>{var d;(d=t.current)==null||d.queue.push(c)};let l=E.changesListeners.get(i);return l||(l=[],E.changesListeners.set(i,l)),l.push(s),()=>{var c;r({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),t.current.queue=[],E.changesListeners.set(i,((c=E.changesListeners.get(i))==null?void 0:c.filter(d=>d!==s))??[])}},[i]),j(()=>()=>{r({propsChanges:new Map,stateChanges:new Map,contextChanges:new Map}),t.current.queue=[]},[i]),n},Tn=e=>{var t;if(e==null)return{value:e};if(typeof e=="function")return{value:e};if(typeof e!="object")return{value:e};if(yt(e))return{value:"Promise"};try{const n=Object.getPrototypeOf(e);return n===Promise.prototype||((t=n==null?void 0:n.constructor)==null?void 0:t.name)==="Promise"?{value:"Promise"}:{value:e}}catch{return{value:null,error:"Error accessing value"}}},gc=jn(()=>{const[e,t]=W(!0),n=mc(),[r,o]=W(!1),i=Nr(n)>0;j(()=>{if(!r&&i){const c=setTimeout(()=>{o(!0),requestAnimationFrame(()=>{t(!0)})},0);return()=>clearTimeout(c)}},[r,i]);const s=new Map(Array.from(n.contextChanges.entries()).filter(([,c])=>c.kind==="initialized").map(([c,d])=>[c,d.kind==="partially-initialized"?null:d.changes])),l=E.inspectState.value.kind==="focused"?E.inspectState.value.fiber:null;if(l)return a(V,{children:[a(vc,{}),a("div",{className:"overflow-hidden h-full flex flex-col gap-y-2",children:[a("div",{className:"flex flex-col gap-2 px-3 pt-2",children:[a("span",{className:"text-sm font-medium text-[#888]",children:["Why did"," ",a("span",{className:"text-[#A855F7]",children:ve(l)})," ","render?"]}),!i&&a("div",{className:"text-sm text-[#737373] bg-[#1E1E1E] rounded-md p-4 flex flex-col gap-4",children:[a("div",{children:"No changes detected since selecting"}),a("div",{children:"The props, state, and context changes within your component will be reported here"})]})]}),a("div",{className:b("flex flex-col gap-y-2 pl-3 relative overflow-y-auto h-full"),children:[a(Jn,{changes:n.propsChanges,title:"Changed Props",isExpanded:e}),a(Jn,{renderName:c=>wc(c,ve(lt(l))??"Unknown Component"),changes:n.stateChanges,title:"Changed State",isExpanded:e}),a(Jn,{changes:s,title:"Changed Context",isExpanded:e})]})]})]})}),wc=(e,t)=>{if(Number.isNaN(Number(e)))return e;const n=Number.parseInt(e);return a("span",{className:"truncate",children:[a("span",{className:"text-white",children:[n,(o=>{const i=o%10,s=o%100;if(s>=11&&s<=13)return"th";switch(i){case 1:return"st";case 2:return"nd";case 3:return"rd";default:return"th"}})(n)," hook"," "]}),a("span",{style:{color:"#666"},children:["called in ",a("i",{className:"text-[#A855F7] truncate",children:t})]})]})},vc=jn(()=>{const e=M(null),t=M(null),n=M(null),r=M({isPropsChanged:!1,isStateChanged:!1,isContextChanged:!1});return j(()=>{const o=da(()=>{var l,c,d;const s=[];((l=e.current)==null?void 0:l.dataset.flash)==="true"&&s.push(e.current),((c=t.current)==null?void 0:c.dataset.flash)==="true"&&s.push(t.current),((d=n.current)==null?void 0:d.dataset.flash)==="true"&&s.push(n.current);for(const p of s)p.classList.remove("count-flash-white"),p.offsetWidth,p.classList.add("count-flash-white")},400);return _e.subscribe(s=>{var p,u,f,h,g,v;if(!e.current||!t.current||!n.current)return;const{currentIndex:l,updates:c}=s,d=c[l];!d||l===0||(o(),r.current={isPropsChanged:(((u=(p=d.props)==null?void 0:p.changes)==null?void 0:u.size)??0)>0,isStateChanged:(((h=(f=d.state)==null?void 0:f.changes)==null?void 0:h.size)??0)>0,isContextChanged:(((v=(g=d.context)==null?void 0:g.changes)==null?void 0:v.size)??0)>0},e.current.dataset.flash!=="true"&&(e.current.dataset.flash=r.current.isPropsChanged.toString()),t.current.dataset.flash!=="true"&&(t.current.dataset.flash=r.current.isStateChanged.toString()),n.current.dataset.flash!=="true"&&(n.current.dataset.flash=r.current.isContextChanged.toString()))})},[]),a("button",{type:"button",className:b("react-section-header","overflow-hidden","max-h-0","transition-[max-height]"),children:a("div",{className:b("flex-1 react-scan-expandable"),children:a("div",{className:"overflow-hidden",children:a("div",{className:"flex items-center whitespace-nowrap",children:[a("div",{className:"flex items-center gap-x-2",children:"What changed?"}),a("div",{className:b("ml-auto","change-scope","transition-opacity duration-300 delay-150"),children:[a("div",{ref:e,children:"props"}),a("div",{ref:t,children:"state"}),a("div",{ref:n,children:"context"})]})]})})})})}),xc=e=>e,Jn=jn(({title:e,changes:t,renderName:n=xc})=>{const[r,o]=W(new Set),[i,s]=W(new Set),l=Array.from(t.entries());return t.size===0?null:a("div",{children:[a("div",{className:"text-xs text-[#888] mb-1.5",children:e}),a("div",{className:"flex flex-col gap-2",children:l.map(([c,d])=>{const p=i.has(String(c)),{value:u,error:f}=Tn(d.previousValue),{value:h,error:g}=Tn(d.currentValue),v=xa(u,h);return a("div",{children:[a("button",{onClick:()=>{s(y=>{const m=new Set(y);return m.has(String(c))?m.delete(String(c)):m.add(String(c)),m})},className:"flex items-center gap-2 w-full bg-transparent border-none p-0 cursor-pointer text-white text-xs",children:a("div",{className:"flex items-center gap-1.5 flex-1",children:[a(le,{name:"icon-chevron-right",size:12,className:b("text-[#666] transition-transform duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]",{"rotate-90":p})}),a("div",{className:"whitespace-pre-wrap break-words text-left font-medium flex items-center gap-x-1.5",children:[n(d.name),a(_c,{count:d.count,isFunction:typeof d.currentValue=="function",showWarning:v.changes.length===0,forceFlash:!0})]})]})}),a("div",{className:b("react-scan-expandable",{"react-scan-expanded":p}),children:a("div",{className:"pl-3 text-xs font-mono border-l-1 border-[#333]",children:a("div",{className:"flex flex-col gap-0.5",children:f||g?a(bc,{currError:g,prevError:f}):v.changes.length>0?a(yc,{change:d,diff:v,expandedFns:r,renderName:n,setExpandedFns:o,title:e}):a(kc,{currValue:h,entryKey:c,expandedFns:r,prevValue:u,setExpandedFns:o})})})})]},c)})})]})}),bc=({prevError:e,currError:t})=>a(V,{children:[e&&a("div",{className:"text-[#f87171] bg-[#2a1515] pr-1.5 py-[3px] rounded italic",children:e}),t&&a("div",{className:"text-[#4ade80] bg-[#1a2a1a] pr-1.5 py-[3px] rounded italic mt-0.5",children:t})]}),yc=({diff:e,title:t,renderName:n,change:r,expandedFns:o,setExpandedFns:i})=>e.changes.map((s,l)=>{const{value:c,error:d}=Tn(s.prevValue),{value:p,error:u}=Tn(s.currentValue),f=typeof c=="function"||typeof p=="function";let h;return t==="Props"&&(h=s.path.length>0?`${n(String(r.name))}.${Ae(s.path)}`:void 0),t==="State"&&s.path.length>0&&(h=`state.${Ae(s.path)}`),h||(h=Ae(s.path)),a("div",{className:b("flex flex-col gap-y-1",l<e.changes.length-1&&"mb-4"),children:[h&&a("div",{className:"text-[#666] text-[10px]",children:h}),a("button",{type:"button",className:b("group","flex items-start","py-[3px] px-1.5","text-left text-[#f87171] bg-[#2a1515]","rounded","overflow-hidden break-all",f&&"cursor-pointer"),onClick:f?()=>{const g=`${Ae(s.path)}-prev`;i(v=>{const y=new Set(v);return y.has(g)?y.delete(g):y.add(g),y})}:void 0,children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"-"}),a("span",{className:"flex-1 whitespace-nowrap font-mono",children:d?a("span",{className:"italic text-[#f87171]",children:d}):f?a("div",{className:"flex gap-1 items-start flex-col",children:[a("div",{className:"flex gap-1 items-start w-full",children:[a("span",{className:"flex-1 max-h-40",children:zr(c,o.has(`${Ae(s.path)}-prev`))}),typeof c=="function"&&a(Sn,{text:c.toString(),className:"opacity-0 transition-opacity group-hover:opacity-100",children:({ClipboardIcon:g})=>a(V,{children:g})})]}),(c==null?void 0:c.toString())===(p==null?void 0:p.toString())&&a("div",{className:"text-[10px] text-[#666] italic",children:"Function reference changed"})]}):a(Cn,{value:c,expanded:o.has(`${Ae(s.path)}-prev`),onToggle:()=>{const g=`${Ae(s.path)}-prev`;i(v=>{const y=new Set(v);return y.has(g)?y.delete(g):y.add(g),y})},isNegative:!0})})]}),a("button",{type:"button",className:b("group","flex items-start","py-[3px] px-1.5","text-left text-[#4ade80] bg-[#1a2a1a]","rounded","overflow-hidden break-all",f&&"cursor-pointer"),onClick:f?()=>{const g=`${Ae(s.path)}-current`;i(v=>{const y=new Set(v);return y.has(g)?y.delete(g):y.add(g),y})}:void 0,children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"+"}),a("span",{className:"flex-1 whitespace-pre-wrap font-mono",children:u?a("span",{className:"italic text-[#4ade80]",children:u}):f?a("div",{className:"flex gap-1 items-start flex-col",children:[a("div",{className:"flex gap-1 items-start w-full",children:[a("span",{className:"flex-1",children:zr(p,o.has(`${Ae(s.path)}-current`))}),typeof p=="function"&&a(Sn,{text:p.toString(),className:"opacity-0 transition-opacity group-hover:opacity-100",children:({ClipboardIcon:g})=>a(V,{children:g})})]}),(c==null?void 0:c.toString())===(p==null?void 0:p.toString())&&a("div",{className:"text-[10px] text-[#666] italic",children:"Function reference changed"})]}):a(Cn,{value:p,expanded:o.has(`${Ae(s.path)}-current`),onToggle:()=>{const g=`${Ae(s.path)}-current`;i(v=>{const y=new Set(v);return y.has(g)?y.delete(g):y.add(g),y})},isNegative:!1})})]})]},`${h}-${r.name}-${l}`)}),kc=({prevValue:e,currValue:t,entryKey:n,expandedFns:r,setExpandedFns:o})=>a(V,{children:[a("div",{className:"group flex gap-0.5 items-start text-[#f87171] bg-[#2a1515] py-[3px] px-1.5 rounded",children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"-"}),a("span",{className:"flex-1 overflow-hidden whitespace-pre-wrap font-mono",children:a(Cn,{value:e,expanded:r.has(`${String(n)}-prev`),onToggle:()=>{const i=`${String(n)}-prev`;o(s=>{const l=new Set(s);return l.has(i)?l.delete(i):l.add(i),l})},isNegative:!0})})]}),a("div",{className:"group flex gap-0.5 items-start text-[#4ade80] bg-[#1a2a1a] py-[3px] px-1.5 rounded mt-0.5",children:[a("span",{className:"w-3 flex items-center justify-center opacity-50",children:"+"}),a("span",{className:"flex-1 overflow-hidden whitespace-pre-wrap font-mono",children:a(Cn,{value:t,expanded:r.has(`${String(n)}-current`),onToggle:()=>{const i=`${String(n)}-current`;o(s=>{const l=new Set(s);return l.has(i)?l.delete(i):l.add(i),l})},isNegative:!1})})]}),typeof t=="object"&&t!==null&&a("div",{className:"text-[#666] text-[10px] italic mt-1 flex items-center gap-x-1",children:[a(le,{name:"icon-triangle-alert",className:"text-yellow-500 mb-px",size:14}),a("span",{children:"Reference changed but objects are structurally the same"})]})]}),_c=({count:e,forceFlash:t,isFunction:n,showWarning:r})=>{const o=M(!0),i=M(null),s=M(e);return j(()=>{const l=i.current;!l||s.current===e||(l.classList.remove("count-flash"),l.offsetWidth,l.classList.add("count-flash"),s.current=e)},[e]),j(()=>{if(o.current){o.current=!1;return}if(t){let l=setTimeout(()=>{var c;(c=i.current)==null||c.classList.add("count-flash-white"),l=setTimeout(()=>{var d;(d=i.current)==null||d.classList.remove("count-flash-white")},300)},500);return()=>{clearTimeout(l)}}},[t]),a("div",{ref:i,className:"count-badge",children:[r&&a(le,{name:"icon-triangle-alert",className:"text-yellow-500 mb-px",size:14}),n&&a(le,{name:"icon-function",className:"text-[#A855F7] mb-px",size:14}),"x",e]})},Ye={lastRendered:new Map,expandedPaths:new Set,cleanup:()=>{Ye.lastRendered.clear(),Ye.expandedPaths.clear(),ec.cleanupAll(),Pc(),pa.reset()}},ga=class extends ze{constructor(){super(...arguments),this.state={hasError:!1,error:null},this.handleReset=()=>{this.setState({hasError:!1,error:null}),Ye.cleanup()}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}render(){var e;return this.state.hasError?a("div",{className:"p-4 bg-red-950/50 h-screen backdrop-blur-sm",children:[a("div",{className:"flex items-center gap-2 mb-3 text-red-400 font-medium",children:[a(le,{name:"icon-flame",className:"text-red-500",size:16}),"Something went wrong in the inspector"]}),a("div",{className:"p-3 bg-black/40 rounded font-mono text-xs text-red-300 mb-4 break-words",children:((e=this.state.error)==null?void 0:e.message)||JSON.stringify(this.state.error)}),a("button",{type:"button",onClick:this.handleReset,className:"px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2",children:"Reset Inspector"})]}):this.props.children}},Sc=dt(()=>b("react-scan-inspector","flex-1","opacity-0","overflow-y-auto overflow-x-hidden","transition-opacity delay-0","pointer-events-none",!Hn.value&&"opacity-100 delay-300 pointer-events-auto")),Cc=Qr(()=>{const e=M(null),t=n=>{if(!n)return;e.current=n;const{data:r,shouldUpdate:o}=Dc(n);if(o){const i={timestamp:Date.now(),fiberInfo:Mc(n),props:r.fiberProps,state:r.fiberState,context:r.fiberContext,stateNames:Rc(n)};pa.addUpdate(i,n)}};return Ut(()=>{const n=E.inspectState.value;Wt(()=>{var i;if(n.kind!=="focused"||!n.focusedDomElement){e.current=null,Ye.cleanup();return}n.kind==="focused"&&(Hn.value=!1);const{parentCompositeFiber:r}=Yo(n.focusedDomElement,n.fiber);if(!r){E.inspectState.value={kind:"inspect-off"},ie.value={view:"none"};return}((i=e.current)==null?void 0:i.type)!==r.type&&(e.current=r,Ye.cleanup(),t(r))})}),Ut(()=>{eo.value,Wt(()=>{const n=E.inspectState.value;if(n.kind!=="focused"||!n.focusedDomElement){e.current=null,Ye.cleanup();return}const{parentCompositeFiber:r}=Yo(n.focusedDomElement,n.fiber);if(!r){E.inspectState.value={kind:"inspect-off"},ie.value={view:"none"};return}t(r),n.focusedDomElement.isConnected||(e.current=null,Ye.cleanup(),E.inspectState.value={kind:"inspecting",hoveredDomElement:null})})}),j(()=>()=>{Ye.cleanup()},[]),a(ga,{children:a("div",{className:Sc,children:a("div",{className:"w-full h-full",children:a(gc,{})})})})}),Tc=Qr(()=>E.inspectState.value.kind!=="focused"?null:a(ga,{children:[a(Cc,{}),a(lc,{})]})),wa=e=>{var t,n,r;if("__REACT_DEVTOOLS_GLOBAL_HOOK__"in window){const o=window.__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!(o!=null&&o.renderers))return null;for(const[,i]of Array.from(o.renderers))try{const s=(t=i.findFiberByHostInstance)==null?void 0:t.call(i,e);if(s)return s}catch{}}if("_reactRootContainer"in e){const i=e._reactRootContainer;return((r=(n=i==null?void 0:i._internalRoot)==null?void 0:n.current)==null?void 0:r.child)??null}for(const o in e)if(o.startsWith("__reactInternalInstance$")||o.startsWith("__reactFiber"))return e[o];return null},to=e=>{let t=e;for(;t;){if(t.stateNode instanceof Element)return t.stateNode;if(!t.child)break;t=t.child}for(;t;){if(t.stateNode instanceof Element)return t.stateNode;if(!t.return)break;t=t.return}return null},no=e=>{if(!e)return null;try{const t=wa(e);if(!t)return null;const n=bt(t);return n?n[0]:null}catch{return null}},bt=e=>{let t=e,n=null;for(;t;){if(Dn(t))return[t,n];Lt(t)&&!n&&(n=t),t=t.return}return null},Vo=(e,t)=>!!Ni(t,r=>r===e),Nc=async e=>{const t=no(e);if(!t)return null;const n=to(t);if(!n)return null;const r=(await ul([n])).get(n);return r||null},nt=e=>{const t=no(e);if(!t)return{};if(!to(t))return{};const r=bt(t);if(!r)return{};const[o]=r;return{parentCompositeFiber:o}},Yo=(e,t)=>{var l,c;if(!e.isConnected)return{};let n=t??no(e);if(!n)return{};let r=n,o=null,i=null;for(;r;){if(!r.stateNode){r=r.return;continue}if((l=q.instrumentation)!=null&&l.fiberRoots.has(r.stateNode)){o=r,i=r.stateNode.current;break}r=r.return}if(!o||!i)return{};if(n=Vo(n,i)?n:n.alternate??n,!n)return{};if(!to(n))return{};const s=(c=bt(n))==null?void 0:c[0];return s?{parentCompositeFiber:Vo(s,i)?s:s.alternate??s}:{}},va=e=>{var o;const t=e.memoizedProps??{},n=((o=e.alternate)==null?void 0:o.memoizedProps)??{},r=[];for(const i in t){if(i==="children")continue;const s=t[i],l=n[i];Ge(s,l)||r.push({name:i,value:s,prevValue:l,type:1})}return r},Er=new Set(["HTML","HEAD","META","TITLE","BASE","SCRIPT","SCRIPT","STYLE","LINK","NOSCRIPT","SOURCE","TRACK","EMBED","OBJECT","PARAM","TEMPLATE","PORTAL","SLOT","AREA","XML","DOCTYPE","COMMENT"]),Nn=(e,t=!0)=>{if(e.stateNode&&"nodeType"in e.stateNode){const r=e.stateNode;return t&&r.tagName&&Er.has(r.tagName.toLowerCase())?null:r}let n=e.child;for(;n;){const r=Nn(n,t);if(r)return r;n=n.sibling}return null},Ec=(e=document.body)=>{const t=[],n=o=>{if(!o)return null;const{parentCompositeFiber:i}=nt(o);return i&&Nn(i)===o?o:null},r=(o,i=0)=>{const s=n(o);if(s){const{parentCompositeFiber:l}=nt(s);if(!l)return;t.push({element:s,depth:i,name:ve(l.type)??"Unknown",fiber:l})}for(const l of Array.from(o.children))r(l,s?i+1:i)};return r(e),t},Xo=e=>{try{if(e===null)return"null";if(e===void 0)return"undefined";if(yt(e))return"Promise";if(typeof e=="function"){const t=e.toString();try{return t.replace(/\s+/g," ").replace(/{\s+/g,`{
  `).replace(/;\s+/g,`;
  `).replace(/}\s*$/g,`
}`).replace(/\(\s+/g,"(").replace(/\s+\)/g,")").replace(/,\s+/g,", ")}catch{return t}}switch(!0){case e instanceof Date:return e.toISOString();case e instanceof RegExp:return e.toString();case e instanceof Error:return`${e.name}: ${e.message}`;case e instanceof Map:return JSON.stringify(Array.from(e.entries()),null,2);case e instanceof Set:return JSON.stringify(Array.from(e),null,2);case e instanceof DataView:return JSON.stringify(Array.from(new Uint8Array(e.buffer)),null,2);case e instanceof ArrayBuffer:return JSON.stringify(Array.from(new Uint8Array(e)),null,2);case(ArrayBuffer.isView(e)&&"length"in e):return JSON.stringify(Array.from(e),null,2);case Array.isArray(e):return JSON.stringify(e,null,2);case typeof e=="object":return JSON.stringify(e,null,2);default:return String(e)}}catch{return String(e)}},zc=(e,t)=>{try{return typeof e!="function"||typeof t!="function"?!1:e.toString()===t.toString()}catch{return!1}},xa=(e,t,n=[],r=new WeakSet)=>{if(e===t)return{type:"primitive",changes:[],hasDeepChanges:!1};if(typeof e=="function"&&typeof t=="function"){const d=zc(e,t);return{type:"primitive",changes:[{path:n,prevValue:e,currentValue:t,sameFunction:d}],hasDeepChanges:!d}}if(e===null||t===null||e===void 0||t===void 0||typeof e!="object"||typeof t!="object")return{type:"primitive",changes:[{path:n,prevValue:e,currentValue:t}],hasDeepChanges:!0};if(r.has(e)||r.has(t))return{type:"object",changes:[{path:n,prevValue:"[Circular]",currentValue:"[Circular]"}],hasDeepChanges:!1};r.add(e),r.add(t);const o=e,i=t,s=new Set([...Object.keys(o),...Object.keys(i)]),l=[];let c=!1;for(const d of s){const p=o[d],u=i[d];if(p!==u)if(typeof p=="object"&&typeof u=="object"&&p!==null&&u!==null){const f=xa(p,u,[...n,d],r);l.push(...f.changes),f.hasDeepChanges&&(c=!0)}else l.push({path:[...n,d],prevValue:p,currentValue:u}),c=!0}return{type:"object",changes:l,hasDeepChanges:c}},Ae=e=>e.length===0?"":e.reduce((t,n,r)=>/^\d+$/.test(n)?`${t}[${n}]`:r===0?n:`${t}.${n}`,"");function Ac(e){const t=e.replace(/\s+/g," ").trim(),n=[];let r="";for(let m=0;m<t.length;m++){const x=t[m];if(x==="="&&t[m+1]===">"){r.trim()&&n.push(r.trim()),n.push("=>"),r="",m++;continue}/[(){}[\];,<>:\?!]/.test(x)?(r.trim()&&n.push(r.trim()),n.push(x),r=""):/\s/.test(x)?(r.trim()&&n.push(r.trim()),r=""):r+=x}r.trim()&&n.push(r.trim());const o=[];for(let m=0;m<n.length;m++){const x=n[m],S=n[m+1];x==="("&&S===")"||x==="["&&S==="]"||x==="{"&&S==="}"||x==="<"&&S===">"?(o.push(x+S),m++):o.push(x)}const i=new Set,s=new Set;function l(m,x,S){let C=0;for(let T=S;T<o.length;T++){const A=o[T];if(A===m)C++;else if(A===x&&(C--,C===0))return T}return-1}for(let m=0;m<o.length;m++)if(o[m]==="("){const S=l("(",")",m);if(S!==-1&&o[S+1]==="=>")for(let C=m;C<=S;C++)i.add(C)}for(let m=1;m<o.length;m++){const x=o[m-1],S=o[m];if(/^[a-zA-Z0-9_$]+$/.test(x)&&S==="<"){const C=l("<",">",m);if(C!==-1)for(let T=m;T<=C;T++)s.add(T)}}let c=0;const d="  ",p=[];let u="";function f(){u.trim()&&p.push(u.replace(/\s+$/,"")),u=""}function h(){f(),u=d.repeat(c)}const g=[];function v(){return g.length?g[g.length-1]:null}function y(m,x=!1){u.trim()?x||/^[),;:\].}>]$/.test(m)?u+=m:u+=` ${m}`:u+=m}for(let m=0;m<o.length;m++){const x=o[m],S=o[m+1]||"";if(["(","{","[","<"].includes(x)){if(y(x),g.push(x),x==="{")c++,h();else if((x==="("||x==="["||x==="<")&&!(i.has(m)&&x==="("||s.has(m)&&x==="<")){const C={"(":")","[":"]","<":">"}[x];S!==C&&S!=="()"&&S!=="[]"&&S!=="<>"&&(c++,h())}}else if([")","}","]",">"].includes(x)){const C=v();x===")"&&C==="("||x==="]"&&C==="["||x===">"&&C==="<"?!(i.has(m)&&x===")")&&!(s.has(m)&&x===">")&&(c=Math.max(c-1,0),h()):x==="}"&&C==="{"&&(c=Math.max(c-1,0),h()),g.pop(),y(x),x==="}"&&h()}else if(/^\(\)|\[\]|\{\}|\<\>$/.test(x))y(x);else if(x==="=>")y(x);else if(x===";")y(x,!0),h();else if(x===","){y(x,!0);const C=v();!(i.has(m)&&C==="(")&&!(s.has(m)&&C==="<")&&C&&["{","[","(","<"].includes(C)&&h()}else y(x)}return f(),p.join(`
`).replace(/\n\s*\n+/g,`
`).trim()}var zr=(e,t=!1)=>{try{const n=e.toString(),r=n.match(/(?:function\s*)?(?:\(([^)]*)\)|([^=>\s]+))\s*=>?/);if(!r)return"ƒ";const i=(r[1]||r[2]||"").replace(/\s+/g,"");return t?Ac(n):`ƒ (${i}) => ...`}catch{return"ƒ"}},En=e=>{if(e===null)return"null";if(e===void 0)return"undefined";if(typeof e=="string")return`"${e.length>150?`${e.slice(0,20)}...`:e}"`;if(typeof e=="number"||typeof e=="boolean")return String(e);if(typeof e=="function")return zr(e);if(Array.isArray(e))return`Array(${e.length})`;if(e instanceof Map)return`Map(${e.size})`;if(e instanceof Set)return`Set(${e.size})`;if(e instanceof Date)return e.toISOString();if(e instanceof RegExp)return e.toString();if(e instanceof Error)return`${e.name}: ${e.message}`;if(typeof e=="object"){const t=Object.keys(e);return`{${t.length>2?`${t.slice(0,2).join(", ")}, ...`:t.join(", ")}}`}return String(e)},Ic=e=>{var t;if(e==null)return{value:e};if(typeof e=="function")return{value:e};if(typeof e!="object")return{value:e};if(e instanceof Promise)return{value:"Promise"};try{const n=Object.getPrototypeOf(e);return n===Promise.prototype||((t=n==null?void 0:n.constructor)==null?void 0:t.name)==="Promise"?{value:"Promise"}:{value:e}}catch{return{value:null,error:"Error accessing value"}}},yt=e=>!!e&&(e instanceof Promise||typeof e=="object"&&"then"in e),Mc=e=>{const t=et(e);return{displayName:ve(e)||"Unknown",type:e.type,key:e.key,id:e.index,selfTime:(t==null?void 0:t.selfTime)??null,totalTime:(t==null?void 0:t.totalTime)??null}},ro=new Map,ba=new Map,oo=new Map,Ar=null,Fc=/\[(?<name>\w+),\s*set\w+\]/g,Rc=e=>{var n,r;const t=((r=(n=e.type)==null?void 0:n.toString)==null?void 0:r.call(n))||"";return t?Array.from(t.matchAll(Fc),o=>{var i;return((i=o.groups)==null?void 0:i.name)??""}):[]},Pc=()=>{ro.clear(),ba.clear(),oo.clear(),Ar=null},$c=e=>{const t=e.type!==Ar;return Ar=e.type,t},Kn=(e,t,n,r)=>{const o=e.get(t),i=e===ro||e===oo,s=!Ge(n,r);if(!o)return e.set(t,{count:s&&i?1:0,currentValue:n,previousValue:r,lastUpdated:Date.now()}),{hasChanged:s,count:s&&i?1:i?0:1};if(!Ge(o.currentValue,n)){const l=o.count+1;return e.set(t,{count:l,currentValue:n,previousValue:o.currentValue,lastUpdated:Date.now()}),{hasChanged:!0,count:l}}return{hasChanged:!1,count:o.count}},qo=e=>{if(!e)return{};if(e.tag===Rn||e.tag===Pn||e.tag===Gt||e.tag===qt){let t=e.memoizedState;const n={};let r=0;for(;t;)t.queue&&t.memoizedState!==void 0&&(n[r]=t.memoizedState),t=t.next,r++;return n}return e.tag===st?e.memoizedState||{}:{}},io=e=>{var l;const t=e.memoizedProps||{},n=((l=e.alternate)==null?void 0:l.memoizedProps)||{},r={},o={},i=Object.keys(t);for(const c of i)c in t&&(r[c]=t[c],o[c]=n[c]);const s=va(e).map(c=>({name:c.name,value:c.value,prevValue:c.prevValue}));return{current:r,prev:o,changes:s}},ao=e=>{const t=qo(e),n=e.alternate?qo(e.alternate):{},r=[];for(const[o,i]of Object.entries(t)){const s=e.tag===st?o:Number(o);e.alternate&&!Ge(n[o],i)&&r.push({name:s,value:i,prevValue:n[o]})}return{current:t,prev:n,changes:r}},so=e=>{const t=Jo(e),n=e.alternate?Jo(e.alternate):new Map,r={},o={},i=[],s=new Set;for(const[l,c]of t){const d=c.displayName,p=l;if(s.has(p))continue;s.add(p),r[d]=c.value;const u=n.get(l);u&&(o[d]=u.value,Ge(u.value,c.value)||i.push({name:d,value:c.value,prevValue:u.value,contextType:l}))}return{current:r,prev:o,changes:i}},Dc=e=>{const t=()=>({current:[],changes:new Set,changesCounts:new Map});if(!e)return{data:{fiberProps:t(),fiberState:t(),fiberContext:t()},shouldUpdate:!1};let n=!1;const r=$c(e),o=t();if(e.memoizedProps){const{current:u,changes:f}=io(e);for(const[h,g]of Object.entries(u))o.current.push({name:h,value:yt(g)?{type:"promise",displayValue:"Promise"}:g});for(const h of f){const{hasChanged:g,count:v}=Kn(ro,h.name,h.value,h.prevValue);g&&(n=!0,o.changes.add(h.name),o.changesCounts.set(h.name,v))}}const i=t(),{current:s,changes:l}=ao(e);for(const[u,f]of Object.entries(s)){const h=e.tag===st?u:Number(u);i.current.push({name:h,value:f})}for(const u of l){const{hasChanged:f,count:h}=Kn(ba,u.name,u.value,u.prevValue);f&&(n=!0,i.changes.add(u.name),i.changesCounts.set(u.name,h))}const c=t(),{current:d,changes:p}=so(e);for(const[u,f]of Object.entries(d))c.current.push({name:u,value:f});if(!r)for(const u of p){const{hasChanged:f,count:h}=Kn(oo,u.name,u.value,u.prevValue);f&&(n=!0,c.changes.add(u.name),c.changesCounts.set(u.name,h))}return!n&&!r&&(o.changes.clear(),i.changes.clear(),c.changes.clear()),{data:{fiberProps:o,fiberState:i,fiberContext:c},shouldUpdate:n||r}},Go=new WeakMap,Jo=e=>{var o;if(!e)return new Map;const t=Go.get(e);if(t)return t;const n=new Map;let r=e;for(;r;){const i=r.dependencies;if(i!=null&&i.firstContext){let s=i.firstContext;for(;s;){const l=s.memoizedValue,c=(o=s.context)==null?void 0:o.displayName;if(n.has(l)||n.set(s.context,{value:l,displayName:c??"UnnamedContext",contextType:null}),s===s.next)break;s=s.next}}r=r.return}return Go.set(e,n),n},Ko=e=>{const t=()=>({current:[],changes:new Set,changesCounts:new Map});if(!e)return{fiberProps:t(),fiberState:t(),fiberContext:t()};const n=t();if(e.memoizedProps){const{current:l,changes:c}=io(e);for(const[d,p]of Object.entries(l))n.current.push({name:d,value:yt(p)?{type:"promise",displayValue:"Promise"}:p});for(const d of c)n.changes.add(d.name),n.changesCounts.set(d.name,1)}const r=t();if(e.memoizedState){const{current:l,changes:c}=ao(e);for(const[d,p]of Object.entries(l))r.current.push({name:d,value:yt(p)?{type:"promise",displayValue:"Promise"}:p});for(const d of c)r.changes.add(d.name),r.changesCounts.set(d.name,1)}const o=t(),{current:i,changes:s}=so(e);for(const[l,c]of Object.entries(i))o.current.push({name:l,value:yt(c)?{type:"promise",displayValue:"Promise"}:c});for(const l of s)o.changes.add(l.name),o.changesCounts.set(l.name,1);return{fiberProps:n,fiberState:r,fiberContext:o}},Ir=0,Zo=performance.now(),Zn=0,Qo=!1,ya=()=>{Zn++;const e=performance.now();e-Zo>=1e3&&(Ir=Zn,Zn=0,Zo=e),requestAnimationFrame(ya)},ka=()=>(Qo||(Qo=!0,ya(),Ir=60),Ir),Lc=e=>{var n,r;if(!e)return[];const t=[];if(e.tag===Rn||e.tag===Pn||e.tag===Gt||e.tag===qt){let o=e.memoizedState,i=(n=e.alternate)==null?void 0:n.memoizedState,s=0;for(;o;){if(o.queue&&o.memoizedState!==void 0){const l={type:2,name:s.toString(),value:o.memoizedState,prevValue:i==null?void 0:i.memoizedState};Ge(l.prevValue,l.value)||t.push(l)}o=o.next,i=i==null?void 0:i.next,s++}return t}if(e.tag===st){const o={type:3,name:"state",value:e.memoizedState,prevValue:(r=e.alternate)==null?void 0:r.memoizedState};return Ge(o.prevValue,o.value)||t.push(o),t}return t},Qn=0,ei=new WeakMap,Oc=e=>{const t=ei.get(e);return t||(Qn++,ei.set(e,Qn),Qn)};function jc(e,t){if(!e||!t)return;const n=e.memoizedValue,r={type:4,name:e.context.displayName??"Context.Provider",value:n,contextType:Oc(e.context)};this.push(r)}var Hc=e=>{const t=[];return ks(e,jc.bind(t)),t},_a=new Map,ti=!1,er=()=>Array.from(_a.values()),Wc=16,Mr=new WeakMap;function Sa(e){return String(qe(e))}function Ca(e){const t=Sa(e),n=Mr.get(lt(e));if(n)return n.get(t)}function Uc(e,t){const n=lt(e.type),r=Sa(e);let o=Mr.get(n);o||(o=new Map,Mr.set(n,o)),o.set(r,t)}var Bc=(e,t,n,r,o)=>{const i=Date.now(),s=Ca(e);if((r||o)&&(!s||i-(s.lastRenderTimestamp||0)>Wc)){const l=s||{selfTime:0,totalTime:0,renderCount:0,lastRenderTimestamp:i};l.renderCount=(l.renderCount||0)+1,l.selfTime=t||0,l.totalTime=n||0,l.lastRenderTimestamp=i,Uc(e,{...l})}},Vc=(e,t)=>{const n={isPaused:fe(!q.options.value.enabled),fiberRoots:new WeakSet};return _a.set(e,{key:e,config:t,instrumentation:n}),ti||(ti=!0,As({name:"react-scan",onActive:t.onActive,onCommitFiberRoot(r,o){n.fiberRoots.add(o);const i=er();for(const s of i)s.config.onCommitStart();zs(o.current,(s,l)=>{const c=lt(s.type);if(!c)return null;const d=er(),p=[];for(let x=0,S=d.length;x<S;x++)d[x].config.isValidFiber(s)&&p.push(x);if(!p.length)return null;const u=[];if(d.some(x=>x.config.trackChanges)){const x=io(s).changes,S=ao(s).changes,C=so(s).changes;u.push.apply(null,x.map(T=>({type:1,name:T.name,value:T.value})));for(const T of S)s.tag===st?u.push({type:3,name:T.name.toString(),value:T.value}):u.push({type:2,name:T.name.toString(),value:T.value});u.push.apply(null,C.map(T=>({type:4,name:T.name,value:T.value,contextType:Number(T.contextType)})))}const{selfTime:f,totalTime:h}=et(s),g=ka(),v={phase:pl[l],componentName:ve(c),count:1,changes:u,time:f,forget:Ot(s),unnecessary:null,didCommit:Or(s),fps:g},y=u.length>0,m=_s(s).length>0;l==="update"&&Bc(s,f,h,y,m);for(let x=0,S=p.length;x<S;x++){const C=p[x];d[C].config.onRender(s,[v])}});for(const s of i)s.config.onCommitFinish()},onPostCommitFiberRoot(){const r=er();for(const o of r)o.config.onPostCommitFiberRoot()}})),n},Yc=e=>{const t=new Map;for(let n=0,r=e.length;n<r;n++){const o=e[n];if(!o.componentName)continue;const i=t.get(o.componentName)??[],s=dl([{aggregatedCount:1,computedKey:null,name:o.componentName,frame:null,...o,changes:{type:o.changes.reduce((d,p)=>d|p.type,0),unstable:o.changes.some(d=>d.unstable)},phase:o.phase,computedCurrent:null}]);if(!s)continue;let l=null,c=null;if(o.changes)for(let d=0,p=o.changes.length;d<p;d++){const{name:u,prevValue:f,nextValue:h,unstable:g,type:v}=o.changes[d];v===1?(l??(l={}),c??(c={}),l[`${g?"⚠️":""}${u} (prev)`]=f,c[`${g?"⚠️":""}${u} (next)`]=h):i.push({prev:f,next:h,type:v===4?"context":"state",unstable:g??!1})}l&&c&&i.push({prev:l,next:c,type:"props",unstable:!1}),t.set(s,i)}for(const[n,r]of Array.from(t.entries())){console.group(`%c${n}`,"background: hsla(0,0%,70%,.3); border-radius:3px; padding: 0 2px;");for(const{type:o,prev:i,next:s,unstable:l}of r)console.log(`${o}:`,l?"⚠️":"",i,"!==",s);console.groupEnd()}},Xc=()=>{if(window.hideIntro){window.hideIntro=void 0;return}console.log("%c[·] %cReact Scan","font-weight:bold;color:#7a68e8;font-size:20px;","font-weight:bold;font-size:14px;"),console.log("Try React Scan Monitoring to target performance issues in production: https://react-scan.com/monitoring")},ni=7,qc="Menlo,Consolas,Monaco,Liberation Mono,Lucida Console,monospace",Gc=.1,on=(e,t)=>Math.floor(e+(t-e)*Gc),Jc=4,zn=40,tr=45,nr="115,97,230";function Kc(e,t){return t[0]-e[0]}function Zc(e){return[...e.entries()].sort(Kc)}function ri([e,t]){let n=`${t.slice(0,Jc).join(", ")} ×${e}`;return n.length>zn&&(n=`${n.slice(0,zn)}…`),n}var oi=e=>{const t=new Map;for(const{name:i,count:s}of e)t.set(i,(t.get(i)||0)+s);const n=new Map;for(const[i,s]of t){const l=n.get(s);l?l.push(i):n.set(s,[i])}const r=Zc(n);let o=ri(r[0]);for(let i=1,s=r.length;i<s;i++)o+=", "+ri(r[i]);return o.length>zn?`${o.slice(0,zn)}…`:o},ii=e=>{let t=0;for(const n of e)t+=n.width*n.height;return t},Qc=(e,t)=>{for(const{id:n,name:r,count:o,x:i,y:s,width:l,height:c,didCommit:d}of t){const p={id:n,name:r,count:o,x:i,y:s,width:l,height:c,frame:0,targetX:i,targetY:s,targetWidth:l,targetHeight:c,didCommit:d},u=String(p.id),f=e.get(u);f?(f.count++,f.frame=0,f.targetX=i,f.targetY=s,f.targetWidth=l,f.targetHeight=c,f.didCommit=d):e.set(u,p)}},ed=(e,t,n)=>{for(const r of e.values()){const o=r.x-t,i=r.y-n;r.targetX=o,r.targetY=i}},td=(e,t)=>{const n=e.getContext("2d",{alpha:!0});return n&&n.scale(t,t),n},nd=(e,t,n,r)=>{e.clearRect(0,0,t.width/n,t.height/n);const o=new Map,i=new Map;for(const c of r.values()){const{x:d,y:p,width:u,height:f,targetX:h,targetY:g,targetWidth:v,targetHeight:y,frame:m}=c;h!==d&&(c.x=on(d,h)),g!==p&&(c.y=on(p,g)),v!==u&&(c.width=on(u,v)),y!==f&&(c.height=on(f,y));const x=`${h??d},${g??p}`,S=`${x},${v??u},${y??f}`,C=o.get(x);C?C.push(c):o.set(x,[c]);const T=1-m/tr;c.frame++;const A=i.get(S)||{x:d,y:p,width:u,height:f,alpha:T};T>A.alpha&&(A.alpha=T),i.set(S,A)}for(const{x:c,y:d,width:p,height:u,alpha:f}of i.values())e.strokeStyle=`rgba(${nr},${f})`,e.lineWidth=1,e.beginPath(),e.rect(c,d,p,u),e.stroke(),e.fillStyle=`rgba(${nr},${f*.1})`,e.fill();e.font=`11px ${qc}`;const s=new Map;e.textRendering="optimizeSpeed";for(const c of o.values()){const d=c[0],{x:p,y:u,frame:f}=d,h=1-f/tr,g=oi(c),{width:v}=e.measureText(g);if(s.set(`${p},${u},${v},${g}`,{text:g,width:v,height:11,alpha:h,x:p,y:u,outlines:c}),f>tr)for(const m of c)r.delete(String(m.id))}const l=Array.from(s.entries()).sort(([c,d],[p,u])=>ii(u.outlines)-ii(d.outlines));for(const[c,d]of l)if(s.has(c))for(const[p,u]of s.entries()){if(c===p)continue;const{x:f,y:h,width:g,height:v}=d,{x:y,y:m,width:x,height:S}=u;f+g>y&&y+x>f&&h+v>m&&m+S>h&&(d.text=oi(d.outlines.concat(u.outlines)),d.width=e.measureText(d.text).width,s.delete(p))}for(const c of s.values()){const{x:d,y:p,alpha:u,width:f,height:h,text:g}=c;let v=p-h-4;v<0&&(v=0),e.fillStyle=`rgba(${nr},${u})`,e.fillRect(d,v,f+4,h+4),e.fillStyle=`rgba(255,255,255,${u})`,e.fillText(g,d+2,v+h)}return r.size>0},rd='"use strict";(()=>{var D="Menlo,Consolas,Monaco,Liberation Mono,Lucida Console,monospace";var M=(t,i)=>Math.floor(t+(i-t)*.1);var _="115,97,230";function F(t,i){return i[0]-t[0]}function I(t){return[...t.entries()].sort(F)}function $([t,i]){let o=`${i.slice(0,4).join(", ")} \\xD7${t}`;return o.length>40&&(o=`${o.slice(0,40)}\\u2026`),o}var S=t=>{let i=new Map;for(let{name:e,count:u}of t)i.set(e,(i.get(e)||0)+u);let o=new Map;for(let[e,u]of i){let A=o.get(u);A?A.push(e):o.set(u,[e])}let h=I(o),s=$(h[0]);for(let e=1,u=h.length;e<u;e++)s+=", "+$(h[e]);return s.length>40?`${s.slice(0,40)}\\u2026`:s},X=t=>{let i=0;for(let o of t)i+=o.width*o.height;return i};var N=(t,i)=>{let o=t.getContext("2d",{alpha:!0});return o&&o.scale(i,i),o},Y=(t,i,o,h)=>{t.clearRect(0,0,i.width/o,i.height/o);let s=new Map,e=new Map;for(let n of h.values()){let{x:r,y:c,width:a,height:g,targetX:l,targetY:d,targetWidth:f,targetHeight:p,frame:O}=n;l!==r&&(n.x=M(r,l)),d!==c&&(n.y=M(c,d)),f!==a&&(n.width=M(a,f)),p!==g&&(n.height=M(g,p));let w=`${l??r},${d??c}`,y=`${w},${f??a},${p??g}`,v=s.get(w);v?v.push(n):s.set(w,[n]);let E=1-O/45;n.frame++;let x=e.get(y)||{x:r,y:c,width:a,height:g,alpha:E};E>x.alpha&&(x.alpha=E),e.set(y,x)}for(let{x:n,y:r,width:c,height:a,alpha:g}of e.values())t.strokeStyle=`rgba(${_},${g})`,t.lineWidth=1,t.beginPath(),t.rect(n,r,c,a),t.stroke(),t.fillStyle=`rgba(${_},${g*.1})`,t.fill();t.font=`11px ${D}`;let u=new Map;t.textRendering="optimizeSpeed";for(let n of s.values()){let r=n[0],{x:c,y:a,frame:g}=r,l=1-g/45,d=S(n),{width:f}=t.measureText(d),p=11;u.set(`${c},${a},${f},${d}`,{text:d,width:f,height:p,alpha:l,x:c,y:a,outlines:n});let O=a-p-4;if(O<0&&(O=0),g>45)for(let w of n)h.delete(String(w.id))}let A=Array.from(u.entries()).sort(([n,r],[c,a])=>X(a.outlines)-X(r.outlines));for(let[n,r]of A)if(u.has(n))for(let[c,a]of u.entries()){if(n===c)continue;let{x:g,y:l,width:d,height:f}=r,{x:p,y:O,width:w,height:y}=a;g+d>p&&p+w>g&&l+f>O&&O+y>l&&(r.text=S(r.outlines.concat(a.outlines)),r.width=t.measureText(r.text).width,u.delete(c))}for(let n of u.values()){let{x:r,y:c,alpha:a,width:g,height:l,text:d}=n,f=c-l-4;f<0&&(f=0),t.fillStyle=`rgba(${_},${a})`,t.fillRect(r,f,g+4,l+4),t.fillStyle=`rgba(255,255,255,${a})`,t.fillText(d,r+2,f+l)}return h.size>0};var m=null,L=null,b=1,T=new Map,C=null,R=()=>{if(!L||!m)return;Y(L,m,b,T)?C=requestAnimationFrame(R):C=null};self.onmessage=t=>{let{type:i}=t.data;if(i==="init"&&(m=t.data.canvas,b=t.data.dpr,m&&(m.width=t.data.width,m.height=t.data.height,L=N(m,b))),!(!m||!L)){if(i==="resize"){b=t.data.dpr,m.width=t.data.width*b,m.height=t.data.height*b,L.resetTransform(),L.scale(b,b),R();return}if(i==="draw-outlines"){let{data:o,names:h}=t.data,s=new Float32Array(o);for(let e=0;e<s.length;e+=7){let u=s[e+2],A=s[e+3],n=s[e+4],r=s[e+5],c=s[e+6],a={id:s[e],name:h[e/7],count:s[e+1],x:u,y:A,width:n,height:r,frame:0,targetX:u,targetY:A,targetWidth:n,targetHeight:r,didCommit:c},g=String(a.id),l=T.get(g);l?(l.count++,l.frame=0,l.targetX=u,l.targetY=A,l.targetWidth=n,l.targetHeight=r,l.didCommit=c):T.set(g,a)}C||(C=requestAnimationFrame(R));return}if(i==="scroll"){let{deltaX:o,deltaY:h}=t.data;for(let s of T.values()){let e=s.x-o,u=s.y-h;s.targetX=e,s.targetY=u}}}};})();\n',Ee=null,An=null,rt=null,Ne=1,In=null,lo=new Map,$t=new Map,wt=new Set,od=e=>{if(!Dn(e))return;const t=typeof e.type=="string"?e.type:ve(e);if(!t)return;const n=$t.get(e),r=Ss(e),o=Or(e);n?n.count++:($t.set(e,{name:t,count:1,elements:r.map(i=>i.stateNode),didCommit:o?1:0}),wt.add(e))},id=e=>{const t=e[0];if(e.length===1)return t;let n,r,o,i;for(let s=0,l=e.length;s<l;s++){const c=e[s];n=n==null?c.x:Math.min(n,c.x),r=r==null?c.y:Math.min(r,c.y),o=o==null?c.x+c.width:Math.max(o,c.x+c.width),i=i==null?c.y+c.height:Math.max(i,c.y+c.height)}return n==null||r==null||o==null||i==null?e[0]:new DOMRect(n,r,o-n,i-r)};function ad(e,t){const n=[];for(const r of e){const o=r.target;this.seenElements.has(o)||(this.seenElements.add(o),n.push(r))}n.length>0&&this.resolveNext&&(this.resolveNext(n),this.resolveNext=null),this.seenElements.size===this.uniqueElements.size&&(t.disconnect(),this.done=!0,this.resolveNext&&this.resolveNext([]))}var Ta=async function*(e){const t={uniqueElements:new Set(e),seenElements:new Set,resolveNext:null,done:!1},n=new IntersectionObserver(ad.bind(t));for(const r of t.uniqueElements)n.observe(r);for(;!t.done;){const r=await new Promise(o=>{t.resolveNext=o});r.length>0&&(yield r)}},sd=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer,ld=async()=>{const e=[];for(const n of wt){const r=$t.get(n);if(r)for(let o=0;o<r.elements.length;o++)r.elements[o]instanceof Element&&e.push(r.elements[o])}const t=new Map;for await(const n of Ta(e)){for(const s of n){const l=s.target,c=s.intersectionRect;s.isIntersecting&&c.width&&c.height&&t.set(l,c)}const r=[],o=[],i=[];for(const s of wt){const l=$t.get(s);if(!l)continue;const c=[];for(let d=0;d<l.elements.length;d++){const p=l.elements[d],u=t.get(p);u&&c.push(u)}c.length&&(r.push(l),o.push(id(c)),i.push(qe(s)))}if(r.length>0){const s=new sd(r.length*ni*4),l=new Float32Array(s),c=new Array(r.length);let d;for(let p=0,u=r.length;p<u;p++){const f=r[p],h=i[p],{x:g,y:v,width:y,height:m}=o[p],{count:x,name:S,didCommit:C}=f;if(Ee){const T=p*ni;l[T]=h,l[T+1]=x,l[T+2]=g,l[T+3]=v,l[T+4]=y,l[T+5]=m,l[T+6]=C,c[p]=S}else d||(d=new Array(r.length)),d[p]={id:h,name:S,count:x,x:g,y:v,width:y,height:m,didCommit:C}}Ee?Ee.postMessage({type:"draw-outlines",data:s,names:c}):An&&rt&&d&&(Qc(lo,d),In||(In=requestAnimationFrame(co)))}}for(const n of wt)$t.delete(n),wt.delete(n)},co=()=>{if(!rt||!An)return;nd(rt,An,Ne,lo)?In=requestAnimationFrame(co):In=null},cd=typeof OffscreenCanvas<"u"&&typeof Worker<"u",ai=()=>Math.min(window.devicePixelRatio||1,2),dd=()=>{ud();const e=document.createElement("div");e.setAttribute("data-react-scan","true");const t=e.attachShadow({mode:"open"}),n=document.createElement("canvas");if(n.style.position="fixed",n.style.top="0",n.style.left="0",n.style.pointerEvents="none",n.style.zIndex="2147483646",n.setAttribute("aria-hidden","true"),t.appendChild(n),!n)return null;Ne=ai(),An=n;const{innerWidth:r,innerHeight:o}=window;n.style.width=`${r}px`,n.style.height=`${o}px`;const i=r*Ne,s=o*Ne;if(n.width=i,n.height=s,cd&&!window.__REACT_SCAN_EXTENSION__)try{Ee=new Worker(URL.createObjectURL(new Blob([rd],{type:"application/javascript"})));const u=n.transferControlToOffscreen();Ee==null||Ee.postMessage({type:"init",canvas:u,width:n.width,height:n.height,dpr:Ne},[u])}catch(u){console.warn("Failed to initialize OffscreenCanvas worker:",u)}Ee||(rt=td(n,Ne));let l=!1;window.addEventListener("resize",()=>{l||(l=!0,setTimeout(()=>{const u=window.innerWidth,f=window.innerHeight;Ne=ai(),n.style.width=`${u}px`,n.style.height=`${f}px`,Ee?Ee.postMessage({type:"resize",width:u,height:f,dpr:Ne}):(n.width=u*Ne,n.height=f*Ne,rt&&(rt.resetTransform(),rt.scale(Ne,Ne)),co()),l=!1}))});let c=window.scrollX,d=window.scrollY,p=!1;return window.addEventListener("scroll",()=>{p||(p=!0,setTimeout(()=>{const{scrollX:u,scrollY:f}=window,h=u-c,g=f-d;c=u,d=f,Ee?Ee.postMessage({type:"scroll",deltaX:h,deltaY:g}):requestAnimationFrame(ed.bind(null,lo,h,g)),p=!1},32))}),setInterval(()=>{wt.size&&requestAnimationFrame(ld)},32),t.appendChild(n),e},si=()=>globalThis.__REACT_SCAN_STOP__,ud=()=>{const e=document.querySelector("[data-react-scan]");e&&e.remove()},pd=e=>{if(Dn(e)&&q.options.value.showToolbar!==!1&&E.inspectState.value.kind==="focused"){const t=e,{selfTime:n}=et(e),r=ve(e.type),o=qe(t),i=E.reportData.get(o),s=(i==null?void 0:i.count)??0,l=(i==null?void 0:i.time)??0,c=[],d=E.changesListeners.get(qe(e));if(d!=null&&d.length){const u=va(e).map(v=>({type:1,name:v.name,value:v.value,prevValue:v.prevValue,unstable:!1})),f=Lc(e),g=Hc(e).map(v=>({name:v.name,type:4,value:v.value,contextType:v.contextType}));d.forEach(v=>{v({propsChanges:u,stateChanges:f,contextChanges:g})})}const p={count:s+1,time:l+n||0,renders:[],displayName:r,type:lt(e.type)||null,changes:c};E.reportData.set(o,p),Fr=!0}},Fr=!1,li,hd=()=>{clearInterval(li),li=setInterval(()=>{Fr&&(E.lastReportTime.value=Date.now(),Fr=!1)},50)},fd=e=>!ip.has(e.memoizedProps),md=e=>{if(si())return;let t,n=!1;const r=()=>{n||(t&&cancelAnimationFrame(t),t=requestAnimationFrame(()=>{n=!0;const i=dd();i&&document.documentElement.appendChild(i),e()}))},o=Vc("react-scan-devtools-0.1.0",{onCommitStart:()=>{var i,s;(s=(i=q.options.value).onCommitStart)==null||s.call(i)},onActive:()=>{si()||(r(),window.__REACT_SCAN_EXTENSION__||(globalThis.__REACT_SCAN__={ReactScanInternals:q}),hd(),Xc())},onError:()=>{},isValidFiber:fd,onRender:(i,s)=>{var p,u,f,h;Dn(i)&&((p=E.interactionListeningForRenders)==null||p.call(E,i,s));const l=(u=q.instrumentation)==null?void 0:u.isPaused.value,c=E.inspectState.value.kind==="inspect-off"||E.inspectState.value.kind==="uninitialized";l&&c||(l||od(i),q.options.value.log&&Yc(s),E.inspectState.value.kind==="focused"&&(eo.value=Date.now()),c||pd(i),(h=(f=q.options.value).onRender)==null||h.call(f,i,s))},onCommitFinish:()=>{var i,s;r(),(s=(i=q.options.value).onCommitFinish)==null||s.call(i)},onPostCommitFiberRoot(){r()},trackChanges:!1});q.instrumentation=o},gd=`*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*//*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box; /* 1 */
  border-width: 0; /* 2 */
  border-style: solid; /* 2 */
  border-color: #e5e7eb; /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
  -moz-tab-size: 4; /* 3 */
  -o-tab-size: 4;
     tab-size: 4; /* 3 */
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"; /* 4 */
  font-feature-settings: normal; /* 5 */
  font-variation-settings: normal; /* 6 */
  -webkit-tap-highlight-color: transparent; /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0; /* 1 */
  line-height: inherit; /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0; /* 1 */
  color: inherit; /* 2 */
  border-top-width: 1px; /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace; /* 1 */
  font-feature-settings: normal; /* 2 */
  font-variation-settings: normal; /* 3 */
  font-size: 1em; /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0; /* 1 */
  border-color: inherit; /* 2 */
  border-collapse: collapse; /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit; /* 1 */
  font-feature-settings: inherit; /* 1 */
  font-variation-settings: inherit; /* 1 */
  font-size: 100%; /* 1 */
  font-weight: inherit; /* 1 */
  line-height: inherit; /* 1 */
  letter-spacing: inherit; /* 1 */
  color: inherit; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button; /* 1 */
  background-color: transparent; /* 2 */
  background-image: none; /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield; /* 1 */
  outline-offset: -2px; /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button; /* 1 */
  font: inherit; /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/
dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1; /* 1 */
  color: #9ca3af; /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1; /* 1 */
  color: #9ca3af; /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/
:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block; /* 1 */
  vertical-align: middle; /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */
[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}
.\\!container {
  width: 100% !important;
}
.container {
  width: 100%;
}
@media (min-width: 640px) {

  .\\!container {
    max-width: 640px !important;
  }

  .container {
    max-width: 640px;
  }
}
@media (min-width: 768px) {

  .\\!container {
    max-width: 768px !important;
  }

  .container {
    max-width: 768px;
  }
}
@media (min-width: 1024px) {

  .\\!container {
    max-width: 1024px !important;
  }

  .container {
    max-width: 1024px;
  }
}
@media (min-width: 1280px) {

  .\\!container {
    max-width: 1280px !important;
  }

  .container {
    max-width: 1280px;
  }
}
@media (min-width: 1536px) {

  .\\!container {
    max-width: 1536px !important;
  }

  .container {
    max-width: 1536px;
  }
}
.pointer-events-none {
  pointer-events: none;
}
.pointer-events-auto {
  pointer-events: auto;
}
.visible {
  visibility: visible;
}
.static {
  position: static;
}
.fixed {
  position: fixed;
}
.absolute {
  position: absolute;
}
.relative {
  position: relative;
}
.sticky {
  position: sticky;
}
.inset-0 {
  inset: 0px;
}
.inset-x-1 {
  left: 4px;
  right: 4px;
}
.inset-y-0 {
  top: 0px;
  bottom: 0px;
}
.-right-1 {
  right: -4px;
}
.-right-2\\.5 {
  right: -10px;
}
.-top-1 {
  top: -4px;
}
.-top-2\\.5 {
  top: -10px;
}
.bottom-0 {
  bottom: 0px;
}
.bottom-4 {
  bottom: 16px;
}
.left-0 {
  left: 0px;
}
.left-3 {
  left: 12px;
}
.right-0 {
  right: 0px;
}
.right-0\\.5 {
  right: 2px;
}
.right-2 {
  right: 8px;
}
.right-4 {
  right: 16px;
}
.top-0 {
  top: 0px;
}
.top-0\\.5 {
  top: 2px;
}
.top-1\\/2 {
  top: 50%;
}
.top-2 {
  top: 8px;
}
.z-10 {
  z-index: 10;
}
.z-100 {
  z-index: 100;
}
.z-50 {
  z-index: 50;
}
.z-\\[124124124124\\] {
  z-index: 124124124124;
}
.z-\\[214748365\\] {
  z-index: 214748365;
}
.z-\\[214748367\\] {
  z-index: 214748367;
}
.m-\\[2px\\] {
  margin: 2px;
}
.mx-0\\.5 {
  margin-left: 2px;
  margin-right: 2px;
}
.\\!ml-0 {
  margin-left: 0px !important;
}
.mb-1\\.5 {
  margin-bottom: 6px;
}
.mb-2 {
  margin-bottom: 8px;
}
.mb-3 {
  margin-bottom: 12px;
}
.mb-4 {
  margin-bottom: 16px;
}
.mb-px {
  margin-bottom: 1px;
}
.ml-1 {
  margin-left: 4px;
}
.ml-1\\.5 {
  margin-left: 6px;
}
.ml-auto {
  margin-left: auto;
}
.mr-0\\.5 {
  margin-right: 2px;
}
.mr-1 {
  margin-right: 4px;
}
.mr-1\\.5 {
  margin-right: 6px;
}
.mr-16 {
  margin-right: 64px;
}
.mr-auto {
  margin-right: auto;
}
.mt-0\\.5 {
  margin-top: 2px;
}
.mt-1 {
  margin-top: 4px;
}
.mt-4 {
  margin-top: 16px;
}
.block {
  display: block;
}
.inline {
  display: inline;
}
.flex {
  display: flex;
}
.table {
  display: table;
}
.hidden {
  display: none;
}
.aspect-square {
  aspect-ratio: 1 / 1;
}
.h-1 {
  height: 4px;
}
.h-1\\.5 {
  height: 6px;
}
.h-10 {
  height: 40px;
}
.h-12 {
  height: 48px;
}
.h-4 {
  height: 16px;
}
.h-4\\/5 {
  height: 80%;
}
.h-6 {
  height: 24px;
}
.h-7 {
  height: 28px;
}
.h-8 {
  height: 32px;
}
.h-\\[150px\\] {
  height: 150px;
}
.h-\\[235px\\] {
  height: 235px;
}
.h-\\[28px\\] {
  height: 28px;
}
.h-\\[48px\\] {
  height: 48px;
}
.h-\\[50px\\] {
  height: 50px;
}
.h-\\[calc\\(100\\%-150px\\)\\] {
  height: calc(100% - 150px);
}
.h-\\[calc\\(100\\%-200px\\)\\] {
  height: calc(100% - 200px);
}
.h-\\[calc\\(100\\%-25px\\)\\] {
  height: calc(100% - 25px);
}
.h-\\[calc\\(100\\%-40px\\)\\] {
  height: calc(100% - 40px);
}
.h-\\[calc\\(100\\%-48px\\)\\] {
  height: calc(100% - 48px);
}
.h-fit {
  height: -moz-fit-content;
  height: fit-content;
}
.h-full {
  height: 100%;
}
.h-screen {
  height: 100vh;
}
.max-h-0 {
  max-height: 0px;
}
.max-h-40 {
  max-height: 160px;
}
.max-h-9 {
  max-height: 36px;
}
.min-h-9 {
  min-height: 36px;
}
.min-h-\\[48px\\] {
  min-height: 48px;
}
.min-h-fit {
  min-height: -moz-fit-content;
  min-height: fit-content;
}
.w-1 {
  width: 4px;
}
.w-1\\/2 {
  width: 50%;
}
.w-1\\/3 {
  width: 33.333333%;
}
.w-2\\/4 {
  width: 50%;
}
.w-3 {
  width: 12px;
}
.w-4 {
  width: 16px;
}
.w-4\\/5 {
  width: 80%;
}
.w-6 {
  width: 24px;
}
.w-80 {
  width: 320px;
}
.w-\\[20px\\] {
  width: 20px;
}
.w-\\[72px\\] {
  width: 72px;
}
.w-\\[90\\%\\] {
  width: 90%;
}
.w-\\[calc\\(100\\%-200px\\)\\] {
  width: calc(100% - 200px);
}
.w-fit {
  width: -moz-fit-content;
  width: fit-content;
}
.w-full {
  width: 100%;
}
.w-px {
  width: 1px;
}
.w-screen {
  width: 100vw;
}
.min-w-0 {
  min-width: 0px;
}
.min-w-\\[200px\\] {
  min-width: 200px;
}
.min-w-fit {
  min-width: -moz-fit-content;
  min-width: fit-content;
}
.max-w-md {
  max-width: 448px;
}
.flex-1 {
  flex: 1 1 0%;
}
.shrink-0 {
  flex-shrink: 0;
}
.grow {
  flex-grow: 1;
}
.-translate-y-1\\/2 {
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.-translate-y-\\[200\\%\\] {
  --tw-translate-y: -200%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.translate-y-0 {
  --tw-translate-y: 0px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.translate-y-1 {
  --tw-translate-y: 4px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.-rotate-90 {
  --tw-rotate: -90deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-0 {
  --tw-rotate: 0deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-180 {
  --tw-rotate: 180deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.rotate-90 {
  --tw-rotate: 90deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.scale-110 {
  --tw-scale-x: 1.1;
  --tw-scale-y: 1.1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
.transform {
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}
@keyframes fadeIn {

  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}
.animate-fade-in {
  animation: fadeIn ease-in forwards;
}
.cursor-default {
  cursor: default;
}
.cursor-e-resize {
  cursor: e-resize;
}
.cursor-ew-resize {
  cursor: ew-resize;
}
.cursor-move {
  cursor: move;
}
.cursor-nesw-resize {
  cursor: nesw-resize;
}
.cursor-ns-resize {
  cursor: ns-resize;
}
.cursor-nwse-resize {
  cursor: nwse-resize;
}
.cursor-pointer {
  cursor: pointer;
}
.cursor-w-resize {
  cursor: w-resize;
}
.select-none {
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}
.resize {
  resize: both;
}
.appearance-none {
  -webkit-appearance: none;
     -moz-appearance: none;
          appearance: none;
}
.flex-col {
  flex-direction: column;
}
.items-start {
  align-items: flex-start;
}
.items-end {
  align-items: flex-end;
}
.items-center {
  align-items: center;
}
.items-stretch {
  align-items: stretch;
}
.justify-start {
  justify-content: flex-start;
}
.justify-end {
  justify-content: flex-end;
}
.justify-center {
  justify-content: center;
}
.justify-between {
  justify-content: space-between;
}
.gap-0\\.5 {
  gap: 2px;
}
.gap-1 {
  gap: 4px;
}
.gap-1\\.5 {
  gap: 6px;
}
.gap-2 {
  gap: 8px;
}
.gap-4 {
  gap: 16px;
}
.gap-x-0\\.5 {
  -moz-column-gap: 2px;
       column-gap: 2px;
}
.gap-x-1 {
  -moz-column-gap: 4px;
       column-gap: 4px;
}
.gap-x-1\\.5 {
  -moz-column-gap: 6px;
       column-gap: 6px;
}
.gap-x-2 {
  -moz-column-gap: 8px;
       column-gap: 8px;
}
.gap-x-3 {
  -moz-column-gap: 12px;
       column-gap: 12px;
}
.gap-x-4 {
  -moz-column-gap: 16px;
       column-gap: 16px;
}
.gap-y-0\\.5 {
  row-gap: 2px;
}
.gap-y-1 {
  row-gap: 4px;
}
.gap-y-2 {
  row-gap: 8px;
}
.gap-y-4 {
  row-gap: 16px;
}
.space-y-1\\.5 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(6px * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(6px * var(--tw-space-y-reverse));
}
.divide-y > :not([hidden]) ~ :not([hidden]) {
  --tw-divide-y-reverse: 0;
  border-top-width: calc(1px * calc(1 - var(--tw-divide-y-reverse)));
  border-bottom-width: calc(1px * var(--tw-divide-y-reverse));
}
.divide-zinc-800 > :not([hidden]) ~ :not([hidden]) {
  --tw-divide-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-divide-opacity, 1));
}
.place-self-center {
  place-self: center;
}
.self-end {
  align-self: flex-end;
}
.overflow-auto {
  overflow: auto;
}
.overflow-hidden {
  overflow: hidden;
}
.\\!overflow-visible {
  overflow: visible !important;
}
.overflow-x-auto {
  overflow-x: auto;
}
.overflow-y-auto {
  overflow-y: auto;
}
.overflow-x-hidden {
  overflow-x: hidden;
}
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.whitespace-nowrap {
  white-space: nowrap;
}
.whitespace-pre-wrap {
  white-space: pre-wrap;
}
.text-wrap {
  text-wrap: wrap;
}
.break-words {
  overflow-wrap: break-word;
}
.break-all {
  word-break: break-all;
}
.rounded {
  border-radius: 4px;
}
.rounded-full {
  border-radius: 9999px;
}
.rounded-lg {
  border-radius: 8px;
}
.rounded-md {
  border-radius: 6px;
}
.rounded-sm {
  border-radius: 2px;
}
.rounded-l-md {
  border-top-left-radius: 6px;
  border-bottom-left-radius: 6px;
}
.rounded-l-sm {
  border-top-left-radius: 2px;
  border-bottom-left-radius: 2px;
}
.rounded-r-md {
  border-top-right-radius: 6px;
  border-bottom-right-radius: 6px;
}
.rounded-r-sm {
  border-top-right-radius: 2px;
  border-bottom-right-radius: 2px;
}
.rounded-t-lg {
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}
.rounded-t-sm {
  border-top-left-radius: 2px;
  border-top-right-radius: 2px;
}
.rounded-bl-lg {
  border-bottom-left-radius: 8px;
}
.rounded-br-lg {
  border-bottom-right-radius: 8px;
}
.rounded-tl-lg {
  border-top-left-radius: 8px;
}
.rounded-tr-lg {
  border-top-right-radius: 8px;
}
.border {
  border-width: 1px;
}
.border-4 {
  border-width: 4px;
}
.border-b {
  border-bottom-width: 1px;
}
.border-l {
  border-left-width: 1px;
}
.border-l-0 {
  border-left-width: 0px;
}
.border-l-1 {
  border-left-width: 1px;
}
.border-r {
  border-right-width: 1px;
}
.border-t {
  border-top-width: 1px;
}
.border-none {
  border-style: none;
}
.\\!border-red-500 {
  --tw-border-opacity: 1 !important;
  border-color: rgb(239 68 68 / var(--tw-border-opacity, 1)) !important;
}
.border-\\[\\#1e1e1e\\] {
  --tw-border-opacity: 1;
  border-color: rgb(30 30 30 / var(--tw-border-opacity, 1));
}
.border-\\[\\#222\\] {
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
}
.border-\\[\\#27272A\\] {
  --tw-border-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));
}
.border-\\[\\#333\\] {
  --tw-border-opacity: 1;
  border-color: rgb(51 51 51 / var(--tw-border-opacity, 1));
}
.border-transparent {
  border-color: transparent;
}
.border-zinc-800 {
  --tw-border-opacity: 1;
  border-color: rgb(39 39 42 / var(--tw-border-opacity, 1));
}
.bg-\\[\\#0A0A0A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(10 10 10 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#141414\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(20 20 20 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#18181B\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#18181B\\]\\/50 {
  background-color: rgb(24 24 27 / 0.5);
}
.bg-\\[\\#1D3A66\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(29 58 102 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1E1E1E\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(30 30 30 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1a2a1a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(26 42 26 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#1e1e1e\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(30 30 30 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#214379d4\\] {
  background-color: #214379d4;
}
.bg-\\[\\#27272A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#2a1515\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(42 21 21 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#412162\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(65 33 98 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#44444a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(68 68 74 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#4b4b4b\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(75 75 75 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#5f3f9a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(95 63 154 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#5f3f9a\\]\\/40 {
  background-color: rgb(95 63 154 / 0.4);
}
.bg-\\[\\#6a369e\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(106 54 158 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#7521c8\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(117 33 200 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#8e61e3\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(142 97 227 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#EFD81A\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(239 216 26 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#b77116\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(183 113 22 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#b94040\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(185 64 64 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#d36cff\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(211 108 255 / var(--tw-bg-opacity, 1));
}
.bg-\\[\\#efd81a6b\\] {
  background-color: #efd81a6b;
}
.bg-black {
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}
.bg-black\\/40 {
  background-color: rgb(0 0 0 / 0.4);
}
.bg-gray-200 {
  --tw-bg-opacity: 1;
  background-color: rgb(229 231 235 / var(--tw-bg-opacity, 1));
}
.bg-green-500\\/50 {
  background-color: rgb(34 197 94 / 0.5);
}
.bg-green-500\\/60 {
  background-color: rgb(34 197 94 / 0.6);
}
.bg-neutral-700 {
  --tw-bg-opacity: 1;
  background-color: rgb(64 64 64 / var(--tw-bg-opacity, 1));
}
.bg-purple-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(168 85 247 / var(--tw-bg-opacity, 1));
}
.bg-purple-500\\/90 {
  background-color: rgb(168 85 247 / 0.9);
}
.bg-purple-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(107 33 168 / var(--tw-bg-opacity, 1));
}
.bg-red-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(239 68 68 / var(--tw-bg-opacity, 1));
}
.bg-red-500\\/90 {
  background-color: rgb(239 68 68 / 0.9);
}
.bg-red-950\\/50 {
  background-color: rgb(69 10 10 / 0.5);
}
.bg-transparent {
  background-color: transparent;
}
.bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}
.bg-yellow-300 {
  --tw-bg-opacity: 1;
  background-color: rgb(253 224 71 / var(--tw-bg-opacity, 1));
}
.bg-zinc-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(39 39 42 / var(--tw-bg-opacity, 1));
}
.bg-zinc-900\\/30 {
  background-color: rgb(24 24 27 / 0.3);
}
.bg-zinc-900\\/50 {
  background-color: rgb(24 24 27 / 0.5);
}
.p-0 {
  padding: 0px;
}
.p-1 {
  padding: 4px;
}
.p-2 {
  padding: 8px;
}
.p-3 {
  padding: 12px;
}
.p-4 {
  padding: 16px;
}
.p-5 {
  padding: 20px;
}
.p-6 {
  padding: 24px;
}
.px-1 {
  padding-left: 4px;
  padding-right: 4px;
}
.px-1\\.5 {
  padding-left: 6px;
  padding-right: 6px;
}
.px-2 {
  padding-left: 8px;
  padding-right: 8px;
}
.px-2\\.5 {
  padding-left: 10px;
  padding-right: 10px;
}
.px-3 {
  padding-left: 12px;
  padding-right: 12px;
}
.px-4 {
  padding-left: 16px;
  padding-right: 16px;
}
.py-0\\.5 {
  padding-top: 2px;
  padding-bottom: 2px;
}
.py-1 {
  padding-top: 4px;
  padding-bottom: 4px;
}
.py-1\\.5 {
  padding-top: 6px;
  padding-bottom: 6px;
}
.py-2 {
  padding-top: 8px;
  padding-bottom: 8px;
}
.py-3 {
  padding-top: 12px;
  padding-bottom: 12px;
}
.py-4 {
  padding-top: 16px;
  padding-bottom: 16px;
}
.py-\\[1px\\] {
  padding-top: 1px;
  padding-bottom: 1px;
}
.py-\\[3px\\] {
  padding-top: 3px;
  padding-bottom: 3px;
}
.py-\\[5px\\] {
  padding-top: 5px;
  padding-bottom: 5px;
}
.pb-2 {
  padding-bottom: 8px;
}
.pl-1 {
  padding-left: 4px;
}
.pl-2 {
  padding-left: 8px;
}
.pl-2\\.5 {
  padding-left: 10px;
}
.pl-3 {
  padding-left: 12px;
}
.pl-5 {
  padding-left: 20px;
}
.pl-6 {
  padding-left: 24px;
}
.pr-1 {
  padding-right: 4px;
}
.pr-1\\.5 {
  padding-right: 6px;
}
.pr-2 {
  padding-right: 8px;
}
.pr-2\\.5 {
  padding-right: 10px;
}
.pt-0 {
  padding-top: 0px;
}
.pt-2 {
  padding-top: 8px;
}
.pt-5 {
  padding-top: 20px;
}
.text-left {
  text-align: left;
}
.font-mono {
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;
}
.text-\\[10px\\] {
  font-size: 10px;
}
.text-\\[11px\\] {
  font-size: 11px;
}
.text-\\[13px\\] {
  font-size: 13px;
}
.text-\\[14px\\] {
  font-size: 14px;
}
.text-\\[17px\\] {
  font-size: 17px;
}
.text-\\[8px\\] {
  font-size: 8px;
}
.text-sm {
  font-size: 14px;
  line-height: 20px;
}
.text-xs {
  font-size: 12px;
  line-height: 16px;
}
.font-bold {
  font-weight: 700;
}
.font-medium {
  font-weight: 500;
}
.font-semibold {
  font-weight: 600;
}
.uppercase {
  text-transform: uppercase;
}
.lowercase {
  text-transform: lowercase;
}
.capitalize {
  text-transform: capitalize;
}
.italic {
  font-style: italic;
}
.leading-6 {
  line-height: 24px;
}
.leading-none {
  line-height: 1;
}
.tracking-wide {
  letter-spacing: 0.025em;
}
.text-\\[\\#4ade80\\] {
  --tw-text-opacity: 1;
  color: rgb(74 222 128 / var(--tw-text-opacity, 1));
}
.text-\\[\\#5a5a5a\\] {
  --tw-text-opacity: 1;
  color: rgb(90 90 90 / var(--tw-text-opacity, 1));
}
.text-\\[\\#65656D\\] {
  --tw-text-opacity: 1;
  color: rgb(101 101 109 / var(--tw-text-opacity, 1));
}
.text-\\[\\#666\\] {
  --tw-text-opacity: 1;
  color: rgb(102 102 102 / var(--tw-text-opacity, 1));
}
.text-\\[\\#6E6E77\\] {
  --tw-text-opacity: 1;
  color: rgb(110 110 119 / var(--tw-text-opacity, 1));
}
.text-\\[\\#6F6F78\\] {
  --tw-text-opacity: 1;
  color: rgb(111 111 120 / var(--tw-text-opacity, 1));
}
.text-\\[\\#7346a0\\] {
  --tw-text-opacity: 1;
  color: rgb(115 70 160 / var(--tw-text-opacity, 1));
}
.text-\\[\\#737373\\] {
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}
.text-\\[\\#888\\] {
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
}
.text-\\[\\#8E61E3\\] {
  --tw-text-opacity: 1;
  color: rgb(142 97 227 / var(--tw-text-opacity, 1));
}
.text-\\[\\#999\\] {
  --tw-text-opacity: 1;
  color: rgb(153 153 153 / var(--tw-text-opacity, 1));
}
.text-\\[\\#A1A1AA\\] {
  --tw-text-opacity: 1;
  color: rgb(161 161 170 / var(--tw-text-opacity, 1));
}
.text-\\[\\#A855F7\\] {
  --tw-text-opacity: 1;
  color: rgb(168 85 247 / var(--tw-text-opacity, 1));
}
.text-\\[\\#E4E4E7\\] {
  --tw-text-opacity: 1;
  color: rgb(228 228 231 / var(--tw-text-opacity, 1));
}
.text-\\[\\#d36cff\\] {
  --tw-text-opacity: 1;
  color: rgb(211 108 255 / var(--tw-text-opacity, 1));
}
.text-\\[\\#f87171\\] {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}
.text-black {
  --tw-text-opacity: 1;
  color: rgb(0 0 0 / var(--tw-text-opacity, 1));
}
.text-gray-100 {
  --tw-text-opacity: 1;
  color: rgb(243 244 246 / var(--tw-text-opacity, 1));
}
.text-gray-300 {
  --tw-text-opacity: 1;
  color: rgb(209 213 219 / var(--tw-text-opacity, 1));
}
.text-gray-400 {
  --tw-text-opacity: 1;
  color: rgb(156 163 175 / var(--tw-text-opacity, 1));
}
.text-gray-500 {
  --tw-text-opacity: 1;
  color: rgb(107 114 128 / var(--tw-text-opacity, 1));
}
.text-green-500 {
  --tw-text-opacity: 1;
  color: rgb(34 197 94 / var(--tw-text-opacity, 1));
}
.text-neutral-300 {
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
}
.text-neutral-400 {
  --tw-text-opacity: 1;
  color: rgb(163 163 163 / var(--tw-text-opacity, 1));
}
.text-neutral-500 {
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}
.text-purple-400 {
  --tw-text-opacity: 1;
  color: rgb(192 132 252 / var(--tw-text-opacity, 1));
}
.text-red-300 {
  --tw-text-opacity: 1;
  color: rgb(252 165 165 / var(--tw-text-opacity, 1));
}
.text-red-400 {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}
.text-red-500 {
  --tw-text-opacity: 1;
  color: rgb(239 68 68 / var(--tw-text-opacity, 1));
}
.text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}
.text-white\\/30 {
  color: rgb(255 255 255 / 0.3);
}
.text-white\\/70 {
  color: rgb(255 255 255 / 0.7);
}
.text-yellow-300 {
  --tw-text-opacity: 1;
  color: rgb(253 224 71 / var(--tw-text-opacity, 1));
}
.text-yellow-500 {
  --tw-text-opacity: 1;
  color: rgb(234 179 8 / var(--tw-text-opacity, 1));
}
.text-zinc-200 {
  --tw-text-opacity: 1;
  color: rgb(228 228 231 / var(--tw-text-opacity, 1));
}
.text-zinc-400 {
  --tw-text-opacity: 1;
  color: rgb(161 161 170 / var(--tw-text-opacity, 1));
}
.text-zinc-500 {
  --tw-text-opacity: 1;
  color: rgb(113 113 122 / var(--tw-text-opacity, 1));
}
.text-zinc-600 {
  --tw-text-opacity: 1;
  color: rgb(82 82 91 / var(--tw-text-opacity, 1));
}
.opacity-0 {
  opacity: 0;
}
.opacity-100 {
  opacity: 1;
}
.opacity-50 {
  opacity: 0.5;
}
.shadow-lg {
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}
.outline {
  outline-style: solid;
}
.ring-1 {
  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
}
.ring-white\\/\\[0\\.08\\] {
  --tw-ring-color: rgb(255 255 255 / 0.08);
}
.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
.\\!filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow) !important;
}
.filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
.backdrop-blur-sm {
  --tw-backdrop-blur: blur(4px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}
.transition {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, -webkit-backdrop-filter;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[border-radius\\] {
  transition-property: border-radius;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[color\\2c transform\\] {
  transition-property: color,transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[max-height\\] {
  transition-property: max-height;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-\\[opacity\\] {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-none {
  transition-property: none;
}
.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.transition-transform {
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.delay-0 {
  transition-delay: 0s;
}
.delay-150 {
  transition-delay: 150ms;
}
.delay-300 {
  transition-delay: 300ms;
}
.\\!duration-0 {
  transition-duration: 0s !important;
}
.duration-0 {
  transition-duration: 0s;
}
.duration-200 {
  transition-duration: 200ms;
}
.duration-300 {
  transition-duration: 300ms;
}
.ease-\\[cubic-bezier\\(0\\.23\\2c 1\\2c 0\\.32\\2c 1\\)\\] {
  transition-timing-function: cubic-bezier(0.23,1,0.32,1);
}
.ease-\\[cubic-bezier\\(0\\.25\\2c 0\\.1\\2c 0\\.25\\2c 1\\)\\] {
  transition-timing-function: cubic-bezier(0.25,0.1,0.25,1);
}
.ease-in-out {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.ease-out {
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}
.will-change-transform {
  will-change: transform;
}
.animation-duration-300 {
  animation-duration: .3s;
}
.animation-delay-300 {
  animation-delay: .3s;
}
.\\[touch-action\\:none\\] {
  touch-action: none;
}

* {
  outline: none !important;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  backface-visibility: hidden;

  /* WebKit (Chrome, Safari, Edge) specific scrollbar styles */
  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    border-radius: 10px;
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.3);
  }

  &::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.4);
  }

  &::-webkit-scrollbar-corner {
    background: transparent;
  }
}

@-moz-document url-prefix() {
  * {
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.4) transparent;
    scrollbar-width: 6px;
  }
}

button:hover {
  background-image: none;
}

button {
  outline: 2px solid transparent;
  outline-offset: 2px;
  border-style: none;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  transition-timing-function: linear;
  cursor: pointer;
}

input {
  border-style: none;
  background-color: transparent;
  background-image: none;
  outline: 2px solid transparent;
  outline-offset: 2px;
}

input::-moz-placeholder {
  font-size: 12px;
  line-height: 16px;
  font-style: italic;
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}

input::placeholder {
  font-size: 12px;
  line-height: 16px;
  font-style: italic;
  --tw-text-opacity: 1;
  color: rgb(115 115 115 / var(--tw-text-opacity, 1));
}

input:-moz-placeholder-shown {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

input:placeholder-shown {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

svg {
  height: auto;
  width: auto;
  pointer-events: none;
}

/*
  Using CSS content with data attributes is more performant than:
  1. React re-renders with JSX text content
  2. Direct DOM manipulation methods:
     - element.textContent (creates/updates text nodes, triggers repaint)
     - element.innerText (triggers reflow by computing styles & layout)
     - element.innerHTML (heavy parsing, triggers reflow, security risks)
  3. Multiple data attributes with complex CSS concatenation

  This approach:
  - Avoids React reconciliation
  - Uses browser's native CSS engine (optimized content updates)
  - Minimizes main thread work
  - Reduces DOM operations
  - Avoids forced reflows (layout recalculation)
  - Only triggers necessary repaints
  - Keeps pseudo-element updates in render layer
*/
.with-data-text {
  overflow: hidden;
  &::before {
    content: attr(data-text);
  }
  &::before {
    display: block;
  }
  &::before {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

#react-scan-toolbar {
  position: fixed;
  left: 0px;
  top: 0px;
  display: flex;
  flex-direction: column;
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;
  font-size: 13px;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  cursor: move;
  opacity: 0;
  z-index: 2147483678;
}

@keyframes fadeIn {

  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

#react-scan-toolbar {
  animation: fadeIn ease-in forwards;
  animation-duration: .3s;
  animation-delay: .3s;
  --tw-shadow: 0 4px 12px rgba(0,0,0,0.2);
  --tw-shadow-colored: 0 4px 12px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
  place-self: start;

  /* [CURSOR GENERATED] Anti-blur fixes:
   * We removed will-change-transform and replaced it with these properties
   * because will-change was causing stacking context issues and inconsistent
   * text rendering. The new properties work together to force proper
   * GPU acceleration without z-index side effects:
   */
  transform: translate3d(
    0,
    0,
    0
  ); /* Forces GPU acceleration without causing stacking issues */
  backface-visibility: hidden; /* Prevents blurry text during transforms */
  perspective: 1000; /* Creates proper 3D context for crisp text */ /* Ensures consistent text rendering across browsers */
  transform-style: preserve-3d;
}

.button {
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  &:active {
    background: rgba(255, 255, 255, 0.15);
  }
}

.resize-line-wrapper {
  position: absolute;
  overflow: hidden;
}

.resize-line {
  position: absolute;
  inset: 0px;
  overflow: hidden;
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  svg {
    position: absolute;
  }

  svg {
    top: 50%;
  }

  svg {
    left: 50%;
  }

  svg {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-right,
.resize-left {
  top: 0px;
  bottom: 0px;
  width: 24px;
  cursor: ew-resize;

  .resize-line-wrapper {
    top: 0px;
    bottom: 0px;
  }

  .resize-line-wrapper {
    width: 50%;
  }

  &:hover {
    .resize-line {
      --tw-translate-x: 0px;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }
}
.resize-right {
  right: 0px;
  --tw-translate-x: 50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    right: 0px;
  }
  .resize-line {
    border-top-right-radius: 8px;
    border-bottom-right-radius: 8px;
  }
  .resize-line {
    --tw-translate-x: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-left {
  left: 0px;
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    left: 0px;
  }
  .resize-line {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
  }
  .resize-line {
    --tw-translate-x: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-top,
.resize-bottom {
  left: 0px;
  right: 0px;
  height: 24px;
  cursor: ns-resize;

  .resize-line-wrapper {
    left: 0px;
    right: 0px;
  }

  .resize-line-wrapper {
    height: 50%;
  }

  &:hover {
    .resize-line {
      --tw-translate-y: 0px;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }
}
.resize-top {
  top: 0px;
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    top: 0px;
  }
  .resize-line {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }
  .resize-line {
    --tw-translate-y: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.resize-bottom {
  bottom: 0px;
  --tw-translate-y: 50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));

  .resize-line-wrapper {
    bottom: 0px;
  }
  .resize-line {
    border-bottom-right-radius: 8px;
    border-bottom-left-radius: 8px;
  }
  .resize-line {
    --tw-translate-y: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-header {
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 12px;
  padding-right: 8px;
  min-height: 36px;
  border-bottom-width: 1px;
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
  overflow: hidden;
  white-space: nowrap;
}

.react-scan-replay-button,
.react-scan-close-button {
  display: flex;
  align-items: center;
  padding: 4px;
  min-width: -moz-fit-content;
  min-width: fit-content;
  border-radius: 4px;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.react-scan-replay-button {
  position: relative;
  overflow: hidden;
  background-color: rgb(168 85 247 / 0.5) !important;

  &:hover {
    background-color: rgb(168 85 247 / 0.25);
  }

  &.disabled {
    opacity: 0.5;
  }

  &.disabled {
    pointer-events: none;
  }

  &:before {
    content: "";
  }

  &:before {
    position: absolute;
  }

  &:before {
    inset: 0px;
  }

  &:before {
    --tw-translate-x: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &:before {
    animation: shimmer 2s infinite;
    background: linear-gradient(
      to right,
      transparent,
      rgba(142, 97, 227, 0.3),
      transparent
    );
  }
}

.react-scan-close-button {
  background-color: rgb(255 255 255 / 0.1);

  &:hover {
    background-color: rgb(255 255 255 / 0.15);
  }
}

@keyframes shimmer {
  100% {
    --tw-translate-x: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-section-header {
  position: sticky;
  z-index: 100;
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 12px;
  padding-right: 12px;
  height: 28px;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
  border-bottom-width: 1px;
  --tw-border-opacity: 1;
  border-color: rgb(34 34 34 / var(--tw-border-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(10 10 10 / var(--tw-bg-opacity, 1));
}

.react-scan-section {
  display: flex;
  flex-direction: column;
  padding-left: 8px;
  padding-right: 8px;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));
}

.react-scan-section::before {
  --tw-text-opacity: 1;
  color: rgb(107 114 128 / var(--tw-text-opacity, 1));
  --tw-content: attr(data-section);
  content: var(--tw-content);
}

.react-scan-section {
  font-size: 12px;
  line-height: 16px;

  > .react-scan-property {
    margin-left: -14px;
  }
}

.react-scan-property {
  position: relative;
  display: flex;
  flex-direction: column;
  padding-left: 32px;
  border-left-width: 1px;
  border-color: transparent;
  overflow: hidden;
}

.react-scan-property-content {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  min-height: 28px;
  max-width: 100%;
  overflow: hidden;
}

.react-scan-string {
  color: #9ecbff;
}

.react-scan-number {
  color: #79c7ff;
}

.react-scan-boolean {
  color: #56b6c2;
}

.react-scan-key {
  width: -moz-fit-content;
  width: fit-content;
  max-width: 240px;
  white-space: nowrap;
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.react-scan-input {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}

@keyframes blink {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.react-scan-arrow {
  position: absolute;
  top: 0px;
  left: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  height: 28px;
  width: 24px;
  --tw-translate-x: -100%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  z-index: 10;

  > svg {
    transition-property: transform;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
}

.react-scan-expandable {
  display: grid;
  grid-template-rows: 0fr;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 75ms;

  &.react-scan-expanded {
    grid-template-rows: 1fr;
  }

  &.react-scan-expanded {
    transition-duration: 100ms;
  }
}

.react-scan-nested {
  position: relative;
  overflow: hidden;

  &:before {
    content: "";
  }

  &:before {
    position: absolute;
  }

  &:before {
    top: 0px;
  }

  &:before {
    left: 0px;
  }

  &:before {
    height: 100%;
  }

  &:before {
    width: 1px;
  }

  &:before {
    background-color: rgb(107 114 128 / 0.3);
  }
}

.react-scan-settings {
  position: absolute;
  inset: 0px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 8px;
  padding-bottom: 8px;
  padding-left: 16px;
  padding-right: 16px;
  --tw-text-opacity: 1;
  color: rgb(136 136 136 / var(--tw-text-opacity, 1));

  > div {
    display: flex;
  }

  > div {
    align-items: center;
  }

  > div {
    justify-content: space-between;
  }

  > div {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }
}

.react-scan-preview-line {
  position: relative;
  display: flex;
  min-height: 28px;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
}

.react-scan-flash-overlay {
  position: absolute;
  inset: 0px;
  opacity: 0;
  z-index: 50;
  pointer-events: none;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
  mix-blend-mode: multiply;
  background-color: rgb(168 85 247 / 0.9);
}

.react-scan-toggle {
  position: relative;
  display: inline-flex;
  height: 24px;
  width: 40px;

  input {
    position: absolute;
  }

  input {
    inset: 0px;
  }

  input {
    z-index: 20;
  }

  input {
    opacity: 0;
  }

  input {
    cursor: pointer;
  }

  input {
    height: 100%;
  }

  input {
    width: 100%;
  }

  input:checked {
    + div {
      --tw-bg-opacity: 1;
      background-color: rgb(95 63 154 / var(--tw-bg-opacity, 1));
    }
    + div {

      &::before {
        --tw-translate-x: 100%;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
      }

      &::before {
        left: auto;
      }

      &::before {
        --tw-border-opacity: 1;
        border-color: rgb(95 63 154 / var(--tw-border-opacity, 1));
      }
    }
  }

  > div {
    position: absolute;
  }

  > div {
    inset: 4px;
  }

  > div {
    --tw-bg-opacity: 1;
    background-color: rgb(64 64 64 / var(--tw-bg-opacity, 1));
  }

  > div {
    border-radius: 9999px;
  }

  > div {
    pointer-events: none;
  }

  > div {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }

  > div {

    &:before {
      --tw-content: '';
      content: var(--tw-content);
    }

    &:before {
      position: absolute;
    }

    &:before {
      top: 50%;
    }

    &:before {
      left: 0px;
    }

    &:before {
      --tw-translate-y: -50%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }

    &:before {
      height: 16px;
    }

    &:before {
      width: 16px;
    }

    &:before {
      --tw-bg-opacity: 1;
      background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
    }

    &:before {
      border-width: 2px;
    }

    &:before {
      --tw-border-opacity: 1;
      border-color: rgb(64 64 64 / var(--tw-border-opacity, 1));
    }

    &:before {
      border-radius: 9999px;
    }

    &:before {
      --tw-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);
      box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
    }

    &:before {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }

    &:before {
      transition-duration: 300ms;
    }
  }
}

.react-scan-flash-active {
  opacity: 0.4;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;
}

.react-scan-inspector-overlay {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;

  &.fade-out {
    opacity: 0;
  }

  &.fade-in {
    opacity: 1;
  }
}

.react-scan-what-changed {
  ul {
    list-style-type: disc;
  }
  ul {
    padding-left: 16px;
  }

  li {
    white-space: nowrap;
  }

  li {
    > div {
      display: flex;
    }
    > div {
      align-items: center;
    }
    > div {
      justify-content: space-between;
    }
    > div {
      -moz-column-gap: 8px;
           column-gap: 8px;
    }
  }
}

.count-badge {
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding-left: 6px;
  padding-right: 6px;
  padding-top: 2px;
  padding-bottom: 2px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  --tw-numeric-spacing: tabular-nums;
  font-variant-numeric: var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction);
  --tw-text-opacity: 1;
  color: rgb(168 85 247 / var(--tw-text-opacity, 1));
  background-color: rgb(168 85 247 / 0.1);
  transform-origin: center;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-delay: 150ms;
  transition-duration: 300ms;
}

@keyframes countFlash {

  0% {
    background-color: rgba(168, 85, 247, 0.3);
    transform: scale(1.05);
  }

  100% {
    background-color: rgba(168, 85, 247, 0.1);
    transform: scale(1);
  }
}

.count-flash {
  animation: countFlash .3s ease-out forwards;
}

@keyframes countFlashShake {

  0% {
    transform: translateX(0);
  }

  25% {
    transform: translateX(-5px);
  }

  50% {
    transform: translateX(5px) scale(1.1);
  }

  75% {
    transform: translateX(-5px);
  }

  100% {
    transform: translateX(0);
  }
}

.count-flash-white {
  animation: countFlashShake .3s ease-out forwards;
  transition-delay: 500ms !important;
}

.change-scope {
  display: flex;
  align-items: center;
  -moz-column-gap: 4px;
       column-gap: 4px;
  --tw-text-opacity: 1;
  color: rgb(102 102 102 / var(--tw-text-opacity, 1));
  font-size: 12px;
  line-height: 16px;
  font-family: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;

  > div {
    padding-left: 6px;
    padding-right: 6px;
  }

  > div {
    padding-top: 2px;
    padding-bottom: 2px;
  }

  > div {
    transform-origin: center;
  }

  > div {
    border-radius: 4px;
  }

  > div {
    font-size: 12px;
    line-height: 16px;
  }

  > div {
    font-weight: 500;
  }

  > div {
    --tw-numeric-spacing: tabular-nums;
    font-variant-numeric: var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction);
  }

  > div {
    transform-origin: center;
  }

  > div {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > div {
    transition-delay: 150ms;
  }

  > div {
    transition-duration: 300ms;
  }

  > div {

    &[data-flash="true"] {
      background-color: rgb(168 85 247 / 0.1);
    }

    &[data-flash="true"] {
      --tw-text-opacity: 1;
      color: rgb(168 85 247 / var(--tw-text-opacity, 1));
    }
  }
}

.react-scan-slider {
  position: relative;
  min-height: 24px;

  > input {
    position: absolute;
  }

  > input {
    inset: 0px;
  }

  > input {
    opacity: 0;
  }

  &:before {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:before {
    position: absolute;
  }

  &:before {
    left: 0px;
    right: 0px;
  }

  &:before {
    top: 50%;
  }

  &:before {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &:before {
    height: 6px;
  }

  &:before {
    background-color: rgb(142 97 227 / 0.4);
  }

  &:before {
    border-radius: 8px;
  }

  &:before {
    pointer-events: none;
  }

  &:after {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:after {
    position: absolute;
  }

  &:after {
    left: 0px;
    right: 0px;
  }

  &:after {
    top: -8px;
    bottom: -8px;
  }

  &:after {
    z-index: -10;
  }

  span {
    position: absolute;
  }

  span {
    left: 0px;
  }

  span {
    top: 50%;
  }

  span {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  span {
    height: 10px;
  }

  span {
    width: 10px;
  }

  span {
    border-radius: 8px;
  }

  span {
    --tw-bg-opacity: 1;
    background-color: rgb(142 97 227 / var(--tw-bg-opacity, 1));
  }

  span {
    pointer-events: none;
  }

  span {
    transition-property: transform;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  span {
    transition-duration: 75ms;
  }
}

.resize-v-line {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 4px;
  max-width: 4px;
  height: 100%;
  width: 100%;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  &:hover,
  &:active {
    > span {
      --tw-bg-opacity: 1;
      background-color: rgb(34 34 34 / var(--tw-bg-opacity, 1));
    }

    svg {
      opacity: 1;
    }
  }

  &::before {
    --tw-content: "";
    content: var(--tw-content);
  }

  &::before {
    position: absolute;
  }

  &::before {
    inset: 0px;
  }

  &::before {
    left: 50%;
  }

  &::before {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &::before {
    width: 1px;
  }

  &::before {
    --tw-bg-opacity: 1;
    background-color: rgb(34 34 34 / var(--tw-bg-opacity, 1));
  }

  &::before {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  > span {
    position: absolute;
  }

  > span {
    left: 50%;
  }

  > span {
    top: 50%;
  }

  > span {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  > span {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  > span {
    height: 18px;
  }

  > span {
    width: 6px;
  }

  > span {
    border-radius: 4px;
  }

  > span {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  svg {
    position: absolute;
  }

  svg {
    left: 50%;
  }

  svg {
    top: 50%;
  }

  svg {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-rotate: 90deg;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  svg {
    --tw-text-opacity: 1;
    color: rgb(163 163 163 / var(--tw-text-opacity, 1));
  }

  svg {
    opacity: 0;
  }

  svg {
    transition-property: opacity;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }

  svg {
    z-index: 50;
  }
}

.tree-node-search-highlight {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  span {
    padding-top: 1px;
    padding-bottom: 1px;
  }

  span {
    border-radius: 2px;
  }

  span {
    --tw-bg-opacity: 1;
    background-color: rgb(253 224 71 / var(--tw-bg-opacity, 1));
  }

  span {
    font-weight: 500;
  }

  span {
    --tw-text-opacity: 1;
    color: rgb(0 0 0 / var(--tw-text-opacity, 1));
  }

  .single {
    margin-right: 1px;
  }

  .single {
    padding-left: 2px;
    padding-right: 2px;
  }

  .regex {
    padding-left: 2px;
    padding-right: 2px;
  }

  .start {
    margin-left: 1px;
  }

  .start {
    border-top-left-radius: 2px;
    border-bottom-left-radius: 2px;
  }

  .end {
    margin-right: 1px;
  }

  .end {
    border-top-right-radius: 2px;
    border-bottom-right-radius: 2px;
  }

  .middle {
    margin-left: 1px;
    margin-right: 1px;
  }

  .middle {
    border-radius: 2px;
  }
}

.react-scan-toolbar-notification {
  position: absolute;
  left: 0px;
  right: 0px;
  display: flex;
  align-items: center;
  -moz-column-gap: 8px;
       column-gap: 8px;
  padding: 4px;
  padding-left: 8px;
  font-size: 10px;
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
  background-color: rgb(0 0 0 / 0.9);
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;

  &:before {
    --tw-content: '';
    content: var(--tw-content);
  }

  &:before {
    position: absolute;
  }

  &:before {
    left: 0px;
    right: 0px;
  }

  &:before {
    --tw-bg-opacity: 1;
    background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
  }

  &:before {
    height: 8px;
  }

  &.position-top {
    top: 100%;
  }

  &.position-top {
    --tw-translate-y: -100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &.position-top {
    border-bottom-right-radius: 8px;
    border-bottom-left-radius: 8px;
  }

  &.position-top {

    &::before {
      top: 0px;
    }

    &::before {
      --tw-translate-y: -100%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }

  &.position-bottom {
    bottom: 100%;
  }

  &.position-bottom {
    --tw-translate-y: 100%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  &.position-bottom {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }

  &.position-bottom {

    &::before {
      bottom: 0px;
    }

    &::before {
      --tw-translate-y: 100%;
      transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }
  }

  &.is-open {
    --tw-translate-y: 0px;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-header-item {
  position: absolute;
  inset: 0px;
  --tw-translate-y: -200%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 300ms;

  &.is-visible {
    --tw-translate-y: 0px;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }
}

.react-scan-components-tree:has(.resize-v-line:hover, .resize-v-line:active)
  .tree {
  overflow: hidden;
}

.react-scan-expandable {
  display: grid;
  grid-template-rows: 0fr;
  overflow: hidden;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 75ms;
  transition-timing-function: ease-out;

  > * {
    min-height: 0;
  }

  &.react-scan-expanded {
    grid-template-rows: 1fr;
    transition-duration: 100ms;
  }
}

.after\\:absolute::after {
  content: var(--tw-content);
  position: absolute;
}

.after\\:inset-0::after {
  content: var(--tw-content);
  inset: 0px;
}

.after\\:left-1\\/2::after {
  content: var(--tw-content);
  left: 50%;
}

.after\\:top-\\[100\\%\\]::after {
  content: var(--tw-content);
  top: 100%;
}

.after\\:h-\\[6px\\]::after {
  content: var(--tw-content);
  height: 6px;
}

.after\\:w-\\[10px\\]::after {
  content: var(--tw-content);
  width: 10px;
}

.after\\:-translate-x-1\\/2::after {
  content: var(--tw-content);
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

@keyframes fadeOut {

  0% {
    content: var(--tw-content);
    opacity: 1;
  }

  100% {
    content: var(--tw-content);
    opacity: 0;
  }
}

.after\\:animate-\\[fadeOut_1s_ease-out_forwards\\]::after {
  content: var(--tw-content);
  animation: fadeOut 1s ease-out forwards;
}

.after\\:border-l-\\[5px\\]::after {
  content: var(--tw-content);
  border-left-width: 5px;
}

.after\\:border-r-\\[5px\\]::after {
  content: var(--tw-content);
  border-right-width: 5px;
}

.after\\:border-t-\\[6px\\]::after {
  content: var(--tw-content);
  border-top-width: 6px;
}

.after\\:border-l-transparent::after {
  content: var(--tw-content);
  border-left-color: transparent;
}

.after\\:border-r-transparent::after {
  content: var(--tw-content);
  border-right-color: transparent;
}

.after\\:border-t-white::after {
  content: var(--tw-content);
  --tw-border-opacity: 1;
  border-top-color: rgb(255 255 255 / var(--tw-border-opacity, 1));
}

.after\\:bg-purple-500\\/30::after {
  content: var(--tw-content);
  background-color: rgb(168 85 247 / 0.3);
}

.after\\:content-\\[\\"\\"\\]::after {
  --tw-content: "";
  content: var(--tw-content);
}

.focus-within\\:border-\\[\\#454545\\]:focus-within {
  --tw-border-opacity: 1;
  border-color: rgb(69 69 69 / var(--tw-border-opacity, 1));
}

.hover\\:bg-\\[\\#0f0f0f\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(15 15 15 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#18181B\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(24 24 27 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#34343b\\]:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(52 52 59 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-\\[\\#5f3f9a\\]\\/20:hover {
  background-color: rgb(95 63 154 / 0.2);
}

.hover\\:bg-\\[\\#5f3f9a\\]\\/40:hover {
  background-color: rgb(95 63 154 / 0.4);
}

.hover\\:bg-red-600:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(220 38 38 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-zinc-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(63 63 70 / var(--tw-bg-opacity, 1));
}

.hover\\:bg-zinc-800\\/50:hover {
  background-color: rgb(39 39 42 / 0.5);
}

.hover\\:text-neutral-300:hover {
  --tw-text-opacity: 1;
  color: rgb(212 212 212 / var(--tw-text-opacity, 1));
}

.hover\\:text-white:hover {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#21437982\\] {
  background-color: #21437982;
}

.group:hover .group-hover\\:bg-\\[\\#5b2d89\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(91 45 137 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#6a6a6a\\] {
  --tw-bg-opacity: 1;
  background-color: rgb(106 106 106 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\\:bg-\\[\\#efda1a2f\\] {
  background-color: #efda1a2f;
}

.group:hover .group-hover\\:opacity-100 {
  opacity: 1;
}

.peer\\/bottom:hover ~ .peer-hover\\/bottom\\:rounded-b-none {
  border-bottom-right-radius: 0px;
  border-bottom-left-radius: 0px;
}

.peer\\/left:hover ~ .peer-hover\\/left\\:rounded-l-none {
  border-top-left-radius: 0px;
  border-bottom-left-radius: 0px;
}

.peer\\/right:hover ~ .peer-hover\\/right\\:rounded-r-none {
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}

.peer\\/top:hover ~ .peer-hover\\/top\\:rounded-t-none {
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
}
`,wd=(e,t,n=t)=>{const[r,o]=W(e);return j(()=>{if(e===r)return;const s=setTimeout(()=>o(e),e?t:n);return()=>clearTimeout(s)},[e,t,n]),r},vd=dt(()=>b("absolute inset-0 flex items-center gap-x-2","translate-y-0","transition-transform duration-300",Hn.value&&"-translate-y-[200%]")),xd=()=>{const e=M(null),t=M(null),[n,r]=W(null);Ut(()=>{const i=E.inspectState.value;i.kind==="focused"&&r(i.fiber)}),Ut(()=>{const i=_e.value;Wt(()=>{var g,v;if(E.inspectState.value.kind!=="focused"||!e.current||!t.current)return;const{totalUpdates:s,currentIndex:l,updates:c,isVisible:d,windowOffset:p}=i,u=Math.max(0,s-1),f=d?`#${p+l} Re-render`:u>0?`×${u}`:"";let h;if(u>0&&l>=0&&l<c.length){const y=(v=(g=c[l])==null?void 0:g.fiberInfo)==null?void 0:v.selfTime;h=y>0?y<.1-Number.EPSILON?"< 0.1ms":`${Number(y.toFixed(1))}ms`:void 0}e.current.dataset.text=f?` • ${f}`:"",t.current.dataset.text=h?` • ${h}`:""})});const o=Re(()=>{if(!n)return null;const{name:i,wrappers:s,wrapperTypes:l}=Bt(n),c=s.length?`${s.join("(")}(${i})${")".repeat(s.length)}`:i??"",d=l[0];return a("span",{title:c,className:"flex items-center gap-x-1",children:[i??"Unknown",a("span",{title:d==null?void 0:d.title,className:"flex items-center gap-x-1 text-[10px] text-purple-400",children:!!d&&a(V,{children:[a("span",{className:b("rounded py-[1px] px-1","truncate",d.compiler&&"bg-purple-800 text-neutral-400",!d.compiler&&"bg-neutral-700 text-neutral-300",d.type==="memo"&&"bg-[#5f3f9a] text-white"),children:d.type},d.type),d.compiler&&a("span",{className:"text-yellow-300",children:"✨"})]})}),l.length>1&&a("span",{className:"text-[10px] text-neutral-400",children:["×",l.length-1]})]})},[n]);return a("div",{className:vd,children:[o,a("div",{className:"flex items-center gap-x-2 mr-auto text-xs text-[#888]",children:[a("span",{ref:e,className:"with-data-text cursor-pointer !overflow-visible",title:"Click to toggle between rerenders and total renders"}),a("span",{ref:t,className:"with-data-text !overflow-visible"})]})]})},bd=()=>{const e=wd(E.inspectState.value.kind==="focused",150,0),t=()=>{ie.value={view:"none"},E.inspectState.value={kind:"inspect-off"}};if(ie.value.view!=="notifications")return a("div",{className:"react-scan-header",children:[a("div",{className:"relative flex-1 h-full",children:a("div",{className:b("react-scan-header-item is-visible",!e&&"!duration-0"),children:a(xd,{})})}),a("button",{type:"button",title:"Close",className:"react-scan-close-button",onClick:t,children:a(le,{name:"icon-close"})})]})},yd=({className:e,...t})=>a("div",{className:b("react-scan-toggle",e),children:[a("input",{type:"checkbox",...t}),a("div",{})]}),kd=({fps:e})=>{const t=n=>n<30?"#EF4444":n<50?"#F59E0B":"rgb(214,132,245)";return a("div",{className:b("flex items-center gap-x-1 px-2 w-full","h-6","rounded-md","font-mono leading-none","bg-[#141414]","ring-1 ring-white/[0.08]"),children:[a("div",{style:{color:t(e)},className:"text-sm font-semibold tracking-wide transition-colors ease-in-out w-full flex justify-center items-center",children:e}),a("span",{className:"text-white/30 text-[11px] font-medium tracking-wide ml-auto min-w-fit",children:"FPS"})]})},_d=()=>{const[e,t]=W(null);return j(()=>{const n=setInterval(()=>{t(ka())},200);return()=>clearInterval(n)},[]),a("div",{className:b("flex items-center justify-end gap-x-2 px-1 ml-1 w-[72px]","whitespace-nowrap text-sm text-white"),children:e===null?a(V,{children:"️"}):a(kd,{fps:e})})},Ie=()=>Le?(window.reactScanIdCounter===void 0&&(window.reactScanIdCounter=0),`${++window.reactScanIdCounter}`):"0",Fe=e=>e(),ge=class Na extends Array{constructor(t=25){super(),this.capacity=t}push(...t){const n=super.push(...t);for(;this.length>this.capacity;)this.shift();return n}static fromArray(t,n){const r=new Na(n);return r.push(...t),r}},Sd=class{constructor(e){this.subscribers=new Set,this.currentValue=e}subscribe(e){return this.subscribers.add(e),e(this.currentValue),()=>{this.subscribers.delete(e)}}setState(e){this.currentValue=e,this.subscribers.forEach(t=>t(e))}getCurrentState(){return this.currentValue}},Ea=150,ci=new Sd(new ge(Ea)),$e=50,Cd=class{constructor(){this.channels={}}publish(e,t,n=!0){const r=this.channels[t];if(!r){if(!n)return;this.channels[t]={callbacks:new ge($e),state:new ge($e)},this.channels[t].state.push(e);return}r.state.push(e),r.callbacks.forEach(o=>o(e))}getAvailableChannels(){return ge.fromArray(Object.keys(this.channels),$e)}subscribe(e,t,n=!1){const r=()=>(n||this.channels[e].state.forEach(i=>{t(i)}),()=>{const i=this.channels[e].callbacks.filter(s=>s!==t);this.channels[e].callbacks=ge.fromArray(i,$e)}),o=this.channels[e];return o?(o.callbacks.push(t),r()):(this.channels[e]={callbacks:new ge($e),state:new ge($e)},this.channels[e].callbacks.push(t),r())}updateChannelState(e,t,n=!0){const r=this.channels[e];if(!r){if(!n)return;const o=new ge($e),i={callbacks:new ge($e),state:o};this.channels[e]=i,i.state=t(o);return}r.state=t(r.state)}getChannelState(e){return this.channels[e].state??new ge($e)}},Mn=new Cd,za={skipProviders:!0,skipHocs:!0,skipContainers:!0,skipMinified:!0,skipUtilities:!0,skipBoundaries:!0},At={providers:[/Provider$/,/^Provider$/,/^Context$/],hocs:[/^with[A-Z]/,/^forward(?:Ref)?$/i,/^Forward(?:Ref)?\(/],containers:[/^(?:App)?Container$/,/^Root$/,/^ReactDev/],utilities:[/^Fragment$/,/^Suspense$/,/^ErrorBoundary$/,/^Portal$/,/^Consumer$/,/^Layout$/,/^Router/,/^Hydration/],boundaries:[/^Boundary$/,/Boundary$/,/^Provider$/,/Provider$/]},Td=(e,t=za)=>{const n=[];return t.skipProviders&&n.push(...At.providers),t.skipHocs&&n.push(...At.hocs),t.skipContainers&&n.push(...At.containers),t.skipUtilities&&n.push(...At.utilities),t.skipBoundaries&&n.push(...At.boundaries),!n.some(r=>r.test(e))},di=[/^[a-z]$/,/^[a-z][0-9]$/,/^_+$/,/^[A-Za-z][_$]$/,/^[a-z]{1,2}$/],Nd=e=>{var i;for(let s=0;s<di.length;s++)if(di[s].test(e))return!0;const t=!/[aeiou]/i.test(e),n=(((i=e.match(/\d/g))==null?void 0:i.length)??0)>e.length/2,r=/^[a-z]+$/.test(e),o=/[$_]{2,}/.test(e);return Number(t)+Number(n)+Number(r)+Number(o)>=2},Ed=(e,t=za)=>{if(!e)return[];if(!ve(e.type))return[];const r=new Array;let o=e;for(;o.return;){const s=zd(o.type);s&&!Nd(s)&&Td(s,t)&&s.toLowerCase()!==s&&r.push(s),o=o.return}const i=new Array(r.length);for(let s=0;s<r.length;s++)i[s]=r[r.length-s-1];return i},zd=e=>{const t=ve(e);return t?t.replace(/^(?:Memo|Forward(?:Ref)?|With.*?)\((?<inner>.*?)\)$/,"$<inner>"):""},Ad=(e,t=()=>!0)=>{let n=e;for(;n;){const r=ve(n.type);if(r&&t(r))return r;n=n.return}return null},an,Rr="never-hidden",Id=()=>{an==null||an();const e=()=>{document.hidden&&(Rr=Date.now())};document.addEventListener("visibilitychange",e),an=()=>{document.removeEventListener("visibilitychange",e)}},Md=e=>["pointerup","click"].includes(e)?"pointer":(e.includes("key"),["keydown","keyup"].includes(e)?"keyboard":null),rr=null,Fd=e=>{Id();const t=new Map,n=new Map,r=i=>{if(!i.interactionId)return;if(i.interactionId&&i.target&&!n.has(i.interactionId)&&n.set(i.interactionId,i.target),i.target){let l=i.target;for(;l;){if(l.id==="react-scan-toolbar-root"||l.id==="react-scan-root")return;l=l.parentElement}}const s=t.get(i.interactionId);if(s)i.duration>s.latency?(s.entries=[i],s.latency=i.duration):i.duration===s.latency&&i.startTime===s.entries[0].startTime&&s.entries.push(i);else{const l=Md(i.name);if(!l)return;const c={id:i.interactionId,latency:i.duration,entries:[i],target:i.target,type:l,startTime:i.startTime,endTime:Date.now(),processingStart:i.processingStart,processingEnd:i.processingEnd,duration:i.duration,inputDelay:i.processingStart-i.startTime,processingDuration:i.processingEnd-i.processingStart,presentationDelay:i.duration-(i.processingEnd-i.startTime),timestamp:Date.now(),timeSinceTabInactive:Rr==="never-hidden"?"never-hidden":Date.now()-Rr,visibilityState:document.visibilityState,timeOrigin:performance.timeOrigin,referrer:document.referrer};t.set(c.id,c),rr||(rr=requestAnimationFrame(()=>{requestAnimationFrame(()=>{e(t.get(c.id)),rr=null})}))}},o=new PerformanceObserver(i=>{const s=i.getEntries();for(let l=0,c=s.length;l<c;l++){const d=s[l];r(d)}});try{o.observe({type:"event",buffered:!0,durationThreshold:16}),o.observe({type:"first-input",buffered:!0})}catch{}return()=>o.disconnect()},Rd=()=>Fd(e=>{Mn.publish({kind:"entry-received",entry:e},"recording")}),wn=25,je=new ge(wn),Pd=(e,t)=>{let n=null;for(const r of t){if(r.type!==e.type)continue;if(n===null){n=r;continue}const o=(i,s)=>Math.abs(i.startDateTime)-(s.startTime+s.timeOrigin);o(r,e)<o(n,e)&&(n=r)}return n},$d=e=>Mn.subscribe("recording",n=>{const r=n.kind==="auto-complete-race"?je.find(i=>i.interactionUUID===n.interactionUUID):Pd(n.entry,je);if(!r)return;const o=r.completeInteraction(n);e(o)}),Dd=({onMicroTask:e,onRAF:t,onTimeout:n,abort:r})=>{queueMicrotask(()=>{(r==null?void 0:r())!==!0&&e()&&requestAnimationFrame(()=>{(r==null?void 0:r())!==!0&&t()&&setTimeout(()=>{(r==null?void 0:r())!==!0&&n()},0)})})},Ld=e=>{const t=wa(e);if(!t)return;let n=t?ve(t==null?void 0:t.type):"N/A";return n||(n=Ad(t,o=>o.length>2)??"N/A"),n?{componentPath:Ed(t),childrenTree:{},componentName:n,elementFiber:t}:void 0},ui=(e,t)=>{let n=null;const r=c=>{switch(e){case"pointer":return c.phase==="start"?"pointerup":c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement?"change":"click";case"keyboard":return c.phase==="start"?"keydown":"change"}},o={current:{kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e}},i=c=>{var v,y;if(c.composedPath().some(m=>m instanceof Element&&m.id==="react-scan-toolbar-root")||(Date.now()-o.current.stageStart>2e3&&(o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e}),o.current.kind!=="uninitialized-stage"))return;const p=performance.now();(v=t==null?void 0:t.onStart)==null||v.call(t,o.current.interactionUUID);const u=Ld(c.target);if(!u){(y=t==null?void 0:t.onError)==null||y.call(t,o.current.interactionUUID);return}const f={},h=Aa(f);o.current={...o.current,interactionType:e,blockingTimeStart:Date.now(),childrenTree:u.childrenTree,componentName:u.componentName,componentPath:u.componentPath,fiberRenders:f,kind:"interaction-start",interactionStartDetail:p,stopListeningForRenders:h};const g=r({phase:"end",target:c.target});document.addEventListener(g,s,{once:!0}),requestAnimationFrame(()=>{document.removeEventListener(g,s)})};document.addEventListener(r({phase:"start"}),i,{capture:!0});const s=(c,d,p)=>{var u;if(o.current.kind!=="interaction-start"&&d===n){if(e==="pointer"&&c.target instanceof HTMLSelectElement){o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e};return}(u=t==null?void 0:t.onError)==null||u.call(t,o.current.interactionUUID),o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e};return}n=d,Dd({abort:p,onMicroTask:()=>o.current.kind==="uninitialized-stage"?!1:(o.current={...o.current,kind:"js-end-stage",jsEndDetail:performance.now()},!0),onRAF:()=>{var f;return o.current.kind!=="js-end-stage"&&o.current.kind!=="raf-stage"?((f=t==null?void 0:t.onError)==null||f.call(t,o.current.interactionUUID),o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e},!1):(o.current={...o.current,kind:"raf-stage",rafStart:performance.now()},!0)},onTimeout:()=>{var m;if(o.current.kind!=="raf-stage"){(m=t==null?void 0:t.onError)==null||m.call(t,o.current.interactionUUID),o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:Date.now(),interactionType:e};return}const f=Date.now(),h=Object.freeze({...o.current,kind:"timeout-stage",blockingTimeEnd:f,commitEnd:performance.now()});o.current={kind:"uninitialized-stage",interactionUUID:Ie(),stageStart:f,interactionType:e};let g=!1;const v=x=>{var A;g=!0;const S=x.kind==="auto-complete-race"?x.detailedTiming.commitEnd-x.detailedTiming.interactionStartDetail:x.entry.latency,C={detailedTiming:h,latency:S,completedAt:Date.now(),flushNeeded:!0};(A=t==null?void 0:t.onComplete)==null||A.call(t,h.interactionUUID,C,x);const T=je.filter(H=>H.interactionUUID!==h.interactionUUID);return je=ge.fromArray(T,wn),C},y={completeInteraction:v,endDateTime:Date.now(),startDateTime:h.blockingTimeStart,type:e,interactionUUID:h.interactionUUID};if(je.push(y),Od())setTimeout(()=>{if(g)return;v({kind:"auto-complete-race",detailedTiming:h,interactionUUID:h.interactionUUID});const x=je.filter(S=>S.interactionUUID!==h.interactionUUID);je=ge.fromArray(x,wn)},1e3);else{const x=je.filter(S=>S.interactionUUID!==h.interactionUUID);je=ge.fromArray(x,wn),v({kind:"auto-complete-race",detailedTiming:h,interactionUUID:h.interactionUUID})}}})},l=c=>{const d=Ie();s(c,d,()=>d!==n)};return e==="keyboard"&&document.addEventListener("keypress",l),()=>{document.removeEventListener(r({phase:"start"}),i,{capture:!0}),document.removeEventListener("keypress",l)}},pi=e=>{var t;return(t=Ni(e,n=>{if(Lt(n))return!0}))==null?void 0:t.stateNode},Od=()=>"PerformanceEventTiming"in globalThis,Aa=e=>{const t=n=>{var p,u,f,h,g;const r=ve(n.type);if(!r)return;const o=e[r];if(!o){const v=new Set,y=n.return&&bt(n.return),m=y&&ve(y[0]);m&&v.add(m);const{selfTime:x,totalTime:S}=et(n),C=Ko(n),T={current:[],changes:new Set,changesCounts:new Map},A={fiberProps:C.fiberProps||T,fiberState:C.fiberState||T,fiberContext:C.fiberContext||T};e[r]={renderCount:1,hasMemoCache:Ot(n),wasFiberRenderMount:hi(n),parents:v,selfTime:x,totalTime:S,nodeInfo:[{element:pi(n),name:ve(n.type)??"Unknown",selfTime:et(n).selfTime}],changes:A};return}if((u=(p=bt(n))==null?void 0:p[0])==null?void 0:u.type){const v=n.return&&bt(n.return),y=v&&ve(v[0]);y&&o.parents.add(y)}const{selfTime:s,totalTime:l}=et(n),c=Ko(n);if(!c)return;const d={current:[],changes:new Set,changesCounts:new Map};o.wasFiberRenderMount=o.wasFiberRenderMount||hi(n),o.hasMemoCache=o.hasMemoCache||Ot(n),o.changes={fiberProps:or(((f=o.changes)==null?void 0:f.fiberProps)||d,c.fiberProps||d),fiberState:or(((h=o.changes)==null?void 0:h.fiberState)||d,c.fiberState||d),fiberContext:or(((g=o.changes)==null?void 0:g.fiberContext)||d,c.fiberContext||d)},o.renderCount+=1,o.selfTime+=s,o.totalTime+=l,o.nodeInfo.push({element:pi(n),name:ve(n.type)??"Unknown",selfTime:et(n).selfTime})};return E.interactionListeningForRenders=t,()=>{E.interactionListeningForRenders===t&&(E.interactionListeningForRenders=null)}},or=(e,t)=>{const n={current:[...e.current],changes:new Set,changesCounts:new Map};for(const r of t.current)n.current.some(o=>o.name===r.name)||n.current.push(r);for(const r of t.changes)if(typeof r=="string"||typeof r=="number"){n.changes.add(r);const o=e.changesCounts.get(r)||0,i=t.changesCounts.get(r)||0;n.changesCounts.set(r,o+i)}return n},hi=e=>{if(!e.alternate)return!0;const t=e.alternate,n=t&&t.memoizedState!=null&&t.memoizedState.element!=null&&t.memoizedState.isDehydrated!==!0,r=e.memoizedState!=null&&e.memoizedState.element!=null&&e.memoizedState.isDehydrated!==!0;return!n&&r},fi=e=>{let t;const n=new Set,r=(d,p)=>{const u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){const f=t;t=p??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(h=>h(t,f))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:(d,p)=>{let u,f;p?(u=d,f=p):f=d;let h=u?u(t):void 0;const g=(v,y)=>{if(u){const m=u(v),x=u(y);Object.is(h,m)||(h=m,f(m,x))}else f(v,y)};return n.add(g),()=>n.delete(g)}},c=t=e(r,o,l);return l},Ia=e=>e?fi(e):fi,sn=null;Ia()(e=>({state:{events:[]},actions:{addEvent:t=>{e(n=>({state:{events:[...n.state.events,t]}}))},clear:()=>{e({state:{events:[]}})}}}));var ir=200,Vt=Ia()((e,t)=>{const n=new Set;return{state:{events:new ge(ir)},actions:{addEvent:r=>{n.forEach(c=>c(r));const o=[...t().state.events,r],i=(c,d)=>{const p=o.find(u=>{if(u.kind!=="long-render"&&u.id!==c.id&&(c.data.startAt<=u.data.startAt&&c.data.endAt<=u.data.endAt&&c.data.endAt>=u.data.startAt||u.data.startAt<=c.data.startAt&&u.data.endAt>=c.data.startAt||c.data.startAt<=u.data.startAt&&c.data.endAt>=u.data.endAt))return!0});p&&d(p)},s=new Set;o.forEach(c=>{c.kind!=="interaction"&&i(c,()=>{s.add(c.id)})});const l=o.filter(c=>!s.has(c.id));e(()=>({state:{events:ge.fromArray(l,ir)}}))},addListener:r=>(n.add(r),()=>{n.delete(r)}),clear:()=>{e({state:{events:new ge(ir)}})}}}}),jd=()=>Us(Vt.subscribe,Vt.getState),vn=null,xn=null,ar=null,Pr,Hd=()=>{const e=t=>{Pr=t.composedPath().map(n=>n.id).filter(Boolean).includes("react-scan-toolbar")};return document.addEventListener("mouseover",e),ar=e,()=>{ar&&document.removeEventListener("mouseover",ar)}},Wd=()=>{const e=()=>{vn=performance.now(),xn=performance.timeOrigin};return document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}},Ma=150,sr=[];function Ud(){let e,t;function n(){let o=null;sn=null,sn={},o=Aa(sn);const i=performance.timeOrigin,s=performance.now();return e=requestAnimationFrame(()=>{t=setTimeout(()=>{const l=performance.now(),c=l-s,d=performance.timeOrigin;sr.push(l+d);const p=sr.filter(g=>l+d-g<=1e3),u=p.length;sr=p;const f=vn!==null&&xn!==null?l+d-(xn+vn)<100:null,h=Pr!==null&&Pr;if(c>Ma&&!f&&document.visibilityState==="visible"&&!h){const g=d+l,v=s+i;Vt.getState().actions.addEvent({kind:"long-render",id:Ie(),data:{endAt:g,startAt:v,meta:{fiberRenders:sn,latency:c,fps:u}}})}vn=null,xn=null,o==null||o(),n()},0)}),o}const r=n();return()=>{r(),cancelAnimationFrame(e),clearTimeout(t)}}var Bd=()=>{const e=Rd(),t=Hd(),n=Wd(),r=Ud(),o=async(c,d,p)=>{Vt.getState().actions.addEvent({kind:"interaction",id:Ie(),data:{startAt:d.detailedTiming.blockingTimeStart,endAt:performance.now()+performance.timeOrigin,meta:{...d,kind:p.kind}}});const u=Mn.getChannelState("recording");d.detailedTiming.stopListeningForRenders(),u.length&&Mn.updateChannelState("recording",()=>new ge($e))},i=ui("pointer",{onComplete:o}),s=ui("keyboard",{onComplete:o}),l=$d(c=>{ci.setState(ge.fromArray(ci.getCurrentState().concat(c),Ea))});return()=>{t(),n(),r(),e(),i(),l(),s()}},Yt=e=>{const t=e.filter(n=>n.length>2);return t.length===0?e.at(-1)??"Unknown":t.at(-1)},xe=e=>{switch(e.kind){case"interaction":{const{renderTime:t,otherJSTime:n,framePreparation:r,frameConstruction:o,frameDraw:i}=e;return t+n+r+o+(i??0)}case"dropped-frames":return e.otherTime+e.renderTime}},Vd=e=>e.wasFiberRenderMount||e.hasMemoCache?!1:e.changes.context.length===0&&e.changes.props.length===0&&e.changes.state.length===0,Zt=e=>{const t=xe(e.timing);switch(e.kind){case"interaction":return t<200?"low":t<500?"needs-improvement":"high";case"dropped-frames":return t<50?"low":t<Ma?"needs-improvement":"high"}},Te=()=>Yr(Fa),Fa=Vi(null),Ra=({size:e=24,className:t})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:b(["lucide lucide-chevron-right",t]),children:a("path",{d:"m9 18 6-6-6-6"})}),Yd=({className:e="",size:t=24,events:n=[]})=>{const r=n.includes(!0),o=n.filter(l=>l).length,i=o>99?">99":o,s=r?Math.max(t*.6,14):Math.max(t*.4,6);return a("div",{className:"relative",children:[a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:`lucide lucide-bell ${e}`,children:[a("path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}),a("path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"})]}),n.length>0&&o>0&&q.options.value.showNotificationCount&&a("div",{className:b(["absolute",r?"-top-2.5 -right-2.5":"-top-1 -right-1","rounded-full","flex items-center justify-center","text-[8px] font-medium text-white","aspect-square",r?"bg-red-500/90":"bg-purple-500/90"]),style:{width:`${s}px`,height:`${s}px`,padding:r?"0.5px":"0"},children:r&&i})]})},Fn=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M18 6 6 18"}),a("path",{d:"m6 6 12 12"})]}),Xd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}),a("path",{d:"M16 9a5 5 0 0 1 0 6"}),a("path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"})]}),qd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M16 9a5 5 0 0 1 .95 2.293"}),a("path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}),a("path",{d:"m2 2 20 20"}),a("path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}),a("path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"})]}),Gd=({size:e=24,className:t})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:b(["lucide lucide-arrow-left",t]),children:[a("path",{d:"m12 19-7-7 7-7"}),a("path",{d:"M19 12H5"})]}),Jd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M14 4.1 12 6"}),a("path",{d:"m5.1 8-2.9-.8"}),a("path",{d:"m6 12-1.9 2"}),a("path",{d:"M7.2 2.2 8 5.1"}),a("path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"})]}),Kd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,children:[a("path",{d:"M10 8h.01"}),a("path",{d:"M12 12h.01"}),a("path",{d:"M14 8h.01"}),a("path",{d:"M16 12h.01"}),a("path",{d:"M18 8h.01"}),a("path",{d:"M6 8h.01"}),a("path",{d:"M7 16h10"}),a("path",{d:"M8 12h.01"}),a("rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"})]}),Zd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",className:e,style:{transform:"rotate(180deg)"},children:[a("circle",{cx:"12",cy:"12",r:"10"}),a("path",{d:"m4.9 4.9 14.2 14.2"})]}),Qd=({className:e="",size:t=24})=>a("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:e,children:[a("polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7"}),a("polyline",{points:"16 17 22 17 22 11"})]}),Pa=({children:e,triggerContent:t,wrapperProps:n})=>{const[r,o]=W("closed"),[i,s]=W(null),[l,c]=W({width:window.innerWidth,height:window.innerHeight}),d=M(null),p=M(null),u=Yr(uo),f=M(!1);j(()=>{const m=()=>{c({width:window.innerWidth,height:window.innerHeight}),h()};return window.addEventListener("resize",m),()=>window.removeEventListener("resize",m)},[]);const h=()=>{if(d.current&&u){const m=d.current.getBoundingClientRect(),x=u.getBoundingClientRect(),S=m.left+m.width/2,C=m.top,T=new DOMRect(S-x.left,C-x.top,m.width,m.height);s(T)}};j(()=>{h()},[d.current]),j(()=>{if(r==="opening"){const m=setTimeout(()=>o("open"),120);return()=>clearTimeout(m)}else if(r==="closing"){const m=setTimeout(()=>o("closed"),120);return()=>clearTimeout(m)}},[r]),j(()=>{const m=setInterval(()=>{!f.current&&r!=="closed"&&o("closing")},1e3);return()=>clearInterval(m)},[r]);const g=()=>{f.current=!0,h(),o("opening")},v=()=>{f.current=!1,h(),o("closing")},y=()=>{var P;if(!i||!u)return{top:0,left:0};const m=u.getBoundingClientRect(),x=175,S=((P=p.current)==null?void 0:P.offsetHeight)||40,C=5,T=i.x+m.left,A=i.y+m.top;let H=T,G=A-4;return H-x/2<C?H=C+x/2:H+x/2>l.width-C&&(H=l.width-C-x/2),G-S<C&&(G=A+i.height+4),{top:G-m.top,left:H-m.left}};return a(V,{children:[u&&i&&r!=="closed"&&qs(a("div",{ref:p,className:b(["absolute z-100 bg-white text-black rounded-lg px-3 py-2 shadow-lg","transform transition-all duration-120 ease-[cubic-bezier(0.23,1,0.32,1)]",'after:content-[""] after:absolute after:top-[100%]',"after:left-1/2 after:-translate-x-1/2","after:w-[10px] after:h-[6px]","after:border-l-[5px] after:border-l-transparent","after:border-r-[5px] after:border-r-transparent","after:border-t-[6px] after:border-t-white","pointer-events-none",r==="opening"||r==="closing"?"opacity-0 translate-y-1":"opacity-100 translate-y-0"]),style:{top:y().top+"px",left:y().left+"px",transform:"translate(-50%, -100%)",minWidth:"175px"},children:e}),u),a("div",{ref:d,onMouseEnter:g,onMouseLeave:v,...n,children:t})]})},eu=({selectedEvent:e})=>{const{notificationState:t,setNotificationState:n,setRoute:r}=Te();return a("div",{className:b(["flex w-full justify-between items-center px-3 py-2 text-xs"]),children:[a("div",{className:b(["bg-[#18181B] flex items-center gap-x-1 p-1 rounded-sm"]),children:[a("button",{onClick:()=>{r({route:"render-visualization",routeMessage:null})},className:b(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="render-visualization"||t.route==="render-explanation"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:"Ranked"}),a("button",{onClick:()=>{r({route:"other-visualization",routeMessage:null})},className:b(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="other-visualization"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:"Overview"}),a("button",{onClick:()=>{r({route:"optimize",routeMessage:null})},className:b(["w-1/2 flex items-center justify-center whitespace-nowrap py-[5px] px-1 gap-x-1",t.route==="optimize"?"text-white bg-[#7521c8] rounded-sm":"text-[#6E6E77] bg-[#18181B] rounded-sm"]),children:a("span",{children:"Prompts"})})]}),a(Pa,{triggerContent:a("button",{onClick:()=>{n(o=>{o.audioNotificationsOptions.enabled&&o.audioNotificationsOptions.audioContext.state!=="closed"&&o.audioNotificationsOptions.audioContext.close();const i=o.audioNotificationsOptions.enabled;localStorage.setItem("react-scan-notifications-audio",String(!i));const s=new AudioContext;return o.audioNotificationsOptions.enabled||Kr(s),i&&s.close(),{...o,audioNotificationsOptions:i?{audioContext:null,enabled:!1}:{audioContext:s,enabled:!0}}})},className:"ml-auto",children:a("div",{className:b(["flex gap-x-2 justify-center items-center text-[#6E6E77]"]),children:[a("span",{children:"Alerts"}),t.audioNotificationsOptions.enabled?a(Xd,{size:16,className:"text-[#6E6E77]"}):a(qd,{size:16,className:"text-[#6E6E77]"})]})}),children:a(V,{children:"Play a chime when a slowdown is recorded"})})]})},ht=e=>{let t="";return e.toSorted((r,o)=>o.totalTime-r.totalTime).slice(0,30).filter(r=>r.totalTime>5).forEach(r=>{let o="";o+="Component Name:",o+=r.name,o+=`
`,o+=`Rendered: ${r.count} times
`,o+=`Sum of self times for ${r.name} is ${r.totalTime.toFixed(0)}ms
`,r.changes.props.length>0&&(o+=`Changed props for all ${r.name} instances ("name:count" pairs)
`,r.changes.props.forEach(i=>{o+=`${i.name}:${i.count}x
`})),r.changes.state.length>0&&(o+=`Changed state for all ${r.name} instances ("hook index:count" pairs)
`,r.changes.state.forEach(i=>{o+=`${i.index}:${i.count}x
`})),r.changes.context.length>0&&(o+=`Changed context for all ${r.name} instances ("context display name (if exists):count" pairs)
`,r.changes.context.forEach(i=>{o+=`${i.name}:${i.count}x
`})),t+=o,t+=`
`}),t},tu=({renderTime:e,eHandlerTimeExcludingRenders:t,toRafTime:n,commitTime:r,framePresentTime:o,formattedReactData:i})=>`I will provide you with a set of high level, and low level performance data about an interaction in a React App:
### High level
- react component render time: ${e.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${t.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${n.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${r.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${o===null?"":`- how long it took from dom commit for the frame to be presented: ${o.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}

### Low level
We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.
${i}`,nu=({interactionType:e,name:t,componentPath:n,time:r,renderTime:o,eHandlerTimeExcludingRenders:i,toRafTime:s,commitTime:l,framePresentTime:c,formattedReactData:d})=>`You will attempt to implement a performance improvement to a user interaction in a React app. You will be provided with data about the interaction, and the slow down.

Your should split your goals into 2 parts:
- identifying the problem
- fixing the problem
	- it is okay to implement a fix even if you aren't 100% sure the fix solves the performance problem. When you aren't sure, you should tell the user to try repeating the interaction, and feeding the "Formatted Data" in the React Scan notifications optimize tab. This allows you to start a debugging flow with the user, where you attempt a fix, and observe the result. The user may make a mistake when they pass you the formatted data, so must make sure, given the data passed to you, that the associated data ties to the same interaction you were trying to debug.


Make sure to check if the user has the react compiler enabled (project dependent, configured through build tool), so you don't unnecessarily memoize components. If it is, you do not need to worry about memoizing user components

One challenge you may face is the performance problem lies in a node_module, not in user code. If you are confident the problem originates because of a node_module, there are multiple strategies, which are context dependent:
- you can try to work around the problem, knowing which module is slow
- you can determine if its possible to resolve the problem in the node_module by modifying non node_module code
- you can monkey patch the node_module to experiment and see if it's really the problem (you can modify a functions properties to hijack the call for example)
- you can determine if it's feasible to replace whatever node_module is causing the problem with a performant option (this is an extreme)

The interaction was a ${e} on the component named ${t}. This component has the following ancestors ${n}. This is the path from the component, to the root. This should be enough information to figure out where this component is in the user's code base

This path is the component that was clicked, so it should tell you roughly where component had an event handler that triggered a state change.

Please note that the leaf node of this path might not be user code (if they use a UI library), and they may contain many wrapper components that just pass through children that aren't relevant to the actual click. So make you sure analyze the path and understand what the user code is doing

We have a set of high level, and low level data about the performance issue.

The click took ${r.toFixed(0)}ms from interaction start, to when a new frame was presented to a user.

We also provide you with a breakdown of what the browser spent time on during the period of interaction start to frame presentation.

- react component render time: ${o.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${i.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${s.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${l.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${c===null?"":`- how long it took from dom commit for the frame to be presented: ${c.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${d}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So the flow should be:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 

An important thing to note is that if you see a lot of react renders (some components with very high render counts), but javascript excluding renders is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run during the JS event handler period.

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If a node_module is the component with high renders, you can experiment to see if that component is the root issue (because of hooks). You should use the same instructions for node_module debugging mentioned previously.

`,ru=({renderTime:e,otherTime:t,formattedReactData:n})=>`You will attempt to implement a performance improvement to a large slowdown in a react app

Your should split your goals into 2 parts:
- identifying the problem
- fixing the problem
	- it is okay to implement a fix even if you aren't 100% sure the fix solves the performance problem. When you aren't sure, you should tell the user to try repeating the interaction, and feeding the "Formatted Data" in the React Scan notifications optimize tab. This allows you to start a debugging flow with the user, where you attempt a fix, and observe the result. The user may make a mistake when they pass you the formatted data, so must make sure, given the data passed to you, that the associated data ties to the same interaction you were trying to debug.

Make sure to check if the user has the react compiler enabled (project dependent, configured through build tool), so you don't unnecessarily memoize components. If it is, you do not need to worry about memoizing user components

One challenge you may face is the performance problem lies in a node_module, not in user code. If you are confident the problem originates because of a node_module, there are multiple strategies, which are context dependent:
- you can try to work around the problem, knowing which module is slow
- you can determine if its possible to resolve the problem in the node_module by modifying non node_module code
- you can monkey patch the node_module to experiment and see if it's really the problem (you can modify a functions properties to hijack the call for example)
- you can determine if it's feasible to replace whatever node_module is causing the problem with a performant option (this is an extreme)


We have the high level time of how much react spent rendering, and what else the browser spent time on during this slowdown

- react component render time: ${e.toFixed(0)}ms
- other time: ${t}ms


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${n}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So the flow should be:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 

An important thing to note is that if you see a lot of react renders (some components with very high render counts), but other time is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run outside of what we profile (just react render time).

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If a node_module is the component with high renders, you can experiment to see if that component is the root issue (because of hooks). You should use the same instructions for node_module debugging mentioned previously.

If renders don't seem to be the problem, see if there are any expensive CSS properties being added/mutated, or any expensive DOM Element mutations/new elements being created that could cause this slowdown. 
`,ou=({renderTime:e,otherTime:t,formattedReactData:n})=>`Your goal will be to help me find the source of a performance problem in a React App. I collected a large dataset about this specific performance problem.

We have the high level time of how much react spent rendering, and what else the browser spent time on during this slowdown

- react component render time: ${e.toFixed(0)}ms
- other time (other JavaScript, hooks like useEffect, style recalculations, layerization, paint & commit and everything else the browser might do to draw a new frame after javascript mutates the DOM): ${t}ms


We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${n}

You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So a flow we can go through is:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 


An important thing to note is that if you see a lot of react renders (some components with very high render counts), but other time is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run outside of what we profile (just react render time).

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one, and this can add significant overhead when thousands of effects ran.

If it's not possible to explain the root problem from this data, please ask me for more data explicitly, and what we would need to know to find the source of the performance problem.
`,iu=({renderTime:e,otherTime:t,formattedReactData:n})=>`I will provide you with a set of high level, and low level performance data about a large frame drop in a React App:
### High level
- react component render time: ${e.toFixed(0)}ms
- how long it took to run everything else (other JavaScript, hooks like useEffect, style recalculations, layerization, paint & commit and everything else the browser might do to draw a new frame after javascript mutates the DOM): ${t}ms

### Low level
We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.
${n}`,au=({interactionType:e,name:t,time:n,renderTime:r,eHandlerTimeExcludingRenders:o,toRafTime:i,commitTime:s,framePresentTime:l,formattedReactData:c})=>`Your goal will be to help me find the source of a performance problem. I collected a large dataset about this specific performance problem.

There was a ${e} on a component named ${t}. This means, roughly, the component that handled the ${e} event was named ${t}.

We have a set of high level, and low level data about the performance issue.

The click took ${n.toFixed(0)}ms from interaction start, to when a new frame was presented to a user.

We also provide you with a breakdown of what the browser spent time on during the period of interaction start to frame presentation.

- react component render time: ${r.toFixed(0)}ms
- how long it took to run javascript event handlers (EXCLUDING REACT RENDERS): ${o.toFixed(0)}ms
- how long it took from the last event handler time, to the last request animation frame: ${i.toFixed(0)}ms
	- things like prepaint, style recalculations, layerization, async web API's like observers may occur during this time
- how long it took from the last request animation frame to when the dom was committed: ${s.toFixed(0)}ms
	- during this period you will see paint, commit, potential style recalcs, and other misc browser activity. Frequently high times here imply css that makes the browser do a lot of work, or mutating expensive dom properties during the event handler stage. This can be many things, but it narrows the problem scope significantly when this is high
${l===null?"":`- how long it took from dom commit for the frame to be presented: ${l.toFixed(0)}ms. This is when information about how to paint the next frame is sent to the compositor threads, and when the GPU does work. If this is high, look for issues that may be a bottleneck for operations occurring during this time`}

We also have lower level information about react components, such as their render time, and which props/state/context changed when they re-rendered.

${c}


You may notice components have many renders, but much fewer props/state/context changes. This normally implies most of the components could of been memoized to avoid computation

It's also important to remember if a component had no props/state/context change, and it was memoized, it would not render. So a flow we can go through is:
- find the most expensive components
- see what's causing them to render
- determine how you can make those state/props/context not change for a large set of the renders
- once there are no more changes left, you can memoize the component so it no longer unnecessarily re-renders. 


An important thing to note is that if you see a lot of react renders (some components with very high render counts), but javascript excluding renders is much higher than render time, it is possible that the components with lots of renders run hooks like useEffect/useLayoutEffect, which run during the JS event handler period.

It's also good to note that react profiles hook times in development, and if many hooks are called (lets say 5,000 components all called a useEffect), it will have to profile every single one. And it may also be the case the comparison of the hooks dependency can be expensive, and that would not be tracked in render time.

If it's not possible to explain the root problem from this data, please ask me for more data explicitly, and what we would need to know to find the source of the performance problem.
`,$r=(e,t)=>Fe(()=>{switch(e){case"data":switch(t.kind){case"dropped-frames":return iu({formattedReactData:ht(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return tu({commitTime:t.timing.frameConstruction,eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:ht(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),toRafTime:t.timing.framePreparation})}case"explanation":switch(t.kind){case"dropped-frames":return ou({formattedReactData:ht(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return au({commitTime:t.timing.frameConstruction,eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:ht(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,interactionType:t.type,name:Yt(t.componentPath),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),time:xe(t.timing),toRafTime:t.timing.framePreparation})}case"fix":switch(t.kind){case"dropped-frames":return ru({formattedReactData:ht(t.groupedFiberRenders),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),otherTime:t.timing.otherTime});case"interaction":return nu({commitTime:t.timing.frameConstruction,componentPath:t.componentPath.join(">"),eHandlerTimeExcludingRenders:t.timing.otherJSTime,formattedReactData:ht(t.groupedFiberRenders),framePresentTime:t.timing.frameDraw,interactionType:t.type,name:Yt(t.componentPath),renderTime:t.groupedFiberRenders.reduce((n,r)=>n+r.totalTime,0),time:xe(t.timing),toRafTime:t.timing.framePreparation})}}}),su=({selectedEvent:e})=>{const[t,n]=W("fix"),[r,o]=W(!1);return a("div",{className:b(["w-full h-full"]),children:[a("div",{className:b(["border border-[#27272A] rounded-sm h-4/5 text-xs overflow-hidden"]),children:[a("div",{className:b(["bg-[#18181B] p-1 rounded-t-sm"]),children:a("div",{className:b(["flex items-center gap-x-1"]),children:[a("button",{onClick:()=>n("fix"),className:b(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="fix"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Fix"}),a("button",{onClick:()=>n("explanation"),className:b(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="explanation"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Explanation"}),a("button",{onClick:()=>n("data"),className:b(["flex items-center justify-center whitespace-nowrap py-1.5 px-3 rounded-sm",t==="data"?"text-white bg-[#7521c8]":"text-[#6E6E77] hover:text-white"]),children:"Data"})]})}),a("div",{className:b(["overflow-y-auto h-full"]),children:a("pre",{className:b(["p-2 h-full","whitespace-pre-wrap break-words","text-gray-300 font-mono "]),children:$r(t,e)})})]}),a("button",{onClick:async()=>{const i=$r(t,e);await navigator.clipboard.writeText(i),o(!0),setTimeout(()=>o(!1),1e3)},className:b(["mt-4 px-4 py-2 bg-[#18181B] text-[#6E6E77] rounded-sm","hover:text-white transition-colors duration-200","flex items-center justify-center gap-x-2 text-xs"]),children:[a("span",{children:r?"Copied!":"Copy Prompt"}),a("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:b(["transition-transform duration-200",r&&"scale-110"]),children:r?a("path",{d:"M20 6L9 17l-5-5"}):a(V,{children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]})})]})]})},lu=(e,t)=>{switch(e.kind){case"dropped-frames":return[...t?[{name:"Total Processing Time",time:xe(e.timing),color:"bg-red-500",kind:"total-processing-time"}]:[{name:"Renders",time:e.timing.renderTime,color:"bg-purple-500",kind:"render"},{name:"JavaScript, DOM updates, Draw Frame",time:e.timing.otherTime,color:"bg-[#4b4b4b]",kind:"other-frame-drop"}]];case"interaction":return[...t?[]:[{name:"Renders",time:e.timing.renderTime,color:"bg-purple-500",kind:"render"}],{name:t?"React Renders, Hooks, Other JavaScript":"JavaScript/React Hooks ",time:e.timing.otherJSTime,color:"bg-[#EFD81A]",kind:"other-javascript"},{name:"Update DOM and Draw New Frame",time:xe(e.timing)-e.timing.renderTime-e.timing.otherJSTime,color:"bg-[#1D3A66]",kind:"other-not-javascript"}]}},cu=({selectedEvent:e})=>{var c;const[t]=W(Wn()??!1),{notificationState:n}=Te(),[r,o]=W((c=n.routeMessage)!=null&&c.name?[n.routeMessage.name]:[]),i=lu(e,t),s=Yr(uo);j(()=>{var d;if((d=n.routeMessage)!=null&&d.name){const p=s==null?void 0:s.querySelector("#overview-scroll-container"),u=s==null?void 0:s.querySelector(`#react-scan-overview-bar-${n.routeMessage.name}`);if(p&&u){const f=u.getBoundingClientRect().top,h=p.getBoundingClientRect().top,g=f-h;p.scrollTop=p.scrollTop+g}}},[n.route]),j(()=>{n.route==="other-visualization"&&o(d=>{var p;return(p=n.routeMessage)!=null&&p.name?[n.routeMessage.name]:d})},[n.route]);const l=i.reduce((d,p)=>d+p.time,0);return a("div",{className:"rounded-sm border border-zinc-800 text-xs",children:[a("div",{className:"p-2 border-b border-zinc-800 bg-zinc-900/50",children:a("div",{className:"flex items-center justify-between",children:[a("h3",{className:"text-xs font-medium",children:"What was time spent on?"}),a("span",{className:"text-xs text-zinc-400",children:["Total: ",l.toFixed(0),"ms"]})]})}),a("div",{className:"divide-y divide-zinc-800",children:i.map(d=>{const p=r.includes(d.kind);return a("div",{id:`react-scan-overview-bar-${d.kind}`,children:[a("button",{onClick:()=>o(u=>u.includes(d.kind)?u.filter(f=>f!==d.kind):[...u,d.kind]),className:"w-full px-3 py-2 flex items-center gap-4 hover:bg-zinc-800/50 transition-colors",children:a("div",{className:"flex-1",children:[a("div",{className:"flex items-center justify-between mb-2",children:[a("div",{className:"flex items-center gap-0.5",children:[a("svg",{className:`h-4 w-4 text-zinc-400 transition-transform ${p?"rotate-90":""}`,fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:a("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})}),a("span",{className:"font-medium flex items-center text-left",children:d.name})]}),a("span",{className:" text-zinc-400",children:[d.time.toFixed(0),"ms"]})]}),a("div",{className:"h-1 bg-zinc-800 rounded-full overflow-hidden",children:a("div",{className:`h-full ${d.color} transition-all`,style:{width:`${d.time/l*100}%`}})})]})}),p&&a("div",{className:"bg-zinc-900/30 border-t border-zinc-800 px-2.5 py-3",children:a("p",{className:" text-zinc-400 mb-4 text-xs",children:Fe(()=>{switch(e.kind){case"interaction":switch(d.kind){case"render":return a(ft,{input:uu(e)});case"other-javascript":return a(ft,{input:pu(e)});case"other-not-javascript":return a(ft,{input:du(e)})}case"dropped-frames":switch(d.kind){case"total-processing-time":return a(ft,{input:{kind:"total-processing",data:{time:xe(e.timing)}}});case"render":return a(V,{children:a(ft,{input:{kind:"render",data:{topByTime:e.groupedFiberRenders.toSorted((u,f)=>f.totalTime-u.totalTime).slice(0,3).map(u=>({name:u.name,percentage:u.totalTime/xe(e.timing)}))}}})});case"other-frame-drop":return a(ft,{input:{kind:"other"}})}}})})})]},d.kind)})})]})},du=e=>{const t=e.groupedFiberRenders.reduce((i,s)=>i+s.count,0),n=e.timing.renderTime,r=xe(e.timing),o=n/r*100;return t>100?{kind:"high-render-count-update-dom-draw-frame",data:{count:t,percentageOfTotal:o,copyButton:a(mi,{})}}:{kind:"update-dom-draw-frame",data:{copyButton:a(mi,{})}}},mi=()=>{const[e,t]=W(!1),{notificationState:n}=Te();return a("button",{onClick:async()=>{n.selectedEvent&&(await navigator.clipboard.writeText($r("explanation",n.selectedEvent)),t(!0),setTimeout(()=>t(!1),1e3))},className:"bg-zinc-800 flex hover:bg-zinc-700 text-zinc-200 px-2 py-1 rounded gap-x-3",children:[a("span",{children:e?"Copied!":"Copy Prompt"}),a("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:b(["transition-transform duration-200",e&&"scale-110"]),children:e?a("path",{d:"M20 6L9 17l-5-5"}):a(V,{children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]})})]})},uu=e=>e.timing.renderTime/xe(e.timing)>.3?{kind:"render",data:{topByTime:e.groupedFiberRenders.toSorted((t,n)=>n.totalTime-t.totalTime).slice(0,3).map(t=>({percentage:t.totalTime/xe(e.timing),name:t.name}))}}:{kind:"other"},pu=e=>{const t=e.groupedFiberRenders.reduce((n,r)=>n+r.count,0);return e.timing.otherJSTime/xe(e.timing)<.2?{kind:"js-explanation-base"}:e.groupedFiberRenders.find(n=>n.count>200)||e.groupedFiberRenders.reduce((n,r)=>n+r.count,0)>500?{kind:"high-render-count-high-js",data:{renderCount:t,topByCount:e.groupedFiberRenders.filter(n=>n.count>100).toSorted((n,r)=>r.count-n.count).slice(0,3)}}:e.timing.otherJSTime/xe(e.timing)>.3?e.timing.renderTime>.2?{kind:"js-explanation-base"}:{kind:"low-render-count-high-js",data:{renderCount:t}}:{kind:"js-explanation-base"}},ft=({input:e})=>{switch(e.kind){case"total-processing":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:["This is the time it took to draw the entire frame that was presented to the user. To be at 60FPS, this number needs to be ","<=16ms"]}),a("p",{children:'To debug the issue, check the "Ranked" tab to see if there are significant component renders'}),a("p",{children:"On a production React build, React Scan can't access the time it took for component to render. To get that information, run React Scan on a development build"}),a("p",{children:["To understand precisely what caused the slowdown while in production, use the ",a("strong",{children:"Chrome profiler"})," and analyze the function call times."]}),a("p",{})]});case"render":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the time it took React to run components, and internal logic to handle the output of your component."}),a("div",{className:b(["flex flex-col"]),children:[a("p",{children:"The slowest components for this time period were:"}),e.data.topByTime.map(t=>a("div",{children:[a("strong",{children:t.name}),":"," ",(t.percentage*100).toFixed(0),"% of total"]},t.name))]}),a("p",{children:'To view the render times of all your components, and what caused them to render, go to the "Ranked" tab'}),a("p",{children:'The "Ranked" tab shows the render times of every component.'}),a("p",{children:"The render times of the same components are grouped together into one bar."}),a("p",{children:"Clicking the component will show you what props, state, or context caused the component to re-render."})]});case"js-explanation-base":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),a("p",{children:["The most common culprit for high JS time is expensive hooks, like expensive callbacks inside of ",a("code",{children:"useEffect"}),"'s or a large number of useEffect's called, but this can also be JavaScript event handlers (",a("code",{children:"'onclick'"}),", ",a("code",{children:"'onchange'"}),") that performed expensive computation."]}),a("p",{children:"If you have lots of components rendering that call hooks, like useEffect, it can add significant overhead even if the callbacks are not expensive. If this is the case, you can try optimizing the renders of those components to avoid the hook from having to run."}),a("p",{children:["You should profile your app using the"," ",a("strong",{children:"Chrome DevTools profiler"})," to learn exactly which functions took the longest to execute."]})]});case"high-render-count-high-js":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),e.data.renderCount===0?a(V,{children:[a("p",{children:"There were no renders, which means nothing related to React caused this slowdown. The most likely cause of the slowdown is a slow JavaScript event handler, or code related to a Web API"}),a("p",{children:["You should try to reproduce the slowdown while profiling your website with the",a("strong",{children:"Chrome DevTools profiler"})," to see exactly what functions took the longest to execute."]})]}):a(V,{children:[" ",a("p",{children:["There were ",a("strong",{children:e.data.renderCount})," renders, which could have contributed to the high JavaScript/Hook time if they ran lots of hooks, like ",a("code",{children:"useEffects"}),"."]}),a("div",{className:b(["flex flex-col"]),children:[a("p",{children:"You should try optimizing the renders of:"}),e.data.topByCount.map(t=>a("div",{children:["- ",a("strong",{children:t.name})," (rendered ",t.count,"x)"]},t.name))]}),"and then checking if the problem still exists.",a("p",{children:["You can also try profiling your app using the"," ",a("strong",{children:"Chrome DevTools profiler"})," to see exactly what functions took the longest to execute."]})]})]});case"low-render-count-high-js":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"This is the period when JavaScript hooks and other JavaScript outside of React Renders run."}),a("p",{children:["There were only ",a("strong",{children:e.data.renderCount})," renders detected, which means either you had very expensive hooks like"," ",a("code",{children:"useEffect"}),"/",a("code",{children:"useLayoutEffect"}),", or there is other JavaScript running during this interaction that took up the majority of the time."]}),a("p",{children:["To understand precisely what caused the slowdown, use the"," ",a("strong",{children:"Chrome profiler"})," and analyze the function call times."]})]});case"high-render-count-update-dom-draw-frame":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"These are the calculations the browser is forced to do in response to the JavaScript that ran during the interaction."}),a("p",{children:"This can be caused by CSS updates/CSS recalculations, or new DOM elements/DOM mutations."}),a("p",{children:["During this interaction, there were"," ",a("strong",{children:e.data.count})," renders, which was"," ",a("strong",{children:[e.data.percentageOfTotal.toFixed(0),"%"]})," of the time spent processing"]}),a("p",{children:"The work performed as a result of the renders may have forced the browser to spend a lot of time to draw the next frame."}),a("p",{children:'You can try optimizing the renders to see if the performance problem still exists using the "Ranked" tab.'}),a("p",{children:"If you use an AI-based code editor, you can export the performance data collected as a prompt."}),a("p",{children:e.data.copyButton}),a("p",{children:"Provide this formatted data to the model and ask it to find, or fix, what could be causing this performance problem."}),a("p",{children:'For a larger selection of prompts, try the "Prompts" tab'})]});case"update-dom-draw-frame":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:"These are the calculations the browser is forced to do in response to the JavaScript that ran during the interaction."}),a("p",{children:"This can be caused by CSS updates/CSS recalculations, or new DOM elements/DOM mutations."}),a("p",{children:"If you use an AI-based code editor, you can export the performance data collected as a prompt."}),a("p",{children:e.data.copyButton}),a("p",{children:"Provide this formatted data to the model and ask it to find, or fix, what could be causing this performance problem."}),a("p",{children:'For a larger selection of prompts, try the "Prompts" tab'})]});case"other":return a("div",{className:b(["text-[#E4E4E7] text-[10px] leading-6 flex flex-col gap-y-2"]),children:[a("p",{children:["This is the time it took to run everything other than React renders. This can be hooks like ",a("code",{children:"useEffect"}),", other JavaScript not part of React, or work the browser has to do to update the DOM and draw the next frame."]}),a("p",{children:["To get a better picture of what happened, profile your app using the"," ",a("strong",{children:"Chrome profiler"})," when the performance problem arises."]})]})}},oe=null,ce=null,ne=fe({kind:"idle",current:null}),lr=null,kt=()=>{lr&&cancelAnimationFrame(lr),lr=requestAnimationFrame(()=>{if(!oe||!ce)return;ce.clearRect(0,0,oe.width,oe.height);const e="hsl(271, 76%, 53%)",t=ne.value,{alpha:n,current:r}=Fe(()=>{var o,i;switch(t.kind){case"transition":{const s=(o=t.current)!=null&&o.alpha&&t.current.alpha>0?t.current:t.transitionTo;return{alpha:s?s.alpha:0,current:s}}case"move-out":return{alpha:((i=t.current)==null?void 0:i.alpha)??0,current:t.current};case"idle":return{alpha:1,current:t.current}}});switch(r==null||r.rects.forEach(o=>{ce&&(ce.shadowColor=e,ce.shadowBlur=6,ce.strokeStyle=e,ce.lineWidth=2,ce.globalAlpha=n,ce.beginPath(),ce.rect(o.left,o.top,o.width,o.height),ce.stroke(),ce.shadowBlur=0,ce.beginPath(),ce.rect(o.left,o.top,o.width,o.height),ce.stroke())}),t.kind){case"move-out":{if(t.current.alpha===0){ne.value={kind:"idle",current:null};return}t.current.alpha<=.01&&(t.current.alpha=0),t.current.alpha=Math.max(0,t.current.alpha-.03),kt();return}case"transition":{if(t.current&&t.current.alpha>0){t.current.alpha=Math.max(0,t.current.alpha-.03),kt();return}if(t.transitionTo.alpha===1){ne.value={kind:"idle",current:t.transitionTo};return}t.transitionTo.alpha=Math.min(t.transitionTo.alpha+.03,1),kt()}case"idle":return}})},cr=null,hu=e=>{if(oe=document.createElement("canvas"),ce=oe.getContext("2d",{alpha:!0}),!ce)return null;const t=window.devicePixelRatio||1,{innerWidth:n,innerHeight:r}=window;oe.style.width=`${n}px`,oe.style.height=`${r}px`,oe.width=n*t,oe.height=r*t,oe.style.position="fixed",oe.style.left="0",oe.style.top="0",oe.style.pointerEvents="none",oe.style.zIndex="2147483600",ce.scale(t,t),e.appendChild(oe),cr&&window.removeEventListener("resize",cr);const o=()=>{if(!oe||!ce)return;const i=window.devicePixelRatio||1,{innerWidth:s,innerHeight:l}=window;oe.style.width=`${s}px`,oe.style.height=`${l}px`,oe.width=s*i,oe.height=l*i,ce.scale(i,i),kt()};return cr=o,window.addEventListener("resize",o),ne.subscribe(()=>{requestAnimationFrame(()=>{kt()})}),fu};function fu(){oe!=null&&oe.parentNode&&oe.parentNode.removeChild(oe),oe=null,ce=null}var Ft=()=>{var t;const e=ne.value.current?ne.value.current:ne.value.kind==="transition"?ne.value.transitionTo:null;if(e){if(ne.value.kind==="transition"){ne.value={kind:"move-out",current:((t=ne.value.current)==null?void 0:t.alpha)===0?ne.value.transitionTo:ne.value.current??ne.value.transitionTo};return}ne.value={kind:"move-out",current:{alpha:0,...e}}}},mu=({selectedEvent:e})=>{const t=xe(e.timing),n=t-e.timing.renderTime,[r]=W(Wn()),i=e.groupedFiberRenders.map(d=>({event:d,kind:"render",totalTime:r?d.count:d.totalTime})),s=Fe(()=>{switch(e.kind){case"dropped-frames":return e.timing.renderTime/t<.1;case"interaction":return(e.timing.otherJSTime+e.timing.renderTime)/t<.2}});e.kind==="interaction"&&!r&&i.push({kind:"other-javascript",totalTime:e.timing.otherJSTime}),s&&!r&&(e.kind==="interaction"?i.push({kind:"other-not-javascript",totalTime:xe(e.timing)-e.timing.renderTime-e.timing.otherJSTime}):i.push({kind:"other-frame-drop",totalTime:n}));const l=M({lastCallAt:null,timer:null}),c=i.reduce((d,p)=>d+p.totalTime,0);return a("div",{className:b(["flex flex-col h-full w-full gap-y-1"]),children:[Fe(()=>{if(r&&i.length===0)return a("div",{className:"flex flex-col items-center justify-center h-full text-zinc-400",children:[a("p",{className:"text-sm w-full text-left text-white mb-1.5",children:"No data available"}),a("p",{className:"text-x w-full text-lefts",children:"No data was collected during this period"})]});if(i.length===0)return a("div",{className:"flex flex-col items-center justify-center h-full text-zinc-400",children:[a("p",{className:"text-sm w-full text-left text-white mb-1.5",children:"No renders collected"}),a("p",{className:"text-x w-full text-lefts",children:"There were no renders during this period"})]})}),i.toSorted((d,p)=>p.totalTime-d.totalTime).map(d=>a($a,{bars:i,bar:d,debouncedMouseEnter:l,totalBarTime:c,isProduction:r},d.kind==="render"?d.event.id:d.kind))]})},gu=e=>e.current&&e.current.alpha>0?"fading-out":"fading-in",$a=({bar:e,debouncedMouseEnter:t,totalBarTime:n,isProduction:r,bars:o,depth:i=0})=>{const{setNotificationState:s,setRoute:l}=Te(),[c,d]=W(!1),p=e.kind==="render"?e.event.parents.size===0:!0,u=o.filter(g=>g.kind==="render"&&e.kind==="render"?e.event.parents.has(g.event.name)&&g.event.name!==e.event.name:!1),f=e.kind==="render"?Array.from(e.event.parents).filter(g=>!o.some(v=>v.kind==="render"&&v.event.name===g)):[],h=()=>{e.kind==="render"?(s(g=>({...g,selectedFiber:e.event})),l({route:"render-explanation",routeMessage:null})):l({route:"other-visualization",routeMessage:{kind:"auto-open-overview-accordion",name:e.kind}})};return a("div",{className:"w-full",children:[a("div",{className:b(["w-full flex items-center relative text-xs min-w-0"]),children:[a("button",{onMouseLeave:()=>{t.current.timer&&clearTimeout(t.current.timer),Ft()},onMouseEnter:async()=>{const g=async()=>{if(t.current.lastCallAt=Date.now(),e.kind!=="render"){const S=ne.value.current?ne.value.current:ne.value.kind==="transition"?ne.value.transitionTo:null;if(!S){ne.value={kind:"idle",current:null};return}ne.value={kind:"move-out",current:{alpha:0,...S}};return}const v=ne.value,y=Fe(()=>{switch(v.kind){case"transition":return v.transitionTo;case"idle":case"move-out":return v.current}}),m=[];if(v.kind==="transition"){const S=gu(v);Fe(()=>{switch(S){case"fading-in":{ne.value={kind:"transition",current:v.transitionTo,transitionTo:{rects:m,alpha:0,name:e.event.name}};return}case"fading-out":{ne.value={kind:"transition",current:ne.value.current?{alpha:0,...ne.value.current}:null,transitionTo:{rects:m,alpha:0,name:e.event.name}};return}}})}else ne.value={kind:"transition",transitionTo:{rects:m,alpha:0,name:e.event.name},current:y?{alpha:0,...y}:null};const x=e.event.elements.filter(S=>S instanceof Element);for await(const S of Ta(x))S.forEach(({boundingClientRect:C})=>{m.push(C)}),kt()};if(t.current.lastCallAt&&Date.now()-t.current.lastCallAt<200){t.current.timer&&clearTimeout(t.current.timer),t.current.timer=setTimeout(()=>{g()},200);return}g()},onClick:h,className:b(["h-full w-[90%] flex items-center hover:bg-[#0f0f0f] rounded-l-md min-w-0 relative"]),children:[a("div",{style:{minWidth:"fit-content",width:`${e.totalTime/n*100}%`},className:b(["flex items-center rounded-sm text-white text-xs h-[28px] shrink-0",e.kind==="render"&&"bg-[#412162] group-hover:bg-[#5b2d89]",e.kind==="other-frame-drop"&&"bg-[#44444a] group-hover:bg-[#6a6a6a]",e.kind==="other-javascript"&&"bg-[#efd81a6b] group-hover:bg-[#efda1a2f]",e.kind==="other-not-javascript"&&"bg-[#214379d4] group-hover:bg-[#21437982]"])}),a("div",{className:b(["absolute inset-0 flex items-center px-2","min-w-0"]),children:a("div",{className:"flex items-center gap-x-2 min-w-0 w-full",children:[a("span",{className:b(["truncate"]),children:Fe(()=>{switch(e.kind){case"other-frame-drop":return"JavaScript, DOM updates, Draw Frame";case"other-javascript":return"JavaScript/React Hooks";case"other-not-javascript":return"Update DOM and Draw New Frame";case"render":return e.event.name}})}),e.kind==="render"&&Vd(e.event)&&a("div",{style:{lineHeight:"10px"},className:b(["px-1 py-0.5 bg-[#6a369e] flex items-center rounded-sm font-semibold text-[8px] shrink-0"]),children:"Memoizable"})]})})]}),a("button",{onClick:()=>e.kind==="render"&&!p&&d(!c),className:b(["flex items-center min-w-fit shrink-0 rounded-r-md h-[28px]",!p&&"hover:bg-[#0f0f0f]",e.kind==="render"&&!p?"cursor-pointer":"cursor-default"]),children:[a("div",{className:"w-[20px] flex items-center justify-center",children:e.kind==="render"&&!p&&a(Ra,{className:b("transition-transform",c&&"rotate-90"),size:16})}),a("div",{style:{minWidth:p?"fit-content":r?"30px":"60px"},className:"flex items-center justify-end gap-x-1",children:[e.kind==="render"&&a("span",{className:b(["text-[10px]"]),children:["x",e.event.count]}),(e.kind!=="render"||!r)&&a("span",{className:"text-[10px] text-[#7346a0] pr-1",children:[e.totalTime<1?"<1":e.totalTime.toFixed(0),"ms"]})]})]}),i===0&&a("div",{className:b(["absolute right-0 top-1/2 transition-none -translate-y-1/2 bg-white text-black px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity mr-16","pointer-events-none"]),children:"Click to learn more"})]}),c&&(u.length>0||f.length>0)&&a("div",{className:"pl-3 flex flex-col gap-y-1 mt-1",children:[u.toSorted((g,v)=>v.totalTime-g.totalTime).map((g,v)=>a($a,{depth:i+1,bar:g,debouncedMouseEnter:t,totalBarTime:n,isProduction:r,bars:o},v)),f.map(g=>a("div",{className:"w-full",children:a("div",{className:"w-full flex items-center relative text-xs",children:a("div",{className:"h-full w-full flex items-center relative",children:[a("div",{className:"flex items-center rounded-sm text-white text-xs h-[28px] w-full"}),a("div",{className:"absolute inset-0 flex items-center px-2",children:a("span",{className:"truncate whitespace-nowrap text-white/70 w-full",children:g})})]})})},g))]})]})},wu=({selectedEvent:e,selectedFiber:t})=>{const{setRoute:n}=Te(),[r,o]=W(!0),[i]=W(Wn());Vr(()=>{const l=localStorage.getItem("react-scan-tip-shown"),c=l==="true"?!0:l==="false"?!1:null;if(c===null){o(!0),localStorage.setItem("react-scan-tip-is-shown","true");return}c||o(!1)},[]);const s=t.changes.context.length===0&&t.changes.props.length===0&&t.changes.state.length===0;return a("div",{className:b(["w-full min-h-fit h-full flex flex-col py-4 pt-0 rounded-sm"]),children:[a("div",{className:b(["flex items-start gap-x-4 "]),children:[a("button",{onClick:()=>{n({route:"render-visualization",routeMessage:null})},className:b(["text-white hover:bg-[#34343b] flex gap-x-1 justify-center items-center mb-4 w-fit px-2.5 py-1.5 text-xs rounded-sm bg-[#18181B]"]),children:[a(Gd,{size:14})," ",a("span",{children:"Overview"})]}),a("div",{className:b(["flex flex-col gap-y-1"]),children:[a("div",{className:b(["text-sm font-bold text-white overflow-x-hidden"]),children:a("div",{className:"flex items-center gap-x-2 truncate",children:t.name})}),a("div",{className:b(["flex gap-x-2"]),children:[!i&&a(V,{children:a("div",{className:b(["text-xs text-gray-400"]),children:["• Render time: ",t.totalTime.toFixed(0),"ms"]})}),a("div",{className:b(["text-xs text-gray-400 mb-4"]),children:["• Renders: ",t.count,"x"]})]})]})]}),r&&!s&&a("div",{className:b(["w-full mb-4 bg-[#0A0A0A] border border-[#27272A] rounded-sm overflow-hidden flex relative"]),children:[a("button",{onClick:()=>{o(!1),localStorage.setItem("react-scan-tip-shown","false")},className:b(["absolute right-2 top-2 rounded-sm p-1 hover:bg-[#18181B]"]),children:a(Fn,{size:12})}),a("div",{className:b(["w-1 bg-[#d36cff]"])}),a("div",{className:b(["flex-1"]),children:[a("div",{className:b(["px-3 py-2 text-gray-100 text-xs font-semibold"]),children:"How to stop renders"}),a("div",{className:b(["px-3 pb-2 text-gray-400 text-[10px]"]),children:"Stop the following props, state and context from changing between renders, and wrap the component in React.memo if not already"})]})]}),s&&a("div",{className:b(["w-full mb-4 bg-[#0A0A0A] border border-[#27272A] rounded-sm overflow-hidden flex"]),children:[a("div",{className:b(["w-1 bg-[#d36cff]"])}),a("div",{className:b(["flex-1"]),children:[a("div",{className:b(["px-3 py-2 text-gray-100 text-sm font-semibold"]),children:"No changes detected"}),a("div",{className:b(["px-3 pb-2 text-gray-400 text-xs"]),children:"This component would not of rendered if it was memoized"})]})]}),a("div",{className:b(["flex w-full"]),children:[a("div",{className:b(["flex flex-col border border-[#27272A] rounded-l-sm overflow-hidden w-1/3"]),children:[a("div",{className:b(["text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed Props"}),t.changes.props.length>0?t.changes.props.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:b(["flex flex-col justify-between items-center border-t overflow-x-auto border-[#27272A] px-1 py-1 text-wrap bg-[#0A0A0A] text-[10px]"]),children:[a("span",{className:b(["text-white "]),children:l.name}),a("div",{className:b([" text-[8px]  text-[#d36cff] pl-1 py-1 "]),children:[l.count,"/",t.count,"x"]})]},l.name)):a("div",{className:b(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A]"]),children:"No changes"})]}),a("div",{className:b(["flex flex-col border border-[#27272A] border-l-0 overflow-hidden w-1/3"]),children:[a("div",{className:b([" text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed State"}),t.changes.state.length>0?t.changes.state.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:b(["flex flex-col justify-between items-center border-t overflow-x-auto border-[#27272A] px-1 py-1 text-wrap bg-[#0A0A0A] text-[10px]"]),children:[a("span",{className:b(["text-white "]),children:["index ",l.index]}),a("div",{className:b(["rounded-full  text-[#d36cff] pl-1 py-1 text-[8px]"]),children:[l.count,"/",t.count,"x"]})]},l.index)):a("div",{className:b(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A]"]),children:"No changes"})]}),a("div",{className:b(["flex flex-col border border-[#27272A] border-l-0 rounded-r-sm overflow-hidden w-1/3"]),children:[a("div",{className:b([" text-[14px] font-semibold px-2 py-2 bg-[#18181B] text-white flex justify-center"]),children:"Changed Context"}),t.changes.context.length>0?t.changes.context.toSorted((l,c)=>c.count-l.count).map(l=>a("div",{className:b(["flex flex-col justify-between items-center border-t  border-[#27272A] px-1 py-1 bg-[#0A0A0A] text-[10px] overflow-x-auto"]),children:[a("span",{className:b(["text-white "]),children:l.name}),a("div",{className:b(["rounded-full text-[#d36cff] pl-1 py-1 text-[8px] text-wrap"]),children:[l.count,"/",t.count,"x"]})]},l.name)):a("div",{className:b(["flex items-center justify-center h-full bg-[#0A0A0A] text-[#A1A1AA] border-t border-[#27272A] py-2"]),children:"No changes"})]})]})]})},vu=()=>{const{notificationState:e,setNotificationState:t}=Te(),[n,r]=W("..."),o=M(null);if(j(()=>{const i=setInterval(()=>{r(s=>s==="..."?"":s+".")},500);return()=>clearInterval(i)},[]),!e.selectedEvent)return a("div",{ref:o,className:b(["h-full w-full flex flex-col items-center justify-center relative py-2 px-4"]),children:[a("div",{className:b(["p-2 flex justify-center items-center border-[#27272A] absolute top-0 right-0"]),children:a("button",{onClick:()=>{ie.value={view:"none"}},children:a(Fn,{size:18,className:"text-[#6F6F78]"})})}),a("div",{className:b(["flex flex-col items-start pt-5 bg-[#0A0A0A] p-5 rounded-sm max-w-md"," shadow-lg"]),children:a("div",{className:b(["flex flex-col items-start gap-y-4"]),children:[a("div",{className:b(["flex items-center"]),children:a("span",{className:b(["text-zinc-400 font-medium text-[17px]"]),children:["Scanning for slowdowns",n]})}),e.events.length!==0&&a("p",{className:b(["text-xs"]),children:["Click on an item in the"," ",a("span",{className:b(["text-purple-400"]),children:"History"})," list to get started"]}),a("p",{className:b(["text-zinc-600 text-xs"]),children:"You don't need to keep this panel open for React Scan to record slowdowns"}),a("p",{className:b(["text-zinc-600 text-xs"]),children:"Enable audio alerts to hear a delightful ding every time a large slowdown is recorded"}),a("button",{onClick:()=>{if(e.audioNotificationsOptions.enabled){t(s=>{var l,c;return((l=s.audioNotificationsOptions.audioContext)==null?void 0:l.state)!=="closed"&&((c=s.audioNotificationsOptions.audioContext)==null||c.close()),localStorage.setItem("react-scan-notifications-audio","false"),{...s,audioNotificationsOptions:{audioContext:null,enabled:!1}}});return}localStorage.setItem("react-scan-notifications-audio","true");const i=new AudioContext;Kr(i),t(s=>({...s,audioNotificationsOptions:{enabled:!0,audioContext:i}}))},className:b(["px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-sm w-full"," text-sm flex items-center gap-x-2 justify-center"]),children:e.audioNotificationsOptions.enabled?a(V,{children:a("span",{className:"flex items-center gap-x-1",children:"Disable audio alerts"})}):a(V,{children:a("span",{className:"flex items-center gap-x-1",children:"Enable audio alerts"})})})]})})]});switch(e.route){case"render-visualization":return a(ln,{children:a(mu,{selectedEvent:e.selectedEvent})});case"render-explanation":{if(!e.selectedFiber)throw new Error("Invariant: must have selected fiber when viewing render explanation");return a(ln,{children:a(wu,{selectedFiber:e.selectedFiber,selectedEvent:e.selectedEvent})})}case"other-visualization":return a(ln,{children:a("div",{className:b(["flex w-full h-full flex-col overflow-y-auto"]),id:"overview-scroll-container",children:a(cu,{selectedEvent:e.selectedEvent})})});case"optimize":return a(ln,{children:a(su,{selectedEvent:e.selectedEvent})})}e.route},ln=({children:e})=>{const{notificationState:t}=Te();if(!t.selectedEvent)throw new Error("Invariant: d must have selected event when viewing render explanation");return a("div",{className:b(["w-full h-full flex flex-col gap-y-2"]),children:[a("div",{className:b(["h-[50px] w-full"]),children:a(eu,{selectedEvent:t.selectedEvent})}),a("div",{className:b(["h-calc(100%-50px) flex flex-col overflow-y-auto px-3"]),children:e})]})},xu=({selectedEvent:e})=>{const t=Zt(e);switch(e.kind){case"interaction":return a("div",{className:b(["w-full flex border-b border-[#27272A] min-h-[48px]"]),children:a("div",{className:b(["min-w-fit w-full justify-start flex items-center border-r border-[#27272A] pl-5 pr-2 text-sm gap-x-4"]),children:[a("div",{className:b(["flex items-center gap-x-2 "]),children:[a("span",{className:b(["text-[#5a5a5a] mr-0.5"]),children:e.type==="click"?"Clicked ":"Typed in "}),a("span",{children:Yt(e.componentPath)}),a("div",{className:b(["w-fit flex items-center justify-center h-fit text-white px-1 rounded-sm font-semibold text-[10px] whitespace-nowrap",t==="low"&&"bg-green-500/50",t==="needs-improvement"&&"bg-[#b77116]",t==="high"&&"bg-[#b94040]"]),children:[xe(e.timing).toFixed(0),"ms processing time"]})]}),a("div",{className:b(["flex items-center gap-x-2  justify-end ml-auto"]),children:a("div",{className:b(["p-2 flex justify-center items-center border-[#27272A]"]),children:a("button",{onClick:()=>{ie.value={view:"none"}},title:"Close",children:a(Fn,{size:18,className:"text-[#6F6F78]"})})})})]})});case"dropped-frames":return a("div",{className:b(["w-full flex border-b border-[#27272A] min-h-[48px]"]),children:a("div",{className:b(["min-w-fit w-full justify-start flex items-center border-r border-[#27272A] pl-5 pr-2 text-sm gap-x-4"]),children:[a("div",{className:b(["flex items-center gap-x-2 "]),children:["FPS Drop",a("div",{className:b(["w-fit flex items-center justify-center h-fit text-white px-1 rounded-sm font-semibold text-[10px] whitespace-nowrap",t==="low"&&"bg-green-500/50",t==="needs-improvement"&&"bg-[#b77116]",t==="high"&&"bg-[#b94040]"]),children:["dropped to ",e.fps," FPS"]})]}),a("div",{className:b(["flex items-center gap-x-2 w-2/4 justify-end ml-auto"]),children:a("div",{className:b(["p-2 flex justify-center items-center border-[#27272A]"]),children:a("button",{onClick:()=>{ie.value={view:"none"}},children:a(Fn,{size:18,className:"text-[#6F6F78]"})})})})]})})}},bu=({flashingItemsCount:e,totalEvents:t})=>{const[n,r]=W(!1),o=M(0),i=M(0);return j(()=>{if(o.current>=t)return;const s=Date.now(),l=250,c=s-i.current;if(c>=l){r(!1);const d=setTimeout(()=>{o.current=t,i.current=Date.now(),r(!0),setTimeout(()=>{r(!1)},2e3)},50);return()=>clearTimeout(d)}else{const d=l-c,p=setTimeout(()=>{r(!1),setTimeout(()=>{o.current=t,i.current=Date.now(),r(!0),setTimeout(()=>{r(!1)},2e3)},50)},d);return()=>clearTimeout(p)}},[e]),n},gi=({item:e,shouldFlash:t})=>{var l;const[n,r]=W(!1),o=e.events.map(Zt).reduce((c,d)=>{switch(d){case"high":return"high";case"needs-improvement":return c==="high"?"high":"needs-improvement";case"low":return c}},"low"),i=e.events.reduce((c,d)=>t(d.id)?c+1:c,0),s=bu({flashingItemsCount:i,totalEvents:e.events.length});return a("div",{className:b(["flex flex-col gap-y-0.5"]),children:[a("button",{onClick:()=>r(c=>!c),className:b(["pl-2 py-1.5  text-sm flex items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",s&&!n&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:b(["w-4/5 flex items-center justify-start h-full text-xs truncate gap-x-1.5"]),children:[a("span",{className:b(["min-w-fit"]),children:a(Ra,{className:b(["text-[#A1A1AA] transition-transform",n?"rotate-90":""]),size:14},`chevron-${e.timestamp}`)}),a("span",{className:b(["text-xs"]),children:e.kind==="collapsed-frame-drops"?"FPS Drops":Yt(((l=e.events.at(0))==null?void 0:l.componentPath)??[])})]}),a("div",{className:b(["ml-auto min-w-fit flex justify-end items-center"]),children:a("div",{style:{lineHeight:"10px"},className:b(["w-fit flex items-center text-[10px] justify-center h-full text-white px-1 py-1 rounded-sm font-semibold",o==="low"&&"bg-green-500/60",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:["x",e.events.length]})})]}),n&&a(yu,{children:e.events.toSorted((c,d)=>d.timestamp-c.timestamp).map(c=>a(Da,{event:c,shouldFlash:t(c.id)}))})]})},yu=({children:e})=>a("div",{className:"relative pl-6 flex flex-col gap-y-1",children:[a("div",{className:"absolute left-3 top-0 bottom-0 w-px bg-[#27272A]"}),e]}),ku=e=>{const t=M([]),[n,r]=W(new Set),o=M(!0);return j(()=>{if(o.current){o.current=!1,t.current=e;return}const i=new Set(e.map(c=>c.id)),s=new Set(t.current.map(c=>c.id)),l=new Set;i.forEach(c=>{s.has(c)||l.add(c)}),l.size>0&&(r(l),setTimeout(()=>{r(new Set)},2e3)),t.current=e},[e]),i=>n.has(i)},_u=({shouldFlash:e})=>{const[t,n]=W(e);return j(()=>{if(e){n(!0);const r=setTimeout(()=>{n(!1)},1e3);return()=>clearTimeout(r)}},[e]),t},Da=({event:e,shouldFlash:t})=>{var s,l;const{notificationState:n,setNotificationState:r}=Te(),o=Zt(e),i=_u({shouldFlash:t});switch(e.kind){case"interaction":return a("button",{onClick:()=>{r(c=>({...c,selectedEvent:e,route:"render-visualization",selectedFiber:null}))},className:b(["pl-2 py-1.5  text-sm flex w-full items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",e.id===((s=n.selectedEvent)==null?void 0:s.id)&&"bg-[#18181B]",i&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:b(["w-4/5 flex items-center justify-start h-full gap-x-1.5"]),children:[a("span",{className:b(["min-w-fit text-xs"]),children:Fe(()=>{switch(e.type){case"click":return a(Jd,{size:14});case"keyboard":return a(Kd,{size:14})}})}),a("span",{className:b(["text-xs pr-1 truncate"]),children:Yt(e.componentPath)})]}),a("div",{className:b([" min-w-fit flex justify-end items-center ml-auto"]),children:a("div",{style:{lineHeight:"10px"},className:b(["gap-x-0.5 w-fit flex items-end justify-center h-full text-white px-1 py-1 rounded-sm font-semibold text-[10px]",o==="low"&&"bg-green-500/50",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:a("div",{style:{lineHeight:"10px"},className:b(["text-[10px] text-white flex items-end"]),children:[xe(e.timing).toFixed(0),"ms"]})})})]});case"dropped-frames":return a("button",{onClick:()=>{r(c=>({...c,selectedEvent:e,route:"render-visualization",selectedFiber:null}))},className:b(["pl-2 py-1.5  w-full text-sm flex items-center rounded-sm hover:bg-[#18181B] relative overflow-hidden",e.id===((l=n.selectedEvent)==null?void 0:l.id)&&"bg-[#18181B]",i&&"after:absolute after:inset-0 after:bg-purple-500/30 after:animate-[fadeOut_1s_ease-out_forwards]"]),children:[a("div",{className:b(["w-4/5 flex items-center justify-start h-full text-xs truncate"]),children:[a(Qd,{size:14,className:"mr-1.5"})," FPS Drop"]}),a("div",{className:b([" min-w-fit flex justify-end items-center ml-auto"]),children:a("div",{style:{lineHeight:"10px"},className:b(["w-fit flex items-center justify-center h-full text-white px-1 py-1 rounded-sm text-[10px] font-bold",o==="low"&&"bg-green-500/60",o==="needs-improvement"&&"bg-[#b77116] text-[10px]",o==="high"&&"bg-[#b94040]"]),children:[e.fps," FPS"]})})]})}},Su=e=>e.reduce((n,r)=>{const o=n.at(-1);if(!o)return[{kind:"single",event:r,timestamp:r.timestamp}];switch(o.kind){case"collapsed-keyboard":return r.kind==="interaction"&&r.type==="keyboard"&&r.componentPath.join("-")===o.events[0].componentPath.join("-")?[...n.filter(s=>s!==o),{kind:"collapsed-keyboard",events:[...o.events,r],timestamp:Math.max(...[...o.events,r].map(s=>s.timestamp))}]:[...n,{kind:"single",event:r,timestamp:r.timestamp}];case"single":return o.event.kind==="interaction"&&o.event.type==="keyboard"&&r.kind==="interaction"&&r.type==="keyboard"&&o.event.componentPath.join("-")===r.componentPath.join("-")?[...n.filter(s=>s!==o),{kind:"collapsed-keyboard",events:[o.event,r],timestamp:Math.max(o.event.timestamp,r.timestamp)}]:o.event.kind==="dropped-frames"&&r.kind==="dropped-frames"?[...n.filter(s=>s!==o),{kind:"collapsed-frame-drops",events:[o.event,r],timestamp:Math.max(o.event.timestamp,r.timestamp)}]:[...n,{kind:"single",event:r,timestamp:r.timestamp}];case"collapsed-frame-drops":return r.kind==="dropped-frames"?[...n.filter(s=>s!==o),{kind:"collapsed-frame-drops",events:[...o.events,r],timestamp:Math.max(...[...o.events,r].map(s=>s.timestamp))}]:[...n,{kind:"single",event:r,timestamp:r.timestamp}]}},[]),La=(e=150)=>{const{notificationState:t}=Te(),[n,r]=W(t.events);return j(()=>{setTimeout(()=>{r(t.events)},e)},[t.events]),[n,r]},Cu=()=>{const{notificationState:e,setNotificationState:t}=Te(),n=ku(e.events),[r,o]=La(),i=Su(r).toSorted((s,l)=>l.timestamp-s.timestamp);return a("div",{className:b(["w-full h-full gap-y-2 flex flex-col border-r border-[#27272A] overflow-y-auto"]),children:[a("div",{className:b(["text-sm text-[#65656D] pl-3 pr-1 w-full flex items-center justify-between"]),children:[a("span",{children:"History"}),a(Pa,{wrapperProps:{className:"h-full flex items-center justify-center ml-auto"},triggerContent:a("button",{className:b(["hover:bg-[#18181B] rounded-full p-2"]),title:"Clear all events",onClick:()=>{Vt.getState().actions.clear(),t(s=>({...s,selectedEvent:null,selectedFiber:null,route:s.route==="other-visualization"?"other-visualization":"render-visualization"})),o([])},children:a(Zd,{className:b([""]),size:16})}),children:a("div",{className:b(["w-full flex justify-center"]),children:"Clear all events"})})]}),a("div",{className:b(["flex flex-col px-1 gap-y-1"]),children:[i.length===0&&a("div",{className:b(["flex items-center justify-center text-zinc-500 text-sm py-4"]),children:"No Events"}),i.map(s=>Fe(()=>{switch(s.kind){case"collapsed-keyboard":return a(gi,{shouldFlash:n,item:s});case"single":return a(Da,{event:s.event,shouldFlash:n(s.event.id)},s.event.id);case"collapsed-frame-drops":return a(gi,{shouldFlash:n,item:s})}}))]})]})},Tu=e=>Object.values(e).map(n=>({id:Ie(),totalTime:n.nodeInfo.reduce((r,o)=>r+o.selfTime,0),count:n.nodeInfo.length,name:n.nodeInfo[0].name,deletedAll:!1,parents:n.parents,hasMemoCache:n.hasMemoCache,wasFiberRenderMount:n.wasFiberRenderMount,elements:n.nodeInfo.map(r=>r.element),changes:{context:n.changes.fiberContext.current.filter(r=>n.changes.fiberContext.changesCounts.get(r.name)).map(r=>({name:String(r.name),count:n.changes.fiberContext.changesCounts.get(r.name)??0})),props:n.changes.fiberProps.current.filter(r=>n.changes.fiberProps.changesCounts.get(r.name)).map(r=>({name:String(r.name),count:n.changes.fiberProps.changesCounts.get(r.name)??0})),state:n.changes.fiberState.current.filter(r=>n.changes.fiberState.changesCounts.get(Number(r.name))).map(r=>({index:r.name,count:n.changes.fiberState.changesCounts.get(Number(r.name))??0}))}})),Nu=e=>{j(()=>{const n=setInterval(()=>{e.forEach(r=>{r.groupedFiberRenders&&r.groupedFiberRenders.forEach(o=>{if(o.deletedAll)return;if(!o.elements||o.elements.length===0){o.deletedAll=!0;return}const i=o.elements.length;o.elements=o.elements.filter(s=>s&&s.isConnected),o.elements.length===0&&i>0&&(o.deletedAll=!0)})})},5e3);return()=>{clearInterval(n)}},[e])},Oa=()=>{const e=jd(),t=[];return Nu(t),e.state.events.forEach(n=>{const r=n.kind==="interaction"?n.data.meta.detailedTiming.fiberRenders:n.data.meta.fiberRenders,o=Tu(r),i=o.reduce((s,l)=>s+l.totalTime,0);switch(n.kind){case"interaction":{const{commitEnd:s,jsEndDetail:l,interactionStartDetail:c,rafStart:d}=n.data.meta.detailedTiming,p=Math.max(0,l-c-i),u=Math.max(n.data.meta.latency-(s-c),0);t.push({componentPath:n.data.meta.detailedTiming.componentPath,groupedFiberRenders:o,id:n.id,kind:"interaction",memory:null,timestamp:n.data.startAt,type:n.data.meta.detailedTiming.interactionType==="keyboard"?"keyboard":"click",timing:{renderTime:i,kind:"interaction",otherJSTime:p,framePreparation:d-l,frameConstruction:s-d,frameDraw:u}});return}case"long-render":{t.push({kind:"dropped-frames",id:n.id,memory:null,timing:{kind:"dropped-frames",renderTime:i,otherTime:n.data.meta.latency},groupedFiberRenders:o,timestamp:n.data.startAt,fps:n.data.meta.fps});return}}}),t},Eu=1e3,zu=()=>{const{notificationState:e,setNotificationState:t}=Te(),n=M(null),r=M(null),o=M(0),[i]=La(),s=i.filter(l=>Zt(l)==="high").length;return j(()=>{const l=localStorage.getItem("react-scan-notifications-audio");if(l!=="false"&&l!=="true"){localStorage.setItem("react-scan-notifications-audio","false");return}if(l!=="false"){t(d=>d.audioNotificationsOptions.enabled?d:{...d,audioNotificationsOptions:{enabled:!0,audioContext:new AudioContext}});return}},[]),j(()=>{const{audioNotificationsOptions:l}=e;if(!l.enabled||s===0||n.current&&n.current>=s)return;r.current&&clearTimeout(r.current);const d=Date.now()-o.current,p=Math.max(0,Eu-d);r.current=setTimeout(()=>{Kr(l.audioContext),n.current=s,o.current=Date.now(),r.current=null},p)},[s]),j(()=>{s===0&&(n.current=null)},[s]),j(()=>()=>{r.current&&clearTimeout(r.current)},[]),null},Au=Jr((e,t)=>{const n=Oa(),[r,o]=W({detailsExpanded:!1,events:n,filterBy:"latest",moreInfoExpanded:!1,route:"render-visualization",selectedEvent:n.toSorted((i,s)=>i.timestamp-s.timestamp).at(-1)??null,selectedFiber:null,routeMessage:null,audioNotificationsOptions:{enabled:!1,audioContext:null}});return r.events=n,a(Fa.Provider,{value:{notificationState:r,setNotificationState:o,setRoute:({route:i,routeMessage:s})=>{o(l=>{const c={...l,route:i,routeMessage:s};switch(i){case"render-visualization":return Ft(),{...c,selectedFiber:null};case"optimize":return Ft(),{...c,selectedFiber:null};case"other-visualization":return Ft(),{...c,selectedFiber:null};case"render-explanation":return Ft(),c}})}},children:[a(zu,{}),a(Iu,{ref:t})]})}),Iu=Jr((e,t)=>{var r;const{notificationState:n}=Te();return a("div",{ref:t,className:b(["h-full w-full flex flex-col"]),children:[n.selectedEvent&&a("div",{className:b(["w-full h-[48px] flex flex-col",n.moreInfoExpanded&&"h-[235px]",n.moreInfoExpanded&&n.selectedEvent.kind==="dropped-frames"&&"h-[150px]"]),children:[a(xu,{selectedEvent:n.selectedEvent}),n.moreInfoExpanded&&a(Mu,{})]}),a("div",{className:b(["flex ",n.selectedEvent?"h-[calc(100%-48px)]":"h-full",n.moreInfoExpanded&&"h-[calc(100%-200px)]",n.moreInfoExpanded&&((r=n.selectedEvent)==null?void 0:r.kind)==="dropped-frames"&&"h-[calc(100%-150px)]"]),children:[a("div",{className:b(["h-full min-w-[200px]"]),children:a(Cu,{})}),a("div",{className:b(["w-[calc(100%-200px)] h-full overflow-y-auto"]),children:a(vu,{})})]})]})}),Mu=()=>{const{notificationState:e}=Te();if(!e.selectedEvent)throw new Error("Invariant must have selected event for more info");const t=e.selectedEvent;return a("div",{className:b(["px-4 py-2 border-b border-[#27272A] bg-[#18181B]/50 h-[calc(100%-40px)]",t.kind==="dropped-frames"&&"h-[calc(100%-25px)]"]),children:a("div",{className:b(["flex flex-col gap-y-4 h-full"]),children:Fe(()=>{switch(t.kind){case"interaction":return a(V,{children:[a("div",{className:b(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:t.type==="click"?"Clicked component location":"Typed in component location"}),a("div",{className:"font-mono text-[#E4E4E7] flex items-center bg-[#27272A] pl-2 py-1 rounded-sm overflow-x-auto",children:t.componentPath.toReversed().map((n,r)=>a(V,{children:[a("span",{style:{lineHeight:"14px"},className:"text-[10px] whitespace-nowrap",children:n},n),r<t.componentPath.length-1&&a("span",{className:"text-[#6F6F78] mx-0.5",children:"‹"})]}))})]}),a("div",{className:b(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Total Time"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:[xe(t.timing).toFixed(0),"ms"]})]}),a("div",{className:b(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Occurred"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:`${((Date.now()-t.timestamp)/1e3).toFixed(0)}s ago`})]})]});case"dropped-frames":return a(V,{children:[a("div",{className:b(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Total Time"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:[xe(t.timing).toFixed(0),"ms"]})]}),a("div",{className:b(["flex items-center gap-x-3"]),children:[a("span",{className:"text-[#6F6F78] text-xs font-medium",children:"Occurred"}),a("span",{className:"text-[#E4E4E7] bg-[#27272A] px-1.5 py-1 rounded-sm text-xs",children:`${((Date.now()-t.timestamp)/1e3).toFixed(0)}s ago`})]})]})}})})})},Fu=Qr(()=>{var f;const e=Oa(),[t,n]=W(e);j(()=>{const h=setTimeout(()=>{n(e)},600);return()=>{clearTimeout(h)}},[e]);const r=E.inspectState,o=r.value.kind==="inspecting",i=r.value.kind==="focused",[s,l]=W([]),c=de(()=>{switch(E.inspectState.value.kind){case"inspecting":{ie.value={view:"none"},E.inspectState.value={kind:"inspect-off"};return}case"focused":{ie.value={view:"inspector"},E.inspectState.value={kind:"inspecting",hoveredDomElement:null};return}case"inspect-off":{ie.value={view:"none"},E.inspectState.value={kind:"inspecting",hoveredDomElement:null};return}case"uninitialized":return}},[]),d=de(h=>{if(h.preventDefault(),h.stopPropagation(),!q.instrumentation)return;const g=!q.instrumentation.isPaused.value;q.instrumentation.isPaused.value=g;const v=Ue("react-scan-options");Se("react-scan-options",{...v,enabled:!g})},[]);Ut(()=>{E.inspectState.value.kind==="uninitialized"&&(E.inspectState.value={kind:"inspect-off"})});let p=null,u="#999";return o?(p=a(le,{name:"icon-inspect"}),u="#8e61e3"):i?(p=a(le,{name:"icon-focus"}),u="#8e61e3"):(p=a(le,{name:"icon-inspect"}),u="#999"),Vr(()=>{if(ie.value.view!=="notifications")return;const h=new Set(e.map(g=>g.id));l([...h.values()])},[e.length,ie.value.view]),a("div",{className:"flex max-h-9 min-h-9 flex-1 items-stretch overflow-hidden",children:[a("div",{className:"h-full flex items-center min-w-fit",children:a("button",{type:"button",id:"react-scan-inspect-element",title:"Inspect element",onClick:c,className:"button flex items-center justify-center h-full w-full pl-3 pr-2.5",style:{color:u},children:p})}),a("div",{className:"h-full flex items-center justify-center",children:a("button",{type:"button",id:"react-scan-notifications",title:"Notifications",onClick:()=>{switch(E.inspectState.value.kind!=="inspect-off"&&(E.inspectState.value={kind:"inspect-off"}),ie.value.view){case"inspector":{E.inspectState.value={kind:"inspect-off"};const h=new Set(e.map(g=>g.id));l([...h.values()]),ie.value={view:"notifications"};return}case"notifications":{ie.value={view:"none"};return}case"none":{const h=new Set(e.map(g=>g.id));l([...h.values()]),ie.value={view:"notifications"};return}}},className:"button flex items-center justify-center h-full pl-2.5 pr-2.5",style:{color:u},children:a(Yd,{events:t.filter(h=>!s.includes(h.id)).map(h=>Zt(h)==="high"),size:16,className:b(["text-[#999]",ie.value.view==="notifications"&&"text-[#8E61E3]"])})})}),a(yd,{checked:!((f=q.instrumentation)!=null&&f.isPaused.value),onChange:d,className:"place-self-center",title:"Outline Re-renders"}),q.options.value.showFPS&&a(_d,{})]})}),Ru=dt(()=>E.inspectState.value.kind==="inspecting"),Pu=dt(()=>b("relative","flex-1","flex flex-col","rounded-t-lg","overflow-hidden","opacity-100","transition-[opacity]",Ru.value&&"opacity-0 duration-0 delay-0")),$u=dt(()=>ie.value.view==="inspector"),Du=dt(()=>ie.value.view==="notifications"),Lu=()=>a("div",{className:b("flex flex-1 flex-col","overflow-hidden z-10","rounded-lg","bg-black","opacity-100","transition-[border-radius]","peer-hover/left:rounded-l-none","peer-hover/right:rounded-r-none","peer-hover/top:rounded-t-none","peer-hover/bottom:rounded-b-none"),children:[a("div",{className:Pu,children:[a(bd,{}),a("div",{className:b("relative","flex-1 flex","text-white","bg-[#0A0A0A]","transition-opacity delay-150","overflow-hidden","border-b border-[#222]"),children:[a(wi,{isOpen:$u,children:a(Tc,{})}),a(wi,{isOpen:Du,children:a(Au,{})})]})]}),a(Fu,{})]}),wi=({isOpen:e,children:t})=>a("div",{className:b("flex-1","opacity-0","overflow-y-auto overflow-x-hidden","transition-opacity delay-0","pointer-events-none",e.value&&"opacity-100 delay-150 pointer-events-auto"),children:a("div",{className:"absolute inset-0 flex",children:t})}),cn=(e,t,n)=>e+(t-e)*n,dr={frameInterval:1e3/60,speeds:{fast:.51,slow:.1,off:0}},mt=Le&&window.devicePixelRatio||1,Ou=()=>{const e=M(null),t=M(null),n=M(null),r=M(null),o=M(null),i=M(0),s=M(),l=M(new Map),c=M(!1),d=M(0),p=(w,k,_,N)=>{w.save(),w.strokeStyle="white",w.fillStyle="white",w.lineWidth=1.5;const z=N*.6,F=N*.5,U=k+(N-z)/2,X=_;w.beginPath(),w.arc(U+z/2,X+F/2,z/2,Math.PI,0,!1),w.stroke();const ee=N*.8,J=N*.5,re=k+(N-ee)/2,K=_+F/2;w.fillRect(re,K,ee,J),w.restore()},u=(w,k,_,N)=>{if(!N)return;const z=24,F=8,X=((N==null?void 0:N.type)&&ve(N.type))??"Unknown";w.save(),w.font="12px system-ui, -apple-system, sans-serif";const J=w.measureText(X).width,re=_==="locked"?14:0,K=_==="locked"?6:0,Z=J+F*2+re+K,te=k.left,be=k.top-z-4;if(w.fillStyle="rgb(37, 37, 38, .75)",w.beginPath(),w.roundRect(te,be,Z,z,3),w.fill(),_==="locked"){const Qt=te+F,en=be+(z-re)/2+2;p(w,Qt,en,re),r.current={x:Qt,y:en,width:re,height:re}}else r.current=null;w.fillStyle="white",w.textBaseline="middle";const ut=te+F+(_==="locked"?re+K:0);w.fillText(X,ut,be+z/2),w.restore()},f=(w,k,_,N)=>{if(!n.current)return;const z=n.current;k.clearRect(0,0,w.width,w.height),k.strokeStyle="rgba(142, 97, 227, 0.5)",k.fillStyle="rgba(173, 97, 230, 0.10)",_==="locked"?k.setLineDash([]):k.setLineDash([4]),k.lineWidth=1,k.fillRect(z.left,z.top,z.width,z.height),k.strokeRect(z.left,z.top,z.width,z.height),u(k,z,_,N)},h=(w,k,_,N,z,F)=>{const U=q.options.value.animationSpeed,X=dr.speeds[U]??dr.speeds.off,ee=J=>{if(J-d.current<dr.frameInterval){i.current=requestAnimationFrame(ee);return}if(d.current=J,!n.current){cancelAnimationFrame(i.current);return}n.current={left:cn(n.current.left,_.left,X),top:cn(n.current.top,_.top,X),width:cn(n.current.width,_.width,X),height:cn(n.current.height,_.height,X)},f(w,k,N,z),Math.abs(n.current.left-_.left)>.1||Math.abs(n.current.top-_.top)>.1||Math.abs(n.current.width-_.width)>.1||Math.abs(n.current.height-_.height)>.1?i.current=requestAnimationFrame(ee):(n.current=_,f(w,k,N,z),cancelAnimationFrame(i.current),k.restore())};cancelAnimationFrame(i.current),clearTimeout(s.current),i.current=requestAnimationFrame(ee),s.current=setTimeout(()=>{cancelAnimationFrame(i.current),n.current=_,f(w,k,N,z),k.restore()},1e3)},g=(w,k,_,N,z)=>{if(k.save(),!n.current){n.current=_,f(w,k,N,z),k.restore();return}h(w,k,_,N,z)},v=async(w,k,_,N)=>{if(!w||!k||!_)return;const{parentCompositeFiber:z}=nt(w),F=await Nc(w);!z||!F||g(k,_,F,N,z)},y=()=>{for(const w of l.current.values())w==null||w()},m=w=>{const k=w.getContext("2d");k&&k.clearRect(0,0,w.width,w.height),n.current=null,r.current=null,o.current=null,w.classList.remove("fade-in"),c.current=!1},x=w=>{if(!e.current||c.current)return;const k=N=>{!e.current||N.propertyName!=="opacity"||!c.current||(e.current.removeEventListener("transitionend",k),m(e.current),w==null||w())},_=l.current.get("fade-out");_&&(_(),l.current.delete("fade-out")),e.current.addEventListener("transitionend",k),l.current.set("fade-out",()=>{var N;(N=e.current)==null||N.removeEventListener("transitionend",k)}),c.current=!0,e.current.classList.remove("fade-in"),requestAnimationFrame(()=>{var N;(N=e.current)==null||N.classList.add("fade-out")})},S=()=>{e.current&&(c.current=!1,e.current.classList.remove("fade-out"),requestAnimationFrame(()=>{var w;(w=e.current)==null||w.classList.add("fade-in")}))},C=w=>{w!==o.current&&(o.current=w,Er.has(w.tagName)?x():S(),E.inspectState.value={kind:"inspecting",hoveredDomElement:w})},T=()=>{!n.current||!e.current||c.current||x()},A=da(w=>{if(E.inspectState.peek().kind!=="inspecting"||!t.current)return;t.current.style.pointerEvents="none";const _=document.elementFromPoint((w==null?void 0:w.clientX)??0,(w==null?void 0:w.clientY)??0);if(t.current.style.removeProperty("pointer-events"),clearTimeout(s.current),_&&_!==e.current){const{parentCompositeFiber:N}=nt(_);if(N){const z=Nn(N);if(z){C(z);return}}}T()},32),H=(w,k)=>{const _=r.current;if(!_)return!1;const N=k.getBoundingClientRect(),z=k.width/N.width,F=k.height/N.height,U=(w.clientX-N.left)*z,X=(w.clientY-N.top)*F,ee=U/mt,J=X/mt;return ee>=_.x&&ee<=_.x+_.width&&J>=_.y&&J<=_.y+_.height},G=w=>{w.kind==="focused"&&(E.inspectState.value={kind:"inspecting",hoveredDomElement:w.focusedDomElement})},P=w=>{var X;const k=["react-scan-inspect-element","react-scan-power"];if(w.target instanceof HTMLElement&&k.includes(w.target.id))return;const _=(X=o.current)==null?void 0:X.tagName;if(_&&Er.has(_))return;w.preventDefault(),w.stopPropagation();const N=o.current??document.elementFromPoint(w.clientX,w.clientY);if(!N)return;const z=w.composedPath().at(0);if(z instanceof HTMLElement&&k.includes(z.id)){const ee=new MouseEvent(w.type,w);ee.__reactScanSyntheticEvent=!0,z.dispatchEvent(ee);return}const{parentCompositeFiber:F}=nt(N);if(!F)return;const U=Nn(F);if(!U){o.current=null,E.inspectState.value={kind:"inspect-off"};return}E.inspectState.value={kind:"focused",focusedDomElement:U,fiber:F}},Y=w=>{if(w.__reactScanSyntheticEvent)return;const k=E.inspectState.peek(),_=e.current;if(!(!_||!t.current)){if(H(w,_)){w.preventDefault(),w.stopPropagation(),G(k);return}k.kind==="inspecting"&&P(w)}},L=w=>{var N;if(w.key!=="Escape")return;const k=E.inspectState.peek();if(e.current&&((N=document.activeElement)==null?void 0:N.id)!=="react-scan-root"&&(ie.value={view:"none"},k.kind==="focused"||k.kind==="inspecting"))switch(w.preventDefault(),w.stopPropagation(),k.kind){case"focused":{S(),n.current=null,o.current=k.focusedDomElement,E.inspectState.value={kind:"inspecting",hoveredDomElement:k.focusedDomElement};break}case"inspecting":{x(()=>{Hn.value=!1,E.inspectState.value={kind:"inspect-off"}});break}}},R=(w,k,_)=>{var z;(z=l.current.get(w.kind))==null||z(),t.current&&w.kind!=="inspecting"&&(t.current.style.pointerEvents="none"),i.current&&cancelAnimationFrame(i.current);let N;switch(w.kind){case"inspect-off":x();return;case"inspecting":v(w.hoveredDomElement,k,_,"inspecting");break;case"focused":if(!w.focusedDomElement)return;o.current!==w.focusedDomElement&&(o.current=w.focusedDomElement),ie.value={view:"inspector"},v(w.focusedDomElement,k,_,"locked"),N=E.lastReportTime.subscribe(()=>{if(i.current&&n.current){const{parentCompositeFiber:F}=nt(w.focusedDomElement);F&&v(w.focusedDomElement,k,_,"locked")}}),N&&l.current.set(w.kind,N);break}},pe=(w,k)=>{const _=w.getBoundingClientRect();w.width=_.width*mt,w.height=_.height*mt,k.scale(mt,mt),k.save()},me=()=>{const w=E.inspectState.peek(),k=e.current;if(!k)return;const _=k==null?void 0:k.getContext("2d");_&&(cancelAnimationFrame(i.current),clearTimeout(s.current),pe(k,_),n.current=null,w.kind==="focused"&&w.focusedDomElement?v(w.focusedDomElement,k,_,"locked"):w.kind==="inspecting"&&w.hoveredDomElement&&v(w.hoveredDomElement,k,_,"inspecting"))},we=w=>{const k=E.inspectState.peek(),_=e.current;_&&(k.kind==="inspecting"||H(w,_))&&(w.preventDefault(),w.stopPropagation(),w.stopImmediatePropagation())};return j(()=>{const w=e.current;if(!w)return;const k=w==null?void 0:w.getContext("2d");if(!k)return;pe(w,k);const _=E.inspectState.subscribe(N=>{R(N,w,k)});return window.addEventListener("scroll",me,{passive:!0}),window.addEventListener("resize",me,{passive:!0}),document.addEventListener("pointermove",A,{passive:!0,capture:!0}),document.addEventListener("pointerdown",we,{capture:!0}),document.addEventListener("click",Y,{capture:!0}),document.addEventListener("keydown",L,{capture:!0}),()=>{y(),_(),window.removeEventListener("scroll",me),window.removeEventListener("resize",me),document.removeEventListener("pointermove",A,{capture:!0}),document.removeEventListener("click",Y,{capture:!0}),document.removeEventListener("pointerdown",we,{capture:!0}),document.removeEventListener("keydown",L,{capture:!0}),i.current&&cancelAnimationFrame(i.current),clearTimeout(s.current)}},[]),a(V,{children:[a("div",{ref:t,className:b("fixed top-0 left-0 w-screen h-screen","z-[214748365]"),style:{pointerEvents:"none"}}),a("canvas",{ref:e,dir:"ltr",className:b("react-scan-inspector-overlay","fixed top-0 left-0 w-screen h-screen","pointer-events-none","z-[214748367]")})]})},ju=class{constructor(e,t){this.width=e,this.height=t,this.maxWidth=e-$*2,this.maxHeight=t-$*2}rightEdge(e){return this.width-e-$}bottomEdge(e){return this.height-e-$}isFullWidth(e){return e>=this.maxWidth}isFullHeight(e){return e>=this.maxHeight}},gt,Xt=()=>{const e=window.innerWidth,t=window.innerHeight;return gt&&gt.width===e&&gt.height===t||(gt=new ju(e,t)),gt},Hu=(e,t,n,r,o)=>{if(n){if(e==="top-left")return"bottom-right";if(e==="top-right")return"bottom-left";if(e==="bottom-left")return"top-right";if(e==="bottom-right")return"top-left";const[i,s]=t.split("-");if(e==="left")return`${i}-right`;if(e==="right")return`${i}-left`;if(e==="top")return`bottom-${s}`;if(e==="bottom")return`top-${s}`}if(r){if(e==="left")return`${t.split("-")[0]}-right`;if(e==="right")return`${t.split("-")[0]}-left`}if(o){if(e==="top")return`bottom-${t.split("-")[1]}`;if(e==="bottom")return`top-${t.split("-")[1]}`}return t},Dt=(e,t,n)=>{const r=getComputedStyle(document.body).direction==="rtl",o=window.innerWidth,i=window.innerHeight,s=t===he.width,l=s?t:Math.min(t,o-$*2),c=s?n:Math.min(n,i-$*2);let d,p,u=$,f=o-l-$,h=$,g=i-c-$;switch(e){case"top-right":d=r?-u:f,p=h;break;case"bottom-right":d=r?-u:f,p=g;break;case"bottom-left":d=r?-f:u,p=g;break;case"top-left":d=r?-f:u,p=h;break;default:d=u,p=h;break}return s&&(r?d=Math.min(-u,Math.max(d,-f)):d=Math.max(u,Math.min(d,f)),p=Math.max(h,Math.min(p,g))),{x:d,y:p}},Wu=(e,t)=>{const[n,r]=t.split("-");return e!==n&&e!==r},Uu=(e,t,n,r)=>n&&r?!0:!n&&!r?Wu(e,t):n?e!==t.split("-")[0]:r?e!==t.split("-")[1]:!1,dn=(e,t,n)=>{const r=n?he.width:he.initialHeight,o=n?Xt().maxWidth:Xt().maxHeight,i=e+t;return Math.min(Math.max(r,i),o)},Bu=(e,t,n,r,o)=>{const i=getComputedStyle(document.body).direction==="rtl",s=window.innerWidth-$*2,l=window.innerHeight-$*2;let c=t.width,d=t.height,p=n.x,u=n.y;if(i&&e.includes("right")){const y=-n.x+t.width-$,m=Math.min(t.width+r,y);c=Math.min(s,Math.max(he.width,m)),p=n.x+(c-t.width)}if(i&&e.includes("left")){const y=window.innerWidth-n.x-$,m=Math.min(t.width-r,y);c=Math.min(s,Math.max(he.width,m))}if(!i&&e.includes("right")){const y=window.innerWidth-n.x-$,m=Math.min(t.width+r,y);c=Math.min(s,Math.max(he.width,m))}if(!i&&e.includes("left")){const y=n.x+t.width-$,m=Math.min(t.width-r,y);c=Math.min(s,Math.max(he.width,m)),p=n.x-(c-t.width)}if(e.includes("bottom")){const y=window.innerHeight-n.y-$,m=Math.min(t.height+o,y);d=Math.min(l,Math.max(he.initialHeight,m))}if(e.includes("top")){const y=n.y+t.height-$,m=Math.min(t.height-o,y);d=Math.min(l,Math.max(he.initialHeight,m)),u=n.y-(d-t.height)}let f=$,h=window.innerWidth-$-c,g=$,v=window.innerHeight-$-d;return i?p=Math.min(-f,Math.max(p,-h)):p=Math.max(f,Math.min(p,h)),u=Math.max(g,Math.min(u,v)),{newSize:{width:c,height:d},newPosition:{x:p,y:u}}},Vu=e=>{const t=Xt(),n={"top-left":Math.hypot(e.x,e.y),"top-right":Math.hypot(t.maxWidth-e.x,e.y),"bottom-left":Math.hypot(e.x,t.maxHeight-e.y),"bottom-right":Math.hypot(t.maxWidth-e.x,t.maxHeight-e.y)};let r="top-left";for(const o in n)n[o]<n[r]&&(r=o);return r},Yu=(e,t,n,r,o=100)=>{const i=n!==void 0?e-n:0,s=r!==void 0?t-r:0,l=window.innerWidth/2,c=window.innerHeight/2,d=i>o,p=i<-o,u=s>o,f=s<-o;if(d||p){const h=t>c;return d?h?"bottom-right":"top-right":h?"bottom-left":"top-left"}if(u||f){const h=e>l;return u?h?"bottom-right":"bottom-left":h?"top-right":"top-left"}return e>l?t>c?"bottom-right":"top-right":t>c?"bottom-left":"top-left"},un=({position:e})=>{const t=M(null),n=M(null),r=M(null),o=M(null);j(()=>{const l=t.current;if(!l)return;const c=()=>{l.classList.remove("pointer-events-none");const u=E.inspectState.value.kind==="focused",f=ie.value.view!=="none";(u||f)&&Uu(e,I.value.corner,I.value.dimensions.isFullWidth,I.value.dimensions.isFullHeight)?l.classList.remove("hidden","pointer-events-none","opacity-0"):l.classList.add("hidden","pointer-events-none","opacity-0")},d=I.subscribe(u=>{n.current!==null&&r.current!==null&&o.current!==null&&u.dimensions.width===n.current&&u.dimensions.height===r.current&&u.corner===o.current||(c(),n.current=u.dimensions.width,r.current=u.dimensions.height,o.current=u.corner)}),p=E.inspectState.subscribe(()=>{c()});return()=>{d(),p(),n.current=null,r.current=null,o.current=null}},[]);const i=de(l=>{l.preventDefault(),l.stopPropagation();const c=Sr.value;if(!c)return;const d=c.style,{dimensions:p}=I.value,u=l.clientX,f=l.clientY,h=p.width,g=p.height,v=p.position;I.value={...I.value,dimensions:{...p,isFullWidth:!1,isFullHeight:!1,width:h,height:g,position:v}};let y=null;const m=S=>{y||(d.transition="none",y=requestAnimationFrame(()=>{const{newSize:C,newPosition:T}=Bu(e,{width:h,height:g},v,S.clientX-u,S.clientY-f);d.transform=`translate3d(${T.x}px, ${T.y}px, 0)`,d.width=`${C.width}px`,d.height=`${C.height}px`;const A=Math.floor(C.width-Me/2),H=I.value.componentsTree.width,G=Math.min(A,Math.max(Me,H));I.value={...I.value,dimensions:{isFullWidth:!1,isFullHeight:!1,width:C.width,height:C.height,position:T},componentsTree:{...I.value.componentsTree,width:G}},y=null}))},x=()=>{y&&(cancelAnimationFrame(y),y=null),document.removeEventListener("pointermove",m),document.removeEventListener("pointerup",x);const{dimensions:S,corner:C}=I.value,T=Xt(),A=T.isFullWidth(S.width),H=T.isFullHeight(S.height),G=A&&H;let P=C;(G||A||H)&&(P=Vu(S.position));const Y=Dt(P,S.width,S.height),L=()=>{c.removeEventListener("transitionend",L)};c.addEventListener("transitionend",L),d.transform=`translate3d(${Y.x}px, ${Y.y}px, 0)`,I.value={...I.value,corner:P,dimensions:{isFullWidth:A,isFullHeight:H,width:S.width,height:S.height,position:Y},lastDimensions:{isFullWidth:A,isFullHeight:H,width:S.width,height:S.height,position:Y}},Se(We,{corner:P,dimensions:I.value.dimensions,lastDimensions:I.value.lastDimensions,componentsTree:I.value.componentsTree})};document.addEventListener("pointermove",m,{passive:!0}),document.addEventListener("pointerup",x)},[]),s=de(l=>{l.preventDefault(),l.stopPropagation();const c=Sr.value;if(!c)return;const d=c.style,{dimensions:p,corner:u}=I.value,f=Xt(),h=f.isFullWidth(p.width),g=f.isFullHeight(p.height),v=h&&g,y=(h||g)&&!v;let m=p.width,x=p.height;const S=Hu(e,u,v,h,g);e==="left"||e==="right"?(m=h?p.width:f.maxWidth,y&&(m=h?he.width:f.maxWidth)):(x=g?p.height:f.maxHeight,y&&(x=g?he.initialHeight:f.maxHeight)),v&&(e==="left"||e==="right"?m=he.width:x=he.initialHeight);const C=Dt(S,m,x),T={isFullWidth:f.isFullWidth(m),isFullHeight:f.isFullHeight(x),width:m,height:x,position:C},A=Math.floor(m-he.width/2),H=I.value.componentsTree.width,G=Math.floor(m*.3),P=h?Me:(e==="left"||e==="right")&&!h?Math.min(A,Math.max(Me,G)):Math.min(A,Math.max(Me,H));requestAnimationFrame(()=>{I.value={corner:S,dimensions:T,lastDimensions:p,componentsTree:{...I.value.componentsTree,width:P}},d.transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",d.width=`${m}px`,d.height=`${x}px`,d.transform=`translate3d(${C.x}px, ${C.y}px, 0)`}),Se(We,{corner:S,dimensions:T,lastDimensions:p,componentsTree:{...I.value.componentsTree,width:P}})},[]);return a("div",{ref:t,onPointerDown:i,onDblClick:s,className:b("absolute z-50","flex items-center justify-center","group","transition-colors select-none","peer",{"resize-left peer/left":e==="left","resize-right peer/right z-10":e==="right","resize-top peer/top":e==="top","resize-bottom peer/bottom":e==="bottom"}),children:a("span",{className:"resize-line-wrapper",children:a("span",{className:"resize-line",children:a(le,{name:"icon-ellipsis",size:18,className:b("text-neutral-400",(e==="left"||e==="right")&&"rotate-90")})})})})},vi={horizontal:{width:20,height:48},vertical:{width:48,height:20}},Xu=()=>{const e=M(null),t=M(!1),n=M(0),r=M(0),o=M(!1),i=de((f=!0)=>{if(!e.current)return;const{corner:h}=I.value;let g,v;if(Ce.value){const P=Ce.value.orientation||"horizontal",Y=vi[P];g=Y.width,v=Y.height}else if(t.current){const P=I.value.lastDimensions;g=dn(P.width,0,!0),v=dn(P.height,0,!1),o.current&&(o.current=!1)}else g=n.current,v=r.current;let m=Dt(h,g,v);if(Ce.value){const{corner:P,orientation:Y="horizontal"}=Ce.value,L=vi[Y];switch(P){case"top-left":m=Y==="horizontal"?{x:-1,y:$}:{x:$,y:-1};break;case"bottom-left":m=Y==="horizontal"?{x:-1,y:window.innerHeight-L.height-$}:{x:$,y:window.innerHeight-L.height+1};break;case"top-right":m=Y==="horizontal"?{x:window.innerWidth-L.width+1,y:$}:{x:window.innerWidth-L.width-$,y:-1};break;case"bottom-right":default:m=Y==="horizontal"?{x:window.innerWidth-L.width+1,y:window.innerHeight-L.height-$}:{x:window.innerWidth-L.width-$,y:window.innerHeight-L.height+1};break}}const x=g<he.width||v<he.initialHeight,S=f&&!x,C=e.current,T=C.style;let A=null;const H=()=>{qn(),C.removeEventListener("transitionend",H),A&&(cancelAnimationFrame(A),A=null)};C.addEventListener("transitionend",H),T.transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",A=requestAnimationFrame(()=>{T.width=`${g}px`,T.height=`${v}px`,T.transform=`translate3d(${m.x}px, ${m.y}px, 0)`,A=null});const G={isFullWidth:g>=window.innerWidth-$*2,isFullHeight:v>=window.innerHeight-$*2,width:g,height:v,position:m};I.value={corner:h,dimensions:G,lastDimensions:t?I.value.lastDimensions:g>n.current?G:I.value.lastDimensions,componentsTree:I.value.componentsTree},S&&Se(We,{corner:I.value.corner,dimensions:I.value.dimensions,lastDimensions:I.value.lastDimensions,componentsTree:I.value.componentsTree}),qn()},[]),s=de(f=>{if(f.preventDefault(),!e.current||f.target.closest("button"))return;const h=e.current,g=h.style,{dimensions:v}=I.value,y=f.clientX,m=f.clientY,x=v.position.x,S=v.position.y;let C=x,T=S,A=null,H=!1,G=y,P=m;const Y=R=>{A||(H=!0,G=R.clientX,P=R.clientY,A=requestAnimationFrame(()=>{const pe=G-y,me=P-m;C=Number(x)+pe,T=Number(S)+me,g.transition="none",g.transform=`translate3d(${C}px, ${T}px, 0)`;const we=C+v.width,w=T+v.height,k=Math.max(0,-C),_=Math.max(0,we-window.innerWidth),N=Math.max(0,-T),z=Math.max(0,w-window.innerHeight),F=Math.min(v.width,k+_),U=Math.min(v.height,N+z),X=F*v.height+U*v.width-F*U,ee=v.width*v.height;let J=X>ee*.35;if(!J&&q.options.value.showFPS){const re=C+v.width,K=re-100;J=re<=0||K>=window.innerWidth||T+v.height<=0||T>=window.innerHeight}if(J){const re=C+v.width/2,K=T+v.height/2,Z=window.innerWidth/2,te=window.innerHeight/2;let be;re<Z?be=K<te?"top-left":"bottom-left":be=K<te?"top-right":"bottom-right";let ut;const Qt=Math.max(k,_),en=Math.max(N,z);ut=Qt>en?"horizontal":"vertical",I.value={...I.value,corner:be,lastDimensions:{...v,position:Dt(be,v.width,v.height)}};const po={corner:be,orientation:ut};Ce.value=po,Se(gn,po),Se(We,I.value),i(!1),document.removeEventListener("pointermove",Y),document.removeEventListener("pointerup",L),A&&(cancelAnimationFrame(A),A=null)}A=null}))},L=()=>{if(!h)return;A&&(cancelAnimationFrame(A),A=null),document.removeEventListener("pointermove",Y),document.removeEventListener("pointerup",L);const R=Math.abs(G-y),pe=Math.abs(P-m),me=Math.sqrt(R*R+pe*pe);if(!H||me<60)return;const we=Yu(G,P,y,m,E.inspectState.value.kind==="focused"?80:40);if(we===I.value.corner){g.transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)";const _=I.value.dimensions.position;requestAnimationFrame(()=>{g.transform=`translate3d(${_.x}px, ${_.y}px, 0)`});return}const w=Dt(we,v.width,v.height);if(C===x&&T===S)return;const k=()=>{g.transition="none",qn(),h.removeEventListener("transitionend",k),A&&(cancelAnimationFrame(A),A=null)};h.addEventListener("transitionend",k),g.transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",requestAnimationFrame(()=>{g.transform=`translate3d(${w.x}px, ${w.y}px, 0)`}),I.value={corner:we,dimensions:{isFullWidth:v.isFullWidth,isFullHeight:v.isFullHeight,width:v.width,height:v.height,position:w},lastDimensions:I.value.lastDimensions,componentsTree:I.value.componentsTree},Se(We,{corner:we,dimensions:I.value.dimensions,lastDimensions:I.value.lastDimensions,componentsTree:I.value.componentsTree})};document.addEventListener("pointermove",Y),document.addEventListener("pointerup",L)},[]),l=de(f=>{if(f.preventDefault(),!e.current||!Ce.value)return;const{corner:h,orientation:g="horizontal"}=Ce.value,v=f.clientX,y=f.clientY;let m=null,x=!1;const S=50,C=A=>{if(x||m)return;const H=A.clientX-v,G=A.clientY-y;let P=!1;if(g==="horizontal"?(h.endsWith("left")&&H>S||h.endsWith("right")&&H<-S)&&(P=!0):(h.startsWith("top")&&G>S||h.startsWith("bottom")&&G<-S)&&(P=!0),P){if(x=!0,Ce.value=null,Se(gn,null),n.current===0&&e.current)requestAnimationFrame(()=>{if(e.current){e.current.style.width="min-content";const Y=e.current.offsetWidth;n.current=Y||300;const L=I.value.lastDimensions,R=dn(L.width,0,!0),pe=dn(L.height,0,!1);let me=A.clientX-R/2,we=A.clientY-pe/2;me=Math.max($,Math.min(me,window.innerWidth-R-$)),we=Math.max($,Math.min(we,window.innerHeight-pe-$)),I.value={...I.value,dimensions:{...I.value.dimensions,position:{x:me,y:we}}},i(!0);const w=Ue(pt);ie.value=w||{view:"none"},setTimeout(()=>{if(e.current){const k=new PointerEvent("pointerdown",{clientX:A.clientX,clientY:A.clientY,pointerId:A.pointerId,bubbles:!0});e.current.dispatchEvent(k)}},100)}});else{i(!0);const Y=Ue(pt);ie.value=Y||{view:"none"}}document.removeEventListener("pointermove",C),document.removeEventListener("pointerup",T)}},T=()=>{document.removeEventListener("pointermove",C),document.removeEventListener("pointerup",T)};document.addEventListener("pointermove",C),document.addEventListener("pointerup",T)},[]);j(()=>{if(!e.current)return;jo(pt),Ce.value?(r.current=36,n.current=0):(e.current.style.width="min-content",r.current=36,n.current=e.current.offsetWidth),e.current.style.maxWidth=`calc(100vw - ${$*2}px)`,e.current.style.maxHeight=`calc(100vh - ${$*2}px)`,i(),E.inspectState.value.kind!=="focused"&&!Ce.value&&!o.current&&(I.value={...I.value,dimensions:{isFullWidth:!1,isFullHeight:!1,width:n.current,height:r.current,position:I.value.dimensions.position}}),Sr.value=e.current;const f=I.subscribe(y=>{if(!e.current)return;const{x:m,y:x}=y.dimensions.position,{width:S,height:C}=y.dimensions,T=e.current;requestAnimationFrame(()=>{T.style.transform=`translate3d(${m}px, ${x}px, 0)`,T.style.width=`${S}px`,T.style.height=`${C}px`})}),h=ie.subscribe(y=>{t.current=y.view!=="none",i(),Ce.value||(y.view!=="none"?Se(pt,y):jo(pt))}),g=E.inspectState.subscribe(y=>{t.current=y.kind==="focused",i()}),v=()=>{i(!0)};return window.addEventListener("resize",v,{passive:!0}),()=>{window.removeEventListener("resize",v),h(),g(),f(),Se(We,{...Pe,corner:I.value.corner})}},[]);const[c,d]=W(!1);j(()=>{d(!0)},[]);const p=Ce.value;let u="";if(p){const{orientation:f="horizontal",corner:h}=p;f==="horizontal"?u=h!=null&&h.endsWith("right")?"rotate-180":"":u=h!=null&&h.startsWith("bottom")?"-rotate-90":"rotate-90"}return a(V,{children:[a(Ou,{}),a(uo.Provider,{value:e.current,children:a("div",{id:"react-scan-toolbar",dir:"ltr",ref:e,onPointerDown:p?l:s,className:b("fixed inset-0",p?(()=>{const{orientation:f="horizontal",corner:h}=p;return f==="horizontal"?h!=null&&h.endsWith("right")?"rounded-tl-lg rounded-bl-lg shadow-lg":"rounded-tr-lg rounded-br-lg shadow-lg":h!=null&&h.startsWith("bottom")?"rounded-tl-lg rounded-tr-lg shadow-lg":"rounded-bl-lg rounded-br-lg shadow-lg"})():"rounded-lg shadow-lg","flex flex-col","font-mono text-[13px]","user-select-none","opacity-0",p?"cursor-pointer":"cursor-move","z-[124124124124]","animate-fade-in animation-duration-300 animation-delay-300","will-change-transform","[touch-action:none]"),children:p?a("button",{type:"button",onClick:()=>{Ce.value=null,Se(gn,null),n.current===0&&e.current&&requestAnimationFrame(()=>{if(e.current){e.current.style.width="min-content";const h=e.current.offsetWidth;n.current=h||300,i(!0)}});const f=Ue(pt);ie.value=f||{view:"none"}},className:"flex items-center justify-center w-full h-full text-white",title:"Expand toolbar",children:a(le,{name:"icon-chevron-right",size:16,className:b("transition-transform",u)})}):a(V,{children:[a(un,{position:"top"}),a(un,{position:"bottom"}),a(un,{position:"left"}),a(un,{position:"right"}),a(Lu,{})]})})})]})},uo=Vi(null),qu=()=>a("svg",{xmlns:"http://www.w3.org/2000/svg",style:"display: none;",children:[a("title",{children:"React Scan Icons"}),a("symbol",{id:"icon-inspect",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}),a("path",{d:"M5 3a2 2 0 0 0-2 2"}),a("path",{d:"M19 3a2 2 0 0 1 2 2"}),a("path",{d:"M5 21a2 2 0 0 1-2-2"}),a("path",{d:"M9 3h1"}),a("path",{d:"M9 21h2"}),a("path",{d:"M14 3h1"}),a("path",{d:"M3 9v1"}),a("path",{d:"M21 9v2"}),a("path",{d:"M3 14v1"})]}),a("symbol",{id:"icon-focus",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}),a("path",{d:"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6"})]}),a("symbol",{id:"icon-next",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M6 9h6V5l7 7-7 7v-4H6V9z"})}),a("symbol",{id:"icon-previous",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M18 15h-6v4l-7-7 7-7v4h6v6z"})}),a("symbol",{id:"icon-close",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),a("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),a("symbol",{id:"icon-replay",viewBox:"0 0 24 24",fill:"none","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}),a("path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}),a("path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}),a("path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}),a("circle",{cx:"12",cy:"12",r:"1"}),a("path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"})]}),a("symbol",{id:"icon-ellipsis",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("circle",{cx:"12",cy:"12",r:"1"}),a("circle",{cx:"19",cy:"12",r:"1"}),a("circle",{cx:"5",cy:"12",r:"1"})]}),a("symbol",{id:"icon-copy",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}),a("path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"})]}),a("symbol",{id:"icon-check",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"M20 6 9 17l-5-5"})}),a("symbol",{id:"icon-chevron-right",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:a("path",{d:"m9 18 6-6-6-6"})}),a("symbol",{id:"icon-settings",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),a("circle",{cx:"12",cy:"12",r:"3"})]}),a("symbol",{id:"icon-flame",viewBox:"0 0 24 24",children:a("path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"})}),a("symbol",{id:"icon-function",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}),a("path",{d:"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3"}),a("path",{d:"M9 11.2h5.7"})]}),a("symbol",{id:"icon-triangle-alert",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}),a("path",{d:"M12 9v4"}),a("path",{d:"M12 17h.01"})]}),a("symbol",{id:"icon-gallery-horizontal-end",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M2 7v10"}),a("path",{d:"M6 5v14"}),a("rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"})]}),a("symbol",{id:"icon-search",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("circle",{cx:"11",cy:"11",r:"8"}),a("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),a("symbol",{id:"icon-lock",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}),a("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),a("symbol",{id:"icon-lock-open",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}),a("path",{d:"M7 11V7a5 5 0 0 1 9.9-1"})]}),a("symbol",{id:"icon-sanil",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",children:[a("path",{d:"M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"}),a("circle",{cx:"10",cy:"13",r:"8"}),a("path",{d:"M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"}),a("path",{d:"M18 3 19.1 5.2"})]})]}),Gu=class extends ze{constructor(){super(...arguments),this.state={hasError:!1,error:null},this.handleReset=()=>{this.setState({hasError:!1,error:null})}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}render(){var e;return this.state.hasError?a("div",{className:"fixed bottom-4 right-4 z-[124124124124]",children:a("div",{className:"p-3 bg-black rounded-lg shadow-lg w-80",children:[a("div",{className:"flex items-center gap-2 mb-2 text-red-400 text-sm font-medium",children:[a(le,{name:"icon-flame",className:"text-red-500",size:14}),"React Scan ran into a problem"]}),a("div",{className:"p-2 bg-black rounded font-mono text-xs text-red-300 mb-3 break-words",children:((e=this.state.error)==null?void 0:e.message)||JSON.stringify(this.state.error)}),a("button",{type:"button",onClick:this.handleReset,className:"px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium transition-colors flex items-center justify-center gap-1.5",children:"Restart"})]})}):this.props.children}},Ju=e=>{const t=document.createElement("div");t.id="react-scan-toolbar-root",window.__REACT_SCAN_TOOLBAR_CONTAINER__=t,e.appendChild(t),Rt(a(Gu,{children:a(V,{children:[a(qu,{}),a(Xu,{})]})}),t);const n=t.remove.bind(t);return t.remove=()=>{window.__REACT_SCAN_TOOLBAR_CONTAINER__=void 0,t.hasChildNodes()&&(Rt(null,t),Rt(null,t)),n()},t},Ku={version:"0.4.3"},Ze=null,It=null,Zu=()=>{if(Ze&&It)return{rootContainer:Ze,shadowRoot:It};Ze=document.createElement("div"),Ze.id="react-scan-root",It=Ze.attachShadow({mode:"open"});const e=document.createElement("style");return e.textContent=gd,It.appendChild(e),document.documentElement.appendChild(Ze),{rootContainer:Ze,shadowRoot:It}},E={wasDetailsOpen:fe(!0),isInIframe:fe(Le&&window.self!==window.top),inspectState:fe({kind:"uninitialized"}),monitor:fe(null),fiberRoots:new Set,reportData:new Map,legacyReportData:new Map,lastReportTime:fe(0),interactionListeningForRenders:null,changesListeners:new Map},q={instrumentation:null,componentAllowList:null,options:fe({enabled:!0,log:!1,showToolbar:!0,animationSpeed:"fast",dangerouslyForceRunInProduction:!1,showFPS:!0,showNotificationCount:!0,allowInIframe:!1}),runInAllEnvironments:!1,onRender:null,scheduledOutlines:new Map,activeOutlines:new Map,Store:E,version:Ku.version};Le&&window.__REACT_SCAN_EXTENSION__&&(window.__REACT_SCAN_VERSION__=q.version);function Qu(e){return e in q.options.value}var ja=e=>{const t=[],n={};for(const r in e){if(!Qu(r))continue;const o=e[r];switch(r){case"enabled":case"log":case"showToolbar":case"showNotificationCount":case"dangerouslyForceRunInProduction":case"showFPS":case"allowInIframe":typeof o!="boolean"?t.push(`- ${r} must be a boolean. Got "${o}"`):n[r]=o;break;case"animationSpeed":["slow","fast","off"].includes(o)?n[r]=o:t.push(`- Invalid animation speed "${o}". Using default "fast"`);break;case"onCommitStart":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onCommitStart=o;break;case"onCommitFinish":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onCommitFinish=o;break;case"onRender":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n.onRender=o;break;case"onPaintStart":case"onPaintFinish":typeof o!="function"?t.push(`- ${r} must be a function. Got "${o}"`):n[r]=o;break;default:t.push(`- Unknown option "${r}"`)}}return t.length>0&&console.warn(`[React Scan] Invalid options:
${t.join(`
`)}`),n},ep=e=>{var t;try{const n=ja(e);if(Object.keys(n).length===0)return;const r="showToolbar"in n&&n.showToolbar!==void 0,o={...q.options.value,...n},{instrumentation:i}=q;i&&"enabled"in n&&(i.isPaused.value=n.enabled===!1),q.options.value=o;try{const s=(t=Ue("react-scan-options"))==null?void 0:t.enabled;typeof s=="boolean"&&(o.enabled=s)}catch(s){q.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",s)}return Se("react-scan-options",o),r&&Ha(!!o.showToolbar),o}catch(n){q.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",n)}},tp=()=>q.options,pn=null,xi,Wn=()=>{if(pn!==null)return pn;xi??(xi=ot());for(const e of xi.renderers.values())Cs(e)==="production"&&(pn=!0);return pn},np=()=>{try{if(!Le||!q.runInAllEnvironments&&Wn()&&!q.options.value.dangerouslyForceRunInProduction)return;const e=Ue("react-scan-options");if(e){const n=ja(e);Object.keys(n).length>0&&(q.options.value={...q.options.value,...n})}const t=tp();md(()=>{Ha(!!t.value.showToolbar)}),!E.monitor.value&&Le&&setTimeout(()=>{Ts()||console.error("[React Scan] Failed to load. Must import React Scan before React runs.")},5e3)}catch(e){q.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",e)}},Ha=e=>{var i;(i=window.reactScanCleanupListeners)==null||i.call(window);const t=Bd(),n=rp();window.reactScanCleanupListeners=()=>{t(),n==null||n()};const r=window.__REACT_SCAN_TOOLBAR_CONTAINER__;if(!e){r==null||r.remove();return}r==null||r.remove();const{shadowRoot:o}=Zu();Ju(o)},rp=()=>{try{const e=document.documentElement;return hu(e)}catch(e){q.options.value._debug==="verbose"&&console.error("[React Scan Internal Error]","Failed to create notifications outline canvas",e)}},op=(e={})=>{ep(e),!(E.isInIframe.value&&!q.options.value.allowInIframe&&!q.runInAllEnvironments)&&(e.enabled===!1&&e.showToolbar!==!0||np())},ip=new WeakSet;const ap="modulepreload",sp=function(e){return"/"+e},bi={},lp=function(t,n,r){let o=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));o=s(n.map(d=>{if(d=sp(d),d in bi)return;bi[d]=!0;const p=d.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const f=document.createElement("link");if(f.rel=p?"stylesheet":ap,p||(f.as="script"),f.crossOrigin="",f.href=d,c&&f.setAttribute("nonce",c),document.head.appendChild(f),p)return new Promise((h,g)=>{f.addEventListener("load",h),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return o.then(s=>{for(const l of s||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})};function cp(){const[e,t]=De.useState({}),n=ki();return De.useEffect(()=>{performance.mark("hydration-complete");try{performance.measure("hydration","navigationStart","hydration-complete");const r=performance.getEntriesByName("hydration")[0];console.log("Hydration time:",r.duration.toFixed(2),"ms"),t({hydration:r.duration})}catch{}return performance.mark(`nav-start-${n.pathname}`),()=>{try{performance.mark(`nav-end-${n.pathname}`),performance.measure(`navigation-${n.pathname}`,`nav-start-${n.pathname}`,`nav-end-${n.pathname}`);const r=performance.getEntriesByName(`navigation-${n.pathname}`)[0];console.log("Navigation to",n.pathname,":",r.duration.toFixed(2),"ms")}catch{}}},[n.pathname]),B.jsxs("div",{className:"flex flex-col justify-between",children:[B.jsx("span",{className:"text-sm",children:"Framework: Remix"}),B.jsx("div",{className:"flex gap-4",children:B.jsxs("span",{className:"text-sm",children:["Hydration:"," ",e.hydration!==void 0?e.hydration.toFixed(0):"--","ms"]})})]})}const yi="web-vitals-visible";function dp(){const[e,t]=De.useState({CLS:null,FCP:null,LCP:null,TTFB:null,INP:null}),[n,r]=De.useState(!0),[o,i]=De.useState(!1);De.useEffect(()=>{const g=localStorage.getItem(yi);g!==null&&r(g==="true")},[]);const s=()=>{const g=!n;r(g),console.log(`Web Vitals panel ${g?"shown":"hidden"}`),localStorage.setItem(yi,String(g))};De.useEffect(()=>{lp(async()=>{const{onCLS:g,onFCP:v,onLCP:y,onTTFB:m,onINP:x}=await import("./web-vitals-DcvjKPr-.js");return{onCLS:g,onFCP:v,onLCP:y,onTTFB:m,onINP:x}},[]).then(({onCLS:g,onFCP:v,onLCP:y,onTTFB:m,onINP:x})=>{g(S=>l("CLS",S)),v(S=>l("FCP",S)),y(S=>l("LCP",S)),m(S=>l("TTFB",S)),x(S=>l("INP",S))})},[]);const l=(g,v)=>{t(y=>({...y,[g]:v.value}))},c=(g,v)=>{if(v===null)return"pending";const m={CLS:{good:.1,poor:.25},FCP:{good:1800,poor:3e3},LCP:{good:2500,poor:4e3},TTFB:{good:800,poor:1800},INP:{good:200,poor:500}}[g];return v<=m.good?"good":v<=m.poor?"needs-improvement":"poor"},d=(g,v)=>v===null?"-":g==="CLS"?v.toFixed(3):`${Math.round(v)}ms`,p=(g,v)=>v!==null?"":{TTFB:"Loads immediately",FCP:"Loads on first paint",LCP:"Switch tabs or click to finalize",CLS:"Switch tabs to finalize",INP:"Switch tabs to finalize"}[g],u=g=>({TTFB:"How quickly the website even starts talking back after you ask for it. Like how long it takes for someone to just say 'Hello?' after you ring the doorbell.",FCP:"The very first thing you can actually see on the page. Even if it's just a word or a logo — it's proof the page is waking up.",LCP:"When the main part of the page finally shows up. Usually the big picture, title, or content you were waiting for.",CLS:"How much the page wiggles and jumps around while loading. You know when you're about to click but stuff shifts and you miss? Lower is calmer.",INP:"How fast the page reacts when you poke it. You click, tap, or type — does it respond instantly, or does it feel like it's thinking too hard?"})[g],f={good:"bg-green-100 text-green-800 border-green-300","needs-improvement":"bg-yellow-100 text-yellow-800 border-yellow-300",poor:"bg-red-100 text-red-800 border-red-300",pending:"bg-gray-100 text-gray-500 border-gray-300"},h=[{name:"CLS",label:"Cumulative Layout Shift",description:"Visual stability"},{name:"FCP",label:"First Contentful Paint",description:"Loading"},{name:"LCP",label:"Largest Contentful Paint",description:"Loading"},{name:"TTFB",label:"Time to First Byte",description:"Server response"},{name:"INP",label:"Interaction to Next Paint",description:"Responsiveness"}];return n?B.jsxs("div",{className:"fixed bottom-20 right-4 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-w-md",children:[B.jsxs("div",{className:"flex items-center justify-between p-4 pb-2 border-b border-gray-200",children:[B.jsx("h3",{className:"text-lg font-semibold text-gray-900",children:"Web Vitals"}),B.jsxs("div",{className:"flex gap-2",children:[B.jsx("button",{onClick:()=>i(!o),className:"text-gray-500 hover:text-gray-700 transition-colors",title:o?"Expand":"Minimize",children:o?"⬆️":"⬇️"}),B.jsx("button",{onClick:s,className:"text-gray-500 hover:text-gray-700 transition-colors",title:"Hide panel",children:"✕"})]})]}),!o&&B.jsxs("div",{className:"p-4 pt-3 space-y-2",children:[h.map(({name:g,label:v,description:y})=>{const m=e[g],x=c(g,m),S=p(g,m),C=u(g);return B.jsxs("div",{className:`p-3 rounded border ${f[x]} relative group cursor-help transition-all`,title:C,children:[B.jsxs("div",{className:"flex justify-between items-start",children:[B.jsxs("div",{children:[B.jsx("div",{className:"font-semibold text-sm",children:g}),B.jsx("div",{className:"text-xs opacity-75",children:v}),B.jsx("div",{className:"text-xs opacity-60 mt-1",children:y}),S&&B.jsxs("div",{className:"text-xs italic opacity-50 mt-1",children:["💡 ",S]})]}),B.jsxs("div",{className:"text-right",children:[B.jsx("div",{className:"font-bold text-lg",children:d(g,m)}),B.jsx("div",{className:"text-xs capitalize",children:x.replace("-"," ")})]})]}),B.jsxs("div",{className:"invisible group-hover:visible absolute left-0 right-0 top-full mt-2 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-10 opacity-0 group-hover:opacity-100 transition-opacity",children:[B.jsx("div",{className:"font-semibold mb-1",children:"What is this?"}),C]})]},g)}),B.jsx(cp,{})]})]}):B.jsx("button",{onClick:s,className:"fixed bottom-20 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-800 transition-colors z-50",title:"Show Web Vitals",children:"📊 Show Vitals"})}const up="/assets/globals-d2Rbwoi-.css",hp=()=>[{rel:"stylesheet",href:up}];function fp({children:e}){return De.useEffect(()=>{op({enabled:!0})},[]),B.jsxs("html",{lang:"en",children:[B.jsxs("head",{children:[B.jsx("title",{children:"Remix Shop"}),B.jsx("meta",{charSet:"utf-8"}),B.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1"}),B.jsx(Xa,{}),B.jsx(qa,{})]}),B.jsxs("body",{className:"font-sans antialiased",children:[e,B.jsx(dp,{}),B.jsx(Ja,{}),B.jsx(Ga,{})]})]})}function mp(){return B.jsx(Ya,{})}export{fp as Layout,mp as default,hp as links};
