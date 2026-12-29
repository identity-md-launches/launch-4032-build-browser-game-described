(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Sv={exports:{}},vc={},Mv={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ll=Symbol.for("react.element"),Wy=Symbol.for("react.portal"),Xy=Symbol.for("react.fragment"),Yy=Symbol.for("react.strict_mode"),qy=Symbol.for("react.profiler"),$y=Symbol.for("react.provider"),Ky=Symbol.for("react.context"),Zy=Symbol.for("react.forward_ref"),Jy=Symbol.for("react.suspense"),Qy=Symbol.for("react.memo"),jy=Symbol.for("react.lazy"),Pm=Symbol.iterator;function eS(n){return n===null||typeof n!="object"?null:(n=Pm&&n[Pm]||n["@@iterator"],typeof n=="function"?n:null)}var wv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ev=Object.assign,Tv={};function Lo(n,e,t){this.props=n,this.context=e,this.refs=Tv,this.updater=t||wv}Lo.prototype.isReactComponent={};Lo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Lo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Av(){}Av.prototype=Lo.prototype;function Jd(n,e,t){this.props=n,this.context=e,this.refs=Tv,this.updater=t||wv}var Qd=Jd.prototype=new Av;Qd.constructor=Jd;Ev(Qd,Lo.prototype);Qd.isPureReactComponent=!0;var Lm=Array.isArray,bv=Object.prototype.hasOwnProperty,jd={current:null},Rv={key:!0,ref:!0,__self:!0,__source:!0};function Cv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)bv.call(e,i)&&!Rv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ll,type:n,key:s,ref:o,props:r,_owner:jd.current}}function tS(n,e){return{$$typeof:ll,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function ep(n){return typeof n=="object"&&n!==null&&n.$$typeof===ll}function nS(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Nm=/\/+/g;function Bc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?nS(""+n.key):e.toString(36)}function du(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ll:case Wy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Bc(o,0):i,Lm(r)?(t="",n!=null&&(t=n.replace(Nm,"$&/")+"/"),du(r,e,t,"",function(u){return u})):r!=null&&(ep(r)&&(r=tS(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Nm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Lm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Bc(s,a);o+=du(s,e,t,l,r)}else if(l=eS(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Bc(s,a++),o+=du(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function vl(n,e,t){if(n==null)return n;var i=[],r=0;return du(n,i,"","",function(s){return e.call(t,s,r++)}),i}function iS(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var In={current:null},pu={transition:null},rS={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:pu,ReactCurrentOwner:jd};function Pv(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:vl,forEach:function(n,e,t){vl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return vl(n,function(){e++}),e},toArray:function(n){return vl(n,function(e){return e})||[]},only:function(n){if(!ep(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};at.Component=Lo;at.Fragment=Xy;at.Profiler=qy;at.PureComponent=Jd;at.StrictMode=Yy;at.Suspense=Jy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rS;at.act=Pv;at.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Ev({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=jd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)bv.call(e,l)&&!Rv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ll,type:n.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(n){return n={$$typeof:Ky,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:$y,_context:n},n.Consumer=n};at.createElement=Cv;at.createFactory=function(n){var e=Cv.bind(null,n);return e.type=n,e};at.createRef=function(){return{current:null}};at.forwardRef=function(n){return{$$typeof:Zy,render:n}};at.isValidElement=ep;at.lazy=function(n){return{$$typeof:jy,_payload:{_status:-1,_result:n},_init:iS}};at.memo=function(n,e){return{$$typeof:Qy,type:n,compare:e===void 0?null:e}};at.startTransition=function(n){var e=pu.transition;pu.transition={};try{n()}finally{pu.transition=e}};at.unstable_act=Pv;at.useCallback=function(n,e){return In.current.useCallback(n,e)};at.useContext=function(n){return In.current.useContext(n)};at.useDebugValue=function(){};at.useDeferredValue=function(n){return In.current.useDeferredValue(n)};at.useEffect=function(n,e){return In.current.useEffect(n,e)};at.useId=function(){return In.current.useId()};at.useImperativeHandle=function(n,e,t){return In.current.useImperativeHandle(n,e,t)};at.useInsertionEffect=function(n,e){return In.current.useInsertionEffect(n,e)};at.useLayoutEffect=function(n,e){return In.current.useLayoutEffect(n,e)};at.useMemo=function(n,e){return In.current.useMemo(n,e)};at.useReducer=function(n,e,t){return In.current.useReducer(n,e,t)};at.useRef=function(n){return In.current.useRef(n)};at.useState=function(n){return In.current.useState(n)};at.useSyncExternalStore=function(n,e,t){return In.current.useSyncExternalStore(n,e,t)};at.useTransition=function(){return In.current.useTransition()};at.version="18.3.1";Mv.exports=at;var pa=Mv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sS=pa,oS=Symbol.for("react.element"),aS=Symbol.for("react.fragment"),lS=Object.prototype.hasOwnProperty,uS=sS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,cS={key:!0,ref:!0,__self:!0,__source:!0};function Lv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)lS.call(e,i)&&!cS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:oS,type:n,key:s,ref:o,props:r,_owner:uS.current}}vc.Fragment=aS;vc.jsx=Lv;vc.jsxs=Lv;Sv.exports=vc;var Nv=Sv.exports;const mu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},fS="arcade-sdk",hS="arcade-host",Iv=2,rh=/^[a-z][a-z0-9-]{1,23}$/,Dv=4096;let gu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:mu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Im=!1,sh=new Set,oh="",ah=null,ma=!1,lh=null,sa=!1,vu="",oa=null;function rs(n){window.parent!==window&&window.parent.postMessage({ns:fS,v:Iv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==hS||e.v!==Iv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(sh=new Set(e.owned.filter(t=>typeof t=="string"&&rh.test(t))),typeof e.saved=="string"&&e.saved.length<=Dv&&(oh=e.saved),sa=e.store===!0,vu=typeof e.coin=="string"&&rh.test(e.coin)?e.coin:"",oa==null||oa(),oa=null):e.type==="continue"&&ma&&ah?(ma=!1,ah()):e.type==="pause"&&lh&&lh())});function dS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);oa=()=>{window.clearTimeout(t),e()},rs({type:"hello"})})}const pn={ready(){Im||(Im=!0,rs({type:"ready"}))},gameplayStart(){ma=!1,rs({type:"gameplayStart"})},gameOver(n,e){ma=!e,rs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){gu=n},owns(n){return sh.has(n)},setOwnedForPreview(n){sh=new Set(n.filter(e=>rh.test(e)))},onContinue(n){ah=n},onPause(n){lh=n},hasStore(){return sa},hasContinue(){return sa&&vu!==""},openStore(){sa&&rs({type:"store"})},offerContinue(){sa&&vu&&ma&&rs({type:"store",item:vu})},loadSaved(){return oh},save(n){n.length>Dv||(oh=n,rs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...gu,stats:{...gu.stats},camera:[...gu.camera]}),writable:!1,configurable:!1});var Uv={exports:{}},si={},Fv={exports:{}},Ov={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,B){var Y=z.length;z.push(B);e:for(;0<Y;){var Z=Y-1>>>1,de=z[Z];if(0<r(de,B))z[Z]=B,z[Y]=de,Y=Z;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var B=z[0],Y=z.pop();if(Y!==B){z[0]=Y;e:for(var Z=0,de=z.length,Re=de>>>1;Z<Re;){var J=2*(Z+1)-1,pe=z[J],Ce=J+1,be=z[Ce];if(0>r(pe,Y))Ce<de&&0>r(be,pe)?(z[Z]=be,z[Ce]=Y,Z=Ce):(z[Z]=pe,z[J]=Y,Z=J);else if(Ce<de&&0>r(be,Y))z[Z]=be,z[Ce]=Y,Z=Ce;else break e}}return B}function r(z,B){var Y=z.sortIndex-B.sortIndex;return Y!==0?Y:z.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,h=3,d=!1,m=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(z){for(var B=t(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=z)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(u)}}function S(z){if(y=!1,x(z),!m)if(t(l)!==null)m=!0,X(E);else{var B=t(u);B!==null&&k(S,B.startTime-z)}}function E(z,B){m=!1,y&&(y=!1,p(w),w=-1),d=!0;var Y=h;try{for(x(B),f=t(l);f!==null&&(!(f.expirationTime>B)||z&&!C());){var Z=f.callback;if(typeof Z=="function"){f.callback=null,h=f.priorityLevel;var de=Z(f.expirationTime<=B);B=n.unstable_now(),typeof de=="function"?f.callback=de:f===t(l)&&i(l),x(B)}else i(l);f=t(l)}if(f!==null)var Re=!0;else{var J=t(u);J!==null&&k(S,J.startTime-B),Re=!1}return Re}finally{f=null,h=Y,d=!1}}var M=!1,v=null,w=-1,P=5,b=-1;function C(){return!(n.unstable_now()-b<P)}function O(){if(v!==null){var z=n.unstable_now();b=z;var B=!0;try{B=v(!0,z)}finally{B?V():(M=!1,v=null)}}else M=!1}var V;if(typeof _=="function")V=function(){_(O)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,G=I.port2;I.port1.onmessage=O,V=function(){G.postMessage(null)}}else V=function(){g(O,0)};function X(z){v=z,M||(M=!0,V())}function k(z,B){w=g(function(){z(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){m||d||(m=!0,X(E))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var Y=h;h=B;try{return z()}finally{h=Y}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,B){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var Y=h;h=z;try{return B()}finally{h=Y}},n.unstable_scheduleCallback=function(z,B,Y){var Z=n.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Z+Y:Z):Y=Z,z){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=Y+de,z={id:c++,callback:B,priorityLevel:z,startTime:Y,expirationTime:de,sortIndex:-1},Y>Z?(z.sortIndex=Y,e(u,z),t(l)===null&&z===t(u)&&(y?(p(w),w=-1):y=!0,k(S,Y-Z))):(z.sortIndex=de,e(l,z),m||d||(m=!0,X(E))),z},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(z){var B=h;return function(){var Y=h;h=B;try{return z.apply(this,arguments)}finally{h=Y}}}})(Ov);Fv.exports=Ov;var pS=Fv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mS=pa,ti=pS;function ye(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var kv=new Set,Ia={};function As(n,e){po(n,e),po(n+"Capture",e)}function po(n,e){for(Ia[n]=e,n=0;n<e.length;n++)kv.add(e[n])}var fr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uh=Object.prototype.hasOwnProperty,gS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Dm={},Um={};function vS(n){return uh.call(Um,n)?!0:uh.call(Dm,n)?!1:gS.test(n)?Um[n]=!0:(Dm[n]=!0,!1)}function _S(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function xS(n,e,t,i){if(e===null||typeof e>"u"||_S(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){cn[n]=new Dn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];cn[e]=new Dn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){cn[n]=new Dn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){cn[n]=new Dn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){cn[n]=new Dn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){cn[n]=new Dn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){cn[n]=new Dn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){cn[n]=new Dn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){cn[n]=new Dn(n,5,!1,n.toLowerCase(),null,!1,!1)});var tp=/[\-:]([a-z])/g;function np(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(tp,np);cn[e]=new Dn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(tp,np);cn[e]=new Dn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(tp,np);cn[e]=new Dn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){cn[n]=new Dn(n,1,!1,n.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){cn[n]=new Dn(n,1,!1,n.toLowerCase(),null,!0,!0)});function ip(n,e,t,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(xS(e,t,r,i)&&(t=null),i||r===null?vS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var mr=mS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_l=Symbol.for("react.element"),Ys=Symbol.for("react.portal"),qs=Symbol.for("react.fragment"),rp=Symbol.for("react.strict_mode"),ch=Symbol.for("react.profiler"),Bv=Symbol.for("react.provider"),zv=Symbol.for("react.context"),sp=Symbol.for("react.forward_ref"),fh=Symbol.for("react.suspense"),hh=Symbol.for("react.suspense_list"),op=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Hv=Symbol.for("react.offscreen"),Fm=Symbol.iterator;function Ho(n){return n===null||typeof n!="object"?null:(n=Fm&&n[Fm]||n["@@iterator"],typeof n=="function"?n:null)}var zt=Object.assign,zc;function aa(n){if(zc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);zc=e&&e[1]||""}return`
`+zc+n}var Hc=!1;function Gc(n,e){if(!n||Hc)return"";Hc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Hc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?aa(n):""}function yS(n){switch(n.tag){case 5:return aa(n.type);case 16:return aa("Lazy");case 13:return aa("Suspense");case 19:return aa("SuspenseList");case 0:case 2:case 15:return n=Gc(n.type,!1),n;case 11:return n=Gc(n.type.render,!1),n;case 1:return n=Gc(n.type,!0),n;default:return""}}function dh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case qs:return"Fragment";case Ys:return"Portal";case ch:return"Profiler";case rp:return"StrictMode";case fh:return"Suspense";case hh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case zv:return(n.displayName||"Context")+".Consumer";case Bv:return(n._context.displayName||"Context")+".Provider";case sp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case op:return e=n.displayName||null,e!==null?e:dh(n.type)||"Memo";case Ar:e=n._payload,n=n._init;try{return dh(n(e))}catch{}}return null}function SS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return dh(e);case 8:return e===rp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Wr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Gv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function MS(n){var e=Gv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function xl(n){n._valueTracker||(n._valueTracker=MS(n))}function Vv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Gv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ou(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ph(n,e){var t=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Om(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Wr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Wv(n,e){e=e.checked,e!=null&&ip(n,"checked",e,!1)}function mh(n,e){Wv(n,e);var t=Wr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?gh(n,e.type,t):e.hasOwnProperty("defaultValue")&&gh(n,e.type,Wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function km(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function gh(n,e,t){(e!=="number"||Ou(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var la=Array.isArray;function so(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Wr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function vh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Bm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ye(92));if(la(t)){if(1<t.length)throw Error(ye(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Wr(t)}}function Xv(n,e){var t=Wr(e.value),i=Wr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function zm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Yv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _h(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Yv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var yl,qv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(yl=yl||document.createElement("div"),yl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=yl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Da(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ga={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wS=["Webkit","ms","Moz","O"];Object.keys(ga).forEach(function(n){wS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ga[e]=ga[n]})});function $v(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ga.hasOwnProperty(n)&&ga[n]?(""+e).trim():e+"px"}function Kv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=$v(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var ES=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xh(n,e){if(e){if(ES[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function yh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sh=null;function ap(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Mh=null,oo=null,ao=null;function Hm(n){if(n=fl(n)){if(typeof Mh!="function")throw Error(ye(280));var e=n.stateNode;e&&(e=Mc(e),Mh(n.stateNode,n.type,e))}}function Zv(n){oo?ao?ao.push(n):ao=[n]:oo=n}function Jv(){if(oo){var n=oo,e=ao;if(ao=oo=null,Hm(n),e)for(n=0;n<e.length;n++)Hm(e[n])}}function Qv(n,e){return n(e)}function jv(){}var Vc=!1;function e_(n,e,t){if(Vc)return n(e,t);Vc=!0;try{return Qv(n,e,t)}finally{Vc=!1,(oo!==null||ao!==null)&&(jv(),Jv())}}function Ua(n,e){var t=n.stateNode;if(t===null)return null;var i=Mc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ye(231,e,typeof t));return t}var wh=!1;if(fr)try{var Go={};Object.defineProperty(Go,"passive",{get:function(){wh=!0}}),window.addEventListener("test",Go,Go),window.removeEventListener("test",Go,Go)}catch{wh=!1}function TS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var va=!1,ku=null,Bu=!1,Eh=null,AS={onError:function(n){va=!0,ku=n}};function bS(n,e,t,i,r,s,o,a,l){va=!1,ku=null,TS.apply(AS,arguments)}function RS(n,e,t,i,r,s,o,a,l){if(bS.apply(this,arguments),va){if(va){var u=ku;va=!1,ku=null}else throw Error(ye(198));Bu||(Bu=!0,Eh=u)}}function bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function t_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Gm(n){if(bs(n)!==n)throw Error(ye(188))}function CS(n){var e=n.alternate;if(!e){if(e=bs(n),e===null)throw Error(ye(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Gm(r),n;if(s===i)return Gm(r),e;s=s.sibling}throw Error(ye(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(t.alternate!==i)throw Error(ye(190))}if(t.tag!==3)throw Error(ye(188));return t.stateNode.current===t?n:e}function n_(n){return n=CS(n),n!==null?i_(n):null}function i_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=i_(n);if(e!==null)return e;n=n.sibling}return null}var r_=ti.unstable_scheduleCallback,Vm=ti.unstable_cancelCallback,PS=ti.unstable_shouldYield,LS=ti.unstable_requestPaint,Vt=ti.unstable_now,NS=ti.unstable_getCurrentPriorityLevel,lp=ti.unstable_ImmediatePriority,s_=ti.unstable_UserBlockingPriority,zu=ti.unstable_NormalPriority,IS=ti.unstable_LowPriority,o_=ti.unstable_IdlePriority,_c=null,Xi=null;function DS(n){if(Xi&&typeof Xi.onCommitFiberRoot=="function")try{Xi.onCommitFiberRoot(_c,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:OS,US=Math.log,FS=Math.LN2;function OS(n){return n>>>=0,n===0?32:31-(US(n)/FS|0)|0}var Sl=64,Ml=4194304;function ua(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Hu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ua(a):(s&=o,s!==0&&(i=ua(s)))}else o=t&~r,o!==0?i=ua(o):s!==0&&(i=ua(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function kS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function BS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=kS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Th(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function a_(){var n=Sl;return Sl<<=1,!(Sl&4194240)&&(Sl=64),n}function Wc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ul(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function zS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function up(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function l_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var u_,cp,c_,f_,h_,Ah=!1,wl=[],Fr=null,Or=null,kr=null,Fa=new Map,Oa=new Map,Cr=[],HS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wm(n,e){switch(n){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Fa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oa.delete(e.pointerId)}}function Vo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=fl(e),e!==null&&cp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function GS(n,e,t,i,r){switch(e){case"focusin":return Fr=Vo(Fr,n,e,t,i,r),!0;case"dragenter":return Or=Vo(Or,n,e,t,i,r),!0;case"mouseover":return kr=Vo(kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Fa.set(s,Vo(Fa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Oa.set(s,Vo(Oa.get(s)||null,n,e,t,i,r)),!0}return!1}function d_(n){var e=us(n.target);if(e!==null){var t=bs(e);if(t!==null){if(e=t.tag,e===13){if(e=t_(t),e!==null){n.blockedOn=e,h_(n.priority,function(){c_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _u(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=bh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Sh=i,t.target.dispatchEvent(i),Sh=null}else return e=fl(t),e!==null&&cp(e),n.blockedOn=t,!1;e.shift()}return!0}function Xm(n,e,t){_u(n)&&t.delete(e)}function VS(){Ah=!1,Fr!==null&&_u(Fr)&&(Fr=null),Or!==null&&_u(Or)&&(Or=null),kr!==null&&_u(kr)&&(kr=null),Fa.forEach(Xm),Oa.forEach(Xm)}function Wo(n,e){n.blockedOn===e&&(n.blockedOn=null,Ah||(Ah=!0,ti.unstable_scheduleCallback(ti.unstable_NormalPriority,VS)))}function ka(n){function e(r){return Wo(r,n)}if(0<wl.length){Wo(wl[0],n);for(var t=1;t<wl.length;t++){var i=wl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Fr!==null&&Wo(Fr,n),Or!==null&&Wo(Or,n),kr!==null&&Wo(kr,n),Fa.forEach(e),Oa.forEach(e),t=0;t<Cr.length;t++)i=Cr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Cr.length&&(t=Cr[0],t.blockedOn===null);)d_(t),t.blockedOn===null&&Cr.shift()}var lo=mr.ReactCurrentBatchConfig,Gu=!0;function WS(n,e,t,i){var r=xt,s=lo.transition;lo.transition=null;try{xt=1,fp(n,e,t,i)}finally{xt=r,lo.transition=s}}function XS(n,e,t,i){var r=xt,s=lo.transition;lo.transition=null;try{xt=4,fp(n,e,t,i)}finally{xt=r,lo.transition=s}}function fp(n,e,t,i){if(Gu){var r=bh(n,e,t,i);if(r===null)ef(n,e,i,Vu,t),Wm(n,i);else if(GS(r,n,e,t,i))i.stopPropagation();else if(Wm(n,i),e&4&&-1<HS.indexOf(n)){for(;r!==null;){var s=fl(r);if(s!==null&&u_(s),s=bh(n,e,t,i),s===null&&ef(n,e,i,Vu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else ef(n,e,i,null,t)}}var Vu=null;function bh(n,e,t,i){if(Vu=null,n=ap(i),n=us(n),n!==null)if(e=bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=t_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Vu=n,null}function p_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(NS()){case lp:return 1;case s_:return 4;case zu:case IS:return 16;case o_:return 536870912;default:return 16}default:return 16}}var Nr=null,hp=null,xu=null;function m_(){if(xu)return xu;var n,e=hp,t=e.length,i,r="value"in Nr?Nr.value:Nr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return xu=r.slice(n,1<i?1-i:void 0)}function yu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function El(){return!0}function Ym(){return!1}function oi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?El:Ym,this.isPropagationStopped=Ym,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=El)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=El)},persist:function(){},isPersistent:El}),e}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dp=oi(No),cl=zt({},No,{view:0,detail:0}),YS=oi(cl),Xc,Yc,Xo,xc=zt({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Xo&&(Xo&&n.type==="mousemove"?(Xc=n.screenX-Xo.screenX,Yc=n.screenY-Xo.screenY):Yc=Xc=0,Xo=n),Xc)},movementY:function(n){return"movementY"in n?n.movementY:Yc}}),qm=oi(xc),qS=zt({},xc,{dataTransfer:0}),$S=oi(qS),KS=zt({},cl,{relatedTarget:0}),qc=oi(KS),ZS=zt({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),JS=oi(ZS),QS=zt({},No,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),jS=oi(QS),eM=zt({},No,{data:0}),$m=oi(eM),tM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=iM[n])?!!e[n]:!1}function pp(){return rM}var sM=zt({},cl,{key:function(n){if(n.key){var e=tM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=yu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?nM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pp,charCode:function(n){return n.type==="keypress"?yu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?yu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),oM=oi(sM),aM=zt({},xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Km=oi(aM),lM=zt({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pp}),uM=oi(lM),cM=zt({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),fM=oi(cM),hM=zt({},xc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),dM=oi(hM),pM=[9,13,27,32],mp=fr&&"CompositionEvent"in window,_a=null;fr&&"documentMode"in document&&(_a=document.documentMode);var mM=fr&&"TextEvent"in window&&!_a,g_=fr&&(!mp||_a&&8<_a&&11>=_a),Zm=" ",Jm=!1;function v_(n,e){switch(n){case"keyup":return pM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function __(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var $s=!1;function gM(n,e){switch(n){case"compositionend":return __(e);case"keypress":return e.which!==32?null:(Jm=!0,Zm);case"textInput":return n=e.data,n===Zm&&Jm?null:n;default:return null}}function vM(n,e){if($s)return n==="compositionend"||!mp&&v_(n,e)?(n=m_(),xu=hp=Nr=null,$s=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return g_&&e.locale!=="ko"?null:e.data;default:return null}}var _M={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!_M[n.type]:e==="textarea"}function x_(n,e,t,i){Zv(i),e=Wu(e,"onChange"),0<e.length&&(t=new dp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var xa=null,Ba=null;function xM(n){P_(n,0)}function yc(n){var e=Js(n);if(Vv(e))return n}function yM(n,e){if(n==="change")return e}var y_=!1;if(fr){var $c;if(fr){var Kc="oninput"in document;if(!Kc){var jm=document.createElement("div");jm.setAttribute("oninput","return;"),Kc=typeof jm.oninput=="function"}$c=Kc}else $c=!1;y_=$c&&(!document.documentMode||9<document.documentMode)}function e0(){xa&&(xa.detachEvent("onpropertychange",S_),Ba=xa=null)}function S_(n){if(n.propertyName==="value"&&yc(Ba)){var e=[];x_(e,Ba,n,ap(n)),e_(xM,e)}}function SM(n,e,t){n==="focusin"?(e0(),xa=e,Ba=t,xa.attachEvent("onpropertychange",S_)):n==="focusout"&&e0()}function MM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yc(Ba)}function wM(n,e){if(n==="click")return yc(e)}function EM(n,e){if(n==="input"||n==="change")return yc(e)}function TM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ii=typeof Object.is=="function"?Object.is:TM;function za(n,e){if(Ii(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!uh.call(e,r)||!Ii(n[r],e[r]))return!1}return!0}function t0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function n0(n,e){var t=t0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=t0(t)}}function M_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?M_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function w_(){for(var n=window,e=Ou();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ou(n.document)}return e}function gp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function AM(n){var e=w_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&M_(t.ownerDocument.documentElement,t)){if(i!==null&&gp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=n0(t,s);var o=n0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var bM=fr&&"documentMode"in document&&11>=document.documentMode,Ks=null,Rh=null,ya=null,Ch=!1;function i0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ch||Ks==null||Ks!==Ou(i)||(i=Ks,"selectionStart"in i&&gp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ya&&za(ya,i)||(ya=i,i=Wu(Rh,"onSelect"),0<i.length&&(e=new dp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ks)))}function Tl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Zs={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionend:Tl("Transition","TransitionEnd")},Zc={},E_={};fr&&(E_=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function Sc(n){if(Zc[n])return Zc[n];if(!Zs[n])return n;var e=Zs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in E_)return Zc[n]=e[t];return n}var T_=Sc("animationend"),A_=Sc("animationiteration"),b_=Sc("animationstart"),R_=Sc("transitionend"),C_=new Map,r0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){C_.set(n,e),As(e,[n])}for(var Jc=0;Jc<r0.length;Jc++){var Qc=r0[Jc],RM=Qc.toLowerCase(),CM=Qc[0].toUpperCase()+Qc.slice(1);qr(RM,"on"+CM)}qr(T_,"onAnimationEnd");qr(A_,"onAnimationIteration");qr(b_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(R_,"onTransitionEnd");po("onMouseEnter",["mouseout","mouseover"]);po("onMouseLeave",["mouseout","mouseover"]);po("onPointerEnter",["pointerout","pointerover"]);po("onPointerLeave",["pointerout","pointerover"]);As("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));As("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));As("onBeforeInput",["compositionend","keypress","textInput","paste"]);As("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));As("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));As("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));function s0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,RS(i,e,void 0,n),n.currentTarget=null}function P_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;s0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;s0(r,a,u),s=l}}}if(Bu)throw n=Eh,Bu=!1,Eh=null,n}function Pt(n,e){var t=e[Dh];t===void 0&&(t=e[Dh]=new Set);var i=n+"__bubble";t.has(i)||(L_(e,n,2,!1),t.add(i))}function jc(n,e,t){var i=0;e&&(i|=4),L_(t,n,i,e)}var Al="_reactListening"+Math.random().toString(36).slice(2);function Ha(n){if(!n[Al]){n[Al]=!0,kv.forEach(function(t){t!=="selectionchange"&&(PM.has(t)||jc(t,!1,n),jc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Al]||(e[Al]=!0,jc("selectionchange",!1,e))}}function L_(n,e,t,i){switch(p_(e)){case 1:var r=WS;break;case 4:r=XS;break;default:r=fp}t=r.bind(null,e,t,n),r=void 0,!wh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function ef(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=us(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}e_(function(){var u=s,c=ap(t),f=[];e:{var h=C_.get(n);if(h!==void 0){var d=dp,m=n;switch(n){case"keypress":if(yu(t)===0)break e;case"keydown":case"keyup":d=oM;break;case"focusin":m="focus",d=qc;break;case"focusout":m="blur",d=qc;break;case"beforeblur":case"afterblur":d=qc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=$S;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=uM;break;case T_:case A_:case b_:d=JS;break;case R_:d=fM;break;case"scroll":d=YS;break;case"wheel":d=dM;break;case"copy":case"cut":case"paste":d=jS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Km}var y=(e&4)!==0,g=!y&&n==="scroll",p=y?h!==null?h+"Capture":null:h;y=[];for(var _=u,x;_!==null;){x=_;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,p!==null&&(S=Ua(_,p),S!=null&&y.push(Ga(_,S,x)))),g)break;_=_.return}0<y.length&&(h=new d(h,m,null,t,c),f.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",h&&t!==Sh&&(m=t.relatedTarget||t.fromElement)&&(us(m)||m[hr]))break e;if((d||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,d?(m=t.relatedTarget||t.toElement,d=u,m=m?us(m):null,m!==null&&(g=bs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(d=null,m=u),d!==m)){if(y=qm,S="onMouseLeave",p="onMouseEnter",_="mouse",(n==="pointerout"||n==="pointerover")&&(y=Km,S="onPointerLeave",p="onPointerEnter",_="pointer"),g=d==null?h:Js(d),x=m==null?h:Js(m),h=new y(S,_+"leave",d,t,c),h.target=g,h.relatedTarget=x,S=null,us(c)===u&&(y=new y(p,_+"enter",m,t,c),y.target=x,y.relatedTarget=g,S=y),g=S,d&&m)t:{for(y=d,p=m,_=0,x=y;x;x=Cs(x))_++;for(x=0,S=p;S;S=Cs(S))x++;for(;0<_-x;)y=Cs(y),_--;for(;0<x-_;)p=Cs(p),x--;for(;_--;){if(y===p||p!==null&&y===p.alternate)break t;y=Cs(y),p=Cs(p)}y=null}else y=null;d!==null&&o0(f,h,d,y,!1),m!==null&&g!==null&&o0(f,g,m,y,!0)}}e:{if(h=u?Js(u):window,d=h.nodeName&&h.nodeName.toLowerCase(),d==="select"||d==="input"&&h.type==="file")var E=yM;else if(Qm(h))if(y_)E=EM;else{E=MM;var M=SM}else(d=h.nodeName)&&d.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=wM);if(E&&(E=E(n,u))){x_(f,E,t,c);break e}M&&M(n,h,u),n==="focusout"&&(M=h._wrapperState)&&M.controlled&&h.type==="number"&&gh(h,"number",h.value)}switch(M=u?Js(u):window,n){case"focusin":(Qm(M)||M.contentEditable==="true")&&(Ks=M,Rh=u,ya=null);break;case"focusout":ya=Rh=Ks=null;break;case"mousedown":Ch=!0;break;case"contextmenu":case"mouseup":case"dragend":Ch=!1,i0(f,t,c);break;case"selectionchange":if(bM)break;case"keydown":case"keyup":i0(f,t,c)}var v;if(mp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else $s?v_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(g_&&t.locale!=="ko"&&($s||w!=="onCompositionStart"?w==="onCompositionEnd"&&$s&&(v=m_()):(Nr=c,hp="value"in Nr?Nr.value:Nr.textContent,$s=!0)),M=Wu(u,w),0<M.length&&(w=new $m(w,n,null,t,c),f.push({event:w,listeners:M}),v?w.data=v:(v=__(t),v!==null&&(w.data=v)))),(v=mM?gM(n,t):vM(n,t))&&(u=Wu(u,"onBeforeInput"),0<u.length&&(c=new $m("onBeforeInput","beforeinput",null,t,c),f.push({event:c,listeners:u}),c.data=v))}P_(f,e)})}function Ga(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Wu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ua(n,t),s!=null&&i.unshift(Ga(n,s,r)),s=Ua(n,e),s!=null&&i.push(Ga(n,s,r))),n=n.return}return i}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function o0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ua(t,s),l!=null&&o.unshift(Ga(t,l,a))):r||(l=Ua(t,s),l!=null&&o.push(Ga(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var LM=/\r\n?/g,NM=/\u0000|\uFFFD/g;function a0(n){return(typeof n=="string"?n:""+n).replace(LM,`
`).replace(NM,"")}function bl(n,e,t){if(e=a0(e),a0(n)!==e&&t)throw Error(ye(425))}function Xu(){}var Ph=null,Lh=null;function Nh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ih=typeof setTimeout=="function"?setTimeout:void 0,IM=typeof clearTimeout=="function"?clearTimeout:void 0,l0=typeof Promise=="function"?Promise:void 0,DM=typeof queueMicrotask=="function"?queueMicrotask:typeof l0<"u"?function(n){return l0.resolve(null).then(n).catch(UM)}:Ih;function UM(n){setTimeout(function(){throw n})}function tf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ka(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ka(e)}function Br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function u0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Io=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Io,Va="__reactProps$"+Io,hr="__reactContainer$"+Io,Dh="__reactEvents$"+Io,FM="__reactListeners$"+Io,OM="__reactHandles$"+Io;function us(n){var e=n[Vi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[hr]||t[Vi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=u0(n);n!==null;){if(t=n[Vi])return t;n=u0(n)}return e}n=t,t=n.parentNode}return null}function fl(n){return n=n[Vi]||n[hr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ye(33))}function Mc(n){return n[Va]||null}var Uh=[],Qs=-1;function $r(n){return{current:n}}function Lt(n){0>Qs||(n.current=Uh[Qs],Uh[Qs]=null,Qs--)}function Rt(n,e){Qs++,Uh[Qs]=n.current,n.current=e}var Xr={},Sn=$r(Xr),kn=$r(!1),gs=Xr;function mo(n,e){var t=n.type.contextTypes;if(!t)return Xr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Bn(n){return n=n.childContextTypes,n!=null}function Yu(){Lt(kn),Lt(Sn)}function c0(n,e,t){if(Sn.current!==Xr)throw Error(ye(168));Rt(Sn,e),Rt(kn,t)}function N_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,SS(n)||"Unknown",r));return zt({},t,i)}function qu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Xr,gs=Sn.current,Rt(Sn,n),Rt(kn,kn.current),!0}function f0(n,e,t){var i=n.stateNode;if(!i)throw Error(ye(169));t?(n=N_(n,e,gs),i.__reactInternalMemoizedMergedChildContext=n,Lt(kn),Lt(Sn),Rt(Sn,n)):Lt(kn),Rt(kn,t)}var rr=null,wc=!1,nf=!1;function I_(n){rr===null?rr=[n]:rr.push(n)}function kM(n){wc=!0,I_(n)}function Kr(){if(!nf&&rr!==null){nf=!0;var n=0,e=xt;try{var t=rr;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}rr=null,wc=!1}catch(r){throw rr!==null&&(rr=rr.slice(n+1)),r_(lp,Kr),r}finally{xt=e,nf=!1}}return null}var js=[],eo=0,$u=null,Ku=0,ui=[],ci=0,vs=null,sr=1,or="";function ss(n,e){js[eo++]=Ku,js[eo++]=$u,$u=n,Ku=e}function D_(n,e,t){ui[ci++]=sr,ui[ci++]=or,ui[ci++]=vs,vs=n;var i=sr;n=or;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,sr=1<<32-Li(e)+r|t<<r|i,or=s+n}else sr=1<<s|t<<r|i,or=n}function vp(n){n.return!==null&&(ss(n,1),D_(n,1,0))}function _p(n){for(;n===$u;)$u=js[--eo],js[eo]=null,Ku=js[--eo],js[eo]=null;for(;n===vs;)vs=ui[--ci],ui[ci]=null,or=ui[--ci],ui[ci]=null,sr=ui[--ci],ui[ci]=null}var ei=null,Qn=null,It=!1,bi=null;function U_(n,e){var t=hi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function h0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ei=n,Qn=Br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ei=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=vs!==null?{id:sr,overflow:or}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=hi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ei=n,Qn=null,!0):!1;default:return!1}}function Fh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Oh(n){if(It){var e=Qn;if(e){var t=e;if(!h0(n,e)){if(Fh(n))throw Error(ye(418));e=Br(t.nextSibling);var i=ei;e&&h0(n,e)?U_(i,t):(n.flags=n.flags&-4097|2,It=!1,ei=n)}}else{if(Fh(n))throw Error(ye(418));n.flags=n.flags&-4097|2,It=!1,ei=n}}}function d0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function Rl(n){if(n!==ei)return!1;if(!It)return d0(n),It=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Nh(n.type,n.memoizedProps)),e&&(e=Qn)){if(Fh(n))throw F_(),Error(ye(418));for(;e;)U_(n,e),e=Br(e.nextSibling)}if(d0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ye(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=Br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=ei?Br(n.stateNode.nextSibling):null;return!0}function F_(){for(var n=Qn;n;)n=Br(n.nextSibling)}function go(){Qn=ei=null,It=!1}function xp(n){bi===null?bi=[n]:bi.push(n)}var BM=mr.ReactCurrentBatchConfig;function Yo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ye(309));var i=t.stateNode}if(!i)throw Error(ye(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ye(284));if(!t._owner)throw Error(ye(290,n))}return n}function Cl(n,e){throw n=Object.prototype.toString.call(e),Error(ye(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function p0(n){var e=n._init;return e(n._payload)}function O_(n){function e(p,_){if(n){var x=p.deletions;x===null?(p.deletions=[_],p.flags|=16):x.push(_)}}function t(p,_){if(!n)return null;for(;_!==null;)e(p,_),_=_.sibling;return null}function i(p,_){for(p=new Map;_!==null;)_.key!==null?p.set(_.key,_):p.set(_.index,_),_=_.sibling;return p}function r(p,_){return p=Vr(p,_),p.index=0,p.sibling=null,p}function s(p,_,x){return p.index=x,n?(x=p.alternate,x!==null?(x=x.index,x<_?(p.flags|=2,_):x):(p.flags|=2,_)):(p.flags|=1048576,_)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,_,x,S){return _===null||_.tag!==6?(_=cf(x,p.mode,S),_.return=p,_):(_=r(_,x),_.return=p,_)}function l(p,_,x,S){var E=x.type;return E===qs?c(p,_,x.props.children,S,x.key):_!==null&&(_.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&p0(E)===_.type)?(S=r(_,x.props),S.ref=Yo(p,_,x),S.return=p,S):(S=bu(x.type,x.key,x.props,null,p.mode,S),S.ref=Yo(p,_,x),S.return=p,S)}function u(p,_,x,S){return _===null||_.tag!==4||_.stateNode.containerInfo!==x.containerInfo||_.stateNode.implementation!==x.implementation?(_=ff(x,p.mode,S),_.return=p,_):(_=r(_,x.children||[]),_.return=p,_)}function c(p,_,x,S,E){return _===null||_.tag!==7?(_=ds(x,p.mode,S,E),_.return=p,_):(_=r(_,x),_.return=p,_)}function f(p,_,x){if(typeof _=="string"&&_!==""||typeof _=="number")return _=cf(""+_,p.mode,x),_.return=p,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case _l:return x=bu(_.type,_.key,_.props,null,p.mode,x),x.ref=Yo(p,null,_),x.return=p,x;case Ys:return _=ff(_,p.mode,x),_.return=p,_;case Ar:var S=_._init;return f(p,S(_._payload),x)}if(la(_)||Ho(_))return _=ds(_,p.mode,x,null),_.return=p,_;Cl(p,_)}return null}function h(p,_,x,S){var E=_!==null?_.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(p,_,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:return x.key===E?l(p,_,x,S):null;case Ys:return x.key===E?u(p,_,x,S):null;case Ar:return E=x._init,h(p,_,E(x._payload),S)}if(la(x)||Ho(x))return E!==null?null:c(p,_,x,S,null);Cl(p,x)}return null}function d(p,_,x,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(x)||null,a(_,p,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case _l:return p=p.get(S.key===null?x:S.key)||null,l(_,p,S,E);case Ys:return p=p.get(S.key===null?x:S.key)||null,u(_,p,S,E);case Ar:var M=S._init;return d(p,_,x,M(S._payload),E)}if(la(S)||Ho(S))return p=p.get(x)||null,c(_,p,S,E,null);Cl(_,S)}return null}function m(p,_,x,S){for(var E=null,M=null,v=_,w=_=0,P=null;v!==null&&w<x.length;w++){v.index>w?(P=v,v=null):P=v.sibling;var b=h(p,v,x[w],S);if(b===null){v===null&&(v=P);break}n&&v&&b.alternate===null&&e(p,v),_=s(b,_,w),M===null?E=b:M.sibling=b,M=b,v=P}if(w===x.length)return t(p,v),It&&ss(p,w),E;if(v===null){for(;w<x.length;w++)v=f(p,x[w],S),v!==null&&(_=s(v,_,w),M===null?E=v:M.sibling=v,M=v);return It&&ss(p,w),E}for(v=i(p,v);w<x.length;w++)P=d(v,p,w,x[w],S),P!==null&&(n&&P.alternate!==null&&v.delete(P.key===null?w:P.key),_=s(P,_,w),M===null?E=P:M.sibling=P,M=P);return n&&v.forEach(function(C){return e(p,C)}),It&&ss(p,w),E}function y(p,_,x,S){var E=Ho(x);if(typeof E!="function")throw Error(ye(150));if(x=E.call(x),x==null)throw Error(ye(151));for(var M=E=null,v=_,w=_=0,P=null,b=x.next();v!==null&&!b.done;w++,b=x.next()){v.index>w?(P=v,v=null):P=v.sibling;var C=h(p,v,b.value,S);if(C===null){v===null&&(v=P);break}n&&v&&C.alternate===null&&e(p,v),_=s(C,_,w),M===null?E=C:M.sibling=C,M=C,v=P}if(b.done)return t(p,v),It&&ss(p,w),E;if(v===null){for(;!b.done;w++,b=x.next())b=f(p,b.value,S),b!==null&&(_=s(b,_,w),M===null?E=b:M.sibling=b,M=b);return It&&ss(p,w),E}for(v=i(p,v);!b.done;w++,b=x.next())b=d(v,p,w,b.value,S),b!==null&&(n&&b.alternate!==null&&v.delete(b.key===null?w:b.key),_=s(b,_,w),M===null?E=b:M.sibling=b,M=b);return n&&v.forEach(function(O){return e(p,O)}),It&&ss(p,w),E}function g(p,_,x,S){if(typeof x=="object"&&x!==null&&x.type===qs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:e:{for(var E=x.key,M=_;M!==null;){if(M.key===E){if(E=x.type,E===qs){if(M.tag===7){t(p,M.sibling),_=r(M,x.props.children),_.return=p,p=_;break e}}else if(M.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&p0(E)===M.type){t(p,M.sibling),_=r(M,x.props),_.ref=Yo(p,M,x),_.return=p,p=_;break e}t(p,M);break}else e(p,M);M=M.sibling}x.type===qs?(_=ds(x.props.children,p.mode,S,x.key),_.return=p,p=_):(S=bu(x.type,x.key,x.props,null,p.mode,S),S.ref=Yo(p,_,x),S.return=p,p=S)}return o(p);case Ys:e:{for(M=x.key;_!==null;){if(_.key===M)if(_.tag===4&&_.stateNode.containerInfo===x.containerInfo&&_.stateNode.implementation===x.implementation){t(p,_.sibling),_=r(_,x.children||[]),_.return=p,p=_;break e}else{t(p,_);break}else e(p,_);_=_.sibling}_=ff(x,p.mode,S),_.return=p,p=_}return o(p);case Ar:return M=x._init,g(p,_,M(x._payload),S)}if(la(x))return m(p,_,x,S);if(Ho(x))return y(p,_,x,S);Cl(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,_!==null&&_.tag===6?(t(p,_.sibling),_=r(_,x),_.return=p,p=_):(t(p,_),_=cf(x,p.mode,S),_.return=p,p=_),o(p)):t(p,_)}return g}var vo=O_(!0),k_=O_(!1),Zu=$r(null),Ju=null,to=null,yp=null;function Sp(){yp=to=Ju=null}function Mp(n){var e=Zu.current;Lt(Zu),n._currentValue=e}function kh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function uo(n,e){Ju=n,yp=to=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Fn=!0),n.firstContext=null)}function mi(n){var e=n._currentValue;if(yp!==n)if(n={context:n,memoizedValue:e,next:null},to===null){if(Ju===null)throw Error(ye(308));to=n,Ju.dependencies={lanes:0,firstContext:n}}else to=to.next=n;return e}var cs=null;function wp(n){cs===null?cs=[n]:cs.push(n)}function B_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,wp(e)):(t.next=r.next,r.next=t),e.interleaved=t,dr(n,i)}function dr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var br=!1;function Ep(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function z_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,dr(n,t)}return r=i.interleaved,r===null?(e.next=e,wp(i)):(e.next=r.next,r.next=e),i.interleaved=e,dr(n,t)}function Su(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,up(n,t)}}function m0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Qu(n,e,t,i){var r=n.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,d=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,y=a;switch(h=e,d=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){f=m.call(d,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,h=typeof m=="function"?m.call(d,f,h):m,h==null)break e;f=zt({},f,h);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else d={eventTime:d,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=d,l=f):c=c.next=d,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);xs|=o,n.lanes=o,n.memoizedState=f}}function g0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var hl={},Yi=$r(hl),Wa=$r(hl),Xa=$r(hl);function fs(n){if(n===hl)throw Error(ye(174));return n}function Tp(n,e){switch(Rt(Xa,e),Rt(Wa,n),Rt(Yi,hl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_h(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=_h(e,n)}Lt(Yi),Rt(Yi,e)}function _o(){Lt(Yi),Lt(Wa),Lt(Xa)}function H_(n){fs(Xa.current);var e=fs(Yi.current),t=_h(e,n.type);e!==t&&(Rt(Wa,n),Rt(Yi,t))}function Ap(n){Wa.current===n&&(Lt(Yi),Lt(Wa))}var Ft=$r(0);function ju(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var rf=[];function bp(){for(var n=0;n<rf.length;n++)rf[n]._workInProgressVersionPrimary=null;rf.length=0}var Mu=mr.ReactCurrentDispatcher,sf=mr.ReactCurrentBatchConfig,_s=0,Bt=null,Zt=null,nn=null,ec=!1,Sa=!1,Ya=0,zM=0;function mn(){throw Error(ye(321))}function Rp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ii(n[t],e[t]))return!1;return!0}function Cp(n,e,t,i,r,s){if(_s=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mu.current=n===null||n.memoizedState===null?WM:XM,n=t(i,r),Sa){s=0;do{if(Sa=!1,Ya=0,25<=s)throw Error(ye(301));s+=1,nn=Zt=null,e.updateQueue=null,Mu.current=YM,n=t(i,r)}while(Sa)}if(Mu.current=tc,e=Zt!==null&&Zt.next!==null,_s=0,nn=Zt=Bt=null,ec=!1,e)throw Error(ye(300));return n}function Pp(){var n=Ya!==0;return Ya=0,n}function Hi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Bt.memoizedState=nn=n:nn=nn.next=n,nn}function gi(){if(Zt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var e=nn===null?Bt.memoizedState:nn.next;if(e!==null)nn=e,Zt=n;else{if(n===null)throw Error(ye(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},nn===null?Bt.memoizedState=nn=n:nn=nn.next=n}return nn}function qa(n,e){return typeof e=="function"?e(n):e}function of(n){var e=gi(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=Zt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((_s&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Bt.lanes|=c,xs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ii(i,e.memoizedState)||(Fn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,xs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function af(n){var e=gi(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ii(s,e.memoizedState)||(Fn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function G_(){}function V_(n,e){var t=Bt,i=gi(),r=e(),s=!Ii(i.memoizedState,r);if(s&&(i.memoizedState=r,Fn=!0),i=i.queue,Lp(Y_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(t.flags|=2048,$a(9,X_.bind(null,t,i,r,e),void 0,null),rn===null)throw Error(ye(349));_s&30||W_(t,e,r)}return r}function W_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function X_(n,e,t,i){e.value=t,e.getSnapshot=i,q_(e)&&$_(n)}function Y_(n,e,t){return t(function(){q_(e)&&$_(n)})}function q_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ii(n,t)}catch{return!0}}function $_(n){var e=dr(n,1);e!==null&&Ni(e,n,1,-1)}function v0(n){var e=Hi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:n},e.queue=n,n=n.dispatch=VM.bind(null,Bt,n),[e.memoizedState,n]}function $a(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function K_(){return gi().memoizedState}function wu(n,e,t,i){var r=Hi();Bt.flags|=n,r.memoizedState=$a(1|e,t,void 0,i===void 0?null:i)}function Ec(n,e,t,i){var r=gi();i=i===void 0?null:i;var s=void 0;if(Zt!==null){var o=Zt.memoizedState;if(s=o.destroy,i!==null&&Rp(i,o.deps)){r.memoizedState=$a(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=$a(1|e,t,s,i)}function _0(n,e){return wu(8390656,8,n,e)}function Lp(n,e){return Ec(2048,8,n,e)}function Z_(n,e){return Ec(4,2,n,e)}function J_(n,e){return Ec(4,4,n,e)}function Q_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function j_(n,e,t){return t=t!=null?t.concat([n]):null,Ec(4,4,Q_.bind(null,e,n),t)}function Np(){}function ex(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Rp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function tx(n,e){var t=gi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Rp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function nx(n,e,t){return _s&21?(Ii(t,e)||(t=a_(),Bt.lanes|=t,xs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=t)}function HM(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=sf.transition;sf.transition={};try{n(!1),e()}finally{xt=t,sf.transition=i}}function ix(){return gi().memoizedState}function GM(n,e,t){var i=Gr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},rx(n))sx(e,t);else if(t=B_(n,e,t,i),t!==null){var r=Rn();Ni(t,n,i,r),ox(t,e,i)}}function VM(n,e,t){var i=Gr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(rx(n))sx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ii(a,o)){var l=e.interleaved;l===null?(r.next=r,wp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=B_(n,e,r,i),t!==null&&(r=Rn(),Ni(t,n,i,r),ox(t,e,i))}}function rx(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function sx(n,e){Sa=ec=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function ox(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,up(n,t)}}var tc={readContext:mi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},WM={readContext:mi,useCallback:function(n,e){return Hi().memoizedState=[n,e===void 0?null:e],n},useContext:mi,useEffect:_0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,wu(4194308,4,Q_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return wu(4194308,4,n,e)},useInsertionEffect:function(n,e){return wu(4,2,n,e)},useMemo:function(n,e){var t=Hi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Hi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=GM.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Hi();return n={current:n},e.memoizedState=n},useState:v0,useDebugValue:Np,useDeferredValue:function(n){return Hi().memoizedState=n},useTransition:function(){var n=v0(!1),e=n[0];return n=HM.bind(null,n[1]),Hi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Hi();if(It){if(t===void 0)throw Error(ye(407));t=t()}else{if(t=e(),rn===null)throw Error(ye(349));_s&30||W_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,_0(Y_.bind(null,i,s,n),[n]),i.flags|=2048,$a(9,X_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Hi(),e=rn.identifierPrefix;if(It){var t=or,i=sr;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ya++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=zM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},XM={readContext:mi,useCallback:ex,useContext:mi,useEffect:Lp,useImperativeHandle:j_,useInsertionEffect:Z_,useLayoutEffect:J_,useMemo:tx,useReducer:of,useRef:K_,useState:function(){return of(qa)},useDebugValue:Np,useDeferredValue:function(n){var e=gi();return nx(e,Zt.memoizedState,n)},useTransition:function(){var n=of(qa)[0],e=gi().memoizedState;return[n,e]},useMutableSource:G_,useSyncExternalStore:V_,useId:ix,unstable_isNewReconciler:!1},YM={readContext:mi,useCallback:ex,useContext:mi,useEffect:Lp,useImperativeHandle:j_,useInsertionEffect:Z_,useLayoutEffect:J_,useMemo:tx,useReducer:af,useRef:K_,useState:function(){return af(qa)},useDebugValue:Np,useDeferredValue:function(n){var e=gi();return Zt===null?e.memoizedState=n:nx(e,Zt.memoizedState,n)},useTransition:function(){var n=af(qa)[0],e=gi().memoizedState;return[n,e]},useMutableSource:G_,useSyncExternalStore:V_,useId:ix,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=zt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Bh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:zt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Tc={isMounted:function(n){return(n=n._reactInternals)?bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Rn(),r=Gr(n),s=lr(i,r);s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ni(e,n,r,i),Su(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Rn(),r=Gr(n),s=lr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ni(e,n,r,i),Su(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Rn(),i=Gr(n),r=lr(t,i);r.tag=2,e!=null&&(r.callback=e),e=zr(n,r,i),e!==null&&(Ni(e,n,i,t),Su(e,n,i))}};function x0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!za(t,i)||!za(r,s):!0}function ax(n,e,t){var i=!1,r=Xr,s=e.contextType;return typeof s=="object"&&s!==null?s=mi(s):(r=Bn(e)?gs:Sn.current,i=e.contextTypes,s=(i=i!=null)?mo(n,r):Xr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Tc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function y0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Tc.enqueueReplaceState(e,e.state,null)}function zh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Ep(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=mi(s):(s=Bn(e)?gs:Sn.current,r.context=mo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Tc.enqueueReplaceState(r,r.state,null),Qu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function xo(n,e){try{var t="",i=e;do t+=yS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function lf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Hh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var qM=typeof WeakMap=="function"?WeakMap:Map;function lx(n,e,t){t=lr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ic||(ic=!0,Jh=i),Hh(n,e)},t}function ux(n,e,t){t=lr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Hh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Hh(n,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function S0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new qM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=a1.bind(null,n,e,t),e.then(n,n))}function M0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function w0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=lr(-1,1),e.tag=2,zr(t,e,1))),t.lanes|=1),n)}var $M=mr.ReactCurrentOwner,Fn=!1;function bn(n,e,t,i){e.child=n===null?k_(e,null,t,i):vo(e,n.child,t,i)}function E0(n,e,t,i,r){t=t.render;var s=e.ref;return uo(e,r),i=Cp(n,e,t,i,s,r),t=Pp(),n!==null&&!Fn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,pr(n,e,r)):(It&&t&&vp(e),e.flags|=1,bn(n,e,i,r),e.child)}function T0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!zp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,cx(n,e,s,i,r)):(n=bu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:za,t(o,i)&&n.ref===e.ref)return pr(n,e,r)}return e.flags|=1,n=Vr(s,i),n.ref=e.ref,n.return=e,e.child=n}function cx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(za(s,i)&&n.ref===e.ref)if(Fn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Fn=!0);else return e.lanes=n.lanes,pr(n,e,r)}return Gh(n,e,t,i,r)}function fx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(io,Yn),Yn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Rt(io,Yn),Yn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Rt(io,Yn),Yn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Rt(io,Yn),Yn|=i;return bn(n,e,r,t),e.child}function hx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Gh(n,e,t,i,r){var s=Bn(t)?gs:Sn.current;return s=mo(e,s),uo(e,r),t=Cp(n,e,t,i,s,r),i=Pp(),n!==null&&!Fn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,pr(n,e,r)):(It&&i&&vp(e),e.flags|=1,bn(n,e,t,r),e.child)}function A0(n,e,t,i,r){if(Bn(t)){var s=!0;qu(e)}else s=!1;if(uo(e,r),e.stateNode===null)Eu(n,e),ax(e,t,i),zh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=mi(u):(u=Bn(t)?gs:Sn.current,u=mo(e,u));var c=t.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&y0(e,o,i,u),br=!1;var h=e.memoizedState;o.state=h,Qu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||kn.current||br?(typeof c=="function"&&(Bh(e,t,c,i),l=e.memoizedState),(a=br||x0(e,t,a,i,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,z_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=mi(l):(l=Bn(t)?gs:Sn.current,l=mo(e,l));var d=t.getDerivedStateFromProps;(c=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&y0(e,o,i,l),br=!1,h=e.memoizedState,o.state=h,Qu(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||kn.current||br?(typeof d=="function"&&(Bh(e,t,d,i),m=e.memoizedState),(u=br||x0(e,t,u,i,h,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Vh(n,e,t,i,s,r)}function Vh(n,e,t,i,r,s){hx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&f0(e,t,!1),pr(n,e,s);i=e.stateNode,$M.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=vo(e,n.child,null,s),e.child=vo(e,null,a,s)):bn(n,e,a,s),e.memoizedState=i.state,r&&f0(e,t,!0),e.child}function dx(n){var e=n.stateNode;e.pendingContext?c0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&c0(n,e.context,!1),Tp(n,e.containerInfo)}function b0(n,e,t,i,r){return go(),xp(r),e.flags|=256,bn(n,e,t,i),e.child}var Wh={dehydrated:null,treeContext:null,retryLane:0};function Xh(n){return{baseLanes:n,cachePool:null,transitions:null}}function px(n,e,t){var i=e.pendingProps,r=Ft.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Rt(Ft,r&1),n===null)return Oh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Rc(o,i,0,null),n=ds(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Xh(t),e.memoizedState=Wh,n):Ip(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return KM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=ds(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Xh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Wh,i}return s=n.child,n=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Ip(n,e){return e=Rc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Pl(n,e,t,i){return i!==null&&xp(i),vo(e,n.child,null,t),n=Ip(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function KM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=lf(Error(ye(422))),Pl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Rc({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&vo(e,n.child,null,o),e.child.memoizedState=Xh(o),e.memoizedState=Wh,s);if(!(e.mode&1))return Pl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=lf(s,i,void 0),Pl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Fn||a){if(i=rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,dr(n,r),Ni(i,n,r,-1))}return Bp(),i=lf(Error(ye(421))),Pl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=l1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Qn=Br(r.nextSibling),ei=e,It=!0,bi=null,n!==null&&(ui[ci++]=sr,ui[ci++]=or,ui[ci++]=vs,sr=n.id,or=n.overflow,vs=e),e=Ip(e,i.children),e.flags|=4096,e)}function R0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),kh(n.return,e,t)}function uf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function mx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(bn(n,e,i.children,t),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&R0(n,t,e);else if(n.tag===19)R0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Rt(Ft,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ju(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),uf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ju(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}uf(e,!0,t,null,s);break;case"together":uf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Eu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function pr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),xs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ye(153));if(e.child!==null){for(n=e.child,t=Vr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Vr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function ZM(n,e,t){switch(e.tag){case 3:dx(e),go();break;case 5:H_(e);break;case 1:Bn(e.type)&&qu(e);break;case 4:Tp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(Zu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ft,Ft.current&1),e.flags|=128,null):t&e.child.childLanes?px(n,e,t):(Rt(Ft,Ft.current&1),n=pr(n,e,t),n!==null?n.sibling:null);Rt(Ft,Ft.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return mx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,fx(n,e,t)}return pr(n,e,t)}var gx,Yh,vx,_x;gx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Yh=function(){};vx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,fs(Yi.current);var s=null;switch(t){case"input":r=ph(n,r),i=ph(n,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=vh(n,r),i=vh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Xu)}xh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ia.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ia.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};_x=function(n,e,t,i){t!==i&&(e.flags|=4)};function qo(n,e){if(!It)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function JM(n,e,t){var i=e.pendingProps;switch(_p(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Bn(e.type)&&Yu(),gn(e),null;case 3:return i=e.stateNode,_o(),Lt(kn),Lt(Sn),bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Rl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(ed(bi),bi=null))),Yh(n,e),gn(e),null;case 5:Ap(e);var r=fs(Xa.current);if(t=e.type,n!==null&&e.stateNode!=null)vx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return gn(e),null}if(n=fs(Yi.current),Rl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[Va]=s,n=(e.mode&1)!==0,t){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<ca.length;r++)Pt(ca[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":Om(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":Bm(i,s),Pt("invalid",i)}xh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,n),r=["children",""+a]):Ia.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(t){case"input":xl(i),km(i,s,!0);break;case"textarea":xl(i),zm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Xu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Yv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Vi]=e,n[Va]=i,gx(n,e,!1,!1),e.stateNode=n;e:{switch(o=yh(t,i),t){case"dialog":Pt("cancel",n),Pt("close",n),r=i;break;case"iframe":case"object":case"embed":Pt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ca.length;r++)Pt(ca[r],n);r=i;break;case"source":Pt("error",n),r=i;break;case"img":case"image":case"link":Pt("error",n),Pt("load",n),r=i;break;case"details":Pt("toggle",n),r=i;break;case"input":Om(n,i),r=ph(n,i),Pt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Pt("invalid",n);break;case"textarea":Bm(n,i),r=vh(n,i),Pt("invalid",n);break;default:r=i}xh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Kv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&qv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Da(n,l):typeof l=="number"&&Da(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ia.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",n):l!=null&&ip(n,s,l,o))}switch(t){case"input":xl(n),km(n,i,!1);break;case"textarea":xl(n),zm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Wr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?so(n,!!i.multiple,s,!1):i.defaultValue!=null&&so(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Xu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(n&&e.stateNode!=null)_x(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(t=fs(Xa.current),fs(Yi.current),Rl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==t)&&(n=ei,n!==null))switch(n.tag){case 3:bl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return gn(e),null;case 13:if(Lt(Ft),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(It&&Qn!==null&&e.mode&1&&!(e.flags&128))F_(),go(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Vi]=e}else go(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else bi!==null&&(ed(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ft.current&1?Jt===0&&(Jt=3):Bp())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return _o(),Yh(n,e),n===null&&Ha(e.stateNode.containerInfo),gn(e),null;case 10:return Mp(e.type._context),gn(e),null;case 17:return Bn(e.type)&&Yu(),gn(e),null;case 19:if(Lt(Ft),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)qo(s,!1);else{if(Jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ju(n),o!==null){for(e.flags|=128,qo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Rt(Ft,Ft.current&1|2),e.child}n=n.sibling}s.tail!==null&&Vt()>yo&&(e.flags|=128,i=!0,qo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ju(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),qo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return gn(e),null}else 2*Vt()-s.renderingStartTime>yo&&t!==1073741824&&(e.flags|=128,i=!0,qo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,t=Ft.current,Rt(Ft,i?t&1|2:t&1),e):(gn(e),null);case 22:case 23:return kp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Yn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function QM(n,e){switch(_p(e),e.tag){case 1:return Bn(e.type)&&Yu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return _o(),Lt(kn),Lt(Sn),bp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Ap(e),null;case 13:if(Lt(Ft),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));go()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(Ft),null;case 4:return _o(),null;case 10:return Mp(e.type._context),null;case 22:case 23:return kp(),null;case 24:return null;default:return null}}var Ll=!1,xn=!1,jM=typeof WeakSet=="function"?WeakSet:Set,Be=null;function no(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ht(n,e,i)}else t.current=null}function qh(n,e,t){try{t()}catch(i){Ht(n,e,i)}}var C0=!1;function e1(n,e){if(Ph=Gu,n=w_(),gp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=n,h=null;t:for(;;){for(var d;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(d=f.firstChild)!==null;)h=f,f=d;for(;;){if(f===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(d=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Lh={focusedElem:n,selectionRange:t},Gu=!1,Be=e;Be!==null;)if(e=Be,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Be=n;else for(;Be!==null;){e=Be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,g=m.memoizedState,p=e.stateNode,_=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:Ti(e.type,y),g);p.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(S){Ht(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}return m=C0,C0=!1,m}function Ma(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&qh(e,t,s)}r=r.next}while(r!==i)}}function Ac(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function $h(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function xx(n){var e=n.alternate;e!==null&&(n.alternate=null,xx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Vi],delete e[Va],delete e[Dh],delete e[FM],delete e[OM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function yx(n){return n.tag===5||n.tag===3||n.tag===4}function P0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||yx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Kh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Xu));else if(i!==4&&(n=n.child,n!==null))for(Kh(n,e,t),n=n.sibling;n!==null;)Kh(n,e,t),n=n.sibling}function Zh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Zh(n,e,t),n=n.sibling;n!==null;)Zh(n,e,t),n=n.sibling}var on=null,Ai=!1;function vr(n,e,t){for(t=t.child;t!==null;)Sx(n,e,t),t=t.sibling}function Sx(n,e,t){if(Xi&&typeof Xi.onCommitFiberUnmount=="function")try{Xi.onCommitFiberUnmount(_c,t)}catch{}switch(t.tag){case 5:xn||no(t,e);case 6:var i=on,r=Ai;on=null,vr(n,e,t),on=i,Ai=r,on!==null&&(Ai?(n=on,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):on.removeChild(t.stateNode));break;case 18:on!==null&&(Ai?(n=on,t=t.stateNode,n.nodeType===8?tf(n.parentNode,t):n.nodeType===1&&tf(n,t),ka(n)):tf(on,t.stateNode));break;case 4:i=on,r=Ai,on=t.stateNode.containerInfo,Ai=!0,vr(n,e,t),on=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&qh(t,e,o),r=r.next}while(r!==i)}vr(n,e,t);break;case 1:if(!xn&&(no(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ht(t,e,a)}vr(n,e,t);break;case 21:vr(n,e,t);break;case 22:t.mode&1?(xn=(i=xn)||t.memoizedState!==null,vr(n,e,t),xn=i):vr(n,e,t);break;default:vr(n,e,t)}}function L0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new jM),e.forEach(function(i){var r=u1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function yi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:on=a.stateNode,Ai=!1;break e;case 3:on=a.stateNode.containerInfo,Ai=!0;break e;case 4:on=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(on===null)throw Error(ye(160));Sx(s,o,r),on=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Mx(e,n),e=e.sibling}function Mx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(e,n),Ui(n),i&4){try{Ma(3,n,n.return),Ac(3,n)}catch(y){Ht(n,n.return,y)}try{Ma(5,n,n.return)}catch(y){Ht(n,n.return,y)}}break;case 1:yi(e,n),Ui(n),i&512&&t!==null&&no(t,t.return);break;case 5:if(yi(e,n),Ui(n),i&512&&t!==null&&no(t,t.return),n.flags&32){var r=n.stateNode;try{Da(r,"")}catch(y){Ht(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Wv(r,s),yh(a,o);var u=yh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?Kv(r,f):c==="dangerouslySetInnerHTML"?qv(r,f):c==="children"?Da(r,f):ip(r,c,f,u)}switch(a){case"input":mh(r,s);break;case"textarea":Xv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?so(r,!!s.multiple,d,!1):h!==!!s.multiple&&(s.defaultValue!=null?so(r,!!s.multiple,s.defaultValue,!0):so(r,!!s.multiple,s.multiple?[]:"",!1))}r[Va]=s}catch(y){Ht(n,n.return,y)}}break;case 6:if(yi(e,n),Ui(n),i&4){if(n.stateNode===null)throw Error(ye(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Ht(n,n.return,y)}}break;case 3:if(yi(e,n),Ui(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ka(e.containerInfo)}catch(y){Ht(n,n.return,y)}break;case 4:yi(e,n),Ui(n);break;case 13:yi(e,n),Ui(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Fp=Vt())),i&4&&L0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(xn=(u=xn)||c,yi(e,n),xn=u):yi(e,n),Ui(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Be=n,c=n.child;c!==null;){for(f=Be=c;Be!==null;){switch(h=Be,d=h.child,h.tag){case 0:case 11:case 14:case 15:Ma(4,h,h.return);break;case 1:no(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Ht(i,t,y)}}break;case 5:no(h,h.return);break;case 22:if(h.memoizedState!==null){I0(f);continue}}d!==null?(d.return=h,Be=d):I0(f)}c=c.sibling}e:for(c=null,f=n;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=$v("display",o))}catch(y){Ht(n,n.return,y)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){Ht(n,n.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:yi(e,n),Ui(n),i&4&&L0(n);break;case 21:break;default:yi(e,n),Ui(n)}}function Ui(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(yx(t)){var i=t;break e}t=t.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Da(r,""),i.flags&=-33);var s=P0(n);Zh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=P0(n);Kh(n,a,o);break;default:throw Error(ye(161))}}catch(l){Ht(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function t1(n,e,t){Be=n,wx(n)}function wx(n,e,t){for(var i=(n.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ll;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||xn;a=Ll;var u=xn;if(Ll=o,(xn=l)&&!u)for(Be=r;Be!==null;)o=Be,l=o.child,o.tag===22&&o.memoizedState!==null?D0(r):l!==null?(l.return=o,Be=l):D0(r);for(;s!==null;)Be=s,wx(s),s=s.sibling;Be=r,Ll=a,xn=u}N0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):N0(n)}}function N0(n){for(;Be!==null;){var e=Be;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||Ac(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&g0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}g0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&ka(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}xn||e.flags&512&&$h(e)}catch(h){Ht(e,e.return,h)}}if(e===n){Be=null;break}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}}function I0(n){for(;Be!==null;){var e=Be;if(e===n){Be=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Be=t;break}Be=e.return}}function D0(n){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ac(4,e)}catch(l){Ht(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ht(e,r,l)}}var s=e.return;try{$h(e)}catch(l){Ht(e,s,l)}break;case 5:var o=e.return;try{$h(e)}catch(l){Ht(e,o,l)}}}catch(l){Ht(e,e.return,l)}if(e===n){Be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Be=a;break}Be=e.return}}var n1=Math.ceil,nc=mr.ReactCurrentDispatcher,Dp=mr.ReactCurrentOwner,di=mr.ReactCurrentBatchConfig,pt=0,rn=null,Kt=null,un=0,Yn=0,io=$r(0),Jt=0,Ka=null,xs=0,bc=0,Up=0,wa=null,Un=null,Fp=0,yo=1/0,ir=null,ic=!1,Jh=null,Hr=null,Nl=!1,Ir=null,rc=0,Ea=0,Qh=null,Tu=-1,Au=0;function Rn(){return pt&6?Vt():Tu!==-1?Tu:Tu=Vt()}function Gr(n){return n.mode&1?pt&2&&un!==0?un&-un:BM.transition!==null?(Au===0&&(Au=a_()),Au):(n=xt,n!==0||(n=window.event,n=n===void 0?16:p_(n.type)),n):1}function Ni(n,e,t,i){if(50<Ea)throw Ea=0,Qh=null,Error(ye(185));ul(n,t,i),(!(pt&2)||n!==rn)&&(n===rn&&(!(pt&2)&&(bc|=t),Jt===4&&Pr(n,un)),zn(n,i),t===1&&pt===0&&!(e.mode&1)&&(yo=Vt()+500,wc&&Kr()))}function zn(n,e){var t=n.callbackNode;BS(n,e);var i=Hu(n,n===rn?un:0);if(i===0)t!==null&&Vm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Vm(t),e===1)n.tag===0?kM(U0.bind(null,n)):I_(U0.bind(null,n)),DM(function(){!(pt&6)&&Kr()}),t=null;else{switch(l_(i)){case 1:t=lp;break;case 4:t=s_;break;case 16:t=zu;break;case 536870912:t=o_;break;default:t=zu}t=Lx(t,Ex.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ex(n,e){if(Tu=-1,Au=0,pt&6)throw Error(ye(327));var t=n.callbackNode;if(co()&&n.callbackNode!==t)return null;var i=Hu(n,n===rn?un:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=sc(n,i);else{e=i;var r=pt;pt|=2;var s=Ax();(rn!==n||un!==e)&&(ir=null,yo=Vt()+500,hs(n,e));do try{s1();break}catch(a){Tx(n,a)}while(!0);Sp(),nc.current=s,pt=r,Kt!==null?e=0:(rn=null,un=0,e=Jt)}if(e!==0){if(e===2&&(r=Th(n),r!==0&&(i=r,e=jh(n,r))),e===1)throw t=Ka,hs(n,0),Pr(n,i),zn(n,Vt()),t;if(e===6)Pr(n,i);else{if(r=n.current.alternate,!(i&30)&&!i1(r)&&(e=sc(n,i),e===2&&(s=Th(n),s!==0&&(i=s,e=jh(n,s))),e===1))throw t=Ka,hs(n,0),Pr(n,i),zn(n,Vt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:os(n,Un,ir);break;case 3:if(Pr(n,i),(i&130023424)===i&&(e=Fp+500-Vt(),10<e)){if(Hu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Rn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Ih(os.bind(null,n,Un,ir),e);break}os(n,Un,ir);break;case 4:if(Pr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*n1(i/1960))-i,10<i){n.timeoutHandle=Ih(os.bind(null,n,Un,ir),i);break}os(n,Un,ir);break;case 5:os(n,Un,ir);break;default:throw Error(ye(329))}}}return zn(n,Vt()),n.callbackNode===t?Ex.bind(null,n):null}function jh(n,e){var t=wa;return n.current.memoizedState.isDehydrated&&(hs(n,e).flags|=256),n=sc(n,e),n!==2&&(e=Un,Un=t,e!==null&&ed(e)),n}function ed(n){Un===null?Un=n:Un.push.apply(Un,n)}function i1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ii(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(n,e){for(e&=~Up,e&=~bc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function U0(n){if(pt&6)throw Error(ye(327));co();var e=Hu(n,0);if(!(e&1))return zn(n,Vt()),null;var t=sc(n,e);if(n.tag!==0&&t===2){var i=Th(n);i!==0&&(e=i,t=jh(n,i))}if(t===1)throw t=Ka,hs(n,0),Pr(n,e),zn(n,Vt()),t;if(t===6)throw Error(ye(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,os(n,Un,ir),zn(n,Vt()),null}function Op(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(yo=Vt()+500,wc&&Kr())}}function ys(n){Ir!==null&&Ir.tag===0&&!(pt&6)&&co();var e=pt;pt|=1;var t=di.transition,i=xt;try{if(di.transition=null,xt=1,n)return n()}finally{xt=i,di.transition=t,pt=e,!(pt&6)&&Kr()}}function kp(){Yn=io.current,Lt(io)}function hs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,IM(t)),Kt!==null)for(t=Kt.return;t!==null;){var i=t;switch(_p(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Yu();break;case 3:_o(),Lt(kn),Lt(Sn),bp();break;case 5:Ap(i);break;case 4:_o();break;case 13:Lt(Ft);break;case 19:Lt(Ft);break;case 10:Mp(i.type._context);break;case 22:case 23:kp()}t=t.return}if(rn=n,Kt=n=Vr(n.current,null),un=Yn=e,Jt=0,Ka=null,Up=bc=xs=0,Un=wa=null,cs!==null){for(e=0;e<cs.length;e++)if(t=cs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}cs=null}return n}function Tx(n,e){do{var t=Kt;try{if(Sp(),Mu.current=tc,ec){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ec=!1}if(_s=0,nn=Zt=Bt=null,Sa=!1,Ya=0,Dp.current=null,t===null||t.return===null){Jt=1,Ka=e,Kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=un,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var d=M0(o);if(d!==null){d.flags&=-257,w0(d,o,a,s,e),d.mode&1&&S0(s,u,e),e=d,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){S0(s,u,e),Bp();break e}l=Error(ye(426))}}else if(It&&a.mode&1){var g=M0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),w0(g,o,a,s,e),xp(xo(l,a));break e}}s=l=xo(l,a),Jt!==4&&(Jt=2),wa===null?wa=[s]:wa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=lx(s,l,e);m0(s,p);break e;case 1:a=l;var _=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Hr===null||!Hr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=ux(s,a,e);m0(s,S);break e}}s=s.return}while(s!==null)}Rx(t)}catch(E){e=E,Kt===t&&t!==null&&(Kt=t=t.return);continue}break}while(!0)}function Ax(){var n=nc.current;return nc.current=tc,n===null?tc:n}function Bp(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),rn===null||!(xs&268435455)&&!(bc&268435455)||Pr(rn,un)}function sc(n,e){var t=pt;pt|=2;var i=Ax();(rn!==n||un!==e)&&(ir=null,hs(n,e));do try{r1();break}catch(r){Tx(n,r)}while(!0);if(Sp(),pt=t,nc.current=i,Kt!==null)throw Error(ye(261));return rn=null,un=0,Jt}function r1(){for(;Kt!==null;)bx(Kt)}function s1(){for(;Kt!==null&&!PS();)bx(Kt)}function bx(n){var e=Px(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,e===null?Rx(n):Kt=e,Dp.current=null}function Rx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=QM(t,e),t!==null){t.flags&=32767,Kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Jt=6,Kt=null;return}}else if(t=JM(t,e,Yn),t!==null){Kt=t;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=n}while(e!==null);Jt===0&&(Jt=5)}function os(n,e,t){var i=xt,r=di.transition;try{di.transition=null,xt=1,o1(n,e,t,i)}finally{di.transition=r,xt=i}return null}function o1(n,e,t,i){do co();while(Ir!==null);if(pt&6)throw Error(ye(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ye(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(zS(n,s),n===rn&&(Kt=rn=null,un=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Nl||(Nl=!0,Lx(zu,function(){return co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=di.transition,di.transition=null;var o=xt;xt=1;var a=pt;pt|=4,Dp.current=null,e1(n,t),Mx(t,n),AM(Lh),Gu=!!Ph,Lh=Ph=null,n.current=t,t1(t),LS(),pt=a,xt=o,di.transition=s}else n.current=t;if(Nl&&(Nl=!1,Ir=n,rc=r),s=n.pendingLanes,s===0&&(Hr=null),DS(t.stateNode),zn(n,Vt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ic)throw ic=!1,n=Jh,Jh=null,n;return rc&1&&n.tag!==0&&co(),s=n.pendingLanes,s&1?n===Qh?Ea++:(Ea=0,Qh=n):Ea=0,Kr(),null}function co(){if(Ir!==null){var n=l_(rc),e=di.transition,t=xt;try{if(di.transition=null,xt=16>n?16:n,Ir===null)var i=!1;else{if(n=Ir,Ir=null,rc=0,pt&6)throw Error(ye(331));var r=pt;for(pt|=4,Be=n.current;Be!==null;){var s=Be,o=s.child;if(Be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Be=u;Be!==null;){var c=Be;switch(c.tag){case 0:case 11:case 15:Ma(8,c,s)}var f=c.child;if(f!==null)f.return=c,Be=f;else for(;Be!==null;){c=Be;var h=c.sibling,d=c.return;if(xx(c),c===u){Be=null;break}if(h!==null){h.return=d,Be=h;break}Be=d}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Be=o;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ma(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Be=p;break e}Be=s.return}}var _=n.current;for(Be=_;Be!==null;){o=Be;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Be=x;else e:for(o=_;Be!==null;){if(a=Be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ac(9,a)}}catch(E){Ht(a,a.return,E)}if(a===o){Be=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Be=S;break e}Be=a.return}}if(pt=r,Kr(),Xi&&typeof Xi.onPostCommitFiberRoot=="function")try{Xi.onPostCommitFiberRoot(_c,n)}catch{}i=!0}return i}finally{xt=t,di.transition=e}}return!1}function F0(n,e,t){e=xo(t,e),e=lx(n,e,1),n=zr(n,e,1),e=Rn(),n!==null&&(ul(n,1,e),zn(n,e))}function Ht(n,e,t){if(n.tag===3)F0(n,n,t);else for(;e!==null;){if(e.tag===3){F0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){n=xo(t,n),n=ux(e,n,1),e=zr(e,n,1),n=Rn(),e!==null&&(ul(e,1,n),zn(e,n));break}}e=e.return}}function a1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Rn(),n.pingedLanes|=n.suspendedLanes&t,rn===n&&(un&t)===t&&(Jt===4||Jt===3&&(un&130023424)===un&&500>Vt()-Fp?hs(n,0):Up|=t),zn(n,e)}function Cx(n,e){e===0&&(n.mode&1?(e=Ml,Ml<<=1,!(Ml&130023424)&&(Ml=4194304)):e=1);var t=Rn();n=dr(n,e),n!==null&&(ul(n,e,t),zn(n,t))}function l1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Cx(n,t)}function u1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),Cx(n,t)}var Px;Px=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||kn.current)Fn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Fn=!1,ZM(n,e,t);Fn=!!(n.flags&131072)}else Fn=!1,It&&e.flags&1048576&&D_(e,Ku,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Eu(n,e),n=e.pendingProps;var r=mo(e,Sn.current);uo(e,t),r=Cp(null,e,i,n,r,t);var s=Pp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Bn(i)?(s=!0,qu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ep(e),r.updater=Tc,e.stateNode=r,r._reactInternals=e,zh(e,i,n,t),e=Vh(null,e,i,!0,s,t)):(e.tag=0,It&&s&&vp(e),bn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Eu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=f1(i),n=Ti(i,n),r){case 0:e=Gh(null,e,i,n,t);break e;case 1:e=A0(null,e,i,n,t);break e;case 11:e=E0(null,e,i,n,t);break e;case 14:e=T0(null,e,i,Ti(i.type,n),t);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Gh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),A0(n,e,i,r,t);case 3:e:{if(dx(e),n===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,z_(n,e),Qu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=xo(Error(ye(423)),e),e=b0(n,e,i,t,r);break e}else if(i!==r){r=xo(Error(ye(424)),e),e=b0(n,e,i,t,r);break e}else for(Qn=Br(e.stateNode.containerInfo.firstChild),ei=e,It=!0,bi=null,t=k_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(go(),i===r){e=pr(n,e,t);break e}bn(n,e,i,t)}e=e.child}return e;case 5:return H_(e),n===null&&Oh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Nh(i,r)?o=null:s!==null&&Nh(i,s)&&(e.flags|=32),hx(n,e),bn(n,e,o,t),e.child;case 6:return n===null&&Oh(e),null;case 13:return px(n,e,t);case 4:return Tp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=vo(e,null,i,t):bn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),E0(n,e,i,r,t);case 7:return bn(n,e,e.pendingProps,t),e.child;case 8:return bn(n,e,e.pendingProps.children,t),e.child;case 12:return bn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt(Zu,i._currentValue),i._currentValue=o,s!==null)if(Ii(s.value,o)){if(s.children===r.children&&!kn.current){e=pr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=lr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),kh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),kh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}bn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,uo(e,t),r=mi(r),i=i(r),e.flags|=1,bn(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),T0(n,e,i,r,t);case 15:return cx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Eu(n,e),e.tag=1,Bn(i)?(n=!0,qu(e)):n=!1,uo(e,t),ax(e,i,r),zh(e,i,r,t),Vh(null,e,i,!0,n,t);case 19:return mx(n,e,t);case 22:return fx(n,e,t)}throw Error(ye(156,e.tag))};function Lx(n,e){return r_(n,e)}function c1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(n,e,t,i){return new c1(n,e,t,i)}function zp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function f1(n){if(typeof n=="function")return zp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===sp)return 11;if(n===op)return 14}return 2}function Vr(n,e){var t=n.alternate;return t===null?(t=hi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function bu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")zp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case qs:return ds(t.children,r,s,e);case rp:o=8,r|=8;break;case ch:return n=hi(12,t,e,r|2),n.elementType=ch,n.lanes=s,n;case fh:return n=hi(13,t,e,r),n.elementType=fh,n.lanes=s,n;case hh:return n=hi(19,t,e,r),n.elementType=hh,n.lanes=s,n;case Hv:return Rc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Bv:o=10;break e;case zv:o=9;break e;case sp:o=11;break e;case op:o=14;break e;case Ar:o=16,i=null;break e}throw Error(ye(130,n==null?n:typeof n,""))}return e=hi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ds(n,e,t,i){return n=hi(7,n,i,e),n.lanes=t,n}function Rc(n,e,t,i){return n=hi(22,n,i,e),n.elementType=Hv,n.lanes=t,n.stateNode={isHidden:!1},n}function cf(n,e,t){return n=hi(6,n,null,e),n.lanes=t,n}function ff(n,e,t){return e=hi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function h1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wc(0),this.expirationTimes=Wc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Hp(n,e,t,i,r,s,o,a,l){return n=new h1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=hi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ep(s),n}function d1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ys,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Nx(n){if(!n)return Xr;n=n._reactInternals;e:{if(bs(n)!==n||n.tag!==1)throw Error(ye(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(n.tag===1){var t=n.type;if(Bn(t))return N_(n,t,e)}return e}function Ix(n,e,t,i,r,s,o,a,l){return n=Hp(t,i,!0,n,r,s,o,a,l),n.context=Nx(null),t=n.current,i=Rn(),r=Gr(t),s=lr(i,r),s.callback=e??null,zr(t,s,r),n.current.lanes=r,ul(n,r,i),zn(n,i),n}function Cc(n,e,t,i){var r=e.current,s=Rn(),o=Gr(r);return t=Nx(t),e.context===null?e.context=t:e.pendingContext=t,e=lr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=zr(r,e,o),n!==null&&(Ni(n,r,o,s),Su(n,r,o)),o}function oc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function O0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Gp(n,e){O0(n,e),(n=n.alternate)&&O0(n,e)}function p1(){return null}var Dx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Vp(n){this._internalRoot=n}Pc.prototype.render=Vp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ye(409));Cc(n,e,null,null)};Pc.prototype.unmount=Vp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ys(function(){Cc(null,n,null,null)}),e[hr]=null}};function Pc(n){this._internalRoot=n}Pc.prototype.unstable_scheduleHydration=function(n){if(n){var e=f_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Cr.length&&e!==0&&e<Cr[t].priority;t++);Cr.splice(t,0,n),t===0&&d_(n)}};function Wp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Lc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function k0(){}function m1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=oc(o);s.call(u)}}var o=Ix(e,i,n,0,null,!1,!1,"",k0);return n._reactRootContainer=o,n[hr]=o.current,Ha(n.nodeType===8?n.parentNode:n),ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=oc(l);a.call(u)}}var l=Hp(n,0,!1,null,null,!1,!1,"",k0);return n._reactRootContainer=l,n[hr]=l.current,Ha(n.nodeType===8?n.parentNode:n),ys(function(){Cc(e,l,t,i)}),l}function Nc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=oc(o);a.call(l)}}Cc(e,o,n,r)}else o=m1(t,e,n,r,i);return oc(o)}u_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ua(e.pendingLanes);t!==0&&(up(e,t|1),zn(e,Vt()),!(pt&6)&&(yo=Vt()+500,Kr()))}break;case 13:ys(function(){var i=dr(n,1);if(i!==null){var r=Rn();Ni(i,n,1,r)}}),Gp(n,1)}};cp=function(n){if(n.tag===13){var e=dr(n,134217728);if(e!==null){var t=Rn();Ni(e,n,134217728,t)}Gp(n,134217728)}};c_=function(n){if(n.tag===13){var e=Gr(n),t=dr(n,e);if(t!==null){var i=Rn();Ni(t,n,e,i)}Gp(n,e)}};f_=function(){return xt};h_=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};Mh=function(n,e,t){switch(e){case"input":if(mh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Mc(i);if(!r)throw Error(ye(90));Vv(i),mh(i,r)}}}break;case"textarea":Xv(n,t);break;case"select":e=t.value,e!=null&&so(n,!!t.multiple,e,!1)}};Qv=Op;jv=ys;var g1={usingClientEntryPoint:!1,Events:[fl,Js,Mc,Zv,Jv,Op]},$o={findFiberByHostInstance:us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},v1={bundleType:$o.bundleType,version:$o.version,rendererPackageName:$o.rendererPackageName,rendererConfig:$o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=n_(n),n===null?null:n.stateNode},findFiberByHostInstance:$o.findFiberByHostInstance||p1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{_c=Il.inject(v1),Xi=Il}catch{}}si.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=g1;si.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wp(e))throw Error(ye(200));return d1(n,e,null,t)};si.createRoot=function(n,e){if(!Wp(n))throw Error(ye(299));var t=!1,i="",r=Dx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Hp(n,1,!1,null,null,t,!1,i,r),n[hr]=e.current,Ha(n.nodeType===8?n.parentNode:n),new Vp(e)};si.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ye(188)):(n=Object.keys(n).join(","),Error(ye(268,n)));return n=n_(e),n=n===null?null:n.stateNode,n};si.flushSync=function(n){return ys(n)};si.hydrate=function(n,e,t){if(!Lc(e))throw Error(ye(200));return Nc(null,n,e,!0,t)};si.hydrateRoot=function(n,e,t){if(!Wp(n))throw Error(ye(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Dx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ix(e,null,n,1,t??null,r,!1,s,o),n[hr]=e.current,Ha(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Pc(e)};si.render=function(n,e,t){if(!Lc(e))throw Error(ye(200));return Nc(null,n,e,!1,t)};si.unmountComponentAtNode=function(n){if(!Lc(n))throw Error(ye(40));return n._reactRootContainer?(ys(function(){Nc(null,null,n,!1,function(){n._reactRootContainer=null,n[hr]=null})}),!0):!1};si.unstable_batchedUpdates=Op;si.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Lc(t))throw Error(ye(200));if(n==null||n._reactInternals===void 0)throw Error(ye(38));return Nc(n,e,t,!1,i)};si.version="18.3.1-next-f1338f8080-20240426";function Ux(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ux)}catch(n){console.error(n)}}Ux(),Uv.exports=si;var _1=Uv.exports,Fx,B0=_1;Fx=B0.createRoot,B0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xp="187",x1=0,z0=1,y1=2,Ru=1,Ox=2,fa=3,Ss=0,Cn=1,Kn=2,ps=0,Ta=1,Za=2,H0=3,G0=4,S1=5,Xs=100,M1=101,w1=102,E1=103,T1=104,A1=200,b1=201,R1=202,C1=203,kx=204,Bx=205,P1=206,L1=207,N1=208,I1=209,D1=210,U1=211,F1=212,O1=213,k1=214,td=0,nd=1,id=2,Ja=3,rd=4,sd=5,od=6,ad=7,Ic=0,B1=1,z1=2,ur=0,Yp=1,qp=2,$p=3,Dc=4,Kp=5,Zp=6,Jp=7,zx=300,So=301,Qa=302,hf=303,df=304,ja=1e3,ar=1001,ld=1002,ln=1003,H1=1004,Dl=1005,On=1006,pf=1007,Dr=1008,Zn=1009,Hx=1010,Gx=1011,el=1012,Qp=1013,qi=1014,Ci=1015,Pn=1016,jp=1017,em=1018,Mo=1020,Vx=35902,Wx=35899,Xx=1021,Yx=1022,Wi=1023,Yr=1026,Ur=1027,tm=1028,nm=1029,Ms=1030,im=1031,rm=1033,Cu=33776,Pu=33777,Lu=33778,Nu=33779,ud=35840,cd=35841,fd=35842,hd=35843,dd=36196,pd=37492,md=37496,gd=37488,vd=37489,ac=37490,_d=37491,xd=37808,yd=37809,Sd=37810,Md=37811,wd=37812,Ed=37813,Td=37814,Ad=37815,bd=37816,Rd=37817,Cd=37818,Pd=37819,Ld=37820,Nd=37821,Id=36492,Dd=36494,Ud=36495,Fd=36283,Od=36284,lc=36285,kd=36286,G1=3200,wo=0,V1=1,Lr="",qn="srgb",uc="srgb-linear",cc="linear",_t="srgb",mf=7680,W1=519,X1=512,Y1=513,q1=514,qx=515,$1=516,K1=517,$x=518,Kx=519,Z1=35044,V0="300 es",Pi=2e3,tl=2001;function J1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q1(){const n=fc("canvas");return n.style.display="block",n}const W0={};function X0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Zx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Zx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=Zx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Iu(...n){const e=n.join(" ");e in W0||(W0[e]=!0,Ze(...n))}function j1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ew={[td]:td,[id]:od,[rd]:rd,[Ja]:sd,[nd]:nd,[od]:id,[ad]:ad,[sd]:Ja};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gf=Math.PI/180,Bd=180/Math.PI;function Do(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function tw(n,e){return(n%e+e)%e}function vf(n,e,t){return(1-t)*n+t*e}function nw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iw(n,e){if(e.constructor===Float32Array)return n;const t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rw(n,e){if(e.constructor===Float32Array)return n;const t=sm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const ym=class ym{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ym.prototype.isVector2=!0;let ce=ym;class Uo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],h=s[o+0],d=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==h||u!==d||c!==m){let g=l*h+u*d+c*m+f*y;g<0&&(h=-h,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){const _=Math.acos(g),x=Math.sin(_);p=Math.sin(p*_)/x,a=Math.sin(a*_)/x,l=l*p+h*a,u=u*p+d*a,c=c*p+m*a,f=f*p+y*a}else{l=l*p+h*a,u=u*p+d*a,c=c*p+m*a,f=f*p+y*a;const _=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=_,u*=_,c*=_,f*=_}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],h=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+c*f+l*d-u*h,e[t+1]=l*m+c*h+u*f-a*d,e[t+2]=u*m+c*d+a*h-l*f,e[t+3]=c*m-a*f-l*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*c*f+u*d*m,this._y=u*d*f-h*c*m,this._z=u*c*m+h*d*f,this._w=u*c*f-h*d*m;break;case"YXZ":this._x=h*c*f+u*d*m,this._y=u*d*f-h*c*m,this._z=u*c*m-h*d*f,this._w=u*c*f+h*d*m;break;case"ZXY":this._x=h*c*f-u*d*m,this._y=u*d*f+h*c*m,this._z=u*c*m+h*d*f,this._w=u*c*f-h*d*m;break;case"ZYX":this._x=h*c*f-u*d*m,this._y=u*d*f+h*c*m,this._z=u*c*m-h*d*f,this._w=u*c*f+h*d*m;break;case"YZX":this._x=h*c*f+u*d*m,this._y=u*d*f+h*c*m,this._z=u*c*m-h*d*f,this._w=u*c*f-h*d*m;break;case"XZY":this._x=h*c*f-u*d*m,this._y=u*d*f-h*c*m,this._z=u*c*m+h*d*f,this._w=u*c*f+h*d*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Y0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Y0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let D=Sm;const _f=new D,Y0=new Uo,Mm=class Mm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],h=i[2],d=i[5],m=i[8],y=r[0],g=r[3],p=r[6],_=r[1],x=r[4],S=r[7],E=r[2],M=r[5],v=r[8];return s[0]=o*y+a*_+l*E,s[3]=o*g+a*x+l*M,s[6]=o*p+a*S+l*v,s[1]=u*y+c*_+f*E,s[4]=u*g+c*x+f*M,s[7]=u*p+c*S+f*v,s[2]=h*y+d*_+m*E,s[5]=h*g+d*x+m*M,s[8]=h*p+d*S+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,h=a*l-c*s,d=u*s-o*l,m=t*f+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=f*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Iu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xf.makeScale(e,t)),this}rotate(e){return Iu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xf.makeRotation(-e)),this}translate(e,t){return Iu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mm.prototype.isMatrix3=!0;let Qe=Mm;const xf=new Qe,q0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sw(){const n={enabled:!0,workingColorSpace:uc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?cc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uc]:{primaries:e,whitePoint:i,transfer:cc,toXYZ:q0,fromXYZ:$0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:q0,fromXYZ:$0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}const ct=sw();function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class ow{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=fc("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aw=0;class om{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=Do(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(yf(r[o].image)):s.push(yf(r[o]))}else s=yf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function yf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ow.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let lw=0;const Sf=new D;class yn extends Rs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=ar,r=ar,s=On,o=Dr,a=Wi,l=Zn,u=yn.DEFAULT_ANISOTROPY,c=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=Do(),this.name="",this.source=new om(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case ld:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case ld:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=zx;yn.DEFAULT_ANISOTROPY=1;const wm=class wm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],h=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,S=(d+1)/2,E=(p+1)/2,M=(c+h)/4,v=(f+y)/4,w=(m+g)/4;return x>S&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=v/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=M/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=w/s),this.set(i,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-y)/_,this.z=(h-c)/_,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wm.prototype.isVector4=!0;let Ot=wm;class uw extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new om(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends uw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jx extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cw extends yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const gc=class gc{constructor(e,t,i,r,s,o,a,l,u,c,f,h,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,f,h,d,m,y,g)}set(e,t,i,r,s,o,a,l,u,c,f,h,d,m,y,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*c,d=o*f,m=a*c,y=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=d+m*u,t[5]=h-y*u,t[9]=-a*l,t[2]=y-h*u,t[6]=m+d*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,d=l*f,m=u*c,y=u*f;t[0]=h+y*a,t[4]=m*a-d,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=d*a-m,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,d=l*f,m=u*c,y=u*f;t[0]=h-y*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*c,t[9]=y-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,d=o*f,m=a*c,y=a*f;t[0]=l*c,t[4]=m*u-d,t[8]=h*u+y,t[1]=l*f,t[5]=y*u+h,t[9]=d*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*u,m=a*l,y=a*u;t[0]=l*c,t[4]=y-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*f+m,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,d=o*u,m=a*l,y=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=h*f+y,t[5]=o*c,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*c,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fw,e,hw)}lookAt(e,t,i){const r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),_r.crossVectors(i,Vn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),_r.crossVectors(i,Vn)),_r.normalize(),Ul.crossVectors(Vn,_r),r[0]=_r.x,r[4]=Ul.x,r[8]=Vn.x,r[1]=_r.y,r[5]=Ul.y,r[9]=Vn.y,r[2]=_r.z,r[6]=Ul.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],h=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],_=i[3],x=i[7],S=i[11],E=i[15],M=r[0],v=r[4],w=r[8],P=r[12],b=r[1],C=r[5],O=r[9],V=r[13],I=r[2],G=r[6],X=r[10],k=r[14],z=r[3],B=r[7],Y=r[11],Z=r[15];return s[0]=o*M+a*b+l*I+u*z,s[4]=o*v+a*C+l*G+u*B,s[8]=o*w+a*O+l*X+u*Y,s[12]=o*P+a*V+l*k+u*Z,s[1]=c*M+f*b+h*I+d*z,s[5]=c*v+f*C+h*G+d*B,s[9]=c*w+f*O+h*X+d*Y,s[13]=c*P+f*V+h*k+d*Z,s[2]=m*M+y*b+g*I+p*z,s[6]=m*v+y*C+g*G+p*B,s[10]=m*w+y*O+g*X+p*Y,s[14]=m*P+y*V+g*k+p*Z,s[3]=_*M+x*b+S*I+E*z,s[7]=_*v+x*C+S*G+E*B,s[11]=_*w+x*O+S*X+E*Y,s[15]=_*P+x*V+S*k+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],h=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],_=l*d-u*h,x=a*d-u*f,S=a*h-l*f,E=o*d-u*c,M=o*h-l*c,v=o*f-a*c;return t*(y*_-g*x+p*S)-i*(m*_-g*E+p*M)+r*(m*x-y*E+p*v)-s*(m*S-y*M+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],h=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],_=t*a-i*o,x=t*l-r*o,S=t*u-s*o,E=i*l-r*a,M=i*u-s*a,v=r*u-s*l,w=c*y-f*m,P=c*g-h*m,b=c*p-d*m,C=f*g-h*y,O=f*p-d*y,V=h*p-d*g,I=_*V-x*O+S*C+E*b-M*P+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return e[0]=(a*V-l*O+u*C)*G,e[1]=(r*O-i*V-s*C)*G,e[2]=(y*v-g*M+p*E)*G,e[3]=(h*M-f*v-d*E)*G,e[4]=(l*b-o*V-u*P)*G,e[5]=(t*V-r*b+s*P)*G,e[6]=(g*S-m*v-p*x)*G,e[7]=(c*v-h*S+d*x)*G,e[8]=(o*O-a*b+u*w)*G,e[9]=(i*b-t*O-s*w)*G,e[10]=(m*M-y*S+p*_)*G,e[11]=(f*S-c*M-d*_)*G,e[12]=(a*P-o*C-l*w)*G,e[13]=(t*C-i*P+r*w)*G,e[14]=(y*x-m*E-g*_)*G,e[15]=(c*E-f*x+h*_)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,f=a+a,h=s*u,d=s*c,m=s*f,y=o*c,g=o*f,p=a*f,_=l*u,x=l*c,S=l*f,E=i.x,M=i.y,v=i.z;return r[0]=(1-(y+p))*E,r[1]=(d+S)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(d-S)*M,r[5]=(1-(h+p))*M,r[6]=(g+_)*M,r[7]=0,r[8]=(m+x)*v,r[9]=(g-_)*v,r[10]=(1-(h+y))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(r[0],r[1],r[2]).length();const a=Ls.set(r[4],r[5],r[6]).length(),l=Ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Si.copy(this);const u=1/o,c=1/a,f=1/l;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===Pi)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===tl)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===Pi)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===tl)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gc.prototype.isMatrix4=!0;let yt=gc;const Ls=new D,Si=new yt,fw=new D(0,0,0),hw=new D(1,1,1),_r=new D,Ul=new D,Vn=new D,K0=new yt,Z0=new Uo;class $i{constructor(e=0,t=0,i=0,r=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return K0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(K0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Qx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dw=0;const J0=new D,Ns=new Uo,Qi=new yt,Fl=new D,Ko=new D,pw=new D,mw=new Uo,Q0=new D(1,0,0),j0=new D(0,1,0),eg=new D(0,0,1),tg={type:"added"},gw={type:"removed"},Is={type:"childadded",child:null},Mf={type:"childremoved",child:null};class Ct extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dw++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new D,t=new $i,i=new Uo,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Qe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Q0,e)}rotateY(e){return this.rotateOnAxis(j0,e)}rotateZ(e){return this.rotateOnAxis(eg,e)}translateOnAxis(e,t){return J0.copy(e).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Q0,e)}translateY(e){return this.translateOnAxis(j0,e)}translateZ(e){return this.translateOnAxis(eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ko,Fl,this.up):Qi.lookAt(Fl,Ko,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tg),Is.child=e,this.dispatchEvent(Is),Is.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gw),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tg),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,pw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,mw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vw={type:"move"};class wf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),p=this._getHandJoint(u,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,m=.005;u.inputState.pinching&&h>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=tw(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ef(o,s,e+1/3),this.g=Ef(o,s,e),this.b=Ef(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=qn){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){const i=jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return ct.workingToColorSpace(_n.copy(this),e),Math.round(st(_n.r*255,0,255))*65536+Math.round(st(_n.g*255,0,255))*256+Math.round(st(_n.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(_n.copy(this),t);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=qn){ct.workingToColorSpace(_n.copy(this),e);const t=_n.r,i=_n.g,r=_n.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Ol);const i=vf(xr.h,Ol.h,t),r=vf(xr.s,Ol.s,t),s=vf(xr.l,Ol.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ue;Ue.NAMES=jx;class am{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new am(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lm extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new D,ji=new D,Tf=new D,er=new D,Ds=new D,Us=new D,ng=new D,Af=new D,bf=new D,Rf=new D,Cf=new Ot,Pf=new Ot,Lf=new Ot;class Ri{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mi.subVectors(e,t),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mi.subVectors(r,t),ji.subVectors(i,t),Tf.subVectors(e,t);const o=Mi.dot(Mi),a=Mi.dot(ji),l=Mi.dot(Tf),u=ji.dot(ji),c=ji.dot(Tf),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(u*l-a*c)*h,m=(o*c-a*l)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cf.setScalar(0),Pf.setScalar(0),Lf.setScalar(0),Cf.fromBufferAttribute(e,t),Pf.fromBufferAttribute(e,i),Lf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cf,s.x),o.addScaledVector(Pf,s.y),o.addScaledVector(Lf,s.z),o}static isFrontFacing(e,t,i,r){return Mi.subVectors(i,t),ji.subVectors(e,t),Mi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ds.subVectors(r,i),Us.subVectors(s,i),Af.subVectors(e,i);const l=Ds.dot(Af),u=Us.dot(Af);if(l<=0&&u<=0)return t.copy(i);bf.subVectors(e,r);const c=Ds.dot(bf),f=Us.dot(bf);if(c>=0&&f<=c)return t.copy(r);const h=l*f-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ds,o);Rf.subVectors(e,s);const d=Ds.dot(Rf),m=Us.dot(Rf);if(m>=0&&d<=m)return t.copy(s);const y=d*u-l*m;if(y<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Us,a);const g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return ng.subVectors(s,r),a=(f-c)/(f-c+(d-m)),t.copy(r).addScaledVector(ng,a);const p=1/(g+y+h);return o=y*p,a=h*p,t.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(s,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Bl.subVectors(this.max,Zo),Fs.subVectors(e.a,Zo),Os.subVectors(e.b,Zo),ks.subVectors(e.c,Zo),yr.subVectors(Os,Fs),Sr.subVectors(ks,Os),es.subVectors(Fs,ks);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-es.z,es.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,es.z,0,-es.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-es.y,es.x,0];return!Nf(t,Fs,Os,ks,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Nf(t,Fs,Os,ks,Bl))?!1:(zl.crossVectors(yr,Sr),t=[zl.x,zl.y,zl.z],Nf(t,Fs,Os,ks,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new D,new D,new D,new D,new D,new D,new D,new D],wi=new D,kl=new Zr,Fs=new D,Os=new D,ks=new D,yr=new D,Sr=new D,es=new D,Zo=new D,Bl=new D,zl=new D,ts=new D;function Nf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ts.fromArray(n,s);const a=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=e.dot(ts),u=t.dot(ts),c=i.dot(ts);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const qt=new D,Hl=new ce;let _w=0;class pi extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_w++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Z1,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?sm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iw(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rw(e,this.array)}}class ey extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ty extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const xw=new Zr,Jo=new D,If=new D;class dl{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);const t=Jo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Jo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(If.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(If)),this.expandByPoint(Jo.copy(e.center).sub(If))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yw=0;const li=new yt,Df=new Ct,Bs=new D,Wn=new Zr,Qo=new Zr,tn=new D;class fn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J1(e)?ty:ey)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Df.lookAt(e),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Wn.min,Qo.min),Wn.expandByPoint(tn),tn.addVectors(Wn.max,Qo.max),Wn.expandByPoint(tn)):(Wn.expandByPoint(Qo.min),Wn.expandByPoint(Qo.max))}Wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)tn.fromBufferAttribute(a,u),l&&(Bs.fromBufferAttribute(e,u),tn.add(Bs)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;const c=new D,f=new D,h=new D,d=new ce,m=new ce,y=new ce,g=new D,p=new D;function _(P,b,C){u[P]=u[b]=u[C]=1,c.fromBufferAttribute(i,P),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,C),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),y.fromBufferAttribute(s,C),f.sub(c),h.sub(c),m.sub(d),y.sub(d);const O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(O),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(O),a[P].add(g),a[b].add(g),a[C].add(g),l[P].add(p),l[b].add(p),l[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const C=x[P],O=C.start,V=C.count;for(let I=O,G=O+V;I<G;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new D,E=new D,M=new D,v=new D;function w(P){M.fromBufferAttribute(r,P),v.copy(M);const b=a[P];S.copy(b),S.sub(M.multiplyScalar(M.dot(b))).normalize(),E.crossVectors(v,b);const O=E.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,O)}for(let P=0,b=i.count;P<b;++P)u[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,u=new D,c=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,h=new u.constructor(l.length*c);let d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*c;for(let p=0;p<c;p++)h[m++]=u[d++]}return new pi(h,c,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const h=u[c],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,h=u.length;f<h;f++){const d=u[f];c.push(d.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new D,Sw=new D,Mw=new Qe;class Rr{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Uf.subVectors(i,t).cross(Sw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Uf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mw.getNormalMatrix(e),r=this.coplanarPoint(Uf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ww=0;class Jr extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ww++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=Ta,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kx,this.blendDst=Bx,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mf,this.stencilZFail=mf,this.stencilZPass=mf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const nr=new D,Ff=new D,Gl=new D,Vl=new D;class Ew{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ff.copy(e).add(t).multiplyScalar(.5),Gl.copy(t).sub(e).normalize(),Vl.copy(this.origin).sub(Ff);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Gl),a=Vl.dot(this.direction),l=-Vl.dot(Gl),u=Vl.lengthSq(),c=Math.abs(1-o*o);let f,h,d,m;if(c>0)if(f=o*l-a,h=o*a-l,m=s*c,f>=0)if(h>=-m)if(h<=m){const y=1/c;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+u}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+u):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+u):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+u);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ff).addScaledVector(Gl,h),d}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,_=i.y-o.y,x=i.z-o.z,S=Math.abs(l),E=Math.abs(u),M=Math.abs(c);let v,w,P,b,C,O,V,I,G,X,k,z;if(S>=E&&S>=M?(P=l,O=f,G=m,z=p,l>=0?(v=u,w=c,b=h,C=d,V=y,I=g,X=_,k=x):(v=c,w=u,b=d,C=h,V=g,I=y,X=x,k=_)):E>=M?(P=u,O=h,G=y,z=_,u>=0?(v=c,w=l,b=d,C=f,V=g,I=m,X=x,k=p):(v=l,w=c,b=f,C=d,V=m,I=g,X=p,k=x)):(P=c,O=d,G=g,z=x,c>=0?(v=l,w=u,b=f,C=h,V=m,I=y,X=p,k=_):(v=u,w=l,b=h,C=f,V=y,I=m,X=_,k=p)),P===0)return null;const B=v/P,Y=w/P,Z=1/P,de=b-B*O,Re=C-Y*O,J=V-B*G,pe=I-Y*G,Ce=X-B*z,be=k-Y*z,Ee=Ce*pe-be*J,Fe=de*be-Re*Ce,it=J*Re-pe*de;if(r){if(Ee<0||Fe<0||it<0)return null}else if((Ee<0||Fe<0||it<0)&&(Ee>0||Fe>0||it>0))return null;const Xe=Ee+Fe+it;if(Xe===0)return null;const Je=Z*(Ee*O+Fe*G+it*z);return(Xe>0?Je<0:Je>0)?null:this.at(Je/Xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ws extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ig=new yt,ns=new Ew,Wl=new dl,rg=new D,Xl=new D,Yl=new D,ql=new D,Of=new D,$l=new D,sg=new D,Kl=new D;class Gt extends Ct{constructor(e=new fn,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$l.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(Of.fromBufferAttribute(f,e),o?$l.addScaledVector(Of,c):$l.addScaledVector(Of.sub(t),c))}t.add($l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Wl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Wl,rg)===null||ns.origin.distanceToSquared(rg)>(e.far-e.near)**2))&&(ig.copy(s).invert(),ns.copy(e.ray).applyMatrix4(ig),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const g=h[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,E=x;S<E;S+=3){const M=a.getX(S),v=a.getX(S+1),w=a.getX(S+2);r=Zl(this,p,e,i,u,c,f,M,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){const _=a.getX(g),x=a.getX(g+1),S=a.getX(g+2);r=Zl(this,o,e,i,u,c,f,_,x,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){const g=h[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,E=x;S<E;S+=3){const M=S,v=S+1,w=S+2;r=Zl(this,p,e,i,u,c,f,M,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){const _=g,x=g+1,S=g+2;r=Zl(this,o,e,i,u,c,f,_,x,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Tw(n,e,t,i,r,s,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ss,a),l===null)return null;Kl.copy(a),Kl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Kl);return u<t.near||u>t.far?null:{distance:u,point:Kl.clone(),object:n}}function Zl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Xl),n.getVertexPosition(l,Yl),n.getVertexPosition(u,ql);const c=Tw(n,e,t,i,Xl,Yl,ql,sg);if(c){const f=new D;Ri.getBarycoord(sg,Xl,Yl,ql,f),r&&(c.uv=Ri.getInterpolatedAttribute(r,a,l,u,f,new ce)),s&&(c.uv1=Ri.getInterpolatedAttribute(s,a,l,u,f,new ce)),o&&(c.normal=Ri.getInterpolatedAttribute(o,a,l,u,f,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new D,materialIndex:0};Ri.getNormal(Xl,Yl,ql,h.normal),c.face=h,c.barycoord=f}return c}class ny extends yn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=ln,c=ln,f,h){super(null,o,a,l,u,c,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class og extends pi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zs=new yt,ag=new yt,Jl=[],lg=new Zr,Aw=new yt,jo=new Gt,ea=new dl;class an extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new og(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Aw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),lg.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(lg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),ea.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zs),ag.multiplyMatrices(i,zs),jo.matrixWorld=ag,jo.raycast(e,Jl);for(let o=0,a=Jl.length;o<a;o++){const l=Jl[o];l.instanceId=s,l.object=this,t.push(l)}Jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new og(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ny(new Float32Array(r*this.count),r,this.count,tm,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const is=new dl,bw=new ce(.5,.5),Ql=new D;class nl{constructor(e=new Rr,t=new Rr,i=new Rr,r=new Rr,s=new Rr,o=new Rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],f=s[5],h=s[6],d=s[7],m=s[8],y=s[9],g=s[10],p=s[11],_=s[12],x=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,d-c,p-m,E-_).normalize(),r[1].setComponents(u+o,d+c,p+m,E+_).normalize(),r[2].setComponents(u+a,d+f,p+y,E+x).normalize(),r[3].setComponents(u-a,d-f,p-y,E-x).normalize(),i)r[4].setComponents(l,h,g,S).normalize(),r[5].setComponents(u-l,d-h,p-g,E-S).normalize();else if(r[4].setComponents(u-l,d-h,p-g,E-S).normalize(),t===Pi)r[5].setComponents(u+l,d+h,p+g,E+S).normalize();else if(t===tl)r[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const t=bw.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ql.x=r.normal.x>0?e.max.x:e.min.x,Ql.y=r.normal.y>0?e.max.y:e.min.y,Ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ug=new yt;class um{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ug.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new nl),i[r].setFromProjectionMatrix(ug,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class iy extends yn{constructor(e=[],t=So,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rw extends yn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eo extends yn{constructor(e,t,i=qi,r,s,o,a=ln,l=ln,u,c=Yr,f=1){if(c!==Yr&&c!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new om(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ry extends Eo{constructor(e,t=qi,i=So,r,s,o=ln,a=ln,l,u=Yr){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sy extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ni extends fn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(f,2));function m(y,g,p,_,x,S,E,M,v,w,P){const b=S/v,C=E/w,O=S/2,V=E/2,I=M/2,G=v+1,X=w+1;let k=0,z=0;const B=new D;for(let Y=0;Y<X;Y++){const Z=Y*C-V;for(let de=0;de<G;de++){const Re=de*b-O;B[y]=Re*_,B[g]=Z*x,B[p]=I,u.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[p]=M>0?1:-1,c.push(B.x,B.y,B.z),f.push(de/v),f.push(1-Y/w),k+=1}}for(let Y=0;Y<w;Y++)for(let Z=0;Z<v;Z++){const de=h+Z+G*Y,Re=h+Z+G*(Y+1),J=h+(Z+1)+G*(Y+1),pe=h+(Z+1)+G*Y;l.push(de,Re,pe),l.push(Re,J,pe),z+=6}a.addGroup(d,z,P),d+=z,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cm extends fn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,h=t,d=2*f+h,m=i*2+s,y=r+1,g=new D,p=new D;for(let _=0;_<=m;_++){let x=0,S=0,E=0,M=0;if(_<=i){const P=_/i,b=P*Math.PI/2;S=-c-e*Math.cos(b),E=e*Math.sin(b),M=-e*Math.cos(b),x=P*f}else if(_<=i+s){const P=(_-i)/s;S=-c+P*t,E=e,M=0,x=f+P*h}else{const P=(_-i-s)/i,b=P*Math.PI/2;S=c+e*Math.sin(b),E=e*Math.cos(b),M=e*Math.sin(b),x=f+h+P*f}const v=Math.max(0,Math.min(1,x/d));let w=0;_===0?w=.5/r:_===m&&(w=-.5/r);for(let P=0;P<=r;P++){const b=P/r,C=b*Math.PI*2,O=Math.sin(C),V=Math.cos(C);p.x=-E*V,p.y=S,p.z=E*O,a.push(p.x,p.y,p.z),g.set(-E*V,M,E*O),g.normalize(),l.push(g.x,g.y,g.z),u.push(b+w,v)}if(_>0){const P=(_-1)*y;for(let b=0;b<r;b++){const C=P+b,O=P+b+1,V=_*y+b,I=_*y+b+1;o.push(C,O,V),o.push(O,I,V)}}}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fm extends fn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new D,c=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;u.x=e*Math.cos(d),u.y=e*Math.sin(d),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Nn extends fn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],h=[],d=[];let m=0;const y=[],g=i/2;let p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function _(){const S=new D,E=new D;let M=0;const v=(t-e)/i;for(let w=0;w<=s;w++){const P=[],b=w/s,C=b*(t-e)+e;for(let O=0;O<=r;O++){const V=O/r,I=V*l+a,G=Math.sin(I),X=Math.cos(I);E.x=C*G,E.y=-b*i+g,E.z=C*X,f.push(E.x,E.y,E.z),S.set(G,v,X).normalize(),h.push(S.x,S.y,S.z),d.push(V,1-b),P.push(m++)}y.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const b=y[P][w],C=y[P+1][w],O=y[P+1][w+1],V=y[P][w+1];(e>0||P!==0)&&(c.push(b,C,V),M+=3),(t>0||P!==s-1)&&(c.push(C,O,V),M+=3)}u.addGroup(p,M,0),p+=M}function x(S){const E=m,M=new ce,v=new D;let w=0;const P=S===!0?e:t,b=S===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),m++;const C=m;for(let O=0;O<=r;O++){const I=O/r*l+a,G=Math.cos(I),X=Math.sin(I);v.x=P*X,v.y=g*b,v.z=P*G,f.push(v.x,v.y,v.z),h.push(0,b,0),M.x=G*.5+.5,M.y=X*.5*b+.5,d.push(M.x,M.y),m++}for(let O=0;O<r;O++){const V=E+O,I=C+O;S===!0?c.push(I,I+1,V):c.push(I+1,I,V),w+=3}u.addGroup(p,w,S===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fo extends Nn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Fo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,d=(o-c)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ce:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,r=[],s=[],o=[],a=new D,l=new yt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hm extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=u-this.aY;l=h*c-d*f+this.aX,u=h*f+d*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cw extends hm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function dm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,f){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;h*=c,d*=c,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const cg=new D,fg=new D,kf=new dm,Bf=new dm,zf=new dm;class Pw extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(fg.subVectors(r[0],r[1]).add(r[0]),u=fg);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(cg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=cg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(c),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),kf.initNonuniformCatmullRom(u.x,f.x,h.x,c.x,m,y,g),Bf.initNonuniformCatmullRom(u.y,f.y,h.y,c.y,m,y,g),zf.initNonuniformCatmullRom(u.z,f.z,h.z,c.z,m,y,g)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(u.x,f.x,h.x,c.x,this.tension),Bf.initCatmullRom(u.y,f.y,h.y,c.y,this.tension),zf.initCatmullRom(u.z,f.z,h.z,c.z,this.tension));return i.set(kf.calc(l),Bf.calc(l),zf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Lw(n,e){const t=1-n;return t*t*e}function Nw(n,e){return 2*(1-n)*n*e}function Iw(n,e){return n*n*e}function Aa(n,e,t,i){return Lw(n,e)+Nw(n,t)+Iw(n,i)}function Dw(n,e){const t=1-n;return t*t*t*e}function Uw(n,e){const t=1-n;return 3*t*t*n*e}function Fw(n,e){return 3*(1-n)*n*n*e}function Ow(n,e){return n*n*n*e}function ba(n,e,t,i,r){return Dw(n,e)+Uw(n,t)+Fw(n,i)+Ow(n,r)}class oy extends Ki{constructor(e=new ce,t=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ba(e,r.x,s.x,o.x,a.x),ba(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kw extends Ki{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ba(e,r.x,s.x,o.x,a.x),ba(e,r.y,s.y,o.y,a.y),ba(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ay extends Ki{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bw extends Ki{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ly extends Ki{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zw extends Ki{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y),Aa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uy extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(hg(a,l.x,u.x,c.x,f.x),hg(a,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var zd=Object.freeze({__proto__:null,ArcCurve:Cw,CatmullRomCurve3:Pw,CubicBezierCurve:oy,CubicBezierCurve3:kw,EllipseCurve:hm,LineCurve:ay,LineCurve3:Bw,QuadraticBezierCurve:ly,QuadraticBezierCurve3:zw,SplineCurve:uy});class Hw extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new zd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class dg extends Hw{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new ay(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ly(this.currentPoint.clone(),new ce(e,t),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new oy(this.currentPoint.clone(),new ce(e,t),new ce(i,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new uy(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new hm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cy extends dg{constructor(e){super(e),this.uuid=Do(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new dg().fromJSON(r))}return this}}function Gw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=fy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=qw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,f=l;for(let h=t;h<r;h+=t){const d=n[h],m=n[h+1];d<a&&(a=d),m<l&&(l=m),d>c&&(c=d),m>f&&(f=m)}u=Math.max(c-a,f-l),u=u!==0?32767/u:0}return il(s,o,t,a,l,u,0),o}function fy(n,e,t,i,r){let s;if(r===rE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=pg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=pg(o/i|0,n[o],n[o+1],s);return s&&To(s,s.next)&&(sl(s),s=s.next),s}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(To(t,t.next)||kt(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function il(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Qw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Ww(n,i,r,s):Vw(n)){e.push(l.i,n.i,u.i),sl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Xw(Es(n),e),il(n,e,t,i,r,s,2)):o===2&&Yw(n,e,t,i,r,s):il(Es(n),e,t,i,r,s,1);break}}}function Vw(n){const e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),f=Math.min(a,l,u),h=Math.max(r,s,o),d=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=h&&m.y>=f&&m.y<=d&&ha(r,a,s,l,o,u,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ww(n,e,t,i){const r=n.prev,s=n,o=n.next;if(kt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,f=s.y,h=o.y,d=Math.min(a,l,u),m=Math.min(c,f,h),y=Math.max(a,l,u),g=Math.max(c,f,h),p=Hd(d,m,e,t,i),_=Hd(y,g,e,t,i);let x=n.prevZ,S=n.nextZ;for(;x&&x.z>=p&&S&&S.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&ha(a,c,l,f,u,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&ha(a,c,l,f,u,h,S.x,S.y)&&kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&ha(a,c,l,f,u,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&ha(a,c,l,f,u,h,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Xw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!To(i,r)&&dy(i,t,t.next,r)&&rl(i,r)&&rl(r,i)&&(e.push(i.i,t.i,r.i),sl(t),sl(t.next),t=n=r),t=t.next}while(t!==n);return Es(t)}function Yw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tE(o,a)){let l=py(o,a);o=Es(o,o.next),l=Es(l,l.next),il(o,e,t,i,r,s,0),il(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function qw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=fy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(eE(u))}r.sort($w);for(let s=0;s<r.length;s++)t=Kw(r[s],t);return t}function $w(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Kw(n,e){const t=Zw(n,e);if(!t)return e;const i=py(t,n);return Es(i,i.next),Es(t,t.next)}function Zw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(To(n,t))return t;do{if(To(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&hy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);rl(t,n)&&(f<c||f===c&&(t.x>o.x||t.x===o.x&&Jw(o,t)))&&(o=t,c=f)}t=t.next}while(t!==a);return o}function Jw(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function Qw(n,e,t,i){let r=n;do r.z===0&&(r.z=Hd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,jw(r)}function jw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Hd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function eE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function hy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ha(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&hy(n,e,t,i,r,s,o,a)}function tE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nE(n,e)&&(rl(n,e)&&rl(e,n)&&iE(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||To(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function To(n,e){return n.x===e.x&&n.y===e.y}function dy(n,e,t,i){const r=eu(kt(n,e,t)),s=eu(kt(n,e,i)),o=eu(kt(t,i,n)),a=eu(kt(t,i,e));return!!(r!==s&&o!==a||r===0&&jl(n,t,e)||s===0&&jl(n,i,e)||o===0&&jl(t,n,i)||a===0&&jl(t,e,i))}function jl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function eu(n){return n>0?1:n<0?-1:0}function nE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&dy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rl(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function iE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function py(n,e){const t=Gd(n.i,n.x,n.y),i=Gd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function pg(n,e,t,i){const r=Gd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class sE{static triangulate(e,t,i=2){return Gw(e,t,i)}}class ro{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ro.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];mg(e),gg(i,e);let o=e.length;t.forEach(mg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,gg(i,t[l]);const a=sE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function mg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class pm extends fn{constructor(e=new cy([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:oE;let x,S=!1,E,M,v,w;if(p){x=p.getSpacedPoints(c),S=!0,h=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(c,ne),M=new D,v=new D,w=new D}h||(g=0,d=0,m=0,y=0);const P=a.extractPoints(u);let b=P.shape;const C=P.holes;if(!ro.isClockWise(b)){b=b.reverse();for(let ne=0,me=C.length;ne<me;ne++){const Me=C[ne];ro.isClockWise(Me)&&(C[ne]=Me.reverse())}}function V(ne){const Me=10000000000000001e-36;let ge=ne[0];for(let Te=1;Te<=ne.length;Te++){const qe=Te%ne.length,ke=ne[qe],je=ke.x-ge.x,Ke=ke.y-ge.y,rt=je*je+Ke*Ke,U=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(ge.x),Math.abs(ge.y)),Et=Me*U*U;if(rt<=Et){ne.splice(qe,1),Te--;continue}ge=ke}}V(b),C.forEach(V);const I=C.length,G=b;for(let ne=0;ne<I;ne++){const me=C[ne];b=b.concat(me)}function X(ne,me,Me){return me||gt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(me,Me)}const k=b.length;function z(ne,me,Me){let ge,Te,qe;const ke=ne.x-me.x,je=ne.y-me.y,Ke=Me.x-ne.x,rt=Me.y-ne.y,U=ke*ke+je*je,Et=ke*rt-je*Ke;if(Math.abs(Et)>Number.EPSILON){const $e=Math.sqrt(U),re=Math.sqrt(Ke*Ke+rt*rt),ae=me.x-je/$e,Ae=me.y+ke/$e,_e=Me.x-rt/re,Oe=Me.y+Ke/re,R=((_e-ae)*rt-(Oe-Ae)*Ke)/(ke*rt-je*Ke);ge=ae+ke*R-ne.x,Te=Ae+je*R-ne.y;const T=ge*ge+Te*Te;if(T<=2)return new ce(ge,Te);qe=Math.sqrt(T/2)}else{let $e=!1;ke>Number.EPSILON?Ke>Number.EPSILON&&($e=!0):ke<-Number.EPSILON?Ke<-Number.EPSILON&&($e=!0):Math.sign(je)===Math.sign(rt)&&($e=!0),$e?(ge=-je,Te=ke,qe=Math.sqrt(U)):(ge=ke,Te=je,qe=Math.sqrt(U/2))}return new ce(ge/qe,Te/qe)}const B=[];for(let ne=0,me=G.length,Me=me-1,ge=ne+1;ne<me;ne++,Me++,ge++)Me===me&&(Me=0),ge===me&&(ge=0),B[ne]=z(G[ne],G[Me],G[ge]);const Y=[];let Z,de=B.concat();for(let ne=0,me=I;ne<me;ne++){const Me=C[ne];Z=[];for(let ge=0,Te=Me.length,qe=Te-1,ke=ge+1;ge<Te;ge++,qe++,ke++)qe===Te&&(qe=0),ke===Te&&(ke=0),Z[ge]=z(Me[ge],Me[qe],Me[ke]);Y.push(Z),de=de.concat(Z)}let Re;if(g===0)Re=ro.triangulateShape(G,C);else{const ne=[],me=[];for(let Me=0;Me<g;Me++){const ge=Me/g,Te=d*Math.cos(ge*Math.PI/2),qe=m*Math.sin(ge*Math.PI/2)+y;for(let ke=0,je=G.length;ke<je;ke++){const Ke=X(G[ke],B[ke],qe);Fe(Ke.x,Ke.y,-Te),ge===0&&ne.push(Ke)}for(let ke=0,je=I;ke<je;ke++){const Ke=C[ke];Z=Y[ke];const rt=[];for(let U=0,Et=Ke.length;U<Et;U++){const $e=X(Ke[U],Z[U],qe);Fe($e.x,$e.y,-Te),ge===0&&rt.push($e)}ge===0&&me.push(rt)}}Re=ro.triangulateShape(ne,me)}const J=Re.length,pe=m+y;for(let ne=0;ne<k;ne++){const me=h?X(b[ne],de[ne],pe):b[ne];S?(v.copy(E.normals[0]).multiplyScalar(me.x),M.copy(E.binormals[0]).multiplyScalar(me.y),w.copy(x[0]).add(v).add(M),Fe(w.x,w.y,w.z)):Fe(me.x,me.y,0)}for(let ne=1;ne<=c;ne++)for(let me=0;me<k;me++){const Me=h?X(b[me],de[me],pe):b[me];S?(v.copy(E.normals[ne]).multiplyScalar(Me.x),M.copy(E.binormals[ne]).multiplyScalar(Me.y),w.copy(x[ne]).add(v).add(M),Fe(w.x,w.y,w.z)):Fe(Me.x,Me.y,f/c*ne)}for(let ne=g-1;ne>=0;ne--){const me=ne/g,Me=d*Math.cos(me*Math.PI/2),ge=m*Math.sin(me*Math.PI/2)+y;for(let Te=0,qe=G.length;Te<qe;Te++){const ke=X(G[Te],B[Te],ge);Fe(ke.x,ke.y,f+Me)}for(let Te=0,qe=C.length;Te<qe;Te++){const ke=C[Te];Z=Y[Te];for(let je=0,Ke=ke.length;je<Ke;je++){const rt=X(ke[je],Z[je],ge);S?Fe(rt.x,rt.y+x[c-1].y,x[c-1].x+Me):Fe(rt.x,rt.y,f+Me)}}}Ce(),be();function Ce(){const ne=r.length/3;if(h){let me=0,Me=k*me;for(let ge=0;ge<J;ge++){const Te=Re[ge];it(Te[2]+Me,Te[1]+Me,Te[0]+Me)}me=c+g*2,Me=k*me;for(let ge=0;ge<J;ge++){const Te=Re[ge];it(Te[0]+Me,Te[1]+Me,Te[2]+Me)}}else{for(let me=0;me<J;me++){const Me=Re[me];it(Me[2],Me[1],Me[0])}for(let me=0;me<J;me++){const Me=Re[me];it(Me[0]+k*c,Me[1]+k*c,Me[2]+k*c)}}i.addGroup(ne,r.length/3-ne,0)}function be(){const ne=r.length/3;let me=0;Ee(G,me),me+=G.length;for(let Me=0,ge=C.length;Me<ge;Me++){const Te=C[Me];Ee(Te,me),me+=Te.length}i.addGroup(ne,r.length/3-ne,1)}function Ee(ne,me){let Me=ne.length;for(;--Me>=0;){const ge=Me;let Te=Me-1;Te<0&&(Te=ne.length-1);for(let qe=0,ke=c+g*2;qe<ke;qe++){const je=k*qe,Ke=k*(qe+1),rt=me+ge+je,U=me+Te+je,Et=me+Te+Ke,$e=me+ge+Ke;Xe(rt,U,Et,$e)}}}function Fe(ne,me,Me){l.push(ne),l.push(me),l.push(Me)}function it(ne,me,Me){Je(ne),Je(me),Je(Me);const ge=r.length/3,Te=_.generateTopUV(i,r,ge-3,ge-2,ge-1);Ye(Te[0]),Ye(Te[1]),Ye(Te[2])}function Xe(ne,me,Me,ge){Je(ne),Je(me),Je(ge),Je(me),Je(Me),Je(ge);const Te=r.length/3,qe=_.generateSideWallUV(i,r,Te-6,Te-3,Te-2,Te-1);Ye(qe[0]),Ye(qe[1]),Ye(qe[3]),Ye(qe[1]),Ye(qe[2]),Ye(qe[3])}function Je(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function Ye(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return aE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new zd[r.type]().fromJSON(r)),new pm(i,e.options)}}const oE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ce(s,o),new ce(a,l),new ce(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],m=e[r*3+2],y=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ce(o,1-l),new ce(u,1-f),new ce(h,1-m),new ce(y,1-p)]:[new ce(a,1-l),new ce(c,1-f),new ce(d,1-m),new ce(g,1-p)]}};function aE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ts extends fn{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,f=new D,h=new ce,d=new D,m=new D,y=new D;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let _=0;_<=t;_++){const x=i+_*c*r,S=Math.sin(x),E=Math.cos(x);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*S,f.y=e[M].y,f.z=e[M].x*E,o.push(f.x,f.y,f.z),h.x=_/t,h.y=M/(e.length-1),a.push(h.x,h.y);const v=l[3*M+0]*S,w=l[3*M+1],P=l[3*M+0]*E;u.push(v,w,P)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const S=x+_*e.length,E=S,M=S+e.length,v=S+e.length+1,w=S+1;s.push(E,M,w),s.push(v,w,M)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.points,e.segments,e.phiStart,e.phiLength)}}class Jn extends fn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,h=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<c;p++){const _=p*h-o;for(let x=0;x<u;x++){const S=x*f-s;m.push(S,-_,0),y.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const x=_+u*p,S=_+u*(p+1),E=_+1+u*(p+1),M=_+1+u*p;d.push(x,S,M),d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class mm extends fn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let f=e;const h=(t-e)/r,d=new D,m=new ce;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),u.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,c.push(m.x,m.y)}f+=h}for(let y=0;y<r;y++){const g=y*(i+1);for(let p=0;p<i;p++){const _=p+g,x=_,S=_+i+1,E=_+i+2,M=_+1;a.push(x,S,M),a.push(S,E,M)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ft extends fn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new D,h=new D,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){const _=[],x=p/i,S=o+x*a,E=e*Math.cos(S),M=Math.sqrt(e*e-E*E);let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const P=w/t,b=r+P*s;f.x=-M*Math.cos(b),f.y=E,f.z=M*Math.sin(b),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(P+v,1-x),_.push(u++)}c.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const x=c[p][_+1],S=c[p][_],E=c[p+1][_],M=c[p+1][_+1];(p!==0||o>0)&&d.push(x,S,M),(p!==i-1||l<Math.PI)&&d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ao extends fn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],h=new D,d=new D,m=new D;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let p=0;p<=r;p++){const _=p/r*s;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),u.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),m.subVectors(d,h).normalize(),c.push(m.x,m.y,m.z),f.push(p/r),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const p=(r+1)*y+g-1,_=(r+1)*(y-1)+g-1,x=(r+1)*(y-1)+g,S=(r+1)*y+g;l.push(p,_,S),l.push(_,x,S)}this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function bo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(vg(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(vg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const i=bo(n[t]);for(const r in i)e[r]=i[r]}return e}function vg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function my(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const ol={clone:bo,merge:An};var uE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uE,this.fragmentShader=cE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=lE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new D().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gy extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends Jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fE extends Jr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _g extends Jr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class hE extends Jr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dE extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pE extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uc extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class vy extends Uc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Hf=new yt,xg=new D,yg=new D;class _y{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xg.setFromMatrixPosition(e.matrixWorld),t.position.copy(xg),yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===tl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tu=new D,nu=new Uo,Fi=new D;class xy extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tu,nu,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,nu,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(tu,nu,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,nu,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new D,Sg=new ce,Mg=new ce;class $n extends xy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bd*2*Math.atan(Math.tan(gf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Sg,Mg),t.subVectors(Mg,Sg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(gf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class mE extends _y{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class Gf extends Uc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new mE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class gm extends xy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gE extends _y{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends Uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new gE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Hs=-90,Gs=1;class Wd extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(Hs,Gs,e,t);r.layers=this.layers,this.add(r);const s=new $n(Hs,Gs,e,t);s.layers=this.layers,this.add(s);const o=new $n(Hs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new $n(Hs,Gs,e,t);a.layers=this.layers,this.add(a);const l=new $n(Hs,Gs,e,t);l.layers=this.layers,this.add(l);const u=new $n(Hs,Gs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class vE extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _E{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function xE(){this._document.hidden===!1&&this.reset()}function wg(n,e,t,i){const r=yE(i);switch(t){case Xx:return n*e;case tm:return n*e/r.components*r.byteLength;case nm:return n*e/r.components*r.byteLength;case Ms:return n*e*2/r.components*r.byteLength;case im:return n*e*2/r.components*r.byteLength;case Yx:return n*e*3/r.components*r.byteLength;case Wi:return n*e*4/r.components*r.byteLength;case rm:return n*e*4/r.components*r.byteLength;case Cu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:case hd:return Math.max(n,16)*Math.max(e,8)/4;case ud:case fd:return Math.max(n,8)*Math.max(e,8)/2;case dd:case pd:case gd:case vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case md:case ac:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Md:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Id:case Dd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fd:case Od:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lc:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yE(n){switch(n){case Zn:case Hx:return{byteLength:1,components:1};case el:case Gx:case Pn:return{byteLength:2,components:1};case jp:case em:return{byteLength:2,components:4};case qi:case Qp:case Ci:return{byteLength:4,components:1};case Vx:case Wx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function SE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const y=f[d];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var ME=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,EE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,CE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,LE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,UE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,FE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,XE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,YE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JE="gl_FragColor = linearToOutputTexel( gl_FragColor );",QE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,eT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,dT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_T=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ST=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ET=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,LT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,HT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,XT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,JT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,PA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,FA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,GA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$A=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ZA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:ME,alphahash_pars_fragment:wE,alphamap_fragment:EE,alphamap_pars_fragment:TE,alphatest_fragment:AE,alphatest_pars_fragment:bE,aomap_fragment:RE,aomap_pars_fragment:CE,batching_pars_vertex:PE,batching_vertex:LE,begin_vertex:NE,beginnormal_vertex:IE,bsdfs:DE,iridescence_fragment:UE,bumpmap_pars_fragment:FE,clipping_planes_fragment:OE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:BE,clipping_planes_vertex:zE,color_fragment:HE,color_pars_fragment:GE,color_pars_vertex:VE,color_vertex:WE,common:XE,defaultnormal_vertex:YE,displacementmap_pars_vertex:qE,displacementmap_vertex:$E,emissivemap_fragment:KE,emissivemap_pars_fragment:ZE,colorspace_fragment:JE,colorspace_pars_fragment:QE,envmap_fragment:jE,envmap_common_pars_fragment:eT,envmap_pars_fragment:tT,envmap_pars_vertex:nT,envmap_physical_pars_fragment:dT,envmap_vertex:iT,fog_vertex:rT,fog_pars_vertex:sT,fog_fragment:oT,fog_pars_fragment:aT,gradientmap_pars_fragment:lT,lightmap_pars_fragment:uT,lights_lambert_fragment:cT,lights_lambert_pars_fragment:fT,lights_pars_begin:hT,lights_toon_fragment:pT,lights_toon_pars_fragment:mT,lights_phong_fragment:gT,lights_phong_pars_fragment:vT,lights_physical_fragment:_T,lights_physical_pars_fragment:xT,lights_fragment_begin:yT,lights_fragment_maps:ST,lights_fragment_end:MT,lightprobes_pars_fragment:wT,logdepthbuf_fragment:ET,logdepthbuf_pars_fragment:TT,logdepthbuf_pars_vertex:AT,logdepthbuf_vertex:bT,map_fragment:RT,map_pars_fragment:CT,map_particle_fragment:PT,map_particle_pars_fragment:LT,metalnessmap_fragment:NT,metalnessmap_pars_fragment:IT,morphinstance_vertex:DT,morphcolor_vertex:UT,morphnormal_vertex:FT,morphtarget_pars_vertex:OT,morphtarget_vertex:kT,normal_fragment_begin:BT,normal_fragment_maps:zT,normal_pars_fragment:HT,normal_pars_vertex:GT,normal_vertex:VT,normalmap_pars_fragment:WT,clearcoat_normal_fragment_begin:XT,clearcoat_normal_fragment_maps:YT,clearcoat_pars_fragment:qT,iridescence_pars_fragment:$T,opaque_fragment:KT,packing:ZT,premultiplied_alpha_fragment:JT,project_vertex:QT,dithering_fragment:jT,dithering_pars_fragment:eA,roughnessmap_fragment:tA,roughnessmap_pars_fragment:nA,shadowmap_pars_fragment:iA,shadowmap_pars_vertex:rA,shadowmap_vertex:sA,shadowmask_pars_fragment:oA,skinbase_vertex:aA,skinning_pars_vertex:lA,skinning_vertex:uA,skinnormal_vertex:cA,specularmap_fragment:fA,specularmap_pars_fragment:hA,tonemapping_fragment:dA,tonemapping_pars_fragment:pA,transmission_fragment:mA,transmission_pars_fragment:gA,uv_pars_fragment:vA,uv_pars_vertex:_A,uv_vertex:xA,worldpos_vertex:yA,background_vert:SA,background_frag:MA,backgroundCube_vert:wA,backgroundCube_frag:EA,cube_vert:TA,cube_frag:AA,depth_vert:bA,depth_frag:RA,distance_vert:CA,distance_frag:PA,equirect_vert:LA,equirect_frag:NA,linedashed_vert:IA,linedashed_frag:DA,meshbasic_vert:UA,meshbasic_frag:FA,meshlambert_vert:OA,meshlambert_frag:kA,meshmatcap_vert:BA,meshmatcap_frag:zA,meshnormal_vert:HA,meshnormal_frag:GA,meshphong_vert:VA,meshphong_frag:WA,meshphysical_vert:XA,meshphysical_frag:YA,meshtoon_vert:qA,meshtoon_frag:$A,points_vert:KA,points_frag:ZA,shadow_vert:JA,shadow_frag:QA,sprite_vert:jA,sprite_frag:e2},Ie={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Gi={basic:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:An([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:An([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:An([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:An([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:An([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:An([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:An([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:An([Ie.lights,Ie.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Gi.physical={uniforms:An([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const iu={r:0,b:0,g:0},t2=new yt,Sy=new Qe;Sy.set(-1,0,0,0,1,0,0,0,1);function n2(n,e,t,i,r,s){const o=new Ue(0);let a=r===!0?0:1,l,u,c=null,f=0,h=null;function d(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){const S=_.backgroundBlurriness>0;x=e.get(x,S)}return x}function m(_){let x=!1;const S=d(_);S===null?g(o,a):S&&S.isColor&&(g(S,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,x){const S=d(x);S&&S.isCubeTexture?(u===void 0&&(u=new Gt(new ni(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:bo(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t2.makeRotationFromEuler(x.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sy),u.material.toneMapped=ct.getTransfer(S.colorSpace)!==_t,(c!==S||f!==S.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,f=S.version,h=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Gt(new Jn(2,2),new jn({name:"BackgroundMaterial",uniforms:bo(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,x){_.getRGB(iu,my(n)),t.buffers.color.setClear(iu.r,iu.g,iu.b,x,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:y,dispose:p}}function i2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(C,O,V,I,G){let X=!1;const k=f(C,I,V,O);s!==k&&(s=k,u(s.object)),X=d(C,I,V,G),X&&m(C,I,V,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(C,O,V,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function f(C,O,V,I){const G=I.wireframe===!0;let X=i[O.id];X===void 0&&(X={},i[O.id]=X);const k=C.isInstancedMesh===!0?C.id:0;let z=X[k];z===void 0&&(z={},X[k]=z);let B=z[V.id];B===void 0&&(B={},z[V.id]=B);let Y=B[G];return Y===void 0&&(Y=h(l()),B[G]=Y),Y}function h(C){const O=[],V=[],I=[];for(let G=0;G<t;G++)O[G]=0,V[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,O,V,I){const G=s.attributes,X=O.attributes;let k=0;const z=V.getAttributes();for(const B in z)if(z[B].location>=0){const Z=G[B];let de=X[B];if(de===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),Z===void 0||Z.attribute!==de||de&&Z.data!==de.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function m(C,O,V,I){const G={},X=O.attributes;let k=0;const z=V.getAttributes();for(const B in z)if(z[B].location>=0){let Z=X[B];Z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));const de={};de.attribute=Z,Z&&Z.data&&(de.data=Z.data),G[B]=de,k++}s.attributes=G,s.attributesNum=k,s.index=I}function y(){const C=s.newAttributes;for(let O=0,V=C.length;O<V;O++)C[O]=0}function g(C){p(C,0)}function p(C,O){const V=s.newAttributes,I=s.enabledAttributes,G=s.attributeDivisors;V[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),G[C]!==O&&(n.vertexAttribDivisor(C,O),G[C]=O)}function _(){const C=s.newAttributes,O=s.enabledAttributes;for(let V=0,I=O.length;V<I;V++)O[V]!==C[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function x(C,O,V,I,G,X,k){k===!0?n.vertexAttribIPointer(C,O,V,G,X):n.vertexAttribPointer(C,O,V,I,G,X)}function S(C,O,V,I){y();const G=I.attributes,X=V.getAttributes(),k=O.defaultAttributeValues;for(const z in X){const B=X[z];if(B.location>=0){let Y=G[z];if(Y===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){const Z=Y.normalized,de=Y.itemSize,Re=e.get(Y);if(Re===void 0)continue;const J=Re.buffer,pe=Re.type,Ce=Re.bytesPerElement,be=pe===n.INT||pe===n.UNSIGNED_INT||Y.gpuType===Qp;if(Y.isInterleavedBufferAttribute){const Ee=Y.data,Fe=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,it=Y.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Xe=0;Xe<B.locationSize;Xe++)p(B.location+Xe,Ee.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Xe=0;Xe<B.locationSize;Xe++)g(B.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Xe=0;Xe<B.locationSize;Xe++)x(B.location+Xe,de/B.locationSize,pe,Z,Fe*Ce,(it+de/B.locationSize*Xe)*Ce,be)}else{if(Y.isInstancedBufferAttribute){for(let Ee=0;Ee<B.locationSize;Ee++)p(B.location+Ee,Y.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)g(B.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ee=0;Ee<B.locationSize;Ee++)x(B.location+Ee,de/B.locationSize,pe,Z,de*Ce,de/B.locationSize*Ee*Ce,be)}}else if(k!==void 0){const Z=k[z];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}_()}function E(){P();for(const C in i){const O=i[C];for(const V in O){const I=O[V];for(const G in I){const X=I[G];for(const k in X)c(X[k].object),delete X[k];delete I[G]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;const O=i[C.id];for(const V in O){const I=O[V];for(const G in I){const X=I[G];for(const k in X)c(X[k].object),delete X[k];delete I[G]}}delete i[C.id]}function v(C){for(const O in i){const V=i[O];for(const I in V){const G=V[I];if(G[C.id]===void 0)continue;const X=G[C.id];for(const k in X)c(X[k].object),delete X[k];delete G[C.id]}}}function w(C){for(const O in i){const V=i[O],I=C.isInstancedMesh===!0?C.id:0,G=V[I];if(G!==void 0){for(const X in G){const k=G[X];for(const z in k)c(k[z].object),delete k[z];delete G[X]}delete V[I],Object.keys(V).length===0&&delete i[O]}}}function P(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function r2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function s2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Wi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const w=v===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Zn&&v!==Ci&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ze("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:S,maxSamples:E,samples:M}}function o2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Rr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=c(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?c(null):u();else{const _=s?0:i,x=_*4;let S=p.clippingState||null;l.value=S,S=c(m,h,x,d);for(let E=0;E!==x;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,h,d,m){const y=f!==null?f.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const p=d+y*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,S=d;x!==y;++x,S+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class vm extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new iy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ni(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ps});s.uniforms.tEquirect.value=t;const o=new Gt(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=On),new Wd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Eg=256,a2=3,l2=20,My=256,wy=16,u2=3,c2=new D,f2=new Ue;class al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wd(1,10,null),this._boxMesh=new Gt(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=c2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(f2));const g=new Wd(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eg,nw(e))}_fromTexture(e,t){e.mapping===So||e.mapping===Qa?this._setSize(e.image.length===0?Eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Tg(e,!1,!1),i=Math.log2(e)-a2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===So||e.mapping===Qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ag()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=h2(),this._integrationMaterial=d2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wy);for(let o=0;o<=i;o++){const a=al.lodToRoughness(o,i);if(o>i-u2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(My*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Tg(n,e,t){return new vm(n,{minFilter:Dr,generateMipmaps:e,type:Pn,colorSpace:uc,depthBuffer:t})}function pl(n,e,t){return new jn({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Cn,blending:ps,depthTest:!1,depthWrite:!1})}function h2(){return pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${My}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d2(){return pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p2(){return pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ag(){return pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bg(){return pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===hf||d===df)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const y=new vm(m.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",u),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,m=d===hf||d===df,y=d===So||d===Qa;if(m||y){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new al(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const _=h.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new al(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function a(h,d){return d===hf?h.mapping=So:d===df&&(h.mapping=Qa),h}function l(h){let d=0;const m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(h){const d=h.target;d.removeEventListener("dispose",c);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function g2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Iu("WebGLRenderer: "+i+" extension not supported."),r}}}function v2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(m){const y=m.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){const y=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const _=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?ty:ey,S=new x(Math.ceil(_/3)*6,1),E=S.array;if(y!==null){const v=y.array;p=y.version;for(let w=0,P=0;w<_;w+=3){const b=v[w+0],C=v[w+1],O=v[w+2];E[P++]=b,E[P++]=C,E[P++]=C,E[P++]=O,E[P++]=O,E[P++]=b}}else{p=g.version;for(let v=0,w=0;v<_;v+=3){const P=v+0,b=v+1,C=v+2;E[w++]=P,E[w++]=b,E[w++]=b,E[w++]=C,E[w++]=C,E[w++]=P}}S.version=p;const M=s.get(m);M&&e.remove(M),s.set(m,S)}function h(m){const y=s.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return s.get(m)}function d(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:h,dispose:d}}function _2(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function u(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*o,d),t.update(h,i,d))}function c(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let y=0;for(let g=0;g<d;g++)y+=h[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function x2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function y2(n,e,t){const i=new WeakMap,r=new Ot;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),y===!0&&(S=2),g===!0&&(S=3);let E=a.attributes.position.count*S,M=1;E>e.maxTextureSize&&(M=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*M*4*f),w=new Jx(v,E,M,f);w.type=Ci,w.needsUpdate=!0;const P=S*4;for(let C=0;C<f;C++){const O=p[C],V=_[C],I=x[C],G=E*M*4*C;for(let X=0;X<O.count;X++){const k=X*P;m===!0&&(r.fromBufferAttribute(O,X),v[G+k+0]=r.x,v[G+k+1]=r.y,v[G+k+2]=r.z,v[G+k+3]=0),y===!0&&(r.fromBufferAttribute(V,X),v[G+k+4]=r.x,v[G+k+5]=r.y,v[G+k+6]=r.z,v[G+k+7]=0),g===!0&&(r.fromBufferAttribute(I,X),v[G+k+8]=r.x,v[G+k+9]=r.y,v[G+k+10]=r.z,v[G+k+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:w,size:new ce(E,M)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function S2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,f=u.geometry,h=e.get(u,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const M2={[Yp]:"LINEAR_TONE_MAPPING",[qp]:"REINHARD_TONE_MAPPING",[$p]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Zp]:"AGX_TONE_MAPPING",[Jp]:"NEUTRAL_TONE_MAPPING",[Kp]:"CUSTOM_TONE_MAPPING"};function w2(n,e,t,i,r,s){const o=new Ln(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new fn;c.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ht([0,2,0,0,2,0],2));const f=new gy({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Gt(c,f),d=new gm(-1,1,1,-1,0,1);let m=null,y=null,g=!1,p,_=null,x=[],S=!1;this.setSize=function(E,M){o.setSize(E,M),a!==null&&a.setSize(E,M),l!==null&&l.setSize(E,M);for(let v=0;v<x.length;v++){const w=x[v];w.setSize&&w.setSize(E,M)}},this.setEffects=function(E){x=E,S=x.length>0&&x[0].isRenderPass===!0;const M=o.width,v=o.height;x.length>0&&a===null&&(a=new Ln(M,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(M,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&x.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Eo(M,v),s===!0&&(u.format=Ur,u.type=Mo)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<x.length;P++){const b=x[P];b.setSize&&b.setSize(M,v),w&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,M){if(g||E.toneMapping===ur&&x.length===0)return!1;if(_=M,M!==null){const v=M.width,w=M.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return S===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ur,!0},this.hasRenderPass=function(){return S},this.end=function(E,M){E.toneMapping=p,g=!0;let v=o,w=a;for(let P=0;P<x.length;P++){const b=x[P];b.enabled!==!1&&(b.render(E,w,v,M),b.needsSwap!==!1&&(v=w,w=w===a?l:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,f.defines={},ct.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");const P=M2[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const Ey=new yn,Ty=new Eo(1,1),Ay=new ry(1),by=new Jx,Ry=new cw,Cy=new iy,Rg=[],Cg=[],Pg=new Float32Array(16),Lg=new Float32Array(9),Ng=new Float32Array(4);function Oo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Rg[r];if(s===void 0&&(s=new Float32Array(r),Rg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fc(n,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function E2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function T2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function A2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function b2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function R2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;Ng.set(i),n.uniformMatrix2fv(this.addr,!1,Ng),jt(t,i)}}function C2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;Lg.set(i),n.uniformMatrix3fv(this.addr,!1,Lg),jt(t,i)}}function P2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,i))return;Pg.set(i),n.uniformMatrix4fv(this.addr,!1,Pg),jt(t,i)}}function L2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function I2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function D2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function U2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function F2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function O2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function k2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Oc(n){return n.version===0&&(n.compareFunction=Kx,n.needsUpdate=!0),n}function B2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Oc(Ty):s=Ey,t.setTexture2D(e||s,r)}function z2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ry,r)}function H2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Oc(Ay):s=Cy,t.setTextureCube(e||s,r)}function G2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||by,r)}function V2(n){switch(n){case 5126:return E2;case 35664:return T2;case 35665:return A2;case 35666:return b2;case 35674:return R2;case 35675:return C2;case 35676:return P2;case 5124:case 35670:return L2;case 35667:case 35671:return N2;case 35668:case 35672:return I2;case 35669:case 35673:return D2;case 5125:return U2;case 36294:return F2;case 36295:return O2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return G2}}function W2(n,e){n.uniform1fv(this.addr,e)}function X2(n,e){const t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function Y2(n,e){const t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function q2(n,e){const t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function $2(n,e){const t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K2(n,e){const t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z2(n,e){const t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J2(n,e){n.uniform1iv(this.addr,e)}function Q2(n,e){n.uniform2iv(this.addr,e)}function j2(n,e){n.uniform3iv(this.addr,e)}function eb(n,e){n.uniform4iv(this.addr,e)}function tb(n,e){n.uniform1uiv(this.addr,e)}function nb(n,e){n.uniform2uiv(this.addr,e)}function ib(n,e){n.uniform3uiv(this.addr,e)}function rb(n,e){n.uniform4uiv(this.addr,e)}function sb(n,e,t){const i=this.cache,r=e.length,s=Fc(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oc(Ty):o=Ey;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function ob(n,e,t){const i=this.cache,r=e.length,s=Fc(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ry,s[o])}function ab(n,e,t){const i=this.cache,r=e.length,s=Fc(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oc(Ay):o=Cy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function lb(n,e,t){const i=this.cache,r=e.length,s=Fc(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||by,s[o])}function ub(n){switch(n){case 5126:return W2;case 35664:return X2;case 35665:return Y2;case 35666:return q2;case 35674:return $2;case 35675:return K2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return Q2;case 35668:case 35672:return j2;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}class cb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=V2(t.type)}}class fb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}}class hb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Vf=/(\w+)(\])?(\[|\.)?/g;function Ig(n,e){n.seq.push(e),n.map[e.id]=e}function db(n,e,t){const i=n.name,r=i.length;for(Vf.lastIndex=0;;){const s=Vf.exec(i),o=Vf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Ig(t,u===void 0?new cb(a,n,e):new fb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new hb(a),Ig(t,f)),t=f}}}class Du{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);db(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Dg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pb=37297;let mb=0;function gb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ug=new Qe;function vb(n){ct._getMatrix(Ug,ct.workingColorSpace,n);const e=`mat3( ${Ug.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case cc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+gb(n.getShaderSource(e),a)}else return s}function _b(n,e){const t=vb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xb={[Yp]:"Linear",[qp]:"Reinhard",[$p]:"Cineon",[Dc]:"ACESFilmic",[Zp]:"AgX",[Jp]:"Neutral",[Kp]:"Custom"};function yb(n,e){const t=xb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ru=new D;function Sb(){ct.getLuminanceCoefficients(ru);const n=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function wb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Eb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function da(n){return n!==""}function Og(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(Tb,Ab)}function Ab(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}const bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(n){return n.replace(bb,Rb)}function Rb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Cb={[Ru]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function Pb(n){return Cb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lb={[Qa]:"ENVMAP_MODE_REFRACTION"};function Nb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ib={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[B1]:"ENVMAP_BLENDING_MIX",[z1]:"ENVMAP_BLENDING_ADD"};function Db(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ib[n.combine]||"ENVMAP_BLENDING_NONE"}function Ub(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Pb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Nb(t),f=Db(t),h=Mb(t),d=wb(s),m=r.createProgram();let y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),g.length>0&&(g+=`
`)):(y=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?nt.tonemapping_pars_fragment:"",t.toneMapping!==ur?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),Sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Xd(o),o=Og(o,t),o=kg(o,t),a=Xd(a),a=Og(a,t),a=kg(a,t),o=Bg(o),a=Bg(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===V0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===V0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+y+o,x=p+g+a,S=Dg(r,r.VERTEX_SHADER,_),E=Dg(r,r.FRAGMENT_SHADER,x);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(b){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(E)||"",I=C.trim(),G=O.trim(),X=V.trim();let k=!0,z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,E);else{const B=Fg(r,S,"vertex"),Y=Fg(r,E,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+B+`
`+Y)}else I!==""?Ze("WebGLProgram: Program Info Log:",I):(G===""||X==="")&&(z=!1);z&&(b.diagnostics={runnable:k,programLog:I,vertexShader:{log:G,prefix:y},fragmentShader:{log:X,prefix:g}})}r.deleteShader(S),r.deleteShader(E),v=new Du(r,m),w=Eb(r,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,pb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let Fb=0;class Ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new kb(e),t.set(e,i)),i}}class kb{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}}function Bb(n){return n===Ms||n===ac||n===lc}function zb(n,e,t,i,r,s){const o=new Qx,a=new Ob,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,P,b,C,O){const V=b.fog,I=C.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||G,X),z=h[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=Y!==void 0?Y.length:0;let de=0;I.morphAttributes.position!==void 0&&(de=1),I.morphAttributes.normal!==void 0&&(de=2),I.morphAttributes.color!==void 0&&(de=3);let Re,J,pe,Ce;if(z){const Se=Gi[z];Re=Se.vertexShader,J=Se.fragmentShader}else{Re=v.vertexShader,J=v.fragmentShader;const Se=a.getVertexShaderStage(v),tt=a.getFragmentShaderStage(v);a.update(v,Se,tt),pe=Se.id,Ce=tt.id}const be=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Fe=C.isInstancedMesh===!0,it=C.isBatchedMesh===!0,Xe=!!v.map,Je=!!v.matcap,Ye=!!k,ne=Ye&&k.isPMREMTexture===!0,me=!!v.aoMap,Me=!!v.lightMap,ge=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,qe=!!v.displacementMap,ke=!!v.emissiveMap,je=!!v.metalnessMap,Ke=!!v.roughnessMap,rt=v.anisotropy>0,U=v.clearcoat>0,Et=v.diffuseRoughness>0,$e=v.dispersion>0,re=v.retroreflectivity>0,ae=v.iridescence>0,Ae=v.sheen>0,_e=v.transmission>0,Oe=rt&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,W=U&&!!v.clearcoatRoughnessMap,le=Et&&!!v.diffuseRoughnessMap,se=ae&&!!v.iridescenceMap,he=ae&&!!v.iridescenceThicknessMap,fe=Ae&&!!v.sheenColorMap,ee=Ae&&!!v.sheenRoughnessMap,ie=!!v.specularMap,ve=!!v.specularColorMap,N=!!v.specularIntensityMap,te=_e&&!!v.transmissionMap,j=_e&&!!v.thicknessMap,we=!!v.gradientMap,xe=!!v.alphaMap,L=v.alphaTest>0,q=!!v.alphaHash,oe=!!v.extensions;let H=ur;v.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(H=n.toneMapping);const ue=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Re,fragmentShader:J,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:it,batchingColor:it&&C._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&C.instanceColor!==null,instancingMorph:Fe&&C.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xe,matcap:Je,envMap:Ye,envMapMode:Ye&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?ue.length-1:null,envMapSize:ne?ue[0].width:null,aoMap:me,lightMap:Me,bumpMap:ge,normalMap:Te,displacementMap:qe,emissiveMap:ke,normalMapObjectSpace:Te&&v.normalMapType===V1,normalMapTangentSpace:Te&&v.normalMapType===wo,packedNormalMap:Te&&v.normalMapType===wo&&Bb(v.normalMap.format),metalnessMap:je,roughnessMap:Ke,anisotropy:rt,anisotropyMap:Oe,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Et,diffuseRoughnessMap:le,dispersion:$e,retroreflection:re,iridescence:ae,iridescenceMap:se,iridescenceThicknessMap:he,sheen:Ae,sheenColorMap:fe,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:ve,specularIntensityMap:N,transmission:_e,transmissionMap:te,thicknessMap:j,gradientMap:we,opaque:v.transparent===!1&&v.blending===Ta&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:L,alphaHash:q,combine:v.combine,mapUv:Xe&&d(v.map.channel),aoMapUv:me&&d(v.aoMap.channel),lightMapUv:Me&&d(v.lightMap.channel),bumpMapUv:ge&&d(v.bumpMap.channel),normalMapUv:Te&&d(v.normalMap.channel),displacementMapUv:qe&&d(v.displacementMap.channel),emissiveMapUv:ke&&d(v.emissiveMap.channel),metalnessMapUv:je&&d(v.metalnessMap.channel),roughnessMapUv:Ke&&d(v.roughnessMap.channel),anisotropyMapUv:Oe&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(v.sheenRoughnessMap.channel),specularMapUv:ie&&d(v.specularMap.channel),specularColorMapUv:ve&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:te&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:xe&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||rt),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Xe||xe),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:H,decodeVideoTexture:Xe&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:ke&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kn,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:oe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&v.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function y(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(w,v),p(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){const w=h[v.type];let P;if(w){const b=Gi[w];P=ol.clone(b.uniforms)}else P=v.uniforms;return P}function x(v,w){let P=c.get(w);return P!==void 0?++P.usedTimes:(P=new Ub(n,w,v,r),u.push(P),c.set(w,P)),P}function S(v){if(--v.usedTimes===0){const w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:M}}function Hb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Gb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,y,g,p){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},n[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=m,_.materialVariant=o(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=g,_.group=p),e++,_}function l(h,d,m,y,g,p,_){_.reversedDepth===!0&&(g=-g);const x=a(h,d,m,y,g,p);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function u(h,d,m,y,g,p){const _=a(h,d,m,y,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?r.unshift(_):t.unshift(_)}function c(h,d){t.length>1&&t.sort(h||Gb),i.length>1&&i.sort(d||Hg),r.length>1&&r.sort(d||Hg)}function f(){for(let h=e,d=n.length;h<d;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function Vb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Gg,n.set(i,[o])):r>=s.length?(o=new Gg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Xb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Yb=0;function qb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $b(n){const e=new Wb,t=Xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);const r=new D,s=new yt,o=new yt;function a(u){let c=0,f=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,_=0,x=0,S=0,E=0,M=0,v=0,w=0,P=0,b=0;u.sort(qb);for(let O=0,V=u.length;O<V;O++){const I=u[O],G=I.color,X=I.intensity,k=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=G.r*X,f+=G.g*X,h+=G.b*X;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],X);b++}else if(I.isSunLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=z;const de=Y.getViewportCount();for(let Re=0;Re<de;Re++)i.sunShadowMatrix[y+Re]=Y.getMatrix(Re),i.sunShadowCascade[y+Re]=Y._cascadeData[Re];y+=de,m++}i.sun[d]=B,d++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=I.shadow.matrix,E++}i.directional[g]=B,g++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(G).multiplyScalar(X),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[_]=B;const Y=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Y.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[_]=Y.matrix,I.castShadow){const Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=z,v++}_++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(G).multiplyScalar(X),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=B,x++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const Y=I.shadow,Z=t.get(I);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=I.shadow.matrix,M++}i.point[p]=B,p++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(X),B.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[S]=B,S++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;const C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==x||C.hemiLength!==S||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=x,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,C.sunLength=d,C.directionalLength=g,C.pointLength=p,C.spotLength=_,C.rectAreaLength=x,C.hemiLength=S,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=b,i.version=Yb++)}function l(u,c){let f=0,h=0,d=0,m=0,y=0,g=0;const p=c.matrixWorldInverse;for(let _=0,x=u.length;_<x;_++){const S=u[_];if(S.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),f++}else if(S.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),h++}else if(S.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function Vg(n){const e=new $b(n),t=[],i=[],r=[];function s(f){c.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Kb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Vg(n),e.set(r,[a])):s>=o.length?(a=new Vg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],jb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Wg=new yt,ta=new D,Wf=new D;function eR(n,e,t){let i=new nl;const r=new ce,s=new ce,o=new Ot,a=new dE,l=new pE,u={},c=t.maxTextureSize,f={[Ss]:Cn,[Cn]:Ss,[Kn]:Kn},h=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Zb,fragmentShader:Jb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new fn;m.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Gt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(M,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ox&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ru);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ps),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=p!==this.type;V&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=M.length;I<G;I++){const X=M[I],k=X.shadow;if(k===void 0){Ze("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const z=k.getFrameExtents();r.multiply(z),s.copy(k.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,k.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,k.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===fa){if(X.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ln(r.x,r.y,{format:Ms,type:Pn,minFilter:On,magFilter:On,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Eo(r.x,r.y,Ci),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Yr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ln,k.map.depthTexture.magFilter=ln}else X.isPointLight?(k.map=new vm(r.x),k.map.depthTexture=new ry(r.x,qi)):(k.map=new Ln(r.x,r.y),k.map.depthTexture=new Eo(r.x,r.y,qi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Yr,this.type===Ru?(k.map.depthTexture.compareFunction=B?$x:qx,k.map.depthTexture.minFilter=On,k.map.depthTexture.magFilter=On):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ln,k.map.depthTexture.magFilter=ln);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,w);const Z=k.camera.layers.mask&4294967294?k.camera.layers:w.layers;for(let de=0;de<Y;de++){const Re=k.getCamera(de);if(X.isPointLight){const J=k.camera,pe=k.matrix,Ce=X.distance||J.far;Ce!==J.far&&(J.far=Ce,J.updateProjectionMatrix()),ta.setFromMatrixPosition(X.matrixWorld),J.position.copy(ta),Wf.copy(J.position),Wf.add(Qb[de]),J.up.copy(jb[de]),J.lookAt(Wf),J.updateMatrixWorld(),pe.makeTranslation(-ta.x,-ta.y,-ta.z),Wg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Wg,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,de),n.clear();else{de===0&&(n.setRenderTarget(k.map),n.clear());const J=k.getViewport(de);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),O.viewport(o)}i=k.getFrustum(de),S(v,w,Re,X,Z,this.type)}k.isPointLightShadow!==!0&&this.type===fa&&_(k,w),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,b,C)};function _(M,v){const w=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ln(r.x,r.y,{format:Ms,type:Pn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,h,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,d,y,null)}function x(M,v,w,P){let b=null;const C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=w.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const O=b.uuid,V=v.uuid;let I=u[O];I===void 0&&(I={},u[O]=I);let G=I[V];G===void 0&&(G=b.clone(),I[V]=G,v.addEventListener("dispose",E)),b=G}if(b.visible=v.visible,b.wireframe=v.wireframe,P===fa?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:f[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=w}return b}function S(M,v,w,P,b,C){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===fa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const I=e.update(M),G=M.material;if(Array.isArray(G)){const X=I.groups;for(let k=0,z=X.length;k<z;k++){const B=X[k],Y=G[B.materialIndex];if(Y&&Y.visible){const Z=x(M,Y,P,C);M.onBeforeShadow(n,M,v,w,I,Z,B),n.renderBufferDirect(w,null,I,Z,M,B),M.onAfterShadow(n,M,v,w,I,Z,B)}}}else if(G.visible){const X=x(M,G,P,C);M.onBeforeShadow(n,M,v,w,I,X,null),n.renderBufferDirect(w,null,I,X,M,null),M.onAfterShadow(n,M,v,w,I,X,null)}}const V=M.children;for(let I=0,G=V.length;I<G;I++)S(V[I],v,w,P,b,C)}function E(M){M.target.removeEventListener("dispose",E);for(const w in u){const P=u[w],b=M.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function tR(n,e){function t(){let N=!1;const te=new Ot;let j=null;const we=new Ot(0,0,0,0);return{setMask:function(xe){j!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){N=xe},setClear:function(xe,L,q,oe,H){H===!0&&(xe*=oe,L*=oe,q*=oe),te.set(xe,L,q,oe),we.equals(te)===!1&&(n.clearColor(xe,L,q,oe),we.copy(te))},reset:function(){N=!1,j=null,we.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,j=null,we=null,xe=null;return{setReversed:function(L){if(te!==L){const q=e.get("EXT_clip_control");L?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),te=L;const oe=xe;xe=null,this.setClear(oe)}},getReversed:function(){return te},setTest:function(L){L?Ee(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(L){j!==L&&!N&&(n.depthMask(L),j=L)},setFunc:function(L){if(te&&(L=ew[L]),we!==L){switch(L){case td:n.depthFunc(n.NEVER);break;case nd:n.depthFunc(n.ALWAYS);break;case id:n.depthFunc(n.LESS);break;case Ja:n.depthFunc(n.LEQUAL);break;case rd:n.depthFunc(n.EQUAL);break;case sd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=L}},setLocked:function(L){N=L},setClear:function(L){xe!==L&&(xe=L,te&&(L=1-L),n.clearDepth(L))},reset:function(){N=!1,j=null,we=null,xe=null,te=!1}}}function r(){let N=!1,te=null,j=null,we=null,xe=null,L=null,q=null,oe=null,H=null;return{setTest:function(ue){N||(ue?Ee(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(ue){te!==ue&&!N&&(n.stencilMask(ue),te=ue)},setFunc:function(ue,ze,Se){(j!==ue||we!==ze||xe!==Se)&&(n.stencilFunc(ue,ze,Se),j=ue,we=ze,xe=Se)},setOp:function(ue,ze,Se){(L!==ue||q!==ze||oe!==Se)&&(n.stencilOp(ue,ze,Se),L=ue,q=ze,oe=Se)},setLocked:function(ue){N=ue},setClear:function(ue){H!==ue&&(n.clearStencil(ue),H=ue)},reset:function(){N=!1,te=null,j=null,we=null,xe=null,L=null,q=null,oe=null,H=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},f={},h={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,x=null,S=null,E=null,M=null,v=null,w=new Ue(0,0,0),P=0,b=!1,C=null,O=null,V=null,I=null,G=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=z>=2);let Y=null,Z={};const de=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),J=new Ot().fromArray(de),pe=new Ot().fromArray(Re);function Ce(N,te,j,we){const xe=new Uint8Array(4),L=n.createTexture();n.bindTexture(N,L),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let q=0;q<j;q++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(te+q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return L}const be={};be[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(n.DEPTH_TEST),o.setFunc(Ja),ge(!1),Te(z0),Ee(n.CULL_FACE),me(ps);function Ee(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Fe(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function it(N,te){return h[N]!==te?(n.bindFramebuffer(N,te),h[N]=te,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Xe(N,te){let j=m,we=!1;if(N){j=d.get(te),j===void 0&&(j=[],d.set(te,j));const xe=N.textures;if(j.length!==xe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let L=0,q=xe.length;L<q;L++)j[L]=n.COLOR_ATTACHMENT0+L;j.length=xe.length,we=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,we=!0);we&&n.drawBuffers(j)}function Je(N){return y!==N?(n.useProgram(N),y=N,!0):!1}const Ye={[Xs]:n.FUNC_ADD,[M1]:n.FUNC_SUBTRACT,[w1]:n.FUNC_REVERSE_SUBTRACT};Ye[E1]=n.MIN,Ye[T1]=n.MAX;const ne={[A1]:n.ZERO,[b1]:n.ONE,[R1]:n.SRC_COLOR,[kx]:n.SRC_ALPHA,[D1]:n.SRC_ALPHA_SATURATE,[N1]:n.DST_COLOR,[P1]:n.DST_ALPHA,[C1]:n.ONE_MINUS_SRC_COLOR,[Bx]:n.ONE_MINUS_SRC_ALPHA,[I1]:n.ONE_MINUS_DST_COLOR,[L1]:n.ONE_MINUS_DST_ALPHA,[U1]:n.CONSTANT_COLOR,[F1]:n.ONE_MINUS_CONSTANT_COLOR,[O1]:n.CONSTANT_ALPHA,[k1]:n.ONE_MINUS_CONSTANT_ALPHA};function me(N,te,j,we,xe,L,q,oe,H,ue){if(N===ps){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(Ee(n.BLEND),g=!0),N!==S1){if(N!==p||ue!==b){if((_!==Xs||E!==Xs)&&(n.blendEquation(n.FUNC_ADD),_=Xs,E=Xs),ue)switch(N){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.ONE,n.ONE);break;case H0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case G0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case H0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case G0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",N);break}x=null,S=null,M=null,v=null,w.set(0,0,0),P=0,p=N,b=ue}return}xe=xe||te,L=L||j,q=q||we,(te!==_||xe!==E)&&(n.blendEquationSeparate(Ye[te],Ye[xe]),_=te,E=xe),(j!==x||we!==S||L!==M||q!==v)&&(n.blendFuncSeparate(ne[j],ne[we],ne[L],ne[q]),x=j,S=we,M=L,v=q),(oe.equals(w)===!1||H!==P)&&(n.blendColor(oe.r,oe.g,oe.b,H),w.copy(oe),P=H),p=N,b=!1}function Me(N,te){N.side===Kn?Fe(n.CULL_FACE):Ee(n.CULL_FACE);let j=N.side===Cn;te&&(j=!j),ge(j),N.blending===Ta&&N.transparent===!1?me(ps):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const we=N.stencilWrite;a.setTest(we),we&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function Te(N){N!==x1?(Ee(n.CULL_FACE),N!==O&&(N===z0?n.cullFace(n.BACK):N===y1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),O=N}function qe(N){N!==V&&(k&&n.lineWidth(N),V=N)}function ke(N,te,j){N?(Ee(n.POLYGON_OFFSET_FILL),(I!==te||G!==j)&&(I=te,G=j,o.getReversed()&&(te=-te,j=-j),n.polygonOffset(te,j))):Fe(n.POLYGON_OFFSET_FILL)}function je(N){N?Ee(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Ke(N){N===void 0&&(N=n.TEXTURE0+X-1),Y!==N&&(n.activeTexture(N),Y=N)}function rt(N,te,j){j===void 0&&(Y===null?j=n.TEXTURE0+X-1:j=Y);let we=Z[j];we===void 0&&(we={type:void 0,texture:void 0},Z[j]=we),(we.type!==N||we.texture!==te)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(N,te||be[N]),we.type=N,we.texture=te)}function U(){const N=Z[Y];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(N){gt("WebGLState:",N)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(N){gt("WebGLState:",N)}}function re(){try{n.texSubImage2D(...arguments)}catch(N){gt("WebGLState:",N)}}function ae(){try{n.texSubImage3D(...arguments)}catch(N){gt("WebGLState:",N)}}function Ae(){try{n.compressedTexSubImage2D(...arguments)}catch(N){gt("WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){gt("WebGLState:",N)}}function Oe(){try{n.texStorage2D(...arguments)}catch(N){gt("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){gt("WebGLState:",N)}}function T(){try{n.texImage2D(...arguments)}catch(N){gt("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){gt("WebGLState:",N)}}function le(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function se(N,te){f[N]!==te&&(n.pixelStorei(N,te),f[N]=te)}function he(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function fe(N){pe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function ee(N,te){let j=u.get(te);j===void 0&&(j=new WeakMap,u.set(te,j));let we=j.get(N);we===void 0&&(we=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,we,we),j.set(N,we))}function ie(N,te,j){const xe=u.get(te).get(N);l[xe]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,j),l[xe]=j)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},Y=null,Z={},h={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,_=null,x=null,S=null,E=null,M=null,v=null,w=new Ue(0,0,0),P=0,b=!1,C=null,O=null,V=null,I=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Ee,disable:Fe,bindFramebuffer:it,drawBuffers:Xe,useProgram:Je,setBlending:me,setMaterial:Me,setFlipSided:ge,setCullFace:Te,setLineWidth:qe,setPolygonOffset:ke,setScissorTest:je,activeTexture:Ke,bindTexture:rt,unbindTexture:U,compressedTexImage2D:Et,compressedTexImage3D:$e,texImage2D:T,texImage3D:W,pixelStorei:se,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:Oe,texStorage3D:R,texSubImage2D:re,texSubImage3D:ae,compressedTexSubImage2D:Ae,compressedTexSubImage3D:_e,scissor:he,viewport:fe,reset:ve}}function nR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ce,c=new WeakMap,f=new Set;let h;const d=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return g?new OffscreenCanvas(R,T):fc("canvas")}function _(R,T,W){let le=1;const se=Oe(R);if((se.width>W||se.height>W)&&(le=W/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(le*se.width),fe=Math.floor(le*se.height);h===void 0&&(h=p(he,fe));const ee=T?p(he,fe):h;return ee.width=he,ee.height=fe,ee.getContext("2d").drawImage(R,0,0,he,fe),Ze("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+he+"x"+fe+")."),ee}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function x(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,T,W,le,se,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;le&&(fe=e.get("EXT_texture_norm16"),fe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&fe&&(ee=fe.R16_EXT),W===n.SHORT&&fe&&(ee=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),T===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&fe&&(ee=fe.RG16_EXT),W===n.SHORT&&fe&&(ee=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&fe&&(ee=fe.RGB16_EXT),W===n.SHORT&&fe&&(ee=fe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){const ie=he?cc:ct.getTransfer(se);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=ie===_t?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&fe&&(ee=fe.RGBA16_EXT),W===n.SHORT&&fe&&(ee=fe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(R,T){let W;return R?T===null||T===qi||T===Mo?W=n.DEPTH24_STENCIL8:T===Ci?W=n.DEPTH32F_STENCIL8:T===el&&(W=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Mo?W=n.DEPTH_COMPONENT24:T===Ci?W=n.DEPTH_COMPONENT32F:T===el&&(W=n.DEPTH_COMPONENT16),W}function w(R,T){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,m.add(T),y.register(R,T,T)}function b(R){const T=i.get(R).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function C(R){V(R.target)}function O(R){I(R.target)}function V(R){R.removeEventListener("dispose",C),b(R),X(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&f.delete(R)}function I(R){R.removeEventListener("dispose",O),b(R),z(R)}function G(){for(const R of m){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):V(T))}m.clear(),f.clear()}function X(R){const T=i.get(R);if(T.__webglInit===void 0)return;const W=R.source,le=d.get(W);if(le){const se=le[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(R),Object.keys(le).length===0&&d.delete(W)}i.remove(R)}function k(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const W=R.source,le=d.get(W);delete le[T.__cacheKey],o.memory.textures--}function z(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&V(W),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let he=0;he<T.__webglFramebuffer[se].length;he++)n.deleteFramebuffer(T.__webglFramebuffer[se][he]);else n.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)n.deleteFramebuffer(T.__webglFramebuffer[se]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const le=R.textures;for(let se=0,he=le.length;se<he;se++){const fe=i.get(le[se]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(le[se])}i.remove(R)}let B=0;function Y(){B=0}function Z(){return B}function de(R){B=R}function Re(){const R=B;return R>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function J(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function pe(R,T){const W=i.get(R);if(R.isVideoTexture&&Ae(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const le=R.image;if(le===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function Ce(R,T){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Me(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function be(R,T){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Me(W,R,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function Ee(R,T){const W=i.get(R);if(R.version>0&&W.__version!==R.version){ge(W,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const Fe={[ja]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[ld]:n.MIRRORED_REPEAT},it={[ln]:n.NEAREST,[H1]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[pf]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},Xe={[X1]:n.NEVER,[Kx]:n.ALWAYS,[Y1]:n.LESS,[qx]:n.LEQUAL,[q1]:n.EQUAL,[$x]:n.GEQUAL,[$1]:n.GREATER,[K1]:n.NOTEQUAL};function Je(R,T){if(T.type===Ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===pf||T.magFilter===Dl||T.magFilter===Dr||T.minFilter===On||T.minFilter===pf||T.minFilter===Dl||T.minFilter===Dr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Fe[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Fe[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Fe[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,it[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==Dl&&T.minFilter!==Dr||T.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C),P(T));const le=T.source;let se=d.get(le);se===void 0&&(se={},d.set(le,se));const he=J(T);if(he!==R.__cacheKey){se[he]===void 0&&(se[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[he].usedTimes++;const fe=se[R.__cacheKey];fe!==void 0&&(se[R.__cacheKey].usedTimes--,fe.usedTimes===0&&k(T)),R.__cacheKey=he,R.__webglTexture=se[he].texture}return W}function ne(R,T,W){return Math.floor(Math.floor(R/W)/T)}function me(R,T,W,le){const he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,le,T.data);else{he.sort((N,te)=>N.start-te.start);let fe=0;for(let N=1;N<he.length;N++){const te=he[fe],j=he[N],we=te.start+te.count,xe=ne(j.start,T.width,4),L=ne(te.start,T.width,4);j.start<=we+1&&xe===L&&ne(j.start+j.count-1,T.width,4)===xe?te.count=Math.max(te.count,j.start+j.count-te.start):(++fe,he[fe]=j)}he.length=fe+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let N=0,te=he.length;N<te;N++){const j=he[N],we=Math.floor(j.start/4),xe=Math.ceil(j.count/4),L=we%T.width,q=Math.floor(we/T.width),oe=xe,H=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,L),t.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,L,q,oe,H,W,le,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Me(R,T,W){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const se=Ye(R,T),he=T.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+W);const fe=i.get(he);if(he.version!==fe.__version||se===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const H=ct.getPrimaries(ct.workingColorSpace),ue=T.colorSpace===Lr?null:ct.getPrimaries(T.colorSpace),ze=T.colorSpace===Lr||H===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=_(T.image,!1,r.maxTextureSize);ie=_e(T,ie);const ve=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let te=M(T.internalFormat,ve,N,T.normalized,T.colorSpace,T.isVideoTexture);Je(le,T);let j;const we=T.mipmaps,xe=T.isVideoTexture!==!0,L=fe.__version===void 0||se===!0,q=he.dataReady,oe=w(T,ie);if(T.isDepthTexture)te=v(T.format===Ur,T.type),L&&(xe?t.texStorage2D(n.TEXTURE_2D,1,te,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,te,ie.width,ie.height,0,ve,N,null));else if(T.isDataTexture)if(we.length>0){xe&&L&&t.texStorage2D(n.TEXTURE_2D,oe,te,we[0].width,we[0].height);for(let H=0,ue=we.length;H<ue;H++)j=we[H],xe?q&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,j.width,j.height,ve,N,j.data):t.texImage2D(n.TEXTURE_2D,H,te,j.width,j.height,0,ve,N,j.data);T.generateMipmaps=!1}else xe?(L&&t.texStorage2D(n.TEXTURE_2D,oe,te,ie.width,ie.height),q&&me(T,ie,ve,N)):t.texImage2D(n.TEXTURE_2D,0,te,ie.width,ie.height,0,ve,N,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&L&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,te,we[0].width,we[0].height,ie.depth);for(let H=0,ue=we.length;H<ue;H++)if(j=we[H],T.format!==Wi)if(ve!==null)if(xe){if(q)if(T.layerUpdates.size>0){const ze=wg(j.width,j.height,T.format,T.type);for(const Se of T.layerUpdates){const tt=j.data.subarray(Se*ze/j.data.BYTES_PER_ELEMENT,(Se+1)*ze/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,Se,j.width,j.height,1,ve,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,j.width,j.height,ie.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,te,j.width,j.height,ie.depth,0,j.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,j.width,j.height,ie.depth,ve,N,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,H,te,j.width,j.height,ie.depth,0,ve,N,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xe&&L&&t.texStorage2D(n.TEXTURE_2D,oe,te,we[0].width,we[0].height);for(let H=0,ue=we.length;H<ue;H++)j=we[H],T.format!==Wi?ve!==null?xe?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,H,te,j.width,j.height,0,j.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?q&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,j.width,j.height,ve,N,j.data):t.texImage2D(n.TEXTURE_2D,H,te,j.width,j.height,0,ve,N,j.data)}else if(T.isDataArrayTexture)if(xe){if(L&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,te,ie.width,ie.height,ie.depth),q)if(T.layerUpdates.size>0){const H=wg(ie.width,ie.height,T.format,T.type);for(const ue of T.layerUpdates){const ze=ie.data.subarray(ue*H/ie.data.BYTES_PER_ELEMENT,(ue+1)*H/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,ie.width,ie.height,1,ve,N,ze)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(T.isData3DTexture)xe?(L&&t.texStorage3D(n.TEXTURE_3D,oe,te,ie.width,ie.height,ie.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)):t.texImage3D(n.TEXTURE_3D,0,te,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(T.isFramebufferTexture){if(L)if(xe)t.texStorage2D(n.TEXTURE_2D,oe,te,ie.width,ie.height);else{let H=ie.width,ue=ie.height;for(let ze=0;ze<oe;ze++)t.texImage2D(n.TEXTURE_2D,ze,te,H,ue,0,ve,N,null),H>>=1,ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const H=n.canvas;if(H.hasAttribute("layoutsubtree")||H.setAttribute("layoutsubtree","true"),ie.parentNode!==H){H.appendChild(ie),f.add(T),H.onpaint=ue=>{const ze=ue.changedElements;for(const Se of f)ze.includes(Se.image)&&(Se.needsUpdate=!0)},H.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const ze=n.RGBA,Se=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,Se,tt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&L){const H=Oe(we[0]);t.texStorage2D(n.TEXTURE_2D,oe,te,H.width,H.height)}for(let H=0,ue=we.length;H<ue;H++)j=we[H],xe?q&&t.texSubImage2D(n.TEXTURE_2D,H,0,0,ve,N,j):t.texImage2D(n.TEXTURE_2D,H,te,ve,N,j);T.generateMipmaps=!1}else if(xe){if(L){const H=Oe(ie);t.texStorage2D(n.TEXTURE_2D,oe,te,H.width,H.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,N,ie)}else t.texImage2D(n.TEXTURE_2D,0,te,ve,N,ie);x(T)&&T.mipmapsAutoUpdate===!0&&S(le),fe.__version=he.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ge(R,T,W){if(T.image.length!==6)return;const le=Ye(R,T),se=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);const he=i.get(se);if(se.version!==he.__version||le===!0){t.activeTexture(n.TEXTURE0+W);const fe=ct.getPrimaries(ct.workingColorSpace),ee=T.colorSpace===Lr?null:ct.getPrimaries(T.colorSpace),ie=T.colorSpace===Lr||fe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ve=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++)!ve&&!N?te[Se]=_(T.image[Se],!0,r.maxCubemapSize):te[Se]=N?T.image[Se].image:T.image[Se],te[Se]=_e(T,te[Se]);const j=te[0],we=s.convert(T.format,T.colorSpace),xe=s.convert(T.type);let L=M(T.internalFormat,we,xe,T.normalized,T.colorSpace);const q=T.isVideoTexture!==!0,oe=he.__version===void 0||le===!0,H=se.dataReady;let ue=w(T,j);Je(n.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(L=v(T.format===Ur,T.type),oe)if(q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,L,j.width,j.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,L,j.width,j.height,0,we,xe,null)}else if(ve){q&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,L,j.width,j.height);for(let Se=0;Se<6;Se++){ze=te[Se].mipmaps;for(let tt=0;tt<ze.length;tt++){const Tt=ze[tt];T.format!==Wi?we!==null?q?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,Tt.width,Tt.height,we,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,L,Tt.width,Tt.height,0,Tt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,Tt.width,Tt.height,we,xe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,L,Tt.width,Tt.height,0,we,xe,Tt.data)}}}else{if(ze=T.mipmaps,q&&oe){ze.length>0&&ue++;const Se=Oe(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,L,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){q?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,we,xe,te[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,L,te[Se].width,te[Se].height,0,we,xe,te[Se].data);for(let tt=0;tt<ze.length;tt++){const Nt=ze[tt].image[Se].image;q?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,Nt.width,Nt.height,we,xe,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,L,Nt.width,Nt.height,0,we,xe,Nt.data)}}else{q?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,we,xe,te[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,L,we,xe,te[Se]);for(let tt=0;tt<ze.length;tt++){const Tt=ze[tt];q?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,we,xe,Tt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,L,we,xe,Tt.image[Se])}}}x(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),he.__version=se.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Te(R,T,W,le,se,he){const fe=s.convert(W.format,W.colorSpace),ee=s.convert(W.type),ie=M(W.internalFormat,fe,ee,W.normalized,W.colorSpace),ve=i.get(T),N=i.get(W);if(N.__renderTarget=T,!ve.__hasExternalTextures){const te=Math.max(1,T.width>>he),j=Math.max(1,T.height>>he);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,he,ie,te,j,T.depth,0,fe,ee,null):t.texImage2D(se,he,ie,te,j,0,fe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,se,N.__webglTexture,0,re(T)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,se,N.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(R,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const le=T.depthTexture,se=le&&le.isDepthTexture?le.type:null,he=v(T.stencilBuffer,se),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(T),he,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(T),he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{const le=T.textures;for(let se=0;se<le.length;se++){const he=le[se],fe=s.convert(he.format,he.colorSpace),ee=s.convert(he.type),ie=M(he.internalFormat,fe,ee,he.normalized,he.colorSpace);ae(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(T),ie,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(T),ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(R,T,W){const le=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(T.depthTexture);se.__renderTarget=T;const he=le?T.depthTexture.image[0]:T.depthTexture.image;(!se.__webglTexture||he.width!==T.width||he.height!==T.height)&&(he.width=T.width,he.height=T.height,T.depthTexture.needsUpdate=!0),le?Ee(T.depthTexture,0):pe(T.depthTexture,0);const fe=se.__webglTexture,ee=re(T),ie=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ve=T.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yr)ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ie,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ie,fe,0);else if(T.depthTexture.format===Ur)ae(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ie,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ie,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){const T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const le=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),le){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=le}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)ke(T.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?ke(T.__webglFramebuffer[0],R,0):ke(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]===void 0)T.__webglDepthbuffer[le]=n.createRenderbuffer(),qe(T.__webglDepthbuffer[le],R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),qe(T.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,T,W){const le=i.get(R);T!==void 0&&Te(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&je(R)}function rt(R){const T=R.texture,W=i.get(R),le=i.get(T);R.addEventListener("dispose",O),P(R);const se=R.textures,he=R.isWebGLCubeRenderTarget===!0,fe=se.length>1;if(fe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,o.memory.textures++),he){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let ie=0;ie<T.mipmaps.length;ie++)W.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(fe)for(let ee=0,ie=se.length;ee<ie;ee++){const ve=i.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){const ie=se[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);const ve=s.convert(ie.format,ie.colorSpace),N=s.convert(ie.type),te=M(ie.internalFormat,ve,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),j=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Je(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Te(W.__webglFramebuffer[ee][ie],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else Te(W.__webglFramebuffer[ee],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);x(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let ee=0,ie=se.length;ee<ie;ee++){const ve=se[ee],N=i.get(ve);let te=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),Je(te,ve),Te(W.__webglFramebuffer,R,ve,n.COLOR_ATTACHMENT0+ee,te,0),x(ve)&&S(te)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),Je(ee,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Te(W.__webglFramebuffer[ie],R,T,n.COLOR_ATTACHMENT0,ee,ie);else Te(W.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,ee,0);x(T)?S(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function U(R){const T=R.textures;for(let W=0,le=T.length;W<le;W++){const se=T[W];if(x(se)&&se.mipmapsAutoUpdate===!0){const he=E(R),fe=i.get(se).__webglTexture;t.bindTexture(he,fe),S(he),t.unbindTexture()}}}const Et=[];function $e(R){if(R.samples>0){if(ae(R)===!1){const T=R.textures,W=R.width,le=R.height;let se=n.COLOR_BUFFER_BIT;const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),ee=T.length>1;if(ee)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ve]);const N=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,le,0,0,W,le,se,n.NEAREST),l===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Et.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ve]);const N=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function re(R){return Math.min(r.maxSamples,R.samples)}function ae(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(R){const T=o.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function _e(R,T){const W=R.colorSpace,le=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==uc&&W!==Lr&&(ct.getTransfer(W)===_t?(le!==Wi||se!==Zn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",W)),T}function Oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Re,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=de,this.setTexture2D=pe,this.setTexture2DArray=Ce,this.setTexture3D=be,this.setTextureCube=Ee,this.rebindTextures=Ke,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ae,this.dispose=G}function iR(n,e){function t(i,r=Lr){let s;const o=ct.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===jp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===em)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hx)return n.BYTE;if(i===Gx)return n.SHORT;if(i===el)return n.UNSIGNED_SHORT;if(i===Qp)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Xx)return n.ALPHA;if(i===Yx)return n.RGB;if(i===Wi)return n.RGBA;if(i===Yr)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===tm)return n.RED;if(i===nm)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===im)return n.RG_INTEGER;if(i===rm)return n.RGBA_INTEGER;if(i===Cu||i===Pu||i===Lu||i===Nu)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===cd||i===fd||i===hd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dd||i===pd||i===md||i===gd||i===vd||i===ac||i===_d)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dd||i===pd)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===md)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===gd)return s.COMPRESSED_R11_EAC;if(i===vd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ac)return s.COMPRESSED_RG11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xd||i===yd||i===Sd||i===Md||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Nd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Md)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ed)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Td)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ad)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ld)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Id||i===Dd||i===Ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Id)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fd||i===Od||i===lc||i===kd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Od)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class oR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new jn({vertexShader:rR,fragmentShader:sR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aR extends Rs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,h=null,d=null,m=null;const y=typeof XRWebGLBinding<"u",g=new oR,p={},_=t.getContextAttributes();let x=null,S=null;const E=[],M=[],v=new ce;let w=null,P=null;const b=new $n;b.viewport=new Ot;const C=new $n;C.viewport=new Ot;const O=[b,C],V=new vE;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=E[J];return pe===void 0&&(pe=new wf,E[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=E[J];return pe===void 0&&(pe=new wf,E[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=E[J];return pe===void 0&&(pe=new wf,E[J]=pe),pe.getHandSpace()};function X(J){const pe=M.indexOf(J.inputSource);if(pe===-1)return;const Ce=E[pe];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,u||o),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",z);for(let J=0;J<E.length;J++){const pe=M[J];pe!==null&&(M[J]=null,E[J].disconnect(pe))}I=null,G=null,g.reset();for(const J in p)delete p[J];if(e.setRenderTarget(x),d=null,h=null,f=null,r=null,S=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,be=null,Ee=null;_.depth&&(Ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?Ur:Yr,be=_.stencil?Mo:qi);const Fe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Ln(h.textureWidth,h.textureHeight,{format:Wi,type:Zn,depthTexture:new Eo(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(J){for(let pe=0;pe<J.removed.length;pe++){const Ce=J.removed[pe],be=M.indexOf(Ce);be>=0&&(M[be]=null,E[be].disconnect(Ce))}for(let pe=0;pe<J.added.length;pe++){const Ce=J.added[pe];let be=M.indexOf(Ce);if(be===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=M.length){M.push(Ce),be=Fe;break}else if(M[Fe]===null){M[Fe]=Ce,be=Fe;break}if(be===-1)break}const Ee=E[be];Ee&&Ee.connect(Ce)}}function B(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let pe=J.near,Ce=J.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),V.near=C.near=b.near=pe,V.far=C.far=b.far=Ce,(I!==V.near||G!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,G=V.far),V.layers.mask=J.layers.mask|6,b.layers.mask=V.layers.mask&-5,C.layers.mask=V.layers.mask&-3;const be=J.parent,Ee=V.cameras;B(V,be);for(let Fe=0;Fe<Ee.length;Fe++)B(Ee[Fe],be);V.projectionMatrix.copy(b.projectionMatrix),V.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,V,be)};function Y(J,pe,Ce){Ce===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(J){return p[J]};let Z=null;function de(J,pe){if(c=pe.getViewerPose(u||o),m=pe,c!==null){const Ce=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let be=!1;Ce.length!==V.cameras.length&&(V.cameras.length=0,be=!0);for(let Xe=0;Xe<Ce.length;Xe++){const Je=Ce[Xe];let Ye=null;if(d!==null)Ye=d.getViewport(Je);else{const me=f.getViewSubImage(h,Je);Ye=me.viewport,Xe===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let ne=O[Xe];ne===void 0&&(ne=new $n,ne.layers.enable(Xe),ne.viewport=new Ot,O[Xe]=ne),ne.matrix.fromArray(Je.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Je.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Xe===0&&(V.matrix.copy(ne.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),be===!0&&V.cameras.push(ne)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const Xe=f.getDepthInformation(Ce[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,r.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Xe=0;Xe<Ce.length;Xe++){const Je=Ce[Xe].camera;if(Je){let Ye=p[Je];Ye||(Ye=new sy,p[Je]=Ye);const ne=f.getCameraImage(Je);Ye.sourceTexture=ne}}}}for(let Ce=0;Ce<E.length;Ce++){const be=M[Ce],Ee=E[Ce];be!==null&&Ee!==void 0&&Ee.update(be,pe,u||o)}Z&&Z(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),m=null}const Re=new yy;Re.setAnimationLoop(de),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}}const lR=new yt,Py=new Qe;Py.set(-1,0,0,0,1,0,0,0,1);function uR(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,my(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,x,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),y(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,S=_.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(lR.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Py),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cR(n,e,t,i){let r={},s={};function o(_,x){const S=x.program;i.uniformBlockBinding(_,S,r[_.id])}function a(_,x){let S=r[_.id];S===void 0&&(m(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",g));const E=x.program;i.updateUBOMapping(_,E);const M=e.render.frame;s[_.id]!==M&&(u(_),s[_.id]=M)}function l(_){const x=n.createBuffer(),S=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(_){const x=r[_.id],S=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,v=S.length;M<v;M++){const w=S[M];if(Array.isArray(w))for(let P=0,b=w.length;P<b;P++)c(w[P],M,P,E);else c(w,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,x,S,E){if(h(_,x,S,E)===!0){const M=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){const b=v[P],C=y(b,!0);f(b,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,x,S){typeof _=="number"||typeof _=="boolean"?x[S]=_:_.isMatrix3?(x[S]=_.elements[0],x[S+1]=_.elements[1],x[S+2]=_.elements[2],x[S+3]=0,x[S+4]=_.elements[3],x[S+5]=_.elements[4],x[S+6]=_.elements[5],x[S+7]=0,x[S+8]=_.elements[6],x[S+9]=_.elements[7],x[S+10]=_.elements[8],x[S+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-S),S):_.toArray(x,S)}function h(_,x,S,E){const M=_.value,v=x+"_"+S;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);const w=E[v];let P=!1;for(let b=0;b<M.length;b++)d(M[b],w,b)===!0&&(P=!0);return P}return d(M,E,v)}function d(_,x,S){if(x[S]===void 0)return typeof _=="number"||typeof _=="boolean"?x[S]=_:ArrayBuffer.isView(_)?x[S]=_.slice():x[S]=_.clone(),!0;{const E=x[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return x[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){const x=_.uniforms;let S=0;const E=16;for(let v=0,w=x.length;v<w;v++){const P=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,C=P.length;b<C;b++){const O=P[b],V=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(x[v])||Array.isArray(O.value);let G=S;for(let k=0,z=V.length;k<z;k++){const B=V[k],Y=y(B,I),Z=S%E,de=Z%Y.boundary,Re=Z+de;S+=de,Re!==0&&E-Re<Y.storage&&(S+=E-Re),k===0&&(G=S),S+=Y.storage}const X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((S-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}const M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function y(_,x){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){const x=_.target;x.removeEventListener("dispose",g),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:p}}const fR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function hR(){return Oi===null&&(Oi=new ny(fR,16,16,Ms,Pn),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=ar,Oi.wrapT=ar,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class dR{constructor(e={}){const{canvas:t=Q1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const y=d,g=new Set([rm,im,nm]),p=new Set([Zn,qi,el,Mo,jp,em]),_=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,M=null;const v=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let C=!1,O=null,V=null,I=null,G=null;this._outputColorSpace=qn;let X=0,k=0,z=null,B=-1,Y=null;const Z=new Ot,de=new Ot;let Re=null;const J=new Ue(0);let pe=0,Ce=t.width,be=t.height,Ee=1,Fe=null,it=null;const Xe=new Ot(0,0,Ce,be),Je=new Ot(0,0,Ce,be);let Ye=!1;const ne=new nl,me=new um;let Me=!1,ge=!1;const Te=new yt,qe=new D,ke=new Ot,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function rt(){return z===null?Ee:1}let U=i;function Et(A,F){return t.getContext(A,F)}let $e,re,ae,Ae,_e,Oe,R,T,W,le,se,he,fe,ee,ie,ve,N,te,j,we,xe,L,q;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xp}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),U===null){const F="webgl2";if(U=Et(F,A),U===null)throw Et(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),gt("WebGLRenderer: "+A.message),A}function oe(){$e=new g2(U),$e.init(),xe=new iR(U,$e),re=new s2(U,$e,e,xe),ae=new tR(U,$e),re.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),V=U.createFramebuffer(),I=U.createFramebuffer(),G=U.createFramebuffer(),Ae=new x2(U),_e=new Hb,Oe=new nR(U,$e,ae,_e,re,xe,Ae),R=new m2(b),T=new SE(U),L=new i2(U,T),W=new v2(U,T,Ae,L),le=new S2(U,W,T,L,Ae),te=new y2(U,re,Oe),ie=new o2(_e),se=new zb(b,R,$e,re,L,ie),he=new uR(b,_e),fe=new Vb,ee=new Kb($e),N=new n2(b,R,ae,le,m,l),ve=new eR(b,le,re),q=new cR(U,Ae,re,ae),j=new r2(U,$e,Ae),we=new _2(U,$e,Ae),Ae.programs=se.programs,b.capabilities=re,b.extensions=$e,b.properties=_e,b.renderLists=fe,b.shadowMap=ve,b.state=ae,b.info=Ae}y!==Zn&&(P=new w2(y,t.width,t.height,a,r,s));const H=new aR(b,U);this.xr=H,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(A){A!==void 0&&(Ee=A,this.setSize(Ce,be,!1))},this.getSize=function(A){return A.set(Ce,be)},this.setSize=function(A,F,Q=!0){if(H.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,be=F,t.width=Math.floor(A*Ee),t.height=Math.floor(F*Ee),Q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Ce*Ee,be*Ee).floor()},this.setDrawingBufferSize=function(A,F,Q){Ce=A,be=F,Ee=Q,t.width=Math.floor(A*Q),t.height=Math.floor(F*Q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===Zn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,F,Q,$){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,F,Q,$),ae.viewport(Z.copy(Xe).multiplyScalar(rt()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,F,Q,$){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,F,Q,$),ae.scissor(de.copy(Je).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(A){ae.setScissorTest(Ye=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Q=!0){let $=0;if(A){let K=!1;if(z!==null){const Le=z.texture.format;K=g.has(Le)}if(K){const Le=z.texture.type,He=p.has(Le),Pe=N.getClearColor(),De=N.getClearAlpha(),We=Pe.r,et=Pe.g,lt=Pe.b;He?(_[0]=We,_[1]=et,_[2]=lt,_[3]=De,U.clearBufferuiv(U.COLOR,0,_)):(x[0]=We,x[1]=et,x[2]=lt,x[3]=De,U.clearBufferiv(U.COLOR,0,x))}else $|=U.COLOR_BUFFER_BIT}F&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),fe.dispose(),ee.dispose(),Oe.dispose(),_e.dispose(),R.dispose(),le.dispose(),W.dispose(),L.dispose(),q.dispose(),se.dispose(),H.dispose(),H.removeEventListener("sessionstart",Zi),H.removeEventListener("sessionend",Di),Xt.stop()};function ue(A){A.preventDefault(),X0("WebGLRenderer: Context Lost."),C=!0}function ze(){X0("WebGLRenderer: Context Restored."),C=!1;const A=Ae.autoReset,F=ve.enabled,Q=ve.autoUpdate,$=ve.needsUpdate,K=ve.type;oe(),Ae.autoReset=A,ve.enabled=F,ve.autoUpdate=Q,ve.needsUpdate=$,ve.type=K}function Se(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const F=A.target;F.removeEventListener("dispose",tt),Tt(F)}function Tt(A){Nt(A),_e.remove(A)}function Nt(A){const F=_e.get(A).programs;F!==void 0&&(F.forEach(function(Q){se.releaseProgram(Q)}),A.isShaderMaterial&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Q,$,K,Le){F===null&&(F=je);const He=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pe=Hy(A,F,Q,$,K);ae.setMaterial($,He);let De=Q.index,We=1;if($.wireframe===!0){if(De=W.getWireframeAttribute(Q),De===void 0)return;We=2}const et=Q.drawRange,lt=Q.attributes.position;let Ge=et.start*We,ut=(et.start+et.count)*We;Le!==null&&(Ge=Math.max(Ge,Le.start*We),ut=Math.min(ut,(Le.start+Le.count)*We)),De!==null?(Ge=Math.max(Ge,0),ut=Math.min(ut,De.count)):lt!=null&&(Ge=Math.max(Ge,0),ut=Math.min(ut,lt.count));const Yt=ut-Ge;if(Yt<0||Yt===1/0)return;L.setup(K,$,Pe,Q,De);let At,wt=j;if(De!==null&&(At=T.get(De),wt=we,wt.setIndex(At)),K.isMesh)$.wireframe===!0?(ae.setLineWidth($.wireframeLinewidth*rt()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(K.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),ae.setLineWidth(hn*rt()),K.isLineSegments?wt.setMode(U.LINES):K.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else K.isPoints?wt.setMode(U.POINTS):K.isSprite&&wt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if($e.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const hn=K._multiDrawStarts,Ve=K._multiDrawCounts,wn=K._multiDrawCount,vt=De?T.get(De).bytesPerElement:1,Qr=_e.get($).currentProgram.getUniforms();for(let dn=0;dn<wn;dn++)Qr.setValue(U,"_gl_DrawID",dn),wt.render(hn[dn]/vt,Ve[dn])}else if(K.isInstancedMesh)wt.renderInstances(Ge,Yt,K.count);else if(Q.isInstancedBufferGeometry){const hn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ve=Math.min(Q.instanceCount,hn);wt.renderInstances(Ge,Yt,Ve)}else wt.render(Ge,Yt)};function Wt(A,F,Q,$){O!==null&&A.isNodeMaterial&&O.setObject($,A),Me===!0&&ie.setState(A,Q,!1),A.transparent===!0&&A.side===Kn&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,zo(A,F,$),A.side=Ss,A.needsUpdate=!0,zo(A,F,$),A.side=Kn):zo(A,F,$)}this.compile=function(A,F,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,F,Q),M=ee.get(Q),M.init(F),w.push(M),Q.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),A!==Q&&A.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),ge=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,ge),Me===!0&&ie.setGlobalState(this.clippingPlanes,F),O!==null&&ve.render(M.state.shadowsArray,Q,F);const $=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){const Pe=Le[He];Wt(Pe,Q,F,K),$.add(Pe)}else Wt(Le,Q,F,K),$.add(Le)}),M=w.pop(),O!==null&&O.renderEnd(),$},this.compileAsync=function(A,F,Q=null){const $=this.compile(A,F,Q);return new Promise(K=>{function Le(){if($.forEach(function(He){const De=_e.get(He).currentProgram;(De===void 0||De.isReady())&&$.delete(He)}),$.size===0){K(A);return}setTimeout(Le,10)}$e.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Mn=null;function Hn(A){Mn&&Mn(A)}function Zi(){Xt.stop()}function Di(){Xt.start()}const Xt=new yy;Xt.setAnimationLoop(Hn),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(A){Mn=A,H.setAnimationLoop(A),A===null?Xt.stop():Xt.start()},H.addEventListener("sessionstart",Zi),H.addEventListener("sessionend",Di),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;O!==null&&O.renderStart(A,F);const Q=H.enabled===!0&&H.isPresenting===!0,$=P!==null&&(z===null||Q)&&P.begin(b,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(F),F=H.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,F,z),M=ee.get(A,w.length),M.init(F),M.state.textureUnits=Oe.getTextureUnits(),w.push(M),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?me.setFromArrayCamera(F):ne.setFromProjectionMatrix(Te,Pi,F.reversedDepth),ge=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,ge),E=fe.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){const He=b.xr.getDepthSensingMesh();He!==null&&Gn(He,F,-1/0,b.sortObjects)}Gn(A,F,0,b.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),b.sortObjects===!0&&E.sort(Fe,it),Ke=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Ke&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ie.beginShadows();const K=M.state.shadowsArray;if(ve.render(K,A,F),Me===!0&&ie.endShadows(),($&&P.hasRenderPass())===!1){const He=E.opaque,Pe=E.transmissive;if(M.setupLights(),F.isArrayCamera){const De=F.cameras;if(Pe.length>0)for(let We=0,et=De.length;We<et;We++){const lt=De[We];ai(He,Pe,A,lt)}Ke&&N.render(A);for(let We=0,et=De.length;We<et;We++){const lt=De[We];vi(E,A,lt,lt.viewport)}}else Pe.length>0&&ai(He,Pe,A,F),Ke&&N.render(A),vi(E,A,F)}z!==null&&k===0&&(Oe.updateMultisampleRenderTarget(z),Oe.updateRenderTargetMipmap(z)),$&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,F),L.resetDefaultState(),B=-1,Y=null,w.pop(),w.length>0?(M=w[w.length-1],Oe.setTextureUnits(M.state.textureUnits),Me===!0&&ie.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Gn(A,F,Q,$){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){const He=F.isArrayCamera?me:ne;if(!A.frustumCulled||A.intersectsFrustum(He)){$&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);const Pe=le.update(A),De=A.material;De.visible&&E.push(A,Pe,De,Q,ke.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const He=F.isArrayCamera?me:ne;if(!A.frustumCulled||A.intersectsFrustum(He)){const Pe=le.update(A),De=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ke.copy(Pe.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(De)){const We=Pe.groups;for(let et=0,lt=We.length;et<lt;et++){const Ge=We[et],ut=De[Ge.materialIndex];ut&&ut.visible&&E.push(A,Pe,ut,Q,ke.z,Ge,F)}}else De.visible&&E.push(A,Pe,De,Q,ke.z,null,F)}}}const Le=A.children;for(let He=0,Pe=Le.length;He<Pe;He++)Gn(Le[He],F,Q,$)}function vi(A,F,Q,$){const{opaque:K,transmissive:Le,transparent:He}=A;M.setupLightsView(Q),Me===!0&&ie.setGlobalState(b.clippingPlanes,Q),$&&ae.viewport(Z.copy($)),K.length>0&&_i(K,F,Q),Le.length>0&&_i(Le,F,Q),He.length>0&&_i(He,F,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ai(A,F,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){const Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Ln(1,1,{generateMipmaps:!0,type:Ge?Pn:Zn,minFilter:Dr,samples:Math.max(4,re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Le=M.state.transmissionRenderTarget[$.id],He=$.viewport||Z;Le.setSize(He.z*b.transmissionResolutionScale,He.w*b.transmissionResolutionScale);const Pe=b.getRenderTarget(),De=b.getActiveCubeFace(),We=b.getActiveMipmapLevel();b.setRenderTarget(Le),b.getClearColor(J),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),Ke&&N.render(Q);const et=b.toneMapping;b.toneMapping=ur;const lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),Me===!0&&ie.setGlobalState(b.clippingPlanes,$),_i(A,Q,$),Oe.updateMultisampleRenderTarget(Le),Oe.updateRenderTargetMipmap(Le),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ut=0,Yt=F.length;ut<Yt;ut++){const At=F[ut],{object:wt,geometry:hn,material:Ve,group:wn}=At;if(Ve.side===Kn&&wt.layers.test($.layers)){const vt=Ve.side;Ve.side=Cn,Ve.needsUpdate=!0,Em(wt,Q,$,hn,Ve,wn),Ve.side=vt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Oe.updateMultisampleRenderTarget(Le),Oe.updateRenderTargetMipmap(Le))}b.setRenderTarget(Pe,De,We),b.setClearColor(J,pe),lt!==void 0&&($.viewport=lt),b.toneMapping=et}function _i(A,F,Q){const $=F.isScene===!0?F.overrideMaterial:null;for(let K=0,Le=A.length;K<Le;K++){const He=A[K],{object:Pe,geometry:De,group:We}=He;let et=He.material;et.allowOverride===!0&&$!==null&&(et=$),Pe.layers.test(Q.layers)&&Em(Pe,F,Q,De,et,We)}}function Em(A,F,Q,$,K,Le){O!==null&&K.isNodeMaterial&&O.setObject(A,K),A.onBeforeRender(b,F,Q,$,K,Le),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(b,F,Q,$,A,Le),K.transparent===!0&&K.side===Kn&&K.forceSinglePass===!1?(K.side=Cn,K.needsUpdate=!0,b.renderBufferDirect(Q,F,$,K,A,Le),K.side=Ss,K.needsUpdate=!0,b.renderBufferDirect(Q,F,$,K,A,Le),K.side=Kn):b.renderBufferDirect(Q,F,$,K,A,Le),A.onAfterRender(b,F,Q,$,K,Le)}function Tm(A){let F=0;for(const Q of A)Q.texture!==null&&F++;return F}function zo(A,F,Q){F.isScene!==!0&&(F=je);const $=_e.get(A),K=M.state.lights,Le=M.state.shadowsArray,He=K.state.version,Pe=se.getParameters(A,K.state,Le,F,Q,M.state.lightProbeGridArray),De=se.getProgramCacheKey(Pe);let We=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;const et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=R.get(A.envMap||$.environment,et),$.envMapRotation=$.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",tt),We=new Map,$.programs=We,$.programVariants=new Map);let lt=We.get(De);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===He)return bm(A,Pe),lt}else Pe.uniforms=se.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Pe),A.onBeforeCompile(Pe,b),lt=se.acquireProgram(Pe,De),We.set(De,lt),$.uniforms=Pe.uniforms;const Ge=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=ie.uniform),bm(A,Pe),$.needsLights=Vy(A),$.lightsStateVersion=He,$.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.lightProbe.value=K.state.probe,Ge.sunLights.value=K.state.sun,Ge.sunLightShadows.value=K.state.sunShadow,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.sunShadowMatrix.value=K.state.sunShadowMatrix,Ge.sunShadowCascade.value=K.state.sunShadowCascade,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Tm(M.state.lightProbeGridArray),$.currentProgram=lt,$.uniformsList=null,lt}function zy(A,F,Q,$,K){const Le=_e.get(A),He=Le.currentProgram.id+","+$+","+K;let Pe=Le.programVariants.get(He);return Pe===void 0?(Pe=zo(A,F,Q),Le.programVariants.set(He,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=$,Le.toneMapping=K),Pe}function Am(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Du.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function bm(A,F){const Q=_e.get(A);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Hy(A,F,Q,$,K){F.isScene!==!0&&(F=je),Oe.resetTextureUnits();const Le=F.fog,He=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,Pe=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ct.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,We=R.get($.envMap||He,De),et=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,lt=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,Yt=!!Q.morphAttributes.color;let At=ur;$.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(At=b.toneMapping);const wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,hn=wt!==void 0?wt.length:0,Ve=_e.get($),wn=M.state.lights;if(Me===!0&&(ge===!0||A!==Y)){const Ut=A===Y&&$.id===B;ie.setState($,A,Ut)}let vt=!1,Qr=!1;$.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==wn.state.version||K.isBatchedMesh&&Ve.batching===!1||!K.isBatchedMesh&&Ve.batching===!0||K.isBatchedMesh&&Ve.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ve.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ve.instancing===!1||!K.isInstancedMesh&&Ve.instancing===!0||K.isSkinnedMesh&&Ve.skinning===!1||!K.isSkinnedMesh&&Ve.skinning===!0||K.isInstancedMesh&&Ve.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ve.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ve.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ve.instancingMorph===!1&&K.morphTexture!==null||Ve.envMap!==We||$.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==lt||Ve.morphTargets!==Ge||Ve.morphNormals!==ut||Ve.morphColors!==Yt||Ve.morphTargetsCount!==hn||Ve.numLightProbeGrids!==Tm(M.state.lightProbeGridArray)?vt=!0:(Ve.outputColorSpace!==Pe||Ve.toneMapping!==At)&&(Qr=!0):(vt=!0,Ve.__version=$.version);let dn=Ve.currentProgram;(vt===!0||Qr===!0)&&(dn=Qr===!0?zy($,F,K,Pe,At):zo($,F,K),O&&$.isNodeMaterial&&O.onUpdateProgram($,dn,Ve));let gl=!1,gr=!1,jr=!1;const dt=dn.getUniforms(),sn=Ve.uniforms;if(ae.useProgram(dn.program)&&(gl=!0,gr=!0,jr=!0),$.id!==B&&(B=$.id,gr=!0),gl||Y!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",A.projectionMatrix),dt.setValue(U,"viewMatrix",A.matrixWorldInverse);const en=dt.map.cameraPosition;en!==void 0&&en.setValue(U,qe.setFromMatrixPosition(A.matrixWorld)),re.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,gr=!0,jr=!0)}if(Ve.needsLights&&(wn.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",wn.state.sunShadowMap,Oe),wn.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",wn.state.directionalShadowMap,Oe),wn.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",wn.state.spotShadowMap,Oe),wn.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",wn.state.pointShadowMap,Oe)),K.isSkinnedMesh){dt.setOptional(U,K,"bindMatrix"),dt.setOptional(U,K,"bindMatrixInverse");const Ut=K.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),dt.setValue(U,"boneTexture",Ut.boneTexture,Oe))}K.isBatchedMesh&&(dt.setOptional(U,K,"batchingTexture"),dt.setValue(U,"batchingTexture",K._matricesTexture,Oe),dt.setOptional(U,K,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",K._indirectTexture,Oe),dt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",K._colorsTexture,Oe));const xi=Q.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&te.update(K,Q,dn),(gr||Ve.receiveShadow!==K.receiveShadow)&&(Ve.receiveShadow=K.receiveShadow,dt.setValue(U,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=hR()),gr){if(dt.setValue(U,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&Gy(sn,jr),Le&&$.fog===!0&&he.refreshFogUniforms(sn,Le),he.refreshMaterialUniforms(sn,$,Ee,be,M.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Ut=S;let en=0;for(const Ji of M.state.lightProbeGridArray)Ji.texture!==null&&(Ut.textures[en]=Ji.texture,Ut.min[en]=Ji.boundingBox.min,Ut.max[en]=Ji.boundingBox.max,Ut.resolution[en]=Ji.resolution,en++);for(const Ji in Ut)Ut[Ji].length=en;sn.probesSH.value=Ut.textures,sn.probesMin.value=Ut.min,sn.probesMax.value=Ut.max,sn.probesResolution.value=Ut.resolution}Du.upload(U,Am(Ve),sn,Oe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Du.upload(U,Am(Ve),sn,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(U,"center",K.center),dt.setValue(U,"modelViewMatrix",K.modelViewMatrix),dt.setValue(U,"normalMatrix",K.normalMatrix),dt.setValue(U,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){const Ut=$.uniformsGroups;for(let en=0,Ji=Ut.length;en<Ji;en++){const Cm=Ut[en];q.update(Cm,dn),q.bind(Cm,dn)}}return dn}function Gy(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Vy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,F,Q){const $=_e.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),_e.get(A.texture).__webglTexture=F,_e.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const Q=_e.get(A);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Q=0){z=A,X=F,k=Q;let $=null,K=!1,Le=!1;if(A){const Pe=_e.get(A);if(Pe.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(U.FRAMEBUFFER,Pe.__webglFramebuffer),Z.copy(A.viewport),de.copy(A.scissor),Re=A.scissorTest,ae.viewport(Z),ae.scissor(de),ae.setScissorTest(Re),B=-1;return}else if(Pe.__webglFramebuffer===void 0)Oe.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Oe.rebindTextures(A,_e.get(A.texture).__webglTexture,_e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const et=A.depthTexture;if(Pe.__boundDepthTexture!==et){if(et!==null&&_e.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(A)}}const De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Le=!0);const We=_e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[F])?$=We[F][Q]:$=We[F],K=!0):A.samples>0&&Oe.useMultisampledRTT(A)===!1?$=_e.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[Q]:$=We,Z.copy(A.viewport),de.copy(A.scissor),Re=A.scissorTest}else Z.copy(Xe).multiplyScalar(Ee).floor(),de.copy(Je).multiplyScalar(Ee).floor(),Re=Ye;if(Q!==0&&($=V),ae.bindFramebuffer(U.FRAMEBUFFER,$)&&ae.drawBuffers(A,$),ae.viewport(Z),ae.scissor(de),ae.setScissorTest(Re),K){const Pe=_e.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,Q)}else if(Le){const Pe=F;for(let De=0;De<A.textures.length;De++){const We=_e.get(A.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,We.__webglTexture,Q,Pe)}}else if(A!==null&&Q!==0){const Pe=_e.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,Q)}B=-1};function Rm(A){const F=_e.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=re.textureFormatReadable(A.format),F.__typeReadable=re.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Q,$,K,Le,He,Pe=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De){ae.bindFramebuffer(U.FRAMEBUFFER,De);try{const We=A.textures[Pe],et=We.format,lt=We.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe);const Ge=Rm(We);if(Ge.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-$&&Q>=0&&Q<=A.height-K&&U.readPixels(F,Q,$,K,xe.convert(et),xe.convert(lt),Le)}finally{const We=z!==null?_e.get(z).__webglFramebuffer:null;ae.bindFramebuffer(U.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,F,Q,$,K,Le,He,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He],Array.isArray(De)&&(De=De[0])),De)if(F>=0&&F<=A.width-$&&Q>=0&&Q<=A.height-K){ae.bindFramebuffer(U.FRAMEBUFFER,De);const We=A.textures[Pe],et=We.format,lt=We.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe);const Ge=Rm(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Le.byteLength,U.STREAM_READ),U.readPixels(F,Q,$,K,xe.convert(et),xe.convert(lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Yt=z!==null?_e.get(z).__webglFramebuffer:null;ae.bindFramebuffer(U.FRAMEBUFFER,Yt);const At=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await j1(U,At,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Le),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ut),U.deleteSync(At),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Q=0){const $=Math.pow(2,-Q),K=Math.floor(A.image.width*$),Le=Math.floor(A.image.height*$),He=F!==null?F.x:0,Pe=F!==null?F.y:0;Oe.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,He,Pe,K,Le),ae.unbindTexture()},this.copyTextureToTexture=function(A,F,Q=null,$=null,K=0,Le=0){let He,Pe,De,We,et,lt,Ge,ut,Yt;const At=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(Q!==null)He=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,et=Q.min.y,lt=Q.isBox3?Q.min.z:0;else{const dt=Math.pow(2,-K);He=Math.floor(At.width*dt),Pe=Math.floor(At.height*dt),A.isDataArrayTexture?De=At.depth:A.isData3DTexture?De=Math.floor(At.depth*dt):De=1,We=0,et=0,lt=0}$!==null?(Ge=$.x,ut=$.y,Yt=$.z):(Ge=0,ut=0,Yt=0);const wt=xe.convert(F.format),hn=xe.convert(F.type);let Ve;F.isData3DTexture?(Oe.setTexture3D(F,0),Ve=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Oe.setTexture2DArray(F,0),Ve=U.TEXTURE_2D_ARRAY):(Oe.setTexture2D(F,0),Ve=U.TEXTURE_2D),ae.activeTexture(U.TEXTURE0),ae.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),ae.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ae.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=ae.getParameter(U.UNPACK_ROW_LENGTH),vt=ae.getParameter(U.UNPACK_IMAGE_HEIGHT),Qr=ae.getParameter(U.UNPACK_SKIP_PIXELS),dn=ae.getParameter(U.UNPACK_SKIP_ROWS),gl=ae.getParameter(U.UNPACK_SKIP_IMAGES);ae.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,We),ae.pixelStorei(U.UNPACK_SKIP_ROWS,et),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,lt);const gr=A.isDataArrayTexture||A.isData3DTexture,jr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const dt=_e.get(A),sn=_e.get(F),xi=_e.get(dt.__renderTarget),Ut=_e.get(sn.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,xi.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let en=0;en<De;en++)gr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.get(A).__webglTexture,K,lt+en),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,Le,Yt+en)),U.blitFramebuffer(We,et,We+He,et+Pe,Ge,ut,Ge+He,ut+Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||_e.has(A)){const dt=_e.get(A),sn=_e.get(F);ae.bindFramebuffer(U.READ_FRAMEBUFFER,I),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let xi=0;xi<De;xi++)gr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,K,lt+xi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,K),jr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,sn.__webglTexture,Le,Yt+xi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,sn.__webglTexture,Le),K!==0?U.blitFramebuffer(We,et,We+He,et+Pe,Ge,ut,Ge+He,ut+Pe,U.COLOR_BUFFER_BIT,U.NEAREST):jr?U.copyTexSubImage3D(Ve,Le,Ge,ut,Yt+xi,We,et,He,Pe):U.copyTexSubImage2D(Ve,Le,Ge,ut,We,et,He,Pe);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else jr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,De,wt,hn,At.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,De,wt,At.data):U.texSubImage3D(Ve,Le,Ge,ut,Yt,He,Pe,De,wt,hn,At):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Le,Ge,ut,He,Pe,wt,hn,At.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Le,Ge,ut,At.width,At.height,wt,At.data):U.texSubImage2D(U.TEXTURE_2D,Le,Ge,ut,He,Pe,wt,hn,At);ae.pixelStorei(U.UNPACK_ROW_LENGTH,wn),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Qr),ae.pixelStorei(U.UNPACK_SKIP_ROWS,dn),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,gl),Le===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ve),ae.unbindTexture()},this.initRenderTarget=function(A){_e.get(A).__webglFramebuffer===void 0&&Oe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Oe.setTextureCube(A,0):A.isData3DTexture?Oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Oe.setTexture2DArray(A,0):Oe.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){X=0,k=0,z=null,ae.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const ms=30,Yd=2.9,Ro=7,Ra=5.7,Ly=6,Tr=.55,qd=1.95,Ny=.75,Xg=.8,pR=6.4,mR=19,Yg=.22,Ei=[{from:0,helpers:0,giant:!1,caption:"RIDE!",yank:"YANK!",hopped:"YOINK!",goal:"Stay on the rug"},{from:6.4,helpers:2,giant:!1,caption:"HE BROUGHT FRIENDS!",yank:"TRIPLE YANK!",hopped:"TRIPLE YOINK!",goal:"Stay on: 3 butlers"},{from:12,helpers:5,giant:!1,caption:"BUTLER CONGA!",yank:"CONGA YANK!",hopped:"CONGA YOINK!",goal:"Stay on: 6 butlers"},{from:18,helpers:9,giant:!1,caption:"TOO MANY BUTLERS!",yank:"MEGA YANK!",hopped:"MEGA YOINK!",goal:"Stay on: 10 butlers"},{from:23.6,helpers:9,giant:!0,caption:"GIANT BUTLER!",yank:"GIGA YANK!",hopped:"GIGA YOINK!",goal:"Stay on: 1 giant"}],gR=n=>{let e=0;for(let t=0;t<Ei.length;t+=1)n>=Ei[t].from&&(e=t);return e},hc=29.2,vR=500,_R=500,Ca=8,dc=.28,qg=n=>Ca+dc*n,Pa=n=>Ca*n+dc/2*n*n,xR=n=>(-Ca+Math.sqrt(Ca*Ca+2*dc*n))/dc,bt=(n,e,t)=>Math.min(t,Math.max(e,n)),St=(n,e,t)=>n+(e-n)*t,$t=(n,e,t)=>{const i=bt((t-n)/(e-n),0,1);return i*i*(3-2*i)},ls=(n,e)=>1-Math.exp(-n*e);function ml(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const La=[{from:0,title:"Carpet Burn",thrown:"You met the floor. The floor won.",lasted:"You held on with your face, but you held on."},{from:300,title:"Human Doormat",thrown:"Everyone in the ballroom has now wiped their feet on you.",lasted:"You lasted the whole ride. Nobody is sure how."},{from:900,title:"Bath Mat Bandit",thrown:"Slippery when wet, and also when dry.",lasted:"Damp, dizzy and still on the rug."},{from:1800,title:"Shag Wrangler",thrown:"You had it by the tassels. Then it had you.",lasted:"The rug respects you. The butler does not."},{from:3200,title:"Loom Desperado",thrown:"A legend, briefly. The rug has moved on.",lasted:"Wanted in nine ballrooms for being too comfortable."},{from:5200,title:"Tassel Tycoon",thrown:"So many moons. So little rug.",lasted:"Pockets full of moon, seat full of splinters."},{from:8e3,title:"Rug Whisperer",thrown:"You whispered. The rug whispered back: bye.",lasted:"You whispered. The rug listened. The butler cried."}];function Iy(n){let e=0;for(let t=0;t<La.length;t+=1)n>=La[t].from&&(e=t);return e}function $g(n,e){const t=Iy(n),i=La[t],r=t+1<La.length?La[t+1]:null;return{title:i.title,reason:e?i.lasted:i.thrown,next:r?r.title:"",missing:r?r.from-n:0,toNext:r?(n-i.from)/(r.from-i.from):1}}function ii(n){return n.getContext("2d")}function ri(n,e,t=!0){const i=new Rw(n);return t&&(i.wrapS=ja,i.wrapT=ja),e&&(i.colorSpace=qn),i.anisotropy=8,i}function Co(n,e,t,i,r){const s=ml(r),o=Math.floor(e*t/90);for(let a=0;a<o;a+=1){const l=1+s()*3;n.fillStyle=s()<.5?`rgba(0,0,0,${s()*i})`:`rgba(255,255,255,${s()*i})`,n.fillRect(s()*e,s()*t,l,l)}}function kc(n,e){const i=n.canvas2d(256,256),r=ii(i);r.fillStyle="#777",r.fillRect(0,0,256,256);const s=256/e;for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=(o+a)%2===0;r.fillStyle=l?"#d8d8d8":"#3c3c3c",r.fillRect(o*s+s*.12,a*s+s*.12,s*.76,s*.76)}return Co(r,256,256,.25,e),ri(i,!1)}function ko(n,e,t){const r=n.canvas2d(256,256),s=ii(r);s.fillStyle="#808080",s.fillRect(0,0,256,256);const o=ml(e);for(let a=0;a<260;a+=1){const l=o()*256,u=o()*256,c=(.3+o())*t,f=o()<.5;for(const[h,d]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){const m=s.createRadialGradient(l+h,u+d,0,l+h,u+d,c);m.addColorStop(0,f?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),m.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(0,0,0,0)"),s.fillStyle=m,s.fillRect(l+h-c,u+d-c,c*2,c*2)}}return ri(r,!1)}function yR(n){const i=n.canvas2d(1024,1024),r=ii(i),s=n.canvas2d(1024,1024),o=ii(s);o.fillStyle="#c8c8c8",o.fillRect(0,0,1024,1024);const a=ml(12);for(let l=0;l<2;l+=1)for(let u=0;u<2;u+=1){const c=(l+u)%2===0;r.save(),r.beginPath(),r.rect(l*512,u*512,512,512),r.clip(),r.fillStyle=c?"#c79a63":"#4b2747",r.fillRect(l*512,u*512,512,512);for(let f=0;f<26;f+=1){let h=l*512+a()*512,d=u*512+a()*512;r.strokeStyle=c?`rgba(120,70,40,${.08+a()*.22})`:`rgba(190,130,170,${.05+a()*.17})`,r.lineWidth=1+a()*5,r.beginPath(),r.moveTo(h,d);for(let m=0;m<6;m+=1)h+=(a()-.3)*90,d+=(a()-.5)*90,r.lineTo(h,d);r.stroke()}r.strokeStyle=c?"rgba(255,225,170,0.5)":"rgba(255,190,240,0.16)",r.lineWidth=6,r.strokeRect(l*512+34,u*512+34,444,444),r.restore(),o.strokeStyle="#2a2a2a",o.lineWidth=10,o.strokeRect(l*512,u*512,512,512),r.strokeStyle="#241126",r.lineWidth=6,r.strokeRect(l*512,u*512,512,512)}return Co(r,1024,1024,.07,3),Co(o,1024,1024,.1,4),{map:ri(i,!0),bump:ri(s,!1)}}function SR(n){const i=n.canvas2d(1024,1024),r=ii(i),s=n.canvas2d(1024,1024),o=ii(s);r.fillStyle="#23515a",r.fillRect(0,0,1024,1024),o.fillStyle="#808080",o.fillRect(0,0,1024,1024);const a=(c,f,h,d)=>{c.fillStyle=d;for(const m of[-1,1])c.beginPath(),c.moveTo(f,h-46),c.bezierCurveTo(f+m*44,h-30,f+m*40,h+12,f,h+44),c.bezierCurveTo(f+m*14,h+8,f+m*16,h-14,f,h-46),c.fill(),c.beginPath(),c.arc(f+m*34,h+30,9,0,Math.PI*2),c.fill()};for(let c=0;c<9;c+=1)for(let f=0;f<9;f+=1){const h=(f+c%2*.5)*128;a(r,h,c*92,"rgba(110,190,180,0.30)"),a(o,h,c*92,"#b4b4b4")}const l=270,u=1024-l;r.fillStyle="#5b2f22",r.fillRect(0,u,1024,l),o.fillStyle="#8a8a8a",o.fillRect(0,u,1024,l);for(let c=0;c<4;c+=1){const f=c*256+26;r.fillStyle="#74402c",r.fillRect(f,u+44,204,l-100),r.strokeStyle="#d9a441",r.lineWidth=7,r.strokeRect(f,u+44,204,l-100),o.strokeStyle="#e8e8e8",o.lineWidth=12,o.strokeRect(f,u+44,204,l-100)}for(const c of[u,990])r.fillStyle="#d9a441",r.fillRect(0,c,1024,14),o.fillStyle="#ffffff",o.fillRect(0,c,1024,14);return Co(r,1024,1024,.08,7),{map:ri(i,!0),bump:ri(s,!1)}}function MR(n){const i=n.canvas2d(1024,2048),r=ii(i);r.scale(2,2),r.clearRect(0,0,512,1024);const s=54;r.fillStyle="#c21f3a",r.fillRect(0,s,512,1024-s*2);const o=(l,u,c)=>{r.strokeStyle=u,r.lineWidth=c,r.strokeRect(l,s+l,512-l*2,1024-(s+l)*2)};o(20,"#17284f",40),o(44,"#f6dca0",7),o(64,"#12776f",26),o(82,"#f6dca0",5),r.fillStyle="#ffd35c";for(let l=s+30;l<1024-s-10;l+=38)for(const u of[20,492])r.beginPath(),r.moveTo(u,l-12),r.lineTo(u+11,l),r.lineTo(u,l+12),r.lineTo(u-11,l),r.fill();for(let l=58;l<472;l+=40)for(const u of[s+20,1024-s-20])r.beginPath(),r.moveTo(l,u-11),r.lineTo(l+12,u),r.lineTo(l,u+11),r.lineTo(l-12,u),r.fill();const a=(l,u,c,f,h)=>{r.fillStyle=h;for(let m=0;m<9;m+=1){const y=(m+1)/9;r.fillRect(l-c*y,u-f*(1-m/9),c*2*y,f*2*(1-m/9))}};a(256,512,158,270,"#17284f"),a(256,512,134,236,"#f6dca0"),a(256,512,118,212,"#e2552b"),a(256,512,74,140,"#12776f"),a(256,512,36,74,"#ffd35c");for(const l of[-1,1])r.save(),r.translate(256,l>0?797:227),l<0&&r.rotate(Math.PI),r.fillStyle="#17284f",r.fillRect(-168,-84,336,168),r.strokeStyle="#f6dca0",r.lineWidth=7,r.strokeRect(-160,-76,320,152),pc(r,"RUG",0,-36,292,70,"#ffd35c"),pc(r,"RODEO",0,36,292,70,"#fff4d6"),r.restore();for(let l=s;l<1024-s;l+=4)r.fillStyle=l%8===0?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.05)",r.fillRect(0,l,512,2);r.clearRect(0,0,512,s),r.clearRect(0,1024-s,512,s),r.fillStyle="#ffe9b8";for(let l=0;l<32;l+=1)r.fillRect(l*16+3,0,10,s+4),r.fillRect(l*16+3,1024-s-4,10,s+4);return{map:ri(i,!0,!1),bump:kc(n,32)}}function pc(n,e,t,i,r,s,o){n.save(),n.font=`900 ${s}px 'Arial Black', Impact, system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle";const a=n.measureText(e),l=Math.max(1,a.actualBoundingBoxAscent+a.actualBoundingBoxDescent);n.translate(t,i),n.scale(r/Math.max(1,a.width),s*.86/l),n.fillStyle=o,n.fillText(e,0,(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2),n.restore()}function wR(n){const e=n.canvas2d(2048,372),t=ii(e);t.fillStyle="#b3152f",t.fillRect(0,0,2048,372),t.fillStyle="#17284f",t.fillRect(0,0,2048,30),t.fillRect(0,342,2048,30),t.fillStyle="#ffd35c",t.fillRect(0,30,2048,10),t.fillRect(0,332,2048,10);for(const[i,r]of[[-12,0],[12,0],[0,-12],[0,12],[10,14]])pc(t,"RUG RODEO",1024+i,186+r,1560,250,"#2a0f2b");pc(t,"RUG RODEO",1024,186,1560,250,"#ffe27a");for(const i of[118,1930]){t.fillStyle="#ffd35c",t.beginPath();for(let r=0;r<10;r+=1){const s=r/10*Math.PI*2-Math.PI/2,o=r%2===0?74:32;t.lineTo(i+Math.cos(s)*o,190+Math.sin(s)*o)}t.fill()}return Co(t,2048,372,.07,97),ri(e,!0,!1)}function ER(n){const e=n.canvas2d(256,256),t=ii(e),i=t.createRadialGradient(128,128,60,128,128,127);return i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.72,"rgba(255,255,255,0.75)"),i.addColorStop(.84,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),ri(e,!0,!1)}function TR(n){const t=n.canvas2d(256,256),i=ii(t);i.fillStyle="#f2c230",i.fillRect(0,0,256,256);for(let r=0;r<4;r+=1)i.fillStyle="rgba(20,60,150,0.55)",i.fillRect(r*64,0,26,256),i.fillRect(0,r*64,256,26),i.fillStyle="rgba(255,255,255,0.7)",i.fillRect(r*64+42,0,5,256),i.fillRect(0,r*64+42,256,5);return ri(t,!0)}function Mt(n,e,t,i){const s=n.canvas2d(256,256),o=ii(s);return o.fillStyle=e,o.fillRect(0,0,256,256),Co(o,256,256,t,i),ri(s,!0)}function AR(n){const e=n.canvas2d(256,512),t=ii(e),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#16245c"),i.addColorStop(1,"#5a6fc4"),t.fillStyle=i,t.fillRect(0,0,256,512);const r=ml(88);t.fillStyle="#fff";for(let s=0;s<50;s+=1)t.fillRect(r()*256,r()*380,2,2);t.fillStyle="#fff3c9",t.beginPath(),t.arc(170,130,42,0,Math.PI*2),t.fill(),t.fillStyle="#3a2116";for(const s of[0,80,164,246])t.fillRect(s,0,10,512);for(const s of[0,120,246,372,500])t.fillRect(0,s,256,10);return ri(e,!0,!1)}function bR(n){const e=n.canvas2d(128,128),t=ii(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.42)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),ri(e,!0,!1)}const su=15,RR=new Ue(2086495),CR=new Ue(16723773);function Dy(n,e){return(Math.imul(n*2+(e>0?1:0)+977,2654435761)>>>0)%97<48?RR:CR}function PR(n){const e=new Dt,t=su*2,i=new Ts([[0,.1],[.62,.1],[.66,.3],[Tr,.62],[Tr*.96,2],[Tr,3.4],[Tr*.95,4.6],[Tr*1.06,5.1],[Tr*.98,5.35],[.42,5.38],[.3,5.22],[0,5.18]].map(([M,v])=>new ce(M,v)),26),r=i.getAttribute("position"),s=new Float32Array(r.count*3);for(let M=0;M<r.count;M+=1){const v=r.getY(M),w=Math.atan2(r.getZ(M),r.getX(M));if(v>.5&&v<5.3){const b=1+Math.max(0,Math.sin(w*5))*.13*bt((v-1.4)/3,0,1);r.setX(M,r.getX(M)*b),r.setZ(M,r.getZ(M)*b)}const P=.62+Math.pow(v/5.4,3)*.75;s[M*3]=P,s[M*3+1]=P,s[M*3+2]=P}i.setAttribute("color",new pi(s,3)),i.computeVertexNormals();const o=ko(n,61,22),a=Mt(n,"#ffffff",.06,62),l=new an(i,new ot({map:a,vertexColors:!0,bumpMap:o,bumpScale:2,roughness:.36}),t),u=new Ts([[0,0],[.95,0],[1,.1],[.72,.18],[.7,.42],[.6,.42]].map(([M,v])=>new ce(M,v)),24),c=new an(u,new ot({map:Mt(n,"#e0a63c",.14,63),bumpMap:o,bumpScale:.6,metalness:.75,roughness:.32}),t),f=new Nn(.05,.05,.5,6);f.translate(0,5.4,0);const h=new an(f,new ot({map:Mt(n,"#2a1c16",.1,64),bumpMap:o,roughness:1}),t),d=new ft(.24,12,10),m=d.getAttribute("position");for(let M=0;M<m.count;M+=1){const v=m.getY(M);if(v>0){const w=1-v*2.6;m.setXYZ(M,m.getX(M)*w,v*3,m.getZ(M)*w)}}const y=new an(d,new ot({color:3346688,emissive:16754234,emissiveIntensity:3.2}),t),g=new an(new Jn(1,1),new ws({map:bR(n),transparent:!0,opacity:.34,blending:Za,depthWrite:!1,fog:!1}),t);for(const M of[l,c,h])M.castShadow=!0,M.receiveShadow=!0;for(const M of[l,c,h,y,g])M.frustumCulled=!1,e.add(M);const p=new Ct,_=new Ct,x=new Ct,S=new yt;x.rotation.x=-Math.PI/2;const E=(M,v)=>{const w=(v-(M.time-qd))/Ny;return w<=0?Math.sin(v*40)*.02*bt(1+w,0,1):w<1?w*w*w:1-Math.abs(Math.sin((w-1)*8))*.06*Math.exp(-(w-1)*4)};return{group:e,update(M,v,w,P){const b=Math.floor(M/Ro)-1;for(let C=0;C<t;C+=1){const O=Math.floor(C/2),V=b+((O-b)%su+su)%su,I=C%2===0?-1:1,G=P.find(Y=>Y.slot===V&&(Y.both||Y.side===I)),X=G?E(G,v):0,k=M-V*Ro;p.position.set(I*Ra,X*Tr,k),p.rotation.set(0,0,I*X*(Math.PI/2)),p.scale.setScalar(Ly/6),p.updateMatrix(),l.setMatrixAt(C,p.matrix),h.setMatrixAt(C,p.matrix),c.setMatrixAt(C,p.matrix);const z=1+Math.sin(w*13+C*2.1)*.12+Math.sin(w*21+C)*.08;_.position.set(0,5.78,0),_.scale.set(1,z*(1-X*.45),1),_.updateMatrix(),y.setMatrixAt(C,S.multiplyMatrices(p.matrix,_.matrix)),x.position.set(I*(Ra-X*3),.02,k),x.scale.set(5.5*z,5.5*z,1),x.updateMatrix(),g.setMatrixAt(C,x.matrix);const B=Dy(V,I);l.setColorAt(C,B),g.setColorAt(C,B)}for(const C of[l,c,h,y,g])C.instanceMatrix.needsUpdate=!0;l.instanceColor&&(l.instanceColor.needsUpdate=!0),g.instanceColor&&(g.instanceColor.needsUpdate=!0)}}}const LR=[8.6,13.4,16,19.6,21.7,24.9,27.2],NR=19,Kg=hc-.6;function IR(n){const e=ml(n),t=[];let i=e()<.5?-1:1;for(const u of LR){const c=Math.round(Pa(u)/Ro),f=c*Ro;t.push({slot:c,side:i,both:u>NR,at:f,time:xR(f),state:"standing"}),e()<.72&&(i=i===1?-1:1)}const r=[];let s=2.5,o=e()<.5?-1:1;for(;s<Kg;){const u=t.find(f=>Math.abs(f.time-s)<.62);if(u&&(s=u.time+.75),s>=Kg)break;const c=s/ms;r.push({time:s,side:o,power:St(2,4,c),state:"waiting"}),s+=St(3.1,1.55,c)*(.9+e()*.25),e()<.68&&(o=o===1?-1:1)}const a=[];let l=e()<.5?0:Math.PI;for(let u=1.7;u<hc-.5;u+=St(.86,.42,u/ms)){l+=St(.5,.6,u/ms)*(.8+e()*.5);const c=t.find(h=>Math.abs(h.time-u)<.75);if(c&&(c.both||Math.abs(c.time-u)<.36))continue;const f=c?-c.side*(1.5+e()*.7):Math.sin(l)*(Yd-.65);a.push({at:Pa(u),x:f,gold:!1,giant:!1,state:"hanging"})}for(const u of t)for(const c of u.both?[-1.6,0,1.6]:[u.side*(.5+e()*.6)])a.push({at:u.at,x:c,gold:!0,giant:!1,state:"hanging"});return a.push({at:Pa(hc),x:0,gold:!0,giant:!0,state:"hanging"}),a.sort((u,c)=>u.at-c.at),{moons:a,falls:t,yanks:r}}function Uy(n){if(n.both)return{from:-Ra,to:Ra};const e=n.side*Ra,t=e-n.side*Ly;return{from:Math.min(e,t),to:Math.max(e,t)}}const as=7.6,zi=9.5,En=Ro*2,Xf=8;function DR(n){const e=new Dt,t=En*Xf,i=En*1.5-t/2,r=yR(n);r.map.repeat.set(as*2/3.5,t/3.5),r.bump.repeat.copy(r.map.repeat);const s=new Gt(new Jn(as*2,t),new ot({map:r.map,bumpMap:r.bump,bumpScale:1.2,roughness:.34,metalness:.05}));s.rotation.x=-Math.PI/2,s.position.z=i,s.receiveShadow=!0,e.add(s);const o=new Dt;e.add(o);const a=new Ct,l=(X,k,z,B=!1)=>{const Y=new an(X,k,Xf*z.length);let Z=0;for(let de=0;de<Xf;de+=1)for(const Re of z)a.position.set(Re.x,Re.y,Re.z+En-de*En),a.rotation.set(0,Re.turn??0,0),a.updateMatrix(),Y.setMatrixAt(Z,a.matrix),Z+=1;return Y.receiveShadow=!0,Y.castShadow=B,Y.frustumCulled=!1,o.add(Y),Y},u=(X,k,z)=>[{x:-as+X,y:k,z,turn:Math.PI/2},{x:as-X,y:k,z,turn:-Math.PI/2}],c=SR(n);l(new Jn(En,zi),new ot({map:c.map,bumpMap:c.bump,bumpScale:2,roughness:.78}),u(0,zi/2,0));const f=ko(n,5,16),h=new ot({map:Mt(n,"#efe0c4",.12,21),bumpMap:f,bumpScale:1,roughness:.6}),d=new ot({map:Mt(n,"#e0a63c",.14,22),bumpMap:f,bumpScale:.6,roughness:.32,metalness:.75}),m=[...u(.25,0,-En/2),...u(.25,0,0)],y=new Nn(.42,.5,zi-1.4,18);y.translate(0,zi/2,0),l(y,h,m,!1);const g=new Ts([[.02,0],[.78,0],[.78,.35],[.6,.5],[.66,.62],[.5,.78]].map(([X,k])=>new ce(X,k)),18);l(g,d,m);const p=new Ts([[.44,0],[.62,.2],[.55,.32],[.9,.75],[.9,.95]].map(([X,k])=>new ce(X,k)),18);p.translate(0,zi-1.05,0),l(p,d,m),l(new ni(En,.6,.7),d,u(.2,zi-.2,0));const _=AR(n),x=new ot({map:_,emissiveMap:_,emissive:16777215,emissiveIntensity:.55,roughness:.25,bumpMap:f,bumpScale:.2});l(new Jn(2.4,4.4),x,[...u(.03,5.2,-En/4),...u(.03,5.2,En/4)]);const S=new Jn(.95,5.1,18,1),E=S.getAttribute("position");for(let X=0;X<E.count;X+=1)E.setZ(X,.16+Math.sin(E.getX(X)*26)*.09);S.computeVertexNormals();const M=new ot({map:Mt(n,"#8f1d3c",.12,23),bumpMap:f,bumpScale:.5,roughness:.85,side:Kn}),v=[];for(const X of[-En/4,En/4])for(const k of[-1.35,1.35])v.push(...u(.04,5.1,X+k));l(S,M,v);const w=Mt(n,"#3a2238",.1,24),P=new Gt(new Jn(as*2,t),new ot({map:w,bumpMap:f,bumpScale:1,roughness:.9}));P.rotation.x=Math.PI/2,P.position.set(0,zi,i),e.add(P),l(new ni(as*2,.45,.5),h,[{x:0,y:zi-.2,z:0},{x:0,y:zi-.2,z:-En/2}]);const b=new Ao(1.25,.09,10,36);b.rotateX(Math.PI/2);const C=[{x:0,y:7.9,z:-En/4}];l(b,d,C);const O=new Nn(.035,.035,1.8,6);O.translate(0,.9,0),l(O,d,C);const V=[];for(let X=0;X<10;X+=1){const k=X/10*Math.PI*2;V.push({x:Math.cos(k)*1.25,y:8.12,z:Math.sin(k)*1.25-En/4})}const I=new ft(.11,8,8);I.scale(1,1.7,1);const G=new ot({color:4465152,emissive:16762219,emissiveIntensity:3});return l(I,G,V),{group:e,update(X,k){o.position.z=X%En,r.map.offset.y=X/3.5%1,r.bump.offset.y=r.map.offset.y,G.emissiveIntensity=3+Math.sin(k*11)*.3}}}const ou=30,Fy=2.55,Oy=3.75,ky=4.7,UR=4.6,FR=.45,OR=360,kR=new Ue(16773583),BR=new Ue(16758047);function zR(n){const e=new Dt,t=new cy;t.absarc(0,0,.62,Math.PI*.32,Math.PI*1.68,!1),t.absarc(.3,0,.545,Math.PI*1.55,Math.PI*.45,!0);const i=new pm(t,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:20});i.translate(.1,0,-.05);const r=ko(n,71,30),s=new an(i,new ot({map:Mt(n,"#ffffff",.06,72),bumpMap:r,bumpScale:3,roughness:.8,emissive:16762992,emissiveIntensity:.28}),ou),o=new ft(.055,8,8);o.translate(-.24,.14,.1);const a=new an(o,new ot({map:Mt(n,"#2a1530",.05,73),roughness:.4}),ou),l=new Nn(.018,.018,1,5);l.translate(0,.5,0);const u=new an(l,new ot({map:Mt(n,"#fff6e0",.05,74),roughness:.9}),ou);for(const h of[s,a,u])h.castShadow=h!==u,h.frustumCulled=!1,e.add(h);const c=new Ct,f=new Ct;return{group:e,update(h,d,m){let y=0;for(const g of m){if(y>=ou)break;const p=h-g.at;if(p>2.4||p<-72||g.state==="grabbed")continue;const _=Math.sin(d*2.2+g.at)*.16,x=g.giant?ky:g.gold?Oy:Fy,S=(g.giant?UR:(g.gold?1.3:1.05)*(1+FR*g.at/OR))*bt((2.4-p)/1.6,.001,1);c.position.set(g.x+_*.5,x,p),c.rotation.set(0,Math.sin(d*1.4+g.at*2)*(g.giant?.15:.5),_+.2),c.scale.setScalar(S),c.updateMatrix(),s.setMatrixAt(y,c.matrix),a.setMatrixAt(y,c.matrix),s.setColorAt(y,g.gold?BR:kR),f.position.set(g.x+_*.5,x+.6*S,p),f.rotation.set(0,0,_*.1),f.scale.set(g.giant?4:1,Math.max(.1,zi-x-.6*S),g.giant?4:1),f.updateMatrix(),u.setMatrixAt(y,f.matrix),y+=1}for(const g of[s,a,u])g.count=y,g.instanceMatrix.needsUpdate=!0;s.instanceColor&&(s.instanceColor.needsUpdate=!0)}}}const wr="#fff4d6",Er="#2a0f2b",au="#ffd23f",Vs="Rubik, ui-rounded, 'Arial Black', system-ui, sans-serif";class HR{constructor(e){this.kit=e,this.shout=null,this.speech=null,this.floaters=[],this.used=[],this.clock=0,this.leaned=0,this.hopped=!1}reset(){this.shout=null,this.speech=null,this.floaters.length=0,this.leaned=0,this.hopped=!1}clear(){var t;const e=this.kit.hud.canvas;(t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)}say(e,t=1.3){this.speech={text:e,age:0,life:t}}yell(e,t=wr,i=.9,r=0){this.shout&&r<this.shout.weight&&this.shout.age<this.shout.life||(this.shout={text:e,colour:t,age:0,life:i,weight:r})}points(e,t,i){this.floaters.length>4&&this.floaters.shift(),this.floaters.push({text:e,colour:i?au:wr,x:t.x,y:t.y,age:0})}draw(e,t){const i=this.kit.hud.canvas,r=i.getContext("2d");if(!r)return;r.clearRect(0,0,i.width,i.height),this.clock+=e,this.used.length=0;const s=this.kit.hud.layout(),o=s.free,a={left:o.left+10,top:o.top+8,right:o.right-10,bottom:o.bottom-8},l=a.right-a.left,u=a.bottom-a.top;if(l<120||u<60)return;r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";const c=Math.round(bt(Math.min(l*.1,u*.17),24,76)),f=Math.round(bt(c*.45,17,30));t.riding&&Math.abs(t.lean)>.25&&t.time>.8&&(this.leaned+=e),t.height>0&&(this.hopped=!0),this.drawShout(r,e,a,c),t.riding&&(this.drawLeanWarning(r,a,c,t),t.time<7&&!(this.leaned>1&&this.hopped)&&this.drawHelp(r,a,f,t,s)),this.drawSpeech(r,e,a,f,t.puller),this.drawFloaters(r,e,a,f)}claim(e,t,i,r,s){const o={left:t,top:i,right:t+r,bottom:i+s};if(o.left<e.left||o.right>e.right||o.top<e.top||o.bottom>e.bottom)return!1;for(const a of this.used)if(o.left<a.right&&o.right>a.left&&o.top<a.bottom&&o.bottom>a.top)return!1;return this.used.push(o),!0}lettering(e,t,i,r,s,o){e.font=`900 ${s}px ${Vs}`,e.lineWidth=Math.max(4,s*.2),e.strokeStyle=Er,e.strokeText(t,i,r),e.fillStyle=o,e.fillText(t,i,r)}drawShout(e,t,i,r){const s=this.shout;if(!s)return;if(s.age+=t,s.age>s.life){this.shout=null;return}let o=s.weight>1?Math.round(r*1.35):r;e.font=`900 ${o}px ${Vs}`;const a=e.measureText(s.text).width,l=(i.right-i.left)*.9;a>l&&(o=Math.floor(o*l/a));const u=Math.min(a,l)+o*.3,c=(i.left+i.right)/2,f=i.top+o*.72;if(!this.claim(i,c-u/2,f-o*.7,u,o*1.4))return;const d=this.kit.reducedMotion?1:1+.12*Math.exp(-s.age*14)*Math.cos(s.age*30);e.save(),e.globalAlpha=bt((s.life-s.age)*5,0,1),e.translate(c,f),e.scale(Math.min(1.06,d),Math.min(1.06,d)),this.lettering(e,s.text,0,0,o,s.colour),e.restore()}keycap(e,t,i,r,s,o){const a=s*1.7,l=o?4:0;e.fillStyle=Er,e.beginPath(),e.roundRect(t-r/2,i-a/2+5,r,a,9),e.fill(),e.fillStyle=o?au:wr,e.beginPath(),e.roundRect(t-r/2,i-a/2+l,r,a-3,9),e.fill()}arrow(e,t,i,r,s,o){e.beginPath(),e.moveTo(t+s*r*.55,i),e.lineTo(t-s*r*.35,i-r*.55),e.lineTo(t-s*r*.35,i+r*.55),e.closePath(),e.fillStyle=o,e.fill()}drawHelp(e,t,i,r,s){const o=s.touch||r.device==="touch",a=i,l=a*1.8;e.font=`900 ${a}px ${Vs}`;const u=e.measureText("LEAN").width,c=l*2+u+a*1.6,f=o?"HOP":r.device==="gamepad"?"A":"SPACE",h=e.measureText(f).width+a*1.2,d=o?0:h+a*.5+e.measureText("HOP").width,m=a*2,y=!o&&c+m+d<t.right-t.left,g=y?c+m+d:Math.max(c,d),p=a*2.3*(y||o?1:2)+(o?a*1.5:0),_=s.shape==="short"?t.left+g/2+14:(t.left+t.right)/2,x=t.bottom-p;if(!this.claim(t,_-g/2-14,x,g+28,p))return;e.fillStyle="rgba(42, 15, 43, 0.72)",e.beginPath(),e.roundRect(_-g/2-14,x,g+28,p,14),e.fill();const S=this.kit.reducedMotion?0:Math.sin(this.clock*5)>0?1:-1;let E=y?_-g/2+c/2:_,M=x+a*1.15;if(o){const v=this.kit.reducedMotion?0:Math.sin(this.clock*4)*(u*.5+a*.6);this.arrow(e,E-c/2+l/2,M,a,-1,wr),this.arrow(e,E+c/2-l/2,M,a,1,wr),e.fillStyle=au,e.beginPath(),e.arc(E+v,M+a*1.5,a*.5,0,Math.PI*2),e.fill()}else this.keycap(e,E-c/2+l/2,M,l,a,S<0),this.keycap(e,E+c/2-l/2,M,l,a,S>0),this.arrow(e,E-c/2+l/2,M,a*.9,-1,Er),this.arrow(e,E+c/2-l/2,M,a*.9,1,Er);this.lettering(e,"LEAN",E,M,a,wr),!o&&(y?E=_+g/2-d/2:M+=a*2.3,this.keycap(e,E-d/2+h/2,M,h,a,!1),e.font=`900 ${a}px ${Vs}`,e.fillStyle=Er,e.fillText(f,E-d/2+h/2,M),e.textAlign="right",this.lettering(e,"HOP",E+d/2,M,a,wr),e.textAlign="center")}drawLeanWarning(e,t,i,r){const s=Math.abs(r.lean),o=r.charge>0&&r.height<=0;if(s<.62&&!o)return;const a=s>=.62,l=a?-Math.sign(r.lean):r.pullSide,u=i*(a?1.05:.6+r.charge*.3),c=u*2.1,f=l<0?t.left+c*.6:t.right-c*.6,h=t.top+(t.bottom-t.top)*.56;if(!this.claim(t,f-c/2,h-u*.75,c,u*1.5))return;const d=this.kit.reducedMotion?0:Math.sin(this.clock*16)*u*.08;for(let m=0;m<2;m+=1){const y=f+l*(m-.5)*u*.8+l*d;e.lineWidth=u*.16,e.strokeStyle=Er,this.arrow(e,y,h,u*.85,l,a?"#ff5a3c":au),e.stroke(),e.fill()}}drawSpeech(e,t,i,r,s){const o=this.speech;if(!o)return;if(o.age+=t,o.age>o.life){this.speech=null;return}e.font=`900 ${r}px ${Vs}`;const a=e.measureText(o.text).width+r*1.4,l=r*1.9,u=bt(s.x,i.left+a/2,i.right-a/2),c=bt(s.y-l*.9,i.top+l/2,i.bottom-l);if(!this.claim(i,u-a/2,c-l/2,a,l))return;e.fillStyle=wr,e.strokeStyle=Er,e.lineWidth=4;const f=bt(s.x,u-a/2+18,u+a/2-18);e.beginPath(),e.roundRect(u-a/2,c-l/2,a,l,l*.4),e.stroke(),e.fill(),e.beginPath(),e.moveTo(f-9,c+l/2-2),e.lineTo(f+2,c+l/2+11),e.lineTo(f+10,c+l/2-2),e.fill(),e.fillStyle=Er,e.fillText(o.text,u,c)}drawFloaters(e,t,i,r){for(let s=this.floaters.length-1;s>=0;s-=1){const o=this.floaters[s];if(o.age+=t,o.age>.8){this.floaters.splice(s,1);continue}e.font=`900 ${r}px ${Vs}`;const a=e.measureText(o.text).width+r*.4,l=bt(o.x,i.left+a/2,i.right-a/2),u=bt(o.y-o.age*r*2.6,i.top+r,i.bottom-r);this.claim(i,l-a/2,u-r*.65,a,r*1.3)&&(e.globalAlpha=bt((.8-o.age)*5,0,1),this.lettering(e,o.text,l,u,r,o.colour),e.globalAlpha=1)}}}const GR=.45,Zg=8,VR=2.9,WR=.16,XR=100,YR=50,qR=10;class Yf{constructor(e){this.time=0,this.distance=0,this.speed=qg(0),this.x=0,this.lean=0,this.leanSpeed=0,this.height=0,this.grip=1,this.act=0,this.combo=0,this.bestCombo=0,this.moons=0,this.tricks=0,this.over="riding",this.pullSide=0,this.pullCharge=0,this.events=[],this.points=0,this.slideSpeed=0,this.hopSpeed=0,this.airborne=!1,this.rested=0,this.asked=0,this.slipping=!1,this.asleep=0,this.lastHit="slipped",this.course=IR(e)}get score(){return Math.floor(this.points+this.time*qR)}get progress(){return bt(this.time/ms,0,1)}get flying(){return this.airborne}get multiplier(){return Math.min(5,1+Math.floor(this.combo/3))}step(e,t,i){if(this.events.length=0,this.over!=="riding")return;const r=Math.max(1,Math.ceil(e/.012));for(let s=0;s<r&&this.over==="riding";s+=1)this.advance(e/r,bt(t,-1,1),i&&s===0)}advance(e,t,i){this.time=Math.min(ms,this.time+e);const r=this.progress,s=this.distance;this.distance=Pa(this.time),this.speed=qg(this.time);const o=gR(this.time);o!==this.act&&(this.act=o,this.events.push({kind:"act",act:o})),this.asleep=Math.abs(t)>.05||i?0:this.asleep+e,this.hopping(e,i),this.balance(e,t,r),this.pulls(),this.candles(),this.grabbing(s),this.holding(e,r),this.over==="riding"&&this.time>=ms&&(this.points+=_R,this.over="lasted",this.events.push({kind:"lasted"}))}hopping(e,t){if(this.rested+=e,this.asked=t?WR:this.asked-e,!this.airborne){if(this.asked<=0||this.rested<.12)return;this.asked=0,this.airborne=!0,this.hopSpeed=pR,this.events.push({kind:"hop"})}this.height+=this.hopSpeed*e,this.hopSpeed-=mR*e,!(this.height>0)&&(this.height=0,this.airborne=!1,this.rested=0,this.leanSpeed+=(this.lean>=0?1:-1)*(.35+Math.abs(this.lean)*1.5),this.events.push({kind:"land"}))}balance(e,t,i){if(this.airborne)this.leanSpeed+=(t*Zg*.45-this.leanSpeed*1.5)*e;else{const r=St(2.4,5,i)*this.lean*(Math.abs(this.lean)/GR-1),s=this.time,o=St(.6,2.2,i)*(Math.sin(s*4.1)*.6+Math.sin(s*6.7+1.3)*.4),a=t*this.lean<0?1.3:1;this.leanSpeed+=(r+o+t*Zg*a-this.leanSpeed*VR)*e}this.lean+=this.leanSpeed*e,Math.abs(this.lean)>1&&(this.lean=Math.sign(this.lean),this.leanSpeed=0),this.slideSpeed+=(this.lean*6-this.slideSpeed)*(1-Math.exp(-9*e)),this.x=bt(this.x+this.slideSpeed*e,-Yd,Yd)}pulls(){this.pullSide=0,this.pullCharge=0;for(const e of this.course.yanks){if(e.state==="done")continue;if(e.state==="waiting"&&this.time>=e.time-Xg&&(e.state="windup",this.events.push({kind:"windup",side:e.side})),e.state!=="windup"||(this.pullSide=e.side,this.pullCharge=bt(1-(e.time-this.time)/Xg,0,1),this.time<e.time))break;e.state="done";const t=this.airborne,i=XR*(this.act+1);t?(this.points+=i,this.tricks+=1):(this.leanSpeed-=e.side*e.power,this.slideSpeed+=e.side*e.power*1.4,this.lastHit="slipped"),this.events.push({kind:"yank",side:e.side,power:e.power,dodged:t,points:i});break}}candles(){for(const e of this.course.falls){if(e.state==="passed"||(e.state==="standing"&&this.time>=e.time-qd&&(e.state="falling",this.events.push({kind:"crack",slot:e.slot,side:e.side,both:e.both})),e.state==="falling"&&this.time>=e.time-qd+Ny&&(e.state="down",this.events.push({kind:"slam",slot:e.slot,side:e.side,both:e.both})),e.state!=="down"||this.time<e.time))continue;e.state="passed";const t=Uy(e);if(!(this.x<t.from-.35||this.x>t.to+.35)){if(this.airborne&&this.height>Yg){this.points+=YR,this.events.push({kind:"cleared"});continue}this.leanSpeed+=(this.lean>=0?1:-1)*2.6,this.grip-=e.both?.45:.26,this.lastHit="bonked",this.events.push({kind:"bonk"})}}}grabbing(e){for(const t of this.course.moons){if(t.at>this.distance)break;if(t.state!=="hanging"||t.at<=e-.01)continue;if((t.giant||Math.abs(this.x+this.lean*.5-t.x)<1.15)&&(!t.gold||this.height>Yg)){t.state="grabbed",this.combo+=1,this.bestCombo=Math.max(this.bestCombo,this.combo),this.moons+=1;const r=t.giant?vR:50*this.multiplier*(t.gold?3:1);this.points+=r,this.events.push({kind:"grab",x:t.x,gold:t.gold,giant:t.giant,points:r,combo:this.combo})}else t.state="missed",t.gold||(this.combo=0)}}holding(e,t){const i=Math.abs(this.lean),r=St(.36,.76,t)*(this.time<5?.6:1);i>.97?this.grip-=r*e:i>.8?this.grip-=r*.45*e:i<.5&&(this.grip=Math.min(1,this.grip+.15*e)),this.asleep>4&&(this.grip-=.32*e),i>.88&&!this.slipping&&(this.slipping=!0,this.events.push({kind:"slip",side:Math.sign(this.lean)})),i<.5&&this.slipping&&(this.slipping=!1,this.events.push({kind:"saved"})),!(this.grip>0)&&(this.grip=0,this.over="thrown",this.events.push({kind:"thrown",side:this.lean>=0?1:-1,why:this.lastHit}))}}const fi=-3.4,Jg=2.3,Qg=2.7,qf=14,$f=44;class $R{constructor(e){this.pose={time:0,buck:.2,lean:0,humpAt:9,hump:0,drag:0,hold:1,bumps:[]};const t=MR(e);t.bump.repeat.set(4,8),this.geometry=new Jn(Qg,Jg-fi,qf,$f),this.mesh=new Gt(this.geometry,new ot({map:t.map,bumpMap:t.bump,bumpScale:1.4,roughness:.92,side:Kn,alphaTest:.5})),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.update()}shiftAt(e){const t=this.pose,i=$t(1.2,fi,e);return t.drag*i*i+Math.sin(e*1.7+t.time*7)*t.buck*.16}heightAt(e,t){const i=this.pose,r=.5*Math.exp(-Math.pow((t-.15)/.8,2))*(1-.12*e*e),s=.35+.65*Math.min(1,Math.abs(t)/2),o=i.buck*(.5+.5*Math.sin(t*2.3+i.time*10))*s,a=Math.abs(Math.sin(i.time*5))*i.buck*.5,l=i.hump*Math.exp(-Math.pow((t-i.humpAt)/.5,2));let u=0;for(const h of i.bumps){const d=$t(h.from-.5,h.from+.2,e)*$t(h.to+.5,h.to-.2,e);u=Math.max(u,d*Tr*2.15*Math.exp(-Math.pow((t-h.z)/.85,2)))}const c=$t(-1.5,fi,t)*i.hold,f=-e*i.lean*.17;return Math.max(.035,.07+r+o+a+l+u+c+f)}update(){const e=this.geometry.getAttribute("position");let t=0;for(let i=0;i<=$f;i+=1){const r=fi+(Jg-fi)*i/$f,s=1-.28*$t(-1.4,fi,r)*Math.min(1,this.pose.hold),o=this.shiftAt(r);for(let a=0;a<=qf;a+=1){const l=(a/qf-.5)*Qg;e.setXYZ(t,l*s+o,this.heightAt(l,r),r),t+=1}}e.needsUpdate=!0,this.geometry.computeVertexNormals()}}const ki=n=>196*Math.pow(2,n/12),KR=[0,4,7,4,9,7,4,2,0,4,7,12,9,null,7,null,5,9,12,9,14,12,9,5,7,4,2,4,0,null,0,null],ZR=[0,7,0,7,0,7,0,4,5,0,5,0,7,2,0,7];function JR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,i.connect(t);const r=e.createGain();r.gain.value=.5,r.connect(i);const s=e.createGain();s.gain.value=.9,s.connect(i);const o=e.createBuffer(1,e.sampleRate,e.sampleRate),a=o.getChannelData(0);for(let x=0;x<a.length;x+=1)a[x]=Math.random()*2-1;const l=(x,S,E,M,v)=>{const w=e.createGain();return w.gain.setValueAtTime(1e-4,x),w.gain.exponentialRampToValueAtTime(Math.max(2e-4,M),x+S),w.gain.exponentialRampToValueAtTime(1e-4,x+E),w.connect(v),w},u=(x,S,E,M,v,w,P=s)=>{const b=e.createOscillator();b.type=x,b.frequency.setValueAtTime(S,M),b.frequency.exponentialRampToValueAtTime(Math.max(20,E),M+v),b.connect(l(M,.008,v,w,P)),b.start(M),b.stop(M+v+.02)},c=(x,S,E,M,v,w,P=s)=>{const b=e.createBufferSource();b.buffer=o,b.loop=!0;const C=e.createBiquadFilter();C.type=x,C.Q.value=1.2,C.frequency.setValueAtTime(S,M),C.frequency.exponentialRampToValueAtTime(E,M+v),b.connect(C).connect(l(M,.006,v,w,P)),b.start(M,Math.random()*.5),b.stop(M+v+.02)},f=(x,S,E,M,v)=>{const w=e.createOscillator();w.type="sawtooth",x.forEach((b,C)=>{const O=S+E*C/Math.max(1,x.length-1);C===0?w.frequency.setValueAtTime(b,O):w.frequency.exponentialRampToValueAtTime(b,O)});const P=l(S,.03,E,M,s);for(const b of v){const C=e.createBiquadFilter();C.type="bandpass",C.frequency.setValueAtTime(b*.7,S),C.frequency.linearRampToValueAtTime(b,S+E*.4),C.Q.value=5,w.connect(C).connect(P)}w.start(S),w.stop(S+E+.02)},h=(x,S,E)=>{u("triangle",x*1.01,x,S,.22,E,r),u("square",x*2,x*2,S,.07,E*.3,r)};let d=0,m=0;const y=x=>ki(x+m);let g=0;const p=(x,S,E,M)=>{const v=d%32;if(v%2===0){const P=ZR[v/2%16];u("triangle",y(P-24)*1.03,y(P-24),x,S*.8,.5,r),c("lowpass",160,60,x,.09,M?.7:.25,r)}else{c("bandpass",2400,1700,x,.05,M?.32:.1,r);for(const P of[4,7,12])u("sawtooth",y(P),y(P),x,.06,.05,r);M&&m>=2&&u("square",v%4===1?845:640,v%4===1?840:635,x,.08,.07,r)}M&&m>=4&&v%4===0&&u("sine",95,34,x,.24,.8,r);const w=KR[v];w!==null&&h(y(w+12),x,M?.24:.12),M&&E>.5&&w!==null&&h(y(w+24),x+S*.25,.1),M&&E>.75&&v%4===3&&c("highpass",5e3,7e3,x+S*.25,.04,.2,r)};let _=0;return{update(x,S,E){m=S?E:0;const M=e.currentTime;g<M&&(g=M+.05);const v=60/(S?132+x*68:104)/2;for(;g<M+.14;)p(g,v,x,S),g+=v,d+=1},play(x,S=0){const E=e.currentTime+.005;switch(x){case"go":_=0,d=0,f([330,300,620,560],E,.55,.9,[700,1900]);break;case"act":[0,0,7,12].forEach((M,v)=>{for(const w of[0,4])u("sawtooth",y(M+w),y(M+w),E+[0,.09,.18,.3][v],v===3?.4:.1,.16)}),f([260,420,380],E+.1,.5,.7,[600,1300]),c("highpass",4e3,8e3,E+.3,.35,.25);break;case"giant":u("sine",90,24,E,.8,1),c("lowpass",900,60,E,.6,1),f([70,95,80,60],E+.15,1,1,[300,700]);break;case"rank":[12,16,19,24].forEach((M,v)=>u("triangle",y(M),y(M),E+v*.06,.2,.22));break;case"grab":case"gold":{_=Math.min(14,S);const M=ki(12+[0,2,4,7,9][_%5]+12*Math.floor(_/5));(x==="gold"?[1,1.25,1.5,2,2.5]:[1,1.5]).forEach((w,P)=>u("triangle",M*w,M*w,E+P*.05,.28,.32)),c("highpass",3e3,6e3,E,.12,.25);break}case"windup":f([110,125,170,240],E,.78,.55,[420,1100]),u("sine",90,260,E,.78,.16);break;case"yank":for(let M=0;M<S;M+=1)f([300-M*45,480-M*60,240-M*30],E+.03+M*.035,.3,.26,[500+M*90,1200]);c("bandpass",500,3600,E,.2,.9),u("square",320,70,E,.2,.3),f([420,700,360],E+.04,.34,.5,[800,1500]);break;case"trick":c("bandpass",900,5200,E,.18,.7),[0,4,7,12,16].forEach((M,v)=>u("square",ki(M+12+S),ki(M+12+S),E+.06+v*.055,.14,.14));for(let M=0;M<S*2;M+=1)u("sine",210-M*12,70,E+.24+M*.055,.1,.4);break;case"hop":u("sine",210,620,E,.24,.4),f([360,520,480],E,.3,.6,[650,2e3]);break;case"land":u("sine",170,60,E,.14,.6),c("lowpass",900,200,E,.12,.4);break;case"crack":c("highpass",1500,4e3,E,.07,.8),c("highpass",1200,3e3,E+.11,.06,.6),u("sawtooth",700,120,E+.12,.65,.16);break;case"slam":u("sine",120,32,E,.5,1),c("lowpass",1400,90,E,.4,.9);break;case"bonk":u("square",520,180,E,.16,.4),u("sine",260,60,E,.3,.8),f([500,380],E+.06,.26,.6,[500,900]);break;case"slip":f([620,760,640,780,600],E,.62,.5,[900,2300]);break;case"saved":u("triangle",500,900,E,.14,.22);break;case"thrown":u("sine",1500,170,E,.95,.4),f([700,900,520,260],E,.95,.7,[850,1700]);break;case"splat":c("lowpass",1800,120,E,.3,1),u("sine",150,38,E,.35,1),[0,-1,-2,-3].forEach((M,v)=>u("sawtooth",ki(M-5),ki(M-5)*(v===3?.9:1),E+.32+v*.24,v===3?.7:.22,.2));break;case"laugh":for(let M=0;M<6;M+=1)f([300-M*16,210-M*10],E+M*.14,.12,.6,[700,1200]);break;case"win":[0,4,7,12,7,12,16].forEach((M,v)=>{u("square",ki(M+12),ki(M+12),E+v*.1,v===6?.7:.16,.18),u("triangle",ki(M),ki(M),E+v*.1,.3,.3)}),f([330,300,700,640,660],E+.2,1,.9,[700,1900]);break}}}}const Uu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const QR=new gm(-1,1,1,-1,0,1);class jR extends fn{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const eC=new jR;class _m{constructor(e){this._mesh=new Gt(eC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class By extends Bo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ol.clone(e.uniforms),this.material=new jn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _m(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jg extends Bo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class tC extends Bo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class nC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ce);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new By(Uu),this.copyPass.material.blending=ps,this.timer=new _E}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jg!==void 0&&(o instanceof jg?i=!0:o instanceof tC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class iC extends Bo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const rC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Po extends Bo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Ln(s,o,{type:Pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Ln(s,o,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=rC;this.highPassUniforms=ol.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ol.clone(Uu.uniforms),this.blendMaterial=new jn({uniforms:this.copyUniforms,vertexShader:Uu.vertexShader,fragmentShader:Uu.fragmentShader,premultipliedAlpha:!0,blending:Za,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new ws,this._fsQuad=new _m(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new jn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new jn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Po.BlurDirectionX=new ce(1,0);Po.BlurDirectionY=new ce(0,1);const lu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class sC extends Bo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ol.clone(lu.uniforms),this.material=new gy({name:lu.name,uniforms:this.uniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader}),this._fsQuad=new _m(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function mt(n,e,t,i=0,r=0,s=0){const o=new Gt(e,t);return o.position.set(i,r,s),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}const oC=new D(0,1,0),Kf=new D;function ho(n,e,t){Kf.subVectors(t,e);const i=Math.max(.001,Kf.length());n.position.addVectors(e,t).multiplyScalar(.5),n.quaternion.setFromUnitVectors(oC,Kf.divideScalar(i)),n.scale.set(1,i,1)}function Na(n,e,t){return mt(n,new Nn(e,e,1,10),t)}function mc(n,e,t,i,r,s,o){const a=new Dt;a.position.set(r,s,o),n.add(a),mt(a,new ft(e,18,14),t);const l=mt(a,new ft(e*.52,14,10),i,0,0,e*.62);return l.castShadow=!1,{group:a,pupil:l}}function aC(n){const e=new lm,t=new ft(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const u=i.getY(l)/40+.5;r[l*3]=.16+u*.5,r[l*3+1]=.1+u*.4,r[l*3+2]=.16+u*.3}t.setAttribute("color",new pi(r,3)),e.add(new Gt(t,new ws({side:Cn,vertexColors:!0})));const s=(l,u,c,f,h,d,m)=>{const y=new ws;y.color.setRGB(h,d,m);const g=new Gt(new ft(f,12,8),y);g.position.set(l,u,c),e.add(g)};s(0,14,-6,3,9,6.5,3.5),s(0,14,8,3,9,6.5,3.5),s(-15,3,0,2.5,.6,5,1.2),s(15,3,0,2.5,6,.7,.6);const o=new al(n.renderer),a=o.fromScene(e,.04).texture;return o.dispose(),a}const ev=63,tv=24,Zf=11,nv=2,lC=5.4,iv=2;function uC(n){const e=new Dt,t=new ot({map:wR(n),bumpMap:kc(n,48),bumpScale:.5,roughness:.85,side:Kn,emissive:16767392,emissiveIntensity:.12}),i=new ot({map:Mt(n,"#e0a63c",.14,96),roughness:.6}),r=[];for(let s=0;s<iv;s+=1){const o=new Dt,a=new Jn(Zf,nv,28,2),l=new Gt(a,t);l.castShadow=!0,l.frustumCulled=!1,o.add(l);for(const u of[-1,1]){const c=as-Zf/2,f=new Gt(new Nn(.04,.04,c,6),i);f.rotation.z=Math.PI/2,f.position.set(u*(Zf/2+c/2),nv/2-.1,0),o.add(f)}e.add(o),r.push({hang:o,sheet:a})}return{group:e,update(s,o,a){const l=Math.max(0,Math.ceil((s-tv)/ev));for(let u=0;u<iv;u+=1){const{hang:c,sheet:f}=r[u],h=s-(tv+(l+u)*ev);c.position.set(0,lC+(a?$t(-36,-24,h):$t(-15,-7,h))*5,h),c.visible=h<-5&&h>-84;const d=f.getAttribute("position");for(let m=0;m<d.count;m+=1)d.setZ(m,Math.sin(d.getX(m)*1.1+o*5+u)*.16+Math.sin(d.getX(m)*2.3-o*7)*.05);d.needsUpdate=!0,f.computeVertexNormals()}}}}function $d(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const f=n[c];let h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=n[h].attributes.position.count}l.setIndex(f)}for(const c in s){const f=rv(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){const d=[];for(let y=0;y<o[c].length;++y)d.push(o[c][y][h]);const m=rv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function rv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new pi(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=c.count;h<d;h++)for(let m=0;m<t;m++){const y=c.getComponent(h,m);a.setComponent(h+f,m,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}const Bi=9,sv=1.2,cC=1,ov=4.5,Jf=.94,fC=[{wide:1.35,tall:.78},{wide:.72,tall:1.12},{wide:.9,tall:.72},{wide:1.5,tall:1},{wide:.68,tall:.86},{wide:1.2,tall:.68},{wide:.78,tall:1.2},{wide:1.4,tall:.84},{wide:.9,tall:1.05}],av=[3116931,11550842,4157392,9064388,13662764,3116931,11550842,4157392,9064388].map(n=>new Ue(n)),lv=[1,.66,.43],Kd=[.96,.92,.84],na=[.012,.008,.02],hC=[1,.05,.15];function Xn(n,e,t,i,r,s=1,o=1,a=1,l=0){n.scale(s,o,a),n.rotateZ(l),n.translate(t,i,r);const u=n.getAttribute("position").count,c=new Float32Array(u*3);for(let f=0;f<u;f+=1)c[f*3]=e[0],c[f*3+1]=e[1],c[f*3+2]=e[2];return n.setAttribute("color",new pi(c,3)),n}function dC(){const n=[Xn(new ft(.42,16,12),lv,0,0,0,.92,1.18,.95),Xn(new ft(.11,10,8),lv,0,-.05,.45,.9,1.3,1.2),Xn(new ft(.17,12,8),na,0,-.3,.32,1.2,.9,.6),Xn(new ni(.26,.07,.05),Kd,0,-.23,.42)];for(const e of[-1,1])n.push(Xn(new ft(.15,12,10),Kd,e*.15,.1,.33),Xn(new ft(.075,8,8),na,e*.12,.08,.45),Xn(new ni(.24,.07,.07),na,e*.16,.31,.36,1,1,1,e*.3),Xn(new ft(.14,10,8),na,e*.37,.05,-.08),Xn(new Fo(.07,.36,8),na,e*.17,-.15,.42,1,1,1,e*-1.8));return $d(n)}class pC{constructor(e){this.group=new Dt,this.tail=new D,this.xs=[],this.here=[],this.base=new Ct,this.local=new Ct,this.bone=new Gt,this.matrix=new yt,this.a=new D,this.b=new D;const t=ko(e,91,14),i=new ot({map:Mt(e,"#ffffff",.1,92),bumpMap:t,bumpScale:.6,roughness:.8}),r=new ot({map:Mt(e,"#ffffff",.05,93),bumpMap:t,bumpScale:.4,roughness:.5,vertexColors:!0}),s=new ot({map:Mt(e,"#fffaf0",.05,94),bumpMap:t,bumpScale:.4,roughness:.8}),o=new ot({map:Mt(e,"#1b1424",.08,95),bumpMap:t,bumpScale:.3,roughness:.3}),a=[Xn(new Nn(.36,.3,.95,14),[1,1,1],0,1.35,0,1,1,.8)],l=[Xn(new ft(.28,12,10),Kd,0,1.42,.12,.75,1.5,.8)];for(const c of[-1,1])a.push(Xn(new ni(.24,.8,.05),[1,1,1],c*.17,.75,-.3)),l.push(Xn(new Fo(.13,.24,8),hC,c*.12,1.84,.3,1,1,1,c*Math.PI/2));this.suits=new an($d(a),i,Bi),this.fronts=new an($d(l),r,Bi),this.heads=new an(dC(),r,Bi),this.arms=new an(new Nn(.1,.1,1,8),i,Bi*2),this.legs=new an(new Nn(.12,.12,1,8),i,Bi*2),this.hands=new an(new ft(.15,10,8),s,Bi*2);const u=new ft(.17,10,8);u.scale(.8,.6,1.6),this.shoes=new an(u,o,Bi*2),this.all=[this.suits,this.fronts,this.heads,this.arms,this.legs,this.hands,this.shoes];for(const c of this.all)c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,this.group.add(c);for(let c=0;c<Bi;c+=1){this.xs.push(0),this.here.push(0),this.suits.setColorAt(c,av[c]);for(const f of[this.arms,this.legs])for(const h of[0,1])f.setColorAt(c*2+h,av[c])}}reset(e){for(let t=0;t<Bi;t+=1)this.xs[t]=e,this.here[t]=0}stick(e,t){ho(this.bone,this.a,this.b),this.bone.updateMatrix(),e.setMatrixAt(t,this.matrix.multiplyMatrices(this.base.matrix,this.bone.matrix))}blob(e,t,i,r,s,o=0,a=0,l=1){this.local.position.set(i,r,s),this.local.rotation.set(o,0,a),this.local.scale.set(1,l,1),this.local.updateMatrix(),e.setMatrixAt(t,this.matrix.multiplyMatrices(this.base.matrix,this.local.matrix))}update(e,t){const i=t.time,r=Math.max(t.charge,t.strike);for(let s=0;s<t.count;s+=1){const o=fC[s];this.here[s]=Math.min(1,this.here[s]+(s===0||this.here[s-1]>.25?e*2:0));const a=1-$t(0,1,this.here[s]),l=s%2===0?-1:1,u=Math.floor(s/2),c=s<2?t.x:this.xs[s-2],f=bt(c+l*(u===0?cC:t.fan),-ov,ov);this.xs[s]+=(f-this.xs[s])*ls(11,e);const h=Math.sin(i*6-s*.9)*(.1+u*.05)*(1-t.down),d=t.z-u*sv-(l>0?.3:0),m=this.xs[s]+h+l*8.5*a+t.side*t.charge*.08*u;l<0&&this.tail.set(m,0,d);const y=t.tumbled-u*.09,g=y>0?$t(0,.22,y)*(1-$t(.6,.95,y)):0,p=Math.max(g,t.down),_=t.hopAt(d)*(1-t.down)+Math.sin(a*Math.PI)*1.6+t.gloat*Math.abs(Math.sin(i*9+s))*.5,x=-.2-r*.35-p*1.2;this.base.position.set(m,_+Math.abs(Math.sin(i*11+s*1.3))*.07*(1-p)+p*.25,d),this.base.rotation.set(x,Math.atan2(c-this.xs[s],sv)*(1-t.down*.6),-t.side*t.charge*.35+h*.5),this.base.scale.set(o.wide*Jf,o.tall*Jf,o.wide*Jf*.9),this.base.updateMatrix(),this.suits.setMatrixAt(s,this.base.matrix),this.fronts.setMatrixAt(s,this.base.matrix),this.blob(this.heads,s,0,2.25+Math.abs(Math.sin(i*11+s))*.05,.05,.2+r*.2,Math.sin(i*9+s*2)*.14*(1+r),bt(o.wide/o.tall,.8,1.5));const S=Math.max(g,t.gloat,a>.02?1:0);for(let E=0;E<2;E+=1){const M=E===0?-1:1,v=s*2+E,w=Math.sin(i*15+s+E*2);this.a.set(M*.36,1.68,0),this.b.set(M*St(.34,.85,S),St(1.2,2.3+w*.35,S),St(1.05,.2,S)),this.stick(this.arms,v),this.blob(this.hands,v,this.b.x,this.b.y,this.b.z);const P=i*(5+t.speed*.9)+E*Math.PI+s*1.1,b=Math.min(1,t.speed/4)*(1-p);this.a.set(M*.16,.95,-.02),this.b.set(M*(.2+p*.15),St(.1+St(0,.4,Math.max(0,Math.sin(P)))*b,.35,p),St(Math.cos(P)*.55*b,.6+w*.25,p)),this.stick(this.legs,v),this.blob(this.shoes,v,this.b.x,this.b.y,this.b.z+.1)}}for(const s of this.all)s.count=t.count*(s.instanceMatrix.count/Bi),s.visible=t.count>0,s.instanceMatrix.needsUpdate=!0}}class mC{constructor(e,t=260){this.kit=e,this.size=t,this.scraps=[],this.next=0,this.place=new Ct,this.mesh=new an(new ni(1,1,.12),new ot({map:Mt(e,"#ffffff",.08,81),roughness:.8,emissive:16777215,emissiveIntensity:.08}),t),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1;const i=new Ue(16777215);for(let r=0;r<t;r+=1)this.scraps.push({x:0,y:-9,z:0,vx:0,vy:0,vz:0,spin:0,angle:0,size:0,life:0,full:1,fall:0,drag:0}),this.mesh.setColorAt(r,i);this.update(0,0)}burst(e,t,i,r){const s=this.kit.quality==="low"?Math.ceil(r.count/2):r.count;for(let o=0;o<s;o+=1){const a=this.scraps[this.next],l=Math.random()*Math.PI*2,u=r.speed*(.4+Math.random()*.6);a.x=e,a.y=t,a.z=i,a.vx=Math.cos(l)*u,a.vz=Math.sin(l)*u,a.vy=r.up*(.4+Math.random()*.9),a.spin=(Math.random()-.5)*16,a.angle=Math.random()*6,a.size=r.size*(.6+Math.random()*.8),a.full=r.life*(.7+Math.random()*.6),a.life=a.full,a.fall=r.fall,a.drag=1.6,this.mesh.setColorAt(this.next,r.colours[Math.floor(Math.random()*r.colours.length)]),this.next=(this.next+1)%this.size}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const e of this.scraps)e.life=0}update(e,t){for(let i=0;i<this.scraps.length;i+=1){const r=this.scraps[i];if(r.life>0){r.life-=e;const o=Math.exp(-r.drag*e);r.vx*=o,r.vz*=o,r.vy-=r.fall*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=(r.vz+t)*e,r.y<.05&&(r.y=.05,r.vy*=-.3),r.angle+=r.spin*e}const s=r.life>0?r.size*Math.min(1,r.life/r.full*2.5):0;this.place.position.set(r.x,r.y,r.z),this.place.rotation.set(r.angle,r.angle*.7,r.angle*.4),this.place.scale.setScalar(Math.max(1e-4,s)),this.place.updateMatrix(),this.mesh.setMatrixAt(i,this.place.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const gC=1.28,uv=new Ue(16765872),vC=new Ue(16730682);class cv{constructor(e,t=gC){this.size=t,this.group=new Dt,this.grab=new D,this.tilt=new Dt,this.head=new Dt,this.eyes=[],this.brows=[],this.arms=[],this.hands=[],this.legs=[],this.shoes=[],this.a=new D,this.b=new D,this.c=new D;const i=kc(e,44),r=ko(e,51,14);this.skin=new ot({map:Mt(e,"#ffffff",.05,52),color:uv,bumpMap:r,bumpScale:.5,roughness:.45});const s=new ot({map:Mt(e,"#4a3a8c",.1,53),bumpMap:i,bumpScale:.7,roughness:.8}),o=new ot({map:Mt(e,"#fffaf0",.04,54),bumpMap:i,bumpScale:.4,roughness:.8}),a=new ot({map:Mt(e,"#1b1424",.08,55),bumpMap:r,bumpScale:.3,roughness:.3}),l=new ot({map:Mt(e,"#ff3f6c",.08,56),bumpMap:i,bumpScale:.4,roughness:.6});this.group.scale.setScalar(t),this.group.add(this.tilt);const u=mt(this.tilt,new Nn(.36,.3,.95,20),s,0,1.35,0);u.scale.z=.8,mt(this.tilt,new ft(.28,18,14),o,0,1.42,.12).scale.set(.75,1.5,.8);for(const d of[-1,1]){const m=mt(this.tilt,new Fo(.13,.24,10),l,d*.12,1.84,.3);m.rotation.z=d*Math.PI/2;const y=mt(this.tilt,new ni(.24,.8,.05),s,d*.17,.72,-.26);y.rotation.x=.35}this.head.position.set(0,2.25,.05),this.tilt.add(this.head),mt(this.head,new ft(.42,26,20),this.skin).scale.set(.92,1.18,.95),this.eyes.push(mc(this.head,.14,o,a,-.15,.1,.33),mc(this.head,.14,o,a,.15,.1,.33)),mt(this.head,new ft(.11,14,10),this.skin,0,-.05,.45).scale.set(.9,1.3,1.2),this.mouth=mt(this.head,new ft(.17,16,12),a,0,-.29,.32),this.teeth=mt(this.head,new ni(.24,.09,.05),o,0,-.27,.42);for(const d of[-1,1]){const m=mt(this.head,new cm(.045,.2,4,8),a,d*.16,.3,.36);m.rotation.z=Math.PI/2,this.brows.push(m);const y=mt(this.head,new Ao(.11,.035,8,16,Math.PI*1.4),a,d*.22,-.13,.4);y.rotation.z=d>0?Math.PI*.95:-Math.PI*.35,mt(this.head,new ft(.14,12,10),a,d*.37,.05,-.08);const g=mt(this.head,new ft(.11,10,8),this.skin,d*.41,0,.02);g.scale.x=.5,this.arms.push(Na(this.group,.1,s)),this.hands.push(mt(this.group,new ft(.15,14,10),o)),this.legs.push(Na(this.group,.12,s));const p=mt(this.group,new ft(.17,14,10),a);p.scale.set(.8,.6,1.6),this.shoes.push(p)}}update(e){const t=e.time,i=Math.max(e.charge,e.strike),r=e.side*(e.charge*.5-e.strike*.15);this.tilt.position.set(0,e.down*.35+Math.abs(Math.sin(t*11))*.08*(1-e.down),0),this.tilt.rotation.set(-.22-i*.3-e.down*1.2,0,-r),this.head.rotation.set(.2+i*.2-e.gloat*.35,0,r*.6+Math.sin(t*(7+i*40))*.05*(1+i)),this.skin.color.copy(uv).lerp(vC,Math.min(1,i+e.gloat*.2));const s=Math.max(e.shock,e.gloat*(.6+.4*Math.sin(t*18)),e.down);this.mouth.scale.set(1+i*.35-s*.15,.55+s*.95,.6),this.teeth.scale.set(1+i*.35,1+i*.6,1),this.teeth.visible=s<.4;for(let o=0;o<2;o+=1){const a=o===0?-1:1,l=.25+i*.45-e.shock*.9;this.brows[o].rotation.z=Math.PI/2+a*l,this.brows[o].position.y=.3+e.shock*.12-i*.03,this.eyes[o].group.scale.setScalar(1+e.shock*.5),this.eyes[o].pupil.position.set(-e.side*e.charge*.05+e.down*Math.cos(t*8+o*2)*.05,-.03+e.down*Math.sin(t*8+o*2)*.05,.09);const{a:u,b:c}=this;u.set(a*.36,1.68,-.3*i).applyEuler(this.tilt.rotation),u.y+=this.tilt.position.y,e.down>.5?c.set(a*.95,.2+Math.sin(t*5+o)*.08,-1.2):c.set((e.hold.x+a*e.hold.spread)/this.size,e.hold.y/this.size,e.hold.z/this.size),ho(this.arms[o],u,c),this.hands[o].position.copy(c);const f=t*(5+e.speed*.9)+o*Math.PI,h=Math.min(1,e.speed/4)*(1-e.down);u.set(a*.16,.92-e.down*.55,-.1),c.set(a*.2,St(.1,.42,Math.max(0,Math.sin(f)))*h+.1,Math.cos(f)*.55*h+.1),e.down>0&&c.lerp(this.c.set(a*.35,.75+Math.sin(t*9+o*2)*.12,.75),e.down),ho(this.legs[o],u,c),this.shoes[o].position.set(c.x,c.y,c.z+.1),this.shoes[o].rotation.x=-e.down*1.3}this.group.updateMatrixWorld(),this.grab.set(0,1.9,.4).applyMatrix4(this.group.matrixWorld)}}class _C{constructor(e){this.group=new Dt,this.body=new Dt,this.head=new Dt,this.hat=new Dt,this.eyes=[],this.arms=[],this.hands=[],this.thighs=[],this.shins=[],this.boots=[],this.hatLift=0,this.hatSpeed=0,this.a=new D,this.b=new D,this.c=new D;const t=kc(e,40),i=ko(e,41,14),r=new ot({map:TR(e),bumpMap:t,bumpScale:.6,roughness:.85}),s=new ot({map:Mt(e,"#ffb27a",.05,42),bumpMap:i,bumpScale:.5,roughness:.55}),o=new ot({map:Mt(e,"#2f55b0",.14,43),bumpMap:t,bumpScale:.8,roughness:.9}),a=new ot({map:Mt(e,"#f7ead2",.07,44),bumpMap:i,bumpScale:.8,roughness:.9,side:Kn}),l=new ot({map:Mt(e,"#d42a55",.08,45),bumpMap:t,bumpScale:.5,roughness:.7}),u=new ot({map:Mt(e,"#7a3b1d",.14,46),bumpMap:i,bumpScale:1,roughness:.5}),c=new ot({map:Mt(e,"#ffffff",.02,47),roughness:.18}),f=new ot({map:Mt(e,"#16101c",.04,48),roughness:.2});this.group.add(this.body),mt(this.body,new ft(.44,24,18),r,0,.45,0).scale.set(1,1.12,.92),mt(this.body,new ft(.42,22,14,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o,0,.32,0).scale.set(1.06,.9,1);const m=mt(this.body,new Ao(.435,.045,8,28),u,0,.32,0);m.rotation.x=Math.PI/2;const y=mt(this.body,new Ao(.24,.09,8,20),l,0,.92,0);y.rotation.x=Math.PI/2,this.head.position.set(0,1.25,0),this.body.add(this.head);const g=new Dt;g.rotation.y=Math.PI,this.head.add(g),mt(g,new ft(.4,26,20),s).scale.set(1,1.08,.96),this.eyes.push(mc(g,.15,c,f,-.15,.1,.32),mc(g,.17,c,f,.16,.12,.31)),mt(g,new ft(.1,14,10),s,0,-.03,.43),this.mouth=mt(g,new ft(.13,16,12),f,0,-.24,.31);for(const M of[-1,1]){const v=mt(g,new Fo(.085,.42,10),u,M*.17,-.14,.39);v.rotation.z=M*-1.9;const w=mt(g,new ft(.1,10,8),s,M*.4,0,0);w.scale.x=.6}this.hat.position.y=.28,this.head.add(this.hat);const _=new mm(.2,.78,36,5);_.rotateX(-Math.PI/2);const x=_.getAttribute("position");for(let M=0;M<x.count;M+=1)x.setY(M,Math.pow(Math.abs(x.getX(M))/.78,2)*.34);_.computeVertexNormals(),mt(this.hat,_,a);const S=mt(this.hat,new Ts([[.4,0],[.38,.25],[.34,.46],[.2,.54],[0,.44]].map(([M,v])=>new ce(M,v)),28),a);S.scale.x=.9;const E=mt(this.hat,new Nn(.395,.405,.12,28,1,!0),l,0,.08,0);E.scale.x=.9;for(let M=0;M<2;M+=1){this.arms.push(Na(this.body,.1,r)),this.hands.push(mt(this.body,new ft(.15,14,10),s)),this.thighs.push(Na(this.body,.14,o)),this.shins.push(Na(this.body,.12,o));const v=new Dt;mt(v,new ft(.17,14,10),u,0,-.05,-.12).scale.set(.8,.7,1.5),mt(v,new Nn(.15,.13,.26,12),u,0,.08,.03),this.body.add(v),this.boots.push(v)}}pop(e){this.hatSpeed=Math.max(this.hatSpeed,e)}update(e,t){const i=t.time;this.hatSpeed-=26*e,this.hatLift+=this.hatSpeed*e,this.hatLift<0&&(this.hatLift=0,this.hatSpeed=0),this.hat.position.y=.28+this.hatLift,this.hat.rotation.z=-t.lean*.18+this.hatLift*.6*Math.sin(i*9),this.head.rotation.y+=(t.lookBack*2.75-this.head.rotation.y)*ls(11,e),this.head.rotation.z=t.lean*.5+Math.sin(i*10)*.05,this.head.position.y=1.25+Math.sin(i*10+.8)*.03;const r=.35+Math.max(t.panic,t.cheer,t.flail)*1.25;this.mouth.scale.set(.8+r*.35,r,.6);for(let l=0;l<2;l+=1){const u=i*(9+l*3)+l*2,c=.02+Math.max(t.panic,t.flail)*.045;this.eyes[l].pupil.position.x=Math.cos(u)*c,this.eyes[l].pupil.position.y=Math.sin(u*1.3)*c,this.eyes[l].group.scale.setScalar(1+t.panic*.25)}const{a:s,b:o,c:a}=this;for(let l=0;l<2;l+=1){const u=l===0?-1:1;s.set(u*.36,.72,0);const c=Math.sin(i*(9+t.panic*9)+l),f=u>0?1:Math.max(t.cheer,t.flail);o.set(St(u*.3+t.lean*.1,u*(.75+c*.18)-t.lean*.5,f),St(.12,1.35+Math.cos(i*11+l*2)*.16,f),St(-.62,-.1+c*.12,f)),t.flail>0&&o.set(u*(.7+c*.25),.7+Math.sin(i*17+l*3)*.7*t.flail,Math.cos(i*15+l)*.5),ho(this.arms[l],s,o),this.hands[l].position.copy(o);const h=Math.max(t.panic*.5,t.flail)*Math.sin(i*14+l*Math.PI);s.set(u*.2,.24,-.05),a.set(u*(.66+t.flail*.1),.2+h*.25,-.36+h*.2),ho(this.thighs[l],s,a),o.set(u*(.8+Math.abs(h)*.15),-.3+h*.35,-.12+h*.4),ho(this.shins[l],a,o),this.boots[l].position.copy(o),this.boots[l].rotation.set(h*.8,u*-.35,0)}}}const fv=6;class xC{constructor(e){this.kit=e,this.group=new Dt,this.rings=[],this.next=0;const t=ER(e),i=new Jn(1,1);i.rotateX(-Math.PI/2);for(let r=0;r<fv;r+=1){const s=new ws({map:t,transparent:!0,blending:Za,depthWrite:!1,fog:!1}),o=new Gt(i,s);o.visible=!1,this.group.add(o),this.rings.push({mesh:o,paint:s,age:1,life:1,size:1,bright:1})}}spread(e,t,i,r,s=.45){const o=this.rings[this.next];this.next=(this.next+1)%fv,o.mesh.position.set(e,.06+this.next*.004,t),o.paint.color.copy(r),o.age=0,o.life=s,o.size=i,o.bright=this.kit.reducedMotion?.35:.65}clear(){for(const e of this.rings)e.age=e.life}update(e,t){for(const i of this.rings){i.age+=e;const r=Math.min(1,i.age/i.life);i.mesh.visible=r<1,i.mesh.position.z+=t*e*.35,i.mesh.scale.setScalar(i.size*(.25+.75*(1-(1-r)*(1-r)))),i.paint.opacity=i.bright*(1-r)}}}const yC={name:"Cap",uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 seen = texture2D(tDiffuse, vUv);
      // A comparison with a value that is not a number is false, so one comes out black.
      vec3 safe = vec3(seen.r > 0.0 ? seen.r : 0.0, seen.g > 0.0 ? seen.g : 0.0, seen.b > 0.0 ? seen.b : 0.0);
      gl_FragColor = vec4(min(safe, vec3(4.0)), 1.0);
    }`},Fu=2.65;function SC(n){const e=new lm,t=new Ue(3875136);e.background=t,e.fog=new am(t,26,84),e.environment=aC(n),e.environmentIntensity=.55;const i=new $n(55,1,.1,130);e.add(new vy(16769725,5910357,.9));const r=new Vd(16769200,2.3);r.position.set(-4.5,12,5),r.target.position.set(0,0,-4),r.castShadow=!0;const s=n.quality==="high"?2048:1024;r.shadow.mapSize.set(s,s),r.shadow.camera.left=-11,r.shadow.camera.right=11,r.shadow.camera.top=16,r.shadow.camera.bottom=-12,r.shadow.camera.near=1,r.shadow.camera.far=34,r.shadow.normalBias=.05,r.shadow.bias=-4e-4,e.add(r,r.target);const o=new Gf(5111688,22,15,1.8);o.position.set(-3.9,3.6,-3);const a=new Gf(16734794,22,15,1.8);a.position.set(3.9,3.6,-3);const l=new Gf(16777215,0,18,1.6);l.position.set(0,2.5,-9),e.add(o,a,l);const u=DR(n),c=PR(n),f=zR(n),h=new $R(n),d=new _C(n),m=new cv(n),y=new pC(n),g=new cv(n,Fu),p=uC(n),_=new xC(n),x=new mC(n,340);e.add(u.group,c.group,f.group,h.mesh,d.group,m.group,y.group,g.group,p.group,_.group,x.mesh);let S=null;const E=new ce;let M="";return{scene:e,camera:i,hall:u,candles:c,moons:f,rug:h,rider:d,puller:m,crowd:y,giant:g,banners:p,rings:_,scraps:x,flash:l,render(v){if(n.quality==="low"){v.render(e,i);return}if(v.getDrawingBufferSize(E),!S){const P=new Ln(E.x,E.y,{type:Pn,samples:n.quality==="high"?4:0});S=new nC(v,P),S.addPass(new iC(e,i)),S.addPass(new By(yC)),S.addPass(new Po(new ce(E.x/2,E.y/2),.38,.5,1.05)),S.addPass(new sC)}const w=`${E.x}x${E.y}`;w!==M&&(M=w,S.setSize(E.x,E.y)),S.render()}}}const Ws=-1.5,hv=fi-.85,MC=1.7,wC=2.2,dv=.42,Qf=["MINE!","LET GO!","THIS IS DRY CLEAN ONLY!","OFF MY RUG!","SHOES! SHOES!","IT WAS A GIFT!","GIMME!","I JUST VACUUMED!"],pv=["HEAVE!","HO!","PULL, NIGEL!","WHO PINCHED ME?","MY BACK!","IS THIS PAID?","HEAVE-HO!","I SKIPPED LUNCH!"],mv=["RUG. MINE.","TINY COWBOY.","GIVE. RUG."],gv=["HOW?!","EXCUSE ME?","UNHAND IT!","NO FAIR!"],EC=[new Ue(16773583),new Ue(16777215),new Ue(16767370)],jf=[new Ue(16758047),new Ue(16769658),new Ue(16777215)],ia=[new Ue(14267786),new Ue(12160888)],eh=new Ue(8257456),uu=new Ue(16734780),ra=new Ue(16765503),cu=new Ue(16771512),th=[new Ue(2086495),new Ue(16723773),new Ue(16765503),new Ue(4704511),new Ue(16777215)];function TC(n){const e=SC(n),{scene:t,camera:i,rug:r,rider:s,puller:o,crowd:a,giant:l,rings:u,scraps:c}=e,f=JR(n),h=new HR(n);let d=new Yf(1);const m=d.course.moons.filter(re=>re.x<-.8);let y="title",g=0,p=0,_=!1,x=0,S=9,E=0,M=0,v=1,w=0,P=0,b=0,C=0,O=0,V=9,I=0,G=9,X=0,k=!0,z=0,B=0,Y=0,Z=!1,de="keyboard";const Re=new D,J=new D;let pe=0,Ce=0;const be=new D(5,2.4,-4),Ee=new D(0,1.2,0),Fe=new D,it=new D,Xe=new D,Je=(re,ae,Ae)=>(Xe.set(re,ae,Ae).project(i),{x:(Xe.x*.5+.5)*n.hud.canvas.width,y:(.5-Xe.y*.5)*n.hud.canvas.height}),Ye=re=>{n.reducedMotion||(C=Math.max(C,re))},ne=(re,ae,Ae,_e,Oe)=>{n.reducedMotion||(e.flash.color.copy(re),e.flash.position.set(ae,Ae,_e),e.flash.intensity=Math.max(e.flash.intensity,Oe))},me=re=>{n.reducedMotion||(z=Math.max(z,re))},Me=re=>{const ae=Ei[d.act];switch(re.kind){case"act":X=0,h.yell(ae.caption,"#ffd23f",1.5,2),n.hud.objective(ae.goal),f.play("act",re.act),ne(ra,0,3,-5,60),me(4),k=!ae.giant;for(const Ae of[-1,1])c.burst(Ae*4.5,4,-6,{count:22,speed:5,up:4,size:.2,life:1.6,fall:5,colours:th});break;case"grab":{const Ae=re.giant?ky:re.gold?Oy:Fy;if(c.burst(re.x,Ae,-.2,{count:re.gold?26:12,speed:4,up:2.5,size:.17,life:.9,fall:5,colours:re.gold?jf:EC}),h.points(re.combo>=3&&!re.giant?`+${re.points}  x${d.multiplier}`:`+${re.points}`,Je(re.x,Ae,0),re.gold),f.play(re.gold?"gold":"grab",re.combo),ne(re.gold?ra:cu,re.x,Ae-.4,.6,re.gold?34:14),re.giant){h.yell("MOON GRABBED! +500","#ffd23f",1.2,2);for(const _e of[-2.4,0,2.4])c.burst(_e,Ae,-.4,{count:44,speed:7,up:4,size:.26,life:1.6,fall:5,colours:jf});ne(ra,0,4.4,-1,45),me(8),Ye(.2)}else re.gold&&(h.yell("GOLD MOON!","#ffd23f"),me(2));break}case"windup":f.play("windup"),d.time<7&&h.yell("HOP!","#ffd23f",.8),ae.giant?h.say(mv[I%mv.length]):d.act>0?h.say(pv[I%pv.length]):I%2===0&&h.say(Qf[I/2%Qf.length]),I+=1;break;case"yank":if(M=1,v=re.side,O=.55+d.act*.16,me(2+d.act),V=fi,re.dodged){w=1,P=1,G=0,f.play("trick",d.act),h.yell(`${ae.hopped} +${re.points}`,"#7dffb0"),ne(eh,d.x,3.8,-2.6,15),u.spread(d.x,-3.6,7+d.act*2,eh,.5);for(let Ae=0;Ae<=d.act;Ae+=1)c.burst(d.x,.4,hv-Ae*2.4,{count:8,speed:5,up:2.5,size:.18,life:.7,fall:5,colours:ia});h.say(gv[d.tricks%gv.length],.9)}else f.play("yank",d.act),h.yell(ae.yank,"#ff7a5c",.6),ne(uu,d.x-re.side,2,-2,26+d.act*6),u.spread(d.x,0,5+d.act,uu,.35),B=-re.side*(.03+d.act*.012),Ye(.16+re.power*.05),re.power>2.8&&s.pop(3.5);break;case"hop":f.play("hop"),s.pop(5),u.spread(d.x,.3,3,cu,.3),c.burst(d.x,.3,.4,{count:6,speed:2.5,up:1.2,size:.13,life:.5,fall:3,colours:ia});break;case"land":f.play("land"),O=Math.max(O,.25),V=.4,u.spread(d.x,.3,4.6,cu,.35),me(1),c.burst(d.x,.2,.4,{count:10,speed:4,up:1,size:.14,life:.5,fall:3,colours:ia});break;case"crack":f.play("crack"),h.yell(re.both?"DOUBLE TIMBER!":"TIMBER!","#ffd23f",.8);break;case"slam":{f.play("slam"),Ye(.34);const Ae=d.distance-re.slot*Ro;for(const _e of re.both?[-1,1]:[re.side]){const Oe=Dy(re.slot,_e);for(const R of[_e*3.6,_e*1.6,-_e*.1])c.burst(R,.5,Ae,{count:10,speed:5,up:4.5,size:.2,life:.9,fall:13,colours:[Oe]});u.spread(_e*2,Ae,9,Oe,.6),ne(Oe,_e*1.5,2,Ae,90)}break}case"bonk":f.play("bonk"),h.yell("BONK!","#ff7a5c",.7),ne(uu,d.x,1.6,1,60),me(6),Ye(.4),s.pop(6),b=.7;break;case"cleared":h.yell("HURDLED! +50","#7dffb0",.8),ne(eh,d.x,1.4,.4,30);break;case"slip":f.play("slip"),b=1.1;break;case"saved":f.play("saved");break;case"thrown":y="thrown",p=0,f.play("thrown"),h.yell("YEEEEET!","#ff7a5c",1.2,2),Re.set(d.x+d.lean*.7,.9,.2),J.set(re.side*2.2,7.4,-1.5),pe=0,Ce=0,s.pop(9),Ye(.3);break;case"lasted":y="lasted",p=0,f.play("win"),h.yell("YEEEEHAW! +500","#ffd23f",2,2),me(8),Ye(.3),u.spread(d.x,-4,14,ra,.8),h.say("MY RUG...",1.8);for(const Ae of[-3,0,3])c.burst(Ae,4.5,-1.5,{count:40,speed:4,up:4,size:.2,life:3,fall:2.6,colours:th});s.pop(8);break}},ge=()=>{if(_)return;_=!0;const re=d.over==="lasted",ae=$g(d.score,re);h.clear(),n.end({won:re,title:ae.title,reason:ae.reason,results:[{label:"Seconds on the rug",value:d.time.toFixed(1)},{label:"Paper moons",value:String(d.moons)},{label:"Yanks hopped",value:String(d.tricks)},...ae.next?[{label:`To ${ae.next}`,value:`${ae.missing} more`}]:[]]})},Te=re=>{const ae=y==="riding"||y==="lasted",Ae=y==="title",_e=Ae?Math.sin(g*1.7)*.42:d.lean,Oe=Ae?Ws+Math.sin(g*.8)*.2:y==="lasted"?St(d.x,Ws,$t(.2,1.5,p)):d.x,R=g%2.6/2.6;Ae&&R>.62&&R-re/2.6<=.62&&(M=1,v=Math.floor(g/2.6)%2===0?1:-1,O=.5,V=fi,s.pop(4));const T=Ae?$t(.25,.6,R)*(R<.62?1:0):y==="riding"?d.pullCharge:0,W=T>0?Ae?Math.floor(g/2.6)%2===0?1:-1:d.pullSide:v;M*=Math.exp(-4.5*re),w*=Math.exp(-1.6*re),P*=Math.exp(-2.4*re),b=Math.max(0,b-re),O*=Math.exp(-1.6*re),V+=13*re,G+=re,X+=re;const le=Ae?.24:y==="riding"?St(.18,.62,d.progress):.04,se=y==="thrown"?p:0,he=y==="lasted"?$t(.1,.6,p):0,fe=r.pose;fe.time=g,fe.buck+=(le-fe.buck)*ls(6,re),fe.lean=_e,fe.hump=O,fe.humpAt=V,fe.drag+=((T*.3+M*1.15)*W-fe.drag)*ls(24,re),fe.hold=St(1,.02,he),fe.bumps.length=0;const ee=-se*se*9-se*2;if(y!=="title")for(const L of d.course.falls){if(L.state!=="down"&&L.state!=="passed")continue;const q=d.distance+(x-qe)*(y==="riding"?0:1)-L.at-ee;if(q<fi-2||q>4)continue;const oe=Uy(L);fe.bumps.push({z:q,from:oe.from-Oe,to:oe.to-Oe})}r.update(),r.mesh.position.set(Oe,0,ee);const ie=Oe+r.shiftAt(fi),ve=hv+ee+he*1.3;o.group.position.set(St(Oe+fe.drag*.45,Oe,he),ke(ve)*(1-he),ve);const N=y==="thrown"?12:S,te=y==="thrown"?$t(.3,.7,p):0;o.update({time:g,side:W,charge:T,strike:M,shock:Math.min(1,w*1.4),down:he,gloat:te,speed:N,hold:{x:ie-o.group.position.x,y:r.heightAt(0,fi)+.05-o.group.position.y,z:.85,spread:.92}});const j=Ei[Ae?0:d.act];if(a.update(re,{time:g,count:j.helpers,x:o.group.position.x,z:ve-.9,fan:i.aspect<.85?.45:.72,side:W,charge:T,strike:M,tumbled:G,down:he,gloat:te,speed:N,hopAt:ke}),l.group.visible=j.giant,j.giant){const L=a.tail.z-2.1,q=Math.max(-3.7,a.tail.x-.2),oe=bt(X/dv,0,1);if(oe>=1&&!k){k=!0,f.play("giant"),Ye(.5),me(7),u.spread(q,L,18,ra,.7);for(const ue of[-1,0,1])c.burst(q+ue*2,.4,L+1,{count:18,speed:8,up:4,size:.3,life:1,fall:7,colours:ia})}let H=Math.exp(-Math.max(0,X-dv)*7)*(oe>=1?.35:0);for(const ue of d.course.moons)ue.giant&&(H=Math.max(H,.62*$t(4.5,1.5,Math.abs(x-ue.at-L))));l.group.scale.set(Fu*(1+H*.5),Fu*(1-H),Fu),l.group.position.set(q,11*(1-oe*oe)+ke(L)*1.4*(1-he),L),l.update({time:g*.8,side:W,charge:T,strike:M,shock:G<1.2?1:0,down:he,gloat:te,speed:N*.7,hold:{x:a.tail.x-q,y:1.9-l.group.position.y*.5,z:1.5,spread:.6}})}const we=Ae?.15+M*.5:ae?bt($t(.5,.95,Math.abs(_e))+M*.5,0,1):0,xe=r.heightAt(0,.15)-.04;if(y==="thrown"){Re.addScaledVector(J,re),J.y-=17*re,Re.y<.34&&J.y<0&&(Re.y=.34,J.y*=-.32,J.x*=.5,J.z*=.5,pe===0&&(f.play("splat"),h.yell("SPLAT!","#ff7a5c",.8,2),ne(uu,Re.x,1.5,Re.z+1,40),u.spread(Re.x,Re.z,6,cu),Ye(.4),c.burst(Re.x,.2,Re.z,{count:26,speed:5,up:2.5,size:.17,life:.9,fall:4,colours:ia})),pe+=1,Math.abs(J.y)<.8&&(J.y=0)),Re.x=bt(Re.x,-2.6,2.6),pe>0&&J.multiplyScalar(Math.exp(-3*re));const L=Math.PI*2+Math.PI/2;Ce=pe>0?Ce+(L-Ce)*ls(14,re):Math.min(L,Ce+8*re),s.group.position.copy(Re),s.group.rotation.set(-Ce,Math.PI*$t(0,.45,p)-Math.sign(d.lean)*.45*$t(.6,.9,p),0)}else{const L=Ae?0:d.height,q=y==="lasted"?Math.abs(Math.sin(p*7))*.35*Math.exp(-p*.5):0;s.group.position.set(Oe+_e*.42,xe+L+q-Math.max(0,Math.abs(_e)-.7)*.9,.15),s.group.rotation.set(Math.sin(g*10)*fe.buck*.35-L*.12,0,-_e*1.12)}s.update(re,{lean:_e,panic:we,lookBack:y==="lasted"?$t(.5,.9,p):bt(b*2,0,1),cheer:Math.max(P,y==="lasted"?1:0,d.flying&&y==="riding"?.9:0),flail:y==="thrown"?pe>0?.22*Math.exp(-p*.3):1:0,time:g})};let qe=0;const ke=re=>{if(y==="title")return 0;let ae=0;for(const Ae of d.course.falls){if(Ae.state==="standing")continue;const _e=(x-Ae.at-re)/2.6;Math.abs(_e)<1&&(ae=Math.max(ae,1.9*(1-_e*_e)))}return ae},je=re=>re?(Fe.set(4.9,3,-13),it.set(-.16,5.5+bt((760-n.hud.canvas.height)/120,0,1)*.8,-4.4),62):(Fe.set(4.4,2.3,-8.2),i.aspect>1.95?it.set(1.89,1.4,-.6):it.set(.83,1.4,-1.04),48);let Ke=0;const rt=(re,ae)=>{const Ae=i.aspect<.85,_e=y==="title"?0:d.x,Oe=Ae?.85:.65,R=n.reducedMotion?0:d.progress*5;let T=(Ae?66:52)+R+z;if(z*=Math.exp(-6*re),B*=Math.exp(-4*re),Ke+=((y==="riding"&&Ei[d.act].giant?1:0)-Ke)*ls(3,re),y==="title")T=je(Ae);else if(y==="riding")Fe.set(_e*Oe+(Ae?1:1.7),(Ae?5.4:5.7)+Ke*.5,(Ae?8.2:7.3)+Ke*.9),it.set(_e*(Oe+.1),(Ae?1.6:1.25)+Ke*1.4,-3);else if(y==="thrown"){const le=$t(.35,1.2,p);Fe.set(St(_e*Oe,Re.x+(Ae?0:.2),le),St(5.4,Ae?4.6:2.9,le),St(7,Re.z+(Ae?6.5:5),le)),it.set(St(_e*(Oe+.1),Re.x-(Ae?0:1.7),le),St(1.25,Ae?4.6:.9,le),St(-3,Re.z-(Ae?0:1),le))}else T=Ae?66:52,Ae?(Fe.set(Ws+.7,6.4,8.6),it.set(Ws,5.6,-4)):(Fe.set(Ws-1.3,4.7,7.2),it.set(Ws-3.1,1.9,-4));const W=ae?1:ls(y==="riding"?7:4,re);be.lerp(Fe,W),Ee.lerp(it,W),i.position.copy(be),C>.002&&(i.position.x+=Math.sin(g*71)*C,i.position.y+=Math.sin(g*83+1)*C,C*=Math.exp(-8*re)),i.lookAt(Ee),y==="riding"&&!n.reducedMotion&&i.rotateZ(B-d.lean*St(.02,.07,d.progress)),Math.abs(i.fov-T)>.05&&(i.fov+=(T-i.fov)*W,i.updateProjectionMatrix())},U=(re,ae=!1)=>{g+=re,p+=re,y==="riding"?(x=d.distance,qe=x,S=d.speed):(y==="title"?S=9:S*=Math.exp(-(y==="thrown"?2.6:1.7)*re),x+=S*re),Te(re),e.flash.intensity*=Math.exp(-7*re),c.update(re,S),u.update(re,S),e.banners.update(x,g,y==="riding"&&Ei[d.act].giant),e.hall.update(x,g);const Ae=y==="title"?[]:d.course.falls;e.candles.update(x,d.time,g,Ae),e.moons.update(x,g,y==="title"?m:d.course.moons),rt(re,ae),f.update(y==="riding"?d.progress:0,y==="riding",d.act)},Et=re=>{n.hud.meter("grip","Grip",d.grip);const ae=$g(d.score,!1);n.hud.meter("rank","Next rank",ae.toNext);const Ae=Iy(d.score);Ae>Y&&(Y=Ae,y==="riding"&&(n.hud.say(`${ae.title}!`,1.6),f.play("rank"),c.burst(d.x,2.2,.4,{count:14,speed:3.5,up:4,size:.16,life:.9,fall:6,colours:jf}))),n.hud.counter("moons","Moons",String(d.moons)),n.hud.counter("time","Time",String(Math.ceil(ms-d.time))),n.hud.counter("score","Score",String(d.score)),h.draw(re,{riding:y==="riding",time:d.time,lean:d.lean,charge:d.pullCharge,pullSide:d.pullSide,height:d.height,device:de,puller:Ei[d.act].giant?Je(l.grab.x+1.2,l.grab.y-.6,l.grab.z):Je(o.grab.x,o.grab.y+1,o.grab.z)})};return U(0,!0),{scene:t,camera:i,render:e.render,resize(){rt(0,!0)},start(){d=new Yf(Math.floor(Math.random()*1e9)),y="riding",p=0,_=!1,E=0,G=9,X=0,k=!0,z=0,B=0,Y=0,Z=!1,a.reset(0),u.clear(),M=0,w=0,P=0,b=0,C=0,O=0,V=9,I=Math.floor(Math.random()*Qf.length)*2,r.pose.drag=0,r.pose.hold=1,e.flash.intensity=0,c.clear(),h.reset(),h.yell(Ei[0].caption,"#ffd23f",1,2),n.hud.objective(Ei[0].goal),f.play("go"),U(0,!0),Et(0)},update(re,ae){if(de=ae.device,y==="riding"){E=bt(E*Math.exp(-3.2*re)+ae.look.x*4,-1,1),d.step(re,bt(ae.move.x+E,-1,1),ae.pressed("jump")||ae.pressed("primary"));for(const Ae of d.events)Me(Ae);!Z&&d.time>hc-1.3&&(Z=!0,h.yell("GIANT MOON! HOP!","#ffd23f",1.15,2))}U(re),Et(re),y==="thrown"&&p>MC&&ge(),y==="lasted"&&p>wC&&ge()},idle(re){!_&&y!=="title"&&$e(),U(re),y==="lasted"&&!n.reducedMotion&&Math.random()<re*3&&c.burst((Math.random()-.5)*7,7,-1,{count:8,speed:2,up:1,size:.2,life:3,fall:2.4,colours:th})},snapshot(){return{score:d.score,progress:d.progress,health:d.grip,stats:{speed:Math.round(d.speed*10)/10,lean:Math.round(d.lean*100)/100,side:Math.round(d.x*100)/100,height:Math.round(d.height*100)/100,pull:Math.round(d.pullSide*d.pullCharge*100)/100,combo:d.combo,moons:d.moons,tricks:d.tricks,butlers:y==="title"?1:1+Ei[d.act].helpers+(Ei[d.act].giant?1:0)}}}};function $e(){y="title",d=new Yf(1),x=Pa(0),U(0,!0)}}const AC={title:"Rug Rodeo",tagline:"Your rug. His hands. Thirty seconds.",briefing:"A butler wants his rug back, and you are sitting on it. Lean left and right to stay on, hop when he yanks, and grab paper moons for points.",theme:{accent:"#ffd23f",ink:"#fff4d6",surface:"#2a0f2b"},actions:{jump:"Hop"},setup:TC},bC=["primary","secondary","jump","dash","use"],vv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],_v={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},fu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},RC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},nh=56,CC=.16;class PC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,nh);this.stickVector={x:s/a*(l/nh),y:-o/a*(l/nh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,d;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)fu[m]&&a.add(fu[m]);for(const m of this.tapped)fu[m]&&a.add(fu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const y=E=>Math.abs(m.axes[E]??0)>CC?m.axes[E]:0,g=y(0),p=y(1),_=y(2),x=y(3);let S=g!==0||p!==0||_!==0||x!==0;i+=g,r-=p,s+=_*2.6*e,o-=x*1.8*e;for(const[E,M]of Object.entries(RC))(h=m.buttons[Number(E)])!=null&&h.pressed&&(a.add(M),S=!0);(d=m.buttons[9])!=null&&d.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const LC=[],ih={items:LC},xv=ih==null?void 0:ih.items,xm=(Array.isArray(xv)?xv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),NC=new Set(xm.map(n=>n.id)),yv=xm.some(n=>n.kind==="coin"),hu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},IC={low:1,medium:1.5,high:2},DC={low:1e6,medium:16e5,high:16e5},Zd=new Set,Tn=n=>(n&&Zd.size<4e3&&Zd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Zd],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function UC(n,e){var xe;await dS();let t={...hu},i={},r=0;try{const L=JSON.parse(pn.loadSaved()||"{}");if(L&&typeof L=="object"){const q=L.settings||{};t={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):hu.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):hu.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:hu.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},L.store&&typeof L.store=="object"&&(i=L.store),typeof L.best=="number"&&Number.isFinite(L.best)&&(r=Math.max(0,Math.floor(L.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ne("canvas",{id:"toki-view",tabindex:0}),c=Ne("canvas",{id:"toki-hud-canvas"}),f=Ne("div",{class:"toki-objective"}),h=Ne("div",{class:"toki-meters"}),d=Ne("div",{class:"toki-counters"}),m=Ne("div",{class:"toki-say",role:"status"}),y=Ne("div",{class:"toki-crosshair",hidden:!0}),g=Ne("div",{class:"toki-say-room"},[m]),p=Ne("div",{id:"toki-hud"},[f,h,d,g,y]),_=Ne("div",{class:"toki-safe"}),x=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),S=Ne("div",{class:"toki-touch-buttons",hidden:!0}),E=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ke()}),M=Ne("div",{id:"toki-screen",hidden:!0}),v=Ne("div",{id:"toki-shell"},[u,c,p,x,S,E,M,_]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const w=new dR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=Ox,w.toneMapping=Dc,w.info.autoReset=!1;let P=1,b=0,C=!1;const O=()=>{const L=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(DC[t.quality]/L),oe=Math.min(window.devicePixelRatio||1,IC[t.quality],q)*P;Math.abs(oe-w.getPixelRatio())>.01&&w.setPixelRatio(oe)};O();const V=new AudioContext,I=V.createGain(),G=V.createAnalyser();G.fftSize=512,I.gain.value=t.volume,I.connect(G),G.connect(V.destination);const X=new Float32Array(G.fftSize);let k=0;const z=new Map,B=new Map;let Y=0,Z=null,de=!1;const Re=[],J=()=>{const L=v.getBoundingClientRect(),q=e.clientWidth||1,oe=e.clientHeight||1,H=ai=>{const _i=ai.getBoundingClientRect();return _i.width<1||_i.height<1?null:Object.freeze({left:Math.floor(_i.left-L.left),top:Math.floor(_i.top-L.top),right:Math.ceil(_i.right-L.left),bottom:Math.ceil(_i.bottom-L.top)})},ue=window.getComputedStyle(_),ze=ai=>Math.max(0,Math.round(parseFloat(ai)||0)),Se=Object.freeze({top:ze(ue.paddingTop),right:ze(ue.paddingRight),bottom:ze(ue.paddingBottom),left:ze(ue.paddingLeft)}),tt=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Tt=H(f),Nt=H(h),Wt=H(d),Mn=H(g),Hn=H(S),Zi=H(E);let Di=Se.left,Xt=Se.top,Gn=q-Se.right,vi=oe-Se.bottom;for(const ai of[Tt,Zi,Wt,Nt,Mn])ai&&(ai.top+ai.bottom<oe?Xt=Math.max(Xt,ai.bottom):vi=Math.min(vi,ai.top));return Hn&&Hn.top<vi&&Hn.bottom>Xt&&((Hn.left-Di)*(vi-Xt)>=(Gn-Di)*(Hn.top-Xt)?Gn=Math.min(Gn,Hn.left):vi=Hn.top),Gn=Math.max(Di,Gn),vi=Math.max(Xt,vi),Object.freeze({width:q,height:oe,shape:tt==="upright"||tt==="short"?tt:"wide",touch:!E.hidden,inset:Se,objective:Tt,meters:Nt,counters:Wt,say:Mn,actions:Hn,pause:Zi,free:Object.freeze({left:Di,top:Xt,right:Gn,bottom:vi})})},pe={layout(){return Z??(Z=J())},onLayout(L){typeof L=="function"&&Re.length<8&&Re.push(L)},objective(L){f.textContent!==L&&(Z=null),f.textContent=Tn(L),f.hidden=!L},meter(L,q,oe){let H=z.get(L);if(oe===null){H==null||H.row.remove(),z.delete(L),Z=null;return}if(!H){Z=null;const ue=Ne("div",{class:"toki-meter-fill"}),ze=Ne("div",{class:"toki-meter"},[Ne("span",{text:Tn(q)}),Ne("div",{class:"toki-meter-track"},[ue])]);h.append(ze),H={row:ze,fill:ue},z.set(L,H)}H.fill.style.width=`${Math.round(Math.min(1,Math.max(0,oe))*100)}%`},counter(L,q,oe){let H=B.get(L);if(oe===null){H==null||H.row.remove(),B.delete(L),Z=null;return}if(!H){Z=null;const ue=Ne("strong"),ze=Ne("div",{class:"toki-counter"},[Ne("span",{text:Tn(q)}),ue]);d.append(ze),H={row:ze,value:ue},B.set(L,H)}H.value.textContent!==oe&&((H.value.textContent||"").length!==oe.length&&(Z=null),H.value.textContent=Tn(oe))},say(L,q=4){m.textContent=Tn(L),m.hidden=!L,Z=null,window.clearTimeout(Y),L&&(Y=window.setTimeout(()=>{m.hidden=!0,Z=null},q*1e3))},crosshair(L){y.hidden=!L},canvas:c},Ce=()=>{var L;pe.objective("");for(const q of[...z.keys()])pe.meter(q,"",null);for(const q of[...B.keys()])pe.counter(q,"",null);pe.say(""),pe.crosshair(!1),(L=c.getContext("2d"))==null||L.clearRect(0,0,c.width,c.height)};let be=a?"preview":"title",Ee=!1,Fe={title:"",reason:"",results:[],newBest:!1};const it=(L,q)=>typeof L=="string"||typeof L=="number"?String(L).replace(/\s+/g," ").trim().slice(0,q):"",Xe={renderer:w,audio:{ctx:V,out:I},hud:pe,owns:L=>NC.has(L)&&pn.owns(L),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(L,q){const oe=document.createElement("canvas");return oe.width=Math.max(1,Math.min(4096,Math.floor(L))),oe.height=Math.max(1,Math.min(4096,Math.floor(q))),oe},end(L){if(be!=="playing")return;be="ended",Ee=!!(L!=null&&L.won),Ye.releaseAll(),Me();const q=Math.max(0,Math.floor(ge.snapshot().score||0)),oe=(Array.isArray(L==null?void 0:L.results)?L.results:[]).slice(0,6).map(ue=>({label:it(ue==null?void 0:ue.label,24),value:it(ue==null?void 0:ue.value,24)})).filter(ue=>ue.label&&ue.value),H=q>r;H&&(r=q,s()),Fe={title:it(L==null?void 0:L.title,40),reason:it(L==null?void 0:L.reason,160),results:oe,newBest:H},pn.gameOver(q,Ee),le("ended")},store:{get:L=>i[L],set(L,q){L.length>32||Object.keys(i).length>=16&&!(L in i)||(i[L]=typeof q=="string"?q.slice(0,120):q,s())}}};if(a){const L=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(L),p.hidden=!0;const q=new lm;q.background=new Ue(1645345),q.add(new vy(14673663,2105898,1.1));const oe=new Vd(16777215,2.4);oe.position.set(3,5,4),oe.castShadow=!0,q.add(oe);const H=new Vd(10467327,1.2);H.position.set(-4,2,-3),q.add(H);const ue=new Gt(new fm(1.6,48),new ot({color:2369070,roughness:.9}));ue.rotation.x=-Math.PI/2,ue.receiveShadow=!0,q.add(ue);const ze=n.preview?n.preview(Xe,L):new Dt,Se=new Zr().setFromObject(ze),tt=Se.getSize(new D),Tt=Se.getCenter(new D),Nt=1.5/Math.max(tt.x,tt.y,tt.z,.001),Wt=new Dt;ze.position.sub(Tt),Wt.add(ze),Wt.scale.setScalar(Nt),Wt.position.y=tt.y*Nt/2+.02,q.add(Wt);const Mn=new $n(38,1,.1,50);Mn.position.set(2.1,1.5,2.6),Mn.lookAt(0,.7,0);const Hn=()=>{const Xt=e.clientWidth||1,Gn=e.clientHeight||1;w.setSize(Xt,Gn,!1),Mn.aspect=Xt/Gn,Mn.updateProjectionMatrix()};new ResizeObserver(Hn).observe(e),Hn();let Zi=0;const Di=Xt=>{l||(Wt.rotation.y=Xt*6e-4),w.info.reset(),w.render(q,Mn),Zi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zi,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:mu,audioPeak:0,camera:[Mn.position.x,Mn.position.y,Mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Zi===3&&pn.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const Je=bC.filter(L=>typeof n.actions[L]=="string"),Ye=new PC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{be==="playing"?Ke():be==="paused"&&$e==="pause"&&rt()},onTouch:()=>{re=!0,ae()},onStick:L=>{x.hidden=!L,L&&(x.style.left=`${L.x}px`,x.style.top=`${L.y}px`,x.firstElementChild.style.transform=`translate(${L.dx}px, ${L.dy}px)`)}});for(const L of Je){const q=Ne("button",{type:"button",class:`toki-touch toki-touch-${L}`,text:Tn(n.actions[L])}),oe=H=>ue=>{ue.preventDefault(),Ye.setTouchAction(L,H)};q.addEventListener("pointerdown",oe(!0));for(const H of["pointerup","pointercancel","pointerleave"])q.addEventListener(H,oe(!1));S.append(q)}let ne=!1;const me=()=>{var L;if(Ye.device==="keyboard")try{const q=u.requestPointerLock();(L=q==null?void 0:q.catch)==null||L.call(q,()=>{})}catch{}},Me=()=>{document.pointerLockElement&&document.exitPointerLock(),ne=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ne=!0:ne&&be==="playing"&&(ne=!1,Ke())}),document.addEventListener("visibilitychange",()=>{document.hidden&&be==="playing"&&Ke()}),u.addEventListener("pointerdown",L=>{window.focus(),be==="playing"&&L.pointerType==="mouse"&&me()});const ge=n.setup(Xe),Te={};for(const L of n.options||[])Te[L.id]=((xe=L.choices[0])==null?void 0:xe.id)??"";let qe=0,ke=0;const je=()=>{Ce(),Ye.releaseAll(),ge.start({...Te}),qe=0,ke=0,k=0,be="playing",le(null),V.resume(),pn.gameplayStart(),me(),C=!1,b=0},Ke=()=>{be==="playing"&&(be="paused",Ye.releaseAll(),Me(),V.suspend(),le("pause"))},rt=()=>{be==="paused"&&(be="playing",le(null),V.resume(),me())},U=()=>{Ce(),be="title",V.resume(),le("title")};pn.onPause(()=>Ke()),pn.onContinue(()=>{be!=="ended"||Ee||!yv||!ge.resume||(Ye.releaseAll(),ge.resume(),be="playing",le(null),V.resume())}),window.addEventListener("keydown",L=>{L.code!=="Enter"||L.repeat||$e!=="title"&&$e!=="ended"&&$e!=="pause"||(L.preventDefault(),$e==="pause"?rt():je())});const Et=L=>{var q;L&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&L.focus({preventScroll:!0})};let $e=null,re=!1;function ae(){const L=re&&$e===null;S.hidden===L&&(Z=null,de=!0),S.hidden=!L,E.hidden=!L}let Ae="title";const _e=(L,q,oe,H=!1)=>Ne("button",{id:L,type:"button",class:H?"toki-button toki-primary":"toki-button",text:q,onclick:oe}),Oe=(L,q,oe,H)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:L}),Ne("div",{class:"toki-segmented",role:"group","aria-label":L},q.map(ue=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(oe()===ue.id),text:ue.label,onclick:()=>{H(ue.id),le($e)}})))]),R=(L,q,oe,H,ue,ze)=>{const Se=Ne("input",{type:"range",min:q,max:oe,step:H,value:ue,"aria-label":L,oninput:()=>{ze(Number(Se.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:L}),Se])},T=(L,q,oe)=>{const H=Ne("input",{type:"checkbox","aria-label":L,oninput:()=>{oe(H.checked),s()}});return H.checked=q,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:L}),H])},W=()=>xm.length>0&&pn.hasStore()?_e("toki-store","Store",()=>pn.openStore()):null;function le(L){if($e=L,ae(),M.hidden=L===null,M.dataset.screen=L??"",p.hidden=be!=="playing"&&be!=="paused",Z=null,L===null){M.replaceChildren(),Et(u);return}let q;if(L==="title")q=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:Tn(n.title)}),Ne("p",{class:"toki-tagline",text:Tn(n.tagline)}),Ne("p",{class:"toki-briefing",text:Tn(n.briefing)}),...(n.options||[]).map(oe=>Oe(Tn(oe.label),oe.choices.map(H=>({id:H.id,label:Tn(H.label)})),()=>Te[oe.id],H=>{Te[oe.id]=H})),Ne("div",{class:"toki-row"},[_e("toki-play","Play",je,!0),W(),_e("toki-settings","Settings",()=>{Ae="title",le("settings")}),_e("toki-controls","Controls",()=>{Ae="title",le("controls")})])]);else if(L==="pause")q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[_e("toki-resume","Resume",rt,!0),W(),_e("toki-settings","Settings",()=>{Ae="pause",le("settings")}),_e("toki-controls","Controls",()=>{Ae="pause",le("controls")}),_e("toki-restart","Restart",je),_e("toki-title","Quit to title",U)])]);else if(L==="ended"){const oe=Math.max(0,Math.floor(ge.snapshot().score||0)),H=ue=>ue.toLocaleString("en-US");q=Ne("div",{class:`toki-panel toki-ended ${Ee?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:Ee?"Run complete":"Run over"}),Ne("h2",{text:Tn(Fe.title)||(Ee?"You made it":"Not this time")}),Fe.reason?Ne("p",{class:"toki-briefing",text:Tn(Fe.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:H(oe)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:Fe.newBest?"New best":"Best"}),Ne("strong",{text:H(Math.max(r,oe))})])]),Fe.results.length?Ne("dl",{class:"toki-results"},Fe.results.flatMap(ue=>[Ne("dt",{text:Tn(ue.label)}),Ne("dd",{text:Tn(ue.value)})])):null,Ne("div",{class:"toki-row"},[_e("toki-again","Play again",je,!0),!Ee&&yv&&ge.resume&&pn.hasContinue()?_e("toki-continue","Continue",()=>pn.offerContinue()):null,W(),_e("toki-title","Title",U)])])}else if(L==="settings")q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,oe=>{t.volume=oe,I.gain.value=oe}),R("Look sensitivity",.2,3,.1,t.sensitivity,oe=>{t.sensitivity=oe}),T("Invert look up and down",t.invertY,oe=>{t.invertY=oe}),Oe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,oe=>{t.quality=oe,w.shadowMap.enabled=oe!=="low",P=1,C=!1,b=0,O(),s()}),T("Reduce motion",t.reducedMotion,oe=>{t.reducedMotion=oe}),Ne("div",{class:"toki-row"},[_e("toki-back","Back",()=>le(Ae),!0)])]);else{const oe=[["Move",vv[0][1],"Left stick"],["Look",vv[1][1],"Right stick"],...Je.map(H=>[n.actions[H],_v[H].keyboard,_v[H].controller]),["Pause","Esc or P","Start"]];q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},oe.map(([H,ue,ze])=>Ne("tr",{},[Ne("th",{text:H}),Ne("td",{text:ue}),Ne("td",{text:ze})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[_e("toki-back","Back",()=>le(Ae),!0)])])}M.replaceChildren(q),M.scrollTop=0,Et(q.querySelector(".toki-primary"))}const se=()=>{var oe;const L=e.clientWidth||1,q=e.clientHeight||1;O(),w.setSize(L,q,!1),ge.camera.aspect=L/q,ge.camera.updateProjectionMatrix(),c.width=L,c.height=q,Z=null,de=!0,(oe=ge.resize)==null||oe.call(ge,L,q)};new ResizeObserver(se).observe(e),se();const he=new D,fe=new D;let ee=mu;const ie=()=>{const L=ge.scene,q={...mu,environment:L.environment!==null,fog:L.fog!==null,post:typeof ge.render=="function"};return L.traverseVisible(oe=>{if(oe instanceof Uc){q.lights+=1,oe.castShadow&&(q.shadowLights+=1);return}if(!(oe instanceof Gt))return;q.meshes+=1,oe.castShadow&&(q.casters+=1);const H=Array.isArray(oe.material)?oe.material[0]:oe.material;H&&(H instanceof ot?(q.lit+=1,(H.map||H.bumpMap||H.normalMap||H.roughnessMap)&&(q.textured+=1),(H.bumpMap||H.normalMap)&&(q.relief+=1),(q.environment||H.envMap)&&(q.reflecting+=1)):H instanceof hE||H instanceof fE||H instanceof _g?(q.lit+=1,(H.map||H.bumpMap||H.normalMap)&&(q.textured+=1),(H.bumpMap||H.normalMap)&&(q.relief+=1),!(H instanceof _g)&&H.envMap&&(q.reflecting+=1)):H instanceof ws?q.unlit+=1:q.custom+=1)}),q},ve=[];let N=performance.now(),te=0,j=0;const we=L=>{var Tt;const q=(L-N)/1e3;N=L;const oe=Math.min(Math.max(q,0),1/20);if(j+=1,de){de=!1;const Nt=pe.layout();for(const Wt of Re)Wt(Nt)}be==="playing"?(Ye.beginFrame(oe),ge.update(oe,Ye),qe+=1,ke+=oe):(be==="title"||be==="ended")&&((Tt=ge.idle)==null||Tt.call(ge,oe)),w.info.reset(),ge.render?ge.render(w):w.render(ge.scene,ge.camera);const H=q>.25;be!=="paused"&&!H&&(ve.push(q),ve.length>90&&ve.shift());const ue=ve.reduce((Nt,Wt)=>Nt+Wt,0)/Math.max(1,ve.length),ze=ue>0?1/ue:0;if(j%6===0&&V.state==="running"){G.getFloatTimeDomainData(X);let Nt=0;for(let Wt=0;Wt<X.length;Wt+=1)Nt+=X[Wt]*X[Wt];k=Math.max(k,Math.sqrt(Nt/X.length))}if(H)te=0;else if(be!=="paused"&&ve.length>=45&&!C){if(b>0)ze<b*1.1&&(C=!0,P=1,O(),ve.length=0),b=0,te=0;else if(te=ze<50?te+q:0,te>1.5&&P>.5){const Nt=P===1;Nt&&(b=ze),P=Math.max(.5,P*(Nt?.7:.85)),O(),te=0,ve.length=0}}(j===2||j%60===0)&&(ee=ie());const Se=ge.snapshot();ge.camera.getWorldPosition(fe),ge.camera.getWorldDirection(he);const tt={phase:be,score:Math.max(0,Math.floor(Se.score||0)),progress:Math.min(1,Math.max(0,Se.progress||0)),health:Math.min(1,Math.max(0,Se.health??1)),stats:Se.stats||{},tick:qe,runSeconds:ke,fps:ze,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:ee,audioPeak:k,camera:[fe.x,fe.y,fe.z],yaw:Math.atan2(he.x,he.z),pitch:Math.asin(Math.max(-1,Math.min(1,he.y))),device:Ye.device};pn.report(tt),j===2&&pn.ready(),window.requestAnimationFrame(we)};le("title"),window.requestAnimationFrame(we)}function FC(){const n=pa.useRef(null),e=pa.useRef(!1);return pa.useEffect(()=>{e.current||!n.current||(e.current=!0,UC(AC,n.current))},[]),Nv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Fx(document.getElementById("root")).render(Nv.jsx(FC,{}));
