(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const aa="172",xh=0,Ga=1,yh=2,vc=1,Mh=2,Mn=3,Rn=0,Le=1,ze=2,Xn=0,Ii=1,hr=2,Va=3,Wa=4,Sh=5,si=100,bh=101,wh=102,Th=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,go=204,_o=205,Lh=206,Ih=207,Dh=208,kh=209,Nh=210,Uh=211,Fh=212,Oh=213,Bh=214,vo=0,xo=1,yo=2,Ui=3,Mo=4,So=5,bo=6,wo=7,xc=0,zh=1,Hh=2,Yn=0,Gh=1,Vh=2,Wh=3,yc=4,Xh=5,Yh=6,qh=7,Xa="attached",Kh="detached",Mc=300,Fi=301,Oi=302,To=303,Eo=304,xr=306,Bi=1e3,Hn=1001,ur=1002,Ie=1003,Sc=1004,as=1005,He=1006,ir=1007,Tn=1008,Pn=1009,bc=1010,wc=1011,ps=1012,la=1013,ai=1014,rn=1015,vs=1016,ca=1017,ha=1018,zi=1020,Tc=35902,Ec=1021,Ac=1022,Ke=1023,Cc=1024,Rc=1025,Di=1026,Hi=1027,ua=1028,da=1029,Pc=1030,fa=1031,pa=1033,sr=33776,rr=33777,or=33778,ar=33779,Ao=35840,Co=35841,Ro=35842,Po=35843,Lo=36196,Io=37492,Do=37496,ko=37808,No=37809,Uo=37810,Fo=37811,Oo=37812,Bo=37813,zo=37814,Ho=37815,Go=37816,Vo=37817,Wo=37818,Xo=37819,Yo=37820,qo=37821,lr=36492,Ko=36494,Zo=36495,Lc=36283,jo=36284,$o=36285,Jo=36286,Ic=2200,Dc=2201,Zh=2202,ms=2300,gs=2301,wr=2302,Ri=2400,Pi=2401,dr=2402,ma=2500,jh=2501,$h=0,kc=1,Qo=2,Jh=3200,Qh=3201,Nc=0,tu=1,Bn="",ye="srgb",De="srgb-linear",fr="linear",ne="srgb",ui=7680,Ya=519,eu=512,nu=513,iu=514,Uc=515,su=516,ru=517,ou=518,au=519,ta=35044,qa="300 es",En=2e3,pr=2001;class ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ka=1234567;const hs=Math.PI/180,Gi=180/Math.PI;function on(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[r&255]+be[r>>8&255]+be[r>>16&255]+be[r>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function zt(r,t,e){return Math.max(t,Math.min(e,r))}function ga(r,t){return(r%t+t)%t}function lu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function cu(r,t,e){return r!==t?(e-r)/(t-r):0}function us(r,t,e){return(1-e)*r+e*t}function hu(r,t,e,n){return us(r,t,1-Math.exp(-e*n))}function uu(r,t=1){return t-Math.abs(ga(r,t*2)-t)}function du(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function fu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function pu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function mu(r,t){return r+Math.random()*(t-r)}function gu(r){return r*(.5-Math.random())}function _u(r){r!==void 0&&(Ka=r);let t=Ka+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vu(r){return r*hs}function xu(r){return r*Gi}function yu(r){return(r&r-1)===0&&r!==0}function Mu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Su(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function bu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:hs,RAD2DEG:Gi,generateUUID:on,clamp:zt,euclideanModulo:ga,mapLinear:lu,inverseLerp:cu,lerp:us,damp:hu,pingpong:uu,smoothstep:du,smootherstep:fu,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:_u,degToRad:vu,radToDeg:xu,isPowerOfTwo:yu,ceilPowerOfTwo:Mu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:bu,normalize:ee,denormalize:nn};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,i,s,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],M=i[4],x=i[7],C=i[2],T=i[5],A=i[8];return s[0]=o*_+a*v+l*C,s[3]=o*g+a*M+l*T,s[6]=o*p+a*x+l*A,s[1]=c*_+h*v+u*C,s[4]=c*g+h*M+u*T,s[7]=c*p+h*x+u*A,s[2]=d*_+f*v+m*C,s[5]=d*g+f*M+m*T,s[8]=d*p+f*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tr.makeScale(t,e)),this}rotate(t){return this.premultiply(Tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tr=new kt;function Fc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function _s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wu(){const r=_s("canvas");return r.style.display="block",r}const Za={};function Ci(r){r in Za||(Za[r]=!0,console.warn(r))}function Tu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Eu(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Au(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ja=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$a=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const r={enabled:!0,workingColorSpace:De,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ne&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[De]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:ja,fromXYZ:$a,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:ja,fromXYZ:$a,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),r}const Xt=Cu();function Cn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ki(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let di;class Ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=_s("canvas")),di.width=t.width,di.height=t.height;const n=di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_s("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Cn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=on(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Er(i[o].image)):s.push(Er(i[o]))}else s=Er(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Er(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ru.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;class pe extends ci{constructor(t=pe.DEFAULT_IMAGE,e=pe.DEFAULT_MAPPING,n=Hn,i=Hn,s=He,o=Tn,a=Ke,l=Pn,c=pe.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=on(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pe.DEFAULT_IMAGE=null;pe.DEFAULT_MAPPING=Mc;pe.DEFAULT_ANISOTROPY=1;class Zt{constructor(t=0,e=0,n=0,i=1){Zt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,C=(p+1)/2,T=(h+d)/4,A=(u+_)/4,L=(m+g)/4;return M>x&&M>C?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=A/n):x>C?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=L/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=A/s,i=L/s),this.set(n,i,s,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Oc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bc extends pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ge{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),T=Math.atan2(C,p*v);g=Math.sin(g*T)/C,a=Math.sin(a*T)/C}const x=a*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new R,Ja=new Ge;class Ln{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Je):Je.fromBufferAttribute(s,o),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Es.subVectors(this.max,Ji),fi.subVectors(t.a,Ji),pi.subVectors(t.b,Ji),mi.subVectors(t.c,Ji),In.subVectors(pi,fi),Dn.subVectors(mi,pi),Zn.subVectors(fi,mi);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-Zn.y,Zn.x,0];return!Cr(e,fi,pi,mi,Es)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,fi,pi,mi,Es))?!1:(As.crossVectors(In,Dn),e=[As.x,As.y,As.z],Cr(e,fi,pi,mi,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mn=[new R,new R,new R,new R,new R,new R,new R,new R],Je=new R,Ts=new Ln,fi=new R,pi=new R,mi=new R,In=new R,Dn=new R,Zn=new R,Ji=new R,Es=new R,As=new R,jn=new R;function Cr(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){jn.fromArray(r,s);const a=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ku=new Ln,Qi=new R,Rr=new R;class un{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ku.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Rr)),this.expandByPoint(Qi.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new R,Pr=new R,Cs=new R,kn=new R,Lr=new R,Rs=new R,Ir=new R;class xs{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Pr.copy(t).add(e).multiplyScalar(.5),Cs.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Pr);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Cs),a=kn.dot(this.direction),l=-kn.dot(Cs),c=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Pr).addScaledVector(Cs,d),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),i=gn.dot(gn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,i,s){Lr.subVectors(e,t),Rs.subVectors(n,t),Ir.crossVectors(Lr,Rs);let o=this.direction.dot(Ir),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const l=a*this.direction.dot(Rs.crossVectors(kn,Rs));if(l<0)return null;const c=a*this.direction.dot(Lr.cross(kn));if(c<0||l+c>o)return null;const h=-a*kn.dot(Ir);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,m,_,g){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/gi.setFromMatrixColumn(t,0).length(),s=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Uu)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Nn.crossVectors(n,Oe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Nn.crossVectors(n,Oe)),Nn.normalize(),Ps.crossVectors(Oe,Nn),i[0]=Nn.x,i[4]=Ps.x,i[8]=Oe.x,i[1]=Nn.y,i[5]=Ps.y,i[9]=Oe.y,i[2]=Nn.z,i[6]=Ps.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],M=n[7],x=n[11],C=n[15],T=i[0],A=i[4],L=i[8],w=i[12],y=i[1],P=i[5],V=i[9],F=i[13],Y=i[2],q=i[6],X=i[10],B=i[14],O=i[3],et=i[7],U=i[11],Z=i[15];return s[0]=o*T+a*y+l*Y+c*O,s[4]=o*A+a*P+l*q+c*et,s[8]=o*L+a*V+l*X+c*U,s[12]=o*w+a*F+l*B+c*Z,s[1]=h*T+u*y+d*Y+f*O,s[5]=h*A+u*P+d*q+f*et,s[9]=h*L+u*V+d*X+f*U,s[13]=h*w+u*F+d*B+f*Z,s[2]=m*T+_*y+g*Y+p*O,s[6]=m*A+_*P+g*q+p*et,s[10]=m*L+_*V+g*X+p*U,s[14]=m*w+_*F+g*B+p*Z,s[3]=v*T+M*y+x*Y+C*O,s[7]=v*A+M*P+x*q+C*et,s[11]=v*L+M*V+x*X+C*U,s[15]=v*w+M*F+x*B+C*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+g*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,x=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,C=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,T=e*v+n*M+i*x+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=v*A,t[1]=(_*d*s-u*g*s-_*i*f+n*g*f+u*i*p-n*d*p)*A,t[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*p+n*l*p)*A,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=M*A,t[5]=(h*g*s-m*d*s+m*i*f-e*g*f-h*i*p+e*d*p)*A,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*A,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=x*A,t[9]=(m*u*s-h*_*s-m*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(o*_*s-m*a*s+m*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=C*A,t[13]=(h*_*i-m*u*i+m*n*d-e*_*d-h*n*g+e*u*g)*A,t[14]=(m*a*i-o*_*i-m*n*l+e*_*l+o*n*g-e*a*g)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,m=s*u,_=o*h,g=o*u,p=a*u,v=l*c,M=l*h,x=l*u,C=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+x)*C,i[2]=(m-M)*C,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(d+p))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+M)*A,i[9]=(g-v)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=gi.set(i[0],i[1],i[2]).length();const o=gi.set(i[4],i[5],i[6]).length(),a=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);const c=1/s,h=1/o,u=1/a;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=En){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(a===En)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===pr)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=En){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let m,_;if(a===En)m=(o+s)*u,_=-2*u;else if(a===pr)m=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gi=new R,Qe=new Nt,Nu=new R(0,0,0),Uu=new R(1,1,1),Nn=new R,Ps=new R,Oe=new R,Qa=new Nt,tl=new Ge;class hn{constructor(t=0,e=0,n=0,i=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class _a{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fu=0;const el=new R,_i=new Ge,_n=new Nt,Ls=new R,ts=new R,Ou=new R,Bu=new Ge,nl=new R(1,0,0),il=new R(0,1,0),sl=new R(0,0,1),rl={type:"added"},zu={type:"removed"},vi={type:"childadded",child:null},Dr={type:"childremoved",child:null};class re extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=re.DEFAULT_UP.clone();const t=new R,e=new hn,n=new Ge,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new kt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(nl,t)}rotateY(t){return this.rotateOnAxis(il,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nl,t)}translateY(t){return this.translateOnAxis(il,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ts,Ls,this.up):_n.lookAt(Ls,ts,this.up),this.quaternion.setFromRotationMatrix(_n),i&&(_n.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(_n),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rl),vi.child=t,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rl),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}re.DEFAULT_UP=new R(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new R,vn=new R,kr=new R,xn=new R,xi=new R,yi=new R,ol=new R,Nr=new R,Ur=new R,Fr=new R,Or=new Zt,Br=new Zt,zr=new Zt;class sn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),tn.subVectors(t,e),i.cross(tn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){tn.subVectors(i,e),vn.subVectors(n,e),kr.subVectors(t,e);const o=tn.dot(tn),a=tn.dot(vn),l=tn.dot(kr),c=vn.dot(vn),h=vn.dot(kr),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xn.x),l.addScaledVector(o,xn.y),l.addScaledVector(a,xn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Or.setScalar(0),Br.setScalar(0),zr.setScalar(0),Or.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Or,s.x),o.addScaledVector(Br,s.y),o.addScaledVector(zr,s.z),o}static isFrontFacing(t,e,n,i){return tn.subVectors(n,e),vn.subVectors(t,e),tn.cross(vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),tn.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;xi.subVectors(i,n),yi.subVectors(s,n),Nr.subVectors(t,n);const l=xi.dot(Nr),c=yi.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Ur.subVectors(t,i);const h=xi.dot(Ur),u=yi.dot(Ur);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(xi,o);Fr.subVectors(t,s);const f=xi.dot(Fr),m=yi.dot(Fr);if(m>=0&&f<=m)return e.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(yi,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ol.subVectors(s,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(ol,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(xi,o).addScaledVector(yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Hr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=ga(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Hr(o,s,t+1/3),this.g=Hr(o,s,t),this.b=Hr(o,s,t-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(t,e=ye){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Xt.fromWorkingColorSpace(we.copy(this),t),Math.round(zt(we.r*255,0,255))*65536+Math.round(zt(we.g*255,0,255))*256+Math.round(zt(we.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,s=we.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=ye){Xt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Is);const n=us(Un.h,Is.h,e),i=us(Un.s,Is.s,e),s=us(Un.l,Is.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new dt;dt.NAMES=zc;let Hu=0;class cn extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=on(),this.name="",this.type="Material",this.blending=Ii,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class oi extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new R,Ds=new It;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ta&&(t.usage=this.usage),t}}class Hc extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gc extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gu=0;const Xe=new Nt,Gr=new re,Mi=new R,Be=new Ln,es=new Ln,_e=new R;class Ee extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?Gc:Hc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Be.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];es.setFromBufferAttribute(a),this.morphTargetsRelative?(_e.addVectors(Be.min,es.min),Be.expandByPoint(_e),_e.addVectors(Be.max,es.max),Be.expandByPoint(_e)):(Be.expandByPoint(es.min),Be.expandByPoint(es.max))}Be.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)_e.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(_e));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_e.fromBufferAttribute(a,c),l&&(Mi.fromBufferAttribute(t,c),_e.add(Mi)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;const c=new R,h=new R,u=new R,d=new It,f=new It,m=new It,_=new R,g=new R;function p(L,w,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[L].add(_),a[w].add(_),a[y].add(_),l[L].add(g),l[w].add(g),l[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,w=v.length;L<w;++L){const y=v[L],P=y.start,V=y.count;for(let F=P,Y=P+V;F<Y;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new R,x=new R,C=new R,T=new R;function A(L){C.fromBufferAttribute(i,L),T.copy(C);const w=a[L];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(T,w);const P=x.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,w=v.length;L<w;++L){const y=v[L],P=y.start,V=y.count;for(let F=P,Y=P+V;F<Y;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const al=new Nt,$n=new xs,ks=new un,ll=new R,Ns=new R,Us=new R,Fs=new R,Vr=new R,Os=new R,cl=new R,Bs=new R;class ve extends re{constructor(t=new Ee,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Vr.fromBufferAttribute(u,t),o?Os.addScaledVector(Vr,h):Os.addScaledVector(Vr.sub(e),h))}e.add(Os)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),$n.copy(t.ray).recast(t.near),!(ks.containsPoint($n.origin)===!1&&($n.intersectSphere(ks,ll)===null||$n.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(al.copy(s).invert(),$n.copy(t.ray).applyMatrix4(al),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,C=M;x<C;x+=3){const T=a.getX(x),A=a.getX(x+1),L=a.getX(x+2);i=zs(this,p,t,n,c,h,u,T,A,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);i=zs(this,o,t,n,c,h,u,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,C=M;x<C;x+=3){const T=x,A=x+1,L=x+2;i=zs(this,p,t,n,c,h,u,T,A,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,M=g+1,x=g+2;i=zs(this,o,t,n,c,h,u,v,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Vu(r,t,e,n,i,s,o,a){let l;if(t.side===Le?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Rn,a),l===null)return null;Bs.copy(a),Bs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Bs);return c<e.near||c>e.far?null:{distance:c,point:Bs.clone(),object:r}}function zs(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ns),r.getVertexPosition(l,Us),r.getVertexPosition(c,Fs);const h=Vu(r,t,e,n,Ns,Us,Fs,cl);if(h){const u=new R;sn.getBarycoord(cl,Ns,Us,Fs,u),i&&(h.uv=sn.getInterpolatedAttribute(i,a,l,c,u,new It)),s&&(h.uv1=sn.getInterpolatedAttribute(s,a,l,c,u,new It)),o&&(h.normal=sn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};sn.getNormal(Ns,Us,Fs,d.normal),h.face=d,h.barycoord=u}return h}class ys extends Ee{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function m(_,g,p,v,M,x,C,T,A,L,w){const y=x/A,P=C/L,V=x/2,F=C/2,Y=T/2,q=A+1,X=L+1;let B=0,O=0;const et=new R;for(let U=0;U<X;U++){const Z=U*P-F;for(let $=0;$<q;$++){const lt=$*y-V;et[_]=lt*v,et[g]=Z*M,et[p]=Y,c.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[p]=T>0?1:-1,h.push(et.x,et.y,et.z),u.push($/A),u.push(1-U/L),B+=1}}for(let U=0;U<L;U++)for(let Z=0;Z<A;Z++){const $=d+Z+q*U,lt=d+Z+q*(U+1),G=d+(Z+1)+q*(U+1),J=d+(Z+1)+q*U;l.push($,lt,J),l.push(lt,G,J),O+=6}a.addGroup(f,O,w),f+=O,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(r){const t={};for(let e=0;e<r.length;e++){const n=Vi(r[e]);for(const i in n)t[i]=n[i]}return t}function Wu(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Vc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const Xu={clone:Vi,merge:Re};var Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wc extends re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new R,hl=new It,ul=new It;class Pe extends Wc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,hl,ul),e.subVectors(ul,hl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Si=-90,bi=1;class Ku extends re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Pe(Si,bi,t,e);i.layers=this.layers,this.add(i);const s=new Pe(Si,bi,t,e);s.layers=this.layers,this.add(s);const o=new Pe(Si,bi,t,e);o.layers=this.layers,this.add(o);const a=new Pe(Si,bi,t,e);a.layers=this.layers,this.add(a);const l=new Pe(Si,bi,t,e);l.layers=this.layers,this.add(l);const c=new Pe(Si,bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Xc extends pe{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fi,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ys(5,5,5),s=new Ue({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Xn});s.uniforms.tEquirect.value=e;const o=new ve(i,s),a=e.minFilter;return e.minFilter===Tn&&(e.minFilter=He),new Ku(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class va{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new va(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ju extends re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $u{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new R;class xa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const dl=new R,fl=new Zt,pl=new Zt,Ju=new R,ml=new Nt,Hs=new R,Wr=new un,gl=new Nt,Xr=new xs;class Qu extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xa,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hs),this.boundingBox.expandByPoint(Hs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hs),this.boundingSphere.expandByPoint(Hs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1&&(gl.copy(i).invert(),Xr.copy(t.ray).applyMatrix4(gl),!(this.boundingBox!==null&&Xr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;fl.fromBufferAttribute(i.attributes.skinIndex,t),pl.fromBufferAttribute(i.attributes.skinWeight,t),dl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=pl.getComponent(s);if(o!==0){const a=fl.getComponent(s);ml.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ju.copy(dl).applyMatrix4(ml),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Yc extends re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ya extends pe{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ie,h=Ie,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _l=new Nt,td=new Nt;class Ma{constructor(t=[],e=[]){this.uuid=on(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Nt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:td;_l.multiplyMatrices(a,e[s]),_l.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ma(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ya(e,t,t,Ke,rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Yc),this.bones.push(o),this.boneInverses.push(new Nt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class mr extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const wi=new Nt,vl=new Nt,Gs=[],xl=new Ln,ed=new Nt,ns=new ve,is=new un;class qc extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),xl.copy(t.boundingBox).applyMatrix4(wi),this.boundingBox.union(xl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),is.copy(t.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),t.ray.intersectsSphere(is)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,wi),vl.multiplyMatrices(n,wi),ns.matrixWorld=vl,ns.raycast(t,Gs);for(let o=0,a=Gs.length;o<a;o++){const l=Gs[o];l.instanceId=s,l.object=this,e.push(l)}Gs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(i*this.count),i,this.count,ua,rn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Yr=new R,nd=new R,id=new kt;class ni{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Yr.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||id.getNormalMatrix(t),i=this.coplanarPoint(Yr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new un,Vs=new R;class Sa{constructor(t=new ni,e=new ni,n=new ni,i=new ni,s=new ni,o=new ni){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],v=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,g-f,x-p).normalize(),n[1].setComponents(l+s,d+c,g+f,x+p).normalize(),n[2].setComponents(l+o,d+h,g+m,x+v).normalize(),n[3].setComponents(l-o,d-h,g-m,x-v).normalize(),n[4].setComponents(l-a,d-u,g-_,x-M).normalize(),e===En)n[5].setComponents(l+a,d+u,g+_,x+M).normalize();else if(e===pr)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Vs.x=i.normal.x>0?t.max.x:t.min.x,Vs.y=i.normal.y>0?t.max.y:t.min.y,Vs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kc extends cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gr=new R,_r=new R,yl=new Nt,ss=new xs,Ws=new un,qr=new R,Ml=new R;class ba extends re{constructor(t=new Ee,e=new Kc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)gr.fromBufferAttribute(e,i-1),_r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=gr.distanceTo(_r);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(i),Ws.radius+=s,t.ray.intersectsSphere(Ws)===!1)return;yl.copy(i).invert(),ss.copy(t.ray).applyMatrix4(yl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),v=h.getX(_+1),M=Xs(this,t,ss,l,p,v);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Xs(this,t,ss,l,_,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=Xs(this,t,ss,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Xs(this,t,ss,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xs(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(gr.fromBufferAttribute(o,i),_r.fromBufferAttribute(o,s),e.distanceSqToSegment(gr,_r,qr,Ml)>n)return;qr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(qr);if(!(l<t.near||l>t.far))return{distance:l,point:Ml.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Sl=new R,bl=new R;class sd extends ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Sl.fromBufferAttribute(e,i),bl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sl.distanceTo(bl);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rd extends ba{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Zc extends cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wl=new Nt,ea=new xs,Ys=new un,qs=new R;class wa extends re{constructor(t=new Ee,e=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(i),Ys.radius+=s,t.ray.intersectsSphere(Ys)===!1)return;wl.copy(i).invert(),ea.copy(t.ray).applyMatrix4(wl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);qs.fromBufferAttribute(u,g),Tl(qs,g,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)qs.fromBufferAttribute(u,m),Tl(qs,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Tl(r,t,e,n,i,s,o){const a=ea.distanceSqToPoint(r);if(a<e){const l=new R;ea.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Te extends re{constructor(){super(),this.isGroup=!0,this.type="Group"}}class od extends pe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jc extends pe{constructor(t,e,n,i,s,o,a,l,c,h=Di){if(h!==Di&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Di&&(n=ai),n===void 0&&h===Hi&&(n=zi),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ie,this.minFilter=l!==void 0?l:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ad{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new It:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],s=[],o=[],a=new R,l=new Nt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(zt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(zt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Ta(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Ks=new R,Kr=new Ta,Zr=new Ta,jr=new Ta;class El extends ad{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Ks.subVectors(i[0],i[1]).add(i[0]),c=Ks);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Ks.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Kr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Zr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),jr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Zr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Kr.calc(l),Zr.calc(l),jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Ea extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(s.slice(),3)),this.setAttribute("uv",new Me(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new R,x=new R,C=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],x),f(e[T+2],C),l(M,x,C,v)}function l(v,M,x,C){const T=C+1,A=[];for(let L=0;L<=T;L++){A[L]=[];const w=v.clone().lerp(x,L/T),y=M.clone().lerp(x,L/T),P=T-L;for(let V=0;V<=P;V++)V===0&&L===T?A[L][V]=w:A[L][V]=w.clone().lerp(y,V/P)}for(let L=0;L<T;L++)for(let w=0;w<2*(T-L)-1;w++){const y=Math.floor(w/2);w%2===0?(d(A[L][y+1]),d(A[L+1][y]),d(A[L][y])):(d(A[L][y+1]),d(A[L+1][y+1]),d(A[L+1][y]))}}function c(v){const M=new R;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(v),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const v=new R;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const x=g(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;o.push(x,1-C)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],x=o[v+2],C=o[v+4],T=Math.max(M,x,C),A=Math.min(M,x,C);T>.9&&A<.1&&(M<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){const x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const v=new R,M=new R,x=new R,C=new R,T=new It,A=new It,L=new It;for(let w=0,y=0;w<s.length;w+=9,y+=6){v.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),C.copy(v).add(M).add(x).divideScalar(3);const P=g(C);_(T,y+0,v,P),_(A,y+2,M,P),_(L,y+4,x,P)}}function _(v,M,x,C){C<0&&v.x===1&&(o[M]=v.x-1),x.x===0&&x.z===0&&(o[M]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.vertices,t.indices,t.radius,t.details)}}class Aa extends Ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Aa(t.radius,t.detail)}}class Ms extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-o;for(let M=0;M<c;M++){const x=M*u-s;m.push(x,-v,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const M=v+c*p,x=v+c*(p+1),C=v+1+c*(p+1),T=v+1+c*p;f.push(M,x,T),f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ca extends Ee{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+x,1-M),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],x=h[p][v],C=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&f.push(M,x,T),(p!==n-1||l<Math.PI)&&f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ra extends cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dn extends Ra{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ld extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cd extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Zs(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function hd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ud(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Al(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function $c(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Ss{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dd extends Ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ri,endingEnd:Ri}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pi:s=t,a=2*e-n;break;case dr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pi:o=t,l=2*n-e;break;case dr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+v*o[c+C]+M*o[l+C]+x*o[u+C];return s}}class Jc extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class fd extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class fn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ms:e=this.InterpolantFactoryMethodDiscrete;break;case gs:e=this.InterpolantFactoryMethodLinear;break;case wr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return wr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&hd(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wr,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=gs;class qi extends fn{constructor(t,e,n){super(t,e,n)}}qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ms;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;class Qc extends fn{}Qc.prototype.ValueTypeName="color";class Wi extends fn{}Wi.prototype.ValueTypeName="number";class pd extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Xi extends fn{InterpolantFactoryMethodLinear(t){return new pd(this.times,this.values,this.getValueSize(),t)}}Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ki extends fn{constructor(t,e,n){super(t,e,n)}}Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ms;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Yi extends fn{}Yi.prototype.ValueTypeName="vector";class na{constructor(t="",e=-1,n=[],i=ma){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=on(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(gd(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=ud(l);l=Al(l,1,h),c=Al(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Wi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,_){if(f.length!==0){const g=[],p=[];$c(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){const M=d[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new Wi(".morphTargetInfluence["+_+"]",g,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";n(Yi,f+".position",d,"pos",i),n(Xi,f+".quaternion",d,"rot",i),n(Yi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function md(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return Qc;case"quaternion":return Xi;case"bool":case"boolean":return qi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function gd(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=md(r.type);if(r.times===void 0){const e=[],n=[];$c(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const Vn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class _d{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const vd=new _d;class Zi{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";const yn={};class xd extends Error{constructor(t,e){super(t),this.response=e}}class th extends Zi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=Vn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(yn[t]!==void 0){yn[t].push({onLoad:e,onProgress:n,onError:i});return}yn[t]=[],yn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=yn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){u.read().then(({done:M,value:x})=>{if(M)p.close();else{_+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let T=0,A=h.length;T<A;T++){const L=h[T];L.onProgress&&L.onProgress(C)}p.enqueue(x),v()}},M=>{p.error(M)})}}});return new Response(g)}else throw new xd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Vn.add(t,c);const h=yn[t];delete yn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=yn[t];if(h===void 0)throw this.manager.itemError(t),c;delete yn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class yd extends Zi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Vn.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=_s("img");function l(){h(),Vn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Md extends Zi{constructor(t){super(t)}load(t,e,n,i){const s=new pe,o=new yd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class yr extends re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sd extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $r=new Nt,Cl=new R,Rl=new R;class Pa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cl),Rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rl),e.updateMatrixWorld(),$r.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($r),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($r)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class bd extends Pa{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Gi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wd extends yr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Pl=new Nt,rs=new R,Jr=new R;class Td extends Pa{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),Jr.copy(n.position),Jr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jr),n.updateMatrixWorld(),i.makeTranslation(-rs.x,-rs.y,-rs.z),Pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl)}}class ds extends yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class La extends Wc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ed extends Pa{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eh extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.shadow=new Ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ad extends Zi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Vn.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Vn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});Vn.add(t,l),s.manager.itemStart(t)}}class Cd extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Rd{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Ge.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;Ge.multiplyQuaternionsFlat(t,o,t,e,t,n),Ge.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const Ia="\\[\\]\\.:\\/",Pd=new RegExp("["+Ia+"]","g"),Da="[^"+Ia+"]",Ld="[^"+Ia.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",Da),Dd=/(WCOD+)?/.source.replace("WCOD",Ld),kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Da),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Da),Ud=new RegExp("^"+Id+Dd+kd+Nd+"$"),Fd=["material","materials","bones","map"];class Od{constructor(t,e,n){const i=n||Qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Qt{constructor(t,e,n){this.path=e,this.parsedPath=n||Qt.parseTrackName(e),this.node=Qt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Qt.Composite(t,e,n):new Qt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(t){const e=Ud.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Fd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=Qt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qt.Composite=Od;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Bd{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),l={endingStart:Ri,endingEnd:Ri};for(let c=0;c!==o;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Dc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case jh:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case ma:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===Zh;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Ic){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Pi,i.endingEnd=Pi):(t?i.endingStart=this.zeroSlopeAtStart?Pi:Ri:i.endingStart=dr,e?i.endingEnd=this.zeroSlopeAtEnd?Pi:Ri:i.endingEnd=dr)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}}const zd=new Float32Array(1);class Hd extends ci{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;m=new Rd(Qt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Jc(new Float32Array(2),new Float32Array(2),1,zd),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?na.findByName(i,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ma),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Bd(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?na.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Ll=new Nt;class Gd{constructor(t,e,n=0,i=1/0){this.ray=new xs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ll.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ll),this}intersectObject(t,e=!0,n=[]){return ia(t,this,n,e),n.sort(Il),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ia(t[i],this,n,e);return n.sort(Il),n}}function Il(r,t){return r.distance-t.distance}function ia(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ia(s[o],t,e,!0)}}function Dl(r,t,e,n){const i=Vd(n);switch(e){case Ec:return r*t;case Cc:return r*t;case Rc:return r*t*2;case ua:return r*t/i.components*i.byteLength;case da:return r*t/i.components*i.byteLength;case Pc:return r*t*2/i.components*i.byteLength;case fa:return r*t*2/i.components*i.byteLength;case Ac:return r*t*3/i.components*i.byteLength;case Ke:return r*t*4/i.components*i.byteLength;case pa:return r*t*4/i.components*i.byteLength;case sr:case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case or:case ar:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(r,16)*Math.max(t,8)/4;case Ao:case Ro:return Math.max(r,8)*Math.max(t,8)/2;case Lo:case Io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lr:case Ko:case Zo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Lc:case jo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case $o:case Jo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(r){switch(r){case Pn:case bc:return{byteLength:1,components:1};case ps:case wc:case vs:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case ai:case la:case rn:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Wd(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,Qp=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Xd,alphahash_pars_fragment:Yd,alphamap_fragment:qd,alphamap_pars_fragment:Kd,alphatest_fragment:Zd,alphatest_pars_fragment:jd,aomap_fragment:$d,aomap_pars_fragment:Jd,batching_pars_vertex:Qd,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:vf,displacementmap_vertex:xf,emissivemap_fragment:yf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Ef,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Of,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:If,gradientmap_pars_fragment:Df,lightmap_pars_fragment:kf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Uf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:Yf,lights_fragment_end:qf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:$f,map_fragment:Jf,map_pars_fragment:Qf,map_particle_fragment:tp,map_particle_pars_fragment:ep,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:op,morphtarget_pars_vertex:ap,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:xp,packing:yp,premultiplied_alpha_fragment:Mp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:wp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Ip,skinning_vertex:Dp,skinnormal_vertex:kp,specularmap_fragment:Np,specularmap_pars_fragment:Up,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:zp,uv_pars_fragment:Hp,uv_pars_vertex:Gp,uv_vertex:Vp,worldpos_vertex:Wp,background_vert:Xp,background_frag:Yp,backgroundCube_vert:qp,backgroundCube_frag:Kp,cube_vert:Zp,cube_frag:jp,depth_vert:$p,depth_frag:Jp,distanceRGBA_vert:Qp,distanceRGBA_frag:tm,equirect_vert:em,equirect_frag:nm,linedashed_vert:im,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:om,meshlambert_vert:am,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:xm,points_frag:ym,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:wm},at={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ln={basic:{uniforms:Re([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Re([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Re([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Re([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Re([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new dt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Re([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Re([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Re([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Re([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Re([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Re([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Re([at.common,at.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Re([at.lights,at.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};ln.physical={uniforms:Re([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const js={r:0,b:0,g:0},Qn=new hn,Tm=new Nt;function Em(r,t,e,n,i,s,o){const a=new dt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const C=m(M);C===null?p(a,l):C&&C.isColor&&(p(C,1),x=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,x){const C=m(x);C&&(C.isCubeTexture||C.mapping===xr)?(h===void 0&&(h=new ve(new ys(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Vi(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(x.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(Qn)),h.material.toneMapped=Xt.getTransfer(C.colorSpace)!==ne,(u!==C||d!==C.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ve(new Ms(2,2),new Ue({name:"BackgroundMaterial",uniforms:Vi(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(C.colorSpace)!==ne,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(js,Vc(r)),n.buffers.color.setClear(js.r,js.g,js.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:v}}function Am(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(y,P,V,F,Y){let q=!1;const X=u(F,V,P);s!==X&&(s=X,c(s.object)),q=f(y,F,V,Y),q&&m(y,F,V,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(y,P,V,F),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,P,V){const F=V.wireframe===!0;let Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let q=Y[P.id];q===void 0&&(q={},Y[P.id]=q);let X=q[F];return X===void 0&&(X=d(l()),q[F]=X),X}function d(y){const P=[],V=[],F=[];for(let Y=0;Y<e;Y++)P[Y]=0,V[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,P,V,F){const Y=s.attributes,q=P.attributes;let X=0;const B=V.getAttributes();for(const O in B)if(B[O].location>=0){const U=Y[O];let Z=q[O];if(Z===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),U===void 0||U.attribute!==Z||Z&&U.data!==Z.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function m(y,P,V,F){const Y={},q=P.attributes;let X=0;const B=V.getAttributes();for(const O in B)if(B[O].location>=0){let U=q[O];U===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(U=y.instanceColor));const Z={};Z.attribute=U,U&&U.data&&(Z.data=U.data),Y[O]=Z,X++}s.attributes=Y,s.attributesNum=X,s.index=F}function _(){const y=s.newAttributes;for(let P=0,V=y.length;P<V;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const V=s.newAttributes,F=s.enabledAttributes,Y=s.attributeDivisors;V[y]=1,F[y]===0&&(r.enableVertexAttribArray(y),F[y]=1),Y[y]!==P&&(r.vertexAttribDivisor(y,P),Y[y]=P)}function v(){const y=s.newAttributes,P=s.enabledAttributes;for(let V=0,F=P.length;V<F;V++)P[V]!==y[V]&&(r.disableVertexAttribArray(V),P[V]=0)}function M(y,P,V,F,Y,q,X){X===!0?r.vertexAttribIPointer(y,P,V,Y,q):r.vertexAttribPointer(y,P,V,F,Y,q)}function x(y,P,V,F){_();const Y=F.attributes,q=V.getAttributes(),X=P.defaultAttributeValues;for(const B in q){const O=q[B];if(O.location>=0){let et=Y[B];if(et===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const U=et.normalized,Z=et.itemSize,$=t.get(et);if($===void 0)continue;const lt=$.buffer,G=$.type,J=$.bytesPerElement,rt=G===r.INT||G===r.UNSIGNED_INT||et.gpuType===la;if(et.isInterleavedBufferAttribute){const it=et.data,ct=it.stride,wt=et.offset;if(it.isInstancedInterleavedBuffer){for(let At=0;At<O.locationSize;At++)p(O.location+At,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<O.locationSize;At++)g(O.location+At);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let At=0;At<O.locationSize;At++)M(O.location+At,Z/O.locationSize,G,U,ct*J,(wt+Z/O.locationSize*At)*J,rt)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)p(O.location+it,et.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<O.locationSize;it++)g(O.location+it);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let it=0;it<O.locationSize;it++)M(O.location+it,Z/O.locationSize,G,U,Z*J,Z/O.locationSize*it*J,rt)}}else if(X!==void 0){const U=X[B];if(U!==void 0)switch(U.length){case 2:r.vertexAttrib2fv(O.location,U);break;case 3:r.vertexAttrib3fv(O.location,U);break;case 4:r.vertexAttrib4fv(O.location,U);break;default:r.vertexAttrib1fv(O.location,U)}}}}v()}function C(){L();for(const y in n){const P=n[y];for(const V in P){const F=P[V];for(const Y in F)h(F[Y].object),delete F[Y];delete P[V]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const V in P){const F=P[V];for(const Y in F)h(F[Y].object),delete F[Y];delete P[V]}delete n[y.id]}function A(y){for(const P in n){const V=n[P];if(V[y.id]===void 0)continue;const F=V[y.id];for(const Y in F)h(F[Y].object),delete F[Y];delete V[y.id]}}function L(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Cm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Ke&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Pn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==rn&&!L)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function Pm(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new ni,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const v=s?0:n,M=v*4;let x=p.clippingState||null;l.value=x,x=h(m,d,M,f);for(let C=0;C!==M;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Lm(r){let t=new WeakMap;function e(o,a){return a===To?o.mapping=Fi:a===Eo&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===To||a===Eo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zu(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Li=4,kl=[.125,.215,.35,.446,.526,.582],ri=20,Qr=new La,Nl=new dt;let to=null,eo=0,no=0,io=!1;const ii=(1+Math.sqrt(5))/2,Ti=1/ii,Ul=[new R(-ii,Ti,0),new R(ii,Ti,0),new R(-Ti,0,ii),new R(Ti,0,ii),new R(0,ii,-Ti),new R(0,ii,Ti),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,no),this._renderer.xr.enabled=io,t.scissorTest=!1,$s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:vs,format:Ke,colorSpace:De,depthBuffer:!1},i=Ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(s)),this._blurMaterial=Dm(s,t,e)}return i}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Qr)}_sceneToCubeUV(t,e,n,i){const a=new Pe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nl),h.toneMapping=Yn,h.autoClear=!1;const f=new oi({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),m=new ve(new ys,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Nl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;$s(i,v*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Fi||t.mapping===Oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;$s(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ul[(i-s-1)%Ul.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ve(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ri-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):ri;g>ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ri}`);const p=[];let v=0;for(let A=0;A<ri;++A){const L=A/_,w=Math.exp(-L*L/2);p.push(w),A===0?v+=w:A<g&&(v+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const x=this._sizeLods[i],C=3*x*(i>M-Li?i-M+Li:0),T=4*(this._cubeSize-x);$s(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Qr)}}function Im(r){const t=[],e=[],n=[];let i=r;const s=r-Li+1+kl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Li?l=kl[o-r+Li-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),M=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,L=T>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];v.set(w,_*m*T),M.set(d,g*m*T);const y=[T,T,T,T,T,T];x.set(y,p*m*T)}const C=new Ee;C.setAttribute("position",new ue(v,_)),C.setAttribute("uv",new ue(M,g)),C.setAttribute("faceIndex",new ue(x,p)),t.push(C),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ol(r,t,e){const n=new li(r,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Dm(r,t,e){const n=new Float32Array(ri),i=new R(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ka(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Bl(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ka(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function zl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ka(){return`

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
	`}function km(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===To||l===Eo,h=l===Fi||l===Oi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Fl(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Fl(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ci("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Um(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let M=0,x=v.length;M<x;M+=3){const C=v[M+0],T=v[M+1],A=v[M+2];d.push(C,T,T,A,A,C)}}else if(m!==void 0){const v=m.array;_=m.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const C=M+0,T=M+1,A=M+2;d.push(C,T,T,A,A,C)}}else return;const g=new(Fc(d)?Gc:Hc)(d,1);g.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fm(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Om(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Bm(r,t,e){const n=new WeakMap,i=new Zt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let C=a.attributes.position.count*x,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*T*4*u),L=new Bc(A,C,T,u);L.type=rn,L.needsUpdate=!0;const w=x*4;for(let P=0;P<u;P++){const V=p[P],F=v[P],Y=M[P],q=C*T*4*P;for(let X=0;X<V.count;X++){const B=X*w;m===!0&&(i.fromBufferAttribute(V,X),A[q+B+0]=i.x,A[q+B+1]=i.y,A[q+B+2]=i.z,A[q+B+3]=0),_===!0&&(i.fromBufferAttribute(F,X),A[q+B+4]=i.x,A[q+B+5]=i.y,A[q+B+6]=i.z,A[q+B+7]=0),g===!0&&(i.fromBufferAttribute(Y,X),A[q+B+8]=i.x,A[q+B+9]=i.y,A[q+B+10]=i.z,A[q+B+11]=Y.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new It(C,T)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function zm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const ih=new pe,Hl=new jc(1,1),sh=new Bc,rh=new Du,oh=new Xc,Gl=[],Vl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),Yl=new Float32Array(4);function ji(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Gl[i];if(s===void 0&&(s=new Float32Array(i),Gl[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function me(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function ge(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Mr(r,t){let e=Vl[t];e===void 0&&(e=new Int32Array(t),Vl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Hm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Gm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;r.uniform2fv(this.addr,t),ge(e,t)}}function Vm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;r.uniform3fv(this.addr,t),ge(e,t)}}function Wm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;r.uniform4fv(this.addr,t),ge(e,t)}}function Xm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Yl.set(n),r.uniformMatrix2fv(this.addr,!1,Yl),ge(e,n)}}function Ym(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Xl.set(n),r.uniformMatrix3fv(this.addr,!1,Xl),ge(e,n)}}function qm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Wl.set(n),r.uniformMatrix4fv(this.addr,!1,Wl),ge(e,n)}}function Km(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Zm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;r.uniform2iv(this.addr,t),ge(e,t)}}function jm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;r.uniform3iv(this.addr,t),ge(e,t)}}function $m(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;r.uniform4iv(this.addr,t),ge(e,t)}}function Jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;r.uniform2uiv(this.addr,t),ge(e,t)}}function tg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;r.uniform3uiv(this.addr,t),ge(e,t)}}function eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;r.uniform4uiv(this.addr,t),ge(e,t)}}function ng(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Hl.compareFunction=Uc,s=Hl):s=ih,e.setTexture2D(t||s,i)}function ig(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rh,i)}function sg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||oh,i)}function rg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sh,i)}function og(r){switch(r){case 5126:return Hm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return Ym;case 35676:return qm;case 5124:case 35670:return Km;case 35667:case 35671:return Zm;case 35668:case 35672:return jm;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return Qm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(r,t){r.uniform1fv(this.addr,t)}function lg(r,t){const e=ji(t,this.size,2);r.uniform2fv(this.addr,e)}function cg(r,t){const e=ji(t,this.size,3);r.uniform3fv(this.addr,e)}function hg(r,t){const e=ji(t,this.size,4);r.uniform4fv(this.addr,e)}function ug(r,t){const e=ji(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function dg(r,t){const e=ji(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function fg(r,t){const e=ji(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function pg(r,t){r.uniform1iv(this.addr,t)}function mg(r,t){r.uniform2iv(this.addr,t)}function gg(r,t){r.uniform3iv(this.addr,t)}function _g(r,t){r.uniform4iv(this.addr,t)}function vg(r,t){r.uniform1uiv(this.addr,t)}function xg(r,t){r.uniform2uiv(this.addr,t)}function yg(r,t){r.uniform3uiv(this.addr,t)}function Mg(r,t){r.uniform4uiv(this.addr,t)}function Sg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);me(n,s)||(r.uniform1iv(this.addr,s),ge(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ih,s[o])}function bg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);me(n,s)||(r.uniform1iv(this.addr,s),ge(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rh,s[o])}function wg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);me(n,s)||(r.uniform1iv(this.addr,s),ge(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||oh,s[o])}function Tg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);me(n,s)||(r.uniform1iv(this.addr,s),ge(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sh,s[o])}function Eg(r){switch(r){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return xg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}}class Cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}}class Rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function ql(r,t){r.seq.push(t),r.map[t.id]=t}function Pg(r,t,e){const n=r.name,i=n.length;for(so.lastIndex=0;;){const s=so.exec(n),o=so.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ql(e,c===void 0?new Ag(a,r,t):new Cg(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Rg(a),ql(e,u)),e=u}}}class cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Pg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Kl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Lg=37297;let Ig=0;function Dg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zl=new kt;function kg(r){Xt._getMatrix(Zl,Xt.workingColorSpace,r);const t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(r)){case fr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function jl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Dg(r.getShaderSource(t),o)}else return i}function Ng(r,t){const e=kg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ug(r,t){let e;switch(t){case Gh:e="Linear";break;case Vh:e="Reinhard";break;case Wh:e="Cineon";break;case yc:e="ACESFilmic";break;case Yh:e="AgX";break;case qh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new R;function Fg(){Xt.getLuminanceCoefficients(Js);const r=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Bg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ls(r){return r!==""}function $l(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(r){return r.replace(Hg,Vg)}const Gg=new Map;function Vg(r,t){let e=Ot[t];if(e===void 0){const n=Gg.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sa(e)}const Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(r){return r.replace(Wg,Xg)}function Xg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Yg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Fi:case Oi:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function Zg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case xc:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function jg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $g(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Yg(e),c=qg(e),h=Kg(e),u=Zg(e),d=jg(e),f=Og(e),m=Bg(s),_=i.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ls).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ls).join(`
`),p.length>0&&(p+=`
`)):(g=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),p=[tc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Ng("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=sa(o),o=$l(o,e),o=Jl(o,e),a=sa(a),a=$l(a,e),a=Jl(a,e),o=Ql(o),a=Ql(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+g+o,x=v+p+a,C=Kl(i,i.VERTEX_SHADER,M),T=Kl(i,i.FRAGMENT_SHADER,x);i.attachShader(_,C),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(C).trim(),Y=i.getShaderInfoLog(T).trim();let q=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,T);else{const B=jl(i,C,"vertex"),O=jl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+B+`
`+O)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||Y==="")&&(X=!1);X&&(P.diagnostics={runnable:q,programLog:V,vertexShader:{log:F,prefix:g},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(C),i.deleteShader(T),L=new cr(i,_),w=zg(i,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Lg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let Jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new t0(t),e.set(t,n)),n}}class t0{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}}function e0(r,t,e,n,i,s,o){const a=new _a,l=new Qg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,P,V,F){const Y=V.fog,q=F.geometry,X=w.isMeshStandardMaterial?V.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),O=B&&B.mapping===xr?B.image.height:null,et=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const U=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Z=U!==void 0?U.length:0;let $=0;q.morphAttributes.position!==void 0&&($=1),q.morphAttributes.normal!==void 0&&($=2),q.morphAttributes.color!==void 0&&($=3);let lt,G,J,rt;if(et){const te=ln[et];lt=te.vertexShader,G=te.fragmentShader}else lt=w.vertexShader,G=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),rt=l.getFragmentShaderID(w);const it=r.getRenderTarget(),ct=r.state.buffers.depth.getReversed(),wt=F.isInstancedMesh===!0,At=F.isBatchedMesh===!0,se=!!w.map,Bt=!!w.matcap,le=!!B,I=!!w.aoMap,ke=!!w.lightMap,Ht=!!w.bumpMap,Vt=!!w.normalMap,ft=!!w.displacementMap,jt=!!w.emissiveMap,St=!!w.metalnessMap,E=!!w.roughnessMap,S=w.anisotropy>0,z=w.clearcoat>0,Q=w.dispersion>0,nt=w.iridescence>0,j=w.sheen>0,bt=w.transmission>0,pt=S&&!!w.anisotropyMap,vt=z&&!!w.clearcoatMap,Yt=z&&!!w.clearcoatNormalMap,ot=z&&!!w.clearcoatRoughnessMap,xt=nt&&!!w.iridescenceMap,Ct=nt&&!!w.iridescenceThicknessMap,Pt=j&&!!w.sheenColorMap,yt=j&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Ft=!!w.specularColorMap,ie=!!w.specularIntensityMap,D=bt&&!!w.transmissionMap,ht=bt&&!!w.thicknessMap,K=!!w.gradientMap,tt=!!w.alphaMap,gt=w.alphaTest>0,mt=!!w.alphaHash,Ut=!!w.extensions;let ce=Yn;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=r.toneMapping);const Se={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:G,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:At,batchingColor:At&&F._colorsTexture!==null,instancing:wt,instancingColor:wt&&F.instanceColor!==null,instancingMorph:wt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:De,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:Bt,envMap:le,envMapMode:le&&B.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:ke,bumpMap:Ht,normalMap:Vt,displacementMap:d&&ft,emissiveMap:jt,normalMapObjectSpace:Vt&&w.normalMapType===tu,normalMapTangentSpace:Vt&&w.normalMapType===Nc,metalnessMap:St,roughnessMap:E,anisotropy:S,anisotropyMap:pt,clearcoat:z,clearcoatMap:vt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:nt,iridescenceMap:xt,iridescenceThicknessMap:Ct,sheen:j,sheenColorMap:Pt,sheenRoughnessMap:yt,specularMap:Wt,specularColorMap:Ft,specularIntensityMap:ie,transmission:bt,transmissionMap:D,thicknessMap:ht,gradientMap:K,opaque:w.transparent===!1&&w.blending===Ii&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:mt,combine:w.combine,mapUv:se&&_(w.map.channel),aoMapUv:I&&_(w.aoMap.channel),lightMapUv:ke&&_(w.lightMap.channel),bumpMapUv:Ht&&_(w.bumpMap.channel),normalMapUv:Vt&&_(w.normalMap.channel),displacementMapUv:ft&&_(w.displacementMap.channel),emissiveMapUv:jt&&_(w.emissiveMap.channel),metalnessMapUv:St&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:pt&&_(w.anisotropyMap.channel),clearcoatMapUv:vt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(w.sheenRoughnessMap.channel),specularMapUv:Wt&&_(w.specularMap.channel),specularColorMapUv:Ft&&_(w.specularColorMap.channel),specularIntensityMapUv:ie&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:ht&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Vt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(se||tt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&Xt.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:jt&&w.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ze,flipSided:w.side===Le,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(y,w),M(y,w),y.push(r.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const y=m[w.type];let P;if(y){const V=ln[y];P=Xu.clone(V.uniforms)}else P=w.uniforms;return P}function C(w,y){let P;for(let V=0,F=h.length;V<F;V++){const Y=h[V];if(Y.cacheKey===y){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new $g(r,y,w,s),h.push(P)),P}function T(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function n0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function i0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ec(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function nc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,m,_,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||i0),n.length>1&&n.sort(d||ec),i.length>1&&i.sort(d||ec)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function s0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new nc,r.set(n,[o])):i>=s.length?(o=new nc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function r0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new dt};break;case"SpotLight":e={position:new R,direction:new R,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function o0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let a0=0;function l0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function c0(r){const t=new r0,e=o0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Nt,o=new Nt;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,M=0,x=0,C=0,T=0,A=0;c.sort(l0);for(let w=0,y=c.length;w<y;w++){const P=c[w],V=P.color,F=P.intensity,Y=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*F,u+=V.g*F,d+=V.b*F;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],F);A++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,O=e.get(P);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=X,f++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(V).multiplyScalar(F),X.distance=Y,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;const B=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,B.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=q,x++}_++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(V).multiplyScalar(F),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const B=P.shadow,O=e.get(P);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=X,m++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(F),X.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==C||L.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=C,L.numLightProbes=A,n.version=a0++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function ic(r){const t=new c0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function h0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new ic(r),t.set(i,[a])):s>=o.length?(a=new ic(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`;function f0(r,t,e){let n=new Sa;const i=new It,s=new It,o=new Zt,a=new ld({depthPacking:Qh}),l=new cd,c={},h=e.maxTextureSize,u={[Rn]:Le,[Le]:Rn,[ze]:ze},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ee;m.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ve(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let p=this.type;this.render=function(T,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=r.getRenderTarget(),y=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),V=r.state;V.setBlending(Xn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=p!==Mn&&this.type===Mn,Y=p===Mn&&this.type!==Mn;for(let q=0,X=T.length;q<X;q++){const B=T[q],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const et=O.getFrameExtents();if(i.multiply(et),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,O.mapSize.y=s.y)),O.map===null||F===!0||Y===!0){const Z=this.type!==Mn?{minFilter:Ie,magFilter:Ie}:{};O.map!==null&&O.map.dispose(),O.map=new li(i.x,i.y,Z),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();const U=O.getViewportCount();for(let Z=0;Z<U;Z++){const $=O.getViewport(Z);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),V.viewport(o),O.updateMatrices(B,Z),n=O.getFrustum(),x(A,L,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Mn&&v(O,L),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(w,y,P)};function v(T,A){const L=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new li(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,L,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,L,f,_,null)}function M(T,A,L,w){let y=null;const P=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=y.uuid,F=A.uuid;let Y=c[V];Y===void 0&&(Y={},c[V]=Y);let q=Y[F];q===void 0&&(q=y.clone(),Y[F]=q,A.addEventListener("dispose",C)),y=q}if(y.visible=A.visible,y.wireframe=A.wireframe,w===Mn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=r.properties.get(y);V.light=L}return y}function x(T,A,L,w,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Mn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const F=t.update(T),Y=T.material;if(Array.isArray(Y)){const q=F.groups;for(let X=0,B=q.length;X<B;X++){const O=q[X],et=Y[O.materialIndex];if(et&&et.visible){const U=M(T,et,w,y);T.onBeforeShadow(r,T,A,L,F,U,O),r.renderBufferDirect(L,null,F,U,T,O),T.onAfterShadow(r,T,A,L,F,U,O)}}}else if(Y.visible){const q=M(T,Y,w,y);T.onBeforeShadow(r,T,A,L,F,q,null),r.renderBufferDirect(L,null,F,q,T,null),T.onAfterShadow(r,T,A,L,F,q,null)}}const V=T.children;for(let F=0,Y=V.length;F<Y;F++)x(V[F],A,L,w,y)}function C(T){T.target.removeEventListener("dispose",C);for(const L in c){const w=c[L],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const p0={[vo]:xo,[yo]:bo,[Mo]:wo,[Ui]:So,[xo]:vo,[bo]:yo,[wo]:Mo,[So]:Ui};function m0(r,t){function e(){let D=!1;const ht=new Zt;let K=null;const tt=new Zt(0,0,0,0);return{setMask:function(gt){K!==gt&&!D&&(r.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){D=gt},setClear:function(gt,mt,Ut,ce,Se){Se===!0&&(gt*=ce,mt*=ce,Ut*=ce),ht.set(gt,mt,Ut,ce),tt.equals(ht)===!1&&(r.clearColor(gt,mt,Ut,ce),tt.copy(ht))},reset:function(){D=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let D=!1,ht=!1,K=null,tt=null,gt=null;return{setReversed:function(mt){if(ht!==mt){const Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const ce=gt;gt=null,this.setClear(ce)}ht=mt},getReversed:function(){return ht},setTest:function(mt){mt?it(r.DEPTH_TEST):ct(r.DEPTH_TEST)},setMask:function(mt){K!==mt&&!D&&(r.depthMask(mt),K=mt)},setFunc:function(mt){if(ht&&(mt=p0[mt]),tt!==mt){switch(mt){case vo:r.depthFunc(r.NEVER);break;case xo:r.depthFunc(r.ALWAYS);break;case yo:r.depthFunc(r.LESS);break;case Ui:r.depthFunc(r.LEQUAL);break;case Mo:r.depthFunc(r.EQUAL);break;case So:r.depthFunc(r.GEQUAL);break;case bo:r.depthFunc(r.GREATER);break;case wo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){gt!==mt&&(ht&&(mt=1-mt),r.clearDepth(mt),gt=mt)},reset:function(){D=!1,K=null,tt=null,gt=null,ht=!1}}}function i(){let D=!1,ht=null,K=null,tt=null,gt=null,mt=null,Ut=null,ce=null,Se=null;return{setTest:function(te){D||(te?it(r.STENCIL_TEST):ct(r.STENCIL_TEST))},setMask:function(te){ht!==te&&!D&&(r.stencilMask(te),ht=te)},setFunc:function(te,je,pn){(K!==te||tt!==je||gt!==pn)&&(r.stencilFunc(te,je,pn),K=te,tt=je,gt=pn)},setOp:function(te,je,pn){(mt!==te||Ut!==je||ce!==pn)&&(r.stencilOp(te,je,pn),mt=te,Ut=je,ce=pn)},setLocked:function(te){D=te},setClear:function(te){Se!==te&&(r.clearStencil(te),Se=te)},reset:function(){D=!1,ht=null,K=null,tt=null,gt=null,mt=null,Ut=null,ce=null,Se=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,M=null,x=null,C=null,T=null,A=new dt(0,0,0),L=0,w=!1,y=null,P=null,V=null,F=null,Y=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,B=0;const O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),X=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),X=B>=2);let et=null,U={};const Z=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),lt=new Zt().fromArray(Z),G=new Zt().fromArray($);function J(D,ht,K,tt){const gt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(D,mt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<K;Ut++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,gt):r.texImage2D(ht+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,gt);return mt}const rt={};rt[r.TEXTURE_2D]=J(r.TEXTURE_2D,r.TEXTURE_2D,1),rt[r.TEXTURE_CUBE_MAP]=J(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[r.TEXTURE_2D_ARRAY]=J(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),rt[r.TEXTURE_3D]=J(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(r.DEPTH_TEST),o.setFunc(Ui),Ht(!1),Vt(Ga),it(r.CULL_FACE),I(Xn);function it(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function ct(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function wt(D,ht){return u[D]!==ht?(r.bindFramebuffer(D,ht),u[D]=ht,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(D,ht){let K=f,tt=!1;if(D){K=d.get(ht),K===void 0&&(K=[],d.set(ht,K));const gt=D.textures;if(K.length!==gt.length||K[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Ut=gt.length;mt<Ut;mt++)K[mt]=r.COLOR_ATTACHMENT0+mt;K.length=gt.length,tt=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,tt=!0);tt&&r.drawBuffers(K)}function se(D){return m!==D?(r.useProgram(D),m=D,!0):!1}const Bt={[si]:r.FUNC_ADD,[bh]:r.FUNC_SUBTRACT,[wh]:r.FUNC_REVERSE_SUBTRACT};Bt[Th]=r.MIN,Bt[Eh]=r.MAX;const le={[Ah]:r.ZERO,[Ch]:r.ONE,[Rh]:r.SRC_COLOR,[go]:r.SRC_ALPHA,[Nh]:r.SRC_ALPHA_SATURATE,[Dh]:r.DST_COLOR,[Lh]:r.DST_ALPHA,[Ph]:r.ONE_MINUS_SRC_COLOR,[_o]:r.ONE_MINUS_SRC_ALPHA,[kh]:r.ONE_MINUS_DST_COLOR,[Ih]:r.ONE_MINUS_DST_ALPHA,[Uh]:r.CONSTANT_COLOR,[Fh]:r.ONE_MINUS_CONSTANT_COLOR,[Oh]:r.CONSTANT_ALPHA,[Bh]:r.ONE_MINUS_CONSTANT_ALPHA};function I(D,ht,K,tt,gt,mt,Ut,ce,Se,te){if(D===Xn){_===!0&&(ct(r.BLEND),_=!1);return}if(_===!1&&(it(r.BLEND),_=!0),D!==Sh){if(D!==g||te!==w){if((p!==si||x!==si)&&(r.blendEquation(r.FUNC_ADD),p=si,x=si),te)switch(D){case Ii:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hr:r.blendFunc(r.ONE,r.ONE);break;case Va:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wa:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ii:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hr:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Va:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wa:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,M=null,C=null,T=null,A.set(0,0,0),L=0,g=D,w=te}return}gt=gt||ht,mt=mt||K,Ut=Ut||tt,(ht!==p||gt!==x)&&(r.blendEquationSeparate(Bt[ht],Bt[gt]),p=ht,x=gt),(K!==v||tt!==M||mt!==C||Ut!==T)&&(r.blendFuncSeparate(le[K],le[tt],le[mt],le[Ut]),v=K,M=tt,C=mt,T=Ut),(ce.equals(A)===!1||Se!==L)&&(r.blendColor(ce.r,ce.g,ce.b,Se),A.copy(ce),L=Se),g=D,w=!1}function ke(D,ht){D.side===ze?ct(r.CULL_FACE):it(r.CULL_FACE);let K=D.side===Le;ht&&(K=!K),Ht(K),D.blending===Ii&&D.transparent===!1?I(Xn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const tt=D.stencilWrite;a.setTest(tt),tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),jt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):ct(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){y!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),y=D)}function Vt(D){D!==xh?(it(r.CULL_FACE),D!==P&&(D===Ga?r.cullFace(r.BACK):D===yh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ct(r.CULL_FACE),P=D}function ft(D){D!==V&&(X&&r.lineWidth(D),V=D)}function jt(D,ht,K){D?(it(r.POLYGON_OFFSET_FILL),(F!==ht||Y!==K)&&(r.polygonOffset(ht,K),F=ht,Y=K)):ct(r.POLYGON_OFFSET_FILL)}function St(D){D?it(r.SCISSOR_TEST):ct(r.SCISSOR_TEST)}function E(D){D===void 0&&(D=r.TEXTURE0+q-1),et!==D&&(r.activeTexture(D),et=D)}function S(D,ht,K){K===void 0&&(et===null?K=r.TEXTURE0+q-1:K=et);let tt=U[K];tt===void 0&&(tt={type:void 0,texture:void 0},U[K]=tt),(tt.type!==D||tt.texture!==ht)&&(et!==K&&(r.activeTexture(K),et=K),r.bindTexture(D,ht||rt[D]),tt.type=D,tt.texture=ht)}function z(){const D=U[et];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){lt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),lt.copy(D))}function yt(D){G.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),G.copy(D))}function Wt(D,ht){let K=c.get(ht);K===void 0&&(K=new WeakMap,c.set(ht,K));let tt=K.get(D);tt===void 0&&(tt=r.getUniformBlockIndex(ht,D.name),K.set(D,tt))}function Ft(D,ht){const tt=c.get(ht).get(D);l.get(ht)!==tt&&(r.uniformBlockBinding(ht,tt,D.__bindingPointIndex),l.set(ht,tt))}function ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},et=null,U={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,M=null,x=null,C=null,T=null,A=new dt(0,0,0),L=0,w=!1,y=null,P=null,V=null,F=null,Y=null,lt.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:ct,bindFramebuffer:wt,drawBuffers:At,useProgram:se,setBlending:I,setMaterial:ke,setFlipSided:Ht,setCullFace:Vt,setLineWidth:ft,setPolygonOffset:jt,setScissorTest:St,activeTexture:E,bindTexture:S,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:xt,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Ft,texStorage2D:Yt,texStorage3D:ot,texSubImage2D:j,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:vt,scissor:Pt,viewport:yt,reset:ie}}function g0(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return f?new OffscreenCanvas(E,S):_s("canvas")}function _(E,S,z){let Q=1;const nt=St(E);if((nt.width>z||nt.height>z)&&(Q=z/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const j=Math.floor(Q*nt.width),bt=Math.floor(Q*nt.height);u===void 0&&(u=m(j,bt));const pt=S?m(j,bt):u;return pt.width=j,pt.height=bt,pt.getContext("2d").drawImage(E,0,0,j,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+bt+")."),pt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){r.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(E,S,z,Q,nt=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=S;if(S===r.RED&&(z===r.FLOAT&&(j=r.R32F),z===r.HALF_FLOAT&&(j=r.R16F),z===r.UNSIGNED_BYTE&&(j=r.R8)),S===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.R8UI),z===r.UNSIGNED_SHORT&&(j=r.R16UI),z===r.UNSIGNED_INT&&(j=r.R32UI),z===r.BYTE&&(j=r.R8I),z===r.SHORT&&(j=r.R16I),z===r.INT&&(j=r.R32I)),S===r.RG&&(z===r.FLOAT&&(j=r.RG32F),z===r.HALF_FLOAT&&(j=r.RG16F),z===r.UNSIGNED_BYTE&&(j=r.RG8)),S===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RG8UI),z===r.UNSIGNED_SHORT&&(j=r.RG16UI),z===r.UNSIGNED_INT&&(j=r.RG32UI),z===r.BYTE&&(j=r.RG8I),z===r.SHORT&&(j=r.RG16I),z===r.INT&&(j=r.RG32I)),S===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGB8UI),z===r.UNSIGNED_SHORT&&(j=r.RGB16UI),z===r.UNSIGNED_INT&&(j=r.RGB32UI),z===r.BYTE&&(j=r.RGB8I),z===r.SHORT&&(j=r.RGB16I),z===r.INT&&(j=r.RGB32I)),S===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),z===r.UNSIGNED_INT&&(j=r.RGBA32UI),z===r.BYTE&&(j=r.RGBA8I),z===r.SHORT&&(j=r.RGBA16I),z===r.INT&&(j=r.RGBA32I)),S===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),S===r.RGBA){const bt=nt?fr:Xt.getTransfer(Q);z===r.FLOAT&&(j=r.RGBA32F),z===r.HALF_FLOAT&&(j=r.RGBA16F),z===r.UNSIGNED_BYTE&&(j=bt===ne?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(E,S){let z;return E?S===null||S===ai||S===zi?z=r.DEPTH24_STENCIL8:S===rn?z=r.DEPTH32F_STENCIL8:S===ps&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ai||S===zi?z=r.DEPTH_COMPONENT24:S===rn?z=r.DEPTH_COMPONENT32F:S===ps&&(z=r.DEPTH_COMPONENT16),z}function C(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ie&&E.minFilter!==He?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){const S=E.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function A(E){const S=E.target;S.removeEventListener("dispose",A),y(S)}function L(E){const S=n.get(E);if(S.__webglInit===void 0)return;const z=E.source,Q=d.get(z);if(Q){const nt=Q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(E),Object.keys(Q).length===0&&d.delete(z)}n.remove(E)}function w(E){const S=n.get(E);r.deleteTexture(S.__webglTexture);const z=E.source,Q=d.get(z);delete Q[S.__cacheKey],o.memory.textures--}function y(E){const S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let nt=0;nt<S.__webglFramebuffer[Q].length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[Q][nt]);else r.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)r.deleteFramebuffer(S.__webglFramebuffer[Q]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=E.textures;for(let Q=0,nt=z.length;Q<nt;Q++){const j=n.get(z[Q]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(z[Q])}n.remove(E)}let P=0;function V(){P=0}function F(){const E=P;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),P+=1,E}function Y(E){const S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function q(E,S){const z=n.get(E);if(E.isVideoTexture&&ft(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(z,E,S);return}}e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+S)}function X(E,S){const z=n.get(E);if(E.version>0&&z.__version!==E.version){G(z,E,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+S)}function B(E,S){const z=n.get(E);if(E.version>0&&z.__version!==E.version){G(z,E,S);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+S)}function O(E,S){const z=n.get(E);if(E.version>0&&z.__version!==E.version){J(z,E,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+S)}const et={[Bi]:r.REPEAT,[Hn]:r.CLAMP_TO_EDGE,[ur]:r.MIRRORED_REPEAT},U={[Ie]:r.NEAREST,[Sc]:r.NEAREST_MIPMAP_NEAREST,[as]:r.NEAREST_MIPMAP_LINEAR,[He]:r.LINEAR,[ir]:r.LINEAR_MIPMAP_NEAREST,[Tn]:r.LINEAR_MIPMAP_LINEAR},Z={[eu]:r.NEVER,[au]:r.ALWAYS,[nu]:r.LESS,[Uc]:r.LEQUAL,[iu]:r.EQUAL,[ou]:r.GEQUAL,[su]:r.GREATER,[ru]:r.NOTEQUAL};function $(E,S){if(S.type===rn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===He||S.magFilter===ir||S.magFilter===as||S.magFilter===Tn||S.minFilter===He||S.minFilter===ir||S.minFilter===as||S.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,et[S.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,et[S.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,et[S.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,U[S.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,U[S.minFilter]),S.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ie||S.minFilter!==as&&S.minFilter!==Tn||S.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function lt(E,S){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));const Q=S.source;let nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));const j=Y(S);if(j!==E.__cacheKey){nt[j]===void 0&&(nt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[j].usedTimes++;const bt=nt[E.__cacheKey];bt!==void 0&&(nt[E.__cacheKey].usedTimes--,bt.usedTimes===0&&w(S)),E.__cacheKey=j,E.__webglTexture=nt[j].texture}return z}function G(E,S,z){let Q=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=r.TEXTURE_3D);const nt=lt(E,S),j=S.source;e.bindTexture(Q,E.__webglTexture,r.TEXTURE0+z);const bt=n.get(j);if(j.version!==bt.__version||nt===!0){e.activeTexture(r.TEXTURE0+z);const pt=Xt.getPrimaries(Xt.workingColorSpace),vt=S.colorSpace===Bn?null:Xt.getPrimaries(S.colorSpace),Yt=S.colorSpace===Bn||pt===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ot=_(S.image,!1,i.maxTextureSize);ot=jt(S,ot);const xt=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type);let Pt=M(S.internalFormat,xt,Ct,S.colorSpace,S.isVideoTexture);$(Q,S);let yt;const Wt=S.mipmaps,Ft=S.isVideoTexture!==!0,ie=bt.__version===void 0||nt===!0,D=j.dataReady,ht=C(S,ot);if(S.isDepthTexture)Pt=x(S.format===Hi,S.type),ie&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Pt,ot.width,ot.height,0,xt,Ct,null));else if(S.isDataTexture)if(Wt.length>0){Ft&&ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let K=0,tt=Wt.length;K<tt;K++)yt=Wt[K],Ft?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,xt,Ct,yt.data):e.texImage2D(r.TEXTURE_2D,K,Pt,yt.width,yt.height,0,xt,Ct,yt.data);S.generateMipmaps=!1}else Ft?(ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,ot.width,ot.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,xt,Ct,ot.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,ot.width,ot.height,0,xt,Ct,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,Wt[0].width,Wt[0].height,ot.depth);for(let K=0,tt=Wt.length;K<tt;K++)if(yt=Wt[K],S.format!==Ke)if(xt!==null)if(Ft){if(D)if(S.layerUpdates.size>0){const gt=Dl(yt.width,yt.height,S.format,S.type);for(const mt of S.layerUpdates){const Ut=yt.data.subarray(mt*gt/yt.data.BYTES_PER_ELEMENT,(mt+1)*gt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,mt,yt.width,yt.height,1,xt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,ot.depth,xt,yt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Pt,yt.width,yt.height,ot.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,ot.depth,xt,Ct,yt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Pt,yt.width,yt.height,ot.depth,0,xt,Ct,yt.data)}else{Ft&&ie&&e.texStorage2D(r.TEXTURE_2D,ht,Pt,Wt[0].width,Wt[0].height);for(let K=0,tt=Wt.length;K<tt;K++)yt=Wt[K],S.format!==Ke?xt!==null?Ft?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Pt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,xt,Ct,yt.data):e.texImage2D(r.TEXTURE_2D,K,Pt,yt.width,yt.height,0,xt,Ct,yt.data)}else if(S.isDataArrayTexture)if(Ft){if(ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,Pt,ot.width,ot.height,ot.depth),D)if(S.layerUpdates.size>0){const K=Dl(ot.width,ot.height,S.format,S.type);for(const tt of S.layerUpdates){const gt=ot.data.subarray(tt*K/ot.data.BYTES_PER_ELEMENT,(tt+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,xt,Ct,gt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,xt,Ct,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,xt,Ct,ot.data);else if(S.isData3DTexture)Ft?(ie&&e.texStorage3D(r.TEXTURE_3D,ht,Pt,ot.width,ot.height,ot.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,xt,Ct,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,xt,Ct,ot.data);else if(S.isFramebufferTexture){if(ie)if(Ft)e.texStorage2D(r.TEXTURE_2D,ht,Pt,ot.width,ot.height);else{let K=ot.width,tt=ot.height;for(let gt=0;gt<ht;gt++)e.texImage2D(r.TEXTURE_2D,gt,Pt,K,tt,0,xt,Ct,null),K>>=1,tt>>=1}}else if(Wt.length>0){if(Ft&&ie){const K=St(Wt[0]);e.texStorage2D(r.TEXTURE_2D,ht,Pt,K.width,K.height)}for(let K=0,tt=Wt.length;K<tt;K++)yt=Wt[K],Ft?D&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,xt,Ct,yt):e.texImage2D(r.TEXTURE_2D,K,Pt,xt,Ct,yt);S.generateMipmaps=!1}else if(Ft){if(ie){const K=St(ot);e.texStorage2D(r.TEXTURE_2D,ht,Pt,K.width,K.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Ct,ot)}else e.texImage2D(r.TEXTURE_2D,0,Pt,xt,Ct,ot);g(S)&&p(Q),bt.__version=j.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function J(E,S,z){if(S.image.length!==6)return;const Q=lt(E,S),nt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+z);const j=n.get(nt);if(nt.version!==j.__version||Q===!0){e.activeTexture(r.TEXTURE0+z);const bt=Xt.getPrimaries(Xt.workingColorSpace),pt=S.colorSpace===Bn?null:Xt.getPrimaries(S.colorSpace),vt=S.colorSpace===Bn||bt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Yt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let tt=0;tt<6;tt++)!Yt&&!ot?xt[tt]=_(S.image[tt],!0,i.maxCubemapSize):xt[tt]=ot?S.image[tt].image:S.image[tt],xt[tt]=jt(S,xt[tt]);const Ct=xt[0],Pt=s.convert(S.format,S.colorSpace),yt=s.convert(S.type),Wt=M(S.internalFormat,Pt,yt,S.colorSpace),Ft=S.isVideoTexture!==!0,ie=j.__version===void 0||Q===!0,D=nt.dataReady;let ht=C(S,Ct);$(r.TEXTURE_CUBE_MAP,S);let K;if(Yt){Ft&&ie&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,Ct.width,Ct.height);for(let tt=0;tt<6;tt++){K=xt[tt].mipmaps;for(let gt=0;gt<K.length;gt++){const mt=K[gt];S.format!==Ke?Pt!==null?Ft?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,mt.width,mt.height,Pt,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Wt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,mt.width,mt.height,Pt,yt,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Wt,mt.width,mt.height,0,Pt,yt,mt.data)}}}else{if(K=S.mipmaps,Ft&&ie){K.length>0&&ht++;const tt=St(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,xt[tt].width,xt[tt].height,Pt,yt,xt[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,xt[tt].width,xt[tt].height,0,Pt,yt,xt[tt].data);for(let gt=0;gt<K.length;gt++){const Ut=K[gt].image[tt].image;Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Ut.width,Ut.height,Pt,yt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Wt,Ut.width,Ut.height,0,Pt,yt,Ut.data)}}else{Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt,yt,xt[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Wt,Pt,yt,xt[tt]);for(let gt=0;gt<K.length;gt++){const mt=K[gt];Ft?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Pt,yt,mt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Wt,Pt,yt,mt.image[tt])}}}g(S)&&p(r.TEXTURE_CUBE_MAP),j.__version=nt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function rt(E,S,z,Q,nt,j){const bt=s.convert(z.format,z.colorSpace),pt=s.convert(z.type),vt=M(z.internalFormat,bt,pt,z.colorSpace),Yt=n.get(S),ot=n.get(z);if(ot.__renderTarget=S,!Yt.__hasExternalTextures){const xt=Math.max(1,S.width>>j),Ct=Math.max(1,S.height>>j);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,vt,xt,Ct,S.depth,0,bt,pt,null):e.texImage2D(nt,j,vt,xt,Ct,0,bt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,nt,ot.__webglTexture,0,Ht(S)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,nt,ot.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(E,S,z){if(r.bindRenderbuffer(r.RENDERBUFFER,E),S.depthBuffer){const Q=S.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,j=x(S.stencilBuffer,nt),bt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=Ht(S);Vt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,j,S.width,S.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,E)}else{const Q=S.textures;for(let nt=0;nt<Q.length;nt++){const j=Q[nt],bt=s.convert(j.format,j.colorSpace),pt=s.convert(j.type),vt=M(j.internalFormat,bt,pt,j.colorSpace),Yt=Ht(S);z&&Vt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,vt,S.width,S.height):Vt(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,vt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,vt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ct(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const nt=Q.__webglTexture,j=Ht(S);if(S.depthTexture.format===Di)Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Hi)Vt(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function wt(E){const S=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){const Q=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Q}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ct(S.__webglFramebuffer,E)}else if(z){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=r.createRenderbuffer(),it(S.__webglDepthbuffer[Q],E,!1);else{const nt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),it(S.__webglDepthbuffer,E,!1);else{const Q=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function At(E,S,z){const Q=n.get(E);S!==void 0&&rt(Q.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&wt(E)}function se(E){const S=E.texture,z=n.get(E),Q=n.get(S);E.addEventListener("dispose",A);const nt=E.textures,j=E.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=S.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let vt=0;vt<S.mipmaps.length;vt++)z.__webglFramebuffer[pt][vt]=r.createFramebuffer()}else z.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)z.__webglFramebuffer[pt]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(bt)for(let pt=0,vt=nt.length;pt<vt;pt++){const Yt=n.get(nt[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(E.samples>0&&Vt(E)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const vt=nt[pt];z.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[pt]);const Yt=s.convert(vt.format,vt.colorSpace),ot=s.convert(vt.type),xt=M(vt.internalFormat,Yt,ot,vt.colorSpace,E.isXRRenderTarget===!0),Ct=Ht(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,xt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,z.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),it(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),$(r.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)rt(z.__webglFramebuffer[pt][vt],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else rt(z.__webglFramebuffer[pt],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let pt=0,vt=nt.length;pt<vt;pt++){const Yt=nt[pt],ot=n.get(Yt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),$(r.TEXTURE_2D,Yt),rt(z.__webglFramebuffer,E,Yt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),g(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pt=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,Q.__webglTexture),$(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)rt(z.__webglFramebuffer[vt],E,S,r.COLOR_ATTACHMENT0,pt,vt);else rt(z.__webglFramebuffer,E,S,r.COLOR_ATTACHMENT0,pt,0);g(S)&&p(pt),e.unbindTexture()}E.depthBuffer&&wt(E)}function Bt(E){const S=E.textures;for(let z=0,Q=S.length;z<Q;z++){const nt=S[z];if(g(nt)){const j=v(E),bt=n.get(nt).__webglTexture;e.bindTexture(j,bt),p(j),e.unbindTexture()}}}const le=[],I=[];function ke(E){if(E.samples>0){if(Vt(E)===!1){const S=E.textures,z=E.width,Q=E.height;let nt=r.COLOR_BUFFER_BIT;const j=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(E),pt=S.length>1;if(pt)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const Yt=n.get(S[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,z,Q,0,0,z,Q,nt,r.NEAREST),l===!0&&(le.length=0,I.length=0,le.push(r.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(le.push(j),I.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const Yt=n.get(S[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Ht(E){return Math.min(i.maxSamples,E.samples)}function Vt(E){const S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(E){const S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function jt(E,S){const z=E.colorSpace,Q=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==De&&z!==Bn&&(Xt.getTransfer(z)===ne?(Q!==Ke||nt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function St(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=At,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Vt}function _0(r,t){function e(n,i=Bn){let s;const o=Xt.getTransfer(i);if(n===Pn)return r.UNSIGNED_BYTE;if(n===ca)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return r.BYTE;if(n===wc)return r.SHORT;if(n===ps)return r.UNSIGNED_SHORT;if(n===la)return r.INT;if(n===ai)return r.UNSIGNED_INT;if(n===rn)return r.FLOAT;if(n===vs)return r.HALF_FLOAT;if(n===Ec)return r.ALPHA;if(n===Ac)return r.RGB;if(n===Ke)return r.RGBA;if(n===Cc)return r.LUMINANCE;if(n===Rc)return r.LUMINANCE_ALPHA;if(n===Di)return r.DEPTH_COMPONENT;if(n===Hi)return r.DEPTH_STENCIL;if(n===ua)return r.RED;if(n===da)return r.RED_INTEGER;if(n===Pc)return r.RG;if(n===fa)return r.RG_INTEGER;if(n===pa)return r.RGBA_INTEGER;if(n===sr||n===rr||n===or||n===ar)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Co||n===Ro||n===Po)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ao)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Io||n===Do)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Lo||n===Io)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Do)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===Yo||n===qo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ko)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===Ko||n===Zo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===lr)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===jo||n===$o||n===Jo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const v0={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new pe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:x0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S0 extends ci{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new M0,g=e.getContextAttributes();let p=null,v=null;const M=[],x=[],C=new It;let T=null;const A=new Pe;A.viewport=new Zt;const L=new Pe;L.viewport=new Zt;const w=[A,L],y=new Cd;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=M[G];return J===void 0&&(J=new ro,M[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=M[G];return J===void 0&&(J=new ro,M[G]=J),J.getGripSpace()},this.getHand=function(G){let J=M[G];return J===void 0&&(J=new ro,M[G]=J),J.getHandSpace()};function F(G){const J=x.indexOf(G.inputSource);if(J===-1)return;const rt=M[J];rt!==void 0&&(rt.update(G.inputSource,G.frame,c||o),rt.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",q);for(let G=0;G<M.length;G++){const J=x[G];J!==null&&(x[G]=null,M[G].disconnect(J))}P=null,V=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let rt=null,it=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Hi:Di,it=g.stencil?zi:ai);const wt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new li(d.textureWidth,d.textureHeight,{format:Ke,type:Pn,depthTexture:new jc(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new li(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(G){for(let J=0;J<G.removed.length;J++){const rt=G.removed[J],it=x.indexOf(rt);it>=0&&(x[it]=null,M[it].disconnect(rt))}for(let J=0;J<G.added.length;J++){const rt=G.added[J];let it=x.indexOf(rt);if(it===-1){for(let wt=0;wt<M.length;wt++)if(wt>=x.length){x.push(rt),it=wt;break}else if(x[wt]===null){x[wt]=rt,it=wt;break}if(it===-1)break}const ct=M[it];ct&&ct.connect(rt)}}const X=new R,B=new R;function O(G,J,rt){X.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(rt.matrixWorld);const it=X.distanceTo(B),ct=J.projectionMatrix.elements,wt=rt.projectionMatrix.elements,At=ct[14]/(ct[10]-1),se=ct[14]/(ct[10]+1),Bt=(ct[9]+1)/ct[5],le=(ct[9]-1)/ct[5],I=(ct[8]-1)/ct[0],ke=(wt[8]+1)/wt[0],Ht=At*I,Vt=At*ke,ft=it/(-I+ke),jt=ft*-I;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(jt),G.translateZ(ft),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ct[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const St=At+ft,E=se+ft,S=Ht-jt,z=Vt+(it-jt),Q=Bt*se/E*St,nt=le*se/E*St;G.projectionMatrix.makePerspective(S,z,Q,nt,St,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function et(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let J=G.near,rt=G.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(rt=_.depthFar)),y.near=L.near=A.near=J,y.far=L.far=A.far=rt,(P!==y.near||V!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,V=y.far),A.layers.mask=G.layers.mask|2,L.layers.mask=G.layers.mask|4,y.layers.mask=A.layers.mask|L.layers.mask;const it=G.parent,ct=y.cameras;et(y,it);for(let wt=0;wt<ct.length;wt++)et(ct[wt],it);ct.length===2?O(y,A,L):y.projectionMatrix.copy(A.projectionMatrix),U(G,y,it)};function U(G,J,rt){rt===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(rt.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Gi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Z=null;function $(G,J){if(h=J.getViewerPose(c||o),m=J,h!==null){const rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let it=!1;rt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let wt=0;wt<rt.length;wt++){const At=rt[wt];let se=null;if(f!==null)se=f.getViewport(At);else{const le=u.getViewSubImage(d,At);se=le.viewport,wt===0&&(t.setRenderTargetTextures(v,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(v))}let Bt=w[wt];Bt===void 0&&(Bt=new Pe,Bt.layers.enable(wt),Bt.viewport=new Zt,w[wt]=Bt),Bt.matrix.fromArray(At.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(At.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(se.x,se.y,se.width,se.height),wt===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(Bt)}const ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const wt=u.getDepthInformation(rt[0]);wt&&wt.isValid&&wt.texture&&_.init(t,wt,i.renderState)}}for(let rt=0;rt<M.length;rt++){const it=x[rt],ct=M[rt];it!==null&&ct!==void 0&&ct.update(it,J,c||o)}Z&&Z(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const lt=new nh;lt.setAnimationLoop($),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}}const ti=new hn,b0=new Nt;function w0(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vc(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Le&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Le&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,x=v.envMapRotation;M&&(g.envMap.value=M,ti.copy(x),ti.x*=-1,ti.y*=-1,ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),g.envMapRotation.value.setFromMatrix4(b0.makeRotationFromEuler(ti)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function T0(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function c(v,M){let x=i[v.id];x===void 0&&(m(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));const C=M.program;n.updateUBOMapping(v,C);const T=t.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function h(v){const M=u();v.__bindingPointIndex=M;const x=r.createBuffer(),C=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,C,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=i[v.id],x=v.uniforms,C=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,A=x.length;T<A;T++){const L=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,y=L.length;w<y;w++){const P=L[w];if(f(P,T,w,C)===!0){const V=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let q=0;q<F.length;q++){const X=F[q],B=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,V+Y,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,Y),Y+=B.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,M,x,C){const T=v.value,A=M+"_"+x;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const L=C[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return C[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(v){const M=v.uniforms;let x=0;const C=16;for(let A=0,L=M.length;A<L;A++){const w=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,P=w.length;y<P;y++){const V=w[y],F=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,q=F.length;Y<q;Y++){const X=F[Y],B=_(X),O=x%C,et=O%B.boundary,U=O+et;x+=et,U!==0&&C-U<B.storage&&(x+=C-U),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=B.storage}}}const T=x%C;return T>0&&(x+=C-T),v.__size=x,v.__cache={},this}function _(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){const M=v.target;M.removeEventListener("dispose",g);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class E0{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Yn,this.toneMappingExposure=1;const x=this;let C=!1,T=0,A=0,L=null,w=-1,y=null;const P=new Zt,V=new Zt;let F=null;const Y=new dt(0);let q=0,X=e.width,B=e.height,O=1,et=null,U=null;const Z=new Zt(0,0,X,B),$=new Zt(0,0,X,B);let lt=!1;const G=new Sa;let J=!1,rt=!1;this.transmissionResolutionScale=1;const it=new Nt,ct=new Nt,wt=new R,At=new Zt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function le(){return L===null?O:1}let I=n;function ke(b,k){return e.getContext(b,k)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${aa}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){const k="webgl2";if(I=ke(k,b),I===null)throw ke(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ht,Vt,ft,jt,St,E,S,z,Q,nt,j,bt,pt,vt,Yt,ot,xt,Ct,Pt,yt,Wt,Ft,ie,D;function ht(){Ht=new Nm(I),Ht.init(),Ft=new _0(I,Ht),Vt=new Rm(I,Ht,t,Ft),ft=new m0(I,Ht),Vt.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),jt=new Om(I),St=new n0,E=new g0(I,Ht,ft,St,Vt,Ft,jt),S=new Lm(x),z=new km(x),Q=new Wd(I),ie=new Am(I,Q),nt=new Um(I,Q,jt,ie),j=new zm(I,nt,Q,jt),Pt=new Bm(I,Vt,E),ot=new Pm(St),bt=new e0(x,S,z,Ht,Vt,ie,ot),pt=new w0(x,St),vt=new s0,Yt=new h0(Ht),Ct=new Em(x,S,z,ft,j,f,l),xt=new f0(x,j,Vt),D=new T0(I,jt,Vt,ft),yt=new Cm(I,Ht,jt),Wt=new Fm(I,Ht,jt),jt.programs=bt.programs,x.capabilities=Vt,x.extensions=Ht,x.properties=St,x.renderLists=vt,x.shadowMap=xt,x.state=ft,x.info=jt}ht();const K=new S0(x,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(X,B,!1))},this.getSize=function(b){return b.set(X,B)},this.setSize=function(b,k,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,B=k,e.width=Math.floor(b*O),e.height=Math.floor(k*O),H===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(X*O,B*O).floor()},this.setDrawingBufferSize=function(b,k,H){X=b,B=k,O=H,e.width=Math.floor(b*H),e.height=Math.floor(k*H),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Z)},this.setViewport=function(b,k,H,W){b.isVector4?Z.set(b.x,b.y,b.z,b.w):Z.set(b,k,H,W),ft.viewport(P.copy(Z).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,k,H,W){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,k,H,W),ft.scissor(V.copy($).multiplyScalar(O).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(b){ft.setScissorTest(lt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){U=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,k=!0,H=!0){let W=0;if(b){let N=!1;if(L!==null){const st=L.texture.format;N=st===pa||st===fa||st===da}if(N){const st=L.texture.type,ut=st===Pn||st===ai||st===ps||st===zi||st===ca||st===ha,_t=Ct.getClearColor(),Mt=Ct.getClearAlpha(),Lt=_t.r,Dt=_t.g,Tt=_t.b;ut?(m[0]=Lt,m[1]=Dt,m[2]=Tt,m[3]=Mt,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=Lt,_[1]=Dt,_[2]=Tt,_[3]=Mt,I.clearBufferiv(I.COLOR,0,_))}else W|=I.COLOR_BUFFER_BIT}k&&(W|=I.DEPTH_BUFFER_BIT),H&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ct.dispose(),vt.dispose(),Yt.dispose(),St.dispose(),S.dispose(),z.dispose(),j.dispose(),ie.dispose(),D.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Na),K.removeEventListener("sessionend",Ua),qn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=jt.autoReset,k=xt.enabled,H=xt.autoUpdate,W=xt.needsUpdate,N=xt.type;ht(),jt.autoReset=b,xt.enabled=k,xt.autoUpdate=H,xt.needsUpdate=W,xt.type=N}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ut(b){const k=b.target;k.removeEventListener("dispose",Ut),ce(k)}function ce(b){Se(b),St.remove(b)}function Se(b){const k=St.get(b).programs;k!==void 0&&(k.forEach(function(H){bt.releaseProgram(H)}),b.isShaderMaterial&&bt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,H,W,N,st){k===null&&(k=se);const ut=N.isMesh&&N.matrixWorld.determinant()<0,_t=fh(b,k,H,W,N);ft.setMaterial(W,ut);let Mt=H.index,Lt=1;if(W.wireframe===!0){if(Mt=nt.getWireframeAttribute(H),Mt===void 0)return;Lt=2}const Dt=H.drawRange,Tt=H.attributes.position;let qt=Dt.start*Lt,$t=(Dt.start+Dt.count)*Lt;st!==null&&(qt=Math.max(qt,st.start*Lt),$t=Math.min($t,(st.start+st.count)*Lt)),Mt!==null?(qt=Math.max(qt,0),$t=Math.min($t,Mt.count)):Tt!=null&&(qt=Math.max(qt,0),$t=Math.min($t,Tt.count));const de=$t-qt;if(de<0||de===1/0)return;ie.setup(N,W,_t,H,Mt);let he,Kt=yt;if(Mt!==null&&(he=Q.get(Mt),Kt=Wt,Kt.setIndex(he)),N.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*le()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(N.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),ft.setLineWidth(Et*le()),N.isLineSegments?Kt.setMode(I.LINES):N.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else N.isPoints?Kt.setMode(I.POINTS):N.isSprite&&Kt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,xe=N._multiDrawCounts,Jt=N._multiDrawCount,$e=Mt?Q.get(Mt).bytesPerElement:1,hi=St.get(W).currentProgram.getUniforms();for(let Fe=0;Fe<Jt;Fe++)hi.setValue(I,"_gl_DrawID",Fe),Kt.render(Et[Fe]/$e,xe[Fe])}else if(N.isInstancedMesh)Kt.renderInstances(qt,de,N.count);else if(H.isInstancedBufferGeometry){const Et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xe=Math.min(H.instanceCount,Et);Kt.renderInstances(qt,de,xe)}else Kt.render(qt,de)};function te(b,k,H){b.transparent===!0&&b.side===ze&&b.forceSinglePass===!1?(b.side=Le,b.needsUpdate=!0,ws(b,k,H),b.side=Rn,b.needsUpdate=!0,ws(b,k,H),b.side=ze):ws(b,k,H)}this.compile=function(b,k,H=null){H===null&&(H=b),p=Yt.get(H),p.init(k),M.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==H&&b.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){const _t=st[ut];te(_t,H,N),W.add(_t)}else te(st,H,N),W.add(st)}),M.pop(),p=null,W},this.compileAsync=function(b,k,H=null){const W=this.compile(b,k,H);return new Promise(N=>{function st(){if(W.forEach(function(ut){St.get(ut).currentProgram.isReady()&&W.delete(ut)}),W.size===0){N(b);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let je=null;function pn(b){je&&je(b)}function Na(){qn.stop()}function Ua(){qn.start()}const qn=new nh;qn.setAnimationLoop(pn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(b){je=b,K.setAnimationLoop(b),b===null?qn.stop():qn.start()},K.addEventListener("sessionstart",Na),K.addEventListener("sessionend",Ua),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,k,L),p=Yt.get(b,M.length),p.init(k),M.push(p),ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G.setFromProjectionMatrix(ct),rt=this.localClippingEnabled,J=ot.init(this.clippingPlanes,rt),g=vt.get(b,v.length),g.init(),v.push(g),K.enabled===!0&&K.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&Sr(st,k,-1/0,x.sortObjects)}Sr(b,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,U),Bt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Bt&&Ct.addToRenderList(g,b),this.info.render.frame++,J===!0&&ot.beginShadows();const H=p.state.shadowsArray;xt.render(H,b,k),J===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),k.isArrayCamera){const st=k.cameras;if(N.length>0)for(let ut=0,_t=st.length;ut<_t;ut++){const Mt=st[ut];Oa(W,N,b,Mt)}Bt&&Ct.render(b);for(let ut=0,_t=st.length;ut<_t;ut++){const Mt=st[ut];Fa(g,b,Mt,Mt.viewport)}}else N.length>0&&Oa(W,N,b,k),Bt&&Ct.render(b),Fa(g,b,k);L!==null&&A===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(x,b,k),ie.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],J===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Sr(b,k,H,W){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){W&&At.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ct);const ut=j.update(b),_t=b.material;_t.visible&&g.push(b,ut,_t,H,At.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const ut=j.update(b),_t=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),At.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),At.copy(ut.boundingSphere.center)),At.applyMatrix4(b.matrixWorld).applyMatrix4(ct)),Array.isArray(_t)){const Mt=ut.groups;for(let Lt=0,Dt=Mt.length;Lt<Dt;Lt++){const Tt=Mt[Lt],qt=_t[Tt.materialIndex];qt&&qt.visible&&g.push(b,ut,qt,H,At.z,Tt)}}else _t.visible&&g.push(b,ut,_t,H,At.z,null)}}const st=b.children;for(let ut=0,_t=st.length;ut<_t;ut++)Sr(st[ut],k,H,W)}function Fa(b,k,H,W){const N=b.opaque,st=b.transmissive,ut=b.transparent;p.setupLightsView(H),J===!0&&ot.setGlobalState(x.clippingPlanes,H),W&&ft.viewport(P.copy(W)),N.length>0&&bs(N,k,H),st.length>0&&bs(st,k,H),ut.length>0&&bs(ut,k,H),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Oa(b,k,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new li(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?vs:Pn,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const st=p.state.transmissionRenderTarget[W.id],ut=W.viewport||P;st.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const _t=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(Y),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&Ct.render(H);const Mt=x.toneMapping;x.toneMapping=Yn;const Lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),J===!0&&ot.setGlobalState(x.clippingPlanes,W),bs(b,H,W),E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Tt=0,qt=k.length;Tt<qt;Tt++){const $t=k[Tt],de=$t.object,he=$t.geometry,Kt=$t.material,Et=$t.group;if(Kt.side===ze&&de.layers.test(W.layers)){const xe=Kt.side;Kt.side=Le,Kt.needsUpdate=!0,Ba(de,H,W,he,Kt,Et),Kt.side=xe,Kt.needsUpdate=!0,Dt=!0}}Dt===!0&&(E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st))}x.setRenderTarget(_t),x.setClearColor(Y,q),Lt!==void 0&&(W.viewport=Lt),x.toneMapping=Mt}function bs(b,k,H){const W=k.isScene===!0?k.overrideMaterial:null;for(let N=0,st=b.length;N<st;N++){const ut=b[N],_t=ut.object,Mt=ut.geometry,Lt=W===null?ut.material:W,Dt=ut.group;_t.layers.test(H.layers)&&Ba(_t,k,H,Mt,Lt,Dt)}}function Ba(b,k,H,W,N,st){b.onBeforeRender(x,k,H,W,N,st),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(x,k,H,W,b,st),N.transparent===!0&&N.side===ze&&N.forceSinglePass===!1?(N.side=Le,N.needsUpdate=!0,x.renderBufferDirect(H,k,W,N,b,st),N.side=Rn,N.needsUpdate=!0,x.renderBufferDirect(H,k,W,N,b,st),N.side=ze):x.renderBufferDirect(H,k,W,N,b,st),b.onAfterRender(x,k,H,W,N,st)}function ws(b,k,H){k.isScene!==!0&&(k=se);const W=St.get(b),N=p.state.lights,st=p.state.shadowsArray,ut=N.state.version,_t=bt.getParameters(b,N.state,st,k,H),Mt=bt.getProgramCacheKey(_t);let Lt=W.programs;W.environment=b.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(b.isMeshStandardMaterial?z:S).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Lt===void 0&&(b.addEventListener("dispose",Ut),Lt=new Map,W.programs=Lt);let Dt=Lt.get(Mt);if(Dt!==void 0){if(W.currentProgram===Dt&&W.lightsStateVersion===ut)return Ha(b,_t),Dt}else _t.uniforms=bt.getUniforms(b),b.onBeforeCompile(_t,x),Dt=bt.acquireProgram(_t,Mt),Lt.set(Mt,Dt),W.uniforms=_t.uniforms;const Tt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Tt.clippingPlanes=ot.uniform),Ha(b,_t),W.needsLights=mh(b),W.lightsStateVersion=ut,W.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Dt,W.uniformsList=null,Dt}function za(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=cr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ha(b,k){const H=St.get(b);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function fh(b,k,H,W,N){k.isScene!==!0&&(k=se),E.resetTextureUnits();const st=k.fog,ut=W.isMeshStandardMaterial?k.environment:null,_t=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:De,Mt=(W.isMeshStandardMaterial?z:S).get(W.envMap||ut),Lt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,$t=!!H.morphAttributes.color;let de=Yn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(de=x.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Kt=he!==void 0?he.length:0,Et=St.get(W),xe=p.state.lights;if(J===!0&&(rt===!0||b!==y)){const Ae=b===y&&W.id===w;ot.setState(W,b,Ae)}let Jt=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==xe.state.version||Et.outputColorSpace!==_t||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==Mt||W.fog===!0&&Et.fog!==st||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==ot.numPlanes||Et.numIntersection!==ot.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Dt||Et.morphTargets!==Tt||Et.morphNormals!==qt||Et.morphColors!==$t||Et.toneMapping!==de||Et.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,Et.__version=W.version);let $e=Et.currentProgram;Jt===!0&&($e=ws(W,k,N));let hi=!1,Fe=!1,$i=!1;const oe=$e.getUniforms(),Ve=Et.uniforms;if(ft.useProgram($e.program)&&(hi=!0,Fe=!0,$i=!0),W.id!==w&&(w=W.id,Fe=!0),hi||y!==b){ft.buffers.depth.getReversed()?(it.copy(b.projectionMatrix),Eu(it),Au(it),oe.setValue(I,"projectionMatrix",it)):oe.setValue(I,"projectionMatrix",b.projectionMatrix),oe.setValue(I,"viewMatrix",b.matrixWorldInverse);const Ne=oe.map.cameraPosition;Ne!==void 0&&Ne.setValue(I,wt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&oe.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Fe=!0,$i=!0)}if(N.isSkinnedMesh){oe.setOptional(I,N,"bindMatrix"),oe.setOptional(I,N,"bindMatrixInverse");const Ae=N.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),oe.setValue(I,"boneTexture",Ae.boneTexture,E))}N.isBatchedMesh&&(oe.setOptional(I,N,"batchingTexture"),oe.setValue(I,"batchingTexture",N._matricesTexture,E),oe.setOptional(I,N,"batchingIdTexture"),oe.setValue(I,"batchingIdTexture",N._indirectTexture,E),oe.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&oe.setValue(I,"batchingColorTexture",N._colorsTexture,E));const We=H.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&Pt.update(N,H,$e),(Fe||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,oe.setValue(I,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ve.envMap.value=Mt,Ve.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Fe&&(oe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&ph(Ve,$i),st&&W.fog===!0&&pt.refreshFogUniforms(Ve,st),pt.refreshMaterialUniforms(Ve,W,O,B,p.state.transmissionRenderTarget[b.id]),cr.upload(I,za(Et),Ve,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cr.upload(I,za(Et),Ve,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&oe.setValue(I,"center",N.center),oe.setValue(I,"modelViewMatrix",N.modelViewMatrix),oe.setValue(I,"normalMatrix",N.normalMatrix),oe.setValue(I,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ae=W.uniformsGroups;for(let Ne=0,br=Ae.length;Ne<br;Ne++){const Kn=Ae[Ne];D.update(Kn,$e),D.bind(Kn,$e)}}return $e}function ph(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function mh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,k,H){St.get(b.texture).__webglTexture=k,St.get(b.depthTexture).__webglTexture=H;const W=St.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){const H=St.get(b);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0};const gh=I.createFramebuffer();this.setRenderTarget=function(b,k=0,H=0){L=b,T=k,A=H;let W=!0,N=null,st=!1,ut=!1;if(b){const Mt=St.get(b);if(Mt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Mt.__hasExternalTextures)E.rebindTextures(b,St.get(b.texture).__webglTexture,St.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Tt=b.depthTexture;if(Mt.__boundDepthTexture!==Tt){if(Tt!==null&&St.has(Tt)&&(b.width!==Tt.image.width||b.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ut=!0);const Dt=St.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[k])?N=Dt[k][H]:N=Dt[k],st=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?N=St.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?N=Dt[H]:N=Dt,P.copy(b.viewport),V.copy(b.scissor),F=b.scissorTest}else P.copy(Z).multiplyScalar(O).floor(),V.copy($).multiplyScalar(O).floor(),F=lt;if(H!==0&&(N=gh),ft.bindFramebuffer(I.FRAMEBUFFER,N)&&W&&ft.drawBuffers(b,N),ft.viewport(P),ft.scissor(V),ft.setScissorTest(F),st){const Mt=St.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,H)}else if(ut){const Mt=St.get(b.texture),Lt=k;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.__webglTexture,H,Lt)}else if(b!==null&&H!==0){const Mt=St.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(b,k,H,W,N,st,ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){ft.bindFramebuffer(I.FRAMEBUFFER,_t);try{const Mt=b.texture,Lt=Mt.format,Dt=Mt.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-W&&H>=0&&H<=b.height-N&&I.readPixels(k,H,W,N,Ft.convert(Lt),Ft.convert(Dt),st)}finally{const Mt=L!==null?St.get(L).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,k,H,W,N,st,ut){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){const Mt=b.texture,Lt=Mt.format,Dt=Mt.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-W&&H>=0&&H<=b.height-N){ft.bindFramebuffer(I.FRAMEBUFFER,_t);const Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(k,H,W,N,Ft.convert(Lt),Ft.convert(Dt),0);const qt=L!==null?St.get(L).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,qt);const $t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tu(I,$t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Tt),I.deleteSync($t),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,H=0){b.isTexture!==!0&&(Ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-H),N=Math.floor(b.image.width*W),st=Math.floor(b.image.height*W),ut=k!==null?k.x:0,_t=k!==null?k.y:0;E.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ut,_t,N,st),ft.unbindTexture()};const _h=I.createFramebuffer(),vh=I.createFramebuffer();this.copyTextureToTexture=function(b,k,H=null,W=null,N=0,st=null){b.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],k=arguments[2],st=arguments[3]||0,H=null),st===null&&(N!==0?(Ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let ut,_t,Mt,Lt,Dt,Tt,qt,$t,de;const he=b.isCompressedTexture?b.mipmaps[st]:b.image;if(H!==null)ut=H.max.x-H.min.x,_t=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Lt=H.min.x,Dt=H.min.y,Tt=H.isBox3?H.min.z:0;else{const We=Math.pow(2,-N);ut=Math.floor(he.width*We),_t=Math.floor(he.height*We),b.isDataArrayTexture?Mt=he.depth:b.isData3DTexture?Mt=Math.floor(he.depth*We):Mt=1,Lt=0,Dt=0,Tt=0}W!==null?(qt=W.x,$t=W.y,de=W.z):(qt=0,$t=0,de=0);const Kt=Ft.convert(k.format),Et=Ft.convert(k.type);let xe;k.isData3DTexture?(E.setTexture3D(k,0),xe=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),xe=I.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),xe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),$e=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hi=I.getParameter(I.UNPACK_SKIP_PIXELS),Fe=I.getParameter(I.UNPACK_SKIP_ROWS),$i=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);const oe=b.isDataArrayTexture||b.isData3DTexture,Ve=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const We=St.get(b),Ae=St.get(k),Ne=St.get(We.__renderTarget),br=St.get(Ae.__renderTarget);ft.bindFramebuffer(I.READ_FRAMEBUFFER,Ne.__webglFramebuffer),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,br.__webglFramebuffer);for(let Kn=0;Kn<Mt;Kn++)oe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(b).__webglTexture,N,Tt+Kn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(k).__webglTexture,st,de+Kn)),I.blitFramebuffer(Lt,Dt,ut,_t,qt,$t,ut,_t,I.DEPTH_BUFFER_BIT,I.NEAREST);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||St.has(b)){const We=St.get(b),Ae=St.get(k);ft.bindFramebuffer(I.READ_FRAMEBUFFER,_h),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,vh);for(let Ne=0;Ne<Mt;Ne++)oe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,N,Tt+Ne):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,N),Ve?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.__webglTexture,st,de+Ne):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,st),N!==0?I.blitFramebuffer(Lt,Dt,ut,_t,qt,$t,ut,_t,I.COLOR_BUFFER_BIT,I.NEAREST):Ve?I.copyTexSubImage3D(xe,st,qt,$t,de+Ne,Lt,Dt,ut,_t):I.copyTexSubImage2D(xe,st,qt,$t,Lt,Dt,ut,_t);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ve?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(xe,st,qt,$t,de,ut,_t,Mt,Kt,Et,he.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(xe,st,qt,$t,de,ut,_t,Mt,Kt,he.data):I.texSubImage3D(xe,st,qt,$t,de,ut,_t,Mt,Kt,Et,he):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,qt,$t,ut,_t,Kt,Et,he.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,qt,$t,he.width,he.height,Kt,he.data):I.texSubImage2D(I.TEXTURE_2D,st,qt,$t,ut,_t,Kt,Et,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$i),st===0&&k.generateMipmaps&&I.generateMipmap(xe),ft.unbindTexture()},this.copyTextureToTexture3D=function(b,k,H=null,W=null,N=0){return b.isTexture!==!0&&(Ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,b=arguments[2],k=arguments[3],N=arguments[4]||0),Ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,H,W,N)},this.initRenderTarget=function(b){St.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,ft.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}}const zn=5600,sc=zn*.5;function Wn(r,t=zn){const e=t*.5;return r>=-e&&r<e?r:((r+e)%t+t)%t-e}function Ze(r,t,e,n,i=zn){const s=Wn(e-r,i),o=Wn(n-t,i),a=s*s+o*o;return{dx:s,dz:o,distSq:a,dist:Math.sqrt(a)}}function Rt(r,t,e){return r<t?t:r>e?e:r}function Sn(r,t,e){return r+(t-r)*e}function ae(r,t,e,n){return Sn(r,t,1-Math.exp(-e*n))}const An=[{id:"ivory-crimson",name:"Classic Ivory & Crimson",unlockStamps:0,envelopeBase:16248800,stripeMain:12077628,stripeAccent:14261059,finColor:12077628,gondolaWood:7227183,brass:14065995,swatchCss:"linear-gradient(135deg, #f7efe0 45%, #b84a3c 45%, #b84a3c 80%, #d99b43 80%)"},{id:"harbor-navy",name:"Harbor Navy & Brass",unlockStamps:0,envelopeBase:15921386,stripeMain:2837619,stripeAccent:13935180,finColor:2837619,gondolaWood:6045227,brass:14264398,swatchCss:"linear-gradient(135deg, #f2f0ea 45%, #2b4c73 45%, #2b4c73 80%, #d4a24c 80%)"},{id:"meadow-sage",name:"Meadow Sage & Ochre",unlockStamps:0,envelopeBase:16118244,stripeMain:5141338,stripeAccent:13932098,finColor:5141338,gondolaWood:6899248,brass:13605702,swatchCss:"linear-gradient(135deg, #f5f1e4 45%, #4e735a 45%, #4e735a 80%, #d49642 80%)"},{id:"sunset-terracotta",name:"Sunset Terracotta",unlockStamps:3,envelopeBase:16510688,stripeMain:13593158,stripeAccent:7032686,finColor:13593158,gondolaWood:6503723,brass:14723923,swatchCss:"linear-gradient(135deg, #fbeee0 45%, #cf6a46 45%, #cf6a46 80%, #6b4f6e 80%)"},{id:"twilight-plum",name:"Twilight Plum & Gold",unlockStamps:6,envelopeBase:15985906,stripeMain:6045027,stripeAccent:14724436,finColor:6045027,gondolaWood:5650475,brass:14922074,swatchCss:"linear-gradient(135deg, #f3ecf2 45%, #5c3d63 45%, #5c3d63 80%, #e0ad54 80%)"},{id:"starlight-midnight",name:"Starlight Midnight",unlockStamps:10,envelopeBase:2438482,stripeMain:14264398,stripeAccent:15261649,finColor:1911620,gondolaWood:5190950,brass:15251553,swatchCss:"linear-gradient(135deg, #253552 45%, #d9a84e 45%, #d9a84e 80%, #e8dfd1 80%)"}];function oo(r){return An.find(t=>t.id===r)??An[0]}const A0=new R(.58,-7.3594,-7.091),C0=Math.PI/6,R0=.335;function P0(r,t,e,n){let i=0,s=-1;if(n){const d=Ze(r,t,n.x,n.z);d.dist>.01&&(i=d.dx/d.dist,s=d.dz/d.dist)}const o=-Math.sin(e),a=-Math.cos(e),l=Math.cos(e),c=-Math.sin(e),h=i*o+s*a,u=i*l+s*c;return Math.atan2(u,h)}class L0{group=new Te;gondolaLookoutAnchor=new R(0,-6.8,-6.32);actor=null;noseLight;cabinLight;aftDeckLight;baseMats=[];mainStripeMats=[];accentMats=[];finMats=[];woodMats=[];brassMats=[];glassMats=[];rudderTopBone=null;rudderBottomBone=null;elevatorLBone=null;elevatorRBone=null;helmWheelNode=null;helmWheelBaseRotZ=0;compassFrame=null;compassNeedlePivot=null;smoothedRudder=0;smoothedElevator=0;smoothedCompassClockwiseRad=0;compassInitialized=!1;currentPalette;constructor(t=An[0],e){this.group.rotation.order="YXZ",this.currentPalette=t,this.noseLight=new ds(16769712,.9,14,1.4),this.noseLight.position.set(0,-6.25,-5.8),this.group.add(this.noseLight),this.cabinLight=new ds(16763261,1.15,22,1.4),this.cabinLight.position.set(0,-6.15,0),this.group.add(this.cabinLight),this.aftDeckLight=new ds(16760427,.55,16,1.5),this.aftDeckLight.position.set(0,-6.5,5.8),this.group.add(this.aftDeckLight);const n=e?.spawnActor("blimp")??null;n&&this.attachGlbActor(n)}attachGlbActor(t){this.actor&&this.group.remove(this.actor.root),this.compassFrame&&(this.group.remove(this.compassFrame),this.compassFrame=null,this.compassNeedlePivot=null),this.actor=t,this.group.add(t.root),this.baseMats.length=0,this.mainStripeMats.length=0,this.accentMats.length=0,this.finMats.length=0,this.woodMats.length=0,this.brassMats.length=0,this.glassMats.length=0,this.helmWheelNode=null;const e=[],n=new Set;t.root.traverse(i=>{const s=i.name.toLowerCase();if(s==="rudder_top"?this.rudderTopBone=i:s==="rudder_bottom"?this.rudderBottomBone=i:s==="elevator_l"?this.elevatorLBone=i:s==="elevator_r"?this.elevatorRBone=i:!this.helmWheelNode&&(s.includes("helmwheel")||s.includes("helm_wheel")||s.includes("shipwheel")||s.includes("ships_wheel"))&&(this.helmWheelNode=i,this.helmWheelBaseRotZ=i.rotation.z),i.isMesh&&/telegraph[ _]and[ _]compass[ _][45]$/i.test(i.name)&&e.push(i),i.isMesh){const o=i,a=Array.isArray(o.material)?o.material:[o.material];for(const l of a){if(!l||n.has(l))continue;n.add(l);const c=l;if(!c.isMeshStandardMaterial)continue;const h=c.name;h.startsWith("Mat_EnvelopeBase")?this.baseMats.push(c):h.startsWith("Mat_StripeMain")?this.mainStripeMats.push(c):h.startsWith("Mat_StripeAccent")?this.accentMats.push(c):h.startsWith("Mat_Fin")?this.finMats.push(c):h.startsWith("Mat_Wood")?this.woodMats.push(c):h.startsWith("Mat_Brass")?this.brassMats.push(c):h.startsWith("Mat_CabinGlass")&&(c.transparent=!0,c.opacity=Math.min(c.opacity>0?c.opacity:.17,.2),c.depthWrite=!1,c.side=ze,this.glassMats.push(c))}}}),this.extractStarboardCompassNeedle(e),t.startIdle("cruise",.45),this.setPalette(this.currentPalette)}extractStarboardCompassNeedle(t){if(t.length===0)return;const e=new Te;e.name="BinnacleCompassFrame",e.position.copy(A0),e.rotation.x=C0,e.updateMatrix();const n=e.matrix.clone().invert(),i=new Te;i.name="BinnacleCompassNeedle",e.add(i);let s=!1;const o=new R;for(const a of t){const l=a.geometry,c=l.getAttribute("position"),h=l.getIndex();if(!c||!h)continue;const u=[],d=[];for(let x=0;x+2<h.count;x+=3){const C=h.getX(x),T=h.getX(x+1),A=h.getX(x+2);(c.getX(C)+c.getX(T)+c.getX(A))/3>.2?d.push(C,T,A):u.push(C,T,A)}if(d.length===0)continue;const f=l.clone();f.setIndex(u),a.geometry=f;const m=new Ee,_=l.getAttribute("normal"),g=new Float32Array(d.length*3),p=new Float32Array(d.length*3),v=new kt().getNormalMatrix(n);for(let x=0;x<d.length;x++){const C=d[x];o.fromBufferAttribute(c,C).applyMatrix4(n),g[x*3]=o.x,g[x*3+1]=o.y,g[x*3+2]=o.z,_?(o.fromBufferAttribute(_,C).applyMatrix3(v).normalize(),p[x*3]=o.x,p[x*3+1]=o.y,p[x*3+2]=o.z):p[x*3+1]=1}m.setAttribute("position",new ue(g,3)),m.setAttribute("normal",new ue(p,3));const M=new ve(m,a.material);M.name=`${a.name}_compass_needle`,i.add(M),s=!0}s&&(this.compassFrame=e,this.compassNeedlePivot=i,this.group.add(e))}getCompassNeedlePivot(){return this.compassNeedlePivot}setPalette(t){this.currentPalette=t;for(const e of this.baseMats)e.color.setHex(t.envelopeBase);for(const e of this.mainStripeMats)e.color.setHex(t.stripeMain);for(const e of this.accentMats)e.color.setHex(t.stripeAccent);for(const e of this.finMats)e.color.setHex(t.finColor);for(const e of this.woodMats)e.color.setHex(t.gondolaWood);for(const e of this.brassMats)e.color.setHex(t.brass)}raycastGondolaInteraction(t){if(!this.actor)return null;this.group.updateMatrixWorld(!0);const e=t.intersectObject(this.actor.root,!0);let n=null;for(const i of e){if(i.distance>180)continue;const s=i.object,o=i.object.name.toLowerCase(),a=Array.isArray(s.material)?s.material:[s.material];if(/glazing|canopy/i.test(o)||a.some(h=>h&&(h.name.startsWith("Mat_CabinGlass")||h.transparent&&(h.opacity??1)<.5))){n||(n={point:i.point,distance:i.distance});continue}const c=i.point.clone();return this.group.worldToLocal(c),c.y>-5.5?{kind:"hull",point:i.point,distance:i.distance}:/helmwheel|telegraph and compass|helm_wheel|shipwheel/i.test(o)||Math.hypot(c.x,c.z- -7.18)<.85&&c.y>-8.38&&c.y<-6.88?{kind:"helm",point:i.point,distance:i.distance}:Math.abs(c.y- -8.45)<.35&&c.z>=-7.5&&c.z<=8.1?{kind:"floor",point:i.point,distance:i.distance}:{kind:"hull",point:i.point,distance:i.distance}}return n?{kind:"hull",point:n.point,distance:n.distance}:null}updateAnimation(t,e,n,i,s,o,a,l=0){if(this.smoothedRudder=ae(this.smoothedRudder,s,5.5,t),this.smoothedElevator=ae(this.smoothedElevator,o,5,t),!this.compassInitialized)this.smoothedCompassClockwiseRad=l,this.compassInitialized=!0;else{let c=l-this.smoothedCompassClockwiseRad;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.smoothedCompassClockwiseRad+=c*(1-Math.exp(-8.5*Math.max(t,.001)))}if(this.compassNeedlePivot&&(this.compassNeedlePivot.rotation.y=-(this.smoothedCompassClockwiseRad-R0)),this.actor){const c=Rt(n*1.45+i/54*.55+(Math.abs(n)<.04?.18:0),-.95,2.1);this.actor.setLoopTimeScale(c),this.actor.update(t,a),this.rudderTopBone&&(this.rudderTopBone.rotation.y+=-this.smoothedRudder*.38),this.rudderBottomBone&&(this.rudderBottomBone.rotation.y+=-this.smoothedRudder*.38),this.elevatorLBone&&(this.elevatorLBone.rotation.x+=this.smoothedElevator*.34),this.elevatorRBone&&(this.elevatorRBone.rotation.x+=this.smoothedElevator*.34),this.helmWheelNode&&(this.helmWheelNode.rotation.z=this.helmWheelBaseRotZ+this.smoothedRudder*1.45)}for(const c of this.glassMats)c.emissiveIntensity=.08+a*.24;this.noseLight.intensity=.85+a*1.35,this.cabinLight.intensity=1.15+a*1.95,this.aftDeckLight.intensity=.45+a*1.55}}const ao=[{id:"astern",label:"Astern",throttle:-.38},{id:"idle",label:"Idle",throttle:0},{id:"slow",label:"Slow",throttle:.34},{id:"cruise",label:"Cruise",throttle:.68},{id:"full",label:"Full",throttle:1}],Qs=72,tr=740,I0=54;class D0{position=new R(0,238,380);yaw=0;pitch=0;roll=0;throttle=.34;forwardSpeed=16;verticalSpeed=0;yawRate=0;velocityXZ=new It(0,-16);bobPhase=0;idleDetentLatch=0;lastWrapShiftX=0;lastWrapShiftZ=0;setTelegraphNotch(t){const e=ao.find(n=>n.id===t);e&&(this.throttle=e.throttle)}getNearestNotch(){let t=ao[1],e=1/0;for(const n of ao){const i=Math.abs(this.throttle-n.throttle);i<e&&(e=i,t=n)}return t}getHeadingDegrees(){return(-Gn.radToDeg(this.yaw)%360+360)%360}getHorizontalSpeed(){return this.velocityXZ.length()}step(t,e,n=null,i=[]){const s=Rt(t,1e-4,.1);if(this.lastWrapShiftX=0,this.lastWrapShiftZ=0,Math.abs(e.throttleAdjust)>.01)if(this.idleDetentLatch>0)this.idleDetentLatch-=s;else{const B=this.throttle,O=Rt(B+e.throttleAdjust*.56*s,-.38,1);B>.005&&O<=.005||B<-.005&&O>=-.005?(this.throttle=0,this.idleDetentLatch=.24):this.throttle=O}else this.idleDetentLatch=0,Math.abs(this.throttle)<.03&&(this.throttle=ae(this.throttle,0,8,s));const o=Rt(e.steer,-1,1),a=.52+.48*Rt(Math.abs(this.forwardSpeed)/28,0,1),l=o*.44*a;this.yawRate=ae(this.yawRate,l,1.9,s),this.yaw+=this.yawRate*s;const c=this.throttle*I0;this.forwardSpeed=ae(this.forwardSpeed,c,.85,s);const h=-Math.sin(this.yaw),u=-Math.cos(this.yaw);let d=h*this.forwardSpeed,f=u*this.forwardSpeed,m=0;if(n&&n.strength>.01){const B=19*n.strength;d+=n.direction.x*B,f+=n.direction.z*B,m=n.direction.y*B*.45}this.velocityXZ.x=ae(this.velocityXZ.x,d,1.35,s),this.velocityXZ.y=ae(this.velocityXZ.y,f,1.35,s);let g=Rt(e.lift,-1,1)*16.5+m;if(this.position.y<Qs+18&&g<0){const B=Rt((this.position.y-Qs)/18,0,1);g*=B}if(this.position.y>tr-24&&g>0){const B=Rt((tr-this.position.y)/24,0,1);g*=B}this.verticalSpeed=ae(this.verticalSpeed,g,1.75,s),this.bobPhase+=s*.78;const p=Math.cos(this.bobPhase)*.28,v=this.position.x,M=this.position.y,x=this.position.z;let C=v+this.velocityXZ.x*s,T=Rt(M+(this.verticalSpeed+p)*s,Qs,tr),A=x+this.velocityXZ.y*s;const L=Rt(s*6.5,0,1);for(const B of i){const O=T-B.y;if(Math.abs(O)>B.halfHeight)continue;const{dx:et,dz:U,dist:Z}=Ze(B.x,B.z,C,A);if(B.halfWidthX!==void 0&&B.halfDepthZ!==void 0){const $=Math.abs(et),lt=Math.abs(O),G=Math.abs(U);if($<B.halfWidthX&&lt<B.halfHeight&&G<B.halfDepthZ){const J=B.halfWidthX-$,rt=B.halfHeight-lt,it=B.halfDepthZ-G;if(rt<=J&&rt<=it){const ct=O>=0?1:-1,wt=rt*L;T+=ct*wt;const At=B.y+ct*Math.max(0,B.halfHeight-3.5);(ct>0&&T<At||ct<0&&T>At)&&(T=At),(ct>0&&this.verticalSpeed<0||ct<0&&this.verticalSpeed>0)&&(this.verticalSpeed*=.4)}else if(it<=J){const ct=U>=0?1:-1;A+=ct*it*L;const wt=Math.max(0,B.halfDepthZ-4.5),At=Ze(B.x,B.z,C,A).dz;Math.abs(At)<wt&&(A+=ct*(wt-Math.abs(At))),ct*this.velocityXZ.y<0&&(this.velocityXZ.y*=.35)}else{const ct=et>=0?1:-1;C+=ct*J*L;const wt=Math.max(0,B.halfWidthX-4.5),At=Ze(B.x,B.z,C,A).dx;Math.abs(At)<wt&&(C+=ct*(wt-Math.abs(At))),ct*this.velocityXZ.x<0&&(this.velocityXZ.x*=.35)}}continue}if(Z<B.radius){const $=Math.max(Z,.01),lt=et/$,G=U/$,J=(B.radius-Z)*L;C+=lt*J,A+=G*J;const rt=Math.max(0,B.radius-5),it=Math.hypot(et+lt*J,U+G*J);if(it<rt){const ct=rt-it;C+=lt*ct,A+=G*ct}}}T=Rt(T,Qs,tr);const w=Math.hypot(C-v,A-x),y=Math.abs(this.verticalSpeed)>.08?Math.abs(this.verticalSpeed*s):0,V=w>.004||y>.004||Math.abs(this.throttle)>.01?Math.hypot(w,y):0,F=Wn(C),Y=Wn(A);this.lastWrapShiftX=F-C,this.lastWrapShiftZ=Y-A,this.position.set(F,T,Y);const q=Rt(this.verticalSpeed/18,-1,1)*.125+Math.sin(this.bobPhase*.9)*.01,X=Rt(this.yawRate/.44,-1,1)*.115+Math.cos(this.bobPhase*.65)*.012;return this.pitch=ae(this.pitch,q,2.2,s),this.roll=ae(this.roll,X,2.4,s),V}syncObject3D(t){t.position.copy(this.position),t.rotation.set(this.pitch,this.yaw,this.roll,"YXZ")}}function rc(r,t){if(t===$h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Qo||t===kc){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Qo)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class k0 extends Zi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new B0(e)}),this.register(function(e){return new z0(e)}),this.register(function(e){return new Z0(e)}),this.register(function(e){return new j0(e)}),this.register(function(e){return new $0(e)}),this.register(function(e){return new G0(e)}),this.register(function(e){return new V0(e)}),this.register(function(e){return new W0(e)}),this.register(function(e){return new X0(e)}),this.register(function(e){return new O0(e)}),this.register(function(e){return new Y0(e)}),this.register(function(e){return new H0(e)}),this.register(function(e){return new K0(e)}),this.register(function(e){return new q0(e)}),this.register(function(e){return new U0(e)}),this.register(function(e){return new J0(e)}),this.register(function(e){return new Q0(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=fs.extractUrlBase(t);o=fs.resolveURL(c,this.path)}else o=fs.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new th(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===ah){try{o[Gt.KHR_BINARY_GLTF]=new t_(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new f_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Gt.KHR_MATERIALS_UNLIT:o[u]=new F0;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new e_(s,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[u]=new n_;break;case Gt.KHR_MESH_QUANTIZATION:o[u]=new i_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function N0(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class U0{constructor(t){this.parser=t,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new dt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],De);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new eh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ds(h),c.distance=u;break;case"spot":c=new wd(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,bn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class F0{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(t,e,n){const i=[];t.color=new dt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],De),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ye))}return Promise.all(i)}}class O0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class B0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new It(a,a)}return Promise.all(s)}}class z0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class H0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class G0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new dt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],De)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ye)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class V0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class W0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new dt().setRGB(a[0],a[1],a[2],De),Promise.all(s)}}class X0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Y0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new dt().setRGB(a[0],a[1],a[2],De),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ye)),Promise.all(s)}}class q0{constructor(t){this.parser=t,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class K0{constructor(t){this.parser=t,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Z0{constructor(t){this.parser=t,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class j0{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class $0{constructor(t){this.parser=t,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class J0{constructor(t){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Q0{constructor(t){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Ye.TRIANGLES&&c.mode!==Ye.TRIANGLE_STRIP&&c.mode!==Ye.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const _=new Nt,g=new R,p=new Ge,v=new R(1,1,1),M=new qc(m.geometry,m.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),M.setMatrixAt(x,_.compose(g,p,v));for(const x in l)if(x==="_COLOR_0"){const C=l[x];M.instanceColor=new mr(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);re.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ah="glTF",os=12,oc={JSON:1313821514,BIN:5130562};class t_{constructor(t){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,os),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ah)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-os,s=new DataView(t,os);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===oc.JSON){const c=new Uint8Array(t,os+o,a);this.content=n.decode(c)}else if(l===oc.BIN){const c=os+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class e_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=ra[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=ra[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Ni[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},a,c,De,d)})})}}class n_{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class i_{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}}class lh extends Ss{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,m=t*c,_=m-c,g=-2*f+3*d,p=f-d,v=1-g,M=p-d+u;for(let x=0;x!==a;x++){const C=o[_+x+a],T=o[_+x+l]*h,A=o[m+x+a],L=o[m+x]*h;s[x]=v*C+M*T+g*A+p*L}return s}}const s_=new Ge;class r_ extends lh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return s_.fromArray(s).normalize().toArray(s),s}}const Ye={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ni={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ac={9728:Ie,9729:He,9984:Sc,9985:ir,9986:as,9987:Tn},lc={33071:Hn,33648:ur,10497:Bi},lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ra={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},On={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},o_={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},co={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ra({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),r.DefaultMaterial}function ei(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function bn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function l_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function c_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function h_(r){let t;const e=r.extensions&&r.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ho(e.attributes):t=r.indices+":"+ho(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ho(r.targets[n]);return t}function ho(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function oa(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const d_=new Nt;class f_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new N0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Md(this.options.manager):this.textureLoader=new Ad(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new th(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ei(s,a,i),bn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(fs.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=lo[i.type],a=Ni[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ue(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=lo[i.type],c=Ni[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(v);M||(_=new c(a,p*f,i.count*f/h),M=new $u(_,f/h),e.cache.add(v,M)),g=new xa(M,l,d%f/h,m)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),g=new ue(_,l,m);if(i.sparse!==void 0){const p=lo.SCALAR,v=Ni[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new v(o[1],M,i.sparse.count*p),T=new c(o[2],x,i.sparse.count*l);a!==null&&(g=new ue(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,L=C.length;A<L;A++){const w=C[A];if(g.setX(w,T[A*l]),l>=2&&g.setY(w,T[A*l+1]),l>=3&&g.setZ(w,T[A*l+2]),l>=4&&g.setW(w,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=ac[d.magFilter]||He,h.minFilter=ac[d.minFilter]||Tn,h.wrapS=lc[d.wrapS]||Bi,h.wrapT=lc[d.wrapT]||Bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ie&&h.minFilter!==He,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(_){const g=new pe(_);g.needsUpdate=!0,d(g)}),e.load(fs.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),bn(u,o),u.userData.mimeType=o.mimeType||u_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Gt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Zc,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Kc,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ra}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Gt.KHR_MATERIALS_UNLIT]){const u=i[Gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new dt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],De),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,ye)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=ze);const h=s.alphaMode||co.OPAQUE;if(h===co.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===co.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==oi&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new It(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==oi&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==oi){const u=s.emissiveFactor;a.emissive=new dt().setRGB(u[0],u[1],u[2],De)}return s.emissiveTexture!==void 0&&o!==oi&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,ye)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),bn(u,s),e.associations.set(u,{materials:t}),s.extensions&&ei(i,u,s),u})}createUniqueName(t){const e=Qt.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return cc(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=h_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=cc(new Ee,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?a_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=o[f];let p;const v=c[f];if(g.mode===Ye.TRIANGLES||g.mode===Ye.TRIANGLE_STRIP||g.mode===Ye.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Qu(_,v):new ve(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ye.TRIANGLE_STRIP?p.geometry=rc(p.geometry,kc):g.mode===Ye.TRIANGLE_FAN&&(p.geometry=rc(p.geometry,Qo));else if(g.mode===Ye.LINES)p=new sd(_,v);else if(g.mode===Ye.LINE_STRIP)p=new ba(_,v);else if(g.mode===Ye.LINE_LOOP)p=new rd(_,v);else if(g.mode===Ye.POINTS)p=new wa(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&c_(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),bn(p,s),g.extensions&&ei(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&ei(i,u[0],s),u[0];const d=new Te;s.extensions&&ei(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Pe(Gn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new La(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),bn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Nt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ma(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let v=0,M=d.length;v<M;v++){const x=d[v],C=f[v],T=m[v],A=_[v],L=g[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=n._createAnimationTracks(x,C,T,A,L);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new na(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,d_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Yc:c.length>1?h=new Te:c.length===1?h=c[0]:h=new re,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),bn(h,s),s.extensions&&ei(n,h,s),s.matrix!==void 0){const u=new Nt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Te;n.name&&(s.name=i.createUniqueName(n.name)),bn(s,n),n.extensions&&ei(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof cn||d instanceof pe)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];On[s.path]===On.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(On[s.path]){case On.weights:c=Wi;break;case On.rotation:c=Xi;break;case On.position:case On.scale:c=Yi;break;default:switch(n.itemSize){case 1:c=Wi;break;case 2:case 3:default:c=Yi;break}break}const h=i.interpolation!==void 0?o_[i.interpolation]:gs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+On[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=oa(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Xi?r_:lh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function p_(r,t,e){const n=t.attributes,i=new Ln;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=oa(Ni[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new R,l=new R;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=oa(Ni[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function cc(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=ra[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Xt.workingColorSpace!==De&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xt.workingColorSpace}" not supported.`),bn(r,t),p_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?l_(r,t.targets,e):r})}function m_(r){const t=new Map,e=new Map,n=r.clone();return ch(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function ch(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)ch(r.children[n],t.children[n],e)}const g_={blimp:"./models/blimp.glb",penny:"./models/penny.glb",gio:"./models/gio.glb",harry:"./models/harry.glb",cloud_tater:"./models/cloud_tater.glb",gumbo_chef:"./models/gumbo_chef.glb",hyrax:"./models/hyrax.glb",harry_dry_bowl:"./models/harry_dry_bowl.glb",gio_food_station:"./models/gio_food_station.glb",haven_lighthouse:"./models/haven_lighthouse.glb",haven_kitchen:"./models/haven_kitchen.glb",haven_windmills:"./models/haven_windmills.glb",haven_sungate:"./models/haven_sungate.glb",haven_observatory:"./models/haven_observatory.glb",haven_spire:"./models/haven_spire.glb",haven_festival:"./models/haven_festival.glb",haven_archipelago:"./models/haven_archipelago.glb",haven_conservatory:"./models/haven_conservatory.glb",haven_relay:"./models/haven_relay.glb"};class __{root;mixer;clips;emissives=[];currentLoopAction=null;activeOneShot=null;delayedTimer=0;pendingOneShotClip=null;pendingOneShotScale=1;constructor(t){this.root=m_(t.scene),this.clips=t.animations??[],this.mixer=new Hd(this.root);const e=new Map;this.root.traverse(n=>{if(n.isSkinnedMesh&&(n.frustumCulled=!1),n.isMesh){const i=n,s=o=>{let a=e.get(o);if(!a){a=o.clone(),e.set(o,a);const l=a;l.isMeshStandardMaterial&&!l.name.startsWith("Mat_CabinGlass")&&l.emissive&&l.emissive.r+l.emissive.g+l.emissive.b>.015&&this.emissives.push({mat:l,baseIntensity:Math.max(l.emissiveIntensity??.6,.35)})}return a};Array.isArray(i.material)?i.material=i.material.map(s):i.material&&(i.material=s(i.material))}}),this.mixer.addEventListener("finished",n=>{if(this.activeOneShot&&n.action===this.activeOneShot){const i=this.activeOneShot;this.activeOneShot=null,this.currentLoopAction?(this.currentLoopAction.reset().play(),i.crossFadeTo(this.currentLoopAction,.28,!1)):i.fadeOut(.25)}})}findClip(t){const e=t.toLowerCase(),n=this.clips.find(s=>s.name.toLowerCase()===e);return n||(this.clips.find(s=>{const o=s.name.toLowerCase();return o.endsWith(`|${e}`)||o.endsWith(`_${e}`)||o.startsWith(e)||o.includes(e)})??null)}startIdle(t="idle",e=1,n=0){const i=this.findClip(t)??this.clips[0]??null;if(!i)return;const s=this.mixer.clipAction(i);if(s.setLoop(Dc,1/0),s.timeScale=e,this.currentLoopAction===s){!this.activeOneShot&&!s.isRunning()&&s.reset().setEffectiveWeight(1).play();return}const o=this.currentLoopAction;this.currentLoopAction=s;for(const a of this.clips){const l=this.mixer.existingAction(a);l&&l!==s&&l!==o&&l!==this.activeOneShot&&l.stop()}if(this.activeOneShot){o&&o!==this.activeOneShot&&o.stop();return}s.reset(),s.setEffectiveWeight(1),s.play(),n>0&&i.duration>0&&this.mixer.update(n%i.duration),o&&o!==s&&o.crossFadeTo(s,.16,!1)}setLoopTimeScale(t){this.currentLoopAction&&(this.currentLoopAction.timeScale=t)}triggerOneShot(t="action",e=0,n=1){const i=this.findClip(t);return i?e>.001?(this.delayedTimer=e,this.pendingOneShotClip=i,this.pendingOneShotScale=n,!0):(this.fireClipNow(i,n),!0):!1}fireClipNow(t,e=1){const n=this.mixer.clipAction(t);this.activeOneShot&&this.activeOneShot!==n&&this.activeOneShot.stop(),n.reset(),n.setLoop(Ic,1),n.clampWhenFinished=!0,n.timeScale=e,n.play(),this.currentLoopAction&&this.currentLoopAction!==n&&this.currentLoopAction.crossFadeTo(n,.16,!1),this.activeOneShot=n}update(t,e){if(this.pendingOneShotClip&&(this.delayedTimer-=t,this.delayedTimer<=0)){const n=this.pendingOneShotClip,i=this.pendingOneShotScale;this.pendingOneShotClip=null,this.fireClipNow(n,i)}if(this.mixer.update(t),e!==void 0){const n=.55+e*1.15;for(const i of this.emissives)i.mat.emissiveIntensity=i.baseIntensity*n}}}class v_{loaded=new Map;has(t){return this.loaded.has(t)}get(t){return this.loaded.get(t)}spawnActor(t){const e=this.loaded.get(t);return e?new __(e):null}async preloadAll(t){const e=new k0,n=Object.entries(g_);let i=0;await Promise.all(n.map(async([s,o])=>{const a=await e.loadAsync(o);this.loaded.set(s,a),i++,t?.(i,n.length)}))}}class x_{ctx=null;masterGain=null;windFilter=null;windGain=null;engineGain=null;engineOscA=null;engineOscB=null;thrumLfo=null;enabled=!0;volume=.6;started=!1;setPreferences(t,e){if(this.enabled=t,this.volume=Rt(e,0,1),this.masterGain&&this.ctx){const n=this.enabled?this.volume:0;this.masterGain.gain.setTargetAtTime(n,this.ctx.currentTime,.15)}}unlockFromGesture(){if(typeof window>"u")return;const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx||(this.ctx=new t,this.setupGraph(this.ctx)),this.ctx.state==="suspended"&&this.ctx.resume())}setupGraph(t){if(this.started)return;this.started=!0,this.masterGain=t.createGain(),this.masterGain.gain.value=this.enabled?this.volume:0,this.masterGain.connect(t.destination);const e=t.sampleRate,n=e*4,i=t.createBuffer(1,n,e),s=i.getChannelData(0);let o=0,a=0,l=0,c=0,h=0,u=0,d=0;for(let p=0;p<n;p++){const v=Math.random()*2-1;o=.99886*o+v*.0555179,a=.99332*a+v*.0750759,l=.969*l+v*.153852,c=.8665*c+v*.3104856,h=.55*h+v*.5329522,u=-.7616*u-v*.016898;const M=(o+a+l+c+h+u+d+v*.5362)*.04;d=v*.115926;const x=Math.min(p,n-1-p),C=x<2048?x/2048:1;s[p]=M*C+(1-C)*s[(p+Math.floor(n/2))%n]}const f=t.createBufferSource();f.buffer=i,f.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=310,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.14,f.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),f.start(),this.engineOscA=t.createOscillator(),this.engineOscA.type="sine",this.engineOscA.frequency.value=55,this.engineOscB=t.createOscillator(),this.engineOscB.type="triangle",this.engineOscB.frequency.value=82.5;const m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=135;const _=t.createGain();_.gain.value=.015,this.thrumLfo=t.createOscillator(),this.thrumLfo.type="sine",this.thrumLfo.frequency.value=7.5,this.thrumLfo.connect(_),this.engineGain=t.createGain(),this.engineGain.gain.value=.03,_.connect(this.engineGain.gain);const g=t.createGain();g.gain.value=.35,this.engineOscA.connect(m),this.engineOscB.connect(g),g.connect(m),m.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOscA.start(),this.engineOscB.start(),this.thrumLfo.start()}updateContinuous(t,e,n,i){if(!this.ctx||!this.windFilter||!this.windGain||!this.engineGain||this.ctx.state!=="running")return;const s=this.ctx.currentTime,o=Rt(t/54,0,1),a=Rt((n-80)/600,0,1),l=(230+o*340+a*90)*(1-i*.42),c=.09+o*.12+i*.04;this.windFilter.frequency.setTargetAtTime(l,s,.2),this.windGain.gain.setTargetAtTime(c,s,.2);const h=Math.abs(e),u=h<.03?.004:.018+h*.045;if(this.engineGain.gain.setTargetAtTime(u,s,.25),this.engineOscA&&this.engineOscB&&this.thrumLfo){const d=48+h*24;this.engineOscA.frequency.setTargetAtTime(d,s,.25),this.engineOscB.frequency.setTargetAtTime(d*1.498,s,.25),this.thrumLfo.frequency.setTargetAtTime(5.5+h*8.5,s,.25)}}playSoftNote(t,e,n,i,s="sine"){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const o=this.ctx.currentTime+e,a=this.ctx.createOscillator(),l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,o),l.type="sine",l.frequency.setValueAtTime(t*2,o),h.gain.setValueAtTime(.16,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.035),c.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(c),l.connect(h),h.connect(c),c.connect(this.masterGain),a.start(o),l.start(o),a.stop(o+n+.05),l.stop(o+n+.05)}playHavenChime(t){t?[349.23,440,523.25,659.25,783.99].forEach((n,i)=>this.playSoftNote(n,i*.14,2.6,.07)):(this.playSoftNote(523.25,0,1.8,.038),this.playSoftNote(659.25,.16,2,.034))}playBreezeShimmer(){[587.33,659.25,880,1046.5].forEach((e,n)=>this.playSoftNote(e,n*.08,1.6,.032))}playBellweatherGong(){this.playSoftNote(174.61,0,4.2,.1),this.playSoftNote(349.23,.02,3.4,.055),this.playSoftNote(523.85,.04,2.6,.032)}playKitchenBaste(){this.playSoftNote(440,0,.45,.05),this.playSoftNote(587.33,.07,.55,.05)}playKitchenPlated(){[392,493.88,587.33,783.99].forEach((e,n)=>this.playSoftNote(e,n*.09,1.8,.065))}playPennyCuddleOrChomp(t){t?(this.playSoftNote(290,0,.14,.09,"triangle"),this.playSoftNote(145,.06,.18,.1,"sawtooth")):(this.playSoftNote(659.25,0,.35,.055),this.playSoftNote(880,.1,.45,.06),this.playSoftNote(1046.5,.2,.55,.05))}playTennisVolley(){[0,.28,.54,.78,1.02].forEach((t,e)=>{this.playSoftNote(e%2===0?520:460,t,.11,.06,"triangle")})}playSatisfactoryOverclock(){[220,277.18,329.63,440,554.37,659.25].forEach((t,e)=>{this.playSoftNote(t,e*.065,.45,.045,"triangle")})}playLegendarySlam(){this.playSoftNote(130.81,0,1.2,.09,"triangle"),[261.63,329.63,392,523.25,659.25].forEach((t,e)=>{this.playSoftNote(t,.08+e*.06,1.8,.055)})}playBalloonBurnerWhoosh(){this.playSoftNote(110,0,.85,.075,"triangle"),this.playSoftNote(587.33,.18,.35,.045)}playDeckFootstep(t){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const e=.94+Math.random()*.12;t==="wood"?(this.playSoftNote(118*e,0,.085,.032,"triangle"),this.playSoftNote(215*e,.008,.055,.014,"sine")):(this.playSoftNote(155*e,0,.075,.026,"triangle"),this.playSoftNote(310*e,.006,.045,.012,"sine"))}playHarryChirp(){this.playSoftNote(620,0,.14,.042,"triangle"),this.playSoftNote(785,.09,.22,.048,"sine")}playHarryCrunchAndPurr(){[0,.24,.49,.78,1.04,1.32].forEach((t,e)=>{const n=e%2===0?330:375;this.playSoftNote(n,t,.065,.045,"sawtooth"),this.playSoftNote(690,t+.012,.04,.022,"triangle")}),this.playSoftNote(92,.05,1.5,.038,"triangle"),this.playSoftNote(523.25,.15,.9,.03,"sine")}playGioPurrRub(){this.playSoftNote(84,0,1.25,.045,"triangle"),this.playSoftNote(168,.04,1.15,.025,"sine"),this.playSoftNote(587.33,.18,.32,.034,"sine"),this.playSoftNote(740,.3,.38,.032,"sine")}playGioSnubDryFood(){this.playSoftNote(370,0,.14,.05,"triangle"),this.playSoftNote(235,.12,.24,.055,"sawtooth")}playWetCanPopOpen(){this.playSoftNote(1180,0,.045,.055,"triangle"),this.playSoftNote(1640,.07,.075,.06,"sine"),this.playSoftNote(440,.16,.55,.04,"sine"),this.playSoftNote(554.37,.26,.65,.042,"sine"),this.playSoftNote(659.25,.36,.85,.046,"sine"),this.playSoftNote(86,.25,1.6,.045,"triangle")}playGioFeastPurr(){this.playSoftNote(86,0,1.4,.046,"triangle"),this.playSoftNote(523.25,.12,.5,.032,"sine"),this.playSoftNote(659.25,.24,.65,.034,"sine")}playHyraxAwawaSwarm(){if(!this.ctx||!this.masterGain||!this.enabled||this.ctx.state!=="running")return;const t=[{delay:0,pitch:385,dur:.86},{delay:.07,pitch:435,dur:.82},{delay:.15,pitch:355,dur:.92},{delay:.23,pitch:470,dur:.78},{delay:.31,pitch:405,dur:.88},{delay:.4,pitch:450,dur:.84},{delay:.48,pitch:372,dur:.89},{delay:.56,pitch:488,dur:.76},{delay:.65,pitch:418,dur:.85}];for(const e of t)this.spawnSingleAwawaVoice(e.delay,e.pitch,e.dur)}spawnSingleAwawaVoice(t,e,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.currentTime+t,s=this.ctx.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(e*.94,i),s.frequency.linearRampToValueAtTime(e*1.08,i+n*.42),s.frequency.linearRampToValueAtTime(e*1.15,i+n*.78),s.frequency.linearRampToValueAtTime(e*.88,i+n);const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.frequency.value=26,a.gain.value=14,o.connect(a),a.connect(s.frequency);const l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.value=5.2;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.Q.value=5.8;const h=(d,f,m)=>{d.frequency.setValueAtTime(f,i),d.frequency.linearRampToValueAtTime(f*1.04,i+n*.12),d.frequency.linearRampToValueAtTime(m,i+n*.27),d.frequency.linearRampToValueAtTime(f*1.08,i+n*.46),d.frequency.linearRampToValueAtTime(m,i+n*.63),d.frequency.linearRampToValueAtTime(f*1.12,i+n*.82),d.frequency.linearRampToValueAtTime(m*1.2,i+n)};h(l,840,310),h(c,1360,640);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(.065,i+n*.1),u.gain.linearRampToValueAtTime(.025,i+n*.27),u.gain.linearRampToValueAtTime(.085,i+n*.46),u.gain.linearRampToValueAtTime(.028,i+n*.63),u.gain.linearRampToValueAtTime(.095,i+n*.82),u.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l),s.connect(c),l.connect(u),c.connect(u),u.connect(this.masterGain),s.start(i),o.start(i),s.stop(i+n+.04),o.stop(i+n+.04)}}const hc=/^(Moving parts|Cumulus|Pendulums|Twin crests|The Heart|Orrery|Tracking roof|Festival \| five silks|Canvas sweeps|FICSIT Drone|Belt cargo|Hypertube pulse|Stamping ram|Crusher drum|Lizard Doggo tail|Sonic pulse|Swallowtail|Three cup|Skyfall|Gio • cantilever)\b/i,hh=/^(Keepers cottage|Watch gallery|Copper kettle vent|Hearth|Kettle House|Rack|Swept slate eaves|Constructor|East • teal mill|West • red mill|Express conveyor|AWESOME Sink|Hypertube|Lizard Doggo|Armillary pedestal|Cedar loveseat|Rotunda|Bellweather • carved ashlar|Clockworks|Open belfry|Steep blue slate|Quayside hardware|Dragon and comet|Orangeries|Palm house|Weather mast|Windblown orchard|Cherry and cedar garden|Cloud pines)\b/i,y_=/\b(mooring|boards|planks|deck|skybridge|moon bridges|porch)\b/i,an=2.5,M_=.46,S_=.22,b_=1.04,w_=1.52;function er(r,t){return r+4096<<13^t+4096}function uc(r,t,e){const n=[],i=r.length;for(let s=0;s<i;s++){const o=r[s],a=r[(s+1)%i],l=e?o[1]-t:t-o[1],c=e?a[1]-t:t-a[1];if(l>=0&&n.push(o),l>=0!=c>=0){const h=l/(l-c);n.push([o[0]+(a[0]-o[0])*h,t,o[2]+(a[2]-o[2])*h])}}return n}function T_(r,t,e,n){const i=n.length;if(i===0)return!1;if(i===1){const a=r-n[0][0],l=t-n[0][2];return a*a+l*l<e}let s=0,o=0;for(let a=0;a<i;a++){const l=n[a],c=n[(a+1)%i],h=c[0]-l[0],u=c[2]-l[2],d=r-l[0],f=t-l[2],m=h*f-u*d;m>1e-6?s++:m<-1e-6&&o++;const _=h*h+u*u,g=_>1e-8?Math.max(0,Math.min(1,(d*h+f*u)/_)):0,p=l[0]+h*g-r,v=l[2]+u*g-t;if(p*p+v*v<e)return!0}return i>=3&&(s===0||o===0)}class cs{groundGrid=new Map;obstacleGrid=new Map;nextObstacleId=1;constructor(t){t&&this.buildFromObject(t)}buildFromObject(t){this.groundGrid.clear(),this.obstacleGrid.clear(),this.nextObstacleId=1,t.updateMatrixWorld(!0);const e=t.matrixWorld.clone().invert(),n=new R,i=new R,s=new R,o=new R,a=new R,l=new R;t.traverse(c=>{const h=c;if(!h.isMesh||!h.geometry)return;let u=h;for(;u&&u!==t;){const x=u.name.replace(/_/g," ");if(!u.visible||u.userData?.critterActor||typeof u.userData?.catRole=="string"||hc.test(x))return;u=u.parent}const d=h.name.replace(/_/g," ");if(hc.test(d))return;const f=Array.isArray(h.material)?h.material:[h.material];for(const x of f)if(x&&x.transparent&&(x.opacity??1)<.82)return;const m=h.geometry.getAttribute("position");if(!m)return;const _=hh.test(d),g=e.clone().multiply(h.matrixWorld),p=y_.test(d)?"wood":"stone",v=h.geometry.getIndex(),M=(x,C,T)=>{n.fromBufferAttribute(m,x).applyMatrix4(g),i.fromBufferAttribute(m,C).applyMatrix4(g),s.fromBufferAttribute(m,T).applyMatrix4(g),o.subVectors(i,n),a.subVectors(s,n),l.crossVectors(o,a);const A=l.length();if(A<1e-6)return;const L=l.y/A,w=Math.min(n.x,i.x,s.x),y=Math.max(n.x,i.x,s.x),P=Math.min(n.y,i.y,s.y),V=Math.max(n.y,i.y,s.y),F=Math.min(n.z,i.z,s.z),Y=Math.max(n.z,i.z,s.z),q=Math.floor(w/an),X=Math.floor(y/an),B=Math.floor(F/an),O=Math.floor(Y/an);if(!_&&L>=M_){const et={x0:n.x,y0:n.y,z0:n.z,x1:i.x,y1:i.y,z1:i.z,x2:s.x,y2:s.y,z2:s.z,minX:w,maxX:y,minY:P,maxY:V,minZ:F,maxZ:Y,surface:p};for(let U=q;U<=X;U++)for(let Z=B;Z<=O;Z++){const $=er(U,Z);let lt=this.groundGrid.get($);lt||(lt=[],this.groundGrid.set($,lt)),lt.push(et)}}else{const et={id:this.nextObstacleId++,pts:[[n.x,n.y,n.z],[i.x,i.y,i.z],[s.x,s.y,s.z]],minX:w,maxX:y,minY:P,maxY:V,minZ:F,maxZ:Y};for(let U=q;U<=X;U++)for(let Z=B;Z<=O;Z++){const $=er(U,Z);let lt=this.obstacleGrid.get($);lt||(lt=[],this.obstacleGrid.set($,lt)),lt.push(et)}}};if(v){const x=v.count;for(let C=0;C+2<x;C+=3)M(v.getX(C),v.getX(C+1),v.getX(C+2))}else{const x=m.count;for(let C=0;C+2<x;C+=3)M(C,C+1,C+2)}})}probeGroundPoint(t,e,n,i,s){const o=Math.floor(t/an),a=Math.floor(e/an),l=this.groundGrid.get(er(o,a));if(!l)return null;const c=n-i;let h=-1/0,u="stone";for(let d=0;d<l.length;d++){const f=l[d];if(t<f.minX||t>f.maxX||e<f.minZ||e>f.maxZ||f.maxY<c||f.minY>n)continue;const m=(f.z1-f.z2)*(f.x0-f.x2)+(f.x2-f.x1)*(f.z0-f.z2);if(Math.abs(m)<1e-7)continue;const _=((f.z1-f.z2)*(t-f.x2)+(f.x2-f.x1)*(e-f.z2))/m,g=((f.z2-f.z0)*(t-f.x2)+(f.x0-f.x2)*(e-f.z2))/m,p=1-_-g;if(_>=-.002&&g>=-.002&&p>=-.002){const v=_*f.y0+g*f.y1+p*f.y2;v<=n&&v>=c&&v>h&&(!s||this.hasBodyClearance(t,v,e))&&(h=v,u=f.surface)}}return h>-1/0?{y:h,surface:u}:null}probeGround(t,e,n,i){const s=this.probeGroundPoint(t,e,n,i,!1);if(s!==null)return s;const o=this.probeGroundPoint(t+.07,e,n,i,!1),a=this.probeGroundPoint(t-.07,e,n,i,!1);if(o!==null&&a!==null&&Math.abs(o.y-a.y)<.15)return{y:(o.y+a.y)*.5,surface:o.surface};const l=this.probeGroundPoint(t,e+.07,n,i,!1),c=this.probeGroundPoint(t,e-.07,n,i,!1);return l!==null&&c!==null&&Math.abs(l.y-c.y)<.15?{y:(l.y+c.y)*.5,surface:l.surface}:null}probeStandableGround(t,e,n,i){const s=this.probeGroundPoint(t,e,n,i,!0);if(s!==null)return s;const o=this.probeGroundPoint(t+.07,e,n,i,!0),a=this.probeGroundPoint(t-.07,e,n,i,!0);if(o!==null&&a!==null&&Math.abs(o.y-a.y)<.15){const h=(o.y+a.y)*.5;if(this.hasBodyClearance(t,h,e))return{y:h,surface:o.surface}}const l=this.probeGroundPoint(t,e+.07,n,i,!0),c=this.probeGroundPoint(t,e-.07,n,i,!0);if(l!==null&&c!==null&&Math.abs(l.y-c.y)<.15){const h=(l.y+c.y)*.5;if(this.hasBodyClearance(t,h,e))return{y:h,surface:l.surface}}return null}hasBodyClearance(t,e,n,i=S_){const s=e+b_,o=e+w_,a=i*i,l=Math.floor((t-i)/an),c=Math.floor((t+i)/an),h=Math.floor((n-i)/an),u=Math.floor((n+i)/an),d=new Set;for(let f=l;f<=c;f++)for(let m=h;m<=u;m++){const _=this.obstacleGrid.get(er(f,m));if(_)for(let g=0;g<_.length;g++){const p=_[g];if(p.maxY<s||p.minY>o||t+i<p.minX||t-i>p.maxX||n+i<p.minZ||n-i>p.maxZ||d.has(p.id))continue;d.add(p.id);let v=uc(p.pts,s,!0);if(v.length!==0&&(v=uc(v,o,!1),v.length!==0&&T_(t,n,a,v)))return!1}}return!0}isWallBlocked(t,e,n,i,s){const o=Math.hypot(i-t,s-n),a=Math.max(1,Math.ceil(o/.1));for(let l=1;l<=a;l++){const c=l/a,h=t+(i-t)*c,u=n+(s-n)*c;if(!this.hasBodyClearance(h,e,u))return!0}return!1}}const uo={floorY:-8.45,eyeHeight:1.65,noseWalkMinZ:-6.82,nosePlatformMaxZ:-6.05,noseArchZ:-4.2,catwalkHalfWidth:.46,helmPlatformHalfWidth:.72,cabinHalfWidth:1.04,aftDoorMinZ:3.92,aftDoorMaxZ:4.26,aftDoorHalfWidth:.78,aftTaperStartZ:6.9,aftDeckMaxZ:7.68,aftHalfWidth:1.35,aftSternTipHalfWidth:.78,pilotStandZ:-6.32,aftBoardingZ:5.75};function Ei(r,t,e,n,i,s){if(r<=e||r>=n||t<=i||t>=s)return{x:r,z:t};const o=r-e,a=n-r,l=t-i,c=s-t,h=Math.min(o,a,l,c);return h===o?{x:e,z:t}:h===a?{x:n,z:t}:h===l?{x:r,z:i}:{x:r,z:s}}class E_{area="none";layout={...uo};cabinLocalPos=new R(0,uo.floorY,uo.pilotStandZ);lookYaw=0;lookPitch=-.04;activeIslandId=null;islandLocalPos=new R(0,2,14);activeIslandCollider=null;currentIslandSurface="stone";walkTargetLocal=null;islandGroundY=0;bobPhase=0;bobAmount=0;stepDistAccum=0;tmpVecA=new R;tmpVecB=new R;tmpQuat=new Ge;enterCabin(t="nose"){this.area="cabin",this.activeIslandId=null,this.activeIslandCollider=null,this.walkTargetLocal=null,t==="aft-deck"?(this.cabinLocalPos.set(0,this.layout.floorY,this.layout.aftBoardingZ),this.lookYaw=0,this.lookPitch=-.03):(this.cabinLocalPos.set(0,this.layout.floorY,this.layout.pilotStandZ),this.lookYaw=0,this.lookPitch=-.05);const e=this.constrainCabinPoint(this.cabinLocalPos.x,this.cabinLocalPos.z);this.cabinLocalPos.x=e.x,this.cabinLocalPos.z=e.z}enterIsland(t,e,n,i){const s=i??new cs(e),o=n.probeTopY??8.5,a=[[n.offsetX,n.offsetZ]],l=[2,4.2,7,10.5,14.5];for(const h of l)for(let u=0;u<8;u++){const d=u/8*Math.PI*2;a.push([n.offsetX+Math.cos(d)*h,n.offsetZ+Math.sin(d)*h])}let c=null;for(const[h,u]of a){const d=s.probeStandableGround(h,u,o,26);if(d!==null){c={x:h,y:d.y,z:u,surface:d.surface};break}}return c?(this.area="island",this.activeIslandId=t,this.activeIslandCollider=s,this.currentIslandSurface=c.surface,this.walkTargetLocal=null,this.islandGroundY=c.y,this.islandLocalPos.set(c.x,c.y,c.z),this.lookYaw=n.lookYaw,this.lookPitch=n.lookPitch??-.02,!0):!1}exitWalk(){this.area="none",this.activeIslandId=null,this.activeIslandCollider=null,this.walkTargetLocal=null,this.bobAmount=0}clearClickWalkTarget(){this.walkTargetLocal=null}nudgeLook(t,e){this.lookYaw+=t,this.lookYaw>Math.PI&&(this.lookYaw-=Math.PI*2),this.lookYaw<-Math.PI&&(this.lookYaw+=Math.PI*2),this.lookPitch=Rt(this.lookPitch-e,-1.28,1.22)}setClickWalkTargetWorld(t,e,n){if(this.area==="cabin"){e.updateMatrixWorld(!0);const i=this.tmpVecA.copy(t);e.worldToLocal(i);const s=this.constrainCabinPoint(i.x,i.z);this.walkTargetLocal={x:s.x,z:s.z}}else this.area==="island"&&n&&(this.walkTargetLocal={x:t.x-n.position.x,z:t.z-n.position.z})}getIslandPlayerLocalXZ(){return this.area!=="island"?null:{x:this.islandLocalPos.x,y:this.islandLocalPos.y,z:this.islandLocalPos.z}}setIslandPose(t,e,n,i=0,s=-.05){if(this.area!=="island")return!1;const o=this.activeIslandCollider??(t?this.activeIslandCollider=new cs(t):null);if(o){const a=o.probeStandableGround(e,n,9.5,26)??o.probeGround(e,n,9.5,26);a!==null&&(this.islandGroundY=a.y,this.islandLocalPos.y=a.y,this.currentIslandSurface=a.surface)}return this.islandLocalPos.x=e,this.islandLocalPos.z=n,this.walkTargetLocal=null,this.lookYaw=i,this.lookPitch=s,!0}constrainCabinPoint(t,e,n){const i=this.layout;let s=Rt(e,i.noseWalkMinZ,i.aftDeckMaxZ),o=t;n!==void 0&&Math.abs(o)>i.aftDoorHalfWidth&&(n<=i.aftDoorMinZ+.005&&s>i.aftDoorMinZ?s=i.aftDoorMinZ:n>=i.aftDoorMaxZ-.005&&s<i.aftDoorMaxZ&&(s=i.aftDoorMaxZ)),n!==void 0&&Math.abs(o)>i.catwalkHalfWidth&&n>=i.noseArchZ-.005&&s<i.noseArchZ&&(s=i.noseArchZ),{x:o,z:s}=Ei(o,s,-3,-i.catwalkHalfWidth,i.nosePlatformMaxZ,i.noseArchZ),{x:o,z:s}=Ei(o,s,i.catwalkHalfWidth,3,i.nosePlatformMaxZ,i.noseArchZ),{x:o,z:s}=Ei(o,s,-3,-i.cabinHalfWidth,i.noseArchZ,i.aftDoorMinZ),{x:o,z:s}=Ei(o,s,i.cabinHalfWidth,3,i.noseArchZ,i.aftDoorMinZ),{x:o,z:s}=Ei(o,s,-3,-i.aftDoorHalfWidth,i.aftDoorMinZ,i.aftDoorMaxZ),{x:o,z:s}=Ei(o,s,i.aftDoorHalfWidth,3,i.aftDoorMinZ,i.aftDoorMaxZ),s=Rt(s,i.noseWalkMinZ,i.aftDeckMaxZ);let a=i.cabinHalfWidth;if(s<i.nosePlatformMaxZ)a=i.helmPlatformHalfWidth;else if(s<i.noseArchZ)a=i.catwalkHalfWidth;else if(s>i.aftDoorMaxZ)if(s<=i.aftTaperStartZ)a=i.aftHalfWidth;else{const l=Rt((s-i.aftTaperStartZ)/Math.max(.2,i.aftDeckMaxZ-i.aftTaperStartZ),0,1);a=i.aftHalfWidth+(i.aftSternTipHalfWidth-i.aftHalfWidth)*l}return o=Rt(o,-a,a),{x:o,z:s}}update(t,e,n,i,s,o=!1){const a=Rt(t,.001,.1);o?this.walkTargetLocal=null:Math.abs(e.turnYaw)>.01&&this.nudgeLook(e.turnYaw*1.75*a,0);let l=o?0:e.forward,c=o?0:e.strafe;if(!o){if(Math.abs(l)>.05||Math.abs(c)>.05)this.walkTargetLocal=null;else if(this.walkTargetLocal){const P=this.area==="cabin"?this.cabinLocalPos.x:this.islandLocalPos.x,V=this.area==="cabin"?this.cabinLocalPos.z:this.islandLocalPos.z,F=this.walkTargetLocal.x-P,Y=this.walkTargetLocal.z-V,q=Math.hypot(F,Y);if(q<.22)this.walkTargetLocal=null;else{const X=-Math.sin(this.lookYaw),B=-Math.cos(this.lookYaw),O=Math.cos(this.lookYaw),et=-Math.sin(this.lookYaw),U=F/q,Z=Y/q,$=Rt(q*1.4,.35,.9);l=(U*X+Z*B)*$,c=(U*O+Z*et)*$}}}const h=Math.hypot(l,c);h>1&&(l/=h,c/=h);const u=-Math.sin(this.lookYaw),d=-Math.cos(this.lookYaw),f=Math.cos(this.lookYaw),m=-Math.sin(this.lookYaw);let _=0;if(this.area==="cabin"){const V=(u*l+f*c)*3.35*a,F=(d*l+m*c)*3.35*a,Y=this.cabinLocalPos.x,q=this.cabinLocalPos.z,X=Math.hypot(V,F),B=Math.max(1,Math.ceil(X/.06));let O=Y,et=q;for(let rt=0;rt<B;rt++){const it=this.constrainCabinPoint(O+V/B,et+F/B,et);O=it.x,et=it.z}this.cabinLocalPos.set(O,this.layout.floorY,et),_=Math.hypot(O-Y,et-q),this.advanceHeadBobAndFootsteps(a,_,1.55,"wood",s),n.updateMatrixWorld(!0);const U=Math.sin(this.bobPhase)*.025*this.bobAmount,$=this.tmpVecA.set(this.cabinLocalPos.x,this.layout.floorY+this.layout.eyeHeight+U,this.cabinLocalPos.z).clone().applyMatrix4(n.matrixWorld),lt=this.tmpVecB.set(-Math.sin(this.lookYaw)*Math.cos(this.lookPitch),Math.sin(this.lookPitch),-Math.cos(this.lookYaw)*Math.cos(this.lookPitch));this.tmpQuat.setFromEuler(n.rotation);const G=lt.applyQuaternion(this.tmpQuat),J=$.clone().add(G.multiplyScalar(35));return{eyeWorldPos:$,lookTargetWorldPos:J}}const g=this.activeIslandCollider??(i?this.activeIslandCollider=new cs(i):null),p=5.4,v=(u*l+f*c)*p*a,M=(d*l+m*c)*p*a;if(g&&(Math.abs(v)>1e-5||Math.abs(M)>1e-5)){const P=this.islandLocalPos.x,V=this.islandLocalPos.z,F=1.02,Y=(X,B)=>{const O=Math.hypot(X,B);if(O<1e-5)return!1;const et=Math.max(1,Math.ceil(O/.1));let U=this.islandLocalPos.x,Z=this.islandLocalPos.z,$=this.islandGroundY,lt=this.currentIslandSurface,G=!1;for(let J=0;J<et;J++){const rt=U+X/et,it=Z+B/et,ct=g.probeStandableGround(rt,it,$+F,F*2);if(ct===null||Math.abs(ct.y-$)>F)break;U=rt,Z=it,$=ct.y,lt=ct.surface,G=!0}return G?(this.islandLocalPos.x=U,this.islandLocalPos.z=Z,this.islandGroundY=$,this.currentIslandSurface=lt,!0):!1};Y(v,M)||Y(v,0)||Y(0,M)?(_=Math.hypot(this.islandLocalPos.x-P,this.islandLocalPos.z-V),this.islandLocalPos.y=ae(this.islandLocalPos.y,this.islandGroundY,16,a)):this.walkTargetLocal&&(this.walkTargetLocal=null)}else g&&(this.islandLocalPos.y=ae(this.islandLocalPos.y,this.islandGroundY,14,a));this.advanceHeadBobAndFootsteps(a,_,2.15,this.currentIslandSurface,s);const x=(i?.position.x??0)+this.islandLocalPos.x,C=(i?.position.y??0)+this.islandLocalPos.y,T=(i?.position.z??0)+this.islandLocalPos.z,A=Math.sin(this.bobPhase)*.032*this.bobAmount,L=new R(x,C+this.layout.eyeHeight+A,T),w=new R(-Math.sin(this.lookYaw)*Math.cos(this.lookPitch),Math.sin(this.lookPitch),-Math.cos(this.lookYaw)*Math.cos(this.lookPitch)),y=L.clone().add(w.multiplyScalar(40));return{eyeWorldPos:L,lookTargetWorldPos:y}}advanceHeadBobAndFootsteps(t,e,n,i,s){const o=e>.002;this.bobAmount=ae(this.bobAmount,o?1:0,9,t),o?(this.bobPhase+=e/n*Math.PI,this.stepDistAccum+=e,this.stepDistAccum>=n&&(this.stepDistAccum%=n,s?.(i))):this.stepDistAccum=n*.45}probeIslandGroundLocalY(t,e,n,i,s){return(this.activeIslandCollider??new cs(t)).probeGround(e,n,i,s)?.y??null}}class A_{constructor(t,e,n=new E_){this.camera=t,this.walkController=n,e&&this.attachEvents(e)}mode="chase";orbitYawOffset=.24;orbitPitch=.17;orbitDistance=48;targetDistance=48;gondolaLookYaw=0;gondolaLookPitch=-.05;manualLookHoldTimer=2.5;smoothedFocus=new R;smoothedCamPos=new R;initialized=!1;isPointerDragging=!1;lastPointerX=0;lastPointerY=0;activePointers=new Map;lastPinchDist=0;isWalking(){return this.mode==="walk-cabin"||this.mode==="walk-island"}applyCameraLensForMode(t){const e=t!=="chase",n=e?.12:.6,i=e?65:55;(Math.abs(this.camera.near-n)>.001||Math.abs(this.camera.fov-i)>.1)&&(this.camera.near=n,this.camera.fov=i,this.camera.updateProjectionMatrix())}attachEvents(t){t.addEventListener("pointerdown",n=>{if(this.activePointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.activePointers.size===1)this.isPointerDragging=!0,this.lastPointerX=n.clientX,this.lastPointerY=n.clientY;else if(this.activePointers.size===2){const i=[...this.activePointers.values()];this.lastPinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}t.setPointerCapture?.(n.pointerId)}),t.addEventListener("pointermove",n=>{if(!this.activePointers.has(n.pointerId))return;if(this.activePointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.activePointers.size===2&&this.mode==="chase"){const o=[...this.activePointers.values()],a=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.lastPinchDist>0){const l=this.lastPinchDist-a;this.targetDistance=Rt(this.targetDistance+l*.16,24,115)}this.lastPinchDist=a;return}if(!this.isPointerDragging)return;const i=n.clientX-this.lastPointerX,s=n.clientY-this.lastPointerY;this.lastPointerX=n.clientX,this.lastPointerY=n.clientY,this.nudgeLook(-i*.0048,s*.0038)});const e=n=>{if(this.activePointers.delete(n.pointerId),this.activePointers.size===0)this.isPointerDragging=!1,this.lastPinchDist=0;else if(this.activePointers.size===1){const i=[...this.activePointers.values()][0];this.lastPointerX=i.x,this.lastPointerY=i.y,this.lastPinchDist=0}};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.mode==="chase"&&(n.preventDefault(),this.targetDistance=Rt(this.targetDistance+n.deltaY*.035,24,115))},{passive:!1}),t.addEventListener("dblclick",()=>{this.isWalking()||this.recenterBehindBow()})}nudgeLook(t,e){this.mode==="chase"?(this.orbitYawOffset+=t,this.orbitPitch=Rt(this.orbitPitch+e,-.42,.95),this.manualLookHoldTimer=7):this.mode==="gondola"?(this.gondolaLookYaw+=t,this.gondolaLookYaw>Math.PI&&(this.gondolaLookYaw-=Math.PI*2),this.gondolaLookYaw<-Math.PI&&(this.gondolaLookYaw+=Math.PI*2),this.gondolaLookPitch=Rt(this.gondolaLookPitch-e,-1.18,.95)):this.walkController.nudgeLook(t,e)}setMode(t,e="nose"){if(t==="walk-cabin"){const n=this.mode==="gondola"&&e==="nose",i=this.gondolaLookYaw,s=this.gondolaLookPitch;this.walkController.enterCabin(e),n&&(this.walkController.lookYaw=i,this.walkController.lookPitch=s),this.mode="walk-cabin"}else if(t==="gondola"){const n=this.mode==="walk-cabin";this.walkController.exitWalk(),this.mode="gondola",this.gondolaLookYaw=0,this.gondolaLookPitch=-.05}else t==="chase"?(this.walkController.exitWalk(),this.mode="chase",this.initialized=!1):this.mode=t;return this.applyCameraLensForMode(this.mode),this.mode}toggleMode(){return this.isWalking()?this.setMode("gondola"):this.setMode(this.mode==="chase"?"gondola":"chase")}recenterBehindBow(){this.orbitYawOffset=0,this.orbitPitch=.16,this.gondolaLookYaw=0,this.gondolaLookPitch=-.05,this.isWalking()&&(this.walkController.lookYaw=0,this.walkController.lookPitch=-.04),this.manualLookHoldTimer=0}snapImmediate(t){t!==void 0&&(this.orbitDistance=Rt(t,24,115),this.targetDistance=this.orbitDistance),this.initialized=!1}shiftOrigin(t,e){t===0&&e===0||(this.smoothedFocus.x+=t,this.smoothedFocus.z+=e,this.smoothedCamPos.x+=t,this.smoothedCamPos.z+=e,this.camera.position.x+=t,this.camera.position.z+=e)}applyFirstPersonPose(t,e){this.applyCameraLensForMode(this.mode),this.camera.position.copy(t),this.camera.lookAt(e),this.smoothedCamPos.copy(t),this.smoothedFocus.copy(e),this.initialized=!0}update(t,e,n){const i=Rt(t,.001,.1);if(this.applyCameraLensForMode(this.mode),!(this.mode==="walk-cabin"||this.mode==="walk-island"))if(this.mode==="chase"){this.manualLookHoldTimer>0?this.manualLookHoldTimer-=i:Math.abs(e.forwardSpeed)>5&&(this.orbitYawOffset=ae(this.orbitYawOffset,0,.28,i)),this.orbitDistance=ae(this.orbitDistance,this.targetDistance,5,i);const s=e.yaw+this.orbitYawOffset,o=Math.cos(this.orbitPitch),a=Math.sin(s)*o*this.orbitDistance,l=Math.sin(this.orbitPitch)*this.orbitDistance,c=Math.cos(s)*o*this.orbitDistance,h=new R(e.position.x,e.position.y-2.2,e.position.z),u=new R(h.x+a,h.y+l,h.z+c);this.initialized?(this.smoothedFocus.lerp(h,1-Math.exp(-8.5*i)),this.smoothedCamPos.lerp(u,1-Math.exp(-5.8*i))):(this.smoothedFocus.copy(h),this.smoothedCamPos.copy(u),this.initialized=!0),this.camera.position.copy(this.smoothedCamPos),this.camera.lookAt(this.smoothedFocus)}else{n.group.updateMatrixWorld(!0);const s=n.gondolaLookoutAnchor.clone().applyMatrix4(n.group.matrixWorld),o=new R(-Math.sin(this.gondolaLookYaw)*Math.cos(this.gondolaLookPitch),Math.sin(this.gondolaLookPitch),-Math.cos(this.gondolaLookYaw)*Math.cos(this.gondolaLookPitch)),a=new Ge().setFromEuler(n.group.rotation),l=o.applyQuaternion(a);this.camera.position.copy(s),this.camera.lookAt(s.clone().add(l.multiplyScalar(40))),this.smoothedCamPos.copy(s),this.smoothedFocus.copy(e.position),this.initialized=!0}}}class C_{constructor(t){this.callbacks=t,typeof window<"u"&&this.bindEvents()}keysDown=new Set;helmInput={throttleAdjust:0,steer:0,lift:0};gestureFired=!1;notifyGesture(){this.gestureFired||(this.gestureFired=!0),this.callbacks.onFirstGesture()}isTypingInInput(t){if(!t||!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}bindEvents(){window.addEventListener("pointerdown",()=>this.notifyGesture(),{passive:!0}),window.addEventListener("keydown",t=>{if(this.notifyGesture(),this.isTypingInInput(t.target))return;const e=t.code;if(e==="Escape"&&!t.repeat&&this.callbacks.onEscape?.()){t.preventDefault(),this.keysDown.clear();return}if(this.callbacks.isKitchenOpen?.()){const i=t.target instanceof HTMLElement&&!!t.target.closest(".kitchen-card");(e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||(e==="Enter"||e==="NumpadEnter")&&!i)&&t.preventDefault(),!t.repeat&&e==="KeyM"&&this.callbacks.onToggleMute(),this.keysDown.clear();return}if(this.callbacks.isLogbookOpen?.()){const i=t.target instanceof HTMLElement&&!!t.target.closest(".logbook-drawer");(e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||(e==="Enter"||e==="NumpadEnter")&&!i)&&t.preventDefault(),t.repeat||(e==="KeyL"?this.callbacks.onToggleLogbook():e==="KeyM"&&this.callbacks.onToggleMute()),this.keysDown.clear();return}(e==="Space"||e==="Tab"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&t.preventDefault();const n=!!this.callbacks.isAshoreMode?.();if(!t.repeat)switch(e){case"KeyX":case"Digit0":case"Digit1":n||this.callbacks.onSelectNotch("idle");break;case"Digit2":n||this.callbacks.onSelectNotch("slow");break;case"Digit3":n||this.callbacks.onSelectNotch("cruise");break;case"Digit4":n||this.callbacks.onSelectNotch("full");break;case"KeyF":case"KeyK":case"Enter":this.callbacks.onTriggerIslandActivity();break;case"KeyV":this.callbacks.onToggleCamera();break;case"KeyB":case"Tab":this.callbacks.onToggleWalkCabin();break;case"KeyG":this.callbacks.onToggleWalkIsland();break;case"KeyR":this.callbacks.onRecenterCamera();break;case"KeyC":this.callbacks.onToggleCompass();break;case"KeyL":this.callbacks.onToggleLogbook();break;case"KeyH":this.callbacks.onToggleZen();break;case"KeyM":this.callbacks.onToggleMute();break}this.keysDown.add(e)}),window.addEventListener("keyup",t=>{this.keysDown.delete(t.code)}),window.addEventListener("blur",()=>{this.keysDown.clear(),this.helmInput.throttleAdjust=0,this.helmInput.steer=0,this.helmInput.lift=0})}setHelmChannel(t,e){this.notifyGesture(),this.helmInput[t]=Rt(e,-1,1)}sampleWalk(t){if(this.callbacks.isKitchenOpen?.()||this.callbacks.isLogbookOpen?.())return{forward:0,strafe:0,turnYaw:0};let e=0,n=0,i=0;if((this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(e+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(n+=1),(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(n-=1),this.keysDown.has("KeyQ")&&(i+=1),this.keysDown.has("KeyE")&&(i-=1),typeof navigator<"u"&&typeof navigator.getGamepads=="function"){const s=navigator.getGamepads();for(const o of s){if(!o||!o.connected)continue;const a=d=>Math.abs(d)>.16?d:0,l=a(o.axes[0]??0),c=a(o.axes[1]??0),h=a(o.axes[2]??0),u=a(o.axes[3]??0);n+=l,e-=c,(h!==0||u!==0)&&this.callbacks.onGamepadLook(-h*1.8*t,u*1.3*t);break}}return{forward:Rt(e,-1,1),strafe:Rt(n,-1,1),turnYaw:Rt(i,-1,1)}}sample(t){if(this.callbacks.isWalkingMode?.()||this.callbacks.isKitchenOpen?.()||this.callbacks.isLogbookOpen?.())return{throttleAdjust:0,steer:0,lift:0};let e=this.helmInput.throttleAdjust,n=this.helmInput.steer,i=this.helmInput.lift;if((this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(e+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(e-=1),(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(n+=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(n-=1),(this.keysDown.has("Space")||this.keysDown.has("KeyE")||this.keysDown.has("PageUp"))&&(i+=1),(this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||this.keysDown.has("KeyQ")||this.keysDown.has("PageDown"))&&(i-=1),typeof navigator<"u"&&typeof navigator.getGamepads=="function"){const s=navigator.getGamepads();for(const o of s){if(!o||!o.connected)continue;const a=m=>Math.abs(m)>.16?m:0,l=a(o.axes[0]??0),c=a(o.axes[1]??0),h=a(o.axes[2]??0),u=a(o.axes[3]??0);n-=l,e-=c;const d=o.buttons[7]?.value??0,f=o.buttons[6]?.value??0;d>.1&&(i+=d),f>.1&&(i-=f),(h!==0||u!==0)&&this.callbacks.onGamepadLook(-h*1.8*t,u*1.3*t);break}}return{throttleAdjust:Rt(e,-1,1),steer:Rt(n,-1,1),lift:Rt(i,-1,1)}}}const vr=[{id:"cycle",label:"Drifting Sky"},{id:"morning",label:"Morning Mist",fixedTime:.16},{id:"midday",label:"High Sky",fixedTime:.38},{id:"golden",label:"Golden Hour",fixedTime:.63},{id:"dusk",label:"Violet Dusk",fixedTime:.77},{id:"night",label:"Starlit Night",fixedTime:.93}],Ai=[{t:0,zenith:792109,midSky:1451849,horizon:2505571,lowerHaze:1912400,sunColor:10139880,sunGlow:5403560,sunElevationDeg:-18,sunAzimuthDeg:25,sunIntensity:.35,ambientSky:4547478,ambientGround:1977418,ambientIntensity:.75,cloudLit:8230852,cloudShadow:2834022,cloudRim:11125739,starOpacity:.95,moonOpacity:.92,lanternGlow:1},{t:.16,zenith:5077416,midSky:9548750,horizon:16042665,lowerHaze:15388862,sunColor:16770232,sunGlow:16233085,sunElevationDeg:13,sunAzimuthDeg:72,sunIntensity:1.35,ambientSky:12441067,ambientGround:14267290,ambientIntensity:.95,cloudLit:16774374,cloudShadow:10466252,cloudRim:16766888,starOpacity:.06,moonOpacity:.1,lanternGlow:.32},{t:.38,zenith:3108019,midSky:7055067,horizon:14216186,lowerHaze:13624565,sunColor:16775920,sunGlow:16772296,sunElevationDeg:46,sunAzimuthDeg:140,sunIntensity:1.65,ambientSky:14084603,ambientGround:11257054,ambientIntensity:1.08,cloudLit:16777215,cloudShadow:10993884,cloudRim:16776695,starOpacity:0,moonOpacity:0,lanternGlow:.08},{t:.63,zenith:3892121,midSky:9084347,horizon:16037503,lowerHaze:15051394,sunColor:16766095,sunGlow:16093016,sunElevationDeg:11,sunAzimuthDeg:235,sunIntensity:1.48,ambientSky:13094886,ambientGround:14064244,ambientIntensity:.98,cloudLit:16771532,cloudShadow:9147832,cloudRim:16760696,starOpacity:.04,moonOpacity:.08,lanternGlow:.45},{t:.77,zenith:1977176,midSky:6049666,horizon:14713718,lowerHaze:10183289,sunColor:16753780,sunGlow:14247526,sunElevationDeg:1.5,sunAzimuthDeg:272,sunIntensity:.85,ambientSky:8879016,ambientGround:8148072,ambientIntensity:.86,cloudLit:16103582,cloudShadow:5196664,cloudRim:16751990,starOpacity:.48,moonOpacity:.55,lanternGlow:.88},{t:.93,zenith:857904,midSky:1583695,horizon:2769003,lowerHaze:2110037,sunColor:10337256,sunGlow:5601197,sunElevationDeg:-15,sunAzimuthDeg:325,sunIntensity:.38,ambientSky:4810651,ambientGround:2175055,ambientIntensity:.76,cloudLit:8559817,cloudShadow:2900072,cloudRim:11586032,starOpacity:.94,moonOpacity:.9,lanternGlow:1}],dc=new dt,fc=new dt;function en(r,t,e,n){dc.setHex(t),fc.setHex(e),r.copy(dc).lerp(fc,n)}function R_(){return{time:.63,zenith:new dt,midSky:new dt,horizon:new dt,lowerHaze:new dt,sunColor:new dt,sunGlow:new dt,sunDirection:new R(0,.3,-1),sunIntensity:1.4,ambientSky:new dt,ambientGround:new dt,ambientIntensity:1,cloudLit:new dt,cloudShadow:new dt,cloudRim:new dt,starOpacity:0,moonOpacity:0,lanternGlow:.4}}function pc(r,t){const e=(r%1+1)%1;t.time=e;let n=Ai.length-1,i=0;for(let v=0;v<Ai.length;v++)e>=Ai[v].t&&(n=v,i=(v+1)%Ai.length);const s=Ai[n],o=Ai[i],a=i===0?1-s.t+o.t:o.t-s.t,l=e>=s.t?e-s.t:1-s.t+e,c=a>0?Rt(l/a,0,1):0,h=c*c*(3-2*c);en(t.zenith,s.zenith,o.zenith,h),en(t.midSky,s.midSky,o.midSky,h),en(t.horizon,s.horizon,o.horizon,h),en(t.lowerHaze,s.lowerHaze,o.lowerHaze,h),en(t.sunColor,s.sunColor,o.sunColor,h),en(t.sunGlow,s.sunGlow,o.sunGlow,h),en(t.ambientSky,s.ambientSky,o.ambientSky,h),en(t.ambientGround,s.ambientGround,o.ambientGround,h),en(t.cloudLit,s.cloudLit,o.cloudLit,h),en(t.cloudShadow,s.cloudShadow,o.cloudShadow,h),en(t.cloudRim,s.cloudRim,o.cloudRim,h);const u=Sn(s.sunElevationDeg,o.sunElevationDeg,h);let d=s.sunAzimuthDeg,f=o.sunAzimuthDeg;f-d>180&&(d+=360),d-f>180&&(f+=360);const m=Sn(d,f,h),_=Gn.degToRad(Math.max(u,16*t.moonOpacity)),g=Gn.degToRad(m),p=Gn.degToRad(u);return t.sunDirection.set(Math.cos(p)*Math.cos(g),Math.sin(p),Math.cos(p)*Math.sin(g)).normalize(),u<4&&new R(-Math.cos(_)*Math.cos(g),Math.sin(Gn.degToRad(26)),-Math.cos(_)*Math.sin(g)).normalize(),t.sunIntensity=Sn(s.sunIntensity,o.sunIntensity,h),t.ambientIntensity=Sn(s.ambientIntensity,o.ambientIntensity,h),t.starOpacity=Sn(s.starOpacity,o.starOpacity,h),t.moonOpacity=Sn(s.moonOpacity,o.moonOpacity,h),t.lanternGlow=Sn(s.lanternGlow,o.lanternGlow,h),t}const mc="cloudcruiser.logbook.v1";function P_(){return{shipName:"S.S. Daydream",paletteId:An[0].id,skyMood:"cycle",compassVisible:!1,zenMode:!1,soundEnabled:!0,soundVolume:.6,pinnedHavenId:null,visitedHavens:{},cookedDishes:[],dishesCookedCount:0,totalMetersCruised:0,breezesCaught:0,sungatePasses:0}}function L_(r){const t=(r%1+1)%1;return t<.1||t>=.86?"Night":t<.25?"Dawn":t<.52?"Day":t<.71?"Gold":"Dusk"}class I_{state;listeners=new Set;storage;distanceFlushCounter=0;constructor(t){if(t!==void 0)this.storage=t;else if(typeof window<"u")try{this.storage=window.localStorage}catch{this.storage=null}else this.storage=null;this.state=this.load()}load(){const t=P_();if(!this.storage)return t;try{const e=this.storage.getItem(mc);if(!e)return t;const n=JSON.parse(e);if(!n||typeof n!="object"||Array.isArray(n))return t;const i=new Set(An.map(c=>c.id)),s=new Set(vr.map(c=>c.id)),o={};if(n.visitedHavens&&typeof n.visitedHavens=="object"&&!Array.isArray(n.visitedHavens)){for(const[c,h]of Object.entries(n.visitedHavens))if(h&&typeof h=="object"&&!Array.isArray(h)){const u=h;o[c]={firstVisitedIso:typeof u.firstVisitedIso=="string"?u.firstVisitedIso:new Date(0).toISOString(),skyTimeLabel:typeof u.skyTimeLabel=="string"?u.skyTimeLabel:"Day",visits:typeof u.visits=="number"&&Number.isFinite(u.visits)&&u.visits>=1?Math.floor(u.visits):1}}}const a=[];if(Array.isArray(n.cookedDishes))for(const c of n.cookedDishes){if(!c||typeof c!="object"||Array.isArray(c))continue;const h=c,u=Array.isArray(h.colors)?h.colors.filter(m=>typeof m=="string"&&m.length>0):[];if(u.length===0)continue;const d=Array.isArray(h.ingredients)?h.ingredients.filter(m=>typeof m=="string"):[],f=typeof h.stars=="number"&&Number.isFinite(h.stars)?Math.min(3,Math.max(1,Math.round(h.stars))):2;a.push({ingredients:d,colors:u,stars:f})}const l=(c,h)=>typeof c=="number"&&Number.isFinite(c)&&c>=0?c:h;return{shipName:typeof n.shipName=="string"&&n.shipName.trim().length>0?n.shipName:t.shipName,paletteId:typeof n.paletteId=="string"&&i.has(n.paletteId)?n.paletteId:t.paletteId,skyMood:typeof n.skyMood=="string"&&s.has(n.skyMood)?n.skyMood:t.skyMood,compassVisible:typeof n.compassVisible=="boolean"?n.compassVisible:t.compassVisible,zenMode:typeof n.zenMode=="boolean"?n.zenMode:t.zenMode,soundEnabled:typeof n.soundEnabled=="boolean"?n.soundEnabled:t.soundEnabled,soundVolume:typeof n.soundVolume=="number"&&Number.isFinite(n.soundVolume)?Math.min(1,Math.max(0,n.soundVolume)):t.soundVolume,pinnedHavenId:typeof n.pinnedHavenId=="string"?n.pinnedHavenId:null,visitedHavens:o,cookedDishes:a.slice(0,12),dishesCookedCount:Math.max(a.length,Math.floor(l(n.dishesCookedCount,0))),totalMetersCruised:l(n.totalMetersCruised,0),breezesCaught:Math.floor(l(n.breezesCaught,0)),sungatePasses:Math.floor(l(n.sungatePasses,0))}}catch{return t}}persist(){if(this.storage)try{this.storage.setItem(mc,JSON.stringify(this.state))}catch{}}emit(){for(const t of this.listeners)t(this.state)}getState(){return this.state}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}getVisitedSet(){return new Set(Object.keys(this.state.visitedHavens))}getStampCount(){return Object.keys(this.state.visitedHavens).length}getSkyMiles(){return this.state.totalMetersCruised/1e3}recordDistance(t){t>0&&(this.state.totalMetersCruised+=t,this.distanceFlushCounter+=t,this.distanceFlushCounter>=120&&(this.distanceFlushCounter=0,this.persist()))}recordHavenVisit(t,e){const n=this.state.visitedHavens[t];return n?(n.visits+=1,this.persist(),this.emit(),{firstVisit:!1,totalStamps:this.getStampCount()}):(this.state.visitedHavens[t]={firstVisitedIso:new Date().toISOString(),skyTimeLabel:L_(e),visits:1},this.state.pinnedHavenId===t&&(this.state.pinnedHavenId=null),this.persist(),this.emit(),{firstVisit:!0,totalStamps:this.getStampCount()})}recordCookedDish(t){this.state.dishesCookedCount+=1,this.state.cookedDishes=[t,...this.state.cookedDishes].slice(0,6),this.persist(),this.emit()}recordBreezeCaught(){this.state.breezesCaught+=1,this.persist(),this.emit()}recordSungatePass(){this.state.sungatePasses+=1,this.persist(),this.emit()}setShipName(t){const e=t.trim().slice(0,32);this.state.shipName=e.length>0?e:"S.S. Daydream",this.persist(),this.emit()}setPaletteId(t){const e=An.find(n=>n.id===t);return!e||this.getStampCount()<e.unlockStamps?!1:(this.state.paletteId=e.id,this.persist(),this.emit(),!0)}setSkyMood(t){this.state.skyMood=t,this.persist(),this.emit()}setCompassVisible(t){this.state.compassVisible=t,this.persist(),this.emit()}setZenMode(t){this.state.zenMode=t,this.persist(),this.emit()}setSoundEnabled(t){this.state.soundEnabled=t,this.persist(),this.emit()}setSoundVolume(t){this.state.soundVolume=Math.max(0,Math.min(1,t)),this.persist(),this.emit()}setPinnedHaven(t){this.state.pinnedHavenId=t,t!==null&&(this.state.compassVisible=!0),this.persist(),this.emit()}resetVoyageProgress(){this.state.visitedHavens={},this.state.cookedDishes=[],this.state.dishesCookedCount=0,this.state.totalMetersCruised=0,this.state.breezesCaught=0,this.state.sungatePasses=0,this.state.pinnedHavenId=null,An.find(t=>t.id===this.state.paletteId)?.unlockStamps&&(this.state.paletteId=An[0].id),this.persist(),this.emit()}}function qe(r,t,e,n){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+i*(1-Math.exp(-e*n))}class D_{constructor(t,e,n,i){this.harryActor=e,this.bowlActor=n,this.collider=i;const s=this.collider?.probeGround(this.catPos.x,this.catPos.z,6,10);s&&(this.catPos.y=s.y);const o=this.collider?.probeGround(this.bowlPos.x,this.bowlPos.z,6,10);o&&(this.bowlPos.y=o.y),e&&(e.root.userData.catRole="harry",e.root.scale.setScalar(.62),e.root.position.copy(this.catPos),e.root.rotation.y=this.catYaw,e.startIdle("idle")),n&&(n.root.userData.catRole="harry-dry-bowl",n.root.scale.setScalar(.68),n.root.position.copy(this.bowlPos),n.root.rotation.y=-.65,n.startIdle("idle"))}state="idle-greet";catPos=new R(-.8,1.6,13);bowlPos=new R(6.25,1.6,7.55);waypoints=[[1.4,11.3],[3.6,9.6],[5.35,8.22]];waypointIndex=0;catYaw=.2;activeLoopClip="idle";eatTimer=0;chirpCooldown=0;setLoop(t,e=1){!this.harryActor||this.activeLoopClip===t||(this.activeLoopClip=t,this.harryActor.startIdle(t,e))}interact(t){return this.state==="idle-greet"?(this.state="leading-to-bowl",this.waypointIndex=0,t?.("harry-chirp"),"started-leading"):this.state==="leading-to-bowl"||this.state==="waiting-follow"?(this.state="leading-to-bowl",t?.("harry-chirp"),"nudged-forward"):(this.state="eating-with-pets",this.eatTimer=4.8,this.setLoop("eat",1),this.bowlActor?.triggerOneShot("eat"),t?.("harry-crunch-purr"),"petting-while-eating")}triggerBalloonStartle(){this.state!=="eating-with-pets"&&this.harryActor?.triggerOneShot("action")}update(t,e,n){const i=Rt(t,.001,.1);this.chirpCooldown>0&&(this.chirpCooldown-=i);const s=e?Math.hypot(e.x-this.catPos.x,e.z-this.catPos.z):null;if(this.state==="idle-greet"){if(this.setLoop("idle",1),e){const o=Math.atan2(e.x-this.catPos.x,e.z-this.catPos.z);this.catYaw=qe(this.catYaw,o,5,i),s!==null&&s<6.4&&(this.state="leading-to-bowl",this.waypointIndex=0,n?.("harry-chirp"),this.chirpCooldown=3.2)}}else if(this.state==="leading-to-bowl"||this.state==="waiting-follow"){const o=this.waypoints[Math.min(this.waypointIndex,this.waypoints.length-1)],a=o[0]-this.catPos.x,l=o[1]-this.catPos.z,c=Math.hypot(a,l),h=s!==null&&s>4.25,u=s===null||s<3.55;if(this.state==="leading-to-bowl"&&h?this.state="waiting-follow":this.state==="waiting-follow"&&u&&(this.state="leading-to-bowl"),this.state==="waiting-follow"){this.setLoop("beckon",1);const d=e?Math.atan2(e.x-this.catPos.x,e.z-this.catPos.z)+.28:Math.atan2(a,l);this.catYaw=qe(this.catYaw,d,7,i),this.chirpCooldown<=0&&(n?.("harry-chirp"),this.chirpCooldown=3.8)}else{this.setLoop("walk",1.25);const f=Math.min(c,(s===null?3.1:2.35)*i);c>.05&&(this.catPos.x+=a/c*f,this.catPos.z+=l/c*f,this.catYaw=qe(this.catYaw,Math.atan2(a,l),9,i)),c<=.22&&(this.waypointIndex<this.waypoints.length-1?this.waypointIndex++:(this.state="at-bowl-waiting-for-pets",n?.("harry-chirp")))}}else if(this.state==="at-bowl-waiting-for-pets"){this.setLoop("beckon",.92);const o=Math.atan2(this.bowlPos.x-this.catPos.x,this.bowlPos.z-this.catPos.z);this.catYaw=qe(this.catYaw,o,6,i)}else if(this.state==="eating-with-pets"){this.setLoop("eat",1);const o=Math.atan2(this.bowlPos.x-this.catPos.x,this.bowlPos.z-this.catPos.z);this.catYaw=qe(this.catYaw,o,8,i),this.eatTimer-=i,this.eatTimer<=0&&(this.state="at-bowl-waiting-for-pets")}if(this.collider){const o=this.collider.probeGround(this.catPos.x,this.catPos.z,this.catPos.y+1.8,4.5);o&&(this.catPos.y=ae(this.catPos.y,o.y,16,i))}this.harryActor&&(this.harryActor.root.position.copy(this.catPos),this.harryActor.root.rotation.y=this.catYaw)}}class k_{constructor(t,e,n,i){this.gioActor=e,this.stationActor=n,this.collider=i;const s=this.collider?.probeGround(this.catPos.x,this.catPos.z,6,10);s&&(this.catPos.y=s.y);const o=this.collider?.probeGround(this.stationPos.x,this.stationPos.z,6,10);o&&(this.stationPos.y=o.y),e&&(e.root.userData.catRole="gio",e.root.scale.setScalar(.62),e.root.position.copy(this.catPos),e.root.rotation.y=this.catYaw,e.startIdle("idle")),n&&(n.root.userData.catRole="gio-station",n.root.scale.setScalar(.72),n.root.position.copy(this.stationPos),n.root.rotation.y=this.stationYaw,n.startIdle("idle"))}state="idle-courtyard";catPos=new R(-1.1,1.1,12.6);stationPos=new R(3.15,1.24,10.65);stationYaw=-.32;wetFoodServed=!1;catYaw=.15;activeLoopClip="idle";stateTimer=0;rubAngle=0;setLoop(t,e=1){!this.gioActor||this.activeLoopClip===t||(this.activeLoopClip=t,this.gioActor.startIdle(t,e))}interactWithGio(t){this.state==="idle-courtyard"?(this.state="approaching-legs",t?.("gio-purr-rub")):this.state==="rubbing-legs"?(this.state="leading-to-station",t?.("gio-purr-rub")):this.state==="demanding-wet-food"?this.serveWetFood(t):this.state==="feasting-wet-food"&&(this.stateTimer=5.5,t?.("gio-wet-feast"))}tryDryFood(t){this.state="snubbing-dry-food",this.stateTimer=1.9,this.gioActor?.triggerOneShot("snub"),this.stationActor?.triggerOneShot("snub"),t?.("gio-snub-dry")}serveWetFood(t){const e=!this.wetFoodServed;this.wetFoodServed=!0,this.state="feasting-wet-food",this.stateTimer=7,this.stationActor&&(this.stationActor.startIdle("served"),e&&this.stationActor.triggerOneShot("action",0,1.55)),t?.(e?"gio-wet-can-pop":"gio-wet-feast")}classifyStationClickWorldPoint(t){if(!this.stationActor)return"wet";this.stationActor.root.updateMatrixWorld(!0);const e=t.clone();return this.stationActor.root.worldToLocal(e),e.x<-.06?"dry":"wet"}triggerDeafSlowBlink(){this.state==="idle-courtyard"&&this.gioActor?.triggerOneShot("action")}update(t,e,n){const i=Rt(t,.001,.1),s=this.stationPos.x-.15,o=this.stationPos.z-.85,a=e?Math.hypot(e.x-this.catPos.x,e.z-this.catPos.z):null;if(this.state==="idle-courtyard")this.setLoop("idle",1),e&&a!==null&&a<8.5&&(this.state="approaching-legs",n?.("gio-purr-rub"));else if(this.state==="approaching-legs")if(!e)this.state="leading-to-station";else{const l=e.x-this.catPos.x,c=e.z-this.catPos.z,h=Math.hypot(l,c);if(h<=1.05)this.state="rubbing-legs",this.stateTimer=2.75,this.rubAngle=Math.atan2(this.catPos.x-e.x,this.catPos.z-e.z),n?.("gio-purr-rub");else{this.setLoop("walk",1.18);const u=Math.min(h-.9,2.55*i);this.catPos.x+=l/h*u,this.catPos.z+=c/h*u,this.catYaw=qe(this.catYaw,Math.atan2(l,c),9,i)}}else if(this.state==="rubbing-legs"){if(this.setLoop("rub",1.1),this.stateTimer-=i,e){this.rubAngle+=i*2.15;const l=.78+.14*Math.sin(this.rubAngle*2),c=e.x+Math.sin(this.rubAngle)*l,h=e.z+Math.cos(this.rubAngle)*l,u=c-this.catPos.x,d=h-this.catPos.z;if(this.catPos.x=ae(this.catPos.x,c,8,i),this.catPos.z=ae(this.catPos.z,h,8,i),Math.hypot(u,d)>.01){const f=Math.atan2(Math.cos(this.rubAngle),-Math.sin(this.rubAngle));this.catYaw=qe(this.catYaw,f,10,i)}}this.stateTimer<=0&&(this.state="leading-to-station")}else if(this.state==="leading-to-station"){const l=s-this.catPos.x,c=o-this.catPos.z,h=Math.hypot(l,c);if(h<=.2)this.state="demanding-wet-food";else{this.setLoop("walk",1.18);const u=Math.min(h,2.55*i);this.catPos.x+=l/h*u,this.catPos.z+=c/h*u,this.catYaw=qe(this.catYaw,Math.atan2(l,c),9,i)}}else if(this.state==="demanding-wet-food"){this.setLoop("idle",1.05);const l=e?e.x:this.stationPos.x+.35,c=e?e.z:this.stationPos.z+1.5;this.catYaw=qe(this.catYaw,Math.atan2(l-this.catPos.x,c-this.catPos.z),6,i)}else if(this.state==="snubbing-dry-food"){this.stateTimer-=i;const l=this.stationPos.x-Math.cos(this.stationYaw)*.5,c=this.stationPos.z+Math.sin(this.stationYaw)*.5;this.catYaw=qe(this.catYaw,Math.atan2(l-this.catPos.x,c-this.catPos.z),8,i),this.stateTimer<=0&&(this.state=e?"approaching-legs":"demanding-wet-food")}else if(this.state==="feasting-wet-food"){const l=Math.cos(this.stationYaw)*.22-Math.sin(this.stationYaw)*.86,c=-Math.sin(this.stationYaw)*.22-Math.cos(this.stationYaw)*.86,h=this.stationPos.x+l,u=this.stationPos.z+c,d=h-this.catPos.x,f=u-this.catPos.z,m=Math.hypot(d,f);if(m>.24){this.setLoop("walk",1.35);const _=Math.min(m,3.4*i);this.catPos.x+=d/m*_,this.catPos.z+=f/m*_,this.catYaw=qe(this.catYaw,Math.atan2(d,f),10,i)}else this.setLoop("eat",1),this.catPos.x=ae(this.catPos.x,h,8,i),this.catPos.z=ae(this.catPos.z,u,8,i),this.catYaw=qe(this.catYaw,this.stationYaw,9,i);this.stateTimer-=i,this.stateTimer<=0&&(this.state="demanding-wet-food")}if(this.collider){const l=this.collider.probeGround(this.catPos.x,this.catPos.z,this.catPos.y+1.8,4.5);l&&(this.catPos.y=ae(this.catPos.y,l.y,16,i))}this.gioActor&&(this.gioActor.root.position.copy(this.catPos),this.gioActor.root.rotation.y=this.catYaw)}}const wn=[{id:"nimbus-lighthouse",name:"Nimbus Lighthouse",glbKey:"haven_lighthouse",x:65,y:235,z:-340,arrivalRadius:125,interactRadius:135,clearRadius:135,accentHex:"#c85543",activityKind:"penny",stampSvgPaths:'<path d="M26 48 L29 20 L35 20 L38 48 Z" fill="currentColor"/><rect x="28" y="14" width="8" height="6" rx="1" fill="currentColor" opacity="0.75"/><path d="M32 11 L37 14 L27 14 Z" fill="currentColor"/><path d="M36 17 L52 12 L52 22 Z" fill="currentColor" opacity="0.32"/>'},{id:"kettle-teahouse",name:"Kettle & Cloud Sky Kitchen",glbKey:"haven_kitchen",x:-820,y:212,z:-620,arrivalRadius:135,interactRadius:145,clearRadius:135,accentHex:"#c97b4b",activityKind:"kitchen",hasSkyKitchen:!0,stampSvgPaths:'<path d="M18 33 Q32 46 46 33 Z" fill="currentColor"/><line x1="45" y1="34" x2="54" y2="30" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M26 26 Q24 19 28 14 M34 27 Q32 20 36 15" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>'},{id:"zephyr-windmills",name:"Zephyr Windmills",glbKey:"haven_windmills",x:960,y:275,z:-880,arrivalRadius:135,interactRadius:145,clearRadius:145,accentHex:"#fa9549",activityKind:"satisfactory",stampSvgPaths:'<path d="M27 48 L29 28 L35 28 L37 48 Z" fill="currentColor" opacity="0.85"/><g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="32" y1="28" x2="20" y2="16"/><line x1="32" y1="28" x2="44" y2="40"/><line x1="32" y1="28" x2="44" y2="16"/><line x1="32" y1="28" x2="20" y2="40"/></g>'},{id:"sungate-arch",name:"The Sungate Arch",glbKey:"haven_sungate",x:140,y:252,z:-1680,arrivalRadius:145,interactRadius:160,clearRadius:165,accentHex:"#d49448",activityKind:"sungate",stampSvgPaths:'<path d="M14 48 C14 18 50 18 50 48 L42 48 C42 28 22 28 22 48 Z" fill="currentColor"/><circle cx="32" cy="31" r="2.6" fill="currentColor" opacity="0.85"/>'},{id:"aurelia-observatory",name:"Aurelia Observatory",glbKey:"haven_observatory",x:-1480,y:425,z:-1720,arrivalRadius:135,interactRadius:145,clearRadius:140,accentHex:"#4a739e",activityKind:"observatory",stampSvgPaths:'<path d="M20 36 A12 12 0 0 1 44 36 Z" fill="currentColor"/><rect x="19" y="36" width="26" height="10" rx="1" fill="currentColor" opacity="0.8"/><line x1="36" y1="26" x2="47" y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'},{id:"bellweather-spire",name:"Bellweather Spire",glbKey:"haven_spire",x:1560,y:305,z:180,arrivalRadius:130,interactRadius:145,clearRadius:135,accentHex:"#6c6896",activityKind:"bell-gio",stampSvgPaths:'<path d="M26 48 L27 24 L32 13 L37 24 L38 48 Z" fill="currentColor"/><circle cx="32" cy="29" r="3" fill="#fff" opacity="0.75"/><path d="M32 13 L41 15 L32 17" fill="currentColor"/>'},{id:"festival-mooring",name:"Festival Mooring",glbKey:"haven_festival",x:860,y:338,z:1340,arrivalRadius:145,interactRadius:155,clearRadius:150,accentHex:"#d46853",activityKind:"balloons-harry",stampSvgPaths:'<circle cx="26" cy="25" r="9" fill="currentColor"/><rect x="24" y="36" width="4" height="3" fill="currentColor"/><circle cx="41" cy="30" r="6.5" fill="currentColor" opacity="0.72"/><rect x="39.5" y="38" width="3" height="2.5" fill="currentColor" opacity="0.72"/>'},{id:"lantern-archipelago",name:"Lantern Archipelago",glbKey:"haven_archipelago",x:-340,y:182,z:1620,arrivalRadius:140,interactRadius:150,clearRadius:145,accentHex:"#d99e46",activityKind:"hearthstone",stampSvgPaths:'<ellipse cx="23" cy="34" rx="10" ry="4" fill="currentColor"/><ellipse cx="42" cy="28" rx="9" ry="3.5" fill="currentColor" opacity="0.8"/><path d="M25 36 Q26 45 24 50 M29 36 Q30 44 29 49" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'},{id:"solstice-conservatory",name:"Solstice Conservatory",glbKey:"haven_conservatory",x:-1680,y:258,z:760,arrivalRadius:145,interactRadius:160,clearRadius:155,accentHex:"#4f8a7b",activityKind:"tennis",stampSvgPaths:'<path d="M16 42 Q16 20 32 18 Q48 20 48 42 Z" fill="none" stroke="currentColor" stroke-width="2.6"/><line x1="32" y1="18" x2="32" y2="42" stroke="currentColor" stroke-width="2"/><line x1="18" y1="32" x2="46" y2="32" stroke="currentColor" stroke-width="2"/><rect x="14" y="42" width="36" height="4" rx="1" fill="currentColor"/>'},{id:"starlight-relay",name:"Starlight Relay",glbKey:"haven_relay",x:1880,y:480,z:-1980,arrivalRadius:135,interactRadius:145,clearRadius:135,accentHex:"#8a5d7d",activityKind:"hyrax-awawa",stampSvgPaths:'<path d="M25 48 L32 14 L39 48" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="27" y1="36" x2="37" y2="36" stroke="currentColor" stroke-width="2"/><line x1="29" y1="26" x2="35" y2="26" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="13" r="2.8" fill="currentColor"/>'}],N_=[[.3,4.1,.9,-.03],[-3.8,3.6,.96,.24],[2.3,4,.96,-.16],[-3.2,.6,.96,.22],[2.8,.5,.96,-.2],[-1.3,-1.5,1.04,.08],[1,-1.5,1.02,-.07],[-1.65,4,.9,.11],[4.3,-.5,.95,-.28]];class U_{group=new Te;obstacles=[];exclusions=[];instances=[];prevInsideRegion=new Set;prevBellProximity=!1;prevArchRelZ=null;constructor(t){for(const e of wn){this.exclusions.push({x:e.x,y:e.y,z:e.z,radius:e.clearRadius}),this.registerObstaclesForHaven(e);const n=this.buildHavenInstance(e,t);n.group.userData.havenId=e.id,this.group.add(n.group),this.instances.push(n)}}getGioBehavior(){return this.instances.find(t=>t.def.id==="bellweather-spire")?.gioBehavior??null}getHarryBehavior(){return this.instances.find(t=>t.def.id==="festival-mooring")?.harryBehavior??null}getHavenCollider(t){return this.instances.find(e=>e.def.id===t)?.collider??null}registerObstaclesForHaven(t){switch(t.id){case"nimbus-lighthouse":this.obstacles.push({x:t.x,y:t.y+2,z:t.z,radius:39,halfHeight:48});break;case"kettle-teahouse":this.obstacles.push({x:t.x,y:t.y+6,z:t.z,radius:42,halfHeight:34});break;case"zephyr-windmills":this.obstacles.push({x:t.x,y:t.y+10,z:t.z,radius:52,halfHeight:38});break;case"sungate-arch":this.obstacles.push({x:t.x-66,y:t.y-12,z:t.z,radius:28,halfHeight:66},{x:t.x+66,y:t.y-12,z:t.z,radius:28,halfHeight:66},{x:t.x,y:t.y+45,z:t.z,radius:42,halfWidthX:95,halfHeight:20.5,halfDepthZ:42});break;case"aurelia-observatory":this.obstacles.push({x:t.x,y:t.y+10,z:t.z,radius:40,halfHeight:38});break;case"bellweather-spire":this.obstacles.push({x:t.x,y:t.y+16,z:t.z,radius:34,halfHeight:46});break;case"festival-mooring":this.obstacles.push({x:t.x,y:t.y+18,z:t.z,radius:50,halfHeight:45});break;case"lantern-archipelago":this.obstacles.push({x:t.x,y:t.y+4,z:t.z,radius:46,halfHeight:32});break;case"solstice-conservatory":this.obstacles.push({x:t.x+12,y:t.y+8,z:t.z,radius:50,halfHeight:34});break;case"starlight-relay":this.obstacles.push({x:t.x,y:t.y+15,z:t.z,radius:35,halfHeight:46});break}}buildHavenInstance(t,e){const n=new Te,i=[],s=[],o=(m,_,g,p=16761976,v=3.4,M=120)=>{const x=new ds(p,v*.4,M,1.5);x.position.set(m,_,g),n.add(x),s.push({light:x,maxIntensity:v})},a=e?.spawnActor(t.glbKey)??null;a&&(a.startIdle("idle"),n.add(a.root),i.push(a));const l=new cs(a?.root??null);let c=0;const h=[];let u,d;switch(t.id){case"nimbus-lighthouse":{o(0,29,0,16767374,4,130);const m=e?.spawnActor("penny");if(m){m.root.userData.critterActor=!0,m.root.scale.setScalar(.75);const _=l.probeGround(5.5,14.5,4.5,7)?.y??1.1;m.root.position.set(5.5,_,14.5),m.startIdle("idle"),n.add(m.root),i.push(m),h.push(m)}break}case"kettle-teahouse":{o(10,8,0,16757611,3.6,115);const m=e?.spawnActor("gumbo_chef");if(m){m.root.userData.critterActor=!0;const _=19.6,g=2.1,p=l.probeGround(_,g,5,8)?.y??1.55;m.root.position.set(_,p,g),m.root.rotation.y=-.36,m.startIdle("idle"),n.add(m.root),i.push(m),h.push(m)}break}case"zephyr-windmills":{o(0,14,4,16765580,3,110);break}case"sungate-arch":{o(0,34,0,16764032,3.8,140);break}case"aurelia-observatory":{o(0,14,0,16766873,3,110);break}case"bellweather-spire":{o(0,27,0,16766870,3.2,110);const m=e?.spawnActor("gio")??null,_=e?.spawnActor("gio_food_station")??null;m&&(n.add(m.root),i.push(m)),_&&(n.add(_.root),i.push(_)),u=new k_(n,m,_,l);break}case"festival-mooring":{o(0,22,0,16760430,3.4,120);const m=e?.spawnActor("harry")??null,_=e?.spawnActor("harry_dry_bowl")??null;m&&(n.add(m.root),i.push(m)),_&&(n.add(_.root),i.push(_)),d=new D_(n,m,_,l);break}case"lantern-archipelago":{o(-10,8,-4,16760683,3.4,115);const m=e?.spawnActor("cloud_tater"),_=e?.spawnActor("cloud_tater"),g=l.probeGround(-14.5,-3.1,4.5,6)?.y??1.15;m&&(m.root.userData.critterActor=!0,m.root.position.set(-14.5,g+1.05,-3.1),m.root.rotation.y=Math.PI,m.startIdle("idle",1,.2),n.add(m.root),i.push(m),h.push(m)),_&&(_.root.userData.critterActor=!0,_.root.position.set(-14.5,g+1.05,-11.5),_.startIdle("idle",1,.9),n.add(_.root),i.push(_),h.push(_));break}case"solstice-conservatory":{o(0,9,0,16770214,3,110);const m=e?.spawnActor("cloud_tater");m&&(m.root.userData.critterActor=!0,m.root.scale.setScalar(.56),m.root.position.set(32,3.95-.455*.56,-6.88),m.root.rotation.y=0,m.startIdle("idle",1,.15),n.add(m.root),i.push(m),h.push(m));const _=e?.spawnActor("cloud_tater");_&&(_.root.userData.critterActor=!0,_.root.scale.setScalar(.62),_.root.position.set(32,.43-.455*.62,6.25),_.root.rotation.y=Math.PI,_.startIdle("idle",1,.85),n.add(_.root),i.push(_),h.push(_));break}case"starlight-relay":{o(-4,8,4,16764032,2.8,100),N_.forEach(([m,_,g,p],v)=>{const M=e?.spawnActor("hyrax");if(M){M.root.userData.critterActor=!0;const x=1.5+m,C=10.5+_,T=l.probeGround(x,C,5.5,8)?.y??2;M.root.position.set(x,T,C),M.root.rotation.y=p,M.root.scale.setScalar(g),M.startIdle("idle",1,v*.28),n.add(M.root),i.push(M),h.push(M)}});break}}return{def:t,group:n,islandActor:a,collider:l,actors:i,pointLights:s,gioBehavior:u,harryBehavior:d,triggerActivity:(m=!1,_)=>{if(t.id==="bellweather-spire"&&u)return m?(u.interactWithGio(_),{catBehaviorHandledSound:!0}):(a?.triggerOneShot("action"),u.triggerDeafSlowBlink(),{});if(t.id==="festival-mooring"&&d)return m?(d.interact(_),{catBehaviorHandledSound:!0}):(a?.triggerOneShot("action"),d.triggerBalloonStartle(),{});if(a?.triggerOneShot("action"),t.id==="nimbus-lighthouse"){c++;const g=c%3===0,p=h[0];if(p){const v=g?"chomp":"cuddle";p.triggerOneShot(v)||p.triggerOneShot("action")}return{pennyChomped:g}}if(t.id==="starlight-relay")return h.forEach((g,p)=>{g.triggerOneShot("action",p*.055)||g.triggerOneShot("awawa",p*.055)}),{};for(const g of h)g.triggerOneShot("action")||g.triggerOneShot("celebrate");return{}}}}getHavenGroup(t){return this.instances.find(e=>e.def.id===t)?.group??null}getHavenLandingPreset(t){switch(t){case"nimbus-lighthouse":return{offsetX:3.8,offsetZ:18,lookYaw:-.36,lookPitch:-.1,probeTopY:6.5};case"kettle-teahouse":return{offsetX:16.4,offsetZ:8.6,lookYaw:-.48,lookPitch:.02,probeTopY:6.5};case"zephyr-windmills":return{offsetX:-14.2,offsetZ:11.6,lookYaw:-.82,lookPitch:.08,probeTopY:6.5};case"sungate-arch":return{offsetX:-58,offsetZ:8,lookYaw:-.82,lookPitch:.36,probeTopY:-12};case"aurelia-observatory":return{offsetX:7,offsetZ:26,lookYaw:.04,lookPitch:.3,probeTopY:6.5};case"bellweather-spire":return{offsetX:-.2,offsetZ:15.8,lookYaw:-.15,lookPitch:-.04,probeTopY:6.5};case"festival-mooring":return{offsetX:-2.2,offsetZ:16.4,lookYaw:-.35,lookPitch:-.05,probeTopY:6.5};case"lantern-archipelago":return{offsetX:-7.2,offsetZ:-7.3,lookYaw:1.57,lookPitch:.04,probeTopY:6.5};case"solstice-conservatory":return{offsetX:21.2,offsetZ:5.2,lookYaw:-1.05,lookPitch:-.02,probeTopY:6.5};case"starlight-relay":return{offsetX:1.5,offsetZ:20.4,lookYaw:0,lookPitch:.04,probeTopY:6.5};default:return{offsetX:0,offsetZ:14,lookYaw:0,probeTopY:8.5}}}getNearestInteractiveHaven(t){let e=null,n=1/0;for(const i of this.instances){const{def:s}=i,{dist:o}=Ze(s.x,s.z,t.x,t.z),a=Math.abs(t.y-s.y),l=Math.hypot(o,a*1.15);l<=s.interactRadius&&l<n&&(n=l,e=s)}return e}triggerHavenActivity(t,e=!1,n){const i=this.instances.find(o=>o.def.id===t);if(!i)return null;const s=i.triggerActivity(e,n);return{haven:i.def,pennyChomped:s.pennyChomped,catBehaviorHandledSound:s.catBehaviorHandledSound}}getNearestOpaqueHitDistance(t){const e=t.intersectObjects(this.group.children,!0);for(const n of e){const i=n.object;if(!(!i.visible||(Array.isArray(i.material)?i.material:[i.material]).some(o=>o&&o.transparent&&(o.opacity??1)<.7)))return n.distance}return 1/0}raycastDetailedInteraction(t,e,n){const i=t.intersectObjects(this.group.children,!0);for(const s of i){if(s.distance>340)continue;let o=null,a=null,l=!1,c=s.object;for(;c;)!a&&typeof c.userData?.catRole=="string"&&(a=c.userData.catRole),c.userData?.critterActor&&(l=!0),!o&&typeof c.userData?.havenId=="string"&&(o=c.userData.havenId),c=c.parent;if(!o)continue;const h=this.instances.find(u=>u.def.id===o);if(h){if(a==="gio"&&h.gioBehavior)return h.gioBehavior.interactWithGio(n),{kind:"cat-behavior-handled"};if(a==="gio-station"&&h.gioBehavior)return h.gioBehavior.classifyStationClickWorldPoint(s.point)==="dry"?h.gioBehavior.tryDryFood(n):h.gioBehavior.serveWetFood(n),{kind:"cat-behavior-handled"};if((a==="harry"||a==="harry-dry-bowl")&&h.harryBehavior)return h.harryBehavior.interact(n),{kind:"cat-behavior-handled"};if(e===o&&!l&&s.face){const u=s.object.name.replace(/_/g," ");if(!hh.test(u)){const d=new kt().getNormalMatrix(s.object.matrixWorld),f=s.face.normal.clone().applyMatrix3(d).normalize(),m=s.point.y-h.group.position.y,_=o==="zephyr-windmills"?6.2:4.2;if(f.y>=.46&&m<_)return{kind:"walk-ground",point:s.point}}}return o==="bellweather-spire"&&e==="bellweather-spire"?(h.islandActor?.triggerOneShot("action"),h.gioBehavior?.triggerDeafSlowBlink(),{kind:"landmark-only",havenId:"bellweather-spire"}):o==="festival-mooring"&&e==="festival-mooring"?(h.islandActor?.triggerOneShot("action"),h.harryBehavior?.triggerBalloonStartle(),{kind:"landmark-only",havenId:"festival-mooring"}):o==="nimbus-lighthouse"&&e==="nimbus-lighthouse"&&!l?(h.islandActor?.triggerOneShot("action"),{kind:"landmark-only",havenId:"nimbus-lighthouse"}):{kind:"haven-activity",haven:h.def}}}return null}checkDiscoveries(t,e){const n=[];for(const i of this.instances){const{def:s}=i,{dx:o,dz:a,dist:l}=Ze(s.x,s.z,t.x,t.z),c=t.y-s.y,h=Math.hypot(l,c*1.15),u=h<=s.arrivalRadius,d=this.prevInsideRegion.has(s.id);if(u&&!d?(this.prevInsideRegion.add(s.id),n.push({haven:s,firstVisit:!e.has(s.id)})):!u&&h>s.arrivalRadius+30&&this.prevInsideRegion.delete(s.id),s.id==="sungate-arch"&&(Math.abs(o)<38&&c>-24&&c<24.5&&Math.abs(a)<34?(this.prevArchRelZ!==null&&Math.sign(this.prevArchRelZ)!==0&&Math.sign(a)!==0&&Math.sign(this.prevArchRelZ)!==Math.sign(a)&&(i.triggerActivity(),n.push({haven:s,firstVisit:!1,archFlyThrough:!0})),this.prevArchRelZ=a):Math.abs(a)>45&&(this.prevArchRelZ=a)),s.id==="bellweather-spire"){const f=h<155;f&&!this.prevBellProximity?(this.prevBellProximity=!0,n.push({haven:s,firstVisit:!1,bellChime:!0})):!f&&h>195&&(this.prevBellProximity=!1)}}return n}update(t,e,n,i,s,o,a){for(const l of this.instances){const{dx:c,dz:h,dist:u}=Ze(i.x,i.z,l.def.x,l.def.z);l.group.position.set(i.x+c,l.def.y,i.z+h);const d=u<2220?1:Math.max(.001,1-(u-2220)/340);l.group.scale.setScalar(d);const f=u<2565;l.group.visible=f;for(const m of l.pointLights)m.light.intensity=m.maxIntensity*(.15+n.lanternGlow*.85);if(f&&u<1650){l.gioBehavior&&l.gioBehavior.update(t,s==="bellweather-spire"?o??null:null,a),l.harryBehavior&&l.harryBehavior.update(t,s==="festival-mooring"?o??null:null,a);for(const m of l.actors)m.update(t,n.lanternGlow)}}}}const fo=[{id:"dough",color:"#f5ead6",accent:"#fffaf0",svgIcon:'<ellipse cx="24" cy="27" rx="15" ry="10" fill="#f5ead6" stroke="#d8c5a5" stroke-width="1.5"/><circle cx="18" cy="24" r="3.5" fill="#fffaf0"/><circle cx="28" cy="23" r="4" fill="#fffaf0"/>'},{id:"garlic",color:"#efe3cf",accent:"#d4c0a1",svgIcon:'<path d="M24 9 C16 15 11 21 11 28 C11 35 16 38 24 38 C32 38 37 35 37 28 C37 21 32 15 24 9 Z" fill="#efe3cf"/><path d="M24 10 L24 38 M18 16 C16 24 17 32 20 37 M30 16 C32 24 31 32 28 37" stroke="#bfa98a" stroke-width="1.6" fill="none"/><path d="M24 9 L24 5" stroke="#8aa368" stroke-width="2.5" stroke-linecap="round"/>'},{id:"butter",color:"#f7c85c",accent:"#ffe599",svgIcon:'<rect x="10" y="18" width="26" height="14" rx="3" fill="#f7c85c" stroke="#d9a338" stroke-width="1.5"/><circle cx="30" cy="34" r="4.2" fill="#ffe599"/><circle cx="22" cy="35" r="2.8" fill="#ffe599"/>'},{id:"chili",color:"#e0533c",accent:"#ff9e44",svgIcon:'<path d="M13 34 C20 34 30 27 34 14 C27 17 16 23 13 34 Z" fill="#e0533c"/><path d="M34 14 L38 9" stroke="#6aa85b" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="18" r="2.4" fill="#ff9e44"/><circle cx="30" cy="32" r="2.2" fill="#ff9e44"/>'},{id:"cheddar",color:"#f0a83a",accent:"#c97e1e",svgIcon:'<polygon points="9,33 38,33 33,14" fill="#f0a83a" stroke="#cf8820" stroke-width="1.4"/><circle cx="21" cy="27" r="2.8" fill="#c97e1e"/><circle cx="30" cy="25" r="2.1" fill="#c97e1e"/><circle cx="26" cy="19" r="1.6" fill="#c97e1e"/>'},{id:"lemon",color:"#dff542",accent:"#ffffff",svgIcon:'<circle cx="24" cy="24" r="13" fill="#dff542" stroke="#bdd426" stroke-width="1.5"/><path d="M14 15 Q24 24 14 33 M34 15 Q24 24 34 33" stroke="#ffffff" stroke-width="2.2" fill="none"/>'},{id:"mushroom",color:"#b89674",accent:"#ede2d2",svgIcon:'<path d="M10 24 C10 12 38 12 38 24 Z" fill="#b89674"/><rect x="19" y="24" width="10" height="12" rx="3.5" fill="#ede2d2"/><circle cx="19" cy="18" r="2.2" fill="#d9c2a7"/><circle cx="29" cy="19" r="1.8" fill="#d9c2a7"/>'},{id:"anchovy",color:"#88b4cc",accent:"#d0e8f5",svgIcon:'<ellipse cx="22" cy="25" rx="12" ry="7" fill="#88b4cc"/><polygon points="33,25 41,18 41,32" fill="#88b4cc"/><circle cx="15" cy="23" r="3" fill="#fff"/><circle cx="14.2" cy="22.5" r="1.4" fill="#111"/><polygon points="12,29 14,25 16,30" fill="#fff"/>'}];function po(r){const t=r==="ecstatic"?'cy="30"':'cy="34"',e=r==="ecstatic"?'cy="39"':'cy="36"',n=r==="ecstatic"?"0.95":"0.62";return`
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
  `}function uh(r,t){const e=r[0]??"#f5ead6",n=r[1]??"#f7c85c",i=r[2]??"#e0533c";let s="";for(let o=0;o<t;o++){const a=46+(o-(t-1)*.5)*22;s+=`<polygon points="${a},10 ${a+3},17 ${a+10},17 ${a+4.5},21.5 ${a+6.5},28.5 ${a},24 ${a-6.5},28.5 ${a-4.5},21.5 ${a-10},17 ${a-3},17" fill="#ffd86b"/>`}return`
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
  `}function F_(r,t,e=0){const i=t>=.42&&t<=.74?3:(t>.74,2);return{ingredients:r.map(s=>s.id),colors:r.map(s=>s.color),stars:i}}class O_{constructor(t,e,n){this.store=e,this.callbacks=n,this.backdrop=document.createElement("div"),this.backdrop.className="kitchen-backdrop hidden",this.backdrop.id="kitchen-backdrop",t.appendChild(this.backdrop),this.backdrop.addEventListener("click",i=>{i.target===this.backdrop&&this.close()})}backdrop;selectedIds=[];phase="pick";sizzlePos=.15;sizzleDir=1;sweetSpotBonus=0;animId=null;lastTick=0;latestDish=null;isOpen(){return!this.backdrop.classList.contains("hidden")}open(){this.selectedIds=[],this.phase="pick",this.sweetSpotBonus=0,this.backdrop.classList.remove("hidden"),this.render()}close(){this.stopSizzleLoop(),this.backdrop.classList.add("hidden"),this.callbacks.onModalStateChange?.()}stopSizzleLoop(){this.animId!==null&&(cancelAnimationFrame(this.animId),this.animId=null)}startSizzleLoop(){this.stopSizzleLoop(),this.sizzlePos=.12,this.sizzleDir=1,this.lastTick=performance.now();const t=e=>{if(!this.isOpen()||this.phase!=="sizzle")return;const n=Math.min((e-this.lastTick)/1e3,.08);this.lastTick=e,this.sizzlePos+=this.sizzleDir*n*.72,this.sizzlePos>=.98?(this.sizzlePos=.98,this.sizzleDir=-1):this.sizzlePos<=.02&&(this.sizzlePos=.02,this.sizzleDir=1);const i=this.backdrop.querySelector("#sizzle-needle");i&&(i.style.left=`${(this.sizzlePos*100).toFixed(1)}%`),this.animId=requestAnimationFrame(t)};this.animId=requestAnimationFrame(t)}renderSkilletSlotsSvg(){return`
      <svg viewBox="0 0 265 104" width="250" height="98" aria-hidden="true">
        <!-- Copper skillet handle -->
        <rect x="202" y="47" width="56" height="12" rx="6" fill="#7c4b2e" stroke="#e2b05c" stroke-width="2"/>
        <!-- Copper skillet rim & dark seasoned cast-iron interior -->
        <ellipse cx="110" cy="55" rx="96" ry="40" fill="#c9733e" stroke="#e6a86a" stroke-width="3"/>
        <ellipse cx="110" cy="54" rx="86" ry="33" fill="#262124"/>
        ${[0,1,2].map(e=>{const n=this.selectedIds[e],i=fo.find(o=>o.id===n),s=62+e*48;return i?`<g transform="translate(${s-24} 30)">${i.svgIcon}</g>`:`<circle cx="${s}" cy="54" r="18" fill="rgba(0,0,0,0.22)" stroke="rgba(255,235,200,0.3)" stroke-width="1.8" stroke-dasharray="4 3"/>`}).join("")}
      </svg>
    `}render(){if(this.phase==="pick"){const t=fo.map(n=>`
          <button class="ing-tile${this.selectedIds.includes(n.id)?" picked":""}" data-ing="${n.id}" aria-label="${n.id}">
            <svg viewBox="0 0 48 48">${n.svgIcon}</svg>
          </button>
        `).join(""),e=this.selectedIds.length===3;this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Sky Kitchen">
          <div class="kitchen-top-visual">
            <div class="gumbo-avatar">${po("eager")}</div>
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
      `,this.backdrop.querySelector("#kitchen-close-btn").addEventListener("click",()=>this.close()),this.backdrop.querySelectorAll(".ing-tile").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.ing,s=this.selectedIds.indexOf(i);s!==-1?this.selectedIds.splice(s,1):this.selectedIds.length<3&&this.selectedIds.push(i),this.render()})}),this.backdrop.querySelector("#start-sizzle-btn").addEventListener("click",()=>{this.selectedIds.length===3&&(this.phase="sizzle",this.callbacks.onSizzleSound(),this.render(),this.startSizzleLoop())})}else if(this.phase==="sizzle"){const t=this.selectedIds.map(i=>fo.find(s=>s.id===i)),e=Math.max(30,42-this.sweetSpotBonus*6),n=Math.min(52,32+this.sweetSpotBonus*10);this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Sizzling">
          <div class="kitchen-top-visual">
            <div class="gumbo-avatar">${po("sizzling")}</div>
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
      `,this.backdrop.querySelector("#baste-btn").addEventListener("click",()=>{this.sweetSpotBonus=Math.min(2,this.sweetSpotBonus+1),this.callbacks.onSizzleSound();const i=this.backdrop.querySelector("#sizzle-sweet");if(i){const s=Math.max(28,42-this.sweetSpotBonus*7),o=Math.min(54,32+this.sweetSpotBonus*11);i.style.left=`${s}%`,i.style.width=`${o}%`}}),this.backdrop.querySelector("#plate-btn").addEventListener("click",()=>{this.stopSizzleLoop();const i=this.sizzlePos>=.42-this.sweetSpotBonus*.07&&this.sizzlePos<=.74+this.sweetSpotBonus*.04?.58:this.sizzlePos;this.latestDish=F_(t,i),this.store.recordCookedDish(this.latestDish),this.callbacks.onPlateSound(),this.callbacks.onDishCompletedIn3D(),this.phase="plated",this.render()})}else this.phase==="plated"&&this.latestDish&&(this.backdrop.innerHTML=`
        <div class="kitchen-card" role="dialog" aria-label="Plated">
          <div class="kitchen-top-visual" style="justify-content: center; gap: 24px;">
            <div class="gumbo-avatar ecstatic-bounce">${po("ecstatic")}</div>
            <div>${uh(this.latestDish.colors,this.latestDish.stars)}</div>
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
      `,this.backdrop.querySelector("#cook-again-btn").addEventListener("click",()=>{this.selectedIds=[],this.phase="pick",this.sweetSpotBonus=0,this.render()}),this.backdrop.querySelector("#back-to-sky-btn").addEventListener("click",()=>{this.close()}))}}const B_={cycle:"conic-gradient(#4d79a8, #6ba6db, #f4b67f, #5c4f82, #162749, #4d79a8)",morning:"linear-gradient(180deg, #4d79a8, #f4caa9)",midday:"linear-gradient(180deg, #2f6cb3, #d8ebfa)",golden:"linear-gradient(180deg, #3b6399, #f4b67f)",dusk:"linear-gradient(180deg, #1e2b58, #e08376)",night:"radial-gradient(circle at 65% 30%, #dce8ff 4%, #162749 32%, #0c162d 100%)"};function mo(r){switch(r){case"penny":return'<circle cx="12" cy="14.5" r="3.6" fill="currentColor"/><circle cx="7" cy="9.5" r="1.8" fill="currentColor"/><circle cx="10.4" cy="7.5" r="1.8" fill="currentColor"/><circle cx="13.8" cy="7.5" r="1.8" fill="currentColor"/><circle cx="17" cy="9.5" r="1.8" fill="currentColor"/>';case"kitchen":return'<ellipse cx="10.5" cy="14.5" rx="6.5" ry="3.2" fill="currentColor"/><line x1="16.5" y1="14" x2="21.5" y2="11.5" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M8 9.5 Q8 6.5 10 6.5 M12.5 9.5 Q12.5 6.5 14.5 6.5" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/>';case"satisfactory":return'<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 4 L12 6.5 M12 17.5 L12 20 M4 12 L6.5 12 M17.5 12 L20 12 M6.3 6.3 L8.2 8.2 M15.8 15.8 L17.7 17.7 M17.7 6.3 L15.8 8.2 M8.2 15.8 L6.3 17.7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';case"sungate":return'<path d="M5 19 C5 8 19 8 19 19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="14" r="2.2" fill="currentColor"/>';case"observatory":return'<path d="M12 3.5 L14.3 9.7 L20.5 12 L14.3 14.3 L12 20.5 L9.7 14.3 L3.5 12 L9.7 9.7 Z" fill="currentColor"/>';case"bell-gio":return'<path d="M7 16 L8.5 9.5 A3.5 3.5 0 0 1 15.5 9.5 L17 16 Z" fill="currentColor"/><line x1="5.5" y1="16" x2="18.5" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor"/>';case"balloons-harry":return'<path d="M12 4.5 C15.5 9.5 17.5 12 17.5 15.5 A5.5 5.5 0 1 1 6.5 15.5 C6.5 12 8.5 9.5 12 4.5 Z" fill="currentColor"/>';case"hearthstone":return'<polygon points="12,3.5 19,12 12,20.5 5,12" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>';case"tennis":return'<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 7.5 Q12 12 7 16.5 M17 7.5 Q12 12 17 16.5" fill="none" stroke="currentColor" stroke-width="1.7"/>';case"hyrax-awawa":return'<ellipse cx="12" cy="12.5" rx="7.5" ry="6" fill="none" stroke="currentColor" stroke-width="2.1"/><polygon points="9,8 10.3,12 11.5,8" fill="currentColor"/><polygon points="12.5,8 13.7,12 15,8" fill="currentColor"/><path d="M19.5 9 L22 7.5 M19.5 12.5 L22.5 12.5 M19.5 16 L22 17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';default:return'<circle cx="12" cy="12" r="3.5" fill="currentColor"/>'}}function z_(){const r=[];for(let t=0;t<8;t++){const e=t*45,i=t===0?"url(#brassGrad)":"url(#mahoganyPeg)";r.push(`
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
  `}class H_{constructor(t,e,n){this.store=e,this.callbacks=n,this.root=t,this.root.innerHTML=`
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

      <!-- SKEUOMORPHIC MAHOGANY & BRASS AIRSHIP HELM CONSOLE -->
      <div class="helm-console" id="helm-console">
        <!-- 1. Brass Engine Telegraph Throttle Lever -->
        <div class="throttle-instrument" id="throttle-instrument" aria-label="Engine Throttle Lever">
          <svg id="throttle-svg" viewBox="0 0 92 132" width="88" height="126">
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
            <rect x="10" y="6" width="72" height="120" rx="16" fill="url(#brassPlate)" stroke="#472e0b" stroke-width="2"/>
            <rect x="15" y="11" width="62" height="110" rx="12" fill="none" stroke="rgba(255,244,205,0.45)" stroke-width="1"/>
            <circle cx="20" cy="16" r="2" fill="#4f330d"/>
            <circle cx="72" cy="16" r="2" fill="#4f330d"/>
            <circle cx="20" cy="116" r="2" fill="#4f330d"/>
            <circle cx="72" cy="116" r="2" fill="#4f330d"/>

            <!-- Engraved Detent Pips (Full, Cruise, Slow, Idle Jewel, Astern) -->
            <g stroke="#3d2708" stroke-width="1.8" stroke-linecap="round" fill="none">
              <!-- Full (y=22) -->
              <path d="M22 25 L26 21 L30 25 M22 20 L26 16 L30 20"/>
              <!-- Cruise (y=43) -->
              <path d="M23 45 L26 42 L29 45"/>
              <!-- Slow (y=65) -->
              <line x1="23" y1="65" x2="30" y2="65"/>
              <!-- Astern (y=112) -->
              <path d="M23 110 L26 114 L29 110"/>
            </g>
            <!-- Neutral / Idle Amber Indicator Jewel (y=88) -->
            <circle id="throttle-idle-jewel" cx="26" cy="88" r="4.2" fill="#ffbe4f" stroke="#472e0b" stroke-width="1.3"/>

            <!-- Dark Mechanical Lever Slot -->
            <rect x="44" y="18" width="12" height="98" rx="6" fill="#1b130e" stroke="#593b10" stroke-width="1.5"/>

            <!-- Movable Turned Mahogany & Brass T-Handle Throttle Lever -->
            <g id="throttle-handle" transform="translate(0, 65)">
              <rect x="47" y="-5" width="6" height="10" rx="2" fill="#ffe099" stroke="#3b2608" stroke-width="1"/>
              <rect x="29" y="-8.5" width="46" height="17" rx="8.5" fill="url(#woodGrip)" stroke="#241007" stroke-width="1.6"/>
              <rect x="45" y="-8.5" width="10" height="17" fill="url(#brassPlate)"/>
              <line x1="35" y1="-3.5" x2="70" y2="-3.5" stroke="rgba(255,215,175,0.35)" stroke-width="1.5" stroke-linecap="round"/>
            </g>
          </svg>
        </div>

        <!-- 2. Turned Mahogany & Brass Ship's Wheel -->
        <div class="wheel-instrument" id="wheel-instrument" aria-label="Ship's Wheel">
          <div class="wheel-rotor" id="wheel-rotor">${z_()}</div>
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
              <svg viewBox="0 0 24 24" id="island-plunger-svg">${mo(null)}</svg>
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
          <svg viewBox="0 0 24 24" id="walk-activity-svg">${mo(null)}</svg>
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
    `,this.cloudVeil=this.root.querySelector("#cloud-veil"),this.compassBtn=this.root.querySelector("#compass-btn"),this.skyBtn=this.root.querySelector("#sky-btn"),this.logbookBtn=this.root.querySelector("#logbook-btn"),this.zenBtn=this.root.querySelector("#zen-btn"),this.compassWrap=this.root.querySelector("#compass-wrap"),this.compassTape=this.root.querySelector("#compass-tape"),this.throttleSvg=this.root.querySelector("#throttle-svg"),this.throttleHandleGroup=this.root.querySelector("#throttle-handle"),this.throttleIdleJewel=this.root.querySelector("#throttle-idle-jewel"),this.wheelWrap=this.root.querySelector("#wheel-instrument"),this.wheelRotor=this.root.querySelector("#wheel-rotor"),this.liftSvg=this.root.querySelector("#lift-svg"),this.liftKnobGroup=this.root.querySelector("#lift-knob"),this.islandPlungerBtn=this.root.querySelector("#island-plunger-btn"),this.camPortholeBtn=this.root.querySelector("#cam-porthole-btn"),this.walkCabinBtn=this.root.querySelector("#walk-cabin-btn"),this.walkIslandBtn=this.root.querySelector("#walk-island-btn"),this.helmConsoleEl=this.root.querySelector("#helm-console"),this.walkDockEl=this.root.querySelector("#walk-dock"),this.returnHelmBtn=this.root.querySelector("#return-helm-btn"),this.walkOrbitBtn=this.root.querySelector("#walk-orbit-btn"),this.walkTransferBtn=this.root.querySelector("#walk-transfer-btn"),this.walkActivityBtn=this.root.querySelector("#walk-activity-btn"),this.kitchenModal=new O_(this.root,this.store,{onSizzleSound:()=>this.callbacks.onKitchenSizzleSound(),onPlateSound:()=>this.callbacks.onKitchenPlateSound(),onDishCompletedIn3D:()=>this.callbacks.onKitchenDishCompletedIn3D(),onModalStateChange:()=>this.syncBackgroundInert()}),this.skyPopover=this.root.querySelector("#sky-popover"),this.muteToggleBtn=this.root.querySelector("#mute-toggle-btn"),this.volumeSlider=this.root.querySelector("#volume-slider"),this.logbookBackdrop=this.root.querySelector("#logbook-backdrop"),this.paletteContainer=this.root.querySelector("#palette-grid"),this.dishesShelf=this.root.querySelector("#dishes-shelf"),this.stampsContainer=this.root.querySelector("#stamps-list"),this.buildSkyMoodOrbs(),this.bindUiEvents(),this.bindSkeuomorphicInstruments(),this.syncFromStore(),this.store.subscribe(()=>this.syncFromStore())}root;cloudVeil;compassBtn;skyBtn;logbookBtn;zenBtn;compassWrap;compassTape;throttleSvg;throttleHandleGroup;throttleIdleJewel;wheelWrap;wheelRotor;liftSvg;liftKnobGroup;islandPlungerBtn;camPortholeBtn;walkCabinBtn;walkIslandBtn;helmConsoleEl;walkDockEl;returnHelmBtn;walkOrbitBtn;walkTransferBtn;walkActivityBtn;kitchenModal;skyPopover;moodOrbButtons=new Map;muteToggleBtn;volumeSlider;logbookBackdrop;paletteContainer;dishesShelf;stampsContainer;activeInteractiveHaven=null;lastShownActivityKind=null;wheelDragging=!1;lastWheelPointerAngle=0;wheelAngleDeg=0;liftDragging=!1;liftDragValue=0;buildSkyMoodOrbs(){const t=this.root.querySelector("#mood-grid");for(const e of vr){const n=document.createElement("button");n.className="sky-orb-btn",n.style.background=B_[e.id],n.setAttribute("aria-label",e.id),n.addEventListener("click",()=>{this.callbacks.onSelectSkyMood(e.id)}),t.appendChild(n),this.moodOrbButtons.set(e.id,n)}}bindSkeuomorphicInstruments(){let t=!1;const e=u=>{const d=this.throttleSvg.getBoundingClientRect(),f=(u-d.top)/Math.max(d.height,1)*132;let m;Math.abs(f-88)<6.5?m=0:f<88?m=Rt((88-f)/66,0,1):m=-Rt((f-88)/26*.38,0,.38),this.callbacks.onSetThrottleDirect(m)},n=this.root.querySelector("#throttle-instrument");n.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),t=!0,n.setPointerCapture?.(u.pointerId),e(u.clientY)}),n.addEventListener("pointermove",u=>{t&&e(u.clientY)});const i=()=>{t=!1};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("wheel",u=>{u.preventDefault(),u.stopPropagation(),this.callbacks.onSetThrottleDirect((this.lastRenderedThrottle??.34)-u.deltaY*.0015)},{passive:!1});const s=(u,d)=>{const f=this.wheelWrap.getBoundingClientRect(),m=f.left+f.width*.5,_=f.top+f.height*.5;return Math.atan2(d-_,u-m)};this.wheelWrap.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.wheelDragging=!0,this.lastWheelPointerAngle=s(u.clientX,u.clientY),this.wheelWrap.setPointerCapture?.(u.pointerId)}),this.wheelWrap.addEventListener("pointermove",u=>{if(!this.wheelDragging)return;const d=s(u.clientX,u.clientY);let f=d-this.lastWheelPointerAngle;f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),this.lastWheelPointerAngle=d,this.wheelAngleDeg=Rt(this.wheelAngleDeg+Gn.radToDeg(f),-125,125),this.callbacks.onWheelSteerChannel(Rt(-this.wheelAngleDeg/95,-1,1))});const o=()=>{this.wheelDragging=!1,this.callbacks.onWheelSteerChannel(0)};this.wheelWrap.addEventListener("pointerup",o),this.wheelWrap.addEventListener("pointercancel",o),this.wheelWrap.addEventListener("lostpointercapture",o);const a=this.root.querySelector("#lift-instrument"),l=u=>{const d=this.liftSvg.getBoundingClientRect(),f=(u-d.top)/Math.max(d.height,1)*132;this.liftDragValue=Rt((66-f)/36,-1,1),this.callbacks.onLeverLiftChannel(this.liftDragValue)};a.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.liftDragging=!0,a.setPointerCapture?.(u.pointerId),l(u.clientY)}),a.addEventListener("pointermove",u=>{this.liftDragging&&l(u.clientY)});const c=()=>{this.liftDragging=!1,this.liftDragValue=0,this.callbacks.onLeverLiftChannel(0)};a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),a.addEventListener("lostpointercapture",c);const h=()=>{this.activeInteractiveHaven&&this.callbacks.onTriggerIslandActivity(this.activeInteractiveHaven)};this.islandPlungerBtn.addEventListener("click",h),this.walkActivityBtn.addEventListener("click",h)}lastRenderedThrottle=.34;bindUiEvents(){this.compassBtn.addEventListener("click",()=>{this.store.setCompassVisible(!this.store.getState().compassVisible)}),this.skyBtn.addEventListener("click",()=>{const t=this.skyPopover.classList.contains("hidden");this.skyPopover.classList.toggle("hidden",!t),this.skyBtn.classList.toggle("active",t)}),this.logbookBtn.addEventListener("click",()=>{this.toggleLogbook()}),this.root.querySelector("#close-logbook-btn").addEventListener("click",()=>{this.toggleLogbook(!1)}),this.logbookBackdrop.addEventListener("click",t=>{t.target===this.logbookBackdrop&&this.toggleLogbook(!1)}),this.zenBtn.addEventListener("click",()=>{this.store.setZenMode(!this.store.getState().zenMode)}),this.camPortholeBtn.addEventListener("click",()=>{const t=this.callbacks.onToggleCamera();this.updateCameraLabel(t)}),this.walkCabinBtn.addEventListener("click",()=>{const t=this.callbacks.onToggleWalkCabin();this.updateCameraLabel(t)}),this.walkIslandBtn.addEventListener("click",()=>{const t=this.callbacks.onToggleWalkIsland();this.updateCameraLabel(t)}),this.returnHelmBtn.addEventListener("click",()=>{const t=this.callbacks.onToggleCamera();this.updateCameraLabel(t)}),this.walkOrbitBtn.addEventListener("click",()=>{const t=this.callbacks.onReturnToChaseCamera();this.updateCameraLabel(t)}),this.walkTransferBtn.addEventListener("click",()=>{const t=this.callbacks.onToggleWalkIsland();this.updateCameraLabel(t)}),this.muteToggleBtn.addEventListener("click",()=>{this.store.setSoundEnabled(!this.store.getState().soundEnabled)}),this.volumeSlider.addEventListener("input",()=>{this.store.setSoundVolume(Number(this.volumeSlider.value)/100)})}syncBackgroundInert(){const t=this.isAnyOverlayOpen();this.helmConsoleEl.inert=t,this.walkDockEl.inert=t;const e=this.root.querySelector(".top-medallions");e&&(e.inert=t)}openKitchenModal(){document.activeElement?.blur?.(),this.toggleLogbook(!1),this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),this.kitchenModal.open(),this.syncBackgroundInert()}isKitchenOpen(){return this.kitchenModal.isOpen()}isLogbookOpen(){return!this.logbookBackdrop.classList.contains("hidden")}isAnyOverlayOpen(){return this.isKitchenOpen()||this.isLogbookOpen()}closeActiveOverlay(){return this.isKitchenOpen()?(this.kitchenModal.close(),!0):this.isLogbookOpen()?(this.toggleLogbook(!1),!0):this.skyPopover.classList.contains("hidden")?!1:(this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),!0)}currentCameraMode="chase";updateCameraLabel(t){this.currentCameraMode=t;const e=t==="walk-cabin"||t==="walk-island";this.camPortholeBtn.classList.toggle("active",t==="gondola"),this.walkCabinBtn.classList.toggle("active",t==="walk-cabin"),this.helmConsoleEl.classList.toggle("tucked",e),this.walkDockEl.classList.toggle("hidden",!e);const n=this.walkTransferBtn.querySelector("#walk-transfer-svg");n&&(t==="walk-island"?n.innerHTML='<path d="M5 14 L19 14 L17.5 18.5 L6.5 18.5 Z" fill="currentColor"/><ellipse cx="12" cy="8.5" rx="6.5" ry="3.2" fill="currentColor" opacity="0.85"/>':n.innerHTML='<ellipse cx="12" cy="17" rx="7.5" ry="2.8" fill="currentColor" opacity="0.85"/><path d="M8 15 L12 8.5 L16 15 Z" fill="currentColor"/>')}toggleLogbook(t){const e=this.logbookBackdrop.classList.contains("hidden"),n=t!==void 0?t:e;n&&document.activeElement?.blur?.(),this.logbookBackdrop.classList.toggle("hidden",!n),this.logbookBtn.classList.toggle("active",n),n&&(this.skyPopover.classList.add("hidden"),this.skyBtn.classList.remove("active"),this.renderLogbookContents()),this.syncBackgroundInert()}syncFromStore(){const t=this.store.getState();this.root.classList.toggle("zen-active",t.zenMode),this.zenBtn.classList.toggle("active",t.zenMode),this.compassWrap.classList.toggle("hidden",!t.compassVisible),this.compassBtn.classList.toggle("active",t.compassVisible),this.muteToggleBtn.classList.toggle("active",t.soundEnabled),this.muteToggleBtn.innerHTML=t.soundEnabled?'<svg viewBox="0 0 24 24"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17 8.5 Q20 12 17 15.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17 9.5 L21 14.5 M21 9.5 L17 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',this.volumeSlider.value=String(Math.round(t.soundVolume*100));for(const[e,n]of this.moodOrbButtons)n.classList.toggle("active",e===t.skyMood);this.logbookBackdrop.classList.contains("hidden")||this.renderLogbookContents()}renderLogbookContents(){const t=this.store.getState(),e=this.store.getStampCount();this.paletteContainer.innerHTML="";for(const i of An){const s=e>=i.unlockStamps,o=t.paletteId===i.id,a=document.createElement("button");a.className=`swatch-disc-btn${o?" active":""}${s?"":" locked"}`,a.style.background=i.swatchCss,a.setAttribute("aria-label",i.id),s&&a.addEventListener("click",()=>{this.callbacks.onSelectPalette(i.id)}),this.paletteContainer.appendChild(a)}const n=t.cookedDishes.filter(i=>!!(i&&Array.isArray(i.colors)&&i.colors.length>0));n.length>0?this.dishesShelf.innerHTML=n.map(i=>`<div class="mini-plate-badge">${uh(i.colors,i.stars)}</div>`).join(""):this.dishesShelf.innerHTML="",this.stampsContainer.innerHTML="";for(const i of wn){const s=!!t.visitedHavens[i.id],o=t.pinnedHavenId===i.id,a=document.createElement("div");a.className=`visual-stamp-tile${s?" stamped":""}`,s&&(a.style.borderColor=i.accentHex);const l=s?i.accentHex:"rgba(242, 205, 125, 0.24)";a.innerHTML=`
        <svg class="stamp-art" viewBox="0 0 64 64" style="color: ${l}" aria-hidden="true">
          ${i.stampSvgPaths}
        </svg>
        <button class="stamp-pin-corner${o?" pinned":""}" aria-label="Pin Compass Bearing">
          <svg viewBox="0 0 24 24" width="14" height="14">
            <polygon points="12,3 14.5,9.5 21,12 14.5,14.5 12,21 9.5,14.5 3,12 9.5,9.5" fill="currentColor"/>
          </svg>
        </button>
      `,a.querySelector(".stamp-pin-corner").addEventListener("click",()=>{this.store.setPinnedHaven(o?null:i.id)}),this.stampsContainer.appendChild(a)}}updateFrame(t,e,n,i,s){this.cloudVeil.style.opacity=(i*.62).toFixed(3),this.lastRenderedThrottle=e.throttle;const o=e.throttle,a=o>=0?88-o*66:88+-o/.38*26;this.throttleHandleGroup.setAttribute("transform",`translate(0, ${a.toFixed(1)})`);const l=Math.abs(o)<.04;if(this.throttleIdleJewel.setAttribute("fill",l?"#ffd970":"#63481f"),!this.wheelDragging){const m=-n.steer*95;this.wheelAngleDeg=ae(this.wheelAngleDeg,m,7.5,t)}this.wheelRotor.style.transform=`rotate(${this.wheelAngleDeg.toFixed(2)}deg)`;const h=66-(this.liftDragging?this.liftDragValue:n.lift)*36;this.liftKnobGroup.setAttribute("transform",`translate(32, ${h.toFixed(1)})`),this.activeInteractiveHaven=s;const u=s?.activityKind??null,d=s!==null;if(this.islandPlungerBtn.classList.toggle("lit",d),this.walkActivityBtn.classList.toggle("lit",d),this.walkIslandBtn.classList.toggle("hidden",!d),this.walkTransferBtn.classList.toggle("hidden",!d&&this.currentCameraMode!=="walk-island"),u!==this.lastShownActivityKind){this.lastShownActivityKind=u;const m=mo(u),_=this.islandPlungerBtn.querySelector("#island-plunger-svg");_&&(_.innerHTML=m);const g=this.walkActivityBtn.querySelector("#walk-activity-svg");g&&(g.innerHTML=m)}const f=this.store.getState();f.compassVisible&&!f.zenMode&&this.renderCompass(e.position,e.getHeadingDegrees())}renderCompass(t,e){const n=this.store.getState(),i=72;let s='<div class="compass-center-needle"></div>';for(const o of[0,45,90,135,180,225,270,315]){const a=(o-e+540)%360-180;if(Math.abs(a)<=i){const l=50+a/i*46;o===0?s+=`<svg class="compass-tick north" style="left: ${l.toFixed(1)}%" viewBox="0 0 12 12"><polygon points="6,0 8,4.5 12,6 8,7.5 6,12 4,7.5 0,6 4,4.5" fill="#ffd86b"/></svg>`:s+=`<span class="compass-tick" style="left: ${l.toFixed(1)}%"></span>`}}for(const o of wn){const{dx:a,dz:l,dist:c}=Ze(t.x,t.z,o.x,o.z),u=((Gn.radToDeg(Math.atan2(a,-l))%360+360)%360-e+540)%360-180,d=!!n.visitedHavens[o.id],f=n.pinnedHavenId===o.id;if(!(!f&&c>2400)){if(Math.abs(u)<=i){const m=50+u/i*46,_=d||f?`background: ${o.accentHex};`:"";s+=`<span class="compass-gem ${f?"pinned":d?"":"unvisited"}" style="left: ${m.toFixed(1)}%; ${_}"></span>`}else if(f){const m=u<0?5:95;s+=`<span class="compass-gem pinned" style="left: ${m}%; background: ${o.accentHex};"></span>`}}}this.compassTape.innerHTML=s}}const G_=[{id:"trade-north",centerX:220,centerZ:-860,altitude:245,points:[new R(-220,-12,110),new R(-75,8,30),new R(85,14,-40),new R(235,-4,-120)]},{id:"amber-stream",centerX:1120,centerZ:-210,altitude:280,points:[new R(-190,-15,-150),new R(-50,10,-40),new R(70,18,65),new R(210,0,175)]},{id:"high-jet",centerX:-620,centerZ:-1320,altitude:390,points:[new R(220,-18,-90),new R(60,12,-20),new R(-90,22,45),new R(-240,6,115)]},{id:"southern-swell",centerX:480,centerZ:1180,altitude:225,points:[new R(215,-8,120),new R(65,10,45),new R(-85,6,-35),new R(-230,-10,-110)]},{id:"westward-drift",centerX:-1280,centerZ:340,altitude:265,points:[new R(140,-10,210),new R(35,14,70),new R(-45,12,-75),new R(-150,-6,-215)]},{id:"lantern-breeze",centerX:-540,centerZ:1580,altitude:205,points:[new R(-210,-6,-95),new R(-65,9,-20),new R(80,11,40),new R(220,-5,105)]}];function gc(r,t=48,e=7.5){const n=[],i=[],s=[],o=new R(0,1,0),a=new R;for(let c=0;c<=t;c++){const h=c/t,u=r.getPoint(h),d=r.getTangent(h).normalize();a.crossVectors(d,o).normalize();const f=Math.sin(h*Math.PI),m=e*(.2+.8*f);if(n.push(u.x-a.x*m,u.y-a.y*m,u.z-a.z*m,u.x+a.x*m,u.y+a.y*m,u.z+a.z*m),i.push(h,0,h,1),c<t){const _=c*2;s.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new Ee;return l.setAttribute("position",new Me(n,3)),l.setAttribute("uv",new Me(i,2)),l.setIndex(s),l.computeVertexNormals(),l}class V_{group=new Te;tracks=[];ribbonMaterial;scratchDir=new R;constructor(){this.ribbonMaterial=new Ue({transparent:!0,depthWrite:!1,side:ze,blending:hr,uniforms:{uTime:{value:0},uColor:{value:new dt(16774624)}},vertexShader:`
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
      `});for(const t of G_){const e=new El(t.points),n=new Te,i=gc(e,52,6.5),s=new ve(i,this.ribbonMaterial);n.add(s);const o=t.points.map((u,d)=>u.clone().add(new R((d%2===0?1:-1)*5,5.5,4))),a=new El(o),l=new ve(gc(a,44,3.4),this.ribbonMaterial);n.add(l);const c=26,h=[];for(let u=0;u<=c;u++){const d=u/c;h.push({localPos:e.getPoint(d),tangent:e.getTangent(d).normalize()})}this.group.add(n),this.tracks.push({id:t.id,centerX:t.centerX,centerZ:t.centerZ,altitude:t.altitude,group:n,samples:h})}}sampleAt(t){let i=0,s=null;this.scratchDir.set(0,0,0);for(const o of this.tracks){const{dx:a,dz:l,distSq:c}=Ze(t.x,t.z,o.centerX,o.centerZ);if(c>360*360||Math.abs(t.y-o.altitude)>65)continue;const h=t.x+a,u=t.z+l;for(const d of o.samples){const f=h+d.localPos.x-t.x,m=o.altitude+d.localPos.y-t.y,_=u+d.localPos.z-t.z,g=f*f+m*m*1.6+_*_;if(g<1764){const p=Rt(1-Math.sqrt(g)/42,0,1);p>i&&(i=p,s=o.id,this.scratchDir.copy(d.tangent))}}}return{inBreeze:i>.08,breezeId:s,strength:i,direction:this.scratchDir.clone()}}update(t,e,n){this.ribbonMaterial.uniforms.uTime.value=n,this.ribbonMaterial.uniforms.uColor.value.copy(t.cloudRim).lerp(new dt(16777215),.45);for(const i of this.tracks){const{dx:s,dz:o}=Ze(e.x,e.z,i.centerX,i.centerZ);i.group.position.set(e.x+s,i.altitude,e.z+o)}}}function dh(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nr(r,t){let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)*1274126177,((e^e>>>16)>>>0)/4294967296}function W_(r,t){const e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s),l=nr(e,n),c=nr(e+1,n),h=nr(e,n+1),u=nr(e+1,n+1),d=l+(c-l)*o,f=h+(u-h)*o;return d+(f-d)*a}function _c(r,t,e=4){let n=0,i=.5,s=1,o=0;for(let a=0;a<e;a++)n+=i*W_(r*s,t*s),o+=i,i*=.5,s*=2.03;return n/o}function X_(){if(typeof document>"u")return new ya(new Uint8Array([255,255,255,255]),1,1);const r=128,t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d");if(e){e.clearRect(0,0,r,r);const i=[{cx:.5,cy:.52,r:.46,a:.55},{cx:.37,cy:.55,r:.32,a:.35},{cx:.64,cy:.54,r:.33,a:.35},{cx:.48,cy:.39,r:.31,a:.35}];for(const s of i){const o=s.cx*r,a=s.cy*r,l=s.r*r,c=e.createRadialGradient(o,a,l*.08,o,a,l);c.addColorStop(0,`rgba(255, 255, 255, ${s.a})`),c.addColorStop(.55,`rgba(255, 255, 255, ${s.a*.45})`),c.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=c,e.fillRect(0,0,r,r)}}const n=new od(t);return n.needsUpdate=!0,n}class Y_{group=new Te;clusters=[];cumulusMaterial;wispMaterial;windSpeedX=2.6;windSpeedZ=1.35;constructor(t,e=42077){const n=dh(e),i=[],s=(v,M,x,C)=>{for(const T of t){const{dist:A}=Ze(v,x,T.x,T.z),L=Math.abs(M-T.y);if(A<T.radius+C&&L<115)return!0}return!1},o=175;let a=0;for(;this.clusters.filter(v=>v.layer==="cumulus").length<o&&a<900;){a++;const v=(n()-.5)*zn,M=(n()-.5)*zn;if(_c((v+4e3)*8e-4,(M+4e3)*8e-4,3)<.34&&n()<.72)continue;const C=165+Math.pow(n(),1.15)*255,T=.78+n()*.85,A=82*T;if(s(v,C,M,A*.72))continue;this.clusters.push({x:v,y:C+18*T,z:M,radius:A,height:46*T,layer:"cumulus"});const L=10+Math.floor(n()*8),w=n()*Math.PI*2,y=Math.cos(w),P=Math.sin(w);for(let V=0;V<L;V++){const F=V/L;let Y,q,X,B,O,et;if(F<.5){const Z=(n()-.5)*105*T,$=(n()-.5)*58*T;Y=Z*y-$*P,q=Z*P+$*y,X=(n()-.3)*10*T,B=(28+n()*24)*T,O=(15+n()*11)*T,et=(26+n()*22)*T}else if(F<.82){const Z=(n()-.5)*72*T,$=(n()-.5)*40*T;Y=Z*y-$*P,q=Z*P+$*y,X=(12+n()*18)*T;const lt=(22+n()*19)*T;B=lt*(.95+n()*.25),O=lt*(.8+n()*.25),et=lt*(.95+n()*.25)}else{const Z=(n()-.5)*38*T,$=(n()-.5)*24*T;Y=Z*y-$*P,q=Z*P+$*y,X=(24+n()*22)*T;const lt=(18+n()*16)*T;B=lt,O=lt*(.92+n()*.2),et=lt}const U=Rt((X+12*T)/(52*T),0,1);i.push({x:Wn(v+Y),y:C+X,z:Wn(M+q),sx:B,sy:O,sz:et,rotY:n()*Math.PI*2,height01:U,seed:n(),layer01:1})}}const l=220;for(let v=0;v<l;v++){const M=(n()-.5)*zn,x=(n()-.5)*zn;if(_c((M-1900)*.001,(x+2300)*.001,3)<.24)continue;const T=50+n()*44,A=1+n()*.85;this.clusters.push({x:M,y:T+10,z:x,radius:105*A,height:30*A,layer:"sea"});const L=6+Math.floor(n()*5);for(let w=0;w<L;w++){const y=n()*Math.PI*2,P=Math.sqrt(n())*78*A,V=(1-P/(90*A))*16*A+(n()-.5)*8,F=(36+n()*30)*A,Y=Rt((V+8)/(30*A),.05,.92);i.push({x:Wn(M+Math.cos(y)*P),y:T+V,z:Wn(x+Math.sin(y)*P),sx:F*(1.1+n()*.35),sy:F*(.42+n()*.18),sz:F*(1.1+n()*.35),rotY:n()*Math.PI*2,height01:Y,seed:n(),layer01:0})}}const c=new Aa(1,3),h=new Float32Array(i.length*4);for(let v=0;v<i.length;v++)h[v*4]=i[v].height01,h[v*4+1]=i[v].seed,h[v*4+2]=i[v].layer01,h[v*4+3]=Math.max(i[v].sx,i[v].sy,i[v].sz);c.setAttribute("aPuffMeta",new mr(h,4)),this.cumulusMaterial=new Ue({uniforms:{uTime:{value:0},uWrapAnchor:{value:new R},uWindOffset:{value:new It},uSunDir:{value:new R(.4,.3,-.8).normalize()},uCloudLit:{value:new dt(16771532)},uCloudShadow:{value:new dt(9147832)},uCloudRim:{value:new dt(16760696)},uFogColor:{value:new dt(16037503)}},vertexShader:`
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
          vec2 deltaXZ = mod(driftedXZ - uWrapAnchor.xz + ${sc.toFixed(1)}, ${zn.toFixed(1)}) - ${sc.toFixed(1)};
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
      `});const u=new qc(c,this.cumulusMaterial,i.length),d=new re;for(let v=0;v<i.length;v++){const M=i[v];d.position.set(M.x,M.y,M.z),d.rotation.set(0,M.rotY,0),d.scale.set(M.sx,M.sy,M.sz),d.updateMatrix(),u.setMatrixAt(v,d.matrix)}u.instanceMatrix.needsUpdate=!0,u.frustumCulled=!1,this.group.add(u);const f=260,m=new Float32Array(f*3),_=new Float32Array(f*2);for(let v=0;v<f;v++)m[v*3]=(n()-.5)*420,m[v*3+1]=(n()-.5)*180,m[v*3+2]=(n()-.5)*420,_[v*2]=16+n()*34,_[v*2+1]=n();const g=new Ee;g.setAttribute("position",new ue(m,3)),g.setAttribute("aWispMeta",new ue(_,2)),this.wispMaterial=new Ue({transparent:!0,depthWrite:!1,uniforms:{uAnchor:{value:new R},uWindOffset:{value:new It},uColor:{value:new dt(16774372)},uCloudImmersion:{value:0},uPixelRatio:{value:1},uTex:{value:X_()}},vertexShader:`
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
      `});const p=new wa(g,this.wispMaterial);p.frustumCulled=!1,p.renderOrder=15,this.group.add(p)}getWindOffset(t,e=new It){return e.set(t*this.windSpeedX,t*this.windSpeedZ)}sampleCloudDensity(t,e){const n=e*this.windSpeedX,i=e*this.windSpeedZ;let s=0;for(let o=0;o<this.clusters.length;o++){const a=this.clusters[o],l=Math.abs(t.y-a.y);if(l>a.height*1.15)continue;const c=a.layer==="cumulus"?1:.55,h=a.x+n*c,u=a.z+i*c,{distSq:d}=Ze(t.x,t.z,h,u),f=a.radius*.92;if(d>f*f)continue;const m=1-Math.sqrt(d)/f,_=1-l/(a.height*1.15),g=Rt(m*_*2.1,0,1);if(g>s&&(s=g,s>=.98))break}return s}update(t,e,n,i,s){const o=this.cumulusMaterial.uniforms.uWindOffset.value;this.getWindOffset(n,o),this.cumulusMaterial.uniforms.uTime.value=n,this.cumulusMaterial.uniforms.uWrapAnchor.value.copy(e),this.cumulusMaterial.uniforms.uSunDir.value.copy(t.sunDirection),this.cumulusMaterial.uniforms.uCloudLit.value.copy(t.cloudLit),this.cumulusMaterial.uniforms.uCloudShadow.value.copy(t.cloudShadow),this.cumulusMaterial.uniforms.uCloudRim.value.copy(t.cloudRim),this.cumulusMaterial.uniforms.uFogColor.value.copy(t.horizon),this.wispMaterial.uniforms.uAnchor.value.copy(e),this.wispMaterial.uniforms.uWindOffset.value.copy(o),this.wispMaterial.uniforms.uColor.value.copy(t.cloudLit).lerp(t.horizon,.25),this.wispMaterial.uniforms.uCloudImmersion.value=i,this.wispMaterial.uniforms.uPixelRatio.value=Math.min(s,2)}}class q_{group=new Te;domeMaterial;starMaterial;cirrusMaterial;cirrusMesh;constructor(){const t=new Ca(3600,48,32);this.domeMaterial=new Ue({side:Le,depthWrite:!1,uniforms:{uZenith:{value:new dt(3892121)},uMidSky:{value:new dt(9084347)},uHorizon:{value:new dt(16037503)},uLowerHaze:{value:new dt(15051394)},uSunColor:{value:new dt(16766095)},uSunGlow:{value:new dt(16093016)},uSunDir:{value:new R(.5,.2,-.8).normalize()},uMoonOpacity:{value:0}},vertexShader:`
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
      `});const e=new ve(t,this.domeMaterial);e.renderOrder=-100,e.frustumCulled=!1,this.group.add(e);const n=dh(90421),i=1100,s=new Float32Array(i*3),o=new Float32Array(i*2);for(let h=0;h<i;h++){const u=n()*Math.PI*2,d=.04+n()*.96,f=Math.sqrt(Math.max(0,1-d*d)),m=3300;s[h*3]=m*f*Math.cos(u),s[h*3+1]=m*d,s[h*3+2]=m*f*Math.sin(u),o[h*2]=1.2+Math.pow(n(),2.4)*2.8,o[h*2+1]=n()*Math.PI*2}const a=new Ee;a.setAttribute("position",new ue(s,3)),a.setAttribute("aStarMeta",new ue(o,2)),this.starMaterial=new Ue({transparent:!0,depthWrite:!1,blending:hr,uniforms:{uOpacity:{value:0},uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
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
      `});const l=new wa(a,this.starMaterial);l.renderOrder=-95,l.frustumCulled=!1,this.group.add(l);const c=new Ms(5400,5400,1,1);c.rotateX(Math.PI*.5),this.cirrusMaterial=new Ue({transparent:!0,depthWrite:!1,side:ze,uniforms:{uColor:{value:new dt(16773596)},uTime:{value:0},uCameraXZ:{value:new It}},vertexShader:`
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
      `}),this.cirrusMesh=new ve(c,this.cirrusMaterial),this.cirrusMesh.position.y=740,this.cirrusMesh.renderOrder=-80,this.cirrusMesh.frustumCulled=!1,this.group.add(this.cirrusMesh)}update(t,e,n,i){this.group.position.set(e.x,0,e.z),this.group.children[0].position.y=e.y,this.group.children[1].position.y=e.y,this.cirrusMesh.position.y=920,this.domeMaterial.uniforms.uZenith.value.copy(t.zenith),this.domeMaterial.uniforms.uMidSky.value.copy(t.midSky),this.domeMaterial.uniforms.uHorizon.value.copy(t.horizon),this.domeMaterial.uniforms.uLowerHaze.value.copy(t.lowerHaze),this.domeMaterial.uniforms.uSunColor.value.copy(t.sunColor),this.domeMaterial.uniforms.uSunGlow.value.copy(t.sunGlow),this.domeMaterial.uniforms.uSunDir.value.copy(t.sunDirection),this.domeMaterial.uniforms.uMoonOpacity.value=t.moonOpacity,this.starMaterial.uniforms.uOpacity.value=t.starOpacity,this.starMaterial.uniforms.uTime.value=n,this.starMaterial.uniforms.uPixelRatio.value=Math.min(i,2),this.cirrusMaterial.uniforms.uColor.value.copy(t.cloudRim),this.cirrusMaterial.uniforms.uTime.value=n,this.cirrusMaterial.uniforms.uCameraXZ.value.set(e.x,e.z)}}async function K_(){const r=document.getElementById("sky-canvas"),t=document.getElementById("ui-root");if(!r||!t)return;const e=new I_,n=new x_;n.setPreferences(e.getState().soundEnabled,e.getState().soundVolume);const i=new E0({canvas:r,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight),i.toneMapping=yc,i.toneMappingExposure=1.06;const s=new ju,o=new va(16037503,46e-5);s.fog=o;const a=new Pe(55,window.innerWidth/window.innerHeight,.6,5200),l=new Sd(13094886,14064244,1.05);s.add(l);const c=new eh(16766095,1.5);s.add(c);const h=new q_;s.add(h.group);const u=R_();pc(.61,u),h.update(u,a.position,0,i.getPixelRatio()),i.render(s,a);const d=new v_;await d.preloadAll();const f=new U_(d);s.add(f.group);const m=new Y_(f.exclusions);s.add(m.group);const _=new V_;s.add(_.group);const g=new L0(oo(e.getState().paletteId),d);s.add(g.group);const p=new D0;p.syncObject3D(g.group);const v=new A_(a,r),M=v.walkController;let x=.61,C=.61;const T=U=>{switch(n.unlockFromGesture(),U){case"harry-chirp":n.playHarryChirp();break;case"harry-crunch-purr":n.playHarryCrunchAndPurr();break;case"gio-purr-rub":n.playGioPurrRub();break;case"gio-snub-dry":n.playGioSnubDryFood();break;case"gio-wet-can-pop":n.playWetCanPopOpen();break;case"gio-wet-feast":n.playGioFeastPurr();break}},A=U=>{if(n.unlockFromGesture(),U.activityKind==="kitchen"){p.setTelegraphNotch("idle"),M.clearClickWalkTarget(),f.triggerHavenActivity(U.id),y.openKitchenModal();return}const Z=v.mode==="walk-island"&&M.activeIslandId===U.id,$=f.triggerHavenActivity(U.id,Z,T);if(!(!$||$.catBehaviorHandledSound))switch(U.activityKind){case"penny":n.playPennyCuddleOrChomp(!!$.pennyChomped);break;case"satisfactory":n.playSatisfactoryOverclock();break;case"sungate":case"observatory":n.playBreezeShimmer();break;case"bell-gio":n.playBellweatherGong();break;case"balloons-harry":n.playBalloonBurnerWhoosh();break;case"hearthstone":n.playLegendarySlam();break;case"tennis":n.playTennisVolley();break;case"hyrax-awawa":n.playHyraxAwawaSwarm();break}},L=()=>{if(n.unlockFromGesture(),v.mode==="walk-cabin")return v.setMode("gondola");const U=v.mode==="walk-island"?"aft-deck":"nose";return v.setMode("walk-cabin",U)},w=()=>{if(n.unlockFromGesture(),v.mode==="walk-island")return v.setMode("walk-cabin","aft-deck");const U=f.getNearestInteractiveHaven(p.position);if(!U)return v.mode;f.update(.016,0,u,p.position);const Z=f.getHavenGroup(U.id);return!Z||!M.enterIsland(U.id,Z,f.getHavenLandingPreset(U.id),f.getHavenCollider(U.id))?v.mode:(p.setTelegraphNotch("idle"),p.forwardSpeed*=.15,v.setMode("walk-island"))},y=new H_(t,e,{onSetThrottleDirect:U=>{n.unlockFromGesture(),v.mode!=="walk-island"&&(p.throttle=Rt(U,-.38,1))},onWheelSteerChannel:U=>P.setHelmChannel("steer",U),onLeverLiftChannel:U=>P.setHelmChannel("lift",U),onTriggerIslandActivity:U=>A(U),onToggleCamera:()=>v.toggleMode(),onToggleWalkCabin:()=>L(),onToggleWalkIsland:()=>w(),onReturnToChaseCamera:()=>v.setMode("chase"),onSelectSkyMood:U=>{e.setSkyMood(U)},onSelectPalette:U=>{e.setPaletteId(U)&&g.setPalette(oo(U))},onKitchenSizzleSound:()=>n.playKitchenBaste(),onKitchenPlateSound:()=>n.playKitchenPlated(),onKitchenDishCompletedIn3D:()=>{f.triggerHavenActivity("kettle-teahouse")}}),P=new C_({isWalkingMode:()=>v.isWalking(),isAshoreMode:()=>v.mode==="walk-island",isKitchenOpen:()=>y.isKitchenOpen(),isLogbookOpen:()=>y.isLogbookOpen(),onEscape:()=>y.closeActiveOverlay(),onSelectNotch:U=>{v.mode!=="walk-island"&&p.setTelegraphNotch(U)},onTriggerIslandActivity:()=>{if(y.isAnyOverlayOpen())return;if(v.mode==="walk-island"&&M.activeIslandId){const Z=wn.find($=>$.id===M.activeIslandId);if(Z){A(Z);return}}const U=f.getNearestInteractiveHaven(p.position);U&&A(U)},onToggleCamera:()=>{const U=v.toggleMode();y.updateCameraLabel(U)},onToggleWalkCabin:()=>{const U=L();y.updateCameraLabel(U)},onToggleWalkIsland:()=>{const U=w();y.updateCameraLabel(U)},onRecenterCamera:()=>v.recenterBehindBow(),onToggleCompass:()=>e.setCompassVisible(!e.getState().compassVisible),onToggleLogbook:()=>{M.clearClickWalkTarget(),y.toggleLogbook()},onToggleZen:()=>e.setZenMode(!e.getState().zenMode),onToggleMute:()=>e.setSoundEnabled(!e.getState().soundEnabled),onFirstGesture:()=>n.unlockFromGesture(),onGamepadLook:(U,Z)=>v.nudgeLook(U,Z)}),V=new Gd,F=new It;r.addEventListener("pointerdown",U=>{F.set(U.clientX,U.clientY)}),r.addEventListener("pointerup",U=>{if(y.isAnyOverlayOpen()||Math.hypot(U.clientX-F.x,U.clientY-F.y)>7)return;const Z=r.getBoundingClientRect(),$=new It((U.clientX-Z.left)/Z.width*2-1,-((U.clientY-Z.top)/Z.height)*2+1);if(V.setFromCamera($,a),v.mode==="walk-cabin"){const J=g.raycastGondolaInteraction(V);if(J?.kind==="helm"){const rt=v.setMode("gondola");y.updateCameraLabel(rt);return}if(J?.kind==="floor"){M.setClickWalkTargetWorld(J.point,g.group,null);return}}if(v.mode==="walk-island"){const J=g.raycastGondolaInteraction(V);if(J){const rt=f.getNearestOpaqueHitDistance(V);if(J.distance<rt){const it=v.setMode("walk-cabin","aft-deck");y.updateCameraLabel(it);return}}}const lt=v.mode==="walk-island"?M.activeIslandId:null,G=f.raycastDetailedInteraction(V,lt,T);G&&(G.kind==="haven-activity"?A(G.haven):G.kind==="landmark-only"?(n.unlockFromGesture(),G.havenId==="bellweather-spire"?n.playBellweatherGong():G.havenId==="festival-mooring"?n.playBalloonBurnerWhoosh():G.havenId==="nimbus-lighthouse"&&n.playBreezeShimmer()):G.kind==="walk-ground"&&lt&&M.setClickWalkTargetWorld(G.point,g.group,f.getHavenGroup(lt)))}),e.subscribe(U=>{n.setPreferences(U.soundEnabled,U.soundVolume),g.setPalette(oo(U.paletteId))}),window.__cloudcruiser={ready:!0,teleportNearHaven:(U,Z=0,$=14,lt=68,G="idle",J=38)=>{const rt=wn.find(it=>it.id===U);return rt?(v.mode==="walk-island"&&(v.setMode("chase"),y.updateCameraLabel("chase")),p.position.set(rt.x+Z,rt.y+$,rt.z+lt),p.yaw=Math.atan2(-Z,lt),p.forwardSpeed=G==="idle"?0:14,p.setTelegraphNotch(G),p.syncObject3D(g.group),f.update(.016,0,u,p.position),v.recenterBehindBow(),v.snapImmediate(J),!0):!1},triggerHaven:U=>{const Z=wn.find($=>$.id===U);Z&&A(Z)},setSkyMood:U=>{e.setSkyMood(U);const Z=vr.find($=>$.id===U);Z?.fixedTime!==void 0&&(C=Z.fixedTime,x=Z.fixedTime)},setCameraMode:(U,Z="nose")=>{const $=v.setMode(U,Z);y.updateCameraLabel($)},setCabinWalkPose:(U,Z,$=0,lt=-.05)=>{v.setMode("walk-cabin"),y.updateCameraLabel("walk-cabin");const G=M.constrainCabinPoint(U,Z);M.cabinLocalPos.set(G.x,M.layout.floorY,G.z),M.lookYaw=$,M.lookPitch=lt},stepAshore:U=>{if(U){const $=wn.find(lt=>lt.id===U);$&&(v.mode==="walk-island"&&v.setMode("chase"),p.position.set($.x,$.y+12,$.z+52),p.yaw=0,p.forwardSpeed=0,p.setTelegraphNotch("idle"),p.syncObject3D(g.group),f.update(.016,0,u,p.position))}const Z=w();return y.updateCameraLabel(Z),Z==="walk-island"},setIslandWalkPose:(U,Z,$=0,lt=-.05)=>{if(v.mode!=="walk-island"||!M.activeIslandId)return!1;const G=f.getHavenGroup(M.activeIslandId);return M.setIslandPose(G,U,Z,$,lt)},interactGioFood:U=>{const Z=f.getGioBehavior();return Z?(U==="rub"?Z.interactWithGio(T):U==="dry"?Z.tryDryFood(T):Z.serveWetFood(T),!0):!1},interactHarry:()=>{const U=f.getHarryBehavior();return U?U.interact(T):!1},nudgeCamera:(U,Z)=>v.nudgeLook(U,Z),openKitchen:()=>{p.setTelegraphNotch("idle"),M.clearClickWalkTarget(),y.openKitchenModal()},toggleLogbook:U=>{M.clearClickWalkTarget(),y.toggleLogbook(U)}},window.addEventListener("resize",()=>{a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix(),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.setSize(window.innerWidth,window.innerHeight)});let Y=performance.now(),q=0,X=0,B=null,O=0;function et(U){requestAnimationFrame(et);const Z=(U-Y)/1e3;Y=U;const $=Math.min(Math.max(Z,.001),.08);q+=$;const lt=e.getState(),G=vr.find(ft=>ft.id===lt.skyMood);if(G?.fixedTime!==void 0){let ft=G.fixedTime-C;ft>.5&&(ft-=1),ft<-.5&&(ft+=1),C=((C+ft*Math.min(1,$*1.8))%1+1)%1,x=C}else x=(x+$/720)%1,C=x;pc(C,u);const J=y.isAnyOverlayOpen(),rt=J?{throttleAdjust:0,steer:0,lift:0}:P.sample($);v.mode==="walk-island"&&(p.throttle=0,p.forwardSpeed=ae(p.forwardSpeed,0,4,$));const it=_.sampleAt(p.position);O>0&&(O-=$),it.inBreeze&&it.breezeId!==B&&O<=0?(B=it.breezeId,O=6,e.recordBreezeCaught(),n.playBreezeShimmer()):it.inBreeze||(B=null);const ct=p.step($,rt,v.mode!=="walk-island"&&it.inBreeze?{strength:it.strength,direction:it.direction}:null,f.obstacles);v.mode!=="walk-island"&&e.recordDistance(ct),(p.lastWrapShiftX!==0||p.lastWrapShiftZ!==0)&&v.shiftOrigin(p.lastWrapShiftX,p.lastWrapShiftZ);const wt=lt.pinnedHavenId?wn.find(ft=>ft.id===lt.pinnedHavenId)??null:null,At=P0(p.position.x,p.position.z,p.yaw,wt);p.syncObject3D(g.group),g.updateAnimation($,q,p.throttle,p.forwardSpeed,rt.steer,rt.lift,u.lanternGlow,At);const se=f.checkDiscoveries(p.position,e.getVisitedSet());for(const ft of se)if(ft.archFlyThrough)e.recordSungatePass(),n.playBreezeShimmer();else if(ft.bellChime)n.playBellweatherGong();else{const jt=e.recordHavenVisit(ft.haven.id,C);n.playHavenChime(jt.firstVisit)}const Bt=v.mode==="walk-island"?M.activeIslandId:null,le=Bt?f.getHavenGroup(Bt):null;if(v.isWalking()){const ft=J?{forward:0,strafe:0,turnYaw:0}:P.sampleWalk($),jt=M.update($,ft,g.group,le,St=>n.playDeckFootstep(St),J);v.applyFirstPersonPose(jt.eyeWorldPos,jt.lookTargetWorldPos)}else v.update($,p,g);const I=v.mode==="walk-island"?a.position:p.position,ke=m.sampleCloudDensity(I,q);X=ae(X,ke,2.6,$),l.color.copy(u.ambientSky),l.groundColor.copy(u.ambientGround),l.intensity=u.ambientIntensity,c.color.copy(u.sunColor),c.intensity=u.sunIntensity,c.position.set(u.sunDirection.x,Math.max(u.sunDirection.y,.22),u.sunDirection.z).normalize().multiplyScalar(400),o.color.copy(u.horizon).lerp(u.cloudLit,X*.65),o.density=Sn(46e-5,.0085,X);const Ht=i.getPixelRatio();h.update(u,a.position,q,Ht),m.update(u,I,q,X,Ht),_.update(u,I,q),f.update($,q,u,I,Bt,M.getIslandPlayerLocalXZ(),T);const Vt=Bt?wn.find(ft=>ft.id===Bt)??null:f.getNearestInteractiveHaven(p.position);n.updateContinuous(p.getHorizontalSpeed(),p.throttle,I.y,X),y.updateFrame($,p,rt,X,Vt),i.render(s,a)}requestAnimationFrame(et)}K_();
