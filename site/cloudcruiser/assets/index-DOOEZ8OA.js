(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="172",ru=0,dl=1,ou=2,Kc=1,au=2,Tn=3,In=0,Ue=1,We=2,Zn=0,Bi=1,Er=2,fl=3,pl=4,lu=5,ai=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,Uo=204,Fo=205,vu=206,_u=207,xu=208,yu=209,Mu=210,Su=211,bu=212,wu=213,Tu=214,Oo=0,Bo=1,zo=2,Vi=3,Ho=4,Go=5,Vo=6,Wo=7,jc=0,Au=1,Eu=2,Kn=0,Cu=1,Ru=2,Pu=3,$c=4,Lu=5,Iu=6,Du=7,ml="attached",ku="detached",Jc=300,Wi=301,Xi=302,Xo=303,Yo=304,Fr=306,Yi=1e3,Wn=1001,Cr=1002,Fe=1003,Qc=1004,ps=1005,Xe=1006,xr=1007,Cn=1008,Dn=1009,th=1010,eh=1011,ws=1012,La=1013,di=1014,cn=1015,Ls=1016,Ia=1017,Da=1018,qi=1020,nh=35902,ih=1021,sh=1022,$e=1023,rh=1024,oh=1025,zi=1026,Zi=1027,ka=1028,Na=1029,ah=1030,Ua=1031,Fa=1033,yr=33776,Mr=33777,Sr=33778,br=33779,qo=35840,Zo=35841,Ko=35842,jo=35843,$o=36196,Jo=37492,Qo=37496,ta=37808,ea=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,wr=36492,pa=36494,ma=36495,lh=36283,ga=36284,va=36285,_a=36286,ch=2200,hh=2201,Nu=2202,Ts=2300,As=2301,Wr=2302,Ni=2400,Ui=2401,Rr=2402,Oa=2500,Uu=2501,Fu=0,uh=1,xa=2,Ou=3200,Bu=3201,dh=0,zu=1,Gn="",Ee="srgb",Oe="srgb-linear",Pr="linear",ie="srgb",vi=7680,gl=519,Hu=512,Gu=513,Vu=514,fh=515,Wu=516,Xu=517,Yu=518,qu=519,ya=35044,vl="300 es",Rn=2e3,Lr=2001;class mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const vs=Math.PI/180,Ki=180/Math.PI;function Je(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[r&255]+Re[r>>8&255]+Re[r>>16&255]+Re[r>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Ht(r,t,e){return Math.max(t,Math.min(e,r))}function Ba(r,t){return(r%t+t)%t}function Zu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ku(r,t,e){return r!==t?(e-r)/(t-r):0}function _s(r,t,e){return(1-e)*r+e*t}function ju(r,t,e,n){return _s(r,t,1-Math.exp(-e*n))}function $u(r,t=1){return t-Math.abs(Ba(r,t*2)-t)}function Ju(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Qu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function td(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ed(r,t){return r+Math.random()*(t-r)}function nd(r){return r*(.5-Math.random())}function id(r){r!==void 0&&(_l=r);let t=_l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(r){return r*vs}function rd(r){return r*Ki}function od(r){return(r&r-1)===0&&r!==0}function ad(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ld(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function cd(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Xn={DEG2RAD:vs,RAD2DEG:Ki,generateUUID:Je,clamp:Ht,euclideanModulo:Ba,mapLinear:Zu,inverseLerp:Ku,lerp:_s,damp:ju,pingpong:$u,smoothstep:Ju,smootherstep:Qu,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:od,ceilPowerOfTwo:ad,floorPowerOfTwo:ld,setQuaternionFromProperEuler:cd,normalize:ee,denormalize:an};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,s,o,a,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],x=i[4],y=i[7],P=i[2],T=i[5],C=i[8];return s[0]=o*_+a*v+l*P,s[3]=o*m+a*x+l*T,s[6]=o*p+a*y+l*C,s[1]=c*_+h*v+u*P,s[4]=c*m+h*x+u*T,s[7]=c*p+h*y+u*C,s[2]=d*_+f*v+g*P,s[5]=d*m+f*x+g*T,s[8]=d*p+f*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new Nt;function ph(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Es(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hd(){const r=Es("canvas");return r.style.display="block",r}const xl={};function ki(r){r in xl||(xl[r]=!0,console.warn(r))}function ud(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function dd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const yl=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ml=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const r={enabled:!0,workingColorSpace:Oe,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ie&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?Pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Oe]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:yl,fromXYZ:Ml,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:yl,fromXYZ:Ml,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),r}const Xt=pd();function Ln(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let _i;class md{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_i===void 0&&(_i=Es("canvas")),_i.width=t.width,_i.height=t.height;const n=_i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Es("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ln(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Je(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Yr(i[o].image)):s.push(Yr(i[o]))}else s=Yr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Yr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?md.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class _e extends mi{constructor(t=_e.DEFAULT_IMAGE,e=_e.DEFAULT_MAPPING,n=Wn,i=Wn,s=Xe,o=Cn,a=$e,l=Dn,c=_e.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Je(),this.name="",this.source=new mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_e.DEFAULT_IMAGE=null;_e.DEFAULT_MAPPING=Jc;_e.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,P=(p+1)/2,T=(h+d)/4,C=(u+_)/4,L=(g+m)/4;return x>y&&x>P?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=T/n,s=C/n):y>P?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=L/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=C/s,i=L/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new _e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new mh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends _d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gh extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class we{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),T=Math.atan2(P,p*v);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new E,Sl=new we;class kn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Bs.subVectors(this.max,rs),xi.subVectors(t.a,rs),yi.subVectors(t.b,rs),Mi.subVectors(t.c,rs),Nn.subVectors(yi,xi),Un.subVectors(Mi,yi),Jn.subVectors(xi,Mi);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Jn.z,Jn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Jn.z,0,-Jn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Jn.y,Jn.x,0];return!Zr(e,xi,yi,Mi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,xi,yi,Mi,Bs))?!1:(zs.crossVectors(Nn,Un),e=[zs.x,zs.y,zs.z],Zr(e,xi,yi,Mi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xn=[new E,new E,new E,new E,new E,new E,new E,new E],nn=new E,Os=new kn,xi=new E,yi=new E,Mi=new E,Nn=new E,Un=new E,Jn=new E,rs=new E,Bs=new E,zs=new E,Qn=new E;function Zr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Qn.fromArray(r,s);const a=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const yd=new kn,os=new E,Kr=new E;class pn{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Kr)),this.expandByPoint(os.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new E,jr=new E,Hs=new E,Fn=new E,$r=new E,Gs=new E,Jr=new E;class Is{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(jr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Hs),a=Fn.dot(this.direction),l=-Fn.dot(Hs),c=Fn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jr).addScaledVector(Hs,d),f}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),i=yn.dot(yn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,i,s){$r.subVectors(e,t),Gs.subVectors(n,t),Jr.crossVectors($r,Gs);let o=this.direction.dot(Jr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fn.subVectors(this.origin,t);const l=a*this.direction.dot(Gs.crossVectors(Fn,Gs));if(l<0)return null;const c=a*this.direction.dot($r.cross(Fn));if(c<0||l+c>o)return null;const h=-a*Fn.dot(Jr);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Si.setFromMatrixColumn(t,0).length(),s=1/Si.setFromMatrixColumn(t,1).length(),o=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){const i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),On.crossVectors(n,Ge),On.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),On.crossVectors(n,Ge)),On.normalize(),Vs.crossVectors(Ge,On),i[0]=On.x,i[4]=Vs.x,i[8]=Ge.x,i[1]=On.y,i[5]=Vs.y,i[9]=Ge.y,i[2]=On.z,i[6]=Vs.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],P=n[15],T=i[0],C=i[4],L=i[8],b=i[12],M=i[1],R=i[5],O=i[9],F=i[13],W=i[2],q=i[6],X=i[10],j=i[14],z=i[3],Y=i[7],nt=i[11],rt=i[15];return s[0]=o*T+a*M+l*W+c*z,s[4]=o*C+a*R+l*q+c*Y,s[8]=o*L+a*O+l*X+c*nt,s[12]=o*b+a*F+l*j+c*rt,s[1]=h*T+u*M+d*W+f*z,s[5]=h*C+u*R+d*q+f*Y,s[9]=h*L+u*O+d*X+f*nt,s[13]=h*b+u*F+d*j+f*rt,s[2]=g*T+_*M+m*W+p*z,s[6]=g*C+_*R+m*q+p*Y,s[10]=g*L+_*O+m*X+p*nt,s[14]=g*b+_*F+m*j+p*rt,s[3]=v*T+x*M+y*W+P*z,s[7]=v*C+x*R+y*q+P*Y,s[11]=v*L+x*O+y*X+P*nt,s[15]=v*b+x*F+y*j+P*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,P=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=e*v+n*x+i*y+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=v*C,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*C,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*C,t[4]=x*C,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*C,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=P*C,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,v=l*c,x=l*h,y=l*u,P=n.x,T=n.y,C=n.z;return i[0]=(1-(_+p))*P,i[1]=(f+y)*P,i[2]=(g-x)*P,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+x)*C,i[9]=(m-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),a=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],sn.copy(this);const c=1/s,h=1/o,u=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Rn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Rn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Lr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Rn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let g,_;if(a===Rn)g=(o+s)*u,_=-2*u;else if(a===Lr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new E,sn=new Ut,Md=new E(0,0,0),Sd=new E(1,1,1),On=new E,Vs=new E,Ge=new E,bl=new Ut,wl=new we;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bd=0;const Tl=new E,bi=new we,Mn=new Ut,Ws=new E,as=new E,wd=new E,Td=new we,Al=new E(1,0,0),El=new E(0,1,0),Cl=new E(0,0,1),Rl={type:"added"},Ad={type:"removed"},wi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class le extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Je(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new E,e=new fn,n=new we,i=new E(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Nt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(as,Ws,this.up):Mn.lookAt(Ws,as,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(Mn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}le.DEFAULT_UP=new E(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new E,Sn=new E,to=new E,bn=new E,Ti=new E,Ai=new E,Pl=new E,eo=new E,no=new E,io=new E,so=new jt,ro=new jt,oo=new jt;class ln{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rn.subVectors(t,e),i.cross(rn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){rn.subVectors(i,e),Sn.subVectors(n,e),to.subVectors(t,e);const o=rn.dot(rn),a=rn.dot(Sn),l=rn.dot(to),c=Sn.dot(Sn),h=Sn.dot(to),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(a,bn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return so.setScalar(0),ro.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(t,e),ro.fromBufferAttribute(t,n),oo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(so,s.x),o.addScaledVector(ro,s.y),o.addScaledVector(oo,s.z),o}static isFrontFacing(t,e,n,i){return rn.subVectors(n,e),Sn.subVectors(t,e),rn.cross(Sn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),rn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ti.subVectors(i,n),Ai.subVectors(s,n),eo.subVectors(t,n);const l=Ti.dot(eo),c=Ai.dot(eo);if(l<=0&&c<=0)return e.copy(n);no.subVectors(t,i);const h=Ti.dot(no),u=Ai.dot(no);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ti,o);io.subVectors(t,s);const f=Ti.dot(io),g=Ai.dot(io);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ai,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pl.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Pl,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ti,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function ao(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=Ba(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ao(o,s,t+1/3),this.g=ao(o,s,t),this.b=ao(o,s,t-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ee){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return Xt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ht(Pe.r*255,0,255))*65536+Math.round(Ht(Pe.g*255,0,255))*256+Math.round(Ht(Pe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,i=Pe.g,s=Pe.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ee){Xt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,i=Pe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Xs);const n=_s(Bn.h,Xs.h,e),i=_s(Bn.s,Xs.s,e),s=_s(Bn.l,Xs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new ct;ct.NAMES=vh;let Ed=0;class dn extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Je(),this.name="",this.type="Material",this.blending=Bi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ci extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new E,Ys=new ht;class me{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=an(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=an(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=an(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=an(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),t}}class _h extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xh extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cd=0;const Ze=new Ut,lo=new le,Ei=new E,Ve=new kn,ls=new kn,be=new E;class Me extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Je(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?xh:_h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Nt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ve.min,ls.min),Ve.expandByPoint(be),be.addVectors(Ve.max,ls.max),Ve.expandByPoint(be)):(Ve.expandByPoint(ls.min),Ve.expandByPoint(ls.max))}Ve.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)be.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(be));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)be.fromBufferAttribute(a,c),l&&(Ei.fromBufferAttribute(t,c),be.add(Ei)),i=Math.max(i,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new E,l[L]=new E;const c=new E,h=new E,u=new E,d=new ht,f=new ht,g=new ht,_=new E,m=new E;function p(L,b,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(_),a[b].add(_),a[M].add(_),l[L].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,b=v.length;L<b;++L){const M=v[L],R=M.start,O=M.count;for(let F=R,W=R+O;F<W;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new E,y=new E,P=new E,T=new E;function C(L){P.fromBufferAttribute(i,L),T.copy(P);const b=a[L];x.copy(b),x.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(T,b);const R=y.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,b=v.length;L<b;++L){const M=v[L],R=M.start,O=M.count;for(let F=R,W=R+O;F<W;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new E,s=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new Ut,ti=new Is,qs=new pn,Il=new E,Zs=new E,Ks=new E,js=new E,co=new E,$s=new E,Dl=new E,Js=new E;class se extends le{constructor(t=new Me,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){$s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(co.fromBufferAttribute(u,t),o?$s.addScaledVector(co,h):$s.addScaledVector(co.sub(e),h))}e.add($s)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),ti.copy(t.ray).recast(t.near),!(qs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(qs,Il)===null||ti.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Ll.copy(s).invert(),ti.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=x;y<P;y+=3){const T=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);i=Qs(this,p,t,n,c,h,u,T,C,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=Qs(this,o,t,n,c,h,u,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,P=x;y<P;y+=3){const T=y,C=y+1,L=y+2;i=Qs(this,p,t,n,c,h,u,T,C,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,y=m+2;i=Qs(this,o,t,n,c,h,u,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Rd(r,t,e,n,i,s,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===In,a),l===null)return null;Js.copy(a),Js.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:r}}function Qs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Zs),r.getVertexPosition(l,Ks),r.getVertexPosition(c,js);const h=Rd(r,t,e,n,Zs,Ks,js,Dl);if(h){const u=new E;ln.getBarycoord(Dl,Zs,Ks,js,u),i&&(h.uv=ln.getInterpolatedAttribute(i,a,l,c,u,new ht)),s&&(h.uv1=ln.getInterpolatedAttribute(s,a,l,c,u,new ht)),o&&(h.normal=ln.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};ln.getNormal(Zs,Ks,js,d.normal),h.face=d,h.barycoord=u}return h}class Ds extends Me{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,p,v,x,y,P,T,C,L,b){const M=y/C,R=P/L,O=y/2,F=P/2,W=T/2,q=C+1,X=L+1;let j=0,z=0;const Y=new E;for(let nt=0;nt<X;nt++){const rt=nt*R-F;for(let ft=0;ft<q;ft++){const B=ft*M-O;Y[_]=B*v,Y[m]=rt*x,Y[p]=W,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ft/C),u.push(1-nt/L),j+=1}}for(let nt=0;nt<L;nt++)for(let rt=0;rt<C;rt++){const ft=d+rt+q*nt,B=d+rt+q*(nt+1),N=d+(rt+1)+q*(nt+1),K=d+(rt+1)+q*nt;l.push(ft,B,K),l.push(B,N,K),z+=6}a.addGroup(f,z,b),f+=z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(r){const t={};for(let e=0;e<r.length;e++){const n=ji(r[e]);for(const i in n)t[i]=n[i]}return t}function Pd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function yh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const Ld={clone:ji,merge:ke};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ze extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new E,kl=new ht,Nl=new ht;class Ne extends Mh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Nl),e.subVectors(Nl,kl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Ri=1;class kd extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ne(Ci,Ri,t,e);i.layers=this.layers,this.add(i);const s=new Ne(Ci,Ri,t,e);s.layers=this.layers,this.add(s);const o=new Ne(Ci,Ri,t,e);o.layers=this.layers,this.add(o);const a=new Ne(Ci,Ri,t,e);a.layers=this.layers,this.add(a);const l=new Ne(Ci,Ri,t,e);l.layers=this.layers,this.add(l);const c=new Ne(Ci,Ri,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sh extends _e{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ds(5,5,5),s=new ze({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Zn});s.uniforms.tEquirect.value=e;const o=new se(i,s),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Xe),new kd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Ha{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(t),this.density=e}clone(){return new Ha(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ud extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ya,this.updateRanges=[],this.version=0,this.uuid=Je()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const De=new E;class Ga{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=an(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=an(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=an(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=an(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ul=new E,Fl=new jt,Ol=new jt,Od=new E,Bl=new Ut,tr=new E,ho=new pn,zl=new Ut,uo=new Is;class Bd extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ml,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingBox.expandByPoint(tr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,tr),this.boundingSphere.expandByPoint(tr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),t.ray.intersectsSphere(ho)!==!1&&(zl.copy(i).invert(),uo.copy(t.ray).applyMatrix4(zl),!(this.boundingBox!==null&&uo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ml?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ku?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Fl.fromBufferAttribute(i.attributes.skinIndex,t),Ol.fromBufferAttribute(i.attributes.skinWeight,t),Ul.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Ol.getComponent(s);if(o!==0){const a=Fl.getComponent(s);Bl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Od.copy(Ul).applyMatrix4(Bl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class bh extends le{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Va extends _e{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Fe,h=Fe,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hl=new Ut,zd=new Ut;class Wa{constructor(t=[],e=[]){this.uuid=Je(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:zd;Hl.multiplyMatrices(a,e[s]),Hl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Va(e,t,t,$e,cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new bh),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ir extends me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Pi=new Ut,Gl=new Ut,er=[],Vl=new kn,Hd=new Ut,cs=new se,hs=new pn;class wh extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Vl.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),hs.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Pi),Gl.multiplyMatrices(n,Pi),cs.matrixWorld=Gl,cs.raycast(t,er);for(let o=0,a=er.length;o<a;o++){const l=er[o];l.instanceId=s,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(i*this.count),i,this.count,ka,cn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const fo=new E,Gd=new E,Vd=new Nt;class ri{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fo.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vd.getNormalMatrix(t),i=this.coplanarPoint(fo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new pn,nr=new E;class Xa{constructor(t=new ri,e=new ri,n=new ri,i=new ri,s=new ri,o=new ri){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-f,y-p).normalize(),n[1].setComponents(l+s,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+v).normalize(),n[3].setComponents(l-o,d-h,m-g,y-v).normalize(),n[4].setComponents(l-a,d-u,m-_,y-x).normalize(),e===Rn)n[5].setComponents(l+a,d+u,m+_,y+x).normalize();else if(e===Lr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(nr.x=i.normal.x>0?t.max.x:t.min.x,nr.y=i.normal.y>0?t.max.y:t.min.y,nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Th extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dr=new E,kr=new E,Wl=new Ut,us=new Is,ir=new pn,po=new E,Xl=new E;class Ya extends le{constructor(t=new Me,e=new Th){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Dr.fromBufferAttribute(e,i-1),kr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Dr.distanceTo(kr);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(i),ir.radius+=s,t.ray.intersectsSphere(ir)===!1)return;Wl.copy(i).invert(),us.copy(t.ray).applyMatrix4(Wl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),x=sr(this,t,us,l,p,v);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=sr(this,t,us,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=sr(this,t,us,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=sr(this,t,us,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Dr.fromBufferAttribute(o,i),kr.fromBufferAttribute(o,s),e.distanceSqToSegment(Dr,kr,po,Xl)>n)return;po.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(po);if(!(l<t.near||l>t.far))return{distance:l,point:Xl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Yl=new E,ql=new E;class Wd extends Ya{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Yl.fromBufferAttribute(e,i),ql.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yl.distanceTo(ql);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xd extends Ya{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ah extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zl=new Ut,Ma=new Is,rr=new pn,or=new E;class qa extends le{constructor(t=new Me,e=new Ah){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=s,t.ray.intersectsSphere(rr)===!1)return;Zl.copy(i).invert(),Ma.copy(t.ray).applyMatrix4(Zl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);or.fromBufferAttribute(u,m),Kl(or,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)or.fromBufferAttribute(u,g),Kl(or,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Kl(r,t,e,n,i,s,o){const a=Ma.distanceSqToPoint(r);if(a<e){const l=new E;Ma.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Te extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yd extends _e{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Eh extends _e{constructor(t,e,n,i,s,o,a,l,c,h=zi){if(h!==zi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=di),n===void 0&&h===Zi&&(n=qi),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ht:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,i=[],s=[],o=[],a=new E,l=new Ut;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new E)}s[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ht(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Ht(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends mn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qd extends Za{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ka(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const ar=new E,mo=new Ka,go=new Ka,vo=new Ka;class Sa extends mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ar.subVectors(i[0],i[1]).add(i[0]),c=ar);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ar.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),mo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),go.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),vo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),go.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Zd(r,t){const e=1-r;return e*e*t}function Kd(r,t){return 2*(1-r)*r*t}function jd(r,t){return r*r*t}function xs(r,t,e,n){return Zd(r,t)+Kd(r,e)+jd(r,n)}function $d(r,t){const e=1-r;return e*e*e*t}function Jd(r,t){const e=1-r;return 3*e*e*r*t}function Qd(r,t){return 3*(1-r)*r*r*t}function tf(r,t){return r*r*r*t}function ys(r,t,e,n,i){return $d(r,t)+Jd(r,e)+Qd(r,n)+tf(r,i)}class Ch extends mn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,i.x,s.x,o.x,a.x),ys(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ef extends mn{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(t,i.x,s.x,o.x,a.x),ys(t,i.y,s.y,o.y,a.y),ys(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rh extends mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends mn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends mn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xs(t,i.x,s.x,o.x),xs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sf extends mn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xs(t,i.x,s.x,o.x),xs(t,i.y,s.y,o.y),xs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lh extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jl(a,l.x,c.x,h.x,u.x),jl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:Sa,CubicBezierCurve:Ch,CubicBezierCurve3:ef,EllipseCurve:Za,LineCurve:Rh,LineCurve3:nf,QuadraticBezierCurve:Ph,QuadraticBezierCurve3:sf,SplineCurve:Lh});class rf extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new $l[i.type]().fromJSON(i))}return this}}class Jl extends rf{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Ph(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Ch(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Za(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hi extends Me{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function v(){const y=new E,P=new E;let T=0;const C=(e-t)/n;for(let L=0;L<=s;L++){const b=[],M=L/s,R=M*(e-t)+t;for(let O=0;O<=i;O++){const F=O/i,W=F*l+a,q=Math.sin(W),X=Math.cos(W);P.x=R*q,P.y=-M*n+m,P.z=R*X,u.push(P.x,P.y,P.z),y.set(q,C,X).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-M),b.push(g++)}_.push(b)}for(let L=0;L<i;L++)for(let b=0;b<s;b++){const M=_[b][L],R=_[b+1][L],O=_[b+1][L+1],F=_[b][L+1];(t>0||b!==0)&&(h.push(M,R,F),T+=3),(e>0||b!==s-1)&&(h.push(R,O,F),T+=3)}c.addGroup(p,T,0),p+=T}function x(y){const P=g,T=new ht,C=new E;let L=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const R=g;for(let O=0;O<=i;O++){const W=O/i*l+a,q=Math.cos(W),X=Math.sin(W);C.x=b*X,C.y=m*M,C.z=b*q,u.push(C.x,C.y,C.z),d.push(0,M,0),T.x=q*.5+.5,T.y=X*.5*M+.5,f.push(T.x,T.y),g++}for(let O=0;O<i;O++){const F=P+O,W=R+O;y===!0?h.push(W,W+1,F):h.push(W+1,W,F),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends hi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ja(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $a extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new E,y=new E,P=new E;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],y),f(e[T+2],P),l(x,y,P,v)}function l(v,x,y,P){const T=P+1,C=[];for(let L=0;L<=T;L++){C[L]=[];const b=v.clone().lerp(y,L/T),M=x.clone().lerp(y,L/T),R=T-L;for(let O=0;O<=R;O++)O===0&&L===T?C[L][O]=b:C[L][O]=b.clone().lerp(M,O/R)}for(let L=0;L<T;L++)for(let b=0;b<2*(T-L)-1;b++){const M=Math.floor(b/2);b%2===0?(d(C[L][M+1]),d(C[L+1][M]),d(C[L][M])):(d(C[L][M+1]),d(C[L+1][M+1]),d(C[L+1][M]))}}function c(v){const x=new E;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(v),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const v=new E;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const y=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;o.push(y,1-P)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],y=o[v+2],P=o[v+4],T=Math.max(x,y,P),C=Math.min(x,y,P);T>.9&&C<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,x){const y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const v=new E,x=new E,y=new E,P=new E,T=new ht,C=new ht,L=new ht;for(let b=0,M=0;b<s.length;b+=9,M+=6){v.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),T.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),P.copy(v).add(x).add(y).divideScalar(3);const R=m(P);_(T,M+0,v,R),_(C,M+2,x,R),_(L,M+4,y,R)}}function _(v,x,y,P){P<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.vertices,t.indices,t.radius,t.details)}}class Ih extends Jl{constructor(t){super(t),this.uuid=Je(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Jl().fromJSON(i))}return this}}const of={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Dh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=uf(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Cs(s,o,e,a,l,f,0),o}};function Dh(r,t,e,n,i){let s,o;if(i===Sf(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Ql(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Ql(s,r[s],r[s+1],o);return o&&Or(o,o.next)&&(Ps(o),o=o.next),o}function pi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||ue(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(r,t,e,n,i,s,o){if(!r)return;!o&&s&&gf(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?lf(r,n,i,s):af(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ps(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=cf(pi(r),t,e),Cs(r,t,e,n,i,s,2)):o===2&&hf(r,t,e,n,i,s):Cs(pi(r),t,e,n,i,s,1);break}}}function af(r){const t=r.prev,e=r,n=r.next;if(ue(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Fi(i,a,s,l,o,c,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lf(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ue(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=ba(f,g,t,e,n),v=ba(_,m,t,e,n);let x=r.prevZ,y=r.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Fi(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Fi(a,h,l,u,c,d,y.x,y.y)&&ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Fi(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Fi(a,h,l,u,c,d,y.x,y.y)&&ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cf(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Or(i,s)&&kh(i,n,n.next,s)&&Rs(i,s)&&Rs(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ps(n),Ps(n.next),n=r=s),n=n.next}while(n!==r);return pi(n)}function hf(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xf(o,a)){let l=Nh(o,a);o=pi(o,o.next),l=pi(l,l.next),Cs(o,t,e,n,i,s,0),Cs(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function uf(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Dh(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(_f(c));for(i.sort(df),s=0;s<i.length;s++)e=ff(i[s],e);return e}function df(r,t){return r.x-t.x}function ff(r,t){const e=pf(r,t);if(!e)return t;const n=Nh(e,r);return pi(n,n.next),pi(e,e.next)}function pf(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Fi(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Rs(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&mf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function mf(r,t){return ue(r.prev,r,t.prev)<0&&ue(t.next,r,r.next)<0}function gf(r,t,e,n){let i=r;do i.z===0&&(i.z=ba(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,vf(i)}function vf(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function ba(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function _f(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Fi(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function xf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!yf(r,t)&&(Rs(r,t)&&Rs(t,r)&&Mf(r,t)&&(ue(r.prev,r,t.prev)||ue(r,t.prev,t))||Or(r,t)&&ue(r.prev,r,r.next)>0&&ue(t.prev,t,t.next)>0)}function ue(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Or(r,t){return r.x===t.x&&r.y===t.y}function kh(r,t,e,n){const i=cr(ue(r,t,e)),s=cr(ue(r,t,n)),o=cr(ue(e,n,r)),a=cr(ue(e,n,t));return!!(i!==s&&o!==a||i===0&&lr(r,e,t)||s===0&&lr(r,n,t)||o===0&&lr(e,r,n)||a===0&&lr(e,t,n))}function lr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function cr(r){return r>0?1:r<0?-1:0}function yf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Rs(r,t){return ue(r.prev,r,r.next)<0?ue(r,t,r.next)>=0&&ue(r,r.prev,t)>=0:ue(r,t,r.prev)<0||ue(r,r.next,t)<0}function Mf(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Nh(r,t){const e=new wa(r.i,r.x,r.y),n=new wa(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ql(r,t,e,n){const i=new wa(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ps(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wa(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sf(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Ms{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];tc(t),ec(n,t);let o=t.length;e.forEach(tc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ec(n,e[l]);const a=of.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function tc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ec(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Ja extends $a{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ja(t.radius,t.detail)}}class ks extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*d-o;for(let x=0;x<c;x++){const y=x*u-s;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const x=v+c*p,y=v+c*(p+1),P=v+1+c*(p+1),T=v+1+c*p;f.push(x,y,T),f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nr extends Me{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new E,g=new ht;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,y=v+n+1,P=v+n+2,T=v+1;a.push(x,y,T),a.push(y,P,T)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qa extends Me{constructor(t=new Ih([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(s,3)),this.setAttribute("uv",new oe(o,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ms.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Ms.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=Ms.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],x=v[0]+u,y=v[1]+u,P=v[2]+u;n.push(x,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new Qa(n,t.curveSegments)}}function bf(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Br extends Me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+y,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const x=h[p][v+1],y=h[p][v],P=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&f.push(x,y,T),(p!==n-1||l<Math.PI)&&f.push(y,P,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ui extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gn extends ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class wf extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tf extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function hr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Af(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ef(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function nc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Uh(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Ns{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Cf extends Ns{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ni,endingEnd:Ni}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ui:s=t,a=2*e-n;break;case Rr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ui:o=t,l=2*n-e;break;case Rr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+v*o[c+P]+x*o[l+P]+y*o[u+P];return s}}class Fh extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class Rf extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class vn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case As:e=this.InterpolantFactoryMethodLinear;break;case Wr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return Wr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Af(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=As;class ts extends vn{constructor(t,e,n){super(t,e,n)}}ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ts;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;class Oh extends vn{}Oh.prototype.ValueTypeName="color";class $i extends vn{}$i.prototype.ValueTypeName="number";class Pf extends Ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)we.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Ji extends vn{InterpolantFactoryMethodLinear(t){return new Pf(this.times,this.values,this.getValueSize(),t)}}Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;class es extends vn{constructor(t,e,n){super(t,e,n)}}es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ts;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;class Qi extends vn{}Qi.prototype.ValueTypeName="vector";class Ta{constructor(t="",e=-1,n=[],i=Oa){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Je(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(If(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(vn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=Ef(l);l=nc(l,1,h),c=nc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new $i(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const m=[],p=[];Uh(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new $i(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Qi,f+".position",d,"pos",i),n(Ji,f+".quaternion",d,"rot",i),n(Qi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Oh;case"quaternion":return Ji;case"bool":case"boolean":return ts;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function If(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Lf(r.type);if(r.times===void 0){const e=[],n=[];Uh(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Yn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Df{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const kf=new Df;class ns{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ns.DEFAULT_MATERIAL_NAME="__DEFAULT";const wn={};class Nf extends Error{constructor(t,e){super(t),this.response=e}}class Bh extends ns{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Yn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(wn[t]!==void 0){wn[t].push({onLoad:e,onProgress:n,onError:i});return}wn[t]=[],wn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=wn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,C=h.length;T<C;T++){const L=h[T];L.onProgress&&L.onProgress(P)}p.enqueue(y),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Nf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Yn.add(t,c);const h=wn[t];delete wn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=wn[t];if(h===void 0)throw this.manager.itemError(t),c;delete wn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Uf extends ns{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Yn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Es("img");function l(){h(),Yn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Ff extends ns{constructor(t){super(t)}load(t,e,n,i){const s=new _e,o=new Uf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class zr extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Of extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new Ut,ic=new E,sc=new E;class tl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ic.setFromMatrixPosition(t.matrixWorld),e.position.copy(ic),sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sc),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bf extends tl{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ki*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zf extends zr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Bf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const rc=new Ut,ds=new E,xo=new E;class Hf extends tl{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(ds),xo.copy(n.position),xo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xo),n.updateMatrixWorld(),i.makeTranslation(-ds.x,-ds.y,-ds.z),rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc)}}class Ss extends zr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class el extends Mh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gf extends tl{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zh extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Vf extends ns{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Yn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Yn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Yn.add(t,l),s.manager.itemStart(t)}}class Wf extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xf{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){we.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;we.multiplyQuaternionsFlat(t,o,t,e,t,n),we.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const nl="\\[\\]\\.:\\/",Yf=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",qf="[^"+nl.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",il),Kf=/(WCOD+)?/.source.replace("WCOD",qf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),Jf=new RegExp("^"+Zf+Kf+jf+$f+"$"),Qf=["material","materials","bones","map"];class tp{constructor(t,e,n){const i=n||Qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Qt{constructor(t,e,n){this.path=e,this.parsedPath=n||Qt.parseTrackName(e),this.node=Qt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Qt.Composite(t,e,n):new Qt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(t){const e=Jf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Qf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=Qt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qt.Composite=tp;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ep{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),l={endingStart:Ni,endingEnd:Ni};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Uu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Oa:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===Nu;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===ch){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ui,i.endingEnd=Ui):(t?i.endingStart=this.zeroSlopeAtStart?Ui:Ni:i.endingStart=Rr,e?i.endingEnd=this.zeroSlopeAtEnd?Ui:Ni:i.endingEnd=Rr)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}}const np=new Float32Array(1);class ip extends mi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;g=new Xf(Qt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Fh(new Float32Array(2),new Float32Array(2),1,np),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?Ta.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Oa),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new ep(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?Ta.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const oc=new Ut;class sp{constructor(t,e,n=0,i=1/0){this.ray=new Is(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return oc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oc),this}intersectObject(t,e=!0,n=[]){return Aa(t,this,n,e),n.sort(ac),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Aa(t[i],this,n,e);return n.sort(ac),n}}function ac(r,t){return r.distance-t.distance}function Aa(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Aa(s[o],t,e,!0)}}function lc(r,t,e,n){const i=rp(n);switch(e){case ih:return r*t;case rh:return r*t;case oh:return r*t*2;case ka:return r*t/i.components*i.byteLength;case Na:return r*t/i.components*i.byteLength;case ah:return r*t*2/i.components*i.byteLength;case Ua:return r*t*2/i.components*i.byteLength;case sh:return r*t*3/i.components*i.byteLength;case $e:return r*t*4/i.components*i.byteLength;case Fa:return r*t*4/i.components*i.byteLength;case yr:case Mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zo:case jo:return Math.max(r,16)*Math.max(t,8)/4;case qo:case Ko:return Math.max(r,8)*Math.max(t,8)/2;case $o:case Jo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case sa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ha:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ua:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case wr:case pa:case ma:return Math.ceil(r/4)*Math.ceil(t/4)*16;case lh:case ga:return Math.ceil(r/4)*Math.ceil(t/4)*8;case va:case _a:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(r){switch(r){case Dn:case th:return{byteLength:1,components:1};case ws:case eh:case Ls:return{byteLength:2,components:1};case Ia:case Da:return{byteLength:2,components:4};case di:case La:case cn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function op(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,rm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,om=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Xm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cg=`#define PHONG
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
}`,Rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ig=`#define TOON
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
}`,Dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Og=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:ap,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:vp,beginnormal_vertex:_p,bsdfs:xp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Ep,color_pars_vertex:Cp,color_vertex:Rp,common:Pp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Dp,displacementmap_vertex:kp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:qp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:$p,lights_pars_begin:Jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:_m,morphinstance_vertex:xm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Em,normal_vertex:Cm,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Dm,opaque_fragment:km,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:Ym,skinning_pars_vertex:qm,skinning_vertex:Zm,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:vg,linedashed_vert:_g,linedashed_frag:xg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Eg,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Ig,meshtoon_frag:Dg,points_vert:kg,points_frag:Ng,shadow_vert:Ug,shadow_frag:Fg,sprite_vert:Og,sprite_frag:Bg},lt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},un={basic:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ke([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ke([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ct(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ke([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ke([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ke([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ke([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:ke([lt.common,lt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:ke([lt.lights,lt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};un.physical={uniforms:ke([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const ur={r:0,b:0,g:0},ni=new fn,zg=new Ut;function Hg(r,t,e,n,i,s,o){const a=new ct(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const P=g(x);P===null?p(a,l):P&&P.isColor&&(p(P,1),y=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,y){const P=g(y);P&&(P.isCubeTexture||P.mapping===Fr)?(h===void 0&&(h=new se(new Ds(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:ji(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ni.copy(y.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(ni)),h.material.toneMapped=Xt.getTransfer(P.colorSpace)!==ie,(u!==P||d!==P.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new se(new ks(2,2),new ze({name:"BackgroundMaterial",uniforms:ji(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(P.colorSpace)!==ie,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(ur,yh(r)),n.buffers.color.setClear(ur.r,ur.g,ur.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:v}}function Gg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(M,R,O,F,W){let q=!1;const X=u(F,O,R);s!==X&&(s=X,c(s.object)),q=f(M,F,O,W),q&&g(M,F,O,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,R,O,F),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,R,O){const F=O.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let q=W[R.id];q===void 0&&(q={},W[R.id]=q);let X=q[F];return X===void 0&&(X=d(l()),q[F]=X),X}function d(M){const R=[],O=[],F=[];for(let W=0;W<e;W++)R[W]=0,O[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,R,O,F){const W=s.attributes,q=R.attributes;let X=0;const j=O.getAttributes();for(const z in j)if(j[z].location>=0){const nt=W[z];let rt=q[z];if(rt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),nt===void 0||nt.attribute!==rt||rt&&nt.data!==rt.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function g(M,R,O,F){const W={},q=R.attributes;let X=0;const j=O.getAttributes();for(const z in j)if(j[z].location>=0){let nt=q[z];nt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));const rt={};rt.attribute=nt,nt&&nt.data&&(rt.data=nt.data),W[z]=rt,X++}s.attributes=W,s.attributesNum=X,s.index=F}function _(){const M=s.newAttributes;for(let R=0,O=M.length;R<O;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const O=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;O[M]=1,F[M]===0&&(r.enableVertexAttribArray(M),F[M]=1),W[M]!==R&&(r.vertexAttribDivisor(M,R),W[M]=R)}function v(){const M=s.newAttributes,R=s.enabledAttributes;for(let O=0,F=R.length;O<F;O++)R[O]!==M[O]&&(r.disableVertexAttribArray(O),R[O]=0)}function x(M,R,O,F,W,q,X){X===!0?r.vertexAttribIPointer(M,R,O,W,q):r.vertexAttribPointer(M,R,O,F,W,q)}function y(M,R,O,F){_();const W=F.attributes,q=O.getAttributes(),X=R.defaultAttributeValues;for(const j in q){const z=q[j];if(z.location>=0){let Y=W[j];if(Y===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const nt=Y.normalized,rt=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;const B=ft.buffer,N=ft.type,K=ft.bytesPerElement,it=N===r.INT||N===r.UNSIGNED_INT||Y.gpuType===La;if(Y.isInterleavedBufferAttribute){const J=Y.data,at=J.stride,_t=Y.offset;if(J.isInstancedInterleavedBuffer){for(let vt=0;vt<z.locationSize;vt++)p(z.location+vt,J.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt);r.bindBuffer(r.ARRAY_BUFFER,B);for(let vt=0;vt<z.locationSize;vt++)x(z.location+vt,rt/z.locationSize,N,nt,at*K,(_t+rt/z.locationSize*vt)*K,it)}else{if(Y.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,Y.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);r.bindBuffer(r.ARRAY_BUFFER,B);for(let J=0;J<z.locationSize;J++)x(z.location+J,rt/z.locationSize,N,nt,rt*K,rt/z.locationSize*J*K,it)}}else if(X!==void 0){const nt=X[j];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(z.location,nt);break;case 3:r.vertexAttrib3fv(z.location,nt);break;case 4:r.vertexAttrib4fv(z.location,nt);break;default:r.vertexAttrib1fv(z.location,nt)}}}}v()}function P(){L();for(const M in n){const R=n[M];for(const O in R){const F=R[O];for(const W in F)h(F[W].object),delete F[W];delete R[O]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const O in R){const F=R[O];for(const W in F)h(F[W].object),delete F[W];delete R[O]}delete n[M.id]}function C(M){for(const R in n){const O=n[R];if(O[M.id]===void 0)continue;const F=O[M.id];for(const W in F)h(F[W].object),delete F[W];delete O[M.id]}}function L(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Vg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==$e&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!L)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function Xg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new ri,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,x=v*4;let y=p.clippingState||null;l.value=y,y=h(g,d,x,f);for(let P=0;P!==x;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Yg(r){let t=new WeakMap;function e(o,a){return a===Xo?o.mapping=Wi:a===Yo&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xo||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nd(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Oi=4,cc=[.125,.215,.35,.446,.526,.582],li=20,yo=new el,hc=new ct;let Mo=null,So=0,bo=0,wo=!1;const oi=(1+Math.sqrt(5))/2,Li=1/oi,uc=[new E(-oi,Li,0),new E(oi,Li,0),new E(-Li,0,oi),new E(Li,0,oi),new E(0,oi,-Li),new E(0,oi,Li),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class dc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,So,bo),this._renderer.xr.enabled=wo,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Ls,format:$e,colorSpace:Oe,depthBuffer:!1},i=fc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(s)),this._blurMaterial=Zg(s,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,i){const a=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hc),h.toneMapping=Kn,h.autoClear=!1;const f=new ci({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new se(new Ds,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(hc),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;dr(i,v*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Wi||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=uc[(i-s-1)%uc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*li-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):li;m>li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let v=0;for(let C=0;C<li;++C){const L=C/_,b=Math.exp(-L*L/2);p.push(b),C===0?v+=b:C<m&&(v+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[i],P=3*y*(i>x-Oi?i-x+Oi:0),T=4*(this._cubeSize-y);dr(e,P,T,3*y,2*y),l.setRenderTarget(e),l.render(u,yo)}}function qg(r){const t=[],e=[],n=[];let i=r;const s=r-Oi+1+cc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Oi?l=cc[o-r+Oi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,L=T>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(b,_*g*T),x.set(d,m*g*T);const M=[T,T,T,T,T,T];y.set(M,p*g*T)}const P=new Me;P.setAttribute("position",new me(v,_)),P.setAttribute("uv",new me(x,m)),P.setAttribute("faceIndex",new me(y,p)),t.push(P),i>Oi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fc(r,t,e){const n=new fi(r,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Zg(r,t,e){const n=new Float32Array(li),i=new E(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function pc(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function mc(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Kg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Xo||l===Yo,h=l===Wi||l===Xi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new dc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new dc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $g(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){const P=v[x+0],T=v[x+1],C=v[x+2];d.push(P,T,T,C,C,P)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const P=x+0,T=x+1,C=x+2;d.push(P,T,T,C,C,P)}}else return;const m=new(ph(d)?xh:_h)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Jg(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function t0(r,t,e){const n=new WeakMap,i=new jt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let P=a.attributes.position.count*y,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*T*4*u),L=new gh(C,P,T,u);L.type=cn,L.needsUpdate=!0;const b=y*4;for(let R=0;R<u;R++){const O=p[R],F=v[R],W=x[R],q=P*T*4*R;for(let X=0;X<O.count;X++){const j=X*b;g===!0&&(i.fromBufferAttribute(O,X),C[q+j+0]=i.x,C[q+j+1]=i.y,C[q+j+2]=i.z,C[q+j+3]=0),_===!0&&(i.fromBufferAttribute(F,X),C[q+j+4]=i.x,C[q+j+5]=i.y,C[q+j+6]=i.z,C[q+j+7]=0),m===!0&&(i.fromBufferAttribute(W,X),C[q+j+8]=i.x,C[q+j+9]=i.y,C[q+j+10]=i.z,C[q+j+11]=W.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new ht(P,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function e0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Gh=new _e,gc=new Eh(1,1),Vh=new gh,Wh=new xd,Xh=new Sh,vc=[],_c=[],xc=new Float32Array(16),yc=new Float32Array(9),Mc=new Float32Array(4);function is(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=vc[i];if(s===void 0&&(s=new Float32Array(i),vc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function xe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ye(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Hr(r,t){let e=_c[t];e===void 0&&(e=new Int32Array(t),_c[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function n0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function i0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2fv(this.addr,t),ye(e,t)}}function s0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;r.uniform3fv(this.addr,t),ye(e,t)}}function r0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4fv(this.addr,t),ye(e,t)}}function o0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;Mc.set(n),r.uniformMatrix2fv(this.addr,!1,Mc),ye(e,n)}}function a0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;yc.set(n),r.uniformMatrix3fv(this.addr,!1,yc),ye(e,n)}}function l0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;xc.set(n),r.uniformMatrix4fv(this.addr,!1,xc),ye(e,n)}}function c0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function h0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2iv(this.addr,t),ye(e,t)}}function u0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3iv(this.addr,t),ye(e,t)}}function d0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4iv(this.addr,t),ye(e,t)}}function f0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function p0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;r.uniform2uiv(this.addr,t),ye(e,t)}}function m0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;r.uniform3uiv(this.addr,t),ye(e,t)}}function g0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;r.uniform4uiv(this.addr,t),ye(e,t)}}function v0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gc.compareFunction=fh,s=gc):s=Gh,e.setTexture2D(t||s,i)}function _0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wh,i)}function x0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Xh,i)}function y0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vh,i)}function M0(r){switch(r){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return o0;case 35675:return a0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return y0}}function S0(r,t){r.uniform1fv(this.addr,t)}function b0(r,t){const e=is(t,this.size,2);r.uniform2fv(this.addr,e)}function w0(r,t){const e=is(t,this.size,3);r.uniform3fv(this.addr,e)}function T0(r,t){const e=is(t,this.size,4);r.uniform4fv(this.addr,e)}function A0(r,t){const e=is(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function E0(r,t){const e=is(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function C0(r,t){const e=is(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function R0(r,t){r.uniform1iv(this.addr,t)}function P0(r,t){r.uniform2iv(this.addr,t)}function L0(r,t){r.uniform3iv(this.addr,t)}function I0(r,t){r.uniform4iv(this.addr,t)}function D0(r,t){r.uniform1uiv(this.addr,t)}function k0(r,t){r.uniform2uiv(this.addr,t)}function N0(r,t){r.uniform3uiv(this.addr,t)}function U0(r,t){r.uniform4uiv(this.addr,t)}function F0(r,t,e){const n=this.cache,i=t.length,s=Hr(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Gh,s[o])}function O0(r,t,e){const n=this.cache,i=t.length,s=Hr(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Wh,s[o])}function B0(r,t,e){const n=this.cache,i=t.length,s=Hr(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Xh,s[o])}function z0(r,t,e){const n=this.cache,i=t.length,s=Hr(e,i);xe(n,s)||(r.uniform1iv(this.addr,s),ye(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vh,s[o])}function H0(r){switch(r){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return T0;case 35674:return A0;case 35675:return E0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return I0;case 5125:return D0;case 36294:return k0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}class G0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M0(e.type)}}class V0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}}class W0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function Sc(r,t){r.seq.push(t),r.map[t.id]=t}function X0(r,t,e){const n=r.name,i=n.length;for(To.lastIndex=0;;){const s=To.exec(n),o=To.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sc(e,c===void 0?new G0(a,r,t):new V0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new W0(a),Sc(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);X0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function bc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Y0=37297;let q0=0;function Z0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const wc=new Nt;function K0(r){Xt._getMatrix(wc,Xt.workingColorSpace,r);const t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(r)){case Pr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Tc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Z0(r.getShaderSource(t),o)}else return i}function j0(r,t){const e=K0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $0(r,t){let e;switch(t){case Cu:e="Linear";break;case Ru:e="Reinhard";break;case Pu:e="Cineon";break;case $c:e="ACESFilmic";break;case Iu:e="AgX";break;case Du:e="Neutral";break;case Lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new E;function J0(){Xt.getLuminanceCoefficients(fr);const r=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function tv(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ms(r){return r!==""}function Ac(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ec(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(r){return r.replace(nv,sv)}const iv=new Map;function sv(r,t){let e=zt[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(r){return r.replace(rv,ov)}function ov(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Rc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function av(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function lv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function hv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case jc:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case Eu:t="ENVMAP_BLENDING_ADD";break}return t}function uv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dv(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=av(e),c=lv(e),h=cv(e),u=hv(e),d=uv(e),f=Q0(e),g=tv(s),_=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(m=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[Rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?$0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=Ea(o),o=Ac(o,e),o=Ec(o,e),a=Ea(a),a=Ac(a,e),a=Ec(a,e),o=Cc(o),a=Cc(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+o,y=v+p+a,P=bc(i,i.VERTEX_SHADER,x),T=bc(i,i.FRAGMENT_SHADER,y);i.attachShader(_,P),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(r.debug.checkShaderErrors){const O=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(P).trim(),W=i.getShaderInfoLog(T).trim();let q=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,P,T);else{const j=Tc(i,P,"vertex"),z=Tc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+j+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||W==="")&&(X=!1);X&&(R.diagnostics={runnable:q,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:W,prefix:p}})}i.deleteShader(P),i.deleteShader(T),L=new Tr(i,_),b=ev(i,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Y0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mv(t),e.set(t,n)),n}}class mv{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}}function gv(r,t,e,n,i,s,o){const a=new za,l=new pv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,O,F){const W=O.fog,q=F.geometry,X=b.isMeshStandardMaterial?O.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),z=j&&j.mapping===Fr?j.image.height:null,Y=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=nt!==void 0?nt.length:0;let ft=0;q.morphAttributes.position!==void 0&&(ft=1),q.morphAttributes.normal!==void 0&&(ft=2),q.morphAttributes.color!==void 0&&(ft=3);let B,N,K,it;if(Y){const te=un[Y];B=te.vertexShader,N=te.fragmentShader}else B=b.vertexShader,N=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),it=l.getFragmentShaderID(b);const J=r.getRenderTarget(),at=r.state.buffers.depth.getReversed(),_t=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Yt=!!b.map,Lt=!!b.matcap,he=!!j,I=!!b.aoMap,Se=!!b.lightMap,Vt=!!b.bumpMap,Ot=!!b.normalMap,At=!!b.displacementMap,ne=!!b.emissiveMap,wt=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,Q=b.dispersion>0,et=b.iridescence>0,$=b.sheen>0,Tt=b.transmission>0,pt=S&&!!b.anisotropyMap,yt=H&&!!b.clearcoatMap,qt=H&&!!b.clearcoatNormalMap,ot=H&&!!b.clearcoatRoughnessMap,Mt=et&&!!b.iridescenceMap,Pt=et&&!!b.iridescenceThicknessMap,It=$&&!!b.sheenColorMap,St=$&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Bt=!!b.specularColorMap,re=!!b.specularIntensityMap,D=Tt&&!!b.transmissionMap,ut=Tt&&!!b.thicknessMap,Z=!!b.gradientMap,tt=!!b.alphaMap,gt=b.alphaTest>0,mt=!!b.alphaHash,Ft=!!b.extensions;let de=Kn;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(de=r.toneMapping);const Ce={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:N,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:it,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:_t,instancingColor:_t&&F.instanceColor!==null,instancingMorph:_t&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Oe,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Lt,envMap:he,envMapMode:he&&j.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Se,bumpMap:Vt,normalMap:Ot,displacementMap:d&&At,emissiveMap:ne,normalMapObjectSpace:Ot&&b.normalMapType===zu,normalMapTangentSpace:Ot&&b.normalMapType===dh,metalnessMap:wt,roughnessMap:A,anisotropy:S,anisotropyMap:pt,clearcoat:H,clearcoatMap:yt,clearcoatNormalMap:qt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:et,iridescenceMap:Mt,iridescenceThicknessMap:Pt,sheen:$,sheenColorMap:It,sheenRoughnessMap:St,specularMap:Wt,specularColorMap:Bt,specularIntensityMap:re,transmission:Tt,transmissionMap:D,thicknessMap:ut,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Bi&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:mt,combine:b.combine,mapUv:Yt&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Se&&_(b.lightMap.channel),bumpMapUv:Vt&&_(b.bumpMap.channel),normalMapUv:Ot&&_(b.normalMap.channel),displacementMapUv:At&&_(b.displacementMap.channel),emissiveMapUv:ne&&_(b.emissiveMap.channel),metalnessMapUv:wt&&_(b.metalnessMap.channel),roughnessMapUv:A&&_(b.roughnessMap.channel),anisotropyMapUv:pt&&_(b.anisotropyMap.channel),clearcoatMapUv:yt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(b.sheenRoughnessMap.channel),specularMapUv:Wt&&_(b.specularMap.channel),specularColorMapUv:Bt&&_(b.specularColorMap.channel),specularIntensityMapUv:re&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:ut&&_(b.thicknessMap.channel),alphaMapUv:tt&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ot||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Yt||tt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===ie,decodeVideoTextureEmissive:ne&&b.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(b.emissiveMap.colorSpace)===ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===We,flipSided:b.side===Ue,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(M,b),x(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const M=g[b.type];let R;if(M){const O=un[M];R=Ld.clone(O.uniforms)}else R=b.uniforms;return R}function P(b,M){let R;for(let O=0,F=h.length;O<F;O++){const W=h[O];if(W.cacheKey===M){R=W,++R.usedTimes;break}}return R===void 0&&(R=new dv(r,M,b,s),h.push(R)),R}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function vv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function _v(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Pc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Lc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(d||Pc),i.length>1&&i.sort(d||Pc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function xv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Lc,r.set(n,[o])):i>=s.length?(o=new Lc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function yv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new ct};break;case"SpotLight":e={position:new E,direction:new E,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new E,halfWidth:new E,halfHeight:new E};break}return r[t.id]=e,e}}}function Mv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Sv=0;function bv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wv(r){const t=new yv,e=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,s=new Ut,o=new Ut;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,P=0,T=0,C=0;c.sort(bv);for(let b=0,M=c.length;b<M;b++){const R=c[b],O=R.color,F=R.intensity,W=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],F);C++}else if(R.isDirectionalLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,z=e.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=X,f++}else if(R.isSpotLight){const X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(F),X.distance=W,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[_]=X;const j=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,j.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[_]=j.matrix,R.castShadow){const z=e.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=q,y++}_++}else if(R.isRectAreaLight){const X=t.get(R);X.color.copy(O).multiplyScalar(F),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=X,m++}else if(R.isPointLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const j=R.shadow,z=e.get(R);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=X,g++}else if(R.isHemisphereLight){const X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(F),X.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==P||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=P,L.numLightProbes=C,n.version=Sv++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Ic(r){const t=new wv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Tv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Ic(r),t.set(i,[a])):s>=o.length?(a=new Ic(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cv(r,t,e){let n=new Xa;const i=new ht,s=new ht,o=new jt,a=new wf({depthPacking:Bu}),l=new Tf,c={},h=e.maxTextureSize,u={[In]:Ue,[Ue]:In,[We]:We},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Zn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=p!==Tn&&this.type===Tn,W=p===Tn&&this.type!==Tn;for(let q=0,X=T.length;q<X;q++){const j=T[q],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Y=z.getFrameExtents();if(i.multiply(Y),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||F===!0||W===!0){const rt=this.type!==Tn?{minFilter:Fe,magFilter:Fe}:{};z.map!==null&&z.map.dispose(),z.map=new fi(i.x,i.y,rt),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const nt=z.getViewportCount();for(let rt=0;rt<nt;rt++){const ft=z.getViewport(rt);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),O.viewport(o),z.updateMatrices(j,rt),n=z.getFrustum(),y(C,L,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===Tn&&v(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,M,R)};function v(T,C){const L=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,L,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,L,f,_,null)}function x(T,C,L,b){let M=null;const R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=M.uuid,F=C.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let q=W[F];q===void 0&&(q=M.clone(),W[F]=q,C.addEventListener("dispose",P)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Tn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=r.properties.get(M);O.light=L}return M}function y(T,C,L,b,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Tn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const F=t.update(T),W=T.material;if(Array.isArray(W)){const q=F.groups;for(let X=0,j=q.length;X<j;X++){const z=q[X],Y=W[z.materialIndex];if(Y&&Y.visible){const nt=x(T,Y,b,M);T.onBeforeShadow(r,T,C,L,F,nt,z),r.renderBufferDirect(L,null,F,nt,T,z),T.onAfterShadow(r,T,C,L,F,nt,z)}}}else if(W.visible){const q=x(T,W,b,M);T.onBeforeShadow(r,T,C,L,F,q,null),r.renderBufferDirect(L,null,F,q,T,null),T.onAfterShadow(r,T,C,L,F,q,null)}}const O=T.children;for(let F=0,W=O.length;F<W;F++)y(O[F],C,L,b,M)}function P(T){T.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Rv={[Oo]:Bo,[zo]:Vo,[Ho]:Wo,[Vi]:Go,[Bo]:Oo,[Vo]:zo,[Wo]:Ho,[Go]:Vi};function Pv(r,t){function e(){let D=!1;const ut=new jt;let Z=null;const tt=new jt(0,0,0,0);return{setMask:function(gt){Z!==gt&&!D&&(r.colorMask(gt,gt,gt,gt),Z=gt)},setLocked:function(gt){D=gt},setClear:function(gt,mt,Ft,de,Ce){Ce===!0&&(gt*=de,mt*=de,Ft*=de),ut.set(gt,mt,Ft,de),tt.equals(ut)===!1&&(r.clearColor(gt,mt,Ft,de),tt.copy(ut))},reset:function(){D=!1,Z=null,tt.set(-1,0,0,0)}}}function n(){let D=!1,ut=!1,Z=null,tt=null,gt=null;return{setReversed:function(mt){if(ut!==mt){const Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const de=gt;gt=null,this.setClear(de)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?J(r.DEPTH_TEST):at(r.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!D&&(r.depthMask(mt),Z=mt)},setFunc:function(mt){if(ut&&(mt=Rv[mt]),tt!==mt){switch(mt){case Oo:r.depthFunc(r.NEVER);break;case Bo:r.depthFunc(r.ALWAYS);break;case zo:r.depthFunc(r.LESS);break;case Vi:r.depthFunc(r.LEQUAL);break;case Ho:r.depthFunc(r.EQUAL);break;case Go:r.depthFunc(r.GEQUAL);break;case Vo:r.depthFunc(r.GREATER);break;case Wo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){gt!==mt&&(ut&&(mt=1-mt),r.clearDepth(mt),gt=mt)},reset:function(){D=!1,Z=null,tt=null,gt=null,ut=!1}}}function i(){let D=!1,ut=null,Z=null,tt=null,gt=null,mt=null,Ft=null,de=null,Ce=null;return{setTest:function(te){D||(te?J(r.STENCIL_TEST):at(r.STENCIL_TEST))},setMask:function(te){ut!==te&&!D&&(r.stencilMask(te),ut=te)},setFunc:function(te,tn,_n){(Z!==te||tt!==tn||gt!==_n)&&(r.stencilFunc(te,tn,_n),Z=te,tt=tn,gt=_n)},setOp:function(te,tn,_n){(mt!==te||Ft!==tn||de!==_n)&&(r.stencilOp(te,tn,_n),mt=te,Ft=tn,de=_n)},setLocked:function(te){D=te},setClear:function(te){Ce!==te&&(r.clearStencil(te),Ce=te)},reset:function(){D=!1,ut=null,Z=null,tt=null,gt=null,mt=null,Ft=null,de=null,Ce=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,P=null,T=null,C=new ct(0,0,0),L=0,b=!1,M=null,R=null,O=null,F=null,W=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=j>=2);let Y=null,nt={};const rt=r.getParameter(r.SCISSOR_BOX),ft=r.getParameter(r.VIEWPORT),B=new jt().fromArray(rt),N=new jt().fromArray(ft);function K(D,ut,Z,tt){const gt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(D,mt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<Z;Ft++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,gt):r.texImage2D(ut+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,gt);return mt}const it={};it[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),it[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),it[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(r.DEPTH_TEST),o.setFunc(Vi),Vt(!1),Ot(dl),J(r.CULL_FACE),I(Zn);function J(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function at(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function _t(D,ut){return u[D]!==ut?(r.bindFramebuffer(D,ut),u[D]=ut,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function vt(D,ut){let Z=f,tt=!1;if(D){Z=d.get(ut),Z===void 0&&(Z=[],d.set(ut,Z));const gt=D.textures;if(Z.length!==gt.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Ft=gt.length;mt<Ft;mt++)Z[mt]=r.COLOR_ATTACHMENT0+mt;Z.length=gt.length,tt=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,tt=!0);tt&&r.drawBuffers(Z)}function Yt(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const Lt={[ai]:r.FUNC_ADD,[cu]:r.FUNC_SUBTRACT,[hu]:r.FUNC_REVERSE_SUBTRACT};Lt[uu]=r.MIN,Lt[du]=r.MAX;const he={[fu]:r.ZERO,[pu]:r.ONE,[mu]:r.SRC_COLOR,[Uo]:r.SRC_ALPHA,[Mu]:r.SRC_ALPHA_SATURATE,[xu]:r.DST_COLOR,[vu]:r.DST_ALPHA,[gu]:r.ONE_MINUS_SRC_COLOR,[Fo]:r.ONE_MINUS_SRC_ALPHA,[yu]:r.ONE_MINUS_DST_COLOR,[_u]:r.ONE_MINUS_DST_ALPHA,[Su]:r.CONSTANT_COLOR,[bu]:r.ONE_MINUS_CONSTANT_COLOR,[wu]:r.CONSTANT_ALPHA,[Tu]:r.ONE_MINUS_CONSTANT_ALPHA};function I(D,ut,Z,tt,gt,mt,Ft,de,Ce,te){if(D===Zn){_===!0&&(at(r.BLEND),_=!1);return}if(_===!1&&(J(r.BLEND),_=!0),D!==lu){if(D!==m||te!==b){if((p!==ai||y!==ai)&&(r.blendEquation(r.FUNC_ADD),p=ai,y=ai),te)switch(D){case Bi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Er:r.blendFunc(r.ONE,r.ONE);break;case fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case pl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Er:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case pl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,x=null,P=null,T=null,C.set(0,0,0),L=0,m=D,b=te}return}gt=gt||ut,mt=mt||Z,Ft=Ft||tt,(ut!==p||gt!==y)&&(r.blendEquationSeparate(Lt[ut],Lt[gt]),p=ut,y=gt),(Z!==v||tt!==x||mt!==P||Ft!==T)&&(r.blendFuncSeparate(he[Z],he[tt],he[mt],he[Ft]),v=Z,x=tt,P=mt,T=Ft),(de.equals(C)===!1||Ce!==L)&&(r.blendColor(de.r,de.g,de.b,Ce),C.copy(de),L=Ce),m=D,b=!1}function Se(D,ut){D.side===We?at(r.CULL_FACE):J(r.CULL_FACE);let Z=D.side===Ue;ut&&(Z=!Z),Vt(Z),D.blending===Bi&&D.transparent===!1?I(Zn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const tt=D.stencilWrite;a.setTest(tt),tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):at(r.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function Ot(D){D!==ru?(J(r.CULL_FACE),D!==R&&(D===dl?r.cullFace(r.BACK):D===ou?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):at(r.CULL_FACE),R=D}function At(D){D!==O&&(X&&r.lineWidth(D),O=D)}function ne(D,ut,Z){D?(J(r.POLYGON_OFFSET_FILL),(F!==ut||W!==Z)&&(r.polygonOffset(ut,Z),F=ut,W=Z)):at(r.POLYGON_OFFSET_FILL)}function wt(D){D?J(r.SCISSOR_TEST):at(r.SCISSOR_TEST)}function A(D){D===void 0&&(D=r.TEXTURE0+q-1),Y!==D&&(r.activeTexture(D),Y=D)}function S(D,ut,Z){Z===void 0&&(Y===null?Z=r.TEXTURE0+q-1:Z=Y);let tt=nt[Z];tt===void 0&&(tt={type:void 0,texture:void 0},nt[Z]=tt),(tt.type!==D||tt.texture!==ut)&&(Y!==Z&&(r.activeTexture(Z),Y=Z),r.bindTexture(D,ut||it[D]),tt.type=D,tt.texture=ut)}function H(){const D=nt[Y];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(D){B.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),B.copy(D))}function St(D){N.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),N.copy(D))}function Wt(D,ut){let Z=c.get(ut);Z===void 0&&(Z=new WeakMap,c.set(ut,Z));let tt=Z.get(D);tt===void 0&&(tt=r.getUniformBlockIndex(ut,D.name),Z.set(D,tt))}function Bt(D,ut){const tt=c.get(ut).get(D);l.get(ut)!==tt&&(r.uniformBlockBinding(ut,tt,D.__bindingPointIndex),l.set(ut,tt))}function re(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Y=null,nt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,P=null,T=null,C=new ct(0,0,0),L=0,b=!1,M=null,R=null,O=null,F=null,W=null,B.set(0,0,r.canvas.width,r.canvas.height),N.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:at,bindFramebuffer:_t,drawBuffers:vt,useProgram:Yt,setBlending:I,setMaterial:Se,setFlipSided:Vt,setCullFace:Ot,setLineWidth:At,setPolygonOffset:ne,setScissorTest:wt,activeTexture:A,bindTexture:S,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:Mt,texImage3D:Pt,updateUBOMapping:Wt,uniformBlockBinding:Bt,texStorage2D:qt,texStorage3D:ot,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:It,viewport:St,reset:re}}function Lv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return f?new OffscreenCanvas(A,S):Es("canvas")}function _(A,S,H){let Q=1;const et=wt(A);if((et.width>H||et.height>H)&&(Q=H/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Q*et.width),Tt=Math.floor(Q*et.height);u===void 0&&(u=g($,Tt));const pt=S?g($,Tt):u;return pt.width=$,pt.height=Tt,pt.getContext("2d").drawImage(A,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Tt+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(A,S,H,Q,et=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=S;if(S===r.RED&&(H===r.FLOAT&&($=r.R32F),H===r.HALF_FLOAT&&($=r.R16F),H===r.UNSIGNED_BYTE&&($=r.R8)),S===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.R8UI),H===r.UNSIGNED_SHORT&&($=r.R16UI),H===r.UNSIGNED_INT&&($=r.R32UI),H===r.BYTE&&($=r.R8I),H===r.SHORT&&($=r.R16I),H===r.INT&&($=r.R32I)),S===r.RG&&(H===r.FLOAT&&($=r.RG32F),H===r.HALF_FLOAT&&($=r.RG16F),H===r.UNSIGNED_BYTE&&($=r.RG8)),S===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RG8UI),H===r.UNSIGNED_SHORT&&($=r.RG16UI),H===r.UNSIGNED_INT&&($=r.RG32UI),H===r.BYTE&&($=r.RG8I),H===r.SHORT&&($=r.RG16I),H===r.INT&&($=r.RG32I)),S===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGB8UI),H===r.UNSIGNED_SHORT&&($=r.RGB16UI),H===r.UNSIGNED_INT&&($=r.RGB32UI),H===r.BYTE&&($=r.RGB8I),H===r.SHORT&&($=r.RGB16I),H===r.INT&&($=r.RGB32I)),S===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&($=r.RGBA8UI),H===r.UNSIGNED_SHORT&&($=r.RGBA16UI),H===r.UNSIGNED_INT&&($=r.RGBA32UI),H===r.BYTE&&($=r.RGBA8I),H===r.SHORT&&($=r.RGBA16I),H===r.INT&&($=r.RGBA32I)),S===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),S===r.RGBA){const Tt=et?Pr:Xt.getTransfer(Q);H===r.FLOAT&&($=r.RGBA32F),H===r.HALF_FLOAT&&($=r.RGBA16F),H===r.UNSIGNED_BYTE&&($=Tt===ie?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(A,S){let H;return A?S===null||S===di||S===qi?H=r.DEPTH24_STENCIL8:S===cn?H=r.DEPTH32F_STENCIL8:S===ws&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===di||S===qi?H=r.DEPTH_COMPONENT24:S===cn?H=r.DEPTH_COMPONENT32F:S===ws&&(H=r.DEPTH_COMPONENT16),H}function P(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){const S=A.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),M(S)}function L(A){const S=n.get(A);if(S.__webglInit===void 0)return;const H=A.source,Q=d.get(H);if(Q){const et=Q[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(A),Object.keys(Q).length===0&&d.delete(H)}n.remove(A)}function b(A){const S=n.get(A);r.deleteTexture(S.__webglTexture);const H=A.source,Q=d.get(H);delete Q[S.__cacheKey],o.memory.textures--}function M(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let et=0;et<S.__webglFramebuffer[Q].length;et++)r.deleteFramebuffer(S.__webglFramebuffer[Q][et]);else r.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)r.deleteFramebuffer(S.__webglFramebuffer[Q]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=A.textures;for(let Q=0,et=H.length;Q<et;Q++){const $=n.get(H[Q]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(H[Q])}n.remove(A)}let R=0;function O(){R=0}function F(){const A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function W(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function q(A,S){const H=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(H,A,S);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+S)}function X(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){N(H,A,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+S)}function j(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){N(H,A,S);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+S)}function z(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){K(H,A,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+S)}const Y={[Yi]:r.REPEAT,[Wn]:r.CLAMP_TO_EDGE,[Cr]:r.MIRRORED_REPEAT},nt={[Fe]:r.NEAREST,[Qc]:r.NEAREST_MIPMAP_NEAREST,[ps]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[xr]:r.LINEAR_MIPMAP_NEAREST,[Cn]:r.LINEAR_MIPMAP_LINEAR},rt={[Hu]:r.NEVER,[qu]:r.ALWAYS,[Gu]:r.LESS,[fh]:r.LEQUAL,[Vu]:r.EQUAL,[Yu]:r.GEQUAL,[Wu]:r.GREATER,[Xu]:r.NOTEQUAL};function ft(A,S){if(S.type===cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xe||S.magFilter===xr||S.magFilter===ps||S.magFilter===Cn||S.minFilter===Xe||S.minFilter===xr||S.minFilter===ps||S.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,Y[S.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Y[S.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Y[S.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,nt[S.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Fe||S.minFilter!==ps&&S.minFilter!==Cn||S.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function B(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));const Q=S.source;let et=d.get(Q);et===void 0&&(et={},d.set(Q,et));const $=W(S);if($!==A.__cacheKey){et[$]===void 0&&(et[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[$].usedTimes++;const Tt=et[A.__cacheKey];Tt!==void 0&&(et[A.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(S)),A.__cacheKey=$,A.__webglTexture=et[$].texture}return H}function N(A,S,H){let Q=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=r.TEXTURE_3D);const et=B(A,S),$=S.source;e.bindTexture(Q,A.__webglTexture,r.TEXTURE0+H);const Tt=n.get($);if($.version!==Tt.__version||et===!0){e.activeTexture(r.TEXTURE0+H);const pt=Xt.getPrimaries(Xt.workingColorSpace),yt=S.colorSpace===Gn?null:Xt.getPrimaries(S.colorSpace),qt=S.colorSpace===Gn||pt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ot=_(S.image,!1,i.maxTextureSize);ot=ne(S,ot);const Mt=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type);let It=x(S.internalFormat,Mt,Pt,S.colorSpace,S.isVideoTexture);ft(Q,S);let St;const Wt=S.mipmaps,Bt=S.isVideoTexture!==!0,re=Tt.__version===void 0||et===!0,D=$.dataReady,ut=P(S,ot);if(S.isDepthTexture)It=y(S.format===Zi,S.type),re&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,It,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,It,ot.width,ot.height,0,Mt,Pt,null));else if(S.isDataTexture)if(Wt.length>0){Bt&&re&&e.texStorage2D(r.TEXTURE_2D,ut,It,Wt[0].width,Wt[0].height);for(let Z=0,tt=Wt.length;Z<tt;Z++)St=Wt[Z],Bt?D&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,St.width,St.height,Mt,Pt,St.data):e.texImage2D(r.TEXTURE_2D,Z,It,St.width,St.height,0,Mt,Pt,St.data);S.generateMipmaps=!1}else Bt?(re&&e.texStorage2D(r.TEXTURE_2D,ut,It,ot.width,ot.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,Mt,Pt,ot.data)):e.texImage2D(r.TEXTURE_2D,0,It,ot.width,ot.height,0,Mt,Pt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,It,Wt[0].width,Wt[0].height,ot.depth);for(let Z=0,tt=Wt.length;Z<tt;Z++)if(St=Wt[Z],S.format!==$e)if(Mt!==null)if(Bt){if(D)if(S.layerUpdates.size>0){const gt=lc(St.width,St.height,S.format,S.type);for(const mt of S.layerUpdates){const Ft=St.data.subarray(mt*gt/St.data.BYTES_PER_ELEMENT,(mt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,mt,St.width,St.height,1,Mt,Ft)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,St.width,St.height,ot.depth,Mt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,It,St.width,St.height,ot.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,St.width,St.height,ot.depth,Mt,Pt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Z,It,St.width,St.height,ot.depth,0,Mt,Pt,St.data)}else{Bt&&re&&e.texStorage2D(r.TEXTURE_2D,ut,It,Wt[0].width,Wt[0].height);for(let Z=0,tt=Wt.length;Z<tt;Z++)St=Wt[Z],S.format!==$e?Mt!==null?Bt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,Z,It,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?D&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,St.width,St.height,Mt,Pt,St.data):e.texImage2D(r.TEXTURE_2D,Z,It,St.width,St.height,0,Mt,Pt,St.data)}else if(S.isDataArrayTexture)if(Bt){if(re&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,It,ot.width,ot.height,ot.depth),D)if(S.layerUpdates.size>0){const Z=lc(ot.width,ot.height,S.format,S.type);for(const tt of S.layerUpdates){const gt=ot.data.subarray(tt*Z/ot.data.BYTES_PER_ELEMENT,(tt+1)*Z/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,Mt,Pt,gt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Pt,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,It,ot.width,ot.height,ot.depth,0,Mt,Pt,ot.data);else if(S.isData3DTexture)Bt?(re&&e.texStorage3D(r.TEXTURE_3D,ut,It,ot.width,ot.height,ot.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Pt,ot.data)):e.texImage3D(r.TEXTURE_3D,0,It,ot.width,ot.height,ot.depth,0,Mt,Pt,ot.data);else if(S.isFramebufferTexture){if(re)if(Bt)e.texStorage2D(r.TEXTURE_2D,ut,It,ot.width,ot.height);else{let Z=ot.width,tt=ot.height;for(let gt=0;gt<ut;gt++)e.texImage2D(r.TEXTURE_2D,gt,It,Z,tt,0,Mt,Pt,null),Z>>=1,tt>>=1}}else if(Wt.length>0){if(Bt&&re){const Z=wt(Wt[0]);e.texStorage2D(r.TEXTURE_2D,ut,It,Z.width,Z.height)}for(let Z=0,tt=Wt.length;Z<tt;Z++)St=Wt[Z],Bt?D&&e.texSubImage2D(r.TEXTURE_2D,Z,0,0,Mt,Pt,St):e.texImage2D(r.TEXTURE_2D,Z,It,Mt,Pt,St);S.generateMipmaps=!1}else if(Bt){if(re){const Z=wt(ot);e.texStorage2D(r.TEXTURE_2D,ut,It,Z.width,Z.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Pt,ot)}else e.texImage2D(r.TEXTURE_2D,0,It,Mt,Pt,ot);m(S)&&p(Q),Tt.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function K(A,S,H){if(S.image.length!==6)return;const Q=B(A,S),et=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);const $=n.get(et);if(et.version!==$.__version||Q===!0){e.activeTexture(r.TEXTURE0+H);const Tt=Xt.getPrimaries(Xt.workingColorSpace),pt=S.colorSpace===Gn?null:Xt.getPrimaries(S.colorSpace),yt=S.colorSpace===Gn||Tt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!qt&&!ot?Mt[tt]=_(S.image[tt],!0,i.maxCubemapSize):Mt[tt]=ot?S.image[tt].image:S.image[tt],Mt[tt]=ne(S,Mt[tt]);const Pt=Mt[0],It=s.convert(S.format,S.colorSpace),St=s.convert(S.type),Wt=x(S.internalFormat,It,St,S.colorSpace),Bt=S.isVideoTexture!==!0,re=$.__version===void 0||Q===!0,D=et.dataReady;let ut=P(S,Pt);ft(r.TEXTURE_CUBE_MAP,S);let Z;if(qt){Bt&&re&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Wt,Pt.width,Pt.height);for(let tt=0;tt<6;tt++){Z=Mt[tt].mipmaps;for(let gt=0;gt<Z.length;gt++){const mt=Z[gt];S.format!==$e?It!==null?Bt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,mt.width,mt.height,It,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Wt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,mt.width,mt.height,It,St,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Wt,mt.width,mt.height,0,It,St,mt.data)}}}else{if(Z=S.mipmaps,Bt&&re){Z.length>0&&ut++;const tt=wt(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Bt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,It,St,Mt[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,Mt[tt].width,Mt[tt].height,0,It,St,Mt[tt].data);for(let gt=0;gt<Z.length;gt++){const Ft=Z[gt].image[tt].image;Bt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Ft.width,Ft.height,It,St,Ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Wt,Ft.width,Ft.height,0,It,St,Ft.data)}}else{Bt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It,St,Mt[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,It,St,Mt[tt]);for(let gt=0;gt<Z.length;gt++){const mt=Z[gt];Bt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,It,St,mt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Wt,It,St,mt.image[tt])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),$.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function it(A,S,H,Q,et,$){const Tt=s.convert(H.format,H.colorSpace),pt=s.convert(H.type),yt=x(H.internalFormat,Tt,pt,H.colorSpace),qt=n.get(S),ot=n.get(H);if(ot.__renderTarget=S,!qt.__hasExternalTextures){const Mt=Math.max(1,S.width>>$),Pt=Math.max(1,S.height>>$);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,$,yt,Mt,Pt,S.depth,0,Tt,pt,null):e.texImage2D(et,$,yt,Mt,Pt,0,Tt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),Ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,et,ot.__webglTexture,0,Vt(S)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,et,ot.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function J(A,S,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),S.depthBuffer){const Q=S.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,$=y(S.stencilBuffer,et),Tt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=Vt(S);Ot(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,$,S.width,S.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,$,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,$,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,A)}else{const Q=S.textures;for(let et=0;et<Q.length;et++){const $=Q[et],Tt=s.convert($.format,$.colorSpace),pt=s.convert($.type),yt=x($.internalFormat,Tt,pt,$.colorSpace),qt=Vt(S);H&&Ot(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,yt,S.width,S.height):Ot(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,yt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,yt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function at(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const et=Q.__webglTexture,$=Vt(S);if(S.depthTexture.format===zi)Ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(S.depthTexture.format===Zi)Ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function _t(A){const S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=Q}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,A)}else if(H){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=r.createRenderbuffer(),J(S.__webglDepthbuffer[Q],A,!1);else{const et=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),J(S.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(A,S,H){const Q=n.get(A);S!==void 0&&it(Q.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&_t(A)}function Yt(A){const S=A.texture,H=n.get(A),Q=n.get(S);A.addEventListener("dispose",C);const et=A.textures,$=A.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=S.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)H.__webglFramebuffer[pt][yt]=r.createFramebuffer()}else H.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)H.__webglFramebuffer[pt]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let pt=0,yt=et.length;pt<yt;pt++){const qt=n.get(et[pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(A.samples>0&&Ot(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){const yt=et[pt];H.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);const qt=s.convert(yt.format,yt.colorSpace),ot=s.convert(yt.type),Mt=x(yt.internalFormat,qt,ot,yt.colorSpace,A.isXRRenderTarget===!0),Pt=Vt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,Mt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),J(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),ft(r.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)it(H.__webglFramebuffer[pt][yt],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else it(H.__webglFramebuffer[pt],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let pt=0,yt=et.length;pt<yt;pt++){const qt=et[pt],ot=n.get(qt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),ft(r.TEXTURE_2D,qt),it(H.__webglFramebuffer,A,qt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),m(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),ft(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)it(H.__webglFramebuffer[yt],A,S,r.COLOR_ATTACHMENT0,pt,yt);else it(H.__webglFramebuffer,A,S,r.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}A.depthBuffer&&_t(A)}function Lt(A){const S=A.textures;for(let H=0,Q=S.length;H<Q;H++){const et=S[H];if(m(et)){const $=v(A),Tt=n.get(et).__webglTexture;e.bindTexture($,Tt),p($),e.unbindTexture()}}}const he=[],I=[];function Se(A){if(A.samples>0){if(Ot(A)===!1){const S=A.textures,H=A.width,Q=A.height;let et=r.COLOR_BUFFER_BIT;const $=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(A),pt=S.length>1;if(pt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);const qt=n.get(S[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,H,Q,0,0,H,Q,et,r.NEAREST),l===!0&&(he.length=0,I.length=0,he.push(r.COLOR_ATTACHMENT0+yt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(he.push($),I.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);const qt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Vt(A){return Math.min(i.maxSamples,A.samples)}function Ot(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ne(A,S){const H=A.colorSpace,Q=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Oe&&H!==Gn&&(Xt.getTransfer(H)===ie?(Q!==$e||et!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=vt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ot}function Iv(r,t){function e(n,i=Gn){let s;const o=Xt.getTransfer(i);if(n===Dn)return r.UNSIGNED_BYTE;if(n===Ia)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return r.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return r.BYTE;if(n===eh)return r.SHORT;if(n===ws)return r.UNSIGNED_SHORT;if(n===La)return r.INT;if(n===di)return r.UNSIGNED_INT;if(n===cn)return r.FLOAT;if(n===Ls)return r.HALF_FLOAT;if(n===ih)return r.ALPHA;if(n===sh)return r.RGB;if(n===$e)return r.RGBA;if(n===rh)return r.LUMINANCE;if(n===oh)return r.LUMINANCE_ALPHA;if(n===zi)return r.DEPTH_COMPONENT;if(n===Zi)return r.DEPTH_STENCIL;if(n===ka)return r.RED;if(n===Na)return r.RED_INTEGER;if(n===ah)return r.RG;if(n===Ua)return r.RG_INTEGER;if(n===Fa)return r.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Zo||n===Ko||n===jo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Jo||n===Qo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$o||n===Jo)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ta)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wr||n===pa||n===ma)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===wr)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ga||n===va||n===_a)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const Dv={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`;class Uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new _e,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ze({vertexShader:kv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends mi{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new Uv,m=e.getContextAttributes();let p=null,v=null;const x=[],y=[],P=new ht;let T=null;const C=new Ne;C.viewport=new jt;const L=new Ne;L.viewport=new jt;const b=[C,L],M=new Wf;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=x[N];return K===void 0&&(K=new Ao,x[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=x[N];return K===void 0&&(K=new Ao,x[N]=K),K.getGripSpace()},this.getHand=function(N){let K=x[N];return K===void 0&&(K=new Ao,x[N]=K),K.getHandSpace()};function F(N){const K=y.indexOf(N.inputSource);if(K===-1)return;const it=x[K];it!==void 0&&(it.update(N.inputSource,N.frame,c||o),it.dispatchEvent({type:N.type,data:N.inputSource}))}function W(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",q);for(let N=0;N<x.length;N++){const K=y[N];K!==null&&(y[N]=null,x[N].disconnect(K))}R=null,O=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",W),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let it=null,J=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Zi:zi,J=m.stencil?qi:di);const _t={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new fi(d.textureWidth,d.textureHeight,{format:$e,type:Dn,depthTexture:new Eh(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new fi(f.framebufferWidth,f.framebufferHeight,{format:$e,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),B.setContext(i),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(N){for(let K=0;K<N.removed.length;K++){const it=N.removed[K],J=y.indexOf(it);J>=0&&(y[J]=null,x[J].disconnect(it))}for(let K=0;K<N.added.length;K++){const it=N.added[K];let J=y.indexOf(it);if(J===-1){for(let _t=0;_t<x.length;_t++)if(_t>=y.length){y.push(it),J=_t;break}else if(y[_t]===null){y[_t]=it,J=_t;break}if(J===-1)break}const at=x[J];at&&at.connect(it)}}const X=new E,j=new E;function z(N,K,it){X.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(it.matrixWorld);const J=X.distanceTo(j),at=K.projectionMatrix.elements,_t=it.projectionMatrix.elements,vt=at[14]/(at[10]-1),Yt=at[14]/(at[10]+1),Lt=(at[9]+1)/at[5],he=(at[9]-1)/at[5],I=(at[8]-1)/at[0],Se=(_t[8]+1)/_t[0],Vt=vt*I,Ot=vt*Se,At=J/(-I+Se),ne=At*-I;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ne),N.translateZ(At),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),at[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const wt=vt+At,A=Yt+At,S=Vt-ne,H=Ot+(J-ne),Q=Lt*Yt/A*wt,et=he*Yt/A*wt;N.projectionMatrix.makePerspective(S,H,Q,et,wt,A),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Y(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let K=N.near,it=N.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(it=_.depthFar)),M.near=L.near=C.near=K,M.far=L.far=C.far=it,(R!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,O=M.far),C.layers.mask=N.layers.mask|2,L.layers.mask=N.layers.mask|4,M.layers.mask=C.layers.mask|L.layers.mask;const J=N.parent,at=M.cameras;Y(M,J);for(let _t=0;_t<at.length;_t++)Y(at[_t],J);at.length===2?z(M,C,L):M.projectionMatrix.copy(C.projectionMatrix),nt(N,M,J)};function nt(N,K,it){it===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(it.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ki*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let rt=null;function ft(N,K){if(h=K.getViewerPose(c||o),g=K,h!==null){const it=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let J=!1;it.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let _t=0;_t<it.length;_t++){const vt=it[_t];let Yt=null;if(f!==null)Yt=f.getViewport(vt);else{const he=u.getViewSubImage(d,vt);Yt=he.viewport,_t===0&&(t.setRenderTargetTextures(v,he.colorTexture,d.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(v))}let Lt=b[_t];Lt===void 0&&(Lt=new Ne,Lt.layers.enable(_t),Lt.viewport=new jt,b[_t]=Lt),Lt.matrix.fromArray(vt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(vt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),_t===0&&(M.matrix.copy(Lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(Lt)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){const _t=u.getDepthInformation(it[0]);_t&&_t.isValid&&_t.texture&&_.init(t,_t,i.renderState)}}for(let it=0;it<x.length;it++){const J=y[it],at=x[it];J!==null&&at!==void 0&&at.update(J,K,c||o)}rt&&rt(N,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const B=new Hh;B.setAnimationLoop(ft),this.setAnimationLoop=function(N){rt=N},this.dispose=function(){}}}const ii=new fn,Ov=new Ut;function Bv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,ii.copy(y),ii.x*=-1,ii.y*=-1,ii.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(ii)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));const P=x.program;n.updateUBOMapping(v,P);const T=t.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function h(v){const x=u();v.__bindingPointIndex=x;const y=r.createBuffer(),P=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,P,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=i[v.id],y=v.uniforms,P=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let T=0,C=y.length;T<C;T++){const L=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,M=L.length;b<M;b++){const R=L[b];if(f(R,T,b,P)===!0){const O=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let q=0;q<F.length;q++){const X=F[q],j=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,O+W,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,x,y,P){const T=v.value,C=x+"_"+y;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const L=P[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return P[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(v){const x=v.uniforms;let y=0;const P=16;for(let C=0,L=x.length;C<L;C++){const b=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,R=b.length;M<R;M++){const O=b[M],F=Array.isArray(O.value)?O.value:[O.value];for(let W=0,q=F.length;W<q;W++){const X=F[W],j=_(X),z=y%P,Y=z%j.boundary,nt=z+Y;y+=Y,nt!==0&&P-nt<j.storage&&(y+=P-nt),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=j.storage}}}const T=y%P;return T>0&&(y+=P-T),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Hv{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=Kn,this.toneMappingExposure=1;const y=this;let P=!1,T=0,C=0,L=null,b=-1,M=null;const R=new jt,O=new jt;let F=null;const W=new ct(0);let q=0,X=e.width,j=e.height,z=1,Y=null,nt=null;const rt=new jt(0,0,X,j),ft=new jt(0,0,X,j);let B=!1;const N=new Xa;let K=!1,it=!1;this.transmissionResolutionScale=1;const J=new Ut,at=new Ut,_t=new E,vt=new jt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function he(){return L===null?z:1}let I=n;function Se(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){const k="webgl2";if(I=Se(k,w),I===null)throw Se(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Vt,Ot,At,ne,wt,A,S,H,Q,et,$,Tt,pt,yt,qt,ot,Mt,Pt,It,St,Wt,Bt,re,D;function ut(){Vt=new jg(I),Vt.init(),Bt=new Iv(I,Vt),Ot=new Wg(I,Vt,t,Bt),At=new Pv(I,Vt),Ot.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),ne=new Qg(I),wt=new vv,A=new Lv(I,Vt,At,wt,Ot,Bt,ne),S=new Yg(y),H=new Kg(y),Q=new op(I),re=new Gg(I,Q),et=new $g(I,Q,ne,re),$=new e0(I,et,Q,ne),It=new t0(I,Ot,A),ot=new Xg(wt),Tt=new gv(y,S,H,Vt,Ot,re,ot),pt=new Bv(y,wt),yt=new xv,qt=new Tv(Vt),Pt=new Hg(y,S,H,At,$,f,l),Mt=new Cv(y,$,Ot),D=new zv(I,ne,Ot,At),St=new Vg(I,Vt,ne),Wt=new Jg(I,Vt,ne),ne.programs=Tt.programs,y.capabilities=Ot,y.extensions=Vt,y.properties=wt,y.renderLists=yt,y.shadowMap=Mt,y.state=At,y.info=ne}ut();const Z=new Fv(y,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(X,j,!1))},this.getSize=function(w){return w.set(X,j)},this.setSize=function(w,k,G=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,j=k,e.width=Math.floor(w*z),e.height=Math.floor(k*z),G===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(X*z,j*z).floor()},this.setDrawingBufferSize=function(w,k,G){X=w,j=k,z=G,e.width=Math.floor(w*G),e.height=Math.floor(k*G),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,k,G,V){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,k,G,V),At.viewport(R.copy(rt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,k,G,V){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,k,G,V),At.scissor(O.copy(ft).multiplyScalar(z).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(w){At.setScissorTest(B=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,k=!0,G=!0){let V=0;if(w){let U=!1;if(L!==null){const st=L.texture.format;U=st===Fa||st===Ua||st===Na}if(U){const st=L.texture.type,dt=st===Dn||st===di||st===ws||st===qi||st===Ia||st===Da,xt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Dt=xt.r,kt=xt.g,Ct=xt.b;dt?(g[0]=Dt,g[1]=kt,g[2]=Ct,g[3]=bt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Dt,_[1]=kt,_[2]=Ct,_[3]=bt,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}k&&(V|=I.DEPTH_BUFFER_BIT),G&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Pt.dispose(),yt.dispose(),qt.dispose(),wt.dispose(),S.dispose(),H.dispose(),$.dispose(),re.dispose(),D.dispose(),Tt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",rl),Z.removeEventListener("sessionend",ol),jn.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=ne.autoReset,k=Mt.enabled,G=Mt.autoUpdate,V=Mt.needsUpdate,U=Mt.type;ut(),ne.autoReset=w,Mt.enabled=k,Mt.autoUpdate=G,Mt.needsUpdate=V,Mt.type=U}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ft(w){const k=w.target;k.removeEventListener("dispose",Ft),de(k)}function de(w){Ce(w),wt.remove(w)}function Ce(w){const k=wt.get(w).programs;k!==void 0&&(k.forEach(function(G){Tt.releaseProgram(G)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,G,V,U,st){k===null&&(k=Yt);const dt=U.isMesh&&U.matrixWorld.determinant()<0,xt=Qh(w,k,G,V,U);At.setMaterial(V,dt);let bt=G.index,Dt=1;if(V.wireframe===!0){if(bt=et.getWireframeAttribute(G),bt===void 0)return;Dt=2}const kt=G.drawRange,Ct=G.attributes.position;let Zt=kt.start*Dt,$t=(kt.start+kt.count)*Dt;st!==null&&(Zt=Math.max(Zt,st.start*Dt),$t=Math.min($t,(st.start+st.count)*Dt)),bt!==null?(Zt=Math.max(Zt,0),$t=Math.min($t,bt.count)):Ct!=null&&(Zt=Math.max(Zt,0),$t=Math.min($t,Ct.count));const ge=$t-Zt;if(ge<0||ge===1/0)return;re.setup(U,V,xt,G,bt);let fe,Kt=St;if(bt!==null&&(fe=Q.get(bt),Kt=Wt,Kt.setIndex(fe)),U.isMesh)V.wireframe===!0?(At.setLineWidth(V.wireframeLinewidth*he()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(U.isLine){let Rt=V.linewidth;Rt===void 0&&(Rt=1),At.setLineWidth(Rt*he()),U.isLineSegments?Kt.setMode(I.LINES):U.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else U.isPoints?Kt.setMode(I.POINTS):U.isSprite&&Kt.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Kt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Rt=U._multiDrawStarts,Ae=U._multiDrawCounts,Jt=U._multiDrawCount,en=bt?Q.get(bt).bytesPerElement:1,gi=wt.get(V).currentProgram.getUniforms();for(let He=0;He<Jt;He++)gi.setValue(I,"_gl_DrawID",He),Kt.render(Rt[He]/en,Ae[He])}else if(U.isInstancedMesh)Kt.renderInstances(Zt,ge,U.count);else if(G.isInstancedBufferGeometry){const Rt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ae=Math.min(G.instanceCount,Rt);Kt.renderInstances(Zt,ge,Ae)}else Kt.render(Zt,ge)};function te(w,k,G){w.transparent===!0&&w.side===We&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,Fs(w,k,G),w.side=In,w.needsUpdate=!0,Fs(w,k,G),w.side=We):Fs(w,k,G)}this.compile=function(w,k,G=null){G===null&&(G=w),p=qt.get(G),p.init(k),x.push(p),G.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==G&&w.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const V=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const st=U.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){const xt=st[dt];te(xt,G,U),V.add(xt)}else te(st,G,U),V.add(st)}),x.pop(),p=null,V},this.compileAsync=function(w,k,G=null){const V=this.compile(w,k,G);return new Promise(U=>{function st(){if(V.forEach(function(dt){wt.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){U(w);return}setTimeout(st,10)}Vt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let tn=null;function _n(w){tn&&tn(w)}function rl(){jn.stop()}function ol(){jn.start()}const jn=new Hh;jn.setAnimationLoop(_n),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){tn=w,Z.setAnimationLoop(w),w===null?jn.stop():jn.start()},Z.addEventListener("sessionstart",rl),Z.addEventListener("sessionend",ol),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,k,L),p=qt.get(w,x.length),p.init(k),x.push(p),at.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N.setFromProjectionMatrix(at),it=this.localClippingEnabled,K=ot.init(this.clippingPlanes,it),m=yt.get(w,v.length),m.init(),v.push(m),Z.enabled===!0&&Z.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&Gr(st,k,-1/0,y.sortObjects)}Gr(w,k,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Y,nt),Lt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Lt&&Pt.addToRenderList(m,w),this.info.render.frame++,K===!0&&ot.beginShadows();const G=p.state.shadowsArray;Mt.render(G,w,k),K===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,U=m.transmissive;if(p.setupLights(),k.isArrayCamera){const st=k.cameras;if(U.length>0)for(let dt=0,xt=st.length;dt<xt;dt++){const bt=st[dt];ll(V,U,w,bt)}Lt&&Pt.render(w);for(let dt=0,xt=st.length;dt<xt;dt++){const bt=st[dt];al(m,w,bt,bt.viewport)}}else U.length>0&&ll(V,U,w,k),Lt&&Pt.render(w),al(m,w,k);L!==null&&C===0&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(y,w,k),re.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],K===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Gr(w,k,G,V){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||N.intersectsSprite(w)){V&&vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(at);const dt=$.update(w),xt=w.material;xt.visible&&m.push(w,dt,xt,G,vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||N.intersectsObject(w))){const dt=$.update(w),xt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),vt.copy(dt.boundingSphere.center)),vt.applyMatrix4(w.matrixWorld).applyMatrix4(at)),Array.isArray(xt)){const bt=dt.groups;for(let Dt=0,kt=bt.length;Dt<kt;Dt++){const Ct=bt[Dt],Zt=xt[Ct.materialIndex];Zt&&Zt.visible&&m.push(w,dt,Zt,G,vt.z,Ct)}}else xt.visible&&m.push(w,dt,xt,G,vt.z,null)}}const st=w.children;for(let dt=0,xt=st.length;dt<xt;dt++)Gr(st[dt],k,G,V)}function al(w,k,G,V){const U=w.opaque,st=w.transmissive,dt=w.transparent;p.setupLightsView(G),K===!0&&ot.setGlobalState(y.clippingPlanes,G),V&&At.viewport(R.copy(V)),U.length>0&&Us(U,k,G),st.length>0&&Us(st,k,G),dt.length>0&&Us(dt,k,G),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ll(w,k,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ls:Dn,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const st=p.state.transmissionRenderTarget[V.id],dt=V.viewport||R;st.setSize(dt.z*y.transmissionResolutionScale,dt.w*y.transmissionResolutionScale);const xt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(W),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Lt&&Pt.render(G);const bt=y.toneMapping;y.toneMapping=Kn;const Dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),K===!0&&ot.setGlobalState(y.clippingPlanes,V),Us(w,G,V),A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ct=0,Zt=k.length;Ct<Zt;Ct++){const $t=k[Ct],ge=$t.object,fe=$t.geometry,Kt=$t.material,Rt=$t.group;if(Kt.side===We&&ge.layers.test(V.layers)){const Ae=Kt.side;Kt.side=Ue,Kt.needsUpdate=!0,cl(ge,G,V,fe,Kt,Rt),Kt.side=Ae,Kt.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st))}y.setRenderTarget(xt),y.setClearColor(W,q),Dt!==void 0&&(V.viewport=Dt),y.toneMapping=bt}function Us(w,k,G){const V=k.isScene===!0?k.overrideMaterial:null;for(let U=0,st=w.length;U<st;U++){const dt=w[U],xt=dt.object,bt=dt.geometry,Dt=V===null?dt.material:V,kt=dt.group;xt.layers.test(G.layers)&&cl(xt,k,G,bt,Dt,kt)}}function cl(w,k,G,V,U,st){w.onBeforeRender(y,k,G,V,U,st),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(y,k,G,V,w,st),U.transparent===!0&&U.side===We&&U.forceSinglePass===!1?(U.side=Ue,U.needsUpdate=!0,y.renderBufferDirect(G,k,V,U,w,st),U.side=In,U.needsUpdate=!0,y.renderBufferDirect(G,k,V,U,w,st),U.side=We):y.renderBufferDirect(G,k,V,U,w,st),w.onAfterRender(y,k,G,V,U,st)}function Fs(w,k,G){k.isScene!==!0&&(k=Yt);const V=wt.get(w),U=p.state.lights,st=p.state.shadowsArray,dt=U.state.version,xt=Tt.getParameters(w,U.state,st,k,G),bt=Tt.getProgramCacheKey(xt);let Dt=V.programs;V.environment=w.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(w.isMeshStandardMaterial?H:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",Ft),Dt=new Map,V.programs=Dt);let kt=Dt.get(bt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===dt)return ul(w,xt),kt}else xt.uniforms=Tt.getUniforms(w),w.onBeforeCompile(xt,y),kt=Tt.acquireProgram(xt,bt),Dt.set(bt,kt),V.uniforms=xt.uniforms;const Ct=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=ot.uniform),ul(w,xt),V.needsLights=eu(w),V.lightsStateVersion=dt,V.needsLights&&(Ct.ambientLightColor.value=U.state.ambient,Ct.lightProbe.value=U.state.probe,Ct.directionalLights.value=U.state.directional,Ct.directionalLightShadows.value=U.state.directionalShadow,Ct.spotLights.value=U.state.spot,Ct.spotLightShadows.value=U.state.spotShadow,Ct.rectAreaLights.value=U.state.rectArea,Ct.ltc_1.value=U.state.rectAreaLTC1,Ct.ltc_2.value=U.state.rectAreaLTC2,Ct.pointLights.value=U.state.point,Ct.pointLightShadows.value=U.state.pointShadow,Ct.hemisphereLights.value=U.state.hemi,Ct.directionalShadowMap.value=U.state.directionalShadowMap,Ct.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ct.spotShadowMap.value=U.state.spotShadowMap,Ct.spotLightMatrix.value=U.state.spotLightMatrix,Ct.spotLightMap.value=U.state.spotLightMap,Ct.pointShadowMap.value=U.state.pointShadowMap,Ct.pointShadowMatrix.value=U.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function hl(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Tr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ul(w,k){const G=wt.get(w);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function Qh(w,k,G,V,U){k.isScene!==!0&&(k=Yt),A.resetTextureUnits();const st=k.fog,dt=V.isMeshStandardMaterial?k.environment:null,xt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Oe,bt=(V.isMeshStandardMaterial?H:S).get(V.envMap||dt),Dt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,$t=!!G.morphAttributes.color;let ge=Kn;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ge=y.toneMapping);const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Kt=fe!==void 0?fe.length:0,Rt=wt.get(V),Ae=p.state.lights;if(K===!0&&(it===!0||w!==M)){const Ie=w===M&&V.id===b;ot.setState(V,w,Ie)}let Jt=!1;V.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ae.state.version||Rt.outputColorSpace!==xt||U.isBatchedMesh&&Rt.batching===!1||!U.isBatchedMesh&&Rt.batching===!0||U.isBatchedMesh&&Rt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Rt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Rt.instancing===!1||!U.isInstancedMesh&&Rt.instancing===!0||U.isSkinnedMesh&&Rt.skinning===!1||!U.isSkinnedMesh&&Rt.skinning===!0||U.isInstancedMesh&&Rt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Rt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Rt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Rt.instancingMorph===!1&&U.morphTexture!==null||Rt.envMap!==bt||V.fog===!0&&Rt.fog!==st||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ot.numPlanes||Rt.numIntersection!==ot.numIntersection)||Rt.vertexAlphas!==Dt||Rt.vertexTangents!==kt||Rt.morphTargets!==Ct||Rt.morphNormals!==Zt||Rt.morphColors!==$t||Rt.toneMapping!==ge||Rt.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,Rt.__version=V.version);let en=Rt.currentProgram;Jt===!0&&(en=Fs(V,k,U));let gi=!1,He=!1,ss=!1;const ce=en.getUniforms(),Ye=Rt.uniforms;if(At.useProgram(en.program)&&(gi=!0,He=!0,ss=!0),V.id!==b&&(b=V.id,He=!0),gi||M!==w){At.buffers.depth.getReversed()?(J.copy(w.projectionMatrix),dd(J),fd(J),ce.setValue(I,"projectionMatrix",J)):ce.setValue(I,"projectionMatrix",w.projectionMatrix),ce.setValue(I,"viewMatrix",w.matrixWorldInverse);const Be=ce.map.cameraPosition;Be!==void 0&&Be.setValue(I,_t.setFromMatrixPosition(w.matrixWorld)),Ot.logarithmicDepthBuffer&&ce.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,He=!0,ss=!0)}if(U.isSkinnedMesh){ce.setOptional(I,U,"bindMatrix"),ce.setOptional(I,U,"bindMatrixInverse");const Ie=U.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ce.setValue(I,"boneTexture",Ie.boneTexture,A))}U.isBatchedMesh&&(ce.setOptional(I,U,"batchingTexture"),ce.setValue(I,"batchingTexture",U._matricesTexture,A),ce.setOptional(I,U,"batchingIdTexture"),ce.setValue(I,"batchingIdTexture",U._indirectTexture,A),ce.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ce.setValue(I,"batchingColorTexture",U._colorsTexture,A));const qe=G.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&It.update(U,G,en),(He||Rt.receiveShadow!==U.receiveShadow)&&(Rt.receiveShadow=U.receiveShadow,ce.setValue(I,"receiveShadow",U.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ye.envMap.value=bt,Ye.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),He&&(ce.setValue(I,"toneMappingExposure",y.toneMappingExposure),Rt.needsLights&&tu(Ye,ss),st&&V.fog===!0&&pt.refreshFogUniforms(Ye,st),pt.refreshMaterialUniforms(Ye,V,z,j,p.state.transmissionRenderTarget[w.id]),Tr.upload(I,hl(Rt),Ye,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(I,hl(Rt),Ye,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(I,"center",U.center),ce.setValue(I,"modelViewMatrix",U.modelViewMatrix),ce.setValue(I,"normalMatrix",U.normalMatrix),ce.setValue(I,"modelMatrix",U.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ie=V.uniformsGroups;for(let Be=0,Vr=Ie.length;Be<Vr;Be++){const $n=Ie[Be];D.update($n,en),D.bind($n,en)}}return en}function tu(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function eu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,k,G){wt.get(w.texture).__webglTexture=k,wt.get(w.depthTexture).__webglTexture=G;const V=wt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const G=wt.get(w);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0};const nu=I.createFramebuffer();this.setRenderTarget=function(w,k=0,G=0){L=w,T=k,C=G;let V=!0,U=null,st=!1,dt=!1;if(w){const bt=wt.get(w);if(bt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(bt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(bt.__hasExternalTextures)A.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(bt.__boundDepthTexture!==Ct){if(Ct!==null&&wt.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(dt=!0);const kt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?U=kt[k][G]:U=kt[k],st=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?U=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[G]:U=kt,R.copy(w.viewport),O.copy(w.scissor),F=w.scissorTest}else R.copy(rt).multiplyScalar(z).floor(),O.copy(ft).multiplyScalar(z).floor(),F=B;if(G!==0&&(U=nu),At.bindFramebuffer(I.FRAMEBUFFER,U)&&V&&At.drawBuffers(w,U),At.viewport(R),At.scissor(O),At.setScissorTest(F),st){const bt=wt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,G)}else if(dt){const bt=wt.get(w.texture),Dt=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,G,Dt)}else if(w!==null&&G!==0){const bt=wt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,k,G,V,U,st,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){At.bindFramebuffer(I.FRAMEBUFFER,xt);try{const bt=w.texture,Dt=bt.format,kt=bt.type;if(!Ot.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-V&&G>=0&&G<=w.height-U&&I.readPixels(k,G,V,U,Bt.convert(Dt),Bt.convert(kt),st)}finally{const bt=L!==null?wt.get(L).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,G,V,U,st,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){const bt=w.texture,Dt=bt.format,kt=bt.type;if(!Ot.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-V&&G>=0&&G<=w.height-U){At.bindFramebuffer(I.FRAMEBUFFER,xt);const Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(k,G,V,U,Bt.convert(Dt),Bt.convert(kt),0);const Zt=L!==null?wt.get(L).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,Zt);const $t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ud(I,$t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Ct),I.deleteSync($t),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,G=0){w.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-G),U=Math.floor(w.image.width*V),st=Math.floor(w.image.height*V),dt=k!==null?k.x:0,xt=k!==null?k.y:0;A.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,dt,xt,U,st),At.unbindTexture()};const iu=I.createFramebuffer(),su=I.createFramebuffer();this.copyTextureToTexture=function(w,k,G=null,V=null,U=0,st=null){w.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],k=arguments[2],st=arguments[3]||0,G=null),st===null&&(U!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=U,U=0):st=0);let dt,xt,bt,Dt,kt,Ct,Zt,$t,ge;const fe=w.isCompressedTexture?w.mipmaps[st]:w.image;if(G!==null)dt=G.max.x-G.min.x,xt=G.max.y-G.min.y,bt=G.isBox3?G.max.z-G.min.z:1,Dt=G.min.x,kt=G.min.y,Ct=G.isBox3?G.min.z:0;else{const qe=Math.pow(2,-U);dt=Math.floor(fe.width*qe),xt=Math.floor(fe.height*qe),w.isDataArrayTexture?bt=fe.depth:w.isData3DTexture?bt=Math.floor(fe.depth*qe):bt=1,Dt=0,kt=0,Ct=0}V!==null?(Zt=V.x,$t=V.y,ge=V.z):(Zt=0,$t=0,ge=0);const Kt=Bt.convert(k.format),Rt=Bt.convert(k.type);let Ae;k.isData3DTexture?(A.setTexture3D(k,0),Ae=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),Ae=I.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),en=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=I.getParameter(I.UNPACK_SKIP_PIXELS),He=I.getParameter(I.UNPACK_SKIP_ROWS),ss=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct);const ce=w.isDataArrayTexture||w.isData3DTexture,Ye=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const qe=wt.get(w),Ie=wt.get(k),Be=wt.get(qe.__renderTarget),Vr=wt.get(Ie.__renderTarget);At.bindFramebuffer(I.READ_FRAMEBUFFER,Be.__webglFramebuffer),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let $n=0;$n<bt;$n++)ce&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,U,Ct+$n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(k).__webglTexture,st,ge+$n)),I.blitFramebuffer(Dt,kt,dt,xt,Zt,$t,dt,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||wt.has(w)){const qe=wt.get(w),Ie=wt.get(k);At.bindFramebuffer(I.READ_FRAMEBUFFER,iu),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,su);for(let Be=0;Be<bt;Be++)ce?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.__webglTexture,U,Ct+Be):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,U),Ye?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.__webglTexture,st,ge+Be):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ie.__webglTexture,st),U!==0?I.blitFramebuffer(Dt,kt,dt,xt,Zt,$t,dt,xt,I.COLOR_BUFFER_BIT,I.NEAREST):Ye?I.copyTexSubImage3D(Ae,st,Zt,$t,ge+Be,Dt,kt,dt,xt):I.copyTexSubImage2D(Ae,st,Zt,$t,Dt,kt,dt,xt);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ye?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ae,st,Zt,$t,ge,dt,xt,bt,Kt,Rt,fe.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,st,Zt,$t,ge,dt,xt,bt,Kt,fe.data):I.texSubImage3D(Ae,st,Zt,$t,ge,dt,xt,bt,Kt,Rt,fe):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Zt,$t,dt,xt,Kt,Rt,fe.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Zt,$t,fe.width,fe.height,Kt,fe.data):I.texSubImage2D(I.TEXTURE_2D,st,Zt,$t,dt,xt,Kt,Rt,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,en),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ss),st===0&&k.generateMipmaps&&I.generateMipmap(Ae),At.unbindTexture()},this.copyTextureToTexture3D=function(w,k,G=null,V=null,U=0){return w.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,w=arguments[2],k=arguments[3],U=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,G,V,U)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,At.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}const Vn=5600,Dc=Vn*.5;function qn(r,t=Vn){const e=t*.5;return r>=-e&&r<e?r:((r+e)%t+t)%t-e}function Qe(r,t,e,n,i=Vn){const s=qn(e-r,i),o=qn(n-t,i),a=s*s+o*o;return{dx:s,dz:o,distSq:a,dist:Math.sqrt(a)}}function Et(r,t,e){return r<t?t:r>e?e:r}function pe(r,t,e){return r+(t-r)*e}function ae(r,t,e,n){return pe(r,t,1-Math.exp(-e*n))}const Pn=[{id:"ivory-crimson",name:"Classic Ivory & Crimson",unlockStamps:0,envelopeBase:16248800,stripeMain:12077628,stripeAccent:14261059,finColor:12077628,gondolaWood:7227183,brass:14065995,swatchCss:"linear-gradient(135deg, #f7efe0 45%, #b84a3c 45%, #b84a3c 80%, #d99b43 80%)"},{id:"harbor-navy",name:"Harbor Navy & Brass",unlockStamps:0,envelopeBase:15921386,stripeMain:2837619,stripeAccent:13935180,finColor:2837619,gondolaWood:6045227,brass:14264398,swatchCss:"linear-gradient(135deg, #f2f0ea 45%, #2b4c73 45%, #2b4c73 80%, #d4a24c 80%)"},{id:"meadow-sage",name:"Meadow Sage & Ochre",unlockStamps:0,envelopeBase:16118244,stripeMain:5141338,stripeAccent:13932098,finColor:5141338,gondolaWood:6899248,brass:13605702,swatchCss:"linear-gradient(135deg, #f5f1e4 45%, #4e735a 45%, #4e735a 80%, #d49642 80%)"},{id:"sunset-terracotta",name:"Sunset Terracotta",unlockStamps:3,envelopeBase:16510688,stripeMain:13593158,stripeAccent:7032686,finColor:13593158,gondolaWood:6503723,brass:14723923,swatchCss:"linear-gradient(135deg, #fbeee0 45%, #cf6a46 45%, #cf6a46 80%, #6b4f6e 80%)"},{id:"twilight-plum",name:"Twilight Plum & Gold",unlockStamps:6,envelopeBase:15985906,stripeMain:6045027,stripeAccent:14724436,finColor:6045027,gondolaWood:5650475,brass:14922074,swatchCss:"linear-gradient(135deg, #f3ecf2 45%, #5c3d63 45%, #5c3d63 80%, #e0ad54 80%)"},{id:"starlight-midnight",name:"Starlight Midnight",unlockStamps:10,envelopeBase:2438482,stripeMain:14264398,stripeAccent:15261649,finColor:1911620,gondolaWood:5190950,brass:15251553,swatchCss:"linear-gradient(135deg, #253552 45%, #d9a84e 45%, #d9a84e 80%, #e8dfd1 80%)"}];function Eo(r){return Pn.find(t=>t.id===r)??Pn[0]}const Gv=new E(.58,-7.3594,-7.091),Vv=Math.PI/6,Wv=.335,pr=new E(0,1,0),kc=.38,Nc=.34;function Xv(r,t,e,n){let i=0,s=-1;if(n){const d=Qe(r,t,n.x,n.z);d.dist>.01&&(i=d.dx/d.dist,s=d.dz/d.dist)}const o=-Math.sin(e),a=-Math.cos(e),l=Math.cos(e),c=-Math.sin(e),h=i*o+s*a,u=i*l+s*c;return Math.atan2(u,h)}class Yv{group=new Te;gondolaLookoutAnchor=new E(0,-6.8,-6.32);actor=null;noseLight;cabinLight;aftDeckLight;baseMats=[];mainStripeMats=[];accentMats=[];finMats=[];woodMats=[];brassMats=[];glassMats=[];rudderTopBone=null;rudderBottomBone=null;elevatorLBone=null;elevatorRBone=null;rudderTopRestQuat=new we;rudderBottomRestQuat=new we;elevatorLRestQuat=new we;elevatorRRestQuat=new we;tmpFlapQuat=new we;helmWheelNode=null;helmWheelBaseRotZ=0;compassFrame=null;compassNeedlePivot=null;smoothedRudder=0;smoothedElevator=0;smoothedCompassClockwiseRad=0;compassInitialized=!1;currentPalette;constructor(t=Pn[0],e){this.group.rotation.order="YXZ",this.currentPalette=t,this.noseLight=new Ss(16769712,.9,14,1.4),this.noseLight.position.set(0,-6.25,-5.8),this.group.add(this.noseLight),this.cabinLight=new Ss(16763261,1.15,22,1.4),this.cabinLight.position.set(0,-6.15,0),this.group.add(this.cabinLight),this.aftDeckLight=new Ss(16760427,.55,16,1.5),this.aftDeckLight.position.set(0,-6.5,5.8),this.group.add(this.aftDeckLight);const n=e?.spawnActor("blimp")??null;n&&this.attachGlbActor(n)}attachGlbActor(t){this.actor&&this.group.remove(this.actor.root),this.compassFrame&&(this.group.remove(this.compassFrame),this.compassFrame=null,this.compassNeedlePivot=null),this.actor=t,this.group.add(t.root),this.baseMats.length=0,this.mainStripeMats.length=0,this.accentMats.length=0,this.finMats.length=0,this.woodMats.length=0,this.brassMats.length=0,this.glassMats.length=0,this.rudderTopBone=null,this.rudderBottomBone=null,this.elevatorLBone=null,this.elevatorRBone=null,this.helmWheelNode=null;const e=[],n=new Set;t.root.traverse(i=>{const s=i.name.toLowerCase();if(s==="rudder_top"?(this.rudderTopBone=i,this.rudderTopRestQuat.copy(i.quaternion)):s==="rudder_bottom"?(this.rudderBottomBone=i,this.rudderBottomRestQuat.copy(i.quaternion)):s==="elevator_l"?(this.elevatorLBone=i,this.elevatorLRestQuat.copy(i.quaternion)):s==="elevator_r"?(this.elevatorRBone=i,this.elevatorRRestQuat.copy(i.quaternion)):!this.helmWheelNode&&(s.includes("helmwheel")||s.includes("helm_wheel")||s.includes("shipwheel")||s.includes("ships_wheel"))&&(this.helmWheelNode=i,this.helmWheelBaseRotZ=i.rotation.z),i.isMesh&&/telegraph[ _]and[ _]compass[ _][45]$/i.test(i.name)&&e.push(i),i.isMesh){const o=i,a=Array.isArray(o.material)?o.material:[o.material];for(const l of a){if(!l||n.has(l))continue;n.add(l);const c=l;if(!c.isMeshStandardMaterial)continue;const h=c.name;h.startsWith("Mat_EnvelopeBase")?this.baseMats.push(c):h.startsWith("Mat_StripeMain")?this.mainStripeMats.push(c):h.startsWith("Mat_StripeAccent")?this.accentMats.push(c):h.startsWith("Mat_Fin")?this.finMats.push(c):h.startsWith("Mat_Wood")?this.woodMats.push(c):h.startsWith("Mat_Brass")?this.brassMats.push(c):h.startsWith("Mat_CabinGlass")&&(c.transparent=!0,c.opacity=Math.min(c.opacity>0?c.opacity:.17,.2),c.depthWrite=!1,c.side=We,this.glassMats.push(c))}}}),this.extractStarboardCompassNeedle(e),t.startIdle("cruise",.45),this.setPalette(this.currentPalette)}extractStarboardCompassNeedle(t){if(t.length===0)return;const e=new Te;e.name="BinnacleCompassFrame",e.position.copy(Gv),e.rotation.x=Vv,e.updateMatrix();const n=e.matrix.clone().invert(),i=new Te;i.name="BinnacleCompassNeedle",e.add(i);let s=!1;const o=new E;for(const a of t){const l=a.geometry,c=l.getAttribute("position"),h=l.getIndex();if(!c||!h)continue;const u=[],d=[];for(let y=0;y+2<h.count;y+=3){const P=h.getX(y),T=h.getX(y+1),C=h.getX(y+2);(c.getX(P)+c.getX(T)+c.getX(C))/3>.2?d.push(P,T,C):u.push(P,T,C)}if(d.length===0)continue;const f=l.clone();f.setIndex(u),a.geometry=f;const g=new Me,_=l.getAttribute("normal"),m=new Float32Array(d.length*3),p=new Float32Array(d.length*3),v=new Nt().getNormalMatrix(n);for(let y=0;y<d.length;y++){const P=d[y];o.fromBufferAttribute(c,P).applyMatrix4(n),m[y*3]=o.x,m[y*3+1]=o.y,m[y*3+2]=o.z,_?(o.fromBufferAttribute(_,P).applyMatrix3(v).normalize(),p[y*3]=o.x,p[y*3+1]=o.y,p[y*3+2]=o.z):p[y*3+1]=1}g.setAttribute("position",new me(m,3)),g.setAttribute("normal",new me(p,3));const x=new se(g,a.material);x.name=`${a.name}_compass_needle`,i.add(x),s=!0}s&&(this.compassFrame=e,this.compassNeedlePivot=i,this.group.add(e))}getCompassNeedlePivot(){return this.compassNeedlePivot}getControlSurfaceBones(){return{rudderTop:this.rudderTopBone,rudderBottom:this.rudderBottomBone,elevatorL:this.elevatorLBone,elevatorR:this.elevatorRBone}}setPalette(t){this.currentPalette=t;for(const e of this.baseMats)e.color.setHex(t.envelopeBase);for(const e of this.mainStripeMats)e.color.setHex(t.stripeMain);for(const e of this.accentMats)e.color.setHex(t.stripeAccent);for(const e of this.finMats)e.color.setHex(t.finColor);for(const e of this.woodMats)e.color.setHex(t.gondolaWood);for(const e of this.brassMats)e.color.setHex(t.brass)}raycastGondolaInteraction(t){if(!this.actor)return null;this.group.updateMatrixWorld(!0);const e=t.intersectObject(this.actor.root,!0);let n=null;for(const i of e){if(i.distance>180)continue;const s=i.object,o=i.object.name.toLowerCase(),a=Array.isArray(s.material)?s.material:[s.material];if(/glazing|canopy/i.test(o)||a.some(h=>h&&(h.name.startsWith("Mat_CabinGlass")||h.transparent&&(h.opacity??1)<.5))){n||(n={point:i.point,distance:i.distance});continue}const c=i.point.clone();return this.group.worldToLocal(c),c.y>-5.5?{kind:"hull",point:i.point,distance:i.distance}:/helmwheel|telegraph and compass|helm_wheel|shipwheel/i.test(o)||Math.hypot(c.x,c.z- -7.18)<.85&&c.y>-8.38&&c.y<-6.88?{kind:"helm",point:i.point,distance:i.distance}:Math.abs(c.y- -8.45)<.35&&c.z>=-7.5&&c.z<=8.1?{kind:"floor",point:i.point,distance:i.distance}:{kind:"hull",point:i.point,distance:i.distance}}return n?{kind:"hull",point:n.point,distance:n.distance}:null}updateAnimation(t,e,n,i,s,o,a,l=0){if(this.smoothedRudder=ae(this.smoothedRudder,s,5.5,t),this.smoothedElevator=ae(this.smoothedElevator,o,5,t),!this.compassInitialized)this.smoothedCompassClockwiseRad=l,this.compassInitialized=!0;else{let c=l-this.smoothedCompassClockwiseRad;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.smoothedCompassClockwiseRad+=c*(1-Math.exp(-8.5*Math.max(t,.001)))}if(this.compassNeedlePivot&&(this.compassNeedlePivot.rotation.y=-(this.smoothedCompassClockwiseRad-Wv)),this.actor){const h=Math.abs(n)<.015&&Math.abs(i)<.2?0:Et(n*1.45+i/48*.55+(n>.01?.14:0),-.95,2.1);this.actor.setLoopTimeScale(h),this.actor.update(t,a),this.rudderTopBone&&(this.tmpFlapQuat.setFromAxisAngle(pr,-this.smoothedRudder*kc),this.rudderTopBone.quaternion.copy(this.rudderTopRestQuat).multiply(this.tmpFlapQuat)),this.rudderBottomBone&&(this.tmpFlapQuat.setFromAxisAngle(pr,this.smoothedRudder*kc),this.rudderBottomBone.quaternion.copy(this.rudderBottomRestQuat).multiply(this.tmpFlapQuat)),this.elevatorLBone&&(this.tmpFlapQuat.setFromAxisAngle(pr,this.smoothedElevator*Nc),this.elevatorLBone.quaternion.copy(this.elevatorLRestQuat).multiply(this.tmpFlapQuat)),this.elevatorRBone&&(this.tmpFlapQuat.setFromAxisAngle(pr,-this.smoothedElevator*Nc),this.elevatorRBone.quaternion.copy(this.elevatorRRestQuat).multiply(this.tmpFlapQuat)),this.helmWheelNode&&(this.helmWheelNode.rotation.z=this.helmWheelBaseRotZ+this.smoothedRudder*1.45)}for(const c of this.glassMats)c.emissiveIntensity=.08+a*.24;this.noseLight.intensity=.85+a*1.35,this.cabinLight.intensity=1.15+a*1.95,this.aftDeckLight.intensity=.45+a*1.55}}const Le=.08,Co=[{id:"astern",label:"Rev",throttle:-.26},{id:"stop",label:"Stop",throttle:0},{id:"idle",label:"Idle",throttle:Le},{id:"cruise",label:"Cruise",throttle:.52},{id:"full",label:"Full",throttle:1}],mr=72,gr=740,Ar=48;class qv{position=new E(0,238,380);yaw=0;pitch=0;roll=0;throttle=Le;forwardSpeed=Le*Ar;verticalSpeed=0;yawRate=0;velocityXZ=new ht(0,-Le*Ar);bobPhase=0;idleDetentLatch=0;lastWrapShiftX=0;lastWrapShiftZ=0;setTelegraphNotch(t){const e=t==="slow"?"idle":t,n=Co.find(i=>i.id===e);n&&(this.throttle=n.throttle)}getNearestNotch(){let t=Co[1],e=1/0;for(const n of Co){const i=Math.abs(this.throttle-n.throttle);i<e&&(e=i,t=n)}return t}getHeadingDegrees(){return(-Xn.radToDeg(this.yaw)%360+360)%360}getHorizontalSpeed(){return this.velocityXZ.length()}step(t,e,n=null,i=[]){const s=Et(t,1e-4,.1);if(this.lastWrapShiftX=0,this.lastWrapShiftZ=0,Math.abs(e.throttleAdjust)>.01)if(this.idleDetentLatch>0)this.idleDetentLatch-=s;else{const Y=this.throttle,nt=Et(Y+e.throttleAdjust*.48*s,-.26,1);Y>.004&&nt<=.004||Y<-.004&&nt>=-.004?(this.throttle=0,this.idleDetentLatch=.26):this.throttle=nt}else this.idleDetentLatch=0,Math.abs(this.throttle)<.022?(this.throttle=ae(this.throttle,0,10,s),Math.abs(this.throttle)<.002&&(this.throttle=0)):Math.abs(this.throttle-Le)<.018&&(this.throttle=ae(this.throttle,Le,8,s));const o=this.throttle*Ar;this.forwardSpeed=ae(this.forwardSpeed,o,.95,s),Math.abs(this.throttle)<.005&&Math.abs(this.forwardSpeed)<.04&&(this.forwardSpeed=0);const a=Et(e.steer,-1,1),l=Math.abs(this.forwardSpeed),c=l<=.12?0:Et((l-.12)/20,0,1),h=Math.sqrt(c),u=a*.44*h;this.yawRate=ae(this.yawRate,u,l<=.12?6:1.9,s),l<=.06&&Math.abs(this.throttle)<.005&&(this.yawRate=0),this.yaw+=this.yawRate*s;const d=-Math.sin(this.yaw),f=-Math.cos(this.yaw);let g=d*this.forwardSpeed,_=f*this.forwardSpeed,m=0;if(n&&n.strength>.01){const Y=19*n.strength;g+=n.direction.x*Y,_+=n.direction.z*Y,m=n.direction.y*Y*.45}this.velocityXZ.x=ae(this.velocityXZ.x,g,1.35,s),this.velocityXZ.y=ae(this.velocityXZ.y,_,1.35,s);let v=Et(e.lift,-1,1)*16.5+m;if(this.position.y<mr+18&&v<0){const Y=Et((this.position.y-mr)/18,0,1);v*=Y}if(this.position.y>gr-24&&v>0){const Y=Et((gr-this.position.y)/24,0,1);v*=Y}this.verticalSpeed=ae(this.verticalSpeed,v,1.75,s),this.bobPhase+=s*.78;const x=Math.cos(this.bobPhase)*.28,y=this.position.x,P=this.position.y,T=this.position.z;let C=y+this.velocityXZ.x*s,L=Et(P+(this.verticalSpeed+x)*s,mr,gr),b=T+this.velocityXZ.y*s;const M=Et(s*6.5,0,1);for(const Y of i){const nt=L-Y.y;if(Math.abs(nt)>Y.halfHeight)continue;const{dx:rt,dz:ft,dist:B}=Qe(Y.x,Y.z,C,b);if(Y.halfWidthX!==void 0&&Y.halfDepthZ!==void 0){const N=Math.abs(rt),K=Math.abs(nt),it=Math.abs(ft);if(N<Y.halfWidthX&&K<Y.halfHeight&&it<Y.halfDepthZ){const J=Y.halfWidthX-N,at=Y.halfHeight-K,_t=Y.halfDepthZ-it;if(at<=J&&at<=_t){const vt=nt>=0?1:-1,Yt=at*M;L+=vt*Yt;const Lt=Y.y+vt*Math.max(0,Y.halfHeight-3.5);(vt>0&&L<Lt||vt<0&&L>Lt)&&(L=Lt),(vt>0&&this.verticalSpeed<0||vt<0&&this.verticalSpeed>0)&&(this.verticalSpeed*=.4)}else if(_t<=J){const vt=ft>=0?1:-1;b+=vt*_t*M;const Yt=Math.max(0,Y.halfDepthZ-4.5),Lt=Qe(Y.x,Y.z,C,b).dz;Math.abs(Lt)<Yt&&(b+=vt*(Yt-Math.abs(Lt))),vt*this.velocityXZ.y<0&&(this.velocityXZ.y*=.35)}else{const vt=rt>=0?1:-1;C+=vt*J*M;const Yt=Math.max(0,Y.halfWidthX-4.5),Lt=Qe(Y.x,Y.z,C,b).dx;Math.abs(Lt)<Yt&&(C+=vt*(Yt-Math.abs(Lt))),vt*this.velocityXZ.x<0&&(this.velocityXZ.x*=.35)}}continue}if(B<Y.radius){const N=Math.max(B,.01),K=rt/N,it=ft/N,J=(Y.radius-B)*M;C+=K*J,b+=it*J;const at=Math.max(0,Y.radius-5),_t=Math.hypot(rt+K*J,ft+it*J);if(_t<at){const vt=at-_t;C+=K*vt,b+=it*vt}}}L=Et(L,mr,gr);const R=Math.hypot(C-y,b-T),O=Math.abs(this.verticalSpeed)>.08?Math.abs(this.verticalSpeed*s):0,W=R>.004||O>.004||Math.abs(this.throttle)>.01?Math.hypot(R,O):0,q=qn(C),X=qn(b);this.lastWrapShiftX=q-C,this.lastWrapShiftZ=X-b,this.position.set(q,L,X);const j=Et(this.verticalSpeed/18,-1,1)*.125+Math.sin(this.bobPhase*.9)*.01,z=Et(this.yawRate/.44,-1,1)*.115+Math.cos(this.bobPhase*.65)*.012;return this.pitch=ae(this.pitch,j,2.2,s),this.roll=ae(this.roll,z,2.4,s),W}syncObject3D(t){t.position.copy(this.position),t.rotation.set(this.pitch,this.yaw,this.roll,"YXZ")}}function Uc(r,t){if(t===Fu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===xa||t===uh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===xa)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Zv extends ns{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Qv(e)}),this.register(function(e){return new t_(e)}),this.register(function(e){return new c_(e)}),this.register(function(e){return new h_(e)}),this.register(function(e){return new u_(e)}),this.register(function(e){return new n_(e)}),this.register(function(e){return new i_(e)}),this.register(function(e){return new s_(e)}),this.register(function(e){return new r_(e)}),this.register(function(e){return new Jv(e)}),this.register(function(e){return new o_(e)}),this.register(function(e){return new e_(e)}),this.register(function(e){return new l_(e)}),this.register(function(e){return new a_(e)}),this.register(function(e){return new jv(e)}),this.register(function(e){return new d_(e)}),this.register(function(e){return new f_(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=bs.extractUrlBase(t);o=bs.resolveURL(c,this.path)}else o=bs.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Bh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Yh){try{o[Gt.KHR_BINARY_GLTF]=new p_(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new E_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:o[u]=new $v;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new m_(s,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[u]=new g_;break;case Gt.KHR_MESH_QUANTIZATION:o[u]=new v_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function Kv(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class jv{constructor(t){this.parser=t,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new ct(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Oe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ss(h),c.distance=u;break;case"spot":c=new zf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,An(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class $v{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return ci}extendParams(t,e,n){const i=[];t.color=new ct(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Oe),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ee))}return Promise.all(i)}}class Jv{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Qv{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ht(a,a)}return Promise.all(s)}}class t_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class e_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class n_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new ct(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Oe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ee)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class i_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class s_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ct().setRGB(a[0],a[1],a[2],Oe),Promise.all(s)}}class r_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class o_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new ct().setRGB(a[0],a[1],a[2],Oe),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ee)),Promise.all(s)}}class a_{constructor(t){this.parser=t,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class l_{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class c_{constructor(t){this.parser=t,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class h_{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class u_{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class d_{constructor(t){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class f_{constructor(t){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Ke.TRIANGLES&&c.mode!==Ke.TRIANGLE_STRIP&&c.mode!==Ke.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Ut,m=new E,p=new we,v=new E(1,1,1),x=new wh(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(const y in l)if(y==="_COLOR_0"){const P=l[y];x.instanceColor=new Ir(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);le.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Yh="glTF",fs=12,Fc={JSON:1313821514,BIN:5130562};class p_{constructor(t){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,fs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Yh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-fs,s=new DataView(t,fs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Fc.JSON){const c=new Uint8Array(t,fs+o,a);this.content=n.decode(c)}else if(l===Fc.BIN){const c=fs+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class m_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ca[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Ca[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Gi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,Oe,d)})})}}class g_{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class v_{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class qh extends Ns{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+u;for(let y=0;y!==a;y++){const P=o[_+y+a],T=o[_+y+l]*h,C=o[g+y+a],L=o[g+y]*h;s[y]=v*P+x*T+m*C+p*L}return s}}const __=new we;class x_ extends qh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return __.fromArray(s).normalize().toArray(s),s}}const Ke={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Oc={9728:Fe,9729:Xe,9984:Qc,9985:xr,9986:ps,9987:Cn},Bc={33071:Wn,33648:Cr,10497:Yi},Ro={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ca={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y_={CUBICSPLINE:void 0,LINEAR:As,STEP:Ts},Po={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ui({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),r.DefaultMaterial}function si(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function An(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function S_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function b_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w_(r){let t;const e=r.extensions&&r.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Lo(e.attributes):t=r.indices+":"+Lo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Lo(r.targets[n]);return t}function Lo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Ra(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const A_=new Ut;class E_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ff(this.options.manager):this.textureLoader=new Vf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return si(s,a,i),An(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(bs.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ro[i.type],a=Gi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new me(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Ro[i.type],c=Gi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(v);x||(_=new c(a,p*f,i.count*f/h),x=new Fd(_,f/h),e.cache.add(v,x)),m=new Ga(x,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new me(_,l,g);if(i.sparse!==void 0){const p=Ro.SCALAR,v=Gi[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,P=new v(o[1],x,i.sparse.count*p),T=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new me(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,L=P.length;C<L;C++){const b=P[C];if(m.setX(b,T[C*l]),l>=2&&m.setY(b,T[C*l+1]),l>=3&&m.setZ(b,T[C*l+2]),l>=4&&m.setW(b,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Oc[d.magFilter]||Xe,h.minFilter=Oc[d.minFilter]||Cn,h.wrapS=Bc[d.wrapS]||Yi,h.wrapT=Bc[d.wrapT]||Yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==Xe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new _e(_);m.needsUpdate=!0,d(m)}),e.load(bs.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),An(u,o),u.userData.mimeType=o.mimeType||T_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ah,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Th,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ui}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Gt.KHR_MATERIALS_UNLIT]){const u=i[Gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new ct(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Oe),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ee)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=We);const h=s.alphaMode||Po.OPAQUE;if(h===Po.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Po.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ci&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ht(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ci&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ci){const u=s.emissiveFactor;a.emissive=new ct().setRGB(u[0],u[1],u[2],Oe)}return s.emissiveTexture!==void 0&&o!==ci&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ee)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),An(u,s),e.associations.set(u,{materials:t}),s.extensions&&si(i,u,s),u})}createUniqueName(t){const e=Qt.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return zc(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=w_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=zc(new Me,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?M_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const v=c[f];if(m.mode===Ke.TRIANGLES||m.mode===Ke.TRIANGLE_STRIP||m.mode===Ke.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Bd(_,v):new se(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ke.TRIANGLE_STRIP?p.geometry=Uc(p.geometry,uh):m.mode===Ke.TRIANGLE_FAN&&(p.geometry=Uc(p.geometry,xa));else if(m.mode===Ke.LINES)p=new Wd(_,v);else if(m.mode===Ke.LINE_STRIP)p=new Ya(_,v);else if(m.mode===Ke.LINE_LOOP)p=new Xd(_,v);else if(m.mode===Ke.POINTS)p=new qa(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&b_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),An(p,s),m.extensions&&si(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&si(i,u[0],s),u[0];const d=new Te;s.extensions&&si(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ne(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new el(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),An(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Ut;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Wa(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){const y=d[v],P=f[v],T=g[v],C=_[v],L=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,P,T,C,L);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new Ta(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,A_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new bh:c.length>1?h=new Te:c.length===1?h=c[0]:h=new le,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),An(h,s),s.extensions&&si(n,h,s),s.matrix!==void 0){const u=new Ut;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Te;n.name&&(s.name=i.createUniqueName(n.name)),An(s,n),n.extensions&&si(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof dn||d instanceof _e)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];Hn[s.path]===Hn.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Hn[s.path]){case Hn.weights:c=$i;break;case Hn.rotation:c=Ji;break;case Hn.position:case Hn.scale:c=Qi;break;default:switch(n.itemSize){case 1:c=$i;break;case 2:case 3:default:c=Qi;break}break}const h=i.interpolation!==void 0?y_[i.interpolation]:As,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+Hn[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Ra(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ji?x_:qh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function C_(r,t,e){const n=t.attributes,i=new kn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){const h=Ra(Gi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new E,l=new E;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Ra(Gi[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function zc(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Ca[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Xt.workingColorSpace!==Oe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xt.workingColorSpace}" not supported.`),An(r,t),C_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?S_(r,t.targets,e):r})}function R_(r){const t=new Map,e=new Map,n=r.clone();return Zh(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Zh(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)Zh(r.children[n],t.children[n],e)}const P_={blimp:"./models/blimp.glb",penny:"./models/penny.glb",gio:"./models/gio.glb",harry:"./models/harry.glb",cloud_tater:"./models/cloud_tater.glb",gumbo_chef:"./models/gumbo_chef.glb",hyrax:"./models/hyrax.glb",harry_dry_bowl:"./models/harry_dry_bowl.glb",gio_food_station:"./models/gio_food_station.glb",haven_lighthouse:"./models/haven_lighthouse.glb",haven_kitchen:"./models/haven_kitchen.glb",haven_windmills:"./models/haven_windmills.glb",haven_sungate:"./models/haven_sungate.glb",haven_observatory:"./models/haven_observatory.glb",haven_spire:"./models/haven_spire.glb",haven_festival:"./models/haven_festival.glb",haven_archipelago:"./models/haven_archipelago.glb",haven_conservatory:"./models/haven_conservatory.glb",haven_relay:"./models/haven_relay.glb"};class L_{root;mixer;clips;emissives=[];currentLoopAction=null;activeOneShot=null;delayedTimer=0;pendingOneShotClip=null;pendingOneShotScale=1;constructor(t){this.root=R_(t.scene),this.clips=t.animations??[],this.mixer=new ip(this.root);const e=new Map;this.root.traverse(n=>{if(n.isSkinnedMesh&&(n.frustumCulled=!1),n.isMesh){const i=n,s=o=>{let a=e.get(o);if(!a){a=o.clone(),e.set(o,a);const l=a;l.isMeshStandardMaterial&&!l.name.startsWith("Mat_CabinGlass")&&l.emissive&&l.emissive.r+l.emissive.g+l.emissive.b>.015&&this.emissives.push({mat:l,baseIntensity:Math.max(l.emissiveIntensity??.6,.35)})}return a};Array.isArray(i.material)?i.material=i.material.map(s):i.material&&(i.material=s(i.material))}}),this.mixer.addEventListener("finished",n=>{if(this.activeOneShot&&n.action===this.activeOneShot){const i=this.activeOneShot;this.activeOneShot=null,this.currentLoopAction?(this.currentLoopAction.reset().play(),i.crossFadeTo(this.currentLoopAction,.28,!1)):i.fadeOut(.25)}})}findClip(t){const e=t.toLowerCase(),n=this.clips.find(s=>s.name.toLowerCase()===e);return n||(this.clips.find(s=>{const o=s.name.toLowerCase();return o.endsWith(`|${e}`)||o.endsWith(`_${e}`)||o.startsWith(e)||o.includes(e)})??null)}startIdle(t="idle",e=1,n=0){const i=this.findClip(t)??this.clips[0]??null;if(!i)return;const s=this.mixer.clipAction(i);if(s.setLoop(hh,1/0),s.timeScale=e,this.currentLoopAction===s){!this.activeOneShot&&!s.isRunning()&&s.reset().setEffectiveWeight(1).play();return}const o=this.currentLoopAction;this.currentLoopAction=s;for(const a of this.clips){const l=this.mixer.existingAction(a);l&&l!==s&&l!==o&&l!==this.activeOneShot&&l.stop()}if(this.activeOneShot){o&&o!==this.activeOneShot&&o.stop();return}s.reset(),s.setEffectiveWeight(1),s.play(),n>0&&i.duration>0&&this.mixer.update(n%i.duration),o&&o!==s&&o.crossFadeTo(s,.16,!1)}setLoopTimeScale(t){this.currentLoopAction&&(this.currentLoopAction.timeScale=t)}triggerOneShot(t="action",e=0,n=1){const i=this.findClip(t);return i?e>.001?(this.delayedTimer=e,this.pendingOneShotClip=i,this.pendingOneShotScale=n,!0):(this.fireClipNow(i,n),!0):!1}fireClipNow(t,e=1){const n=this.mixer.clipAction(t);this.activeOneShot&&this.activeOneShot!==n&&this.activeOneShot.stop(),n.reset(),n.setLoop(ch,1),n.clampWhenFinished=!0,n.timeScale=e,n.play(),this.currentLoopAction&&this.currentLoopAction!==n&&this.currentLoopAction.crossFadeTo(n,.16,!1),this.activeOneShot=n}update(t,e){if(this.pendingOneShotClip&&(this.delayedTimer-=t,this.delayedTimer<=0)){const n=this.pendingOneShotClip,i=this.pendingOneShotScale;this.pendingOneShotClip=null,this.fireClipNow(n,i)}if(this.mixer.update(t),e!==void 0){const n=.55+e*1.15;for(const i of this.emissives)i.mat.emissiveIntensity=i.baseIntensity*n}}}class I_{loaded=new Map;has(t){return this.loaded.has(t)}get(t){return this.loaded.get(t)}spawnActor(t){const e=this.loaded.get(t);return e?new L_(e):null}async preloadAll(t){const e=new Zv,n=Object.entries(P_);let i=0;await Promise.all(n.map(async([s,o])=>{const a=await e.loadAsync(o);this.loaded.set(s,a),i++,t?.(i,n.length)}))}}class D_{ctx=null;masterGain=null;windFilter=null;windGain=null;engineGain=null;engineOscA=null;engineOscB=null;thrumLfo=null;enabled=!0;volume=.6;started=!1;setPreferences(t,e){if(this.enabled=t,this.volume=Et(e,0,1),this.masterGain&&this.ctx){const n=this.enabled?this.volume:0;this.masterGain.gain.setTargetAtTime(n,this.ctx.currentTime,.15)}}unlockFromGesture(){if(typeof window>"u")return;const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx||(this.ctx=new t,this.setupGraph(this.ctx)),this.ctx.state==="suspended"&&this.ctx.resume())}setupGraph(t){if(this.started)return;this.started=!0,this.masterGain=t.createGain(),this.masterGain.gain.value=this.enabled?this.volume:0,this.masterGain.connect(t.destination);const e=t.sampleRate,n=e*4,i=t.createBuffer(1,n,e),s=i.getChannelData(0);let o=0,a=0,l=0,c=0,h=0,u=0,d=0;for(let p=0;p<n;p++){const v=Math.random()*2-1;o=.99886*o+v*.0555179,a=.99332*a+v*.0750759,l=.969*l+v*.153852,c=.8665*c+v*.3104856,h=.55*h+v*.5329522,u=-.7616*u-v*.016898;const x=(o+a+l+c+h+u+d+v*.5362)*.04;d=v*.115926;const y=Math.min(p,n-1-p),P=y<2048?y/2048:1;s[p]=x*P+(1-P)*s[(p+Math.floor(n/2))%n]}const f=t.createBufferSource();f.buffer=i,f.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=310,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.14,f.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),f.start(),this.engineOscA=t.createOscillator(),this.engineOscA.type="sine",this.engineOscA.frequency.value=55,this.engineOscB=t.createOscillator(),this.engineOscB.type="triangle",this.engineOscB.frequency.value=82.5;const g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=135;const _=t.createGain();_.gain.value=.015,this.thrumLfo=t.createOscillator(),this.thrumLfo.type="sine",this.thrumLfo.frequency.value=7.5,this.thrumLfo.connect(_),this.engineGain=t.createGain(),this.engineGain.gain.value=.03,_.connect(this.engineGain.gain);const m=t.createGain();m.gain.value=.35,this.engineOscA.connect(g),this.engineOscB.connect(m),m.connect(g),g.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOscA.start(),this.engineOscB.start(),this.thrumLfo.start()}updateContinuous(t,e,n,i){if(!this.ctx||!this.windFilter||!this.windGain||!this.engineGain||this.ctx.state!=="running")return;const s=this.ctx.currentTime,o=Et(t/54,0,1),a=Et((n-80)/600,0,1),l=(230+o*340+a*90)*(1-i*.42),c=.09+o*.12+i*.04;this.windFilter.frequency.setTargetAtTime(l,s,.2),this.windGain.gain.setTargetAtTime(c,s,.2);const h=Math.abs(e),u=h<.03?.004:.018+h*.045;if(this.engineGain.gain.setTargetAtTime(u,s,.25),this.engineOscA&&this.engineOscB&&this.thrumLfo){const d=48+h*24;this.engineOscA.frequency.setTargetAtTime(d,s,.25),this.engineOscB.frequency.setTargetAtTime(d*1.498,s,.25),this.thrumLfo.frequency.setTargetAtTime(5.5+h*8.5,s,.25)}}playSoftNote(t,e,n,i,s="sine"){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const o=this.ctx.currentTime+e,a=this.ctx.createOscillator(),l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,o),l.type="sine",l.frequency.setValueAtTime(t*2,o),h.gain.setValueAtTime(.16,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.035),c.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(c),l.connect(h),h.connect(c),c.connect(this.masterGain),a.start(o),l.start(o),a.stop(o+n+.05),l.stop(o+n+.05)}playHavenChime(t){t?[349.23,440,523.25,659.25,783.99].forEach((n,i)=>this.playSoftNote(n,i*.14,2.6,.07)):(this.playSoftNote(523.25,0,1.8,.038),this.playSoftNote(659.25,.16,2,.034))}playBreezeShimmer(){[587.33,659.25,880,1046.5].forEach((e,n)=>this.playSoftNote(e,n*.08,1.6,.032))}playBellweatherGong(){this.playSoftNote(174.61,0,4.2,.1),this.playSoftNote(349.23,.02,3.4,.055),this.playSoftNote(523.85,.04,2.6,.032)}playKitchenBaste(){this.playSoftNote(440,0,.45,.05),this.playSoftNote(587.33,.07,.55,.05)}playKitchenPlated(){[392,493.88,587.33,783.99].forEach((e,n)=>this.playSoftNote(e,n*.09,1.8,.065))}playPennyCuddleOrChomp(t){t?(this.playSoftNote(290,0,.14,.09,"triangle"),this.playSoftNote(145,.06,.18,.1,"sawtooth")):(this.playSoftNote(659.25,0,.35,.055),this.playSoftNote(880,.1,.45,.06),this.playSoftNote(1046.5,.2,.55,.05))}playTennisVolley(){[0,.28,.54,.78,1.02].forEach((t,e)=>{this.playSoftNote(e%2===0?520:460,t,.11,.06,"triangle")})}playSatisfactoryOverclock(){[220,277.18,329.63,440,554.37,659.25].forEach((t,e)=>{this.playSoftNote(t,e*.065,.45,.045,"triangle")})}playLegendarySlam(){this.playSoftNote(130.81,0,1.2,.09,"triangle"),[261.63,329.63,392,523.25,659.25].forEach((t,e)=>{this.playSoftNote(t,.08+e*.06,1.8,.055)})}playBalloonBurnerWhoosh(){this.playSoftNote(110,0,.85,.075,"triangle"),this.playSoftNote(587.33,.18,.35,.045)}playDeckFootstep(t){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const e=.94+Math.random()*.12;t==="wood"?(this.playSoftNote(118*e,0,.085,.032,"triangle"),this.playSoftNote(215*e,.008,.055,.014,"sine")):(this.playSoftNote(155*e,0,.075,.026,"triangle"),this.playSoftNote(310*e,.006,.045,.012,"sine"))}playHarryChirp(){this.playSoftNote(620,0,.14,.042,"triangle"),this.playSoftNote(785,.09,.22,.048,"sine")}playHarryCrunchAndPurr(){[0,.24,.49,.78,1.04,1.32].forEach((t,e)=>{const n=e%2===0?330:375;this.playSoftNote(n,t,.065,.045,"sawtooth"),this.playSoftNote(690,t+.012,.04,.022,"triangle")}),this.playSoftNote(92,.05,1.5,.038,"triangle"),this.playSoftNote(523.25,.15,.9,.03,"sine")}playGioPurrRub(){this.playSoftNote(84,0,1.25,.045,"triangle"),this.playSoftNote(168,.04,1.15,.025,"sine"),this.playSoftNote(587.33,.18,.32,.034,"sine"),this.playSoftNote(740,.3,.38,.032,"sine")}playGioSnubDryFood(){this.playSoftNote(370,0,.14,.05,"triangle"),this.playSoftNote(235,.12,.24,.055,"sawtooth")}playWetCanPopOpen(){this.playSoftNote(1180,0,.045,.055,"triangle"),this.playSoftNote(1640,.07,.075,.06,"sine"),this.playSoftNote(440,.16,.55,.04,"sine"),this.playSoftNote(554.37,.26,.65,.042,"sine"),this.playSoftNote(659.25,.36,.85,.046,"sine"),this.playSoftNote(86,.25,1.6,.045,"triangle")}playGioFeastPurr(){this.playSoftNote(86,0,1.4,.046,"triangle"),this.playSoftNote(523.25,.12,.5,.032,"sine"),this.playSoftNote(659.25,.24,.65,.034,"sine")}playHyraxAwawaSwarm(){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const t=[{delay:0,pitch:385,dur:.86},{delay:.07,pitch:435,dur:.82},{delay:.15,pitch:355,dur:.92},{delay:.23,pitch:470,dur:.78},{delay:.31,pitch:405,dur:.88},{delay:.4,pitch:450,dur:.84},{delay:.48,pitch:372,dur:.89},{delay:.56,pitch:488,dur:.76},{delay:.65,pitch:418,dur:.85}];for(const e of t)this.spawnSingleAwawaVoice(e.delay,e.pitch,e.dur)}spawnSingleAwawaVoice(t,e,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.currentTime+t,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(e*.94,i),s.frequency.linearRampToValueAtTime(e*1.08,i+n*.42),s.frequency.linearRampToValueAtTime(e*1.15,i+n*.78),s.frequency.linearRampToValueAtTime(e*.88,i+n);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.frequency.value=26,a.gain.value=14,o.connect(a),a.connect(s.frequency);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.value=5.2;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.Q.value=5.8;const h=(d,f,g)=>{d.frequency.setValueAtTime(f,i),d.frequency.linearRampToValueAtTime(f*1.04,i+n*.12),d.frequency.linearRampToValueAtTime(g,i+n*.27),d.frequency.linearRampToValueAtTime(f*1.08,i+n*.46),d.frequency.linearRampToValueAtTime(g,i+n*.63),d.frequency.linearRampToValueAtTime(f*1.12,i+n*.82),d.frequency.linearRampToValueAtTime(g*1.2,i+n)};h(l,840,310),h(c,1360,640);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(.065,i+n*.1),u.gain.linearRampToValueAtTime(.025,i+n*.27),u.gain.linearRampToValueAtTime(.085,i+n*.46),u.gain.linearRampToValueAtTime(.028,i+n*.63),u.gain.linearRampToValueAtTime(.095,i+n*.82),u.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l),s.connect(c),l.connect(u),c.connect(u),u.connect(this.masterGain),s.start(i),o.start(i),s.stop(i+n+.04),o.stop(i+n+.04)}}const Hc=/^(Moving parts|Cumulus|Pendulums|Twin crests|The Heart|Orrery|Tracking roof|Festival \| five silks|Canvas sweeps|FICSIT Drone|Belt cargo|Hypertube pulse|Stamping ram|Crusher drum|Lizard Doggo tail|Sonic pulse|Swallowtail|Three cup|Skyfall|Gio • cantilever)\b/i,Kh=/^(Keepers cottage|Watch gallery|Copper kettle vent|Hearth|Kettle House|Rack|Swept slate eaves|Constructor|East • teal mill|West • red mill|Express conveyor|AWESOME Sink|Hypertube|Lizard Doggo|Armillary pedestal|Cedar loveseat|Rotunda|Bellweather • carved ashlar|Clockworks|Open belfry|Steep blue slate|Quayside hardware|Dragon and comet|Orangeries|Palm house|Weather mast|Windblown orchard|Cherry and cedar garden|Cloud pines)\b/i,k_=/\b(mooring|boards|planks|deck|skybridge|moon bridges|porch)\b/i,hn=2.5,N_=.46,U_=.22,F_=1.04,O_=1.52;function vr(r,t){return r+4096<<13^t+4096}function Gc(r,t,e){const n=[],i=r.length;for(let s=0;s<i;s++){const o=r[s],a=r[(s+1)%i],l=e?o[1]-t:t-o[1],c=e?a[1]-t:t-a[1];if(l>=0&&n.push(o),l>=0!=c>=0){const h=l/(l-c);n.push([o[0]+(a[0]-o[0])*h,t,o[2]+(a[2]-o[2])*h])}}return n}function B_(r,t,e,n){const i=n.length;if(i===0)return!1;if(i===1){const a=r-n[0][0],l=t-n[0][2];return a*a+l*l<e}let s=0,o=0;for(let a=0;a<i;a++){const l=n[a],c=n[(a+1)%i],h=c[0]-l[0],u=c[2]-l[2],d=r-l[0],f=t-l[2],g=h*f-u*d;g>1e-6?s++:g<-1e-6&&o++;const _=h*h+u*u,m=_>1e-8?Math.max(0,Math.min(1,(d*h+f*u)/_)):0,p=l[0]+h*m-r,v=l[2]+u*m-t;if(p*p+v*v<e)return!0}return i>=3&&(s===0||o===0)}class gs{groundGrid=new Map;obstacleGrid=new Map;nextObstacleId=1;constructor(t){t&&this.buildFromObject(t)}buildFromObject(t){this.groundGrid.clear(),this.obstacleGrid.clear(),this.nextObstacleId=1,t.updateMatrixWorld(!0);const e=t.matrixWorld.clone().invert(),n=new E,i=new E,s=new E,o=new E,a=new E,l=new E;t.traverse(c=>{const h=c;if(!h.isMesh||!h.geometry)return;let u=h;for(;u&&u!==t;){const y=u.name.replace(/_/g," ");if(!u.visible||u.userData?.critterActor||typeof u.userData?.catRole=="string"||Hc.test(y))return;u=u.parent}const d=h.name.replace(/_/g," ");if(Hc.test(d))return;const f=Array.isArray(h.material)?h.material:[h.material];for(const y of f)if(y&&y.transparent&&(y.opacity??1)<.82)return;const g=h.geometry.getAttribute("position");if(!g)return;const _=Kh.test(d),m=e.clone().multiply(h.matrixWorld),p=k_.test(d)?"wood":"stone",v=h.geometry.getIndex(),x=(y,P,T)=>{n.fromBufferAttribute(g,y).applyMatrix4(m),i.fromBufferAttribute(g,P).applyMatrix4(m),s.fromBufferAttribute(g,T).applyMatrix4(m),o.subVectors(i,n),a.subVectors(s,n),l.crossVectors(o,a);const C=l.length();if(C<1e-6)return;const L=l.y/C,b=Math.min(n.x,i.x,s.x),M=Math.max(n.x,i.x,s.x),R=Math.min(n.y,i.y,s.y),O=Math.max(n.y,i.y,s.y),F=Math.min(n.z,i.z,s.z),W=Math.max(n.z,i.z,s.z),q=Math.floor(b/hn),X=Math.floor(M/hn),j=Math.floor(F/hn),z=Math.floor(W/hn);if(!_&&L>=N_){const Y={x0:n.x,y0:n.y,z0:n.z,x1:i.x,y1:i.y,z1:i.z,x2:s.x,y2:s.y,z2:s.z,minX:b,maxX:M,minY:R,maxY:O,minZ:F,maxZ:W,surface:p};for(let nt=q;nt<=X;nt++)for(let rt=j;rt<=z;rt++){const ft=vr(nt,rt);let B=this.groundGrid.get(ft);B||(B=[],this.groundGrid.set(ft,B)),B.push(Y)}}else{const Y={id:this.nextObstacleId++,pts:[[n.x,n.y,n.z],[i.x,i.y,i.z],[s.x,s.y,s.z]],minX:b,maxX:M,minY:R,maxY:O,minZ:F,maxZ:W};for(let nt=q;nt<=X;nt++)for(let rt=j;rt<=z;rt++){const ft=vr(nt,rt);let B=this.obstacleGrid.get(ft);B||(B=[],this.obstacleGrid.set(ft,B)),B.push(Y)}}};if(v){const y=v.count;for(let P=0;P+2<y;P+=3)x(v.getX(P),v.getX(P+1),v.getX(P+2))}else{const y=g.count;for(let P=0;P+2<y;P+=3)x(P,P+1,P+2)}})}probeGroundPoint(t,e,n,i,s){const o=Math.floor(t/hn),a=Math.floor(e/hn),l=this.groundGrid.get(vr(o,a));if(!l)return null;const c=n-i;let h=-1/0,u="stone";for(let d=0;d<l.length;d++){const f=l[d];if(t<f.minX||t>f.maxX||e<f.minZ||e>f.maxZ||f.maxY<c||f.minY>n)continue;const g=(f.z1-f.z2)*(f.x0-f.x2)+(f.x2-f.x1)*(f.z0-f.z2);if(Math.abs(g)<1e-7)continue;const _=((f.z1-f.z2)*(t-f.x2)+(f.x2-f.x1)*(e-f.z2))/g,m=((f.z2-f.z0)*(t-f.x2)+(f.x0-f.x2)*(e-f.z2))/g,p=1-_-m;if(_>=-.002&&m>=-.002&&p>=-.002){const v=_*f.y0+m*f.y1+p*f.y2;v<=n&&v>=c&&v>h&&(!s||this.hasBodyClearance(t,v,e))&&(h=v,u=f.surface)}}return h>-1/0?{y:h,surface:u}:null}probeGround(t,e,n,i){const s=this.probeGroundPoint(t,e,n,i,!1);if(s!==null)return s;const o=this.probeGroundPoint(t+.07,e,n,i,!1),a=this.probeGroundPoint(t-.07,e,n,i,!1);if(o!==null&&a!==null&&Math.abs(o.y-a.y)<.15)return{y:(o.y+a.y)*.5,surface:o.surface};const l=this.probeGroundPoint(t,e+.07,n,i,!1),c=this.probeGroundPoint(t,e-.07,n,i,!1);return l!==null&&c!==null&&Math.abs(l.y-c.y)<.15?{y:(l.y+c.y)*.5,surface:l.surface}:null}probeStandableGround(t,e,n,i){const s=this.probeGroundPoint(t,e,n,i,!0);if(s!==null)return s;const o=this.probeGroundPoint(t+.07,e,n,i,!0),a=this.probeGroundPoint(t-.07,e,n,i,!0);if(o!==null&&a!==null&&Math.abs(o.y-a.y)<.15){const h=(o.y+a.y)*.5;if(this.hasBodyClearance(t,h,e))return{y:h,surface:o.surface}}const l=this.probeGroundPoint(t,e+.07,n,i,!0),c=this.probeGroundPoint(t,e-.07,n,i,!0);if(l!==null&&c!==null&&Math.abs(l.y-c.y)<.15){const h=(l.y+c.y)*.5;if(this.hasBodyClearance(t,h,e))return{y:h,surface:l.surface}}return null}hasBodyClearance(t,e,n,i=U_){const s=e+F_,o=e+O_,a=i*i,l=Math.floor((t-i)/hn),c=Math.floor((t+i)/hn),h=Math.floor((n-i)/hn),u=Math.floor((n+i)/hn),d=new Set;for(let f=l;f<=c;f++)for(let g=h;g<=u;g++){const _=this.obstacleGrid.get(vr(f,g));if(_)for(let m=0;m<_.length;m++){const p=_[m];if(p.maxY<s||p.minY>o||t+i<p.minX||t-i>p.maxX||n+i<p.minZ||n-i>p.maxZ||d.has(p.id))continue;d.add(p.id);let v=Gc(p.pts,s,!0);if(v.length!==0&&(v=Gc(v,o,!1),v.length!==0&&B_(t,n,a,v)))return!1}}return!0}isWallBlocked(t,e,n,i,s){const o=Math.hypot(i-t,s-n),a=Math.max(1,Math.ceil(o/.1));for(let l=1;l<=a;l++){const c=l/a,h=t+(i-t)*c,u=n+(s-n)*c;if(!this.hasBodyClearance(h,e,u))return!0}return!1}}const Io={floorY:-8.45,eyeHeight:1.65,noseWalkMinZ:-6.82,nosePlatformMaxZ:-6.05,noseArchZ:-4.2,catwalkHalfWidth:.46,helmPlatformHalfWidth:.72,cabinHalfWidth:1.04,aftDoorMinZ:3.92,aftDoorMaxZ:4.26,aftDoorHalfWidth:.78,aftTaperStartZ:6.9,aftDeckMaxZ:7.68,aftHalfWidth:1.35,aftSternTipHalfWidth:.78,pilotStandZ:-6.32,aftBoardingZ:5.75};function Ii(r,t,e,n,i,s){if(r<=e||r>=n||t<=i||t>=s)return{x:r,z:t};const o=r-e,a=n-r,l=t-i,c=s-t,h=Math.min(o,a,l,c);return h===o?{x:e,z:t}:h===a?{x:n,z:t}:h===l?{x:r,z:i}:{x:r,z:s}}class z_{area="none";layout={...Io};cabinLocalPos=new E(0,Io.floorY,Io.pilotStandZ);lookYaw=0;lookPitch=-.04;activeIslandId=null;islandLocalPos=new E(0,2,14);activeIslandCollider=null;currentIslandSurface="stone";walkTargetLocal=null;islandGroundY=0;bobPhase=0;bobAmount=0;stepDistAccum=0;tmpVecA=new E;tmpVecB=new E;tmpQuat=new we;enterCabin(t="nose"){this.area="cabin",this.activeIslandId=null,this.activeIslandCollider=null,this.walkTargetLocal=null,t==="aft-deck"?(this.cabinLocalPos.set(0,this.layout.floorY,this.layout.aftBoardingZ),this.lookYaw=0,this.lookPitch=-.03):t==="intro-cabin"?(this.cabinLocalPos.set(0,this.layout.floorY,2.4),this.lookYaw=0,this.lookPitch=-.05):(this.cabinLocalPos.set(0,this.layout.floorY,this.layout.pilotStandZ),this.lookYaw=0,this.lookPitch=-.05);const e=this.constrainCabinPoint(this.cabinLocalPos.x,this.cabinLocalPos.z);this.cabinLocalPos.x=e.x,this.cabinLocalPos.z=e.z}enterIsland(t,e,n,i){const s=i??new gs(e),o=n.probeTopY??8.5,a=[[n.offsetX,n.offsetZ]],l=[2,4.2,7,10.5,14.5];for(const h of l)for(let u=0;u<8;u++){const d=u/8*Math.PI*2;a.push([n.offsetX+Math.cos(d)*h,n.offsetZ+Math.sin(d)*h])}let c=null;for(const[h,u]of a){const d=s.probeStandableGround(h,u,o,26);if(d!==null){c={x:h,y:d.y,z:u,surface:d.surface};break}}return c?(this.area="island",this.activeIslandId=t,this.activeIslandCollider=s,this.currentIslandSurface=c.surface,this.walkTargetLocal=null,this.islandGroundY=c.y,this.islandLocalPos.set(c.x,c.y,c.z),this.lookYaw=n.lookYaw,this.lookPitch=n.lookPitch??-.02,!0):!1}exitWalk(){this.area="none",this.activeIslandId=null,this.activeIslandCollider=null,this.walkTargetLocal=null,this.bobAmount=0}clearClickWalkTarget(){this.walkTargetLocal=null}nudgeLook(t,e){this.lookYaw+=t,this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2),this.lookPitch=Et(this.lookPitch-e,-1.28,1.22)}setClickWalkTargetWorld(t,e,n){if(this.area==="cabin"){e.updateMatrixWorld(!0);const i=this.tmpVecA.copy(t);e.worldToLocal(i);const s=this.constrainCabinPoint(i.x,i.z);this.walkTargetLocal={x:s.x,z:s.z}}else this.area==="island"&&n&&(this.walkTargetLocal={x:t.x-n.position.x,z:t.z-n.position.z})}getIslandPlayerLocalXZ(){return this.area!=="island"?null:{x:this.islandLocalPos.x,y:this.islandLocalPos.y,z:this.islandLocalPos.z}}setIslandPose(t,e,n,i=0,s=-.05){if(this.area!=="island")return!1;const o=this.activeIslandCollider??(t?this.activeIslandCollider=new gs(t):null);if(o){const a=o.probeStandableGround(e,n,9.5,26)??o.probeGround(e,n,9.5,26);a!==null&&(this.islandGroundY=a.y,this.islandLocalPos.y=a.y,this.currentIslandSurface=a.surface)}return this.islandLocalPos.x=e,this.islandLocalPos.z=n,this.walkTargetLocal=null,this.lookYaw=i,this.lookPitch=s,!0}constrainCabinPoint(t,e,n){const i=this.layout;let s=Et(e,i.noseWalkMinZ,i.aftDeckMaxZ),o=t;n!==void 0&&Math.abs(o)>i.aftDoorHalfWidth&&(n<=i.aftDoorMinZ+.005&&s>i.aftDoorMinZ?s=i.aftDoorMinZ:n>=i.aftDoorMaxZ-.005&&s<i.aftDoorMaxZ&&(s=i.aftDoorMaxZ)),n!==void 0&&Math.abs(o)>i.catwalkHalfWidth&&n>=i.noseArchZ-.005&&s<i.noseArchZ&&(s=i.noseArchZ),{x:o,z:s}=Ii(o,s,-3,-i.catwalkHalfWidth,i.nosePlatformMaxZ,i.noseArchZ),{x:o,z:s}=Ii(o,s,i.catwalkHalfWidth,3,i.nosePlatformMaxZ,i.noseArchZ),{x:o,z:s}=Ii(o,s,-3,-i.cabinHalfWidth,i.noseArchZ,i.aftDoorMinZ),{x:o,z:s}=Ii(o,s,i.cabinHalfWidth,3,i.noseArchZ,i.aftDoorMinZ),{x:o,z:s}=Ii(o,s,-3,-i.aftDoorHalfWidth,i.aftDoorMinZ,i.aftDoorMaxZ),{x:o,z:s}=Ii(o,s,i.aftDoorHalfWidth,3,i.aftDoorMinZ,i.aftDoorMaxZ),s=Et(s,i.noseWalkMinZ,i.aftDeckMaxZ);let a=i.cabinHalfWidth;if(s<i.nosePlatformMaxZ)a=i.helmPlatformHalfWidth;else if(s<i.noseArchZ)a=i.catwalkHalfWidth;else if(s>i.aftDoorMaxZ)if(s<=i.aftTaperStartZ)a=i.aftHalfWidth;else{const l=Et((s-i.aftTaperStartZ)/Math.max(.2,i.aftDeckMaxZ-i.aftTaperStartZ),0,1);a=i.aftHalfWidth+(i.aftSternTipHalfWidth-i.aftHalfWidth)*l}return o=Et(o,-a,a),{x:o,z:s}}update(t,e,n,i,s,o=!1){const a=Et(t,.001,.1);o?this.walkTargetLocal=null:Math.abs(e.turnYaw)>.01&&this.nudgeLook(e.turnYaw*1.75*a,0);let l=o?0:e.forward,c=o?0:e.strafe;if(!o){if(Math.abs(l)>.05||Math.abs(c)>.05)this.walkTargetLocal=null;else if(this.walkTargetLocal){const R=this.area==="cabin"?this.cabinLocalPos.x:this.islandLocalPos.x,O=this.area==="cabin"?this.cabinLocalPos.z:this.islandLocalPos.z,F=this.walkTargetLocal.x-R,W=this.walkTargetLocal.z-O,q=Math.hypot(F,W);if(q<.22)this.walkTargetLocal=null;else{const X=-Math.sin(this.lookYaw),j=-Math.cos(this.lookYaw),z=Math.cos(this.lookYaw),Y=-Math.sin(this.lookYaw),nt=F/q,rt=W/q,ft=Et(q*1.4,.35,.9);l=(nt*X+rt*j)*ft,c=(nt*z+rt*Y)*ft}}}const h=Math.hypot(l,c);h>1&&(l/=h,c/=h);const u=-Math.sin(this.lookYaw),d=-Math.cos(this.lookYaw),f=Math.cos(this.lookYaw),g=-Math.sin(this.lookYaw);let _=0;if(this.area==="cabin"){const O=(u*l+f*c)*3.35*a,F=(d*l+g*c)*3.35*a,W=this.cabinLocalPos.x,q=this.cabinLocalPos.z,X=Math.hypot(O,F),j=Math.max(1,Math.ceil(X/.06));let z=W,Y=q;for(let it=0;it<j;it++){const J=this.constrainCabinPoint(z+O/j,Y+F/j,Y);z=J.x,Y=J.z}this.cabinLocalPos.set(z,this.layout.floorY,Y),_=Math.hypot(z-W,Y-q),this.advanceHeadBobAndFootsteps(a,_,1.55,"wood",s),n.updateMatrixWorld(!0);const nt=Math.sin(this.bobPhase)*.025*this.bobAmount,ft=this.tmpVecA.set(this.cabinLocalPos.x,this.layout.floorY+this.layout.eyeHeight+nt,this.cabinLocalPos.z).clone().applyMatrix4(n.matrixWorld),B=this.tmpVecB.set(-Math.sin(this.lookYaw)*Math.cos(this.lookPitch),Math.sin(this.lookPitch),-Math.cos(this.lookYaw)*Math.cos(this.lookPitch));this.tmpQuat.setFromEuler(n.rotation);const N=B.applyQuaternion(this.tmpQuat),K=ft.clone().add(N.multiplyScalar(35));return{eyeWorldPos:ft,lookTargetWorldPos:K}}const m=this.activeIslandCollider??(i?this.activeIslandCollider=new gs(i):null),p=5.4,v=(u*l+f*c)*p*a,x=(d*l+g*c)*p*a;if(m&&(Math.abs(v)>1e-5||Math.abs(x)>1e-5)){const R=this.islandLocalPos.x,O=this.islandLocalPos.z,F=1.02,W=(X,j)=>{const z=Math.hypot(X,j);if(z<1e-5)return!1;const Y=Math.max(1,Math.ceil(z/.1));let nt=this.islandLocalPos.x,rt=this.islandLocalPos.z,ft=this.islandGroundY,B=this.currentIslandSurface,N=!1;for(let K=0;K<Y;K++){const it=nt+X/Y,J=rt+j/Y,at=m.probeStandableGround(it,J,ft+F,F*2);if(at===null||Math.abs(at.y-ft)>F)break;nt=it,rt=J,ft=at.y,B=at.surface,N=!0}return N?(this.islandLocalPos.x=nt,this.islandLocalPos.z=rt,this.islandGroundY=ft,this.currentIslandSurface=B,!0):!1};W(v,x)||W(v,0)||W(0,x)?(_=Math.hypot(this.islandLocalPos.x-R,this.islandLocalPos.z-O),this.islandLocalPos.y=ae(this.islandLocalPos.y,this.islandGroundY,16,a)):this.walkTargetLocal&&(this.walkTargetLocal=null)}else m&&(this.islandLocalPos.y=ae(this.islandLocalPos.y,this.islandGroundY,14,a));this.advanceHeadBobAndFootsteps(a,_,2.15,this.currentIslandSurface,s);const y=(i?.position.x??0)+this.islandLocalPos.x,P=(i?.position.y??0)+this.islandLocalPos.y,T=(i?.position.z??0)+this.islandLocalPos.z,C=Math.sin(this.bobPhase)*.032*this.bobAmount,L=new E(y,P+this.layout.eyeHeight+C,T),b=new E(-Math.sin(this.lookYaw)*Math.cos(this.lookPitch),Math.sin(this.lookPitch),-Math.cos(this.lookYaw)*Math.cos(this.lookPitch)),M=L.clone().add(b.multiplyScalar(40));return{eyeWorldPos:L,lookTargetWorldPos:M}}advanceHeadBobAndFootsteps(t,e,n,i,s){const o=e>.002;this.bobAmount=ae(this.bobAmount,o?1:0,9,t),o?(this.bobPhase+=e/n*Math.PI,this.stepDistAccum+=e,this.stepDistAccum>=n&&(this.stepDistAccum%=n,s?.(i))):this.stepDistAccum=n*.45}probeIslandGroundLocalY(t,e,n,i,s){return(this.activeIslandCollider??new gs(t)).probeGround(e,n,i,s)?.y??null}}class H_{constructor(t,e,n=new z_){this.camera=t,this.walkController=n,e&&this.attachEvents(e)}mode="chase";orbitYawOffset=.24;orbitPitch=.17;orbitDistance=48;targetDistance=48;gondolaLookYaw=0;gondolaLookPitch=-.05;manualLookHoldTimer=2.5;smoothedFocus=new E;smoothedCamPos=new E;initialized=!1;isPointerDragging=!1;lastPointerX=0;lastPointerY=0;activePointers=new Map;lastPinchDist=0;onUserLookInput;introActive=!1;introPhase="done";introPhaseTime=0;introOrbitDuration=4.2;introZoomDuration=2.15;introZoomStartLocalPos=new E(-16,2.5,38);introZoomStartLocalFocus=new E(0,-4.4,0);onIntroComplete;setOnUserLookInput(t){this.onUserLookInput=t}startIntroSequence(t){this.walkController.exitWalk(),this.mode="chase",this.introActive=!0,this.introPhase="orbit",this.introPhaseTime=0,this.onIntroComplete=t,this.applyCameraLens(.6,55)}isIntroActive(){return this.introActive}getIntroState(){return{active:this.introActive,phase:this.introPhase,zoomProgress:this.introPhase==="zoom"?Et(this.introPhaseTime/this.introZoomDuration,0,1):this.introPhase==="done"?1:0}}skipToIntroZoom(t){!this.introActive||this.introPhase!=="orbit"||this.beginIntroZoom(t)}cancelIntro(){this.introActive=!1,this.introPhase="done",this.onIntroComplete=void 0}beginIntroZoom(t){t&&(t.group.updateMatrixWorld(!0),this.introZoomStartLocalPos.copy(this.camera.position),t.group.worldToLocal(this.introZoomStartLocalPos),this.introZoomStartLocalFocus.copy(this.smoothedFocus),t.group.worldToLocal(this.introZoomStartLocalFocus)),this.introPhase="zoom",this.introPhaseTime=0}isWalking(){return this.mode==="walk-cabin"||this.mode==="walk-island"}applyCameraLens(t,e){(Math.abs(this.camera.near-t)>.001||Math.abs(this.camera.fov-e)>.05)&&(this.camera.near=t,this.camera.fov=e,this.camera.updateProjectionMatrix())}applyCameraLensForMode(t){const e=t!=="chase",n=e?.12:.6,i=e?65:55;this.applyCameraLens(n,i)}attachEvents(t){t.addEventListener("pointerdown",n=>{if(this.activePointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.activePointers.size===1)this.isPointerDragging=!0,this.lastPointerX=n.clientX,this.lastPointerY=n.clientY;else if(this.activePointers.size===2){const i=[...this.activePointers.values()];this.lastPinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}t.setPointerCapture?.(n.pointerId)}),t.addEventListener("pointermove",n=>{if(!this.activePointers.has(n.pointerId)||(this.activePointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.introActive))return;if(this.activePointers.size===2&&this.mode==="chase"){const o=[...this.activePointers.values()],a=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.lastPinchDist>0){const l=this.lastPinchDist-a;this.targetDistance=Et(this.targetDistance+l*.16,24,115),this.onUserLookInput?.()}this.lastPinchDist=a;return}if(!this.isPointerDragging)return;const i=n.clientX-this.lastPointerX,s=n.clientY-this.lastPointerY;this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,Math.hypot(i,s)>2&&this.onUserLookInput?.(),this.nudgeLook(-i*.0048,s*.0038)});const e=n=>{if(this.activePointers.delete(n.pointerId),this.activePointers.size===0)this.isPointerDragging=!1,this.lastPinchDist=0;else if(this.activePointers.size===1){const i=[...this.activePointers.values()][0];this.lastPointerX=i.x,this.lastPointerY=i.y,this.lastPinchDist=0}};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.introActive||this.mode!=="chase"||(n.preventDefault(),this.targetDistance=Et(this.targetDistance+n.deltaY*.035,24,115),this.onUserLookInput?.())},{passive:!1}),t.addEventListener("dblclick",()=>{this.isWalking()||this.recenterBehindBow()})}nudgeLook(t,e){this.mode==="chase"?(this.orbitYawOffset+=t,this.orbitPitch=Et(this.orbitPitch+e,-.42,.95),this.manualLookHoldTimer=7):this.mode==="gondola"?(this.gondolaLookYaw+=t,this.gondolaLookYaw>Math.PI&&(this.gondolaLookYaw-=Math.PI*2),this.gondolaLookYaw<-Math.PI&&(this.gondolaLookYaw+=Math.PI*2),this.gondolaLookPitch=Et(this.gondolaLookPitch-e,-1.18,.95)):this.walkController.nudgeLook(t,e)}setMode(t,e="nose"){if(this.cancelIntro(),t==="walk-cabin"){const n=this.mode==="gondola"&&e==="nose",i=this.gondolaLookYaw,s=this.gondolaLookPitch;this.walkController.enterCabin(e),n&&(this.walkController.lookYaw=i,this.walkController.lookPitch=s),this.mode="walk-cabin"}else if(t==="gondola"){const n=this.mode==="walk-cabin";this.walkController.exitWalk(),this.mode="gondola",this.gondolaLookYaw=0,this.gondolaLookPitch=-.05}else t==="chase"?(this.walkController.exitWalk(),this.mode="chase",this.initialized=!1):this.mode=t;return this.applyCameraLensForMode(this.mode),this.mode}toggleMode(){return this.isWalking()?this.setMode("gondola"):this.setMode(this.mode==="chase"?"gondola":"chase")}recenterBehindBow(){this.orbitYawOffset=0,this.orbitPitch=.16,this.gondolaLookYaw=0,this.gondolaLookPitch=-.05,this.isWalking()&&(this.walkController.lookYaw=0,this.walkController.lookPitch=-.04),this.manualLookHoldTimer=0}snapImmediate(t){t!==void 0&&(this.orbitDistance=Et(t,24,115),this.targetDistance=this.orbitDistance),this.initialized=!1}shiftOrigin(t,e){t===0&&e===0||(this.smoothedFocus.x+=t,this.smoothedFocus.z+=e,this.smoothedCamPos.x+=t,this.smoothedCamPos.z+=e,this.camera.position.x+=t,this.camera.position.z+=e)}applyFirstPersonPose(t,e){this.applyCameraLensForMode(this.mode),this.camera.position.copy(t),this.camera.lookAt(e),this.smoothedCamPos.copy(t),this.smoothedFocus.copy(e),this.initialized=!0}update(t,e,n,i=t){const s=Et(t,.001,.1),o=Et(i,.001,.35);if(this.introActive){if(n.group.updateMatrixWorld(!0),this.introPhase==="orbit"){this.introPhaseTime+=o;const a=Et(this.introPhaseTime/this.introOrbitDuration,0,1),l=e.yaw+pe(-.98,.28,a),c=pe(.14,.08,a),h=pe(46,40,a),u=Math.cos(c),d=new E(e.position.x,e.position.y-4.2,e.position.z),f=new E(d.x+Math.sin(l)*u*h,d.y+Math.sin(c)*h,d.z+Math.cos(l)*u*h);this.applyCameraLens(.6,55),this.smoothedFocus.copy(d),this.smoothedCamPos.copy(f),this.camera.position.copy(f),this.camera.lookAt(d),this.initialized=!0,this.introPhaseTime>=this.introOrbitDuration&&this.beginIntroZoom(n);return}if(this.introPhase==="zoom"){this.introPhaseTime+=o;const a=Et(this.introPhaseTime/this.introZoomDuration,0,1),l=a*a*(3-2*a),c=1-l,h=this.introZoomStartLocalPos,u=new E(0,-6.55,13),d=new E(0,-6.8,2.4),f=new E(c*c*h.x+2*c*l*u.x+l*l*d.x,c*c*h.y+2*c*l*u.y+l*l*d.y,c*c*h.z+2*c*l*u.z+l*l*d.z),g=new E(0,-6.8-.05*35,2.4-35),_=Et(a*1.15,0,1),m=_*_*(3-2*_),p=this.introZoomStartLocalFocus.clone().lerp(g,m),v=f.applyMatrix4(n.group.matrixWorld),x=p.applyMatrix4(n.group.matrixWorld);if(this.applyCameraLens(pe(.6,.12,l),pe(55,65,l)),this.camera.position.copy(v),this.camera.lookAt(x),this.smoothedCamPos.copy(v),this.smoothedFocus.copy(x),this.initialized=!0,a>=1){const y=this.onIntroComplete;this.introActive=!1,this.introPhase="done",this.onIntroComplete=void 0,this.setMode("walk-cabin","intro-cabin"),y?.()}return}}if(this.applyCameraLensForMode(this.mode),!(this.mode==="walk-cabin"||this.mode==="walk-island"))if(this.mode==="chase"){this.manualLookHoldTimer>0?this.manualLookHoldTimer-=s:Math.abs(e.forwardSpeed)>5&&(this.orbitYawOffset=ae(this.orbitYawOffset,0,.28,s)),this.orbitDistance=ae(this.orbitDistance,this.targetDistance,5,s);const a=e.yaw+this.orbitYawOffset,l=Math.cos(this.orbitPitch),c=Math.sin(a)*l*this.orbitDistance,h=Math.sin(this.orbitPitch)*this.orbitDistance,u=Math.cos(a)*l*this.orbitDistance,d=new E(e.position.x,e.position.y-2.2,e.position.z),f=new E(d.x+c,d.y+h,d.z+u);this.initialized?(this.smoothedFocus.lerp(d,1-Math.exp(-8.5*s)),this.smoothedCamPos.lerp(f,1-Math.exp(-5.8*s))):(this.smoothedFocus.copy(d),this.smoothedCamPos.copy(f),this.initialized=!0),this.camera.position.copy(this.smoothedCamPos),this.camera.lookAt(this.smoothedFocus)}else{n.group.updateMatrixWorld(!0);const a=n.gondolaLookoutAnchor.clone().applyMatrix4(n.group.matrixWorld),l=new E(-Math.sin(this.gondolaLookYaw)*Math.cos(this.gondolaLookPitch),Math.sin(this.gondolaLookPitch),-Math.cos(this.gondolaLookYaw)*Math.cos(this.gondolaLookPitch)),c=new we().setFromEuler(n.group.rotation),h=l.applyQuaternion(c);this.camera.position.copy(a),this.camera.lookAt(a.clone().add(h.multiplyScalar(40))),this.smoothedCamPos.copy(a),this.smoothedFocus.copy(e.position),this.initialized=!0}}}class G_{constructor(t){this.callbacks=t,typeof window<"u"&&this.bindEvents()}keysDown=new Set;helmInput={throttleAdjust:0,steer:0,lift:0};gestureFired=!1;notifyGesture(){this.gestureFired||(this.gestureFired=!0),this.callbacks.onFirstGesture()}isTypingInInput(t){if(!t||!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}bindEvents(){window.addEventListener("pointerdown",()=>this.notifyGesture(),{passive:!0}),window.addEventListener("keydown",t=>{if(this.notifyGesture(),this.isTypingInInput(t.target))return;const e=t.code;if(e==="Escape"&&!t.repeat&&this.callbacks.onEscape?.()){t.preventDefault(),this.keysDown.clear();return}if(this.callbacks.isKitchenOpen?.()){const i=t.target instanceof HTMLElement&&!!t.target.closest(".kitchen-card");(e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||(e==="Enter"||e==="NumpadEnter")&&!i)&&t.preventDefault(),!t.repeat&&e==="KeyM"&&this.callbacks.onToggleMute(),this.keysDown.clear();return}if(this.callbacks.isLogbookOpen?.()){const i=t.target instanceof HTMLElement&&!!t.target.closest(".logbook-drawer");(e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||(e==="Enter"||e==="NumpadEnter")&&!i)&&t.preventDefault(),t.repeat||(e==="KeyL"?this.callbacks.onToggleLogbook():e==="KeyM"&&this.callbacks.onToggleMute()),this.keysDown.clear();return}if((e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault(),this.callbacks.isIntroLockingControls?.()){!t.repeat&&(e==="Space"||e==="Enter"||e==="Escape")&&this.callbacks.onUserControlInteraction?.();return}(e==="KeyW"||e==="KeyA"||e==="KeyS"||e==="KeyD"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space"||e==="ShiftLeft"||e==="ShiftRight"||e==="KeyQ"||e==="KeyE")&&this.callbacks.onUserControlInteraction?.();const n=!!this.callbacks.isAshoreMode?.();if(!t.repeat)switch(e){case"KeyX":case"Digit0":n||(this.callbacks.onUserControlInteraction?.(),this.callbacks.onSelectNotch("stop"));break;case"Digit1":n||(this.callbacks.onUserControlInteraction?.(),this.callbacks.onSelectNotch("idle"));break;case"Digit2":n||(this.callbacks.onUserControlInteraction?.(),this.callbacks.onSelectNotch("cruise"));break;case"Digit3":case"Digit4":n||(this.callbacks.onUserControlInteraction?.(),this.callbacks.onSelectNotch("full"));break;case"KeyF":case"KeyK":case"Enter":this.callbacks.onTriggerIslandActivity();break;case"KeyV":this.callbacks.onToggleCamera();break;case"KeyB":case"Tab":this.callbacks.onToggleWalkCabin();break;case"KeyG":this.callbacks.onToggleWalkIsland();break;case"KeyR":this.callbacks.onRecenterCamera();break;case"KeyC":this.callbacks.onToggleCompass();break;case"KeyL":this.callbacks.onToggleLogbook();break;case"KeyH":this.callbacks.onToggleZen();break;case"KeyM":this.callbacks.onToggleMute();break}this.keysDown.add(e)}),window.addEventListener("keyup",t=>{this.keysDown.delete(t.code)}),window.addEventListener("blur",()=>{this.keysDown.clear(),this.helmInput.throttleAdjust=0,this.helmInput.steer=0,this.helmInput.lift=0})}setHelmChannel(t,e){this.notifyGesture(),Math.abs(e)>.01&&this.callbacks.onUserControlInteraction?.(),this.helmInput[t]=Et(e,-1,1)}sampleWalk(t){if(this.callbacks.isIntroLockingControls?.()||this.callbacks.isKitchenOpen?.()||this.callbacks.isLogbookOpen?.())return{forward:0,strafe:0,turnYaw:0};let e=0,n=0,i=0;if((this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(e+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(n+=1),(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(n-=1),this.keysDown.has("KeyQ")&&(i+=1),this.keysDown.has("KeyE")&&(i-=1),typeof navigator<"u"&&typeof navigator.getGamepads=="function"){const s=navigator.getGamepads();for(const o of s){if(!o||!o.connected)continue;const a=d=>Math.abs(d)>.16?d:0,l=a(o.axes[0]??0),c=a(o.axes[1]??0),h=a(o.axes[2]??0),u=a(o.axes[3]??0);n+=l,e-=c,(h!==0||u!==0)&&this.callbacks.onGamepadLook(-h*1.8*t,u*1.3*t);break}}return{forward:Et(e,-1,1),strafe:Et(n,-1,1),turnYaw:Et(i,-1,1)}}sample(t){if(this.callbacks.isIntroLockingControls?.()||this.callbacks.isWalkingMode?.()||this.callbacks.isKitchenOpen?.()||this.callbacks.isLogbookOpen?.())return{throttleAdjust:0,steer:0,lift:0};let e=this.helmInput.throttleAdjust,n=this.helmInput.steer,i=this.helmInput.lift;if((this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(e+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(e-=1),(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(n+=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(n-=1),(this.keysDown.has("Space")||this.keysDown.has("KeyE")||this.keysDown.has("PageUp"))&&(i+=1),(this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||this.keysDown.has("KeyQ")||this.keysDown.has("PageDown"))&&(i-=1),typeof navigator<"u"&&typeof navigator.getGamepads=="function"){const s=navigator.getGamepads();for(const o of s){if(!o||!o.connected)continue;const a=g=>Math.abs(g)>.16?g:0,l=a(o.axes[0]??0),c=a(o.axes[1]??0),h=a(o.axes[2]??0),u=a(o.axes[3]??0);n-=l,e-=c;const d=o.buttons[7]?.value??0,f=o.buttons[6]?.value??0;d>.1&&(i+=d),f>.1&&(i-=f),(h!==0||u!==0)&&this.callbacks.onGamepadLook(-h*1.8*t,u*1.3*t);break}}return{throttleAdjust:Et(e,-1,1),steer:Et(n,-1,1),lift:Et(i,-1,1)}}}const Ur=[{id:"cycle",label:"Drifting Sky"},{id:"morning",label:"Morning Mist",fixedTime:.16},{id:"midday",label:"High Sky",fixedTime:.38},{id:"golden",label:"Golden Hour",fixedTime:.63},{id:"dusk",label:"Violet Dusk",fixedTime:.77},{id:"night",label:"Starlit Night",fixedTime:.93}],Di=[{t:0,zenith:792109,midSky:1451849,horizon:2505571,lowerHaze:1912400,sunColor:10139880,sunGlow:5403560,sunElevationDeg:-18,sunAzimuthDeg:25,sunIntensity:.35,ambientSky:4547478,ambientGround:1977418,ambientIntensity:.75,cloudLit:8230852,cloudShadow:2834022,cloudRim:11125739,starOpacity:.95,moonOpacity:.92,lanternGlow:1},{t:.16,zenith:5077416,midSky:9548750,horizon:16042665,lowerHaze:15388862,sunColor:16770232,sunGlow:16233085,sunElevationDeg:13,sunAzimuthDeg:72,sunIntensity:1.35,ambientSky:12441067,ambientGround:14267290,ambientIntensity:.95,cloudLit:16774374,cloudShadow:10466252,cloudRim:16766888,starOpacity:.06,moonOpacity:.1,lanternGlow:.32},{t:.38,zenith:3108019,midSky:7055067,horizon:14216186,lowerHaze:13624565,sunColor:16775920,sunGlow:16772296,sunElevationDeg:46,sunAzimuthDeg:140,sunIntensity:1.65,ambientSky:14084603,ambientGround:11257054,ambientIntensity:1.08,cloudLit:16777215,cloudShadow:10993884,cloudRim:16776695,starOpacity:0,moonOpacity:0,lanternGlow:.08},{t:.63,zenith:3892121,midSky:9084347,horizon:16037503,lowerHaze:15051394,sunColor:16766095,sunGlow:16093016,sunElevationDeg:11,sunAzimuthDeg:235,sunIntensity:1.48,ambientSky:13094886,ambientGround:14064244,ambientIntensity:.98,cloudLit:16771532,cloudShadow:9147832,cloudRim:16760696,starOpacity:.04,moonOpacity:.08,lanternGlow:.45},{t:.77,zenith:1977176,midSky:6049666,horizon:14713718,lowerHaze:10183289,sunColor:16753780,sunGlow:14247526,sunElevationDeg:1.5,sunAzimuthDeg:272,sunIntensity:.85,ambientSky:8879016,ambientGround:8148072,ambientIntensity:.86,cloudLit:16103582,cloudShadow:5196664,cloudRim:16751990,starOpacity:.48,moonOpacity:.55,lanternGlow:.88},{t:.93,zenith:857904,midSky:1583695,horizon:2769003,lowerHaze:2110037,sunColor:10337256,sunGlow:5601197,sunElevationDeg:-15,sunAzimuthDeg:325,sunIntensity:.38,ambientSky:4810651,ambientGround:2175055,ambientIntensity:.76,cloudLit:8559817,cloudShadow:2900072,cloudRim:11586032,starOpacity:.94,moonOpacity:.9,lanternGlow:1}],Vc=new ct,Wc=new ct;function on(r,t,e,n){Vc.setHex(t),Wc.setHex(e),r.copy(Vc).lerp(Wc,n)}function V_(){return{time:.63,zenith:new ct,midSky:new ct,horizon:new ct,lowerHaze:new ct,sunColor:new ct,sunGlow:new ct,sunDirection:new E(0,.3,-1),sunIntensity:1.4,ambientSky:new ct,ambientGround:new ct,ambientIntensity:1,cloudLit:new ct,cloudShadow:new ct,cloudRim:new ct,starOpacity:0,moonOpacity:0,lanternGlow:.4}}function Xc(r,t){const e=(r%1+1)%1;t.time=e;let n=Di.length-1,i=0;for(let v=0;v<Di.length;v++)e>=Di[v].t&&(n=v,i=(v+1)%Di.length);const s=Di[n],o=Di[i],a=i===0?1-s.t+o.t:o.t-s.t,l=e>=s.t?e-s.t:1-s.t+e,c=a>0?Et(l/a,0,1):0,h=c*c*(3-2*c);on(t.zenith,s.zenith,o.zenith,h),on(t.midSky,s.midSky,o.midSky,h),on(t.horizon,s.horizon,o.horizon,h),on(t.lowerHaze,s.lowerHaze,o.lowerHaze,h),on(t.sunColor,s.sunColor,o.sunColor,h),on(t.sunGlow,s.sunGlow,o.sunGlow,h),on(t.ambientSky,s.ambientSky,o.ambientSky,h),on(t.ambientGround,s.ambientGround,o.ambientGround,h),on(t.cloudLit,s.cloudLit,o.cloudLit,h),on(t.cloudShadow,s.cloudShadow,o.cloudShadow,h),on(t.cloudRim,s.cloudRim,o.cloudRim,h);const u=pe(s.sunElevationDeg,o.sunElevationDeg,h);let d=s.sunAzimuthDeg,f=o.sunAzimuthDeg;f-d>180&&(d+=360),d-f>180&&(f+=360);const g=pe(d,f,h),_=Xn.degToRad(Math.max(u,16*t.moonOpacity)),m=Xn.degToRad(g),p=Xn.degToRad(u);return t.sunDirection.set(Math.cos(p)*Math.cos(m),Math.sin(p),Math.cos(p)*Math.sin(m)).normalize(),u<4&&new E(-Math.cos(_)*Math.cos(m),Math.sin(Xn.degToRad(26)),-Math.cos(_)*Math.sin(m)).normalize(),t.sunIntensity=pe(s.sunIntensity,o.sunIntensity,h),t.ambientIntensity=pe(s.ambientIntensity,o.ambientIntensity,h),t.starOpacity=pe(s.starOpacity,o.starOpacity,h),t.moonOpacity=pe(s.moonOpacity,o.moonOpacity,h),t.lanternGlow=pe(s.lanternGlow,o.lanternGlow,h),t}const Yc="cloudcruiser.logbook.v1";function W_(){return{shipName:"S.S. Daydream",paletteId:Pn[0].id,skyMood:"cycle",compassVisible:!1,zenMode:!1,soundEnabled:!0,soundVolume:.6,pinnedHavenId:null,visitedHavens:{},cookedDishes:[],dishesCookedCount:0,totalMetersCruised:0,breezesCaught:0,sungatePasses:0}}function X_(r){const t=(r%1+1)%1;return t<.1||t>=.86?"Night":t<.25?"Dawn":t<.52?"Day":t<.71?"Gold":"Dusk"}class Y_{state;listeners=new Set;storage;distanceFlushCounter=0;constructor(t){if(t!==void 0)this.storage=t;else if(typeof window<"u")try{this.storage=window.localStorage}catch{this.storage=null}else this.storage=null;this.state=this.load()}load(){const t=W_();if(!this.storage)return t;try{const e=this.storage.getItem(Yc);if(!e)return t;const n=JSON.parse(e);if(!n||typeof n!="object"||Array.isArray(n))return t;const i=new Set(Pn.map(c=>c.id)),s=new Set(Ur.map(c=>c.id)),o={};if(n.visitedHavens&&typeof n.visitedHavens=="object"&&!Array.isArray(n.visitedHavens)){for(const[c,h]of Object.entries(n.visitedHavens))if(h&&typeof h=="object"&&!Array.isArray(h)){const u=h;o[c]={firstVisitedIso:typeof u.firstVisitedIso=="string"?u.firstVisitedIso:new Date(0).toISOString(),skyTimeLabel:typeof u.skyTimeLabel=="string"?u.skyTimeLabel:"Day",visits:typeof u.visits=="number"&&Number.isFinite(u.visits)&&u.visits>=1?Math.floor(u.visits):1}}}const a=[];if(Array.isArray(n.cookedDishes))for(const c of n.cookedDishes){if(!c||typeof c!="object"||Array.isArray(c))continue;const h=c,u=Array.isArray(h.colors)?h.colors.filter(g=>typeof g=="string"&&g.length>0):[];if(u.length===0)continue;const d=Array.isArray(h.ingredients)?h.ingredients.filter(g=>typeof g=="string"):[],f=typeof h.stars=="number"&&Number.isFinite(h.stars)?Math.min(3,Math.max(1,Math.round(h.stars))):2;a.push({ingredients:d,colors:u,stars:f})}const l=(c,h)=>typeof c=="number"&&Number.isFinite(c)&&c>=0?c:h;return{shipName:typeof n.shipName=="string"&&n.shipName.trim().length>0?n.shipName:t.shipName,paletteId:typeof n.paletteId=="string"&&i.has(n.paletteId)?n.paletteId:t.paletteId,skyMood:typeof n.skyMood=="string"&&s.has(n.skyMood)?n.skyMood:t.skyMood,compassVisible:typeof n.compassVisible=="boolean"?n.compassVisible:t.compassVisible,zenMode:typeof n.zenMode=="boolean"?n.zenMode:t.zenMode,soundEnabled:typeof n.soundEnabled=="boolean"?n.soundEnabled:t.soundEnabled,soundVolume:typeof n.soundVolume=="number"&&Number.isFinite(n.soundVolume)?Math.min(1,Math.max(0,n.soundVolume)):t.soundVolume,pinnedHavenId:typeof n.pinnedHavenId=="string"?n.pinnedHavenId:null,visitedHavens:o,cookedDishes:a.slice(0,12),dishesCookedCount:Math.max(a.length,Math.floor(l(n.dishesCookedCount,0))),totalMetersCruised:l(n.totalMetersCruised,0),breezesCaught:Math.floor(l(n.breezesCaught,0)),sungatePasses:Math.floor(l(n.sungatePasses,0))}}catch{return t}}persist(){if(this.storage)try{this.storage.setItem(Yc,JSON.stringify(this.state))}catch{}}emit(){for(const t of this.listeners)t(this.state)}getState(){return this.state}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getVisitedSet(){return new Set(Object.keys(this.state.visitedHavens))}getStampCount(){return Object.keys(this.state.visitedHavens).length}getSkyMiles(){return this.state.totalMetersCruised/1e3}recordDistance(t){t>0&&(this.state.totalMetersCruised+=t,this.distanceFlushCounter+=t,this.distanceFlushCounter>=120&&(this.distanceFlushCounter=0,this.persist()))}recordHavenVisit(t,e){const n=this.state.visitedHavens[t];return n?(n.visits+=1,this.persist(),this.emit(),{firstVisit:!1,totalStamps:this.getStampCount()}):(this.state.visitedHavens[t]={firstVisitedIso:new Date().toISOString(),skyTimeLabel:X_(e),visits:1},this.state.pinnedHavenId===t&&(this.state.pinnedHavenId=null),this.persist(),this.emit(),{firstVisit:!0,totalStamps:this.getStampCount()})}recordCookedDish(t){this.state.dishesCookedCount+=1,this.state.cookedDishes=[t,...this.state.cookedDishes].slice(0,6),this.persist(),this.emit()}recordBreezeCaught(){this.state.breezesCaught+=1,this.persist(),this.emit()}recordSungatePass(){this.state.sungatePasses+=1,this.persist(),this.emit()}setShipName(t){const e=t.trim().slice(0,32);this.state.shipName=e.length>0?e:"S.S. Daydream",this.persist(),this.emit()}setPaletteId(t){const e=Pn.find(n=>n.id===t);return!e||this.getStampCount()<e.unlockStamps?!1:(this.state.paletteId=e.id,this.persist(),this.emit(),!0)}setSkyMood(t){this.state.skyMood=t,this.persist(),this.emit()}setCompassVisible(t){this.state.compassVisible=t,this.persist(),this.emit()}setZenMode(t){this.state.zenMode=t,this.persist(),this.emit()}setSoundEnabled(t){this.state.soundEnabled=t,this.persist(),this.emit()}setSoundVolume(t){this.state.soundVolume=Math.max(0,Math.min(1,t)),this.persist(),this.emit()}setPinnedHaven(t){this.state.pinnedHavenId=t,t!==null&&(this.state.compassVisible=!0),this.persist(),this.emit()}resetVoyageProgress(){this.state.visitedHavens={},this.state.cookedDishes=[],this.state.dishesCookedCount=0,this.state.totalMetersCruised=0,this.state.breezesCaught=0,this.state.sungatePasses=0,this.state.pinnedHavenId=null,Pn.find(t=>t.id===this.state.paletteId)?.unlockStamps&&(this.state.paletteId=Pn[0].id),this.persist(),this.emit()}}function je(r,t,e,n){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+i*(1-Math.exp(-e*n))}class q_{constructor(t,e,n,i){this.harryActor=e,this.bowlActor=n,this.collider=i;const s=this.collider?.probeGround(this.catPos.x,this.catPos.z,6,10);s&&(this.catPos.y=s.y);const o=this.collider?.probeGround(this.bowlPos.x,this.bowlPos.z,6,10);o&&(this.bowlPos.y=o.y),e&&(e.root.userData.catRole="harry",e.root.scale.setScalar(.62),e.root.position.copy(this.catPos),e.root.rotation.y=this.catYaw,e.startIdle("idle")),n&&(n.root.userData.catRole="harry-dry-bowl",n.root.scale.setScalar(.68),n.root.position.copy(this.bowlPos),n.root.rotation.y=-.65,n.startIdle("idle"))}state="idle-greet";catPos=new E(-.8,1.6,13);bowlPos=new E(6.25,1.6,7.55);waypoints=[[1.4,11.3],[3.6,9.6],[5.35,8.22]];waypointIndex=0;catYaw=.2;activeLoopClip="idle";eatTimer=0;chirpCooldown=0;setLoop(t,e=1){!this.harryActor||this.activeLoopClip===t||(this.activeLoopClip=t,this.harryActor.startIdle(t,e))}interact(t){return this.state==="idle-greet"?(this.state="leading-to-bowl",this.waypointIndex=0,t?.("harry-chirp"),"started-leading"):this.state==="leading-to-bowl"||this.state==="waiting-follow"?(this.state="leading-to-bowl",t?.("harry-chirp"),"nudged-forward"):(this.state="eating-with-pets",this.eatTimer=4.8,this.setLoop("eat",1),this.bowlActor?.triggerOneShot("eat"),t?.("harry-crunch-purr"),"petting-while-eating")}triggerBalloonStartle(){this.state!=="eating-with-pets"&&this.harryActor?.triggerOneShot("action")}update(t,e,n){const i=Et(t,.001,.1);this.chirpCooldown>0&&(this.chirpCooldown-=i);const s=e?Math.hypot(e.x-this.catPos.x,e.z-this.catPos.z):null;if(this.state==="idle-greet"){if(this.setLoop("idle",1),e){const o=Math.atan2(e.x-this.catPos.x,e.z-this.catPos.z);this.catYaw=je(this.catYaw,o,5,i),s!==null&&s<6.4&&(this.state="leading-to-bowl",this.waypointIndex=0,n?.("harry-chirp"),this.chirpCooldown=3.2)}}else if(this.state==="leading-to-bowl"||this.state==="waiting-follow"){const o=this.waypoints[Math.min(this.waypointIndex,this.waypoints.length-1)],a=o[0]-this.catPos.x,l=o[1]-this.catPos.z,c=Math.hypot(a,l),h=s!==null&&s>4.25,u=s===null||s<3.55;if(this.state==="leading-to-bowl"&&h?this.state="waiting-follow":this.state==="waiting-follow"&&u&&(this.state="leading-to-bowl"),this.state==="waiting-follow"){this.setLoop("beckon",1);const d=e?Math.atan2(e.x-this.catPos.x,e.z-this.catPos.z)+.28:Math.atan2(a,l);this.catYaw=je(this.catYaw,d,7,i),this.chirpCooldown<=0&&(n?.("harry-chirp"),this.chirpCooldown=3.8)}else{this.setLoop("walk",1.25);const f=Math.min(c,(s===null?3.1:2.35)*i);c>.05&&(this.catPos.x+=a/c*f,this.catPos.z+=l/c*f,this.catYaw=je(this.catYaw,Math.atan2(a,l),9,i)),c<=.22&&(this.waypointIndex<this.waypoints.length-1?this.waypointIndex++:(this.state="at-bowl-waiting-for-pets",n?.("harry-chirp")))}}else if(this.state==="at-bowl-waiting-for-pets"){this.setLoop("beckon",.92);const o=Math.atan2(this.bowlPos.x-this.catPos.x,this.bowlPos.z-this.catPos.z);this.catYaw=je(this.catYaw,o,6,i)}else if(this.state==="eating-with-pets"){this.setLoop("eat",1);const o=Math.atan2(this.bowlPos.x-this.catPos.x,this.bowlPos.z-this.catPos.z);this.catYaw=je(this.catYaw,o,8,i),this.eatTimer-=i,this.eatTimer<=0&&(this.state="at-bowl-waiting-for-pets")}if(this.collider){const o=this.collider.probeGround(this.catPos.x,this.catPos.z,this.catPos.y+1.8,4.5);o&&(this.catPos.y=ae(this.catPos.y,o.y,16,i))}this.harryActor&&(this.harryActor.root.position.copy(this.catPos),this.harryActor.root.rotation.y=this.catYaw)}}class Z_{constructor(t,e,n,i){this.gioActor=e,this.stationActor=n,this.collider=i;const s=this.collider?.probeGround(this.catPos.x,this.catPos.z,6,10);s&&(this.catPos.y=s.y);const o=this.collider?.probeGround(this.stationPos.x,this.stationPos.z,6,10);o&&(this.stationPos.y=o.y),e&&(e.root.userData.catRole="gio",e.root.scale.setScalar(.62),e.root.position.copy(this.catPos),e.root.rotation.y=this.catYaw,e.startIdle("idle")),n&&(n.root.userData.catRole="gio-station",n.root.scale.setScalar(.72),n.root.position.copy(this.stationPos),n.root.rotation.y=this.stationYaw,n.startIdle("idle"))}state="idle-courtyard";catPos=new E(-1.1,1.1,12.6);stationPos=new E(3.15,1.24,10.65);stationYaw=-.32;wetFoodServed=!1;catYaw=.15;activeLoopClip="idle";stateTimer=0;rubAngle=0;setLoop(t,e=1){!this.gioActor||this.activeLoopClip===t||(this.activeLoopClip=t,this.gioActor.startIdle(t,e))}interactWithGio(t){this.state==="idle-courtyard"?(this.state="approaching-legs",t?.("gio-purr-rub")):this.state==="rubbing-legs"?(this.state="leading-to-station",t?.("gio-purr-rub")):this.state==="demanding-wet-food"?this.serveWetFood(t):this.state==="feasting-wet-food"&&(this.stateTimer=5.5,t?.("gio-wet-feast"))}tryDryFood(t){this.state="snubbing-dry-food",this.stateTimer=1.9,this.gioActor?.triggerOneShot("snub"),this.stationActor?.triggerOneShot("snub"),t?.("gio-snub-dry")}serveWetFood(t){const e=!this.wetFoodServed;this.wetFoodServed=!0,this.state="feasting-wet-food",this.stateTimer=7,this.stationActor&&(this.stationActor.startIdle("served"),e&&this.stationActor.triggerOneShot("action",0,1.55)),t?.(e?"gio-wet-can-pop":"gio-wet-feast")}classifyStationClickWorldPoint(t){if(!this.stationActor)return"wet";this.stationActor.root.updateMatrixWorld(!0);const e=t.clone();return this.stationActor.root.worldToLocal(e),e.x<-.06?"dry":"wet"}triggerDeafSlowBlink(){this.state==="idle-courtyard"&&this.gioActor?.triggerOneShot("action")}update(t,e,n){const i=Et(t,.001,.1),s=this.stationPos.x-.15,o=this.stationPos.z-.85,a=e?Math.hypot(e.x-this.catPos.x,e.z-this.catPos.z):null;if(this.state==="idle-courtyard")this.setLoop("idle",1),e&&a!==null&&a<8.5&&(this.state="approaching-legs",n?.("gio-purr-rub"));else if(this.state==="approaching-legs")if(!e)this.state="leading-to-station";else{const l=e.x-this.catPos.x,c=e.z-this.catPos.z,h=Math.hypot(l,c);if(h<=1.05)this.state="rubbing-legs",this.stateTimer=2.75,this.rubAngle=Math.atan2(this.catPos.x-e.x,this.catPos.z-e.z),n?.("gio-purr-rub");else{this.setLoop("walk",1.18);const u=Math.min(h-.9,2.55*i);this.catPos.x+=l/h*u,this.catPos.z+=c/h*u,this.catYaw=je(this.catYaw,Math.atan2(l,c),9,i)}}else if(this.state==="rubbing-legs"){if(this.setLoop("rub",1.1),this.stateTimer-=i,e){this.rubAngle+=i*2.15;const l=.78+.14*Math.sin(this.rubAngle*2),c=e.x+Math.sin(this.rubAngle)*l,h=e.z+Math.cos(this.rubAngle)*l,u=c-this.catPos.x,d=h-this.catPos.z;if(this.catPos.x=ae(this.catPos.x,c,8,i),this.catPos.z=ae(this.catPos.z,h,8,i),Math.hypot(u,d)>.01){const f=Math.atan2(Math.cos(this.rubAngle),-Math.sin(this.rubAngle));this.catYaw=je(this.catYaw,f,10,i)}}this.stateTimer<=0&&(this.state="leading-to-station")}else if(this.state==="leading-to-station"){const l=s-this.catPos.x,c=o-this.catPos.z,h=Math.hypot(l,c);if(h<=.2)this.state="demanding-wet-food";else{this.setLoop("walk",1.18);const u=Math.min(h,2.55*i);this.catPos.x+=l/h*u,this.catPos.z+=c/h*u,this.catYaw=je(this.catYaw,Math.atan2(l,c),9,i)}}else if(this.state==="demanding-wet-food"){this.setLoop("idle",1.05);const l=e?e.x:this.stationPos.x+.35,c=e?e.z:this.stationPos.z+1.5;this.catYaw=je(this.catYaw,Math.atan2(l-this.catPos.x,c-this.catPos.z),6,i)}else if(this.state==="snubbing-dry-food"){this.stateTimer-=i;const l=this.stationPos.x-Math.cos(this.stationYaw)*.5,c=this.stationPos.z+Math.sin(this.stationYaw)*.5;this.catYaw=je(this.catYaw,Math.atan2(l-this.catPos.x,c-this.catPos.z),8,i),this.stateTimer<=0&&(this.state=e?"approaching-legs":"demanding-wet-food")}else if(this.state==="feasting-wet-food"){const l=Math.cos(this.stationYaw)*.22-Math.sin(this.stationYaw)*.86,c=-Math.sin(this.stationYaw)*.22-Math.cos(this.stationYaw)*.86,h=this.stationPos.x+l,u=this.stationPos.z+c,d=h-this.catPos.x,f=u-this.catPos.z,g=Math.hypot(d,f);if(g>.24){this.setLoop("walk",1.35);const _=Math.min(g,3.4*i);this.catPos.x+=d/g*_,this.catPos.z+=f/g*_,this.catYaw=je(this.catYaw,Math.atan2(d,f),10,i)}else this.setLoop("eat",1),this.catPos.x=ae(this.catPos.x,h,8,i),this.catPos.z=ae(this.catPos.z,u,8,i),this.catYaw=je(this.catYaw,this.stationYaw,9,i);this.stateTimer-=i,this.stateTimer<=0&&(this.state="demanding-wet-food")}if(this.collider){const l=this.collider.probeGround(this.catPos.x,this.catPos.z,this.catPos.y+1.8,4.5);l&&(this.catPos.y=ae(this.catPos.y,l.y,16,i))}this.gioActor&&(this.gioActor.root.position.copy(this.catPos),this.gioActor.root.rotation.y=this.catYaw)}}const En=[{id:"nimbus-lighthouse",name:"Nimbus Lighthouse",glbKey:"haven_lighthouse",x:65,y:235,z:-340,arrivalRadius:125,interactRadius:135,clearRadius:135,accentHex:"#c85543",activityKind:"penny",stampSvgPaths:'<path d="M26 48 L29 20 L35 20 L38 48 Z" fill="currentColor"/><rect x="28" y="14" width="8" height="6" rx="1" fill="currentColor" opacity="0.75"/><path d="M32 11 L37 14 L27 14 Z" fill="currentColor"/><path d="M36 17 L52 12 L52 22 Z" fill="currentColor" opacity="0.32"/>'},{id:"kettle-teahouse",name:"Kettle & Cloud Sky Kitchen",glbKey:"haven_kitchen",x:-820,y:212,z:-620,arrivalRadius:135,interactRadius:145,clearRadius:135,accentHex:"#c97b4b",activityKind:"kitchen",hasSkyKitchen:!0,stampSvgPaths:'<path d="M18 33 Q32 46 46 33 Z" fill="currentColor"/><line x1="45" y1="34" x2="54" y2="30" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M26 26 Q24 19 28 14 M34 27 Q32 20 36 15" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>'},{id:"zephyr-windmills",name:"Zephyr Windmills",glbKey:"haven_windmills",x:960,y:275,z:-880,arrivalRadius:135,interactRadius:145,clearRadius:145,accentHex:"#fa9549",activityKind:"satisfactory",stampSvgPaths:'<path d="M27 48 L29 28 L35 28 L37 48 Z" fill="currentColor" opacity="0.85"/><g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="32" y1="28" x2="20" y2="16"/><line x1="32" y1="28" x2="44" y2="40"/><line x1="32" y1="28" x2="44" y2="16"/><line x1="32" y1="28" x2="20" y2="40"/></g>'},{id:"sungate-arch",name:"The Sungate Arch",glbKey:"haven_sungate",x:140,y:252,z:-1680,arrivalRadius:145,interactRadius:160,clearRadius:165,accentHex:"#d49448",activityKind:"sungate",stampSvgPaths:'<path d="M14 48 C14 18 50 18 50 48 L42 48 C42 28 22 28 22 48 Z" fill="currentColor"/><circle cx="32" cy="31" r="2.6" fill="currentColor" opacity="0.85"/>'},{id:"aurelia-observatory",name:"Aurelia Observatory",glbKey:"haven_observatory",x:-1480,y:425,z:-1720,arrivalRadius:135,interactRadius:145,clearRadius:140,accentHex:"#4a739e",activityKind:"observatory",stampSvgPaths:'<path d="M20 36 A12 12 0 0 1 44 36 Z" fill="currentColor"/><rect x="19" y="36" width="26" height="10" rx="1" fill="currentColor" opacity="0.8"/><line x1="36" y1="26" x2="47" y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'},{id:"bellweather-spire",name:"Bellweather Spire",glbKey:"haven_spire",x:1560,y:305,z:180,arrivalRadius:130,interactRadius:145,clearRadius:135,accentHex:"#6c6896",activityKind:"bell-gio",stampSvgPaths:'<path d="M26 48 L27 24 L32 13 L37 24 L38 48 Z" fill="currentColor"/><circle cx="32" cy="29" r="3" fill="#fff" opacity="0.75"/><path d="M32 13 L41 15 L32 17" fill="currentColor"/>'},{id:"festival-mooring",name:"Festival Mooring",glbKey:"haven_festival",x:860,y:338,z:1340,arrivalRadius:145,interactRadius:155,clearRadius:150,accentHex:"#d46853",activityKind:"balloons-harry",stampSvgPaths:'<circle cx="26" cy="25" r="9" fill="currentColor"/><rect x="24" y="36" width="4" height="3" fill="currentColor"/><circle cx="41" cy="30" r="6.5" fill="currentColor" opacity="0.72"/><rect x="39.5" y="38" width="3" height="2.5" fill="currentColor" opacity="0.72"/>'},{id:"lantern-archipelago",name:"Lantern Archipelago",glbKey:"haven_archipelago",x:-340,y:182,z:1620,arrivalRadius:140,interactRadius:150,clearRadius:145,accentHex:"#d99e46",activityKind:"hearthstone",stampSvgPaths:'<ellipse cx="23" cy="34" rx="10" ry="4" fill="currentColor"/><ellipse cx="42" cy="28" rx="9" ry="3.5" fill="currentColor" opacity="0.8"/><path d="M25 36 Q26 45 24 50 M29 36 Q30 44 29 49" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'},{id:"solstice-conservatory",name:"Solstice Conservatory",glbKey:"haven_conservatory",x:-1680,y:258,z:760,arrivalRadius:145,interactRadius:160,clearRadius:155,accentHex:"#4f8a7b",activityKind:"tennis",stampSvgPaths:'<path d="M16 42 Q16 20 32 18 Q48 20 48 42 Z" fill="none" stroke="currentColor" stroke-width="2.6"/><line x1="32" y1="18" x2="32" y2="42" stroke="currentColor" stroke-width="2"/><line x1="18" y1="32" x2="46" y2="32" stroke="currentColor" stroke-width="2"/><rect x="14" y="42" width="36" height="4" rx="1" fill="currentColor"/>'},{id:"starlight-relay",name:"Starlight Relay",glbKey:"haven_relay",x:1880,y:480,z:-1980,arrivalRadius:135,interactRadius:145,clearRadius:135,accentHex:"#8a5d7d",activityKind:"hyrax-awawa",stampSvgPaths:'<path d="M25 48 L32 14 L39 48" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="27" y1="36" x2="37" y2="36" stroke="currentColor" stroke-width="2"/><line x1="29" y1="26" x2="35" y2="26" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="13" r="2.8" fill="currentColor"/>'}],K_=[[.3,4.1,.9,-.03],[-3.8,3.6,.96,.24],[2.3,4,.96,-.16],[-3.2,.6,.96,.22],[2.8,.5,.96,-.2],[-1.3,-1.5,1.04,.08],[1,-1.5,1.02,-.07],[-1.65,4,.9,.11],[4.3,-.5,.95,-.28]];class j_{group=new Te;obstacles=[];exclusions=[];instances=[];prevInsideRegion=new Set;prevBellProximity=!1;prevArchRelZ=null;constructor(t){for(const e of En){this.exclusions.push({x:e.x,y:e.y,z:e.z,radius:e.clearRadius}),this.registerObstaclesForHaven(e);const n=this.buildHavenInstance(e,t);n.group.userData.havenId=e.id,this.group.add(n.group),this.instances.push(n)}}getGioBehavior(){return this.instances.find(t=>t.def.id==="bellweather-spire")?.gioBehavior??null}getHarryBehavior(){return this.instances.find(t=>t.def.id==="festival-mooring")?.harryBehavior??null}getHavenCollider(t){return this.instances.find(e=>e.def.id===t)?.collider??null}registerObstaclesForHaven(t){switch(t.id){case"nimbus-lighthouse":this.obstacles.push({x:t.x,y:t.y+2,z:t.z,radius:39,halfHeight:48});break;case"kettle-teahouse":this.obstacles.push({x:t.x,y:t.y+6,z:t.z,radius:42,halfHeight:34});break;case"zephyr-windmills":this.obstacles.push({x:t.x,y:t.y+10,z:t.z,radius:52,halfHeight:38});break;case"sungate-arch":this.obstacles.push({x:t.x-66,y:t.y-12,z:t.z,radius:28,halfHeight:66},{x:t.x+66,y:t.y-12,z:t.z,radius:28,halfHeight:66},{x:t.x,y:t.y+45,z:t.z,radius:42,halfWidthX:95,halfHeight:20.5,halfDepthZ:42});break;case"aurelia-observatory":this.obstacles.push({x:t.x,y:t.y+10,z:t.z,radius:40,halfHeight:38});break;case"bellweather-spire":this.obstacles.push({x:t.x,y:t.y+16,z:t.z,radius:34,halfHeight:46});break;case"festival-mooring":this.obstacles.push({x:t.x,y:t.y+18,z:t.z,radius:50,halfHeight:45});break;case"lantern-archipelago":this.obstacles.push({x:t.x,y:t.y+4,z:t.z,radius:46,halfHeight:32});break;case"solstice-conservatory":this.obstacles.push({x:t.x+12,y:t.y+8,z:t.z,radius:50,halfHeight:34});break;case"starlight-relay":this.obstacles.push({x:t.x,y:t.y+15,z:t.z,radius:35,halfHeight:46});break}}buildHavenInstance(t,e){const n=new Te,i=[],s=[],o=(m,p,v,x=16761976,y=3.4,P=120)=>{const T=new Ss(x,y*.4,P,1.5);T.position.set(m,p,v),n.add(T),s.push({light:T,maxIntensity:y})},a=e?.spawnActor(t.glbKey)??null;a&&(a.startIdle("idle"),n.add(a.root),i.push(a));const l=new gs(a?.root??null);let c=0;const h=[];let u,d;switch(t.id){case"nimbus-lighthouse":{o(0,29,0,16767374,4,130);const m=e?.spawnActor("penny");if(m){m.root.userData.critterActor=!0,m.root.scale.setScalar(.75);const p=l.probeGround(5.5,14.5,4.5,7)?.y??1.1;m.root.position.set(5.5,p,14.5),m.startIdle("idle"),n.add(m.root),i.push(m),h.push(m)}break}case"kettle-teahouse":{o(10,8,0,16757611,3.6,115);const m=e?.spawnActor("gumbo_chef");if(m){m.root.userData.critterActor=!0;const p=19.6,v=2.1,x=l.probeGround(p,v,5,8)?.y??1.55;m.root.position.set(p,x,v),m.root.rotation.y=-.36,m.startIdle("idle"),n.add(m.root),i.push(m),h.push(m)}break}case"zephyr-windmills":{o(0,14,4,16765580,3,110);break}case"sungate-arch":{o(0,34,0,16764032,3.8,140);break}case"aurelia-observatory":{o(0,14,0,16766873,3,110);break}case"bellweather-spire":{o(0,27,0,16766870,3.2,110);const m=e?.spawnActor("gio")??null,p=e?.spawnActor("gio_food_station")??null;m&&(n.add(m.root),i.push(m)),p&&(n.add(p.root),i.push(p)),u=new Z_(n,m,p,l);break}case"festival-mooring":{o(0,22,0,16760430,3.4,120);const m=e?.spawnActor("harry")??null,p=e?.spawnActor("harry_dry_bowl")??null;m&&(n.add(m.root),i.push(m)),p&&(n.add(p.root),i.push(p)),d=new q_(n,m,p,l);break}case"lantern-archipelago":{o(-10,8,-4,16760683,3.4,115);const m=e?.spawnActor("cloud_tater"),p=e?.spawnActor("cloud_tater"),v=l.probeGround(-14.5,-3.1,4.5,6)?.y??1.15;m&&(m.root.userData.critterActor=!0,m.root.position.set(-14.5,v+1.05,-3.1),m.root.rotation.y=Math.PI,m.startIdle("idle",1,.2),n.add(m.root),i.push(m),h.push(m)),p&&(p.root.userData.critterActor=!0,p.root.position.set(-14.5,v+1.05,-11.5),p.startIdle("idle",1,.9),n.add(p.root),i.push(p),h.push(p));break}case"solstice-conservatory":{o(0,9,0,16770214,3,110);const m=e?.spawnActor("cloud_tater");m&&(m.root.userData.critterActor=!0,m.root.scale.setScalar(.56),m.root.position.set(32,3.95-.455*.56,-6.88),m.root.rotation.y=0,m.startIdle("idle",1,.15),n.add(m.root),i.push(m),h.push(m));const p=e?.spawnActor("cloud_tater");p&&(p.root.userData.critterActor=!0,p.root.scale.setScalar(.62),p.root.position.set(32,.43-.455*.62,6.25),p.root.rotation.y=Math.PI,p.startIdle("idle",1,.85),n.add(p.root),i.push(p),h.push(p));break}case"starlight-relay":{o(-4,8,4,16764032,2.8,100),K_.forEach(([m,p,v,x],y)=>{const P=e?.spawnActor("hyrax");if(P){P.root.userData.critterActor=!0;const T=1.5+m,C=10.5+p,L=l.probeGround(T,C,5.5,8)?.y??2;P.root.position.set(T,L,C),P.root.rotation.y=x,P.root.scale.setScalar(v),P.startIdle("idle",1,y*.28),n.add(P.root),i.push(P),h.push(P)}});break}}const f=(m=!1,p)=>{if(t.id==="bellweather-spire"&&u)return m?(u.interactWithGio(p),{catBehaviorHandledSound:!0}):(a?.triggerOneShot("action"),u.triggerDeafSlowBlink(),{});if(t.id==="festival-mooring"&&d)return m?(d.interact(p),{catBehaviorHandledSound:!0}):(a?.triggerOneShot("action"),d.triggerBalloonStartle(),{});if(a?.triggerOneShot("action"),t.id==="nimbus-lighthouse"){c++;const v=c%3===0,x=h[0];if(x){const y=v?"chomp":"cuddle";x.triggerOneShot(y)||x.triggerOneShot("action")}return{pennyChomped:v}}if(t.id==="starlight-relay")return h.forEach((v,x)=>{v.triggerOneShot("action",x*.055)||v.triggerOneShot("awawa",x*.055)}),{};for(const v of h)v.triggerOneShot("action")||v.triggerOneShot("celebrate");return{}},g=this.getHavenLandingPreset(t.id),_=l.probeStandableGround(g.offsetX,g.offsetZ,g.probeTopY??8.5,26)??l.probeGround(g.offsetX,g.offsetZ,g.probeTopY??8.5,26);if(_){const m=this.buildLandingZonePad(g.offsetX,_.y,g.offsetZ,g.lookYaw);n.add(m)}return{def:t,group:n,islandActor:a,collider:l,actors:i,pointLights:s,gioBehavior:u,harryBehavior:d,triggerActivity:f}}buildLandingZonePad(t,e,n,i){const s=new Te;s.name="Airship_Landing_Zone",s.position.set(t,e,n),s.rotation.y=i;const o=new ui({color:8211503,roughness:.68,metalness:.05}),a=new ui({color:4531735,roughness:.72,metalness:.05}),l=new ui({color:14460234,roughness:.32,metalness:.68}),c=new ui({color:16771240,emissive:new ct(16758861),emissiveIntensity:1.4,roughness:.25}),h=new se(new hi(1.58,1.72,.032,24),o);h.name="Mooring_Landing_Pad_Planks",h.position.y=.016,s.add(h);const u=new se(new Nr(1.18,1.28,32),l);u.name="Mooring_Landing_Pad_Ring",u.rotation.x=-Math.PI/2,u.position.y=.034,s.add(u);const d=new se(new Nr(1.52,1.62,32),l);d.name="Mooring_Landing_Pad_Rim",d.rotation.x=-Math.PI/2,d.position.y=.033,s.add(d);const f=new Ih;f.moveTo(0,.78),f.lineTo(.28,-.22),f.lineTo(0,-.04),f.lineTo(-.28,-.22),f.closePath();const g=new se(new Qa(f),l);g.name="Mooring_Landing_Pad_Arrow",g.rotation.x=-Math.PI/2,g.position.y=.035,s.add(g);for(const _ of[-1,1]){const m=new Te;m.position.set(_*1.86,0,.35),m.userData.landingZoneReboard=!0;const p=new se(new hi(.11,.14,.62,10),a);p.position.y=.31,m.add(p);const v=new se(new hi(.145,.145,.07,12),l);v.position.y=.56,m.add(v);const x=new se(new hi(.032,.032,.34,8),l);x.rotation.z=Math.PI/2,x.position.y=.56,m.add(x);const y=new se(new Br(.105,12,8),c);y.position.y=.7,m.add(y);const P=new se(new ja(.14,.09,10),l);P.position.y=.81,m.add(P),s.add(m)}return s}getHavenGroup(t){return this.instances.find(e=>e.def.id===t)?.group??null}getHavenLandingPreset(t){switch(t){case"nimbus-lighthouse":return{offsetX:-14,offsetZ:12,lookYaw:-1.11,lookPitch:.04,probeTopY:6.5};case"kettle-teahouse":return{offsetX:-7.8,offsetZ:17.2,lookYaw:-.35,lookPitch:.05,probeTopY:6.5};case"zephyr-windmills":return{offsetX:-28,offsetZ:14.5,lookYaw:-1.01,lookPitch:.05,probeTopY:6.5};case"sungate-arch":return{offsetX:-74.5,offsetZ:12.5,lookYaw:-1.4,lookPitch:.28,probeTopY:-12};case"aurelia-observatory":return{offsetX:0,offsetZ:20.2,lookYaw:0,lookPitch:.18,probeTopY:6.5};case"bellweather-spire":return{offsetX:-13.5,offsetZ:-11.5,lookYaw:-2.42,lookPitch:.14,probeTopY:6.5};case"festival-mooring":return{offsetX:0,offsetZ:-15.8,lookYaw:Math.PI,lookPitch:.02,probeTopY:6.5};case"lantern-archipelago":return{offsetX:25.5,offsetZ:-4.5,lookYaw:1.5,lookPitch:-.04,probeTopY:8.5};case"solstice-conservatory":return{offsetX:0,offsetZ:23.2,lookYaw:0,lookPitch:.08,probeTopY:6.5};case"starlight-relay":return{offsetX:-14.5,offsetZ:14.5,lookYaw:-.87,lookPitch:.06,probeTopY:6.5};default:return{offsetX:0,offsetZ:18,lookYaw:0,probeTopY:8.5}}}getNearestInteractiveHaven(t){let e=null,n=1/0;for(const i of this.instances){const{def:s}=i,{dist:o}=Qe(s.x,s.z,t.x,t.z),a=Math.abs(t.y-s.y),l=Math.hypot(o,a*1.15);l<=s.interactRadius&&l<n&&(n=l,e=s)}return e}triggerHavenActivity(t,e=!1,n){const i=this.instances.find(o=>o.def.id===t);if(!i)return null;const s=i.triggerActivity(e,n);return{haven:i.def,pennyChomped:s.pennyChomped,catBehaviorHandledSound:s.catBehaviorHandledSound}}getNearestOpaqueHitDistance(t){const e=t.intersectObjects(this.group.children,!0);for(const n of e){const i=n.object;if(!(!i.visible||(Array.isArray(i.material)?i.material:[i.material]).some(o=>o&&o.transparent&&(o.opacity??1)<.7)))return n.distance}return 1/0}raycastDetailedInteraction(t,e,n){const i=t.intersectObjects(this.group.children,!0);for(const s of i){if(s.distance>340)continue;let o=null,a=null,l=!1,c=!1,h=s.object;for(;h;)!a&&typeof h.userData?.catRole=="string"&&(a=h.userData.catRole),h.userData?.critterActor&&(l=!0),h.userData?.landingZoneReboard&&(c=!0),!o&&typeof h.userData?.havenId=="string"&&(o=h.userData?.havenId),h=h.parent;if(!o)continue;const u=this.instances.find(d=>d.def.id===o);if(u){if(c&&e===o)return{kind:"reboard-airship"};if(a==="gio"&&u.gioBehavior)return u.gioBehavior.interactWithGio(n),{kind:"cat-behavior-handled"};if(a==="gio-station"&&u.gioBehavior)return u.gioBehavior.classifyStationClickWorldPoint(s.point)==="dry"?u.gioBehavior.tryDryFood(n):u.gioBehavior.serveWetFood(n),{kind:"cat-behavior-handled"};if((a==="harry"||a==="harry-dry-bowl")&&u.harryBehavior)return u.harryBehavior.interact(n),{kind:"cat-behavior-handled"};if(e===o&&!l&&s.face){const d=s.object.name.replace(/_/g," ");if(!Kh.test(d)){const f=new Nt().getNormalMatrix(s.object.matrixWorld),g=s.face.normal.clone().applyMatrix3(f).normalize(),_=s.point.y-u.group.position.y,m=o==="zephyr-windmills"?6.2:4.2;if(g.y>=.46&&_<m)return{kind:"walk-ground",point:s.point}}}return o==="bellweather-spire"&&e==="bellweather-spire"?(u.islandActor?.triggerOneShot("action"),u.gioBehavior?.triggerDeafSlowBlink(),{kind:"landmark-only",havenId:"bellweather-spire"}):o==="festival-mooring"&&e==="festival-mooring"?(u.islandActor?.triggerOneShot("action"),u.harryBehavior?.triggerBalloonStartle(),{kind:"landmark-only",havenId:"festival-mooring"}):o==="nimbus-lighthouse"&&e==="nimbus-lighthouse"&&!l?(u.islandActor?.triggerOneShot("action"),{kind:"landmark-only",havenId:"nimbus-lighthouse"}):{kind:"haven-activity",haven:u.def}}}return null}checkDiscoveries(t,e){const n=[];for(const i of this.instances){const{def:s}=i,{dx:o,dz:a,dist:l}=Qe(s.x,s.z,t.x,t.z),c=t.y-s.y,h=Math.hypot(l,c*1.15),u=h<=s.arrivalRadius,d=this.prevInsideRegion.has(s.id);if(u&&!d?(this.prevInsideRegion.add(s.id),n.push({haven:s,firstVisit:!e.has(s.id)})):!u&&h>s.arrivalRadius+30&&this.prevInsideRegion.delete(s.id),s.id==="sungate-arch"&&(Math.abs(o)<38&&c>-24&&c<24.5&&Math.abs(a)<34?(this.prevArchRelZ!==null&&Math.sign(this.prevArchRelZ)!==0&&Math.sign(a)!==0&&Math.sign(this.prevArchRelZ)!==Math.sign(a)&&(i.triggerActivity(),n.push({haven:s,firstVisit:!1,archFlyThrough:!0})),this.prevArchRelZ=a):Math.abs(a)>45&&(this.prevArchRelZ=a)),s.id==="bellweather-spire"){const f=h<155;f&&!this.prevBellProximity?(this.prevBellProximity=!0,n.push({haven:s,firstVisit:!1,bellChime:!0})):!f&&h>195&&(this.prevBellProximity=!1)}}return n}update(t,e,n,i,s,o,a){for(const l of this.instances){const{dx:c,dz:h,dist:u}=Qe(i.x,i.z,l.def.x,l.def.z);l.group.position.set(i.x+c,l.def.y,i.z+h);const d=u<2220?1:Math.max(.001,1-(u-2220)/340);l.group.scale.setScalar(d);const f=u<2565;l.group.visible=f;for(const g of l.pointLights)g.light.intensity=g.maxIntensity*(.15+n.lanternGlow*.85);if(f&&u<1650){l.gioBehavior&&l.gioBehavior.update(t,s==="bellweather-spire"?o??null:null,a),l.harryBehavior&&l.harryBehavior.update(t,s==="festival-mooring"?o??null:null,a);for(const g of l.actors)g.update(t,n.lanternGlow)}}}}const Do=[{id:"dough",color:"#f5ead6",accent:"#fffaf0",svgIcon:'<ellipse cx="24" cy="27" rx="15" ry="10" fill="#f5ead6" stroke="#d8c5a5" stroke-width="1.5"/><circle cx="18" cy="24" r="3.5" fill="#fffaf0"/><circle cx="28" cy="23" r="4" fill="#fffaf0"/>'},{id:"garlic",color:"#efe3cf",accent:"#d4c0a1",svgIcon:'<path d="M24 9 C16 15 11 21 11 28 C11 35 16 38 24 38 C32 38 37 35 37 28 C37 21 32 15 24 9 Z" fill="#efe3cf"/><path d="M24 10 L24 38 M18 16 C16 24 17 32 20 37 M30 16 C32 24 31 32 28 37" stroke="#bfa98a" stroke-width="1.6" fill="none"/><path d="M24 9 L24 5" stroke="#8aa368" stroke-width="2.5" stroke-linecap="round"/>'},{id:"butter",color:"#f7c85c",accent:"#ffe599",svgIcon:'<rect x="10" y="18" width="26" height="14" rx="3" fill="#f7c85c" stroke="#d9a338" stroke-width="1.5"/><circle cx="30" cy="34" r="4.2" fill="#ffe599"/><circle cx="22" cy="35" r="2.8" fill="#ffe599"/>'},{id:"chili",color:"#e0533c",accent:"#ff9e44",svgIcon:'<path d="M13 34 C20 34 30 27 34 14 C27 17 16 23 13 34 Z" fill="#e0533c"/><path d="M34 14 L38 9" stroke="#6aa85b" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="18" r="2.4" fill="#ff9e44"/><circle cx="30" cy="32" r="2.2" fill="#ff9e44"/>'},{id:"cheddar",color:"#f0a83a",accent:"#c97e1e",svgIcon:'<polygon points="9,33 38,33 33,14" fill="#f0a83a" stroke="#cf8820" stroke-width="1.4"/><circle cx="21" cy="27" r="2.8" fill="#c97e1e"/><circle cx="30" cy="25" r="2.1" fill="#c97e1e"/><circle cx="26" cy="19" r="1.6" fill="#c97e1e"/>'},{id:"lemon",color:"#dff542",accent:"#ffffff",svgIcon:'<circle cx="24" cy="24" r="13" fill="#dff542" stroke="#bdd426" stroke-width="1.5"/><path d="M14 15 Q24 24 14 33 M34 15 Q24 24 34 33" stroke="#ffffff" stroke-width="2.2" fill="none"/>'},{id:"mushroom",color:"#b89674",accent:"#ede2d2",svgIcon:'<path d="M10 24 C10 12 38 12 38 24 Z" fill="#b89674"/><rect x="19" y="24" width="10" height="12" rx="3.5" fill="#ede2d2"/><circle cx="19" cy="18" r="2.2" fill="#d9c2a7"/><circle cx="29" cy="19" r="1.8" fill="#d9c2a7"/>'},{id:"anchovy",color:"#88b4cc",accent:"#d0e8f5",svgIcon:'<ellipse cx="22" cy="25" rx="12" ry="7" fill="#88b4cc"/><polygon points="33,25 41,18 41,32" fill="#88b4cc"/><circle cx="15" cy="23" r="3" fill="#fff"/><circle cx="14.2" cy="22.5" r="1.4" fill="#111"/><polygon points="12,29 14,25 16,30" fill="#fff"/>'}];function ko(r){const t=r==="ecstatic"?'cy="30"':'cy="34"',e=r==="ecstatic"?'cy="39"':'cy="36"',n=r==="ecstatic"?"0.95":"0.62";return`
    <svg viewBox="0 0 120 106" width="112" height="98" aria-hidden="true">
      ${r==="ecstatic"?`
      <path d="M16 24 L19 17 L22 24 L29 27 L22 30 L19 37 L16 30 L9 27 Z" fill="#ffd970"/>
      <path d="M101 20 L103 14 L105 20 L111 22 L105 24 L103 30 L101 24 L95 22 Z" fill="#ff8598"/>
    `:""}
      <ellipse cx="22" cy="54" rx="12" ry="7" fill="#fffaf0" opacity="0.85" transform="rotate(-22 22 54)"/>
      <ellipse cx="98" cy="54" rx="12" ry="7" fill="#fffaf0" opacity="0.85" transform="rotate(22 98 54)"/>
      <ellipse cx="60" cy="62" rx="37" ry="29" fill="#c9a77c"/>
      <ellipse cx="60" cy="68" rx="27" ry="19" fill="#f5ead6"/>
      <g ${r==="sizzling"?'transform="rotate(-6 60 20)"':""}>
        <circle cx="51" cy="19" r="10" fill="#ffffff"/>
        <circle cx="62" cy="16" r="12" fill="#ffffff"/>
        <circle cx="71" cy="20" r="9" fill="#ffffff"/>
        <rect x="46" y="24" width="29" height="8" rx="2" fill="#f2ece1"/>
      </g>
      <circle cx="43" cy="36" r="10.5" fill="#ffffff"/>
      <circle cx="40" ${t} r="4.2" fill="#181a20"/>
      <circle cx="78" cy="38" r="8.5" fill="#ffffff"/>
      <circle cx="81" ${e} r="3.6" fill="#181a20"/>
      <circle cx="31" cy="52" r="6" fill="#eb8888" opacity="${n}"/>
      <circle cx="89" cy="53" r="6" fill="#eb8888" opacity="${n}"/>
      <path d="M41 55 Q60 ${r==="ecstatic"?"67":"51"} 79 55" stroke="#241c18" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <polygon points="47,55 51,45 55,55" fill="#ffffff"/>
      <ellipse cx="69" cy="58" rx="5" ry="3.6" fill="#f08999"/>
      <circle cx="44" cy="91" r="6" fill="#b8956a"/>
      <circle cx="76" cy="91" r="6" fill="#b8956a"/>
    </svg>
  `}function jh(r,t){const e=r[0]??"#f5ead6",n=r[1]??"#f7c85c",i=r[2]??"#e0533c";let s="";for(let o=0;o<t;o++){const a=46+(o-(t-1)*.5)*22;s+=`<polygon points="${a},10 ${a+3},17 ${a+10},17 ${a+4.5},21.5 ${a+6.5},28.5 ${a},24 ${a-6.5},28.5 ${a-4.5},21.5 ${a-10},17 ${a-3},17" fill="#ffd86b"/>`}return`
    <svg viewBox="0 0 120 96" width="140" height="112" aria-hidden="true">
      ${s}
      <ellipse cx="60" cy="68" rx="48" ry="18" fill="#f7f1e6" stroke="#d9a84e" stroke-width="2.5"/>
      <ellipse cx="60" cy="66" rx="36" ry="12" fill="#ebe1cf"/>
      <ellipse cx="54" cy="61" rx="22" ry="11" fill="${e}"/>
      <ellipse cx="68" cy="62" rx="17" ry="9" fill="${n}"/>
      <circle cx="57" cy="56" r="7" fill="${i}"/>
      <circle cx="66" cy="58" r="5" fill="${i}" opacity="0.85"/>
      <circle cx="48" cy="59" r="4.5" fill="${n}"/>
      <path d="M46 45 Q43 37 48 31 M60 43 Q57 35 62 29 M74 46 Q71 38 76 32" stroke="#fff7e8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.75"/>
    </svg>
  `}function $_(r,t,e=0){const i=t>=.42&&t<=.74?3:(t>.74,2);return{ingredients:r.map(s=>s.id),colors:r.map(s=>s.color),stars:i}}class J_{constructor(t,e,n){this.store=e,this.callbacks=n,this.backdrop=document.createElement("div"),this.backdrop.className="kitchen-backdrop hidden",this.backdrop.id="kitchen-backdrop",t.appendChild(this.backdrop),this.backdrop.addEventListener("click",i=>{i.target===this.backdrop&&this.close()})}backdrop;selectedIds=[];phase="pick";sizzlePos=.15;sizzleDir=1;sweetSpotBonus=0;animId=null;lastTick=0;latestDish=null;isOpen(){return!this.backdrop.classList.contains("hidden")}open(){this.selectedIds=[],this.phase="pick",this.sweetSpotBonus=0,this.backdrop.classList.remove("hidden"),this.render()}close(){this.stopSizzleLoop(),this.backdrop.classList.add("hidden"),this.callbacks.onModalStateChange?.()}stopSizzleLoop(){this.animId!==null&&(cancelAnimationFrame(this.animId),this.animId=null)}startSizzleLoop(){this.stopSizzleLoop(),this.sizzlePos=.12,this.sizzleDir=1,this.lastTick=performance.now();const t=e=>{if(!this.isOpen()||this.phase!=="sizzle")return;const n=Math.min((e-this.lastTick)/1e3,.08);this.lastTick=e,this.sizzlePos+=this.sizzleDir*n*.72,this.sizzlePos>=.98?(this.sizzlePos=.98,this.sizzleDir=-1):this.sizzlePos<=.02&&(this.sizzlePos=.02,this.sizzleDir=1);const i=this.backdrop.querySelector("#sizzle-needle");i&&(i.style.left=`${(this.sizzlePos*100).toFixed(1)}%`),this.animId=requestAnimationFrame(t)};this.animId=requestAnimationFrame(t)}renderSkilletSlotsSvg(){return`
      <svg viewBox="0 0 265 104" width="250" height="98" aria-hidden="true">
        <!-- Copper skillet handle -->
        <rect x="202" y="47" width="56" height="12" rx="6" fill="#7c4b2e" stroke="#e2b05c" stroke-width="2"/>
        <!-- Copper skillet rim & dark seasoned cast-iron interior -->
        <ellipse cx="110" cy="55" rx="96" ry="40" fill="#c9733e" stroke="#e6a86a" stroke-width="3"/>
        <ellipse cx="110" cy="54" rx="86" ry="33" fill="#262124"/>
        ${[0,1,2].map(e=>{const n=this.selectedIds[e],i=Do.find(o=>o.id===n),s=62+e*48;return i?`<g transform="translate(${s-24} 30)">${i.svgIcon}</g>`:`<circle cx="${s}" cy="54" r="18" fill="rgba(0,0,0,0.22)" stroke="rgba(255,235,200,0.3)" stroke-width="1.8" stroke-dasharray="4 3"/>`}).join("")}
      </svg>
    `}render(){if(this.phase==="pick"){const t=Do.map(n=>`
          <button class="ing-tile${this.selectedIds.includes(n.id)?" picked":""}" data-ing="${n.id}" aria-label="${n.id}">
            <svg viewBox="0 0 48 48">${n.svgIcon}</svg>
          </button>
        `).join(""),e=this.selectedIds.length===3;this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Sky Kitchen">
          <div class="kitchen-top-visual">
            <div class="gumbo-avatar">${ko("eager")}</div>
            <div class="skillet-preview">${this.renderSkilletSlotsSvg()}</div>
            <button class="brass-icon-btn close-corner" id="kitchen-close-btn" aria-label="Close">
              <svg viewBox="0 0 24 24"><path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
            </button>
          </div>

          <div class="ing-icon-grid">${t}</div>

          <div class="kitchen-center-row">
            <button class="brass-action-disc ${e?"ready":"disabled"}" id="start-sizzle-btn" ${e?"":"disabled"} aria-label="Simmer">
              <svg viewBox="0 0 36 36" width="32" height="32">
                <path d="M18 6 C23 13 27 17 27 23 A9 9 0 1 1 9 23 C9 17 13 13 18 6 Z" fill="currentColor"/>
                <path d="M18 16 C20.5 19.5 22 21.5 22 24.5 A4 4 0 1 1 14 24.5 C14 21.5 15.5 19.5 18 16 Z" fill="#261b18"/>
              </svg>
            </button>
          </div>
        </div>
      `,this.backdrop.querySelector("#kitchen-close-btn").addEventListener("click",()=>this.close()),this.backdrop.querySelectorAll(".ing-tile").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.ing,s=this.selectedIds.indexOf(i);s!==-1?this.selectedIds.splice(s,1):this.selectedIds.length<3&&this.selectedIds.push(i),this.render()})}),this.backdrop.querySelector("#start-sizzle-btn").addEventListener("click",()=>{this.selectedIds.length===3&&(this.phase="sizzle",this.callbacks.onSizzleSound(),this.render(),this.startSizzleLoop())})}else if(this.phase==="sizzle"){const t=this.selectedIds.map(i=>Do.find(s=>s.id===i)),e=Math.max(30,42-this.sweetSpotBonus*6),n=Math.min(52,32+this.sweetSpotBonus*10);this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Sizzling">
          <div class="kitchen-top-visual">
            <div class="gumbo-avatar">${ko("sizzling")}</div>
            <div class="skillet-preview sizzling-pan">${this.renderSkilletSlotsSvg()}</div>
          </div>

          <div class="skillet-stage">
            <div class="sizzle-bar">
              <div class="sizzle-sweet" id="sizzle-sweet" style="left: ${e}%; width: ${n}%">
                <svg viewBox="0 0 24 24" width="18" height="18"><polygon points="12,2 15,9 22,9 16.5,13.5 18.5,21 12,16.5 5.5,21 7.5,13.5 2,9 9,9" fill="#fff6cc"/></svg>
              </div>
              <div class="sizzle-needle" id="sizzle-needle" style="left: 15%"></div>
            </div>
          </div>

          <div class="kitchen-center-row" style="gap: 18px;">
            <button class="brass-icon-btn large" id="baste-btn" aria-label="Baste Butter">
              <svg viewBox="0 0 36 36" width="28" height="28">
                <rect x="6" y="15" width="18" height="10" rx="2.5" fill="#f7c85c"/>
                <circle cx="27" cy="26" r="3.5" fill="#ffe599"/>
              </svg>
            </button>
            <button class="brass-action-disc ready" id="plate-btn" aria-label="Flip and Serve">
              <svg viewBox="0 0 36 36" width="32" height="32">
                <ellipse cx="15" cy="22" rx="10" ry="4.5" fill="currentColor"/>
                <line x1="24" y1="21" x2="33" y2="17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                <path d="M11 14 C11 9 19 9 19 14" stroke="#ffd86b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      `,this.backdrop.querySelector("#baste-btn").addEventListener("click",()=>{this.sweetSpotBonus=Math.min(2,this.sweetSpotBonus+1),this.callbacks.onSizzleSound();const i=this.backdrop.querySelector("#sizzle-sweet");if(i){const s=Math.max(28,42-this.sweetSpotBonus*7),o=Math.min(54,32+this.sweetSpotBonus*11);i.style.left=`${s}%`,i.style.width=`${o}%`}}),this.backdrop.querySelector("#plate-btn").addEventListener("click",()=>{this.stopSizzleLoop();const i=this.sizzlePos>=.42-this.sweetSpotBonus*.07&&this.sizzlePos<=.74+this.sweetSpotBonus*.04?.58:this.sizzlePos;this.latestDish=$_(t,i),this.store.recordCookedDish(this.latestDish),this.callbacks.onPlateSound(),this.callbacks.onDishCompletedIn3D(),this.phase="plated",this.render()})}else this.phase==="plated"&&this.latestDish&&(this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Plated">
          <div class="kitchen-top-visual" style="justify-content: center; gap: 24px;">
            <div class="gumbo-avatar ecstatic-bounce">${ko("ecstatic")}</div>
            <div>${jh(this.latestDish.colors,this.latestDish.stars)}</div>
          </div>

          <div class="kitchen-center-row" style="gap: 18px;">
            <button class="brass-icon-btn large" id="cook-again-btn" aria-label="Cook Another">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d="M4 12 A8 8 0 1 1 7 18.2 M4 12 L8 12 M4 12 L4 16" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="brass-action-disc ready" id="back-to-sky-btn" aria-label="Done">
              <svg viewBox="0 0 24 24" width="28" height="28">
                <path d="M5 12.5 L10 17.5 L19 7.5" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      `,this.backdrop.querySelector("#cook-again-btn").addEventListener("click",()=>{this.selectedIds=[],this.phase="pick",this.sweetSpotBonus=0,this.render()}),this.backdrop.querySelector("#back-to-sky-btn").addEventListener("click",()=>{this.close()}))}}function Q_(r){const t=Et(r,-.26,1);return t>=.52?pe(44,20,(t-.52)/(1-.52)):t>=Le?pe(68,44,(t-Le)/(.52-Le)):t>=0?pe(94,68,t/Le):pe(94,116,-t/.26)}function tx(r){return Math.abs(r-94)<=5.5?0:Math.abs(r-68)<=4.5?Le:Math.abs(r-44)<=3.5?.52:r<=21?1:r>=115?-.26:r<44?pe(1,.52,(r-20)/24):r<68?pe(.52,Le,(r-44)/24):r<94?pe(Le,0,(r-68)/26):-pe(0,.26,(r-94)/22)}function $h(){return`
    <svg class="splash-emblem" viewBox="0 0 120 72" aria-hidden="true">
      <defs>
        <linearGradient id="splashGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff1be"/>
          <stop offset="50%" stop-color="#dfb05c"/>
          <stop offset="100%" stop-color="#8b6020"/>
        </linearGradient>
      </defs>
      <!-- Swept brass airship wings -->
      <path d="M8 34 L38 30 L34 36 L14 39 Z M112 34 L82 30 L86 36 L106 39 Z" fill="url(#splashGold)" opacity="0.88"/>
      <path d="M16 42 L39 38 L36 43 L21 46 Z M104 42 L81 38 L84 43 L99 46 Z" fill="url(#splashGold)" opacity="0.65"/>
      <!-- Airship silhouette & gondola -->
      <path d="M36 32 L29 25 L40 28 Z M36 36 L29 43 L40 40 Z" fill="#c85a48"/>
      <ellipse cx="61" cy="34" rx="25" ry="11.5" fill="#fdf6e9" stroke="url(#splashGold)" stroke-width="1.6"/>
      <path d="M37 34 Q61 30 85 34 Q61 38 37 34 Z" fill="#c85a48"/>
      <rect x="52" y="45.5" width="16" height="5.5" rx="2" fill="#5e3722" stroke="url(#splashGold)" stroke-width="1.1"/>
      <circle cx="56.5" cy="48.2" r="1.2" fill="#ffe49c"/>
      <circle cx="61" cy="48.2" r="1.2" fill="#ffe49c"/>
      <circle cx="65.5" cy="48.2" r="1.2" fill="#ffe49c"/>
    </svg>
  `}function ex(r){r.innerHTML=`
    <div class="splash-overlay is-loading" id="boot-splash-overlay">
      <div class="splash-card">
        ${$h()}
        <h1 class="splash-title">Cloudcruiser</h1>
        <p class="splash-subtitle">Gentle Sky Voyages</p>
        <div class="splash-progress-track" aria-hidden="true">
          <div class="splash-progress-fill" id="boot-splash-fill" style="width: 8%"></div>
        </div>
      </div>
    </div>
  `;const t=r.querySelector("#boot-splash-fill");return{setProgress:(e,n)=>{if(t&&n>0){const i=Math.round(8+e/n*92);t.style.width=`${i}%`}}}}const nx={cycle:"conic-gradient(#4d79a8, #6ba6db, #f4b67f, #5c4f82, #162749, #4d79a8)",morning:"linear-gradient(180deg, #4d79a8, #f4caa9)",midday:"linear-gradient(180deg, #2f6cb3, #d8ebfa)",golden:"linear-gradient(180deg, #3b6399, #f4b67f)",dusk:"linear-gradient(180deg, #1e2b58, #e08376)",night:"radial-gradient(circle at 65% 30%, #dce8ff 4%, #162749 32%, #0c162d 100%)"};function No(r){switch(r){case"penny":return'<circle cx="12" cy="14.5" r="3.6" fill="currentColor"/><circle cx="7" cy="9.5" r="1.8" fill="currentColor"/><circle cx="10.4" cy="7.5" r="1.8" fill="currentColor"/><circle cx="13.8" cy="7.5" r="1.8" fill="currentColor"/><circle cx="17" cy="9.5" r="1.8" fill="currentColor"/>';case"kitchen":return'<ellipse cx="10.5" cy="14.5" rx="6.5" ry="3.2" fill="currentColor"/><line x1="16.5" y1="14" x2="21.5" y2="11.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M8 9.5 Q8 6.5 10 6.5 M12.5 9.5 Q12.5 6.5 14.5 6.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/>';case"satisfactory":return'<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 4 L12 6.5 M12 17.5 L12 20 M4 12 L6.5 12 M17.5 12 L20 12 M6.3 6.3 L8.2 8.2 M15.8 15.8 L17.7 17.7 M17.7 6.3 L15.8 8.2 M8.2 15.8 L6.3 17.7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';case"sungate":return'<path d="M5 19 C5 8 19 8 19 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="14" r="2.2" fill="currentColor"/>';case"observatory":return'<path d="M12 3.5 L14.3 9.7 L20.5 12 L14.3 14.3 L12 20.5 L9.7 14.3 L3.5 12 L9.7 9.7 Z" fill="currentColor"/>';case"bell-gio":return'<path d="M7 16 L8.5 9.5 A3.5 3.5 0 0 1 15.5 9.5 L17 16 Z" fill="currentColor"/><line x1="5.5" y1="16" x2="18.5" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor"/>';case"balloons-harry":return'<path d="M12 4.5 C15.5 9.5 17.5 12 17.5 15.5 A5.5 5.5 0 1 1 6.5 15.5 C6.5 12 8.5 9.5 12 4.5 Z" fill="currentColor"/>';case"hearthstone":return'<polygon points="12,3.5 19,12 12,20.5 5,12" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>';case"tennis":return'<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 7.5 Q12 12 7 16.5 M17 7.5 Q12 12 17 16.5" fill="none" stroke="currentColor" stroke-width="1.7"/>';case"hyrax-awawa":return'<ellipse cx="12" cy="12.5" rx="7.5" ry="6" fill="none" stroke="currentColor" stroke-width="2.1"/><polygon points="9,8 10.3,12 11.5,8" fill="currentColor"/><polygon points="12.5,8 13.7,12 15,8" fill="currentColor"/><path d="M19.5 9 L22 7.5 M19.5 12.5 L22.5 12.5 M19.5 16 L22 17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';default:return'<circle cx="12" cy="12" r="3.5" fill="currentColor"/>'}}function ix(){const r=[];for(let t=0;t<8;t++){const e=t*45,i=t===0?"url(#brassGrad)":"url(#mahoganyPeg)";r.push(`
      <g transform="rotate(${e} 80 80)">
        <!-- Inner turned spoke -->
        <rect x="76.8" y="29" width="6.4" height="34" rx="2.5" fill="url(#mahoganySpoke)"/>
        <!-- Brass ferrule collar outside rim -->
        <rect x="76.2" y="18.5" width="7.6" height="3.5" rx="1" fill="url(#brassGrad)"/>
        <!-- Outer turned grip handle peg -->
        <path d="M76.5 19 L75.2 7.5 A4.8 4.8 0 0 1 84.8 7.5 L83.5 19 Z" fill="${i}" stroke="#26130a" stroke-width="0.8"/>
      </g>
    `)}return`
    <svg viewBox="0 0 160 160" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="brassGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fff0b8"/>
          <stop offset="45%" stop-color="#d8a248"/>
          <stop offset="100%" stop-color="#7c5419"/>
        </radialGradient>
        <linearGradient id="mahoganySpoke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3d1e10"/>
          <stop offset="45%" stop-color="#8b5131"/>
          <stop offset="100%" stop-color="#2e150a"/>
        </linearGradient>
        <linearGradient id="mahoganyPeg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#472312"/>
          <stop offset="48%" stop-color="#9c5c39"/>
          <stop offset="100%" stop-color="#33170b"/>
        </linearGradient>
        <radialGradient id="wheelRim" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stop-color="#402011"/>
          <stop offset="83%" stop-color="#945635"/>
          <stop offset="93%" stop-color="#5c311b"/>
          <stop offset="100%" stop-color="#291208"/>
        </radialGradient>
      </defs>

      ${r.join("")}

      <!-- Turned Mahogany Wheel Rim + Inlaid Brass Pinstripe Ring -->
      <circle cx="80" cy="80" r="51" fill="none" stroke="url(#wheelRim)" stroke-width="13"/>
      <circle cx="80" cy="80" r="51" fill="none" stroke="rgba(242, 205, 125, 0.45)" stroke-width="1.3"/>
      <circle cx="80" cy="80" r="44.5" fill="none" stroke="#241007" stroke-width="1.2"/>
      <circle cx="80" cy="80" r="57.5" fill="none" stroke="#241007" stroke-width="1.2"/>

      <!-- Polished Riveted Brass Hub Cap -->
      <circle cx="80" cy="80" r="19" fill="url(#brassGrad)" stroke="#422a0b" stroke-width="1.5"/>
      <circle cx="80" cy="80" r="13.5" fill="none" stroke="rgba(66,42,11,0.45)" stroke-width="1"/>
      <circle cx="80" cy="65.5" r="1.4" fill="#4a300d"/>
      <circle cx="92.5" cy="72.8" r="1.4" fill="#4a300d"/>
      <circle cx="92.5" cy="87.2" r="1.4" fill="#4a300d"/>
      <circle cx="80" cy="94.5" r="1.4" fill="#4a300d"/>
      <circle cx="67.5" cy="87.2" r="1.4" fill="#4a300d"/>
      <circle cx="67.5" cy="72.8" r="1.4" fill="#4a300d"/>
      <circle cx="80" cy="80" r="5.2" fill="#8f6320" stroke="#ffe7a3" stroke-width="1"/>
      <line x1="76.5" y1="80" x2="83.5" y2="80" stroke="#3b2507" stroke-width="1.5"/>
    </svg>
  `}class sx{constructor(t,e,n){this.store=e,this.callbacks=n,this.root=t,this.root.innerHTML=`
      <div class="cloud-veil" id="cloud-veil"></div>

      <!-- Optional Brass & Gem Horizon Compass (off by default) -->
      <div class="compass-wrap hidden" id="compass-wrap">
        <div class="compass-tape" id="compass-tape">
          <div class="compass-center-needle"></div>
        </div>
      </div>

      <!-- Top-Right Circular Brass Icon Medallions -->
      <div class="top-medallions">
        <button class="brass-icon-btn zen-hideable" id="compass-btn" aria-label="Compass">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
            <polygon points="12,5 14.4,12 12,19 9.6,12" fill="currentColor"/>
          </svg>
        </button>
        <button class="brass-icon-btn zen-hideable" id="sky-btn" aria-label="Sky and Sound">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4.2" fill="currentColor"/>
            <path d="M12 3 L12 5.5 M12 18.5 L12 21 M3 12 L5.5 12 M18.5 12 L21 12 M5.6 5.6 L7.4 7.4 M16.6 16.6 L18.4 18.4 M18.4 5.6 L16.6 7.4 M7.4 16.6 L5.6 18.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </button>
        <button class="brass-icon-btn zen-hideable" id="logbook-btn" aria-label="Postcard Album">
          <svg viewBox="0 0 24 24">
            <rect x="5" y="4" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/>
            <line x1="8.5" y1="4" x2="8.5" y2="20" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="13.8" cy="11.5" r="2.5" fill="currentColor"/>
          </svg>
        </button>
        <button class="brass-icon-btn" id="zen-btn" aria-label="Toggle Console">
          <svg viewBox="0 0 24 24">
            <path d="M2.5 12 C5.5 7 18.5 7 21.5 12 C18.5 17 5.5 17 2.5 12 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
            <circle cx="12" cy="12" r="2.8" fill="currentColor"/>
          </svg>
        </button>
      </div>

      <!-- Visual Sky Mood & Sound Brass Tray -->
      <div class="sky-popover hidden" id="sky-popover">
        <div class="sky-swatches-row" id="mood-grid"></div>
        <div class="audio-dial-row">
          <button class="brass-icon-btn" id="mute-toggle-btn" aria-label="Toggle Sound"></button>
          <input type="range" id="volume-slider" min="0" max="100" step="1" aria-label="Volume" />
        </div>
      </div>

      <!-- INTRO SPLASH SCREEN OVERLAY (shown during slow airship orbit & fades out during zoom into cabin) -->
      <div class="splash-overlay hidden" id="splash-overlay">
        <div class="splash-card">
          ${$h()}
          <h1 class="splash-title">Cloudcruiser</h1>
          <p class="splash-subtitle">Drift Among the Sky Havens</p>
          <button class="splash-board-btn" id="splash-board-btn" type="button">Step Aboard</button>
        </div>
      </div>

      <!-- SIMPLE BASIC CONTROLS OVERLAY (shown on arrival in walkaround mode; disappears on interaction or Dismiss) -->
      <div class="controls-overlay hidden" id="controls-overlay" role="region" aria-label="Basic Controls">
        <div class="controls-card">
          <div class="controls-header">
            <span class="controls-heading">Aboard Your Airship</span>
            <button class="controls-dismiss-btn" id="dismiss-controls-btn" type="button">Dismiss</button>
          </div>
          <div class="controls-rows">
            <div class="control-hint-row">
              <span class="control-keys"><kbd>WASD</kbd> / Click floor</span>
              <span class="control-desc">Walk cabin &amp; stern balcony &bull; Drag to look</span>
            </div>
            <div class="control-hint-row">
              <span class="control-keys">Click Wheel / <kbd>V</kbd></span>
              <span class="control-desc">Take the helm &bull; Throttle (<b>Stop</b> / <b>Idle</b> / <b>Cruise</b> / <b>Full</b>), Wheel &amp; Lift</span>
            </div>
            <div class="control-hint-row">
              <span class="control-keys">Green Dock / <kbd>G</kbd></span>
              <span class="control-desc">Step ashore at Sky Havens &bull; Click pets &amp; sights (<kbd>F</kbd>)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SKEUOMORPHIC MAHOGANY & BRASS AIRSHIP HELM CONSOLE -->
      <div class="helm-console" id="helm-console">
        <!-- 1. Brass Engine Order Telegraph Throttle Lever (with unmistakable STOP vs IDLE markings) -->
        <div class="throttle-instrument" id="throttle-instrument" aria-label="Engine Telegraph Throttle">
          <svg id="throttle-svg" viewBox="0 0 112 136" width="106" height="128">
            <defs>
              <linearGradient id="brassPlate" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#f0cb7d"/>
                <stop offset="50%" stop-color="#b98633"/>
                <stop offset="100%" stop-color="#785219"/>
              </linearGradient>
              <linearGradient id="woodGrip" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#9e5c38"/>
                <stop offset="55%" stop-color="#5e321b"/>
                <stop offset="100%" stop-color="#2e1509"/>
              </linearGradient>
            </defs>
            <!-- Riveted Brass Quadrant Housing -->
            <rect x="6" y="5" width="100" height="126" rx="16" fill="url(#brassPlate)" stroke="#472e0b" stroke-width="2"/>
            <rect x="11" y="10" width="90" height="116" rx="12" fill="none" stroke="rgba(255,244,205,0.45)" stroke-width="1"/>
            <circle cx="16" cy="15" r="1.8" fill="#4f330d"/>
            <circle cx="96" cy="15" r="1.8" fill="#4f330d"/>
            <circle cx="16" cy="121" r="1.8" fill="#4f330d"/>
            <circle cx="96" cy="121" r="1.8" fill="#4f330d"/>

            <!-- Recessed Dark-Enamel STOP Neutral Gate Band (y=94) -->
            <rect x="14" y="86" width="84" height="16" rx="5" fill="rgba(28, 18, 12, 0.78)" stroke="rgba(255, 232, 175, 0.35)" stroke-width="0.9"/>

            <!-- Engraved Engine Telegraph Scale Labels -->
            <g font-family="Georgia, serif" font-weight="bold" font-size="8.2" letter-spacing="0.4">
              <g id="telegraph-lbl-full" fill="#2d1b06">
                <text x="56" y="22.8" text-anchor="end">FULL</text>
                <line x1="59" y1="20" x2="66" y2="20" stroke="#3d2708" stroke-width="1.5" stroke-linecap="round"/>
              </g>
              <g id="telegraph-lbl-cruise" fill="#2d1b06">
                <text x="56" y="46.8" text-anchor="end">CRUISE</text>
                <line x1="59" y1="44" x2="66" y2="44" stroke="#3d2708" stroke-width="1.5" stroke-linecap="round"/>
              </g>
              <g id="telegraph-lbl-idle" fill="#2d1b06">
                <text x="56" y="70.8" text-anchor="end">IDLE</text>
                <line x1="59" y1="68" x2="66" y2="68" stroke="#3d2708" stroke-width="1.5" stroke-linecap="round"/>
              </g>
              <g id="telegraph-lbl-stop" fill="#ffe0a3">
                <circle id="throttle-stop-jewel" cx="21" cy="94" r="3.5" fill="#5b3d1e" stroke="#f0c978" stroke-width="1"/>
                <text x="56" y="96.8" text-anchor="end">STOP</text>
              </g>
              <g id="telegraph-lbl-astern" fill="#2d1b06">
                <text x="56" y="118.8" text-anchor="end">REV</text>
                <line x1="59" y1="116" x2="66" y2="116" stroke="#3d2708" stroke-width="1.5" stroke-linecap="round"/>
              </g>
            </g>

            <!-- Dark Mechanical Lever Slot -->
            <rect x="69" y="16" width="12" height="106" rx="6" fill="#1b130e" stroke="#593b10" stroke-width="1.5"/>

            <!-- Movable Turned Mahogany & Brass T-Handle Throttle Lever (starts at IDLE y=68) -->
            <g id="throttle-handle" transform="translate(0, 68)">
              <rect x="72" y="-5" width="6" height="10" rx="2" fill="#ffe099" stroke="#3b2608" stroke-width="1"/>
              <rect x="57" y="-7.5" width="42" height="15" rx="7.5" fill="url(#woodGrip)" stroke="#241007" stroke-width="1.5"/>
              <rect x="70.5" y="-7.5" width="9" height="15" fill="url(#brassPlate)"/>
              <line x1="62" y1="-3" x2="94" y2="-3" stroke="rgba(255,215,175,0.35)" stroke-width="1.4" stroke-linecap="round"/>
            </g>
          </svg>
        </div>

        <!-- 2. Turned Mahogany & Brass Ship's Wheel -->
        <div class="wheel-instrument" id="wheel-instrument" aria-label="Ship's Wheel">
          <div class="wheel-rotor" id="wheel-rotor">${ix()}</div>
        </div>

        <!-- 3. Spring-Centered Brass Buoyancy Lift Lever -->
        <div class="lift-instrument" id="lift-instrument" aria-label="Altitude Buoyancy Lever">
          <svg id="lift-svg" viewBox="0 0 64 132" width="60" height="126">
            <rect x="8" y="6" width="48" height="120" rx="15" fill="url(#brassPlate)" stroke="#472e0b" stroke-width="2"/>
            <polygon points="32,14 37,22 27,22" fill="#3d2708"/>
            <polygon points="32,118 37,110 27,110" fill="#3d2708"/>
            <rect x="27" y="27" width="10" height="78" rx="5" fill="#1b130e" stroke="#593b10" stroke-width="1.4"/>
            <line x1="16" y1="66" x2="24" y2="66" stroke="#3d2708" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="40" y1="66" x2="48" y2="66" stroke="#3d2708" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Ivory & Brass Ball Knob -->
            <g id="lift-knob" transform="translate(32, 66)">
              <circle cx="0" cy="0" r="12.5" fill="#fbf3e2" stroke="#452d0d" stroke-width="1.8"/>
              <circle cx="-3.5" cy="-4" r="3.5" fill="#ffffff" opacity="0.8"/>
            </g>
          </svg>
        </div>

        <!-- 4. Glowing Island-Activity Plunger, Glass-Nose View, Walk Cabin & Step Ashore Medallions -->
        <div class="right-aux-column">
          <div class="aux-btn-pair">
            <button class="island-plunger-btn" id="island-plunger-btn" aria-label="Island Activity">
              <svg viewBox="0 0 24 24" id="island-plunger-svg">${No(null)}</svg>
            </button>
            <button class="brass-icon-btn gangplank-btn hidden" id="walk-island-btn" aria-label="Step Ashore onto Sky Haven">
              <svg viewBox="0 0 24 24">
                <ellipse cx="12" cy="17" rx="7.5" ry="2.8" fill="currentColor" opacity="0.85"/>
                <path d="M8 15 L12 8.5 L16 15 Z" fill="currentColor"/>
                <path d="M3 12 Q7.5 9.5 11 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="aux-btn-pair">
            <button class="brass-icon-btn" id="cam-porthole-btn" aria-label="Full-Glass Nose Helm View">
              <svg viewBox="0 0 24 24">
                <path d="M4 17 C4 8.5 20 8.5 20 17 Z" fill="none" stroke="currentColor" stroke-width="1.9"/>
                <line x1="12" y1="9" x2="12" y2="17" stroke="currentColor" stroke-width="1.4"/>
                <line x1="7.5" y1="11" x2="8.5" y2="17" stroke="currentColor" stroke-width="1.3"/>
                <line x1="16.5" y1="11" x2="15.5" y2="17" stroke="currentColor" stroke-width="1.3"/>
                <circle cx="12" cy="15" r="2.1" fill="currentColor"/>
              </svg>
            </button>
            <button class="brass-icon-btn" id="walk-cabin-btn" aria-label="Walk Gondola Cabin and Back Deck">
              <svg viewBox="0 0 24 24">
                <path d="M6.5 5.5 L10.5 5.5 L10.5 13.5 L14 15.5 L14 18 L5.5 18 L5.5 14 Z" fill="currentColor"/>
                <path d="M13.5 7.5 L17 7.5 L17 14.5 L20 16 L20 18 L15 18 L15 15 Z" fill="currentColor" opacity="0.72"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- COMPACT SKEUOMORPHIC WALKING MEDALLION DOCK (shown while walking inside cabin or ashore!) -->
      <div class="walk-dock hidden" id="walk-dock">
        <button class="brass-icon-btn large" id="return-helm-btn" aria-label="Take Helm Controls in Glass Nose">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" stroke-width="2.1"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <path d="M12 2.8 L12 5.8 M12 18.2 L12 21.2 M2.8 12 L5.8 12 M18.2 12 L21.2 12 M5.5 5.5 L7.7 7.7 M16.3 16.3 L18.5 18.5 M18.5 5.5 L16.3 7.7 M7.7 16.3 L5.5 18.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        </button>
        <button class="brass-icon-btn large" id="walk-orbit-btn" aria-label="Exterior Airship Flight View">
          <svg viewBox="0 0 24 24">
            <ellipse cx="12.5" cy="10.5" rx="8" ry="4.2" fill="currentColor"/>
            <polygon points="4.5,10.5 2,7.5 2,13.5" fill="currentColor"/>
            <rect x="9.5" y="15" width="6" height="2.4" rx="1" fill="currentColor" opacity="0.85"/>
          </svg>
        </button>
        <button class="brass-icon-btn large gangplank-btn hidden" id="walk-transfer-btn" aria-label="Step Ashore or Return Aboard Airship">
          <svg viewBox="0 0 24 24" id="walk-transfer-svg">
            <ellipse cx="12" cy="17" rx="7.5" ry="2.8" fill="currentColor" opacity="0.85"/>
            <path d="M8 15 L12 8.5 L16 15 Z" fill="currentColor"/>
          </svg>
        </button>
        <button class="island-plunger-btn" id="walk-activity-btn" aria-label="Island Activity">
          <svg viewBox="0 0 24 24" id="walk-activity-svg">${No(null)}</svg>
        </button>
      </div>

      <!-- Visual Postcard & Trim Album Drawer -->
      <div class="logbook-backdrop hidden" id="logbook-backdrop">
        <aside class="logbook-drawer" id="logbook-drawer">
          <div class="album-top-row">
            <div class="palette-swatches-bar" id="palette-grid"></div>
            <button class="brass-icon-btn" id="close-logbook-btn" aria-label="Close">
              <svg viewBox="0 0 24 24"><path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
            </button>
          </div>

          <div class="cooked-plates-shelf" id="dishes-shelf"></div>

          <div class="stamp-visual-grid" id="stamps-list"></div>
        </aside>
      </div>
    `,this.cloudVeil=this.root.querySelector("#cloud-veil"),this.compassBtn=this.root.querySelector("#compass-btn"),this.skyBtn=this.root.querySelector("#sky-btn"),this.logbookBtn=this.root.querySelector("#logbook-btn"),this.zenBtn=this.root.querySelector("#zen-btn"),this.compassWrap=this.root.querySelector("#compass-wrap"),this.compassTape=this.root.querySelector("#compass-tape"),this.throttleSvg=this.root.querySelector("#throttle-svg"),this.throttleHandleGroup=this.root.querySelector("#throttle-handle"),this.throttleStopJewel=this.root.querySelector("#throttle-stop-jewel");for(const i of["full","cruise","idle","stop","astern"]){const s=this.root.querySelector(`#telegraph-lbl-${i}`);s&&this.throttleNotchLabels.set(i,s)}this.splashOverlayEl=this.root.querySelector("#splash-overlay"),this.splashBoardBtn=this.root.querySelector("#splash-board-btn"),this.controlsOverlayEl=this.root.querySelector("#controls-overlay"),this.dismissControlsBtn=this.root.querySelector("#dismiss-controls-btn"),this.wheelWrap=this.root.querySelector("#wheel-instrument"),this.wheelRotor=this.root.querySelector("#wheel-rotor"),this.liftSvg=this.root.querySelector("#lift-svg"),this.liftKnobGroup=this.root.querySelector("#lift-knob"),this.islandPlungerBtn=this.root.querySelector("#island-plunger-btn"),this.camPortholeBtn=this.root.querySelector("#cam-porthole-btn"),this.walkCabinBtn=this.root.querySelector("#walk-cabin-btn"),this.walkIslandBtn=this.root.querySelector("#walk-island-btn"),this.helmConsoleEl=this.root.querySelector("#helm-console"),this.walkDockEl=this.root.querySelector("#walk-dock"),this.returnHelmBtn=this.root.querySelector("#return-helm-btn"),this.walkOrbitBtn=this.root.querySelector("#walk-orbit-btn"),this.walkTransferBtn=this.root.querySelector("#walk-transfer-btn"),this.walkActivityBtn=this.root.querySelector("#walk-activity-btn"),this.kitchenModal=new J_(this.root,this.store,{onSizzleSound:()=>this.callbacks.onKitchenSizzleSound(),onPlateSound:()=>this.callbacks.onKitchenPlateSound(),onDishCompletedIn3D:()=>this.callbacks.onKitchenDishCompletedIn3D(),onModalStateChange:()=>this.syncBackgroundInert()}),this.skyPopover=this.root.querySelector("#sky-popover"),this.muteToggleBtn=this.root.querySelector("#mute-toggle-btn"),this.volumeSlider=this.root.querySelector("#volume-slider"),this.logbookBackdrop=this.root.querySelector("#logbook-backdrop"),this.paletteContainer=this.root.querySelector("#palette-grid"),this.dishesShelf=this.root.querySelector("#dishes-shelf"),this.stampsContainer=this.root.querySelector("#stamps-list"),this.buildSkyMoodOrbs(),this.bindUiEvents(),this.bindSkeuomorphicInstruments(),this.syncFromStore(),this.store.subscribe(()=>this.syncFromStore())}root;cloudVeil;compassBtn;skyBtn;logbookBtn;zenBtn;compassWrap;compassTape;throttleSvg;throttleHandleGroup;throttleStopJewel;throttleNotchLabels=new Map;splashOverlayEl;splashBoardBtn;controlsOverlayEl;dismissControlsBtn;controlsHintVisible=!1;wheelWrap;wheelRotor;liftSvg;liftKnobGroup;islandPlungerBtn;camPortholeBtn;walkCabinBtn;walkIslandBtn;helmConsoleEl;walkDockEl;returnHelmBtn;walkOrbitBtn;walkTransferBtn;walkActivityBtn;kitchenModal;skyPopover;moodOrbButtons=new Map;muteToggleBtn;volumeSlider;logbookBackdrop;paletteContainer;dishesShelf;stampsContainer;activeInteractiveHaven=null;lastShownActivityKind=null;wheelDragging=!1;lastWheelPointerAngle=0;wheelAngleDeg=0;liftDragging=!1;liftDragValue=0;buildSkyMoodOrbs(){const t=this.root.querySelector("#mood-grid");for(const e of Ur){const n=document.createElement("button");n.className="sky-orb-btn",n.style.background=nx[e.id],n.setAttribute("aria-label",e.id),n.addEventListener("click",()=>{this.callbacks.onSelectSkyMood(e.id)}),t.appendChild(n),this.moodOrbButtons.set(e.id,n)}}bindSkeuomorphicInstruments(){let t=!1;const e=u=>{this.dismissControlsHint();const d=this.throttleSvg.getBoundingClientRect(),f=(u-d.top)/Math.max(d.height,1)*136,g=tx(f);this.callbacks.onSetThrottleDirect(g)},n=this.root.querySelector("#throttle-instrument");n.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),t=!0,n.setPointerCapture?.(u.pointerId),e(u.clientY)}),n.addEventListener("pointermove",u=>{t&&e(u.clientY)});const i=()=>{t=!1};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("wheel",u=>{u.preventDefault(),u.stopPropagation(),this.dismissControlsHint(),this.callbacks.onSetThrottleDirect((this.lastRenderedThrottle??Le)-u.deltaY*.0012)},{passive:!1});const s=(u,d)=>{const f=this.wheelWrap.getBoundingClientRect(),g=f.left+f.width*.5,_=f.top+f.height*.5;return Math.atan2(d-_,u-g)};this.wheelWrap.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.wheelDragging=!0,this.lastWheelPointerAngle=s(u.clientX,u.clientY),this.wheelWrap.setPointerCapture?.(u.pointerId)}),this.wheelWrap.addEventListener("pointermove",u=>{if(!this.wheelDragging)return;const d=s(u.clientX,u.clientY);let f=d-this.lastWheelPointerAngle;f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),this.lastWheelPointerAngle=d,this.wheelAngleDeg=Et(this.wheelAngleDeg+Xn.radToDeg(f),-125,125),this.callbacks.onWheelSteerChannel(Et(-this.wheelAngleDeg/95,-1,1))});const o=()=>{this.wheelDragging=!1,this.callbacks.onWheelSteerChannel(0)};this.wheelWrap.addEventListener("pointerup",o),this.wheelWrap.addEventListener("pointercancel",o),this.wheelWrap.addEventListener("lostpointercapture",o);const a=this.root.querySelector("#lift-instrument"),l=u=>{const d=this.liftSvg.getBoundingClientRect(),f=(u-d.top)/Math.max(d.height,1)*132;this.liftDragValue=Et((66-f)/36,-1,1),this.callbacks.onLeverLiftChannel(this.liftDragValue)};a.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.liftDragging=!0,a.setPointerCapture?.(u.pointerId),l(u.clientY)}),a.addEventListener("pointermove",u=>{this.liftDragging&&l(u.clientY)});const c=()=>{this.liftDragging=!1,this.liftDragValue=0,this.callbacks.onLeverLiftChannel(0)};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("lostpointercapture",c);const h=()=>{this.activeInteractiveHaven&&this.callbacks.onTriggerIslandActivity(this.activeInteractiveHaven)};this.islandPlungerBtn.addEventListener("click",h),this.walkActivityBtn.addEventListener("click",h)}lastRenderedThrottle=Le;bindUiEvents(){this.splashBoardBtn.addEventListener("click",t=>{t.stopPropagation(),this.callbacks.onSkipIntroOrbit?.()}),this.splashOverlayEl.addEventListener("click",()=>{this.callbacks.onSkipIntroOrbit?.()}),this.dismissControlsBtn.addEventListener("click",t=>{t.stopPropagation(),this.dismissControlsHint()}),this.compassBtn.addEventListener("click",()=>{this.dismissControlsHint(),this.store.setCompassVisible(!this.store.getState().compassVisible)}),this.skyBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.skyPopover.classList.contains("hidden");this.skyPopover.classList.toggle("hidden",!t),this.skyBtn.classList.toggle("active",t)}),this.logbookBtn.addEventListener("click",()=>{this.dismissControlsHint(),this.toggleLogbook()}),this.root.querySelector("#close-logbook-btn").addEventListener("click",()=>{this.toggleLogbook(!1)}),this.logbookBackdrop.addEventListener("click",t=>{t.target===this.logbookBackdrop&&this.toggleLogbook(!1)}),this.zenBtn.addEventListener("click",()=>{this.dismissControlsHint(),this.store.setZenMode(!this.store.getState().zenMode)}),this.camPortholeBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onToggleCamera();this.updateCameraLabel(t)}),this.walkCabinBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onToggleWalkCabin();this.updateCameraLabel(t)}),this.walkIslandBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onToggleWalkIsland();this.updateCameraLabel(t)}),this.returnHelmBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onToggleCamera();this.updateCameraLabel(t)}),this.walkOrbitBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onReturnToChaseCamera();this.updateCameraLabel(t)}),this.walkTransferBtn.addEventListener("click",()=>{this.dismissControlsHint();const t=this.callbacks.onToggleWalkIsland();this.updateCameraLabel(t)}),this.muteToggleBtn.addEventListener("click",()=>{this.store.setSoundEnabled(!this.store.getState().soundEnabled)}),this.volumeSlider.addEventListener("input",()=>{this.store.setSoundVolume(Number(this.volumeSlider.value)/100)})}syncBackgroundInert(){const t=this.isAnyOverlayOpen();this.helmConsoleEl.inert=t,this.walkDockEl.inert=t;const e=this.root.querySelector(".top-medallions");e&&(e.inert=t)}openKitchenModal(){document.activeElement?.blur?.(),this.toggleLogbook(!1),this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),this.kitchenModal.open(),this.syncBackgroundInert()}isKitchenOpen(){return this.kitchenModal.isOpen()}isLogbookOpen(){return!this.logbookBackdrop.classList.contains("hidden")}isAnyOverlayOpen(){return this.isKitchenOpen()||this.isLogbookOpen()}showControlsHint(){this.controlsHintVisible=!0,this.controlsOverlayEl.classList.remove("hidden")}dismissControlsHint(){this.controlsHintVisible&&(this.controlsHintVisible=!1,this.controlsOverlayEl.classList.add("hidden"))}isControlsHintVisible(){return this.controlsHintVisible}syncIntroState(t){if(this.root.classList.toggle("intro-active",t.active),!t.active){this.splashOverlayEl.classList.add("hidden"),this.splashOverlayEl.style.opacity="";return}if(this.splashOverlayEl.classList.remove("hidden"),t.phase==="orbit")this.splashOverlayEl.style.opacity="1",this.splashBoardBtn.classList.remove("fading");else if(t.phase==="zoom"){const e=Et(1-t.zoomProgress*1.35,0,1);this.splashOverlayEl.style.opacity=e.toFixed(3),this.splashBoardBtn.classList.add("fading")}}closeActiveOverlay(){return this.controlsHintVisible?(this.dismissControlsHint(),!0):this.isKitchenOpen()?(this.kitchenModal.close(),!0):this.isLogbookOpen()?(this.toggleLogbook(!1),!0):this.skyPopover.classList.contains("hidden")?!1:(this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),!0)}currentCameraMode="chase";updateCameraLabel(t){this.currentCameraMode=t;const e=t==="walk-cabin"||t==="walk-island";this.camPortholeBtn.classList.toggle("active",t==="gondola"),this.walkCabinBtn.classList.toggle("active",t==="walk-cabin"),this.helmConsoleEl.classList.toggle("tucked",e),this.walkDockEl.classList.toggle("hidden",!e);const n=this.walkTransferBtn.querySelector("#walk-transfer-svg");n&&(t==="walk-island"?n.innerHTML='<path d="M5 14 L19 14 L17.5 18.5 L6.5 18.5 Z" fill="currentColor"/><ellipse cx="12" cy="8.5" rx="6.5" ry="3.2" fill="currentColor" opacity="0.85"/>':n.innerHTML='<ellipse cx="12" cy="17" rx="7.5" ry="2.8" fill="currentColor" opacity="0.85"/><path d="M8 15 L12 8.5 L16 15 Z" fill="currentColor"/>')}toggleLogbook(t){const e=this.logbookBackdrop.classList.contains("hidden"),n=t!==void 0?t:e;n&&document.activeElement?.blur?.(),this.logbookBackdrop.classList.toggle("hidden",!n),this.logbookBtn.classList.toggle("active",n),n&&(this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),this.renderLogbookContents()),this.syncBackgroundInert()}syncFromStore(){const t=this.store.getState();this.root.classList.toggle("zen-active",t.zenMode),this.zenBtn.classList.toggle("active",t.zenMode),this.compassWrap.classList.toggle("hidden",!t.compassVisible),this.compassBtn.classList.toggle("active",t.compassVisible),this.muteToggleBtn.classList.toggle("active",t.soundEnabled),this.muteToggleBtn.innerHTML=t.soundEnabled?'<svg viewBox="0 0 24 24"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17 8.5 Q20 12 17 15.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17 9.5 L21 14.5 M21 9.5 L17 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',this.volumeSlider.value=String(Math.round(t.soundVolume*100));for(const[e,n]of this.moodOrbButtons)n.classList.toggle("active",e===t.skyMood);this.logbookBackdrop.classList.contains("hidden")||this.renderLogbookContents()}renderLogbookContents(){const t=this.store.getState(),e=this.store.getStampCount();this.paletteContainer.innerHTML="";for(const i of Pn){const s=e>=i.unlockStamps,o=t.paletteId===i.id,a=document.createElement("button");a.className=`swatch-disc-btn${o?" active":""}${s?"":" locked"}`,a.style.background=i.swatchCss,a.setAttribute("aria-label",i.id),s&&a.addEventListener("click",()=>{this.callbacks.onSelectPalette(i.id)}),this.paletteContainer.appendChild(a)}const n=t.cookedDishes.filter(i=>!!(i&&Array.isArray(i.colors)&&i.colors.length>0));n.length>0?this.dishesShelf.innerHTML=n.map(i=>`<div class="mini-plate-badge">${jh(i.colors,i.stars)}</div>`).join(""):this.dishesShelf.innerHTML="",this.stampsContainer.innerHTML="";for(const i of En){const s=!!t.visitedHavens[i.id],o=t.pinnedHavenId===i.id,a=document.createElement("div");a.className=`visual-stamp-tile${s?" stamped":""}`,s&&(a.style.borderColor=i.accentHex);const l=s?i.accentHex:"rgba(242, 205, 125, 0.24)";a.innerHTML=`
        <svg class="stamp-art" viewBox="0 0 64 64" style="color: ${l}" aria-hidden="true">
          ${i.stampSvgPaths}
        </svg>
        <button class="stamp-pin-corner${o?" pinned":""}" aria-label="Pin Compass Bearing">
          <svg viewBox="0 0 24 24" width="14" height="14">
            <polygon points="12,3 14.5,9.5 21,12 14.5,14.5 12,21 9.5,14.5 3,12 9.5,9.5" fill="currentColor"/>
          </svg>
        </button>
      `,a.querySelector(".stamp-pin-corner").addEventListener("click",()=>{this.store.setPinnedHaven(o?null:i.id)}),this.stampsContainer.appendChild(a)}}updateFrame(t,e,n,i,s){this.cloudVeil.style.opacity=(i*.62).toFixed(3),this.lastRenderedThrottle=e.throttle;const o=e.throttle,a=Q_(o);this.throttleHandleGroup.setAttribute("transform",`translate(0, ${a.toFixed(1)})`);const l=e.getNearestNotch(),c=Math.abs(o)<.018;this.throttleStopJewel.setAttribute("fill",c?"#ff8b3d":"#4a3118");for(const[_,m]of this.throttleNotchLabels){const p=_===l.id;_==="stop"?m.setAttribute("fill",c?"#fff3cc":"#cfb07c"):m.setAttribute("fill",p?"#fff6cf":"#2d1b06")}if(!this.wheelDragging){const _=-n.steer*95;this.wheelAngleDeg=ae(this.wheelAngleDeg,_,7.5,t)}this.wheelRotor.style.transform=`rotate(${this.wheelAngleDeg.toFixed(2)}deg)`;const u=66-(this.liftDragging?this.liftDragValue:n.lift)*36;this.liftKnobGroup.setAttribute("transform",`translate(32, ${u.toFixed(1)})`),this.activeInteractiveHaven=s;const d=s?.activityKind??null,f=s!==null;if(this.islandPlungerBtn.classList.toggle("lit",f),this.walkActivityBtn.classList.toggle("lit",f),this.walkIslandBtn.classList.toggle("hidden",!f),this.walkTransferBtn.classList.toggle("hidden",!f&&this.currentCameraMode!=="walk-island"),d!==this.lastShownActivityKind){this.lastShownActivityKind=d;const _=No(d),m=this.islandPlungerBtn.querySelector("#island-plunger-svg");m&&(m.innerHTML=_);const p=this.walkActivityBtn.querySelector("#walk-activity-svg");p&&(p.innerHTML=_)}const g=this.store.getState();g.compassVisible&&!g.zenMode&&this.renderCompass(e.position,e.getHeadingDegrees())}renderCompass(t,e){const n=this.store.getState(),i=72;let s='<div class="compass-center-needle"></div>';for(const o of[0,45,90,135,180,225,270,315]){const a=(o-e+540)%360-180;if(Math.abs(a)<=i){const l=50+a/i*46;o===0?s+=`<svg class="compass-tick north" style="left: ${l.toFixed(1)}%" viewBox="0 0 12 12"><polygon points="6,0 8,4.5 12,6 8,7.5 6,12 4,7.5 0,6 4,4.5" fill="#ffd86b"/></svg>`:s+=`<span class="compass-tick" style="left: ${l.toFixed(1)}%"></span>`}}for(const o of En){const{dx:a,dz:l,dist:c}=Qe(t.x,t.z,o.x,o.z),u=((Xn.radToDeg(Math.atan2(a,-l))%360+360)%360-e+540)%360-180,d=!!n.visitedHavens[o.id],f=n.pinnedHavenId===o.id;if(!(!f&&c>2400)){if(Math.abs(u)<=i){const g=50+u/i*46,_=d||f?`background: ${o.accentHex};`:"";s+=`<span class="compass-gem ${f?"pinned":d?"":"unvisited"}" style="left: ${g.toFixed(1)}%; ${_}"></span>`}else if(f){const g=u<0?5:95;s+=`<span class="compass-gem pinned" style="left: ${g}%; background: ${o.accentHex};"></span>`}}}this.compassTape.innerHTML=s}}const rx=[{id:"trade-north",centerX:220,centerZ:-860,altitude:245,points:[new E(-220,-12,110),new E(-75,8,30),new E(85,14,-40),new E(235,-4,-120)]},{id:"amber-stream",centerX:1120,centerZ:-210,altitude:280,points:[new E(-190,-15,-150),new E(-50,10,-40),new E(70,18,65),new E(210,0,175)]},{id:"high-jet",centerX:-620,centerZ:-1320,altitude:390,points:[new E(220,-18,-90),new E(60,12,-20),new E(-90,22,45),new E(-240,6,115)]},{id:"southern-swell",centerX:480,centerZ:1180,altitude:225,points:[new E(215,-8,120),new E(65,10,45),new E(-85,6,-35),new E(-230,-10,-110)]},{id:"westward-drift",centerX:-1280,centerZ:340,altitude:265,points:[new E(140,-10,210),new E(35,14,70),new E(-45,12,-75),new E(-150,-6,-215)]},{id:"lantern-breeze",centerX:-540,centerZ:1580,altitude:205,points:[new E(-210,-6,-95),new E(-65,9,-20),new E(80,11,40),new E(220,-5,105)]}];function qc(r,t=48,e=7.5){const n=[],i=[],s=[],o=new E(0,1,0),a=new E;for(let c=0;c<=t;c++){const h=c/t,u=r.getPoint(h),d=r.getTangent(h).normalize();a.crossVectors(d,o).normalize();const f=Math.sin(h*Math.PI),g=e*(.2+.8*f);if(n.push(u.x-a.x*g,u.y-a.y*g,u.z-a.z*g,u.x+a.x*g,u.y+a.y*g,u.z+a.z*g),i.push(h,0,h,1),c<t){const _=c*2;s.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new Me;return l.setAttribute("position",new oe(n,3)),l.setAttribute("uv",new oe(i,2)),l.setIndex(s),l.computeVertexNormals(),l}class ox{group=new Te;tracks=[];ribbonMaterial;scratchDir=new E;constructor(){this.ribbonMaterial=new ze({transparent:!0,depthWrite:!1,side:We,blending:Er,uniforms:{uTime:{value:0},uColor:{value:new ct(16774624)}},vertexShader:`
        varying vec2 vUv;
        varying float vCamDist;
        void main() {
          vUv = uv;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vCamDist = distance(worldPos.xyz, cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;
        varying float vCamDist;

        void main() {
          float distFade = 1.0 - smoothstep(1100.0, 1950.0, vCamDist);
          if (distFade <= 0.005) discard;

          float endFade = smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
          float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
          float strandA = smoothstep(0.45, 0.95, across);
          float pulseA = 0.45 + 0.55 * sin((vUv.x * 11.0 - uTime * 1.9) * 3.14159);
          float pulseB = 0.5 + 0.5 * sin((vUv.x * 5.0 - uTime * 1.1 + 0.7) * 3.14159);

          float alpha = endFade * strandA * (0.11 + 0.16 * pulseA * pulseB) * distFade;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `});for(const t of rx){const e=new Sa(t.points),n=new Te,i=qc(e,52,6.5),s=new se(i,this.ribbonMaterial);n.add(s);const o=t.points.map((u,d)=>u.clone().add(new E((d%2===0?1:-1)*5,5.5,4))),a=new Sa(o),l=new se(qc(a,44,3.4),this.ribbonMaterial);n.add(l);const c=26,h=[];for(let u=0;u<=c;u++){const d=u/c;h.push({localPos:e.getPoint(d),tangent:e.getTangent(d).normalize()})}this.group.add(n),this.tracks.push({id:t.id,centerX:t.centerX,centerZ:t.centerZ,altitude:t.altitude,group:n,samples:h})}}sampleAt(t){let i=0,s=null;this.scratchDir.set(0,0,0);for(const o of this.tracks){const{dx:a,dz:l,distSq:c}=Qe(t.x,t.z,o.centerX,o.centerZ);if(c>360*360||Math.abs(t.y-o.altitude)>65)continue;const h=t.x+a,u=t.z+l;for(const d of o.samples){const f=h+d.localPos.x-t.x,g=o.altitude+d.localPos.y-t.y,_=u+d.localPos.z-t.z,m=f*f+g*g*1.6+_*_;if(m<1764){const p=Et(1-Math.sqrt(m)/42,0,1);p>i&&(i=p,s=o.id,this.scratchDir.copy(d.tangent))}}}return{inBreeze:i>.08,breezeId:s,strength:i,direction:this.scratchDir.clone()}}update(t,e,n){this.ribbonMaterial.uniforms.uTime.value=n,this.ribbonMaterial.uniforms.uColor.value.copy(t.cloudRim).lerp(new ct(16777215),.45);for(const i of this.tracks){const{dx:s,dz:o}=Qe(e.x,e.z,i.centerX,i.centerZ);i.group.position.set(e.x+s,i.altitude,e.z+o)}}}function Jh(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _r(r,t){let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967296}function ax(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s),l=_r(e,n),c=_r(e+1,n),h=_r(e,n+1),u=_r(e+1,n+1),d=l+(c-l)*o,f=h+(u-h)*o;return d+(f-d)*a}function Zc(r,t,e=4){let n=0,i=.5,s=1,o=0;for(let a=0;a<e;a++)n+=i*ax(r*s,t*s),o+=i,i*=.5,s*=2.03;return n/o}function lx(){if(typeof document>"u")return new Va(new Uint8Array([255,255,255,255]),1,1);const r=128,t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d");if(e){e.clearRect(0,0,r,r);const i=[{cx:.5,cy:.52,r:.46,a:.55},{cx:.37,cy:.55,r:.32,a:.35},{cx:.64,cy:.54,r:.33,a:.35},{cx:.48,cy:.39,r:.31,a:.35}];for(const s of i){const o=s.cx*r,a=s.cy*r,l=s.r*r,c=e.createRadialGradient(o,a,l*.08,o,a,l);c.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),c.addColorStop(.55,`rgba(255, 255, 255, ${s.a*.45})`),c.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=c,e.fillRect(0,0,r,r)}}const n=new Yd(t);return n.needsUpdate=!0,n}class cx{group=new Te;clusters=[];cumulusMaterial;wispMaterial;windSpeedX=2.6;windSpeedZ=1.35;constructor(t,e=42077){const n=Jh(e),i=[],s=(v,x,y,P)=>{for(const T of t){const{dist:C}=Qe(v,y,T.x,T.z),L=Math.abs(x-T.y);if(C<T.radius+P&&L<115)return!0}return!1},o=175;let a=0;for(;this.clusters.filter(v=>v.layer==="cumulus").length<o&&a<900;){a++;const v=(n()-.5)*Vn,x=(n()-.5)*Vn;if(Zc((v+4e3)*8e-4,(x+4e3)*8e-4,3)<.34&&n()<.72)continue;const P=165+Math.pow(n(),1.15)*255,T=.78+n()*.85,C=82*T;if(s(v,P,x,C*.72))continue;this.clusters.push({x:v,y:P+18*T,z:x,radius:C,height:46*T,layer:"cumulus"});const L=10+Math.floor(n()*8),b=n()*Math.PI*2,M=Math.cos(b),R=Math.sin(b);for(let O=0;O<L;O++){const F=O/L;let W,q,X,j,z,Y;if(F<.5){const rt=(n()-.5)*105*T,ft=(n()-.5)*58*T;W=rt*M-ft*R,q=rt*R+ft*M,X=(n()-.3)*10*T,j=(28+n()*24)*T,z=(15+n()*11)*T,Y=(26+n()*22)*T}else if(F<.82){const rt=(n()-.5)*72*T,ft=(n()-.5)*40*T;W=rt*M-ft*R,q=rt*R+ft*M,X=(12+n()*18)*T;const B=(22+n()*19)*T;j=B*(.95+n()*.25),z=B*(.8+n()*.25),Y=B*(.95+n()*.25)}else{const rt=(n()-.5)*38*T,ft=(n()-.5)*24*T;W=rt*M-ft*R,q=rt*R+ft*M,X=(24+n()*22)*T;const B=(18+n()*16)*T;j=B,z=B*(.92+n()*.2),Y=B}const nt=Et((X+12*T)/(52*T),0,1);i.push({x:qn(v+W),y:P+X,z:qn(x+q),sx:j,sy:z,sz:Y,rotY:n()*Math.PI*2,height01:nt,seed:n(),layer01:1})}}const l=220;for(let v=0;v<l;v++){const x=(n()-.5)*Vn,y=(n()-.5)*Vn;if(Zc((x-1900)*.001,(y+2300)*.001,3)<.24)continue;const T=50+n()*44,C=1+n()*.85;this.clusters.push({x,y:T+10,z:y,radius:105*C,height:30*C,layer:"sea"});const L=6+Math.floor(n()*5);for(let b=0;b<L;b++){const M=n()*Math.PI*2,R=Math.sqrt(n())*78*C,O=(1-R/(90*C))*16*C+(n()-.5)*8,F=(36+n()*30)*C,W=Et((O+8)/(30*C),.05,.92);i.push({x:qn(x+Math.cos(M)*R),y:T+O,z:qn(y+Math.sin(M)*R),sx:F*(1.1+n()*.35),sy:F*(.42+n()*.18),sz:F*(1.1+n()*.35),rotY:n()*Math.PI*2,height01:W,seed:n(),layer01:0})}}const c=new Ja(1,3),h=new Float32Array(i.length*4);for(let v=0;v<i.length;v++)h[v*4]=i[v].height01,h[v*4+1]=i[v].seed,h[v*4+2]=i[v].layer01,h[v*4+3]=Math.max(i[v].sx,i[v].sy,i[v].sz);c.setAttribute("aPuffMeta",new Ir(h,4)),this.cumulusMaterial=new ze({uniforms:{uTime:{value:0},uWrapAnchor:{value:new E},uWindOffset:{value:new ht},uSunDir:{value:new E(.4,.3,-.8).normalize()},uCloudLit:{value:new ct(16771532)},uCloudShadow:{value:new ct(9147832)},uCloudRim:{value:new ct(16760696)},uFogColor:{value:new ct(16037503)}},vertexShader:`
        attribute vec4 aPuffMeta;
        uniform float uTime;
        uniform vec3 uWrapAnchor;
        uniform vec2 uWindOffset;

        varying vec3 vNormalW;
        varying vec3 vWorldPos;
        varying float vHeight01;
        varying float vLayer01;
        varying float vCamDist;
        varying float vHorizonDist;

        void main() {
          vec3 axisX = instanceMatrix[0].xyz;
          vec3 axisY = instanceMatrix[1].xyz;
          vec3 axisZ = instanceMatrix[2].xyz;
          vec3 canonicalCenter = instanceMatrix[3].xyz;

          // GPU toroidal wrap + gentle wind drift
          vec2 driftedXZ = canonicalCenter.xz + uWindOffset * mix(0.55, 1.0, aPuffMeta.z);
          vec2 deltaXZ = mod(driftedXZ - uWrapAnchor.xz + ${Dc.toFixed(1)}, ${Vn.toFixed(1)}) - ${Dc.toFixed(1)};
          float bobY = sin(uTime * 0.24 + aPuffMeta.y * 6.28318) * 1.3;
          vec3 wrappedCenter = vec3(uWrapAnchor.x + deltaXZ.x, canonicalCenter.y + bobY, uWrapAnchor.z + deltaXZ.y);

          // Exact normal transform for R * diag(sx, sy, sz)
          vec3 worldNormal = normalize(
            (axisX / max(dot(axisX, axisX), 0.0001)) * normal.x +
            (axisY / max(dot(axisY, axisY), 0.0001)) * normal.y +
            (axisZ / max(dot(axisZ, axisZ), 0.0001)) * normal.z
          );

          // Organic cauliflower cumulus billow displacement
          float phase = aPuffMeta.y * 19.7;
          float lump =
            sin(normal.x * 3.7 + phase) * cos(normal.z * 3.5 - phase) * 0.11 +
            sin(normal.y * 5.3 + normal.x * 4.1 + phase * 1.3) * 0.065;
          // Flatter cloud bottoms, puffier tops
          float topMask = smoothstep(-0.35, 0.55, normal.y);
          vec3 displacedLocal = position * (1.0 + lump * mix(0.35, 1.0, topMask));

          // Smooth horizon shrink near wrap boundary so nothing ever pops at 2800m
          float horizDist = length(deltaXZ);
          float horizonScale = 1.0 - smoothstep(2180.0, 2560.0, horizDist);

          // Gentle near-lens parting when camera enters a cloud core so polygons never clip harshly
          float maxR = aPuffMeta.w;
          float centerCamDist = distance(wrappedCenter, cameraPosition);
          float nearPart = smoothstep(4.0, maxR * 0.62 + 12.0, centerCamDist);

          vec3 scaledOffset = (axisX * displacedLocal.x + axisY * displacedLocal.y + axisZ * displacedLocal.z) * horizonScale * nearPart;
          vec3 worldPos = wrappedCenter + scaledOffset;

          vNormalW = worldNormal;
          vWorldPos = worldPos;
          vHeight01 = clamp(aPuffMeta.x + normal.y * 0.24, 0.0, 1.0);
          vLayer01 = aPuffMeta.z;
          vCamDist = distance(worldPos, cameraPosition);
          vHorizonDist = horizDist;

          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform vec3 uCloudLit;
        uniform vec3 uCloudShadow;
        uniform vec3 uCloudRim;
        uniform vec3 uFogColor;

        varying vec3 vNormalW;
        varying vec3 vWorldPos;
        varying float vHeight01;
        varying float vLayer01;
        varying float vCamDist;
        varying float vHorizonDist;

        void main() {
          if (vHorizonDist > 2565.0) discard;

          vec3 N = normalize(vNormalW);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(vec3(uSunDir.x, max(uSunDir.y, 0.08), uSunDir.z));

          // Soft wrapped sun illumination (no harsh dark terminators)
          float halfLambert = dot(N, L) * 0.5 + 0.5;
          float sunWrap = smoothstep(0.16, 0.92, halfLambert);

          // Internal cloud vertical light gradient (bright sunlit crowns, cool sky-bounced bases)
          float crownLight = smoothstep(0.08, 0.92, vHeight01);
          float lightMix = clamp(sunWrap * 0.62 + crownLight * 0.48 - (1.0 - vLayer01) * 0.08, 0.0, 1.0);
          vec3 baseCol = mix(uCloudShadow, uCloudLit, lightMix);

          // Silver-lining forward scatter + soft rim glow
          float viewDotSun = max(dot(-V, L), 0.0);
          float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);
          float forwardScatter = pow(viewDotSun, 4.0) * (0.35 + 0.65 * fresnel);
          float skyRim = fresnel * (0.2 + 0.25 * crownLight);
          baseCol += uCloudRim * (forwardScatter * 0.52 + skyRim * 0.18);

          // Aerial perspective fog into horizon sky
          float distFog = 1.0 - exp(-pow(vCamDist * 0.00058, 1.65));
          float horizonFade = smoothstep(1850.0, 2480.0, vHorizonDist);
          float fogFactor = clamp(max(distFog, horizonFade), 0.0, 1.0);

          vec3 finalCol = mix(baseCol, uFogColor, fogFactor);
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `});const u=new wh(c,this.cumulusMaterial,i.length),d=new le;for(let v=0;v<i.length;v++){const x=i[v];d.position.set(x.x,x.y,x.z),d.rotation.set(0,x.rotY,0),d.scale.set(x.sx,x.sy,x.sz),d.updateMatrix(),u.setMatrixAt(v,d.matrix)}u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1,this.group.add(u);const f=260,g=new Float32Array(f*3),_=new Float32Array(f*2);for(let v=0;v<f;v++)g[v*3]=(n()-.5)*420,g[v*3+1]=(n()-.5)*180,g[v*3+2]=(n()-.5)*420,_[v*2]=16+n()*34,_[v*2+1]=n();const m=new Me;m.setAttribute("position",new me(g,3)),m.setAttribute("aWispMeta",new me(_,2)),this.wispMaterial=new ze({transparent:!0,depthWrite:!1,uniforms:{uAnchor:{value:new E},uWindOffset:{value:new ht},uColor:{value:new ct(16774372)},uCloudImmersion:{value:0},uPixelRatio:{value:1},uTex:{value:lx()}},vertexShader:`
        attribute vec2 aWispMeta;
        uniform vec3 uAnchor;
        uniform vec2 uWindOffset;
        uniform float uCloudImmersion;
        uniform float uPixelRatio;
        varying float vAlpha;

        void main() {
          vec3 box = vec3(420.0, 180.0, 420.0);
          vec3 drifted = position + vec3(uWindOffset.x * 1.3, 0.0, uWindOffset.y * 1.3);
          vec3 rel = mod(drifted - uAnchor + box * 0.5, box) - box * 0.5;
          vec3 worldPos = uAnchor + rel;

          float dist = length(rel);
          float outerFade = 1.0 - smoothstep(110.0, 205.0, dist);
          float nearFade = smoothstep(3.5, 16.0, dist);
          // Subtle sunlit mist wisps in open air, lush misty veil when passing inside a cloud
          float baseOpacity = mix(0.055, 0.34, uCloudImmersion);
          vAlpha = outerFade * nearFade * baseOpacity;

          vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          float sizeBoost = mix(0.55, 1.85, uCloudImmersion);
          gl_PointSize = clamp((aWispMeta.x * sizeBoost * uPixelRatio * 180.0) / max(-mvPos.z, 1.0), 2.0, 260.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform sampler2D uTex;
        varying float vAlpha;

        void main() {
          if (vAlpha < 0.004) discard;
          vec4 texCol = texture2D(uTex, gl_PointCoord);
          float a = texCol.a * vAlpha;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor, a);
        }
      `});const p=new qa(m,this.wispMaterial);p.frustumCulled=!1,p.renderOrder=15,this.group.add(p)}getWindOffset(t,e=new ht){return e.set(t*this.windSpeedX,t*this.windSpeedZ)}sampleCloudDensity(t,e){const n=e*this.windSpeedX,i=e*this.windSpeedZ;let s=0;for(let o=0;o<this.clusters.length;o++){const a=this.clusters[o],l=Math.abs(t.y-a.y);if(l>a.height*1.15)continue;const c=a.layer==="cumulus"?1:.55,h=a.x+n*c,u=a.z+i*c,{distSq:d}=Qe(t.x,t.z,h,u),f=a.radius*.92;if(d>f*f)continue;const g=1-Math.sqrt(d)/f,_=1-l/(a.height*1.15),m=Et(g*_*2.1,0,1);if(m>s&&(s=m,s>=.98))break}return s}update(t,e,n,i,s){const o=this.cumulusMaterial.uniforms.uWindOffset.value;this.getWindOffset(n,o),this.cumulusMaterial.uniforms.uTime.value=n,this.cumulusMaterial.uniforms.uWrapAnchor.value.copy(e),this.cumulusMaterial.uniforms.uSunDir.value.copy(t.sunDirection),this.cumulusMaterial.uniforms.uCloudLit.value.copy(t.cloudLit),this.cumulusMaterial.uniforms.uCloudShadow.value.copy(t.cloudShadow),this.cumulusMaterial.uniforms.uCloudRim.value.copy(t.cloudRim),this.cumulusMaterial.uniforms.uFogColor.value.copy(t.horizon),this.wispMaterial.uniforms.uAnchor.value.copy(e),this.wispMaterial.uniforms.uWindOffset.value.copy(o),this.wispMaterial.uniforms.uColor.value.copy(t.cloudLit).lerp(t.horizon,.25),this.wispMaterial.uniforms.uCloudImmersion.value=i,this.wispMaterial.uniforms.uPixelRatio.value=Math.min(s,2)}}class hx{group=new Te;domeMaterial;starMaterial;cirrusMaterial;cirrusMesh;constructor(){const t=new Br(3600,48,32);this.domeMaterial=new ze({side:Ue,depthWrite:!1,uniforms:{uZenith:{value:new ct(3892121)},uMidSky:{value:new ct(9084347)},uHorizon:{value:new ct(16037503)},uLowerHaze:{value:new ct(15051394)},uSunColor:{value:new ct(16766095)},uSunGlow:{value:new ct(16093016)},uSunDir:{value:new E(.5,.2,-.8).normalize()},uMoonOpacity:{value:0}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uZenith;
        uniform vec3 uMidSky;
        uniform vec3 uHorizon;
        uniform vec3 uLowerHaze;
        uniform vec3 uSunColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        uniform float uMoonOpacity;

        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          float y = dir.y;

          // Smooth multi-stop sky gradient
          vec3 sky;
          if (y >= 0.0) {
            float tLow = smoothstep(0.0, 0.26, y);
            float tHigh = smoothstep(0.18, 0.88, y);
            sky = mix(uHorizon, uMidSky, tLow);
            sky = mix(sky, uZenith, tHigh);
          } else {
            float tDown = smoothstep(0.0, -0.42, y);
            sky = mix(uHorizon, uLowerHaze, tDown);
          }

          // Sun forward-scatter glow & soft disc
          vec3 sunDir = normalize(uSunDir);
          float sunCos = max(dot(dir, sunDir), 0.0);
          float sunAbove = smoothstep(-0.14, 0.05, sunDir.y);

          float wideGlow = pow(sunCos, 5.0) * 0.26 * sunAbove;
          float tightGlow = pow(sunCos, 38.0) * 0.38 * sunAbove;
          float horizonBand = pow(max(1.0 - abs(y) * 3.8, 0.0), 2.0) * pow(sunCos, 2.5) * 0.22 * sunAbove;
          sky += uSunGlow * (wideGlow + horizonBand) + uSunColor * tightGlow;

          float sunDisc = smoothstep(0.99855, 0.99935, sunCos) * smoothstep(-0.04, 0.02, y) * sunAbove;
          sky = mix(sky, uSunColor * 1.25, sunDisc);

          // Gentle moon opposite the sun during twilight & night
          if (uMoonOpacity > 0.01 && y > -0.02) {
            vec3 moonDir = normalize(vec3(-sunDir.x, max(0.34, -sunDir.y + 0.22), -sunDir.z));
            float moonCos = max(dot(dir, moonDir), 0.0);
            float moonHalo = pow(moonCos, 55.0) * 0.22 * uMoonOpacity;
            float moonDisc = smoothstep(0.9991, 0.99955, moonCos) * uMoonOpacity;
            // Subtle crescent shading
            vec3 offsetDir = normalize(moonDir + vec3(0.018, -0.01, 0.012));
            float shadowMask = smoothstep(0.99915, 0.9996, max(dot(dir, offsetDir), 0.0));
            float crescent = clamp(moonDisc * (1.0 - shadowMask * 0.65), 0.0, 1.0);
            vec3 moonTint = vec3(0.92, 0.95, 1.0);
            sky += moonTint * moonHalo;
            sky = mix(sky, moonTint, crescent * 0.92);
          }

          gl_FragColor = vec4(sky, 1.0);
        }
      `});const e=new se(t,this.domeMaterial);e.renderOrder=-100,e.frustumCulled=!1,this.group.add(e);const n=Jh(90421),i=1100,s=new Float32Array(i*3),o=new Float32Array(i*2);for(let h=0;h<i;h++){const u=n()*Math.PI*2,d=.04+n()*.96,f=Math.sqrt(Math.max(0,1-d*d)),g=3300;s[h*3]=g*f*Math.cos(u),s[h*3+1]=g*d,s[h*3+2]=g*f*Math.sin(u),o[h*2]=1.2+Math.pow(n(),2.4)*2.8,o[h*2+1]=n()*Math.PI*2}const a=new Me;a.setAttribute("position",new me(s,3)),a.setAttribute("aStarMeta",new me(o,2)),this.starMaterial=new ze({transparent:!0,depthWrite:!1,blending:Er,uniforms:{uOpacity:{value:0},uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
        attribute vec2 aStarMeta;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vWarmth;

        void main() {
          vec3 dir = normalize(position);
          float horizonFade = smoothstep(0.03, 0.28, dir.y);
          float twinkle = 0.72 + 0.28 * sin(uTime * 1.7 + aStarMeta.y * 3.0);
          vAlpha = horizonFade * twinkle;
          vWarmth = fract(aStarMeta.y * 1.37);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aStarMeta.x * uPixelRatio;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying float vAlpha;
        varying float vWarmth;

        void main() {
          if (uOpacity <= 0.005) discard;
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c) * 2.0;
          float falloff = smoothstep(1.0, 0.1, d);
          vec3 coolStar = vec3(0.82, 0.9, 1.0);
          vec3 warmStar = vec3(1.0, 0.91, 0.78);
          vec3 col = mix(coolStar, warmStar, vWarmth);
          gl_FragColor = vec4(col, falloff * vAlpha * uOpacity);
        }
      `});const l=new qa(a,this.starMaterial);l.renderOrder=-95,l.frustumCulled=!1,this.group.add(l);const c=new ks(5400,5400,1,1);c.rotateX(Math.PI*.5),this.cirrusMaterial=new ze({transparent:!0,depthWrite:!1,side:We,uniforms:{uColor:{value:new ct(16773596)},uTime:{value:0},uCameraXZ:{value:new ht}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vLocalPos;
        void main() {
          vUv = uv;
          vLocalPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uTime;
        uniform vec2 uCameraXZ;
        varying vec3 vLocalPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec2 worldXZ = vLocalPos.xz + uCameraXZ;
          // Stretched anisotropic UV for delicate wind-streaked cirrus
          vec2 p = vec2(worldXZ.x * 0.00055 + uTime * 0.003, worldXZ.y * 0.0017 - uTime * 0.0015);
          float n = noise(p) * 0.55 + noise(p * 2.3 + 4.1) * 0.3 + noise(p * 5.1 - 2.7) * 0.15;
          float wisps = smoothstep(0.54, 0.84, n);

          float radialDist = length(vLocalPos.xz);
          float edgeFade = 1.0 - smoothstep(1300.0, 2550.0, radialDist);

          float alpha = wisps * edgeFade * 0.22;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),this.cirrusMesh=new se(c,this.cirrusMaterial),this.cirrusMesh.position.y=740,this.cirrusMesh.renderOrder=-80,this.cirrusMesh.frustumCulled=!1,this.group.add(this.cirrusMesh)}update(t,e,n,i){this.group.position.set(e.x,0,e.z),this.group.children[0].position.y=e.y,this.group.children[1].position.y=e.y,this.cirrusMesh.position.y=920,this.domeMaterial.uniforms.uZenith.value.copy(t.zenith),this.domeMaterial.uniforms.uMidSky.value.copy(t.midSky),this.domeMaterial.uniforms.uHorizon.value.copy(t.horizon),this.domeMaterial.uniforms.uLowerHaze.value.copy(t.lowerHaze),this.domeMaterial.uniforms.uSunColor.value.copy(t.sunColor),this.domeMaterial.uniforms.uSunGlow.value.copy(t.sunGlow),this.domeMaterial.uniforms.uSunDir.value.copy(t.sunDirection),this.domeMaterial.uniforms.uMoonOpacity.value=t.moonOpacity,this.starMaterial.uniforms.uOpacity.value=t.starOpacity,this.starMaterial.uniforms.uTime.value=n,this.starMaterial.uniforms.uPixelRatio.value=Math.min(i,2),this.cirrusMaterial.uniforms.uColor.value.copy(t.cloudRim),this.cirrusMaterial.uniforms.uTime.value=n,this.cirrusMaterial.uniforms.uCameraXZ.value.set(e.x,e.z)}}async function ux(){const r=document.getElementById("sky-canvas"),t=document.getElementById("ui-root");if(!r||!t)return;const e=new Y_,n=new D_;n.setPreferences(e.getState().soundEnabled,e.getState().soundVolume);const i=new Hv({canvas:r,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight),i.toneMapping=$c,i.toneMappingExposure=1.06;const s=new Ud,o=new Ha(16037503,46e-5);s.fog=o;const a=new Ne(55,window.innerWidth/window.innerHeight,.6,5200),l=new Of(13094886,14064244,1.05);s.add(l);const c=new zh(16766095,1.5);s.add(c);const h=new hx;s.add(h.group);const u=V_();Xc(.61,u),h.update(u,a.position,0,i.getPixelRatio()),i.render(s,a);const d=ex(t),f=new I_;await f.preloadAll((B,N)=>d.setProgress(B,N));const g=new j_(f);s.add(g.group);const _=new cx(g.exclusions);s.add(_.group);const m=new ox;s.add(m.group);const p=new Yv(Eo(e.getState().paletteId),f);s.add(p.group);const v=new qv;v.syncObject3D(p.group);const x=new H_(a,r),y=x.walkController;let P=.61,T=.61;const C=B=>{switch(n.unlockFromGesture(),B){case"harry-chirp":n.playHarryChirp();break;case"harry-crunch-purr":n.playHarryCrunchAndPurr();break;case"gio-purr-rub":n.playGioPurrRub();break;case"gio-snub-dry":n.playGioSnubDryFood();break;case"gio-wet-can-pop":n.playWetCanPopOpen();break;case"gio-wet-feast":n.playGioFeastPurr();break}},L=B=>{if(n.unlockFromGesture(),B.activityKind==="kitchen"){v.setTelegraphNotch("stop"),y.clearClickWalkTarget(),g.triggerHavenActivity(B.id),R.openKitchenModal();return}const N=x.mode==="walk-island"&&y.activeIslandId===B.id,K=g.triggerHavenActivity(B.id,N,C);if(!(!K||K.catBehaviorHandledSound))switch(B.activityKind){case"penny":n.playPennyCuddleOrChomp(!!K.pennyChomped);break;case"satisfactory":n.playSatisfactoryOverclock();break;case"sungate":case"observatory":n.playBreezeShimmer();break;case"bell-gio":n.playBellweatherGong();break;case"balloons-harry":n.playBalloonBurnerWhoosh();break;case"hearthstone":n.playLegendarySlam();break;case"tennis":n.playTennisVolley();break;case"hyrax-awawa":n.playHyraxAwawaSwarm();break}},b=()=>{if(n.unlockFromGesture(),x.mode==="walk-cabin")return x.setMode("gondola");const B=x.mode==="walk-island"?"aft-deck":x.mode==="chase"?"intro-cabin":"nose";return x.setMode("walk-cabin",B)},M=()=>{if(n.unlockFromGesture(),x.mode==="walk-island")return x.setMode("walk-cabin","aft-deck");const B=g.getNearestInteractiveHaven(v.position);if(!B)return x.mode;g.update(.016,0,u,v.position);const N=g.getHavenGroup(B.id);return!N||!y.enterIsland(B.id,N,g.getHavenLandingPreset(B.id),g.getHavenCollider(B.id))?x.mode:(v.setTelegraphNotch("stop"),v.forwardSpeed*=.1,x.setMode("walk-island"))},R=new sx(t,e,{onSetThrottleDirect:B=>{n.unlockFromGesture(),x.mode!=="walk-island"&&(v.throttle=Et(B,-.26,1))},onWheelSteerChannel:B=>O.setHelmChannel("steer",B),onLeverLiftChannel:B=>O.setHelmChannel("lift",B),onTriggerIslandActivity:B=>{R.dismissControlsHint(),L(B)},onToggleCamera:()=>x.toggleMode(),onToggleWalkCabin:()=>b(),onToggleWalkIsland:()=>M(),onReturnToChaseCamera:()=>x.setMode("chase"),onSkipIntroOrbit:()=>{n.unlockFromGesture(),x.skipToIntroZoom(p)},onSelectSkyMood:B=>{e.setSkyMood(B)},onSelectPalette:B=>{e.setPaletteId(B)&&p.setPalette(Eo(B))},onKitchenSizzleSound:()=>n.playKitchenBaste(),onKitchenPlateSound:()=>n.playKitchenPlated(),onKitchenDishCompletedIn3D:()=>{g.triggerHavenActivity("kettle-teahouse")}});x.setOnUserLookInput(()=>R.dismissControlsHint()),x.startIntroSequence(()=>{R.updateCameraLabel("walk-cabin"),R.showControlsHint()}),R.syncIntroState(x.getIntroState());const O=new G_({isWalkingMode:()=>x.isWalking(),isAshoreMode:()=>x.mode==="walk-island",isKitchenOpen:()=>R.isKitchenOpen(),isLogbookOpen:()=>R.isLogbookOpen(),isIntroLockingControls:()=>x.isIntroActive(),onEscape:()=>R.closeActiveOverlay(),onUserControlInteraction:()=>{x.isIntroActive()?x.skipToIntroZoom(p):R.dismissControlsHint()},onSelectNotch:B=>{x.mode!=="walk-island"&&v.setTelegraphNotch(B)},onTriggerIslandActivity:()=>{if(R.isAnyOverlayOpen())return;if(R.dismissControlsHint(),x.mode==="walk-island"&&y.activeIslandId){const N=En.find(K=>K.id===y.activeIslandId);if(N){L(N);return}}const B=g.getNearestInteractiveHaven(v.position);B&&L(B)},onToggleCamera:()=>{R.dismissControlsHint();const B=x.toggleMode();R.updateCameraLabel(B)},onToggleWalkCabin:()=>{R.dismissControlsHint();const B=b();R.updateCameraLabel(B)},onToggleWalkIsland:()=>{R.dismissControlsHint();const B=M();R.updateCameraLabel(B)},onRecenterCamera:()=>{R.dismissControlsHint(),x.recenterBehindBow()},onToggleCompass:()=>{R.dismissControlsHint(),e.setCompassVisible(!e.getState().compassVisible)},onToggleLogbook:()=>{R.dismissControlsHint(),y.clearClickWalkTarget(),R.toggleLogbook()},onToggleZen:()=>{R.dismissControlsHint(),e.setZenMode(!e.getState().zenMode)},onToggleMute:()=>e.setSoundEnabled(!e.getState().soundEnabled),onFirstGesture:()=>n.unlockFromGesture(),onGamepadLook:(B,N)=>{R.dismissControlsHint(),x.nudgeLook(B,N)}}),F=new sp,W=new ht;r.addEventListener("pointerdown",B=>{W.set(B.clientX,B.clientY)}),r.addEventListener("pointerup",B=>{if(x.isIntroActive()){x.skipToIntroZoom(p);return}if(R.isAnyOverlayOpen()||Math.hypot(B.clientX-W.x,B.clientY-W.y)>7)return;R.dismissControlsHint();const N=r.getBoundingClientRect(),K=new ht((B.clientX-N.left)/N.width*2-1,-((B.clientY-N.top)/N.height)*2+1);if(F.setFromCamera(K,a),x.mode==="walk-cabin"){const at=p.raycastGondolaInteraction(F);if(at?.kind==="helm"){const _t=x.setMode("gondola");R.updateCameraLabel(_t);return}if(at?.kind==="floor"){y.setClickWalkTargetWorld(at.point,p.group,null);return}}if(x.mode==="walk-island"){const at=p.raycastGondolaInteraction(F);if(at){const _t=g.getNearestOpaqueHitDistance(F);if(at.distance<_t){const vt=x.setMode("walk-cabin","aft-deck");R.updateCameraLabel(vt);return}}}const it=x.mode==="walk-island"?y.activeIslandId:null,J=g.raycastDetailedInteraction(F,it,C);if(J){if(J.kind==="reboard-airship"){const at=x.setMode("walk-cabin","aft-deck");R.updateCameraLabel(at);return}J.kind==="haven-activity"?L(J.haven):J.kind==="landmark-only"?(n.unlockFromGesture(),J.havenId==="bellweather-spire"?n.playBellweatherGong():J.havenId==="festival-mooring"?n.playBalloonBurnerWhoosh():J.havenId==="nimbus-lighthouse"&&n.playBreezeShimmer()):J.kind==="walk-ground"&&it&&y.setClickWalkTargetWorld(J.point,p.group,g.getHavenGroup(it))}}),e.subscribe(B=>{n.setPreferences(B.soundEnabled,B.soundVolume),p.setPalette(Eo(B.paletteId))});let q=!1;window.__cloudcruiser={ready:!0,setRenderPaused:B=>{q=!!B},stepFrames:(B=1,N=.033)=>{for(let K=0;K<B;K++)rt(N,N,K===B-1)},getIntroState:()=>x.getIntroState(),isControlsHintVisible:()=>R.isControlsHintVisible(),dismissControlsHint:()=>R.dismissControlsHint(),skipIntro:()=>{x.cancelIntro();const B=x.setMode("walk-cabin","intro-cabin");R.syncIntroState(x.getIntroState()),R.updateCameraLabel(B),R.showControlsHint()},teleportNearHaven:(B,N=0,K=14,it=68,J="stop",at=38)=>{const _t=En.find(vt=>vt.id===B);return _t?(x.cancelIntro(),R.syncIntroState(x.getIntroState()),x.mode!=="chase"&&(x.setMode("chase"),R.updateCameraLabel("chase")),v.position.set(_t.x+N,_t.y+K,_t.z+it),v.yaw=Math.atan2(-N,it),v.setTelegraphNotch(J),v.forwardSpeed=J==="stop"?0:J==="idle"||J==="slow"?Le*Ar:18,v.syncObject3D(p.group),g.update(.016,0,u,v.position),x.recenterBehindBow(),x.snapImmediate(at),!0):!1},triggerHaven:B=>{const N=En.find(K=>K.id===B);N&&L(N)},setSkyMood:B=>{e.setSkyMood(B);const N=Ur.find(K=>K.id===B);N?.fixedTime!==void 0&&(T=N.fixedTime,P=N.fixedTime)},setCameraMode:(B,N="nose")=>{x.cancelIntro(),R.syncIntroState(x.getIntroState());const K=x.setMode(B,N);R.updateCameraLabel(K)},setCabinWalkPose:(B,N,K=0,it=-.05)=>{x.cancelIntro(),R.syncIntroState(x.getIntroState()),x.setMode("walk-cabin"),R.updateCameraLabel("walk-cabin");const J=y.constrainCabinPoint(B,N);y.cabinLocalPos.set(J.x,y.layout.floorY,J.z),y.lookYaw=K,y.lookPitch=it},stepAshore:B=>{if(x.cancelIntro(),R.syncIntroState(x.getIntroState()),B){const K=En.find(it=>it.id===B);K&&(x.mode==="walk-island"&&x.setMode("chase"),v.position.set(K.x,K.y+12,K.z+52),v.yaw=0,v.forwardSpeed=0,v.setTelegraphNotch("stop"),v.syncObject3D(p.group),g.update(.016,0,u,v.position))}const N=M();return R.updateCameraLabel(N),N==="walk-island"},setIslandWalkPose:(B,N,K=0,it=-.05)=>{if(x.mode!=="walk-island"||!y.activeIslandId)return!1;const J=g.getHavenGroup(y.activeIslandId);return y.setIslandPose(J,B,N,K,it)},interactGioFood:B=>{const N=g.getGioBehavior();return N?(B==="rub"?N.interactWithGio(C):B==="dry"?N.tryDryFood(C):N.serveWetFood(C),!0):!1},interactHarry:()=>{const B=g.getHarryBehavior();return B?B.interact(C):!1},nudgeCamera:(B,N)=>x.nudgeLook(B,N),openKitchen:()=>{x.cancelIntro(),R.syncIntroState(x.getIntroState()),v.setTelegraphNotch("stop"),y.clearClickWalkTarget(),R.openKitchenModal()},toggleLogbook:B=>{y.clearClickWalkTarget(),R.toggleLogbook(B)}},window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight)});let X=performance.now(),j=0,z=0,Y=null,nt=0;function rt(B,N,K=!0){j+=B;const it=e.getState(),J=Ur.find(A=>A.id===it.skyMood);if(J?.fixedTime!==void 0){let A=J.fixedTime-T;A>.5&&(A-=1),A<-.5&&(A+=1),T=((T+A*Math.min(1,B*1.8))%1+1)%1,P=T}else P=(P+B/720)%1,T=P;Xc(T,u);const at=R.isAnyOverlayOpen(),_t=at?{throttleAdjust:0,steer:0,lift:0}:O.sample(B);x.mode==="walk-island"&&(v.throttle=0,v.forwardSpeed=ae(v.forwardSpeed,0,4,B));const vt=m.sampleAt(v.position);nt>0&&(nt-=B),vt.inBreeze&&vt.breezeId!==Y&&nt<=0?(Y=vt.breezeId,nt=6,e.recordBreezeCaught(),n.playBreezeShimmer()):vt.inBreeze||(Y=null);const Yt=v.step(B,_t,x.mode!=="walk-island"&&vt.inBreeze?{strength:vt.strength,direction:vt.direction}:null,g.obstacles);x.mode!=="walk-island"&&e.recordDistance(Yt),(v.lastWrapShiftX!==0||v.lastWrapShiftZ!==0)&&x.shiftOrigin(v.lastWrapShiftX,v.lastWrapShiftZ);const Lt=it.pinnedHavenId?En.find(A=>A.id===it.pinnedHavenId)??null:null,he=Xv(v.position.x,v.position.z,v.yaw,Lt);v.syncObject3D(p.group),p.updateAnimation(B,j,v.throttle,v.forwardSpeed,_t.steer,_t.lift,u.lanternGlow,he);const I=g.checkDiscoveries(v.position,e.getVisitedSet());for(const A of I)if(A.archFlyThrough)e.recordSungatePass(),n.playBreezeShimmer();else if(A.bellChime)n.playBellweatherGong();else{const S=e.recordHavenVisit(A.haven.id,T);n.playHavenChime(S.firstVisit)}const Se=x.mode==="walk-island"?y.activeIslandId:null,Vt=Se?g.getHavenGroup(Se):null;if(!x.isIntroActive()&&x.isWalking()){const A=at?{forward:0,strafe:0,turnYaw:0}:O.sampleWalk(B),S=y.update(B,A,p.group,Vt,H=>n.playDeckFootstep(H),at);x.applyFirstPersonPose(S.eyeWorldPos,S.lookTargetWorldPos)}else x.update(B,v,p,N);R.syncIntroState(x.getIntroState());const Ot=x.mode==="walk-island"?a.position:v.position,At=_.sampleCloudDensity(Ot,j);z=ae(z,At,2.6,B),l.color.copy(u.ambientSky),l.groundColor.copy(u.ambientGround),l.intensity=u.ambientIntensity,c.color.copy(u.sunColor),c.intensity=u.sunIntensity,c.position.set(u.sunDirection.x,Math.max(u.sunDirection.y,.22),u.sunDirection.z).normalize().multiplyScalar(400),o.color.copy(u.horizon).lerp(u.cloudLit,z*.65),o.density=pe(46e-5,.0085,z);const ne=i.getPixelRatio();h.update(u,a.position,j,ne),_.update(u,Ot,j,z,ne),m.update(u,Ot,j),g.update(B,j,u,Ot,Se,y.getIslandPlayerLocalXZ(),C);const wt=Se?En.find(A=>A.id===Se)??null:g.getNearestInteractiveHaven(v.position);n.updateContinuous(v.getHorizontalSpeed(),v.throttle,Ot.y,z),R.updateFrame(B,v,_t,z,wt),K&&i.render(s,a)}function ft(B){requestAnimationFrame(ft);const N=(B-X)/1e3;if(X=B,q)return;const K=Math.min(Math.max(N,.001),.08),it=Math.min(Math.max(N,.001),.35);rt(K,it)}requestAnimationFrame(ft)}ux();
