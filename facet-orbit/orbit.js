(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Hh=0,fc=1,Gh=2;var dc=1,Wh=2,Xn=3,ai=0,Ke=1,Sn=2,ci=0,Zi=1,pc=2,mc=3,gc=4,Xh=5,Ai=100,qh=101,Yh=102,Zh=103,Jh=104,$h=200,Kh=201,jh=202,Qh=203,Do=204,Uo=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,lu=214,sa=0,ra=1,oa=2,Ji=3,aa=4,la=5,ca=6,ha=7,_c=0,cu=1,hu=2,hi=0,uu=1,fu=2,du=3,pu=4,mu=5,gu=6,_u=7;var xc=300,Qi=301,ts=302,ua=303,fa=304,Nr=306,No=1e3,Ei=1001,Fo=1002,rn=1003,xu=1004;var Fr=1005;var Ln=1006,da=1007;var Di=1008;var qn=1009,vc=1010,yc=1011,Bs=1012,pa=1013,Ui=1014,Dn=1015,zs=1016,ma=1017,ga=1018,ks=1020,Mc=35902,Sc=35899,bc=1021,wc=1022,bn=1023,Is=1026,Vs=1027,_a=1028,xa=1029,Tc=1030,va=1031;var ya=1033,Or=33776,Br=33777,zr=33778,kr=33779,Ma=35840,Sa=35841,ba=35842,wa=35843,Ta=36196,Ea=37492,Aa=37496,Ca=37808,Ra=37809,Ia=37810,Pa=37811,La=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Va=37821,Ha=36492,Ga=36494,Wa=36495,Xa=36283,qa=36284,Ya=36285,Za=36286;var fr=2300,Oo=2301,Po=2302,rc=2400,oc=2401,ac=2402;var vu=3200,yu=3201;var Mu=0,Su=1,ui="",un="srgb",$i="srgb-linear",dr="linear",ge="srgb";var Yi=7680;var lc=519,bu=512,wu=513,Tu=514,Ec=515,Eu=516,Au=517,Cu=518,Ru=519,cc=35044;var Ac="300 es",Pn=2e3,pr=2001;var li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,Bo=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function cd(n,t){return(n%t+t)%t}function Nl(n,t,e){return(1-e)*n+e*t}function rr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var te=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],c=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=c,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==c||h!==d||u!==g){let m=1-a,p=l*c+h*d+u*g+f*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let w=Math.sqrt(S),T=Math.atan2(w,p*b);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let y=a*b;if(l=l*m+c*y,h=h*m+d*y,u=u*m+g*y,f=f*m+_*y,m===1-a){let w=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=w,h*=w,u*=w,f*=w}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o],c=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*d-h*c,t[e+1]=l*g+u*c+h*f-a*d,t[e+2]=h*g+u*d+a*c-l*f,t[e+3]=u*g-a*f-l*c-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),f=a(r/2),c=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=c*u*f+h*d*g,this._y=h*d*f-c*u*g,this._z=h*u*g+c*d*f,this._w=h*u*f-c*d*g;break;case"YXZ":this._x=c*u*f+h*d*g,this._y=h*d*f-c*u*g,this._z=h*u*g-c*d*f,this._w=h*u*f+c*d*g;break;case"ZXY":this._x=c*u*f-h*d*g,this._y=h*d*f+c*u*g,this._z=h*u*g+c*d*f,this._w=h*u*f-c*d*g;break;case"ZYX":this._x=c*u*f-h*d*g,this._y=h*d*f+c*u*g,this._z=h*u*g-c*d*f,this._w=h*u*f+c*d*g;break;case"YZX":this._x=c*u*f+h*d*g,this._y=h*d*f+c*u*g,this._z=h*u*g-c*d*f,this._w=h*u*f-c*d*g;break;case"XZY":this._x=c*u*f-h*d*g,this._y=h*d*f-c*u*g,this._z=h*u*g+c*d*f,this._w=h*u*f+c*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],u=e[6],f=e[10],c=i+a+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-s*a,this._w=o*u-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),f=Math.sin((1-e)*u)/h,c=Math.sin(e*u)/h;return this._w=o*f+this._w*c,this._x=i*f+this._x*c,this._y=s*f+this._y*c,this._z=r*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*h+o*f-a*u,this.y=i+l*u+a*h-r*f,this.z=s+l*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new O,Mh=new Te,qt=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],f=i[7],c=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],y=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*_+a*b+l*w,r[3]=o*m+a*S+l*T,r[6]=o*p+a*y+l*A,r[1]=h*_+u*b+f*w,r[4]=h*m+u*S+f*T,r[7]=h*p+u*y+f*A,r[2]=c*_+d*b+g*w,r[5]=c*m+d*S+g*T,r[8]=c*p+d*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],f=u*o-a*h,c=a*l-u*r,d=h*r-o*l,g=e*f+i*c+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*h-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=c*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-h*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new qt;function Cc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Iu(){let n=mr("canvas");return n.style.display="block",n}var Sh={};function Ps(n){n in Sh||(Sh[n]=!0,console.warn(n))}function Pu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let n={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$i]:{primaries:t,whitePoint:i,transfer:dr,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:bh,fromXYZ:wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var ne=hd();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=mr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,Ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,zl=new O,$e=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Ln,o=Di,a=bn,l=qn,h=n.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Vr(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case No:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case No:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=xc;$e.DEFAULT_ANISOTROPY=1;var Se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],c=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-c)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(d+1)/2,w=(p+1)/2,T=(u+c)/4,A=(f+_)/4,R=(g+m)/4;return S>y&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=A/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=R/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(c-u)*(c-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-_)/b,this.z=(c-u)/b,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),co.subVectors(this.max,or),_s.subVectors(t.a,or),xs.subVectors(t.b,or),vs.subVectors(t.c,or),yi.subVectors(xs,_s),Mi.subVectors(vs,xs),Gi.subVectors(_s,vs);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Gi.z,Gi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Gi.z,0,-Gi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Gi.y,Gi.x,0];return!kl(e,_s,xs,vs,co)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,_s,xs,vs,co))?!1:(ho.crossVectors(yi,Mi),e=[ho.x,ho.y,ho.z],kl(e,_s,xs,vs,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new O,new O,new O,new O,new O,new O,new O,new O],Cn=new O,lo=new fn,_s=new O,xs=new O,vs=new O,yi=new O,Mi=new O,Gi=new O,or=new O,co=new O,ho=new O,Wi=new O;function kl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wi.fromArray(n,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),h=e.dot(Wi),u=i.dot(Wi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var dd=new fn,ar=new O,Vl=new O,Ci=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Vl)),this.expandByPoint(ar.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ei=new O,Hl=new O,uo=new O,Si=new O,Gl=new O,fo=new O,Wl=new O,_r=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=Si.dot(this.direction),l=-Si.dot(uo),h=Si.lengthSq(),u=Math.abs(1-o*o),f,c,d,g;if(u>0)if(f=o*l-a,c=o*a-l,g=r*u,f>=0)if(c>=-g)if(c<=g){let _=1/u;f*=_,c*=_,d=f*(f+o*c+2*a)+c*(o*f+c+2*l)+h}else c=r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+h;else c<=-g?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h):c<=g?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+h):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+h);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hl).addScaledVector(uo,c),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,o=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,o=(t.min.y-c.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){Gl.subVectors(e,t),fo.subVectors(i,t),Wl.crossVectors(Gl,fo);let o=this.direction.dot(Wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let l=a*this.direction.dot(fo.crossVectors(Si,fo));if(l<0)return null;let h=a*this.direction.dot(Gl.cross(Si));if(h<0||l+h>o)return null;let u=-a*Si.dot(Wl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,o,a,l,h,u,f,c,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,u,f,c,d,g,_,m)}set(t,e,i,s,r,o,a,l,h,u,f,c,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=u,p[10]=f,p[14]=c,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*u,d=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=d+g*h,e[5]=c-_*h,e[9]=-a*l,e[2]=_-c*h,e[6]=g+d*h,e[10]=o*l}else if(t.order==="YXZ"){let c=l*u,d=l*f,g=h*u,_=h*f;e[0]=c+_*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*u,d=l*f,g=h*u,_=h*f;e[0]=c-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-c*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*u,d=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*h-d,e[8]=c*h+_,e[1]=l*f,e[5]=_*h+c,e[9]=d*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,d=o*h,g=a*l,_=a*h;e[0]=l*u,e[4]=_-c*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=d*f+g,e[10]=c-_*f}else if(t.order==="XZY"){let c=o*l,d=o*h,g=a*l,_=a*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=c*f+_,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=_*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),bi.crossVectors(i,cn),bi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),bi.crossVectors(i,cn)),bi.normalize(),po.crossVectors(cn,bi),s[0]=bi.x,s[4]=po.x,s[8]=cn.x,s[1]=bi.y,s[5]=po.y,s[9]=cn.y,s[2]=bi.z,s[6]=po.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],f=i[5],c=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],S=i[7],y=i[11],w=i[15],T=s[0],A=s[4],R=s[8],M=s[12],v=s[1],C=s[5],L=s[9],B=s[13],k=s[2],W=s[6],X=s[10],tt=s[14],G=s[3],rt=s[7],ct=s[11],yt=s[15];return r[0]=o*T+a*v+l*k+h*G,r[4]=o*A+a*C+l*W+h*rt,r[8]=o*R+a*L+l*X+h*ct,r[12]=o*M+a*B+l*tt+h*yt,r[1]=u*T+f*v+c*k+d*G,r[5]=u*A+f*C+c*W+d*rt,r[9]=u*R+f*L+c*X+d*ct,r[13]=u*M+f*B+c*tt+d*yt,r[2]=g*T+_*v+m*k+p*G,r[6]=g*A+_*C+m*W+p*rt,r[10]=g*R+_*L+m*X+p*ct,r[14]=g*M+_*B+m*tt+p*yt,r[3]=b*T+S*v+y*k+w*G,r[7]=b*A+S*C+y*W+w*rt,r[11]=b*R+S*L+y*X+w*ct,r[15]=b*M+S*B+y*tt+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],u=t[2],f=t[6],c=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*h*f-r*a*c+i*h*c+s*a*d-i*l*d)+_*(+e*l*d-e*h*c+r*o*c-s*o*d+s*h*u-r*l*u)+m*(+e*h*f-e*a*d-r*o*f+i*o*d+r*a*u-i*h*u)+p*(-s*a*u-e*l*f+e*a*c+s*o*f-i*o*c+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],u=t[8],f=t[9],c=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=f*m*h-_*c*h+_*l*d-a*m*d-f*l*p+a*c*p,S=g*c*h-u*m*h-g*l*d+o*m*d+u*l*p-o*c*p,y=u*_*h-g*f*h+g*a*d-o*_*d-u*a*p+o*f*p,w=g*f*l-u*_*l-g*a*c+o*_*c+u*a*m-o*f*m,T=e*b+i*S+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(_*c*r-f*m*r-_*s*d+i*m*d+f*s*p-i*c*p)*A,t[2]=(a*m*r-_*l*r+_*s*h-i*m*h-a*s*p+i*l*p)*A,t[3]=(f*l*r-a*c*r-f*s*h+i*c*h+a*s*d-i*l*d)*A,t[4]=S*A,t[5]=(u*m*r-g*c*r+g*s*d-e*m*d-u*s*p+e*c*p)*A,t[6]=(g*l*r-o*m*r-g*s*h+e*m*h+o*s*p-e*l*p)*A,t[7]=(o*c*r-u*l*r+u*s*h-e*c*h-o*s*d+e*l*d)*A,t[8]=y*A,t[9]=(g*f*r-u*_*r-g*i*d+e*_*d+u*i*p-e*f*p)*A,t[10]=(o*_*r-g*a*r+g*i*h-e*_*h-o*i*p+e*a*p)*A,t[11]=(u*a*r-o*f*r-u*i*h+e*f*h+o*i*d-e*a*d)*A,t[12]=w*A,t[13]=(u*_*s-g*f*s+g*i*c-e*_*c-u*i*m+e*f*m)*A,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*A,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*c+e*a*c)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,u=o+o,f=a+a,c=r*h,d=r*u,g=r*f,_=o*u,m=o*f,p=a*f,b=l*h,S=l*u,y=l*f,w=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*w,s[1]=(d+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(c+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(m-b)*A,s[10]=(1-(c+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let h=1/r,u=1/o,f=1/a;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-s),c=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===pr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pn,l=!1){let h=this.elements,u=2/(e-t),f=2/(i-s),c=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Pn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===pr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new O,Rn=new xe,pd=new O(0,0,0),md=new O(1,1,1),bi=new O,po=new O,cn=new O,Th=new xe,Eh=new Te,on=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],f=s[2],c=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,Ah=new O,Ms=new Te,ni=new xe,mo=new O,lr=new O,_d=new O,xd=new Te,Ch=new O(1,0,0),Rh=new O(0,1,0),Ih=new O(0,0,1),Ph={type:"added"},vd={type:"removed"},Ss={type:"childadded",child:null},Xl={type:"childremoved",child:null},Mn=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new on,i=new Te,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(lr,mo,this.up):ni.lookAt(mo,lr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ni),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),c=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new O(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new O,ii=new O,ql=new O,si=new O,bs=new O,ws=new O,Lh=new O,Yl=new O,Zl=new O,Jl=new O,$l=new Se,Kl=new Se,jl=new Se,ri=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),ii.subVectors(i,e),ql.subVectors(t,e);let o=In.dot(In),a=In.dot(ii),l=In.dot(ql),h=ii.dot(ii),u=ii.dot(ql),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(h*l-a*u)*c,g=(o*u-a*l)*c;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return $l.setScalar(0),Kl.setScalar(0),jl.setScalar(0),$l.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($l,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(jl,r.z),o}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),ii.subVectors(t,e),In.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,i),ws.subVectors(r,i),Yl.subVectors(t,i);let l=bs.dot(Yl),h=ws.dot(Yl);if(l<=0&&h<=0)return e.copy(i);Zl.subVectors(t,s);let u=bs.dot(Zl),f=ws.dot(Zl);if(u>=0&&f<=u)return e.copy(s);let c=l*f-u*h;if(c<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(bs,o);Jl.subVectors(t,r);let d=bs.dot(Jl),g=ws.dot(Jl);if(g>=0&&d<=g)return e.copy(r);let _=d*h-l*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(i).addScaledVector(ws,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Lh.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Lh,a);let p=1/(m+_+c);return o=_*p,a=c*p,e.copy(i).addScaledVector(bs,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Ql(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=cd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ql(o,r,t+1/3),this.g=Ql(o,r,t),this.b=Ql(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let i=Lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ne.workingToColorSpace(Ge.copy(this),t),Math.round($t(Ge.r*255,0,255))*65536+Math.round($t(Ge.g*255,0,255))*256+Math.round($t(Ge.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=un){ne.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(go);let i=Nl(wi.h,go.h,e),s=Nl(wi.s,go.s,e),r=Nl(wi.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new ae;ae.NAMES=Lu;var yd=0,Ki=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Zi,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xr=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new O,_o=new te,Md=0,We=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}};var vr=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yr=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sd=0,vn=new xe,tc=new Mn,Ts=new O,hn=new fn,cr=new fn,Be=new O,Pe=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cc(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(hn.min,cr.min),hn.expandByPoint(Be),Be.addVectors(hn.max,cr.max),hn.expandByPoint(Be)):(hn.expandByPoint(cr.min),hn.expandByPoint(cr.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Be.fromBufferAttribute(a,h),l&&(Ts.fromBufferAttribute(t,h),Be.add(Ts)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;let h=new O,u=new O,f=new O,c=new te,d=new te,g=new te,_=new O,m=new O;function p(R,M,v){h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),c.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),u.sub(h),f.sub(h),d.sub(c),g.sub(c);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(_),a[M].add(_),a[v].add(_),l[R].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,M=b.length;R<M;++R){let v=b[R],C=v.start,L=v.count;for(let B=C,k=C+L;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new O,y=new O,w=new O,T=new O;function A(R){w.fromBufferAttribute(s,R),T.copy(w);let M=a[R];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,C)}for(let R=0,M=b.length;R<M;++R){let v=b[R],C=v.start,L=v.count;for(let B=C,k=C+L;B<k;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,h=new O,u=new O,f=new O;if(t)for(let c=0,d=t.count;c<d;c+=3){let g=t.getX(c+0),_=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),a.add(u),l.add(u),h.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,d=e.count;c<d;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,f=a.normalized,c=new h.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)c[g++]=h[d++]}return new We(c,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let c=h[u],d=t(c,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,c=h.length;f<c;f++){let d=h[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let c=0,d=f.length;c<d;c++)u.push(f[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new xe,Xi=new _r,xo=new Ci,Uh=new O,vo=new O,yo=new O,Mo=new O,ec=new O,So=new O,Nh=new O,bo=new O,ke=class extends Mn{constructor(t=new Pe,e=new xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],f=r[l];u!==0&&(ec.fromBufferAttribute(f,t),o?So.addScaledVector(ec,u):So.addScaledVector(ec.sub(e),u))}e.add(So)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(xo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(xo,Uh)===null||Xi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){let m=c[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,w=S;y<w;y+=3){let T=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=wo(this,p,t,i,h,u,f,T,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=wo(this,o,t,i,h,u,f,b,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){let m=c[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,w=S;y<w;y+=3){let T=y,A=y+1,R=y+2;s=wo(this,p,t,i,h,u,f,T,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,y=m+2;s=wo(this,o,t,i,h,u,f,b,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bd(n,t,e,i,s,r,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;bo.copy(a),bo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(bo);return h<e.near||h>e.far?null:{distance:h,point:bo.clone(),object:n}}function wo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,vo),n.getVertexPosition(l,yo),n.getVertexPosition(h,Mo);let u=bd(n,t,e,i,vo,yo,Mo,Nh);if(u){let f=new O;ri.getBarycoord(Nh,vo,yo,Mo,f),s&&(u.uv=ri.getInterpolatedAttribute(s,a,l,h,f,new te)),r&&(u.uv1=ri.getInterpolatedAttribute(r,a,l,h,f,new te)),o&&(u.normal=ri.getInterpolatedAttribute(o,a,l,h,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new O,materialIndex:0};ri.getNormal(vo,yo,Mo,c.normal),u.face=c,u.barycoord=f}return u}var Xe=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],f=[],c=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function g(_,m,p,b,S,y,w,T,A,R,M){let v=y/A,C=w/R,L=y/2,B=w/2,k=T/2,W=A+1,X=R+1,tt=0,G=0,rt=new O;for(let ct=0;ct<X;ct++){let yt=ct*C-B;for(let wt=0;wt<W;wt++){let kt=wt*v-L;rt[_]=kt*b,rt[m]=yt*S,rt[p]=k,h.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[p]=T>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(wt/A),f.push(1-ct/R),tt+=1}}for(let ct=0;ct<R;ct++)for(let yt=0;yt<A;yt++){let wt=c+yt+W*ct,kt=c+yt+W*(ct+1),Pt=c+(yt+1)+W*(ct+1),Vt=c+(yt+1)+W*ct;l.push(wt,kt,Vt),l.push(kt,Pt,Vt),G+=6}a.addGroup(d,G,M),d+=G,c+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=es(n[e]);for(let s in i)t[s]=i[s]}return t}function wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Du={clone:es,merge:Ye},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Mr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new O,Fh=new te,Oh=new te,sn=class extends Mr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,Ho=class extends Mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new sn(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new sn(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new sn(Es,As,t,e);a.layers=this.layers,this.add(a);let l=new sn(Es,As,t,e);l.layers=this.layers,this.add(l);let h=new sn(Es,As,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,c,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sr=class extends $e{constructor(t=[],e=Qi,i,s,r,o,a,l,h,u){super(t,e,i,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Go=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:ci});r.uniforms.tEquirect.value=e;let o=new ke(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ln),new Ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},yn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ad={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=u.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&c>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ad)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var br=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wo=class extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,h=rn,u=rn,f,c){super(null,o,a,l,h,u,s,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new xe,Bh=new xe,To=[],zh=new fn,Cd=new xe,hr=new ke,ur=new Ci,wr=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),zh.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),ur.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Bh.multiplyMatrices(i,Cs),hr.matrixWorld=Bh,hr.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let l=To[o];l.instanceId=r,l.object=this,e.push(l)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(s*this.count),s,this.count,_a,Dn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nc=new O,Rd=new O,Id=new qt,Vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nc.subVectors(i,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Id.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Ci,Pd=new te(.5,.5),Eo=new O,Tr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],u=r[4],f=r[5],c=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(h-o,d-u,p-g,w-b).normalize(),s[1].setComponents(h+o,d+u,p+g,w+b).normalize(),s[2].setComponents(h+a,d+f,p+_,w+S).normalize(),s[3].setComponents(h-a,d-f,p-_,w-S).normalize(),i)s[4].setComponents(l,c,m,y).normalize(),s[5].setComponents(h-l,d-c,p-m,w-y).normalize();else if(s[4].setComponents(h-l,d-c,p-m,w-y).normalize(),e===Pn)s[5].setComponents(h+l,d+c,p+m,w+y).normalize();else if(e===pr)s[5].setComponents(l,c,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Pd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends $e{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Er=class extends $e{constructor(t,e,i=Ui,s,r,o,a=rn,l=rn,h,u=Is,f=1){if(u!==Is&&u!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,s,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ar=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ii=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],c=[],d=[],g=0,_=[],m=i/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2));function b(){let y=new O,w=new O,T=0,A=(e-t)/i;for(let R=0;R<=r;R++){let M=[],v=R/r,C=v*(e-t)+t;for(let L=0;L<=s;L++){let B=L/s,k=B*l+a,W=Math.sin(k),X=Math.cos(k);w.x=C*W,w.y=-v*i+m,w.z=C*X,f.push(w.x,w.y,w.z),y.set(W,A,X).normalize(),c.push(y.x,y.y,y.z),d.push(B,1-v),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let v=_[M][R],C=_[M+1][R],L=_[M+1][R+1],B=_[M][R+1];(t>0||M!==0)&&(u.push(v,C,B),T+=3),(e>0||M!==r-1)&&(u.push(C,L,B),T+=3)}h.addGroup(p,T,0),p+=T}function S(y){let w=g,T=new te,A=new O,R=0,M=y===!0?t:e,v=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*v,0),c.push(0,v,0),d.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let k=L/s*l+a,W=Math.cos(k),X=Math.sin(k);A.x=M*X,A.y=m*v,A.z=M*W,f.push(A.x,A.y,A.z),c.push(0,v,0),T.x=W*.5+.5,T.y=X*.5*v+.5,d.push(T.x,T.y),g++}for(let L=0;L<s;L++){let B=w+L,k=C+L;y===!0?u.push(k,k+1,B):u.push(k+1,k,B),R+=3}h.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cr=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new O,y=new O,w=new O;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],y),d(e[T+2],w),l(S,y,w,b)}function l(b,S,y,w){let T=w+1,A=[];for(let R=0;R<=T;R++){A[R]=[];let M=b.clone().lerp(y,R/T),v=S.clone().lerp(y,R/T),C=T-R;for(let L=0;L<=C;L++)L===0&&R===T?A[R][L]=M:A[R][L]=M.clone().lerp(v,L/C)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){let v=Math.floor(M/2);M%2===0?(c(A[R][v+1]),c(A[R+1][v]),c(A[R][v])):(c(A[R][v+1]),c(A[R+1][v+1]),c(A[R+1][v]))}}function h(b){let S=new O;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(b),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let b=new O;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let y=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(y,1-w)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let S=o[b+0],y=o[b+2],w=o[b+4],T=Math.max(S,y,w),A=Math.min(S,y,w);T>.9&&A<.1&&(S<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function c(b){r.push(b.x,b.y,b.z)}function d(b,S){let y=b*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let b=new O,S=new O,y=new O,w=new O,T=new te,A=new te,R=new te;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),w.copy(b).add(S).add(y).divideScalar(3);let C=m(w);_(T,v+0,b,C),_(A,v+2,S,C),_(R,v+4,y,C)}}function _(b,S,y,w){w<0&&b.x===1&&(o[S]=b.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Rr=class n extends Cr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ao=new O,Co=new O,ic=new O,Ro=new ri,Ir=class extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Lo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],u=["a","b","c"],f=new Array(3),c={},d=[];for(let g=0;g<l;g+=3){o?(h[0]=o.getX(g),h[1]=o.getX(g+1),h[2]=o.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);let{a:_,b:m,c:p}=Ro;if(_.fromBufferAttribute(a,h[0]),m.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Ro.getNormal(ic),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let b=0;b<3;b++){let S=(b+1)%3,y=f[b],w=f[S],T=Ro[u[b]],A=Ro[u[S]],R=`${y}_${w}`,M=`${w}_${y}`;M in c&&c[M]?(ic.dot(c[M].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(A.x,A.y,A.z)),c[M]=null):R in c||(c[R]={index0:h[b],index1:h[S],normal:ic.clone()})}}for(let g in c)if(c[g]){let{index0:_,index1:m}=c[g];Ao.fromBufferAttribute(a,_),Co.fromBufferAttribute(a,m),d.push(Ao.x,Ao.y,Ao.z),d.push(Co.x,Co.y,Co.z)}this.setAttribute("position",new fe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],c=i[s+1]-u,d=(o-u)/c;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new xe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),c<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Ld(n,t){let e=1-n;return e*e*t}function Dd(n,t){return 2*(1-n)*n*t}function Ud(n,t){return n*n*t}function sc(n,t,e,i){return Ld(n,t)+Dd(n,e)+Ud(n,i)}var Pr=class extends Xo{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sc(t,s.x,r.x,o.x),sc(t,s.y,r.y,o.y),sc(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var Lr=class n extends Cr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Gn=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,f=t/a,c=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let b=p*c-o;for(let S=0;S<h;S++){let y=S*f-r;g.push(y,-b,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let S=b+h*p,y=b+h*(p+1),w=b+1+h*(p+1),T=b+1+h*p;d.push(S,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fs=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,u=[],f=new O,c=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],S=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let T=w/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(f.x,f.y,f.z),c.copy(f).normalize(),_.push(c.x,c.y,c.z),m.push(T+y,1-S),b.push(h++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let S=u[p][b+1],y=u[p][b],w=u[p+1][b],T=u[p+1][b+1];(p!==0||o>0)&&d.push(S,y,T),(p!==i-1||l<Math.PI)&&d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wn=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],u=new O,f=new O,c=new O;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),c.subVectors(f,u).normalize(),l.push(c.x,c.y,c.z),h.push(g/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qo=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Io(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ji=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends ji{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=t,a=2*e-i;break;case ac:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:o=t,l=2*i-e;break;case ac:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-c*m+2*c*_-c*g,b=(1+c)*m+(-1.5-2*c)*_+(-.5+c)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+b*o[h+w]+S*o[l+w]+y*o[f+w];return r}},Jo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(i-e)/(s-e),f=1-u;for(let c=0;c!==a;++c)r[c]=o[h+c]*f+o[l+c]*u;return r}},$o=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Nd(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*i,c=f-i,d=f+i;for(let g=0;g!==i;++g){let _=e[f+g];if(_!==e[c+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,c=o*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Oo;var Pi=class extends dn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=fr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="color";var jo=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="number";var Qo=class extends ji{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Te.slerpFlat(r,0,o,h-a,o,h,l);return r}},Dr=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends dn{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=fr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends dn{constructor(t,e,i,s){super(t,e,i,s)}};ta.prototype.ValueTypeName="vector";var ea=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,c=h.length;f<c;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uu=new ea,na=class{constructor(t){this.manager=t!==void 0?t:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Mr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ia=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ic="\\[\\]\\.:\\/",Fd=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Od="[^"+Ic.replace("\\.","")+"]",Bd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),zd=/(WCOD+)?/.source.replace("WCOD",Od),kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),Vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Hd=new RegExp("^"+Bd+zd+kd+Vd+"$"),Gd=["material","materials","bones","map"],hc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fd,"")}static parseTrackName(t){let e=Hd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=hc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var kh=new xe,Ur=class{constructor(t,e,i=0,s=1/0){this.ray=new _r(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,i=[]){return uc(t,this,i,e),i.sort(Vh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,i,e);return i.sort(Vh),i}};function Vh(n,t){return n.distance-t.distance}function uc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)uc(r[o],t,e,!0)}}function Lc(n,t,e,i){let s=Wd(i);switch(e){case bc:return n*t;case _a:return n*t/s.components*s.byteLength;case xa:return n*t/s.components*s.byteLength;case Tc:return n*t*2/s.components*s.byteLength;case va:return n*t*2/s.components*s.byteLength;case wc:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case ya:return n*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sa:case wa:return Math.max(n,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(n,8)*Math.max(t,8)/2;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Ga:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wd(n){switch(n){case qn:case vc:return{byteLength:1,components:1};case Bs:case yc:case zs:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case Ui:case pa:case Dn:return{byteLength:4,components:1};case Mc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kd(n){let t=new WeakMap;function e(a,l){let h=a.array,u=a.usage,f=h.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((d,g)=>d.start-g.start);let c=0;for(let d=1;d<f.length;d++){let g=f[c],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++c,f[c]=_)}f.length=c+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:jd,alphahash_pars_fragment:Qd,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Ip,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:$p,lights_fragment_begin:Kp,lights_fragment_maps:jp,lights_fragment_end:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Tm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Im,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:km,specularmap_fragment:Vm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:$m,background_vert:Km,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:_g,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:yg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:bg,meshtoon_frag:wg,points_vert:Tg,points_frag:Eg,shadow_vert:Ag,shadow_frag:Cg,sprite_vert:Rg,sprite_frag:Ig},vt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Yn={basic:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ye([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ye([vt.lights,vt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Yn.physical={uniforms:Ye([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ja={r:0,b:0,g:0},ns=new on,Pg=new xe;function Lg(n,t,e,i,s,r,o){let a=new ae(0),l=r===!0?0:1,h,u,f=null,c=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1,w=g(S);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Nr)?(u===void 0&&(u=new ke(new Xe(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:es(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ns.copy(y.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(ns)),u.material.toneMapped=ne.getTransfer(w.colorSpace)!==ge,(f!==w||c!==w.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=w,c=w.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new ke(new Gn(2,2),new qe({name:"BackgroundMaterial",uniforms:es(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=ne.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||c!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,c=w.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,y){S.getRGB(Ja,Rc(n)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,y,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m,dispose:b}}function Dg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,o=!1;function a(v,C,L,B,k){let W=!1,X=f(B,L,C);r!==X&&(r=X,h(r.object)),W=d(v,B,L,k),W&&g(v,B,L,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(v,C,L,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,C,L){let B=L.wireframe===!0,k=i[v.id];k===void 0&&(k={},i[v.id]=k);let W=k[C.id];W===void 0&&(W={},k[C.id]=W);let X=W[B];return X===void 0&&(X=c(l()),W[B]=X),X}function c(v){let C=[],L=[],B=[];for(let k=0;k<e;k++)C[k]=0,L[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:B,object:v,attributes:{},index:null}}function d(v,C,L,B){let k=r.attributes,W=C.attributes,X=0,tt=L.getAttributes();for(let G in tt)if(tt[G].location>=0){let ct=k[G],yt=W[G];if(yt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(v,C,L,B){let k={},W=C.attributes,X=0,tt=L.getAttributes();for(let G in tt)if(tt[G].location>=0){let ct=W[G];ct===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),k[G]=yt,X++}r.attributes=k,r.attributesNum=X,r.index=B}function _(){let v=r.newAttributes;for(let C=0,L=v.length;C<L;C++)v[C]=0}function m(v){p(v,0)}function p(v,C){let L=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;L[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),k[v]!==C&&(n.vertexAttribDivisor(v,C),k[v]=C)}function b(){let v=r.newAttributes,C=r.enabledAttributes;for(let L=0,B=C.length;L<B;L++)C[L]!==v[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function S(v,C,L,B,k,W,X){X===!0?n.vertexAttribIPointer(v,C,L,k,W):n.vertexAttribPointer(v,C,L,B,k,W)}function y(v,C,L,B){_();let k=B.attributes,W=L.getAttributes(),X=C.defaultAttributeValues;for(let tt in W){let G=W[tt];if(G.location>=0){let rt=k[tt];if(rt===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),rt!==void 0){let ct=rt.normalized,yt=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;let kt=wt.buffer,Pt=wt.type,Vt=wt.bytesPerElement,J=Pt===n.INT||Pt===n.UNSIGNED_INT||rt.gpuType===pa;if(rt.isInterleavedBufferAttribute){let nt=rt.data,pt=nt.stride,ht=rt.offset;if(nt.isInstancedInterleavedBuffer){for(let St=0;St<G.locationSize;St++)p(G.location+St,nt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let St=0;St<G.locationSize;St++)m(G.location+St);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let St=0;St<G.locationSize;St++)S(G.location+St,yt/G.locationSize,Pt,ct,pt*Vt,(ht+yt/G.locationSize*St)*Vt,J)}else{if(rt.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let nt=0;nt<G.locationSize;nt++)S(G.location+nt,yt/G.locationSize,Pt,ct,yt*Vt,yt/G.locationSize*nt*Vt,J)}}else if(X!==void 0){let ct=X[tt];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(G.location,ct);break;case 3:n.vertexAttrib3fv(G.location,ct);break;case 4:n.vertexAttrib4fv(G.location,ct);break;default:n.vertexAttrib1fv(G.location,ct)}}}}b()}function w(){R();for(let v in i){let C=i[v];for(let L in C){let B=C[L];for(let k in B)u(B[k].object),delete B[k];delete C[L]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;let C=i[v.id];for(let L in C){let B=C[L];for(let k in B)u(B[k].object),delete B[k];delete C[L]}delete i[v.id]}function A(v){for(let C in i){let L=i[C];if(L[v.id]===void 0)continue;let B=L[v.id];for(let k in B)u(B[k].object),delete B[k];delete L[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Ug(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function o(h,u,f){f!==0&&(n.drawArraysInstanced(i,h,u,f),e.update(u,i,f))}function a(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,i,1)}function l(h,u,f,c){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],u[g],c[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,u,0,c,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*c[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==bn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Dn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function Fg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||s;return s=c,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=u(f,c,0)},this.setState=function(f,c,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):h();else{let b=r?0:i,S=b*4,y=p.clippingState||null;l.value=y,y=u(g,c,S,d);for(let w=0;w!==S;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,c,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,b=c.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Og(n){let t=new WeakMap;function e(o,a){return a===ua?o.mapping=Qi:a===fa&&(o.mapping=ts),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===fa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Go(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Gs=4,Nu=[.125,.215,.35,.446,.526,.582],rs=20,Dc=new Os,Fu=new ae,Uc=null,Nc=0,Fc=0,Oc=!1,ss=(1+Math.sqrt(5))/2,Hs=1/ss,Ou=[new O(-ss,Hs,0),new O(ss,Hs,0),new O(-Hs,0,ss),new O(Hs,0,ss),new O(0,ss,-Hs),new O(0,ss,Hs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bg=new O,ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Bg}=r;Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:zs,format:bn,colorSpace:$i,depthBuffer:!1},s=Bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=kg(r,t,e)}return s}_compileMaterial(t){let e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,i,s,r){let l=new sn(90,1,e,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,d=f.toneMapping;f.getClearColor(Fu),f.toneMapping=hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new xr({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new ke(new Xe,_),p=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Fu),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):y===1?(l.up.set(0,0,h[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,h[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let w=this._cubeSize;$a(s,y*w,S>2?w:0,w,w),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=c,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$a(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Dc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ke(this._lodPlanes[s],h),c=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],b=0;for(let A=0;A<rs;++A){let R=A/_,M=Math.exp(-R*R/2);p.push(M),A===0?b+=M:A<m&&(b+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:S}=this;c.dTheta.value=g,c.mipInt.value=S-i;let y=this._sizeLods[s],w=3*y*(s>S-Gs?s-S+Gs:0),T=4*(this._cubeSize-y);$a(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(f,Dc)}};function zg(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+Nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Gs?l=Nu[o-n+Gs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,f=1+h,c=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),S=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,R=T>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(M,_*g*T),S.set(c,m*g*T);let v=[T,T,T,T,T,T];y.set(v,p*g*T)}let w=new Pe;w.setAttribute("position",new We(b,_)),w.setAttribute("uv",new We(S,m)),w.setAttribute("faceIndex",new We(y,p)),t.push(w),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bu(n,t,e){let i=new Hn(n,t,e);return i.texture.mapping=Nr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function kg(n,t,e){let i=new Float32Array(rs),s=new O(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function zu(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ku(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function Vg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===ua||l===fa,u=l===Qi||l===ts;if(h||u){let f=t.get(a),c=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new ja(n)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ja(n)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Hg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Gg(n,t,e,i){let s={},r=new WeakMap;function o(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",o),delete s[c.id];let d=r.get(c);d&&(t.remove(d),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(f,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(f){let c=f.attributes;for(let d in c)t.update(c[d],n.ARRAY_BUFFER)}function h(f){let c=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let S=0,y=b.length;S<y;S+=3){let w=b[S+0],T=b[S+1],A=b[S+2];c.push(w,T,T,A,A,w)}}else if(g!==void 0){let b=g.array;_=g.version;for(let S=0,y=b.length/3-1;S<y;S+=3){let w=S+0,T=S+1,A=S+2;c.push(w,T,T,A,A,w)}}else return;let m=new(Cc(c)?yr:vr)(c,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let c=r.get(f);if(c){let d=f.index;d!==null&&c.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Wg(n,t,e){let i;function s(c){i=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,d){n.drawElements(i,d,r,c*o),e.update(d,i,1)}function h(c,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,c*o,g),e.update(d,i,g))}function u(c,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,c,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(c,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)h(c[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,c,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Xg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,t,e){let i=new WeakMap,s=new Se;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,c=i.get(a);if(c===void 0||c.count!==f){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};c!==void 0&&c.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*f),A=new gr(T,y,w,f);A.type=Dn,A.needsUpdate=!0;let R=S*4;for(let v=0;v<f;v++){let C=m[v],L=p[v],B=b[v],k=y*w*4*v;for(let W=0;W<C.count;W++){let X=W*R;d===!0&&(s.fromBufferAttribute(C,W),T[k+X+0]=s.x,T[k+X+1]=s.y,T[k+X+2]=s.z,T[k+X+3]=0),g===!0&&(s.fromBufferAttribute(L,W),T[k+X+4]=s.x,T[k+X+5]=s.y,T[k+X+6]=s.z,T[k+X+7]=0),_===!0&&(s.fromBufferAttribute(B,W),T[k+X+8]=s.x,T[k+X+9]=s.y,T[k+X+10]=s.z,T[k+X+11]=B.itemSize===4?s.w:1)}}c={count:f,texture:A,size:new te(y,w)},i.set(a,c),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function Yg(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var of=new $e,Vu=new Er(1,1),af=new gr,lf=new Vo,cf=new Sr,Hu=[],Gu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Xs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tl(n,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;qu.set(i),n.uniformMatrix2fv(this.addr,!1,qu),De(e,i)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Xu.set(i),n.uniformMatrix3fv(this.addr,!1,Xu),De(e,i)}}function t0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Wu.set(i),n.uniformMatrix4fv(this.addr,!1,Wu),De(e,i)}}function e0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function i0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function s0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function r0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function c0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vu.compareFunction=Ec,r=Vu):r=of,e.setTexture2D(t||r,s)}function h0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lf,s)}function u0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cf,s)}function f0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||af,s)}function d0(n){switch(n){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return jg;case 35675:return Qg;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return f0}}function p0(n,t){n.uniform1fv(this.addr,t)}function m0(n,t){let e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function g0(n,t){let e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function _0(n,t){let e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function x0(n,t){let e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v0(n,t){let e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y0(n,t){let e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M0(n,t){n.uniform1iv(this.addr,t)}function S0(n,t){n.uniform2iv(this.addr,t)}function b0(n,t){n.uniform3iv(this.addr,t)}function w0(n,t){n.uniform4iv(this.addr,t)}function T0(n,t){n.uniform1uiv(this.addr,t)}function E0(n,t){n.uniform2uiv(this.addr,t)}function A0(n,t){n.uniform3uiv(this.addr,t)}function C0(n,t){n.uniform4uiv(this.addr,t)}function R0(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||of,r[o])}function I0(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lf,r[o])}function P0(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cf,r[o])}function L0(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||af,r[o])}function D0(n){switch(n){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return x0;case 35675:return v0;case 35676:return y0;case 5124:case 35670:return M0;case 35667:case 35671:return S0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return E0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}var zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d0(e.type)}},kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D0(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Yu(n,t){n.seq.push(t),n.map[t.id]=t}function U0(n,t,e){let i=n.name,s=i.length;for(Bc.lastIndex=0;;){let r=Bc.exec(i),o=Bc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Yu(e,h===void 0?new zc(a,n,t):new kc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Vc(a),Yu(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var N0=37297,F0=0;function O0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ju=new qt;function B0(n){ne._getMatrix(Ju,ne.workingColorSpace,n);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case dr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $u(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O0(n.getShaderSource(t),a)}else return r}function z0(n,t){let e=B0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k0(n,t){let e;switch(t){case uu:e="Linear";break;case fu:e="Reinhard";break;case du:e="Cineon";break;case pu:e="ACESFilmic";break;case gu:e="AgX";break;case _u:e="Neutral";break;case mu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new O;function V0(){ne.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function G0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Hr(n){return n!==""}function Ku(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ju(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(X0,Y0)}var q0=new Map;function Y0(n,t){let e=Yt[t];if(e===void 0){let i=q0.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(n){return n.replace(Z0,J0)}function J0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function K0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Q0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _c:t="ENVMAP_BLENDING_MULTIPLY";break;case cu:t="ENVMAP_BLENDING_MIX";break;case hu:t="ENVMAP_BLENDING_ADD";break}return t}function t_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function e_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$0(e),h=K0(e),u=j0(e),f=Q0(e),c=t_(e),d=H0(e),g=G0(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(m=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==hi?k0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,z0("linearToOutputTexel",e.outputColorSpace),V0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Hc(o),o=Ku(o,e),o=ju(o,e),a=Hc(a),a=Ku(a,e),a=ju(a,e),o=Qu(o),a=Qu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,y=b+p+a,w=Zu(s,s.VERTEX_SHADER,S),T=Zu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(T)||"",W=L.trim(),X=B.trim(),tt=k.trim(),G=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,T);else{let ct=$u(s,w,"vertex"),yt=$u(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ct+`
`+yt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||tt==="")&&(rt=!1);rt&&(C.diagnostics={runnable:G,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(w),s.deleteShader(T),R=new Ws(s,_),M=W0(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,N0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var n_=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(n,t,e,i,s,r,o){let a=new Ds,l=new Gc,h=new Set,u=[],f=s.logarithmicDepthBuffer,c=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,v,C,L,B){let k=L.fog,W=B.geometry,X=M.isMeshStandardMaterial?L.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),G=tt&&tt.mapping===Nr?tt.image.height:null,rt=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=ct!==void 0?ct.length:0,wt=0;W.morphAttributes.position!==void 0&&(wt=1),W.morphAttributes.normal!==void 0&&(wt=2),W.morphAttributes.color!==void 0&&(wt=3);let kt,Pt,Vt,J;if(rt){let se=Yn[rt];kt=se.vertexShader,Pt=se.fragmentShader}else kt=M.vertexShader,Pt=M.fragmentShader,l.update(M),Vt=l.getVertexShaderID(M),J=l.getFragmentShaderID(M);let nt=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),ht=B.isInstancedMesh===!0,St=B.isBatchedMesh===!0,Ht=!!M.map,pe=!!M.matcap,D=!!tt,ie=!!M.aoMap,Ot=!!M.lightMap,Et=!!M.bumpMap,gt=!!M.normalMap,jt=!!M.displacementMap,bt=!!M.emissiveMap,Gt=!!M.metalnessMap,ce=!!M.roughnessMap,ee=M.anisotropy>0,I=M.clearcoat>0,E=M.dispersion>0,H=M.iridescence>0,$=M.sheen>0,j=M.transmission>0,K=ee&&!!M.anisotropyMap,Dt=I&&!!M.clearcoatMap,dt=I&&!!M.clearcoatNormalMap,Rt=I&&!!M.clearcoatRoughnessMap,At=H&&!!M.iridescenceMap,lt=H&&!!M.iridescenceThicknessMap,Mt=$&&!!M.sheenColorMap,Bt=$&&!!M.sheenRoughnessMap,xt=!!M.specularMap,mt=!!M.specularColorMap,Wt=!!M.specularIntensityMap,z=j&&!!M.transmissionMap,it=j&&!!M.thicknessMap,ft=!!M.gradientMap,Tt=!!M.alphaMap,at=M.alphaTest>0,Q=!!M.alphaHash,Ct=!!M.extensions,Xt=hi;M.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let he={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:kt,fragmentShader:Pt,defines:M.defines,customVertexShaderID:Vt,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:St,batchingColor:St&&B._colorsTexture!==null,instancing:ht,instancingColor:ht&&B.instanceColor!==null,instancingMorph:ht&&B.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:$i,alphaToCoverage:!!M.alphaToCoverage,map:Ht,matcap:pe,envMap:D,envMapMode:D&&tt.mapping,envMapCubeUVHeight:G,aoMap:ie,lightMap:Ot,bumpMap:Et,normalMap:gt,displacementMap:c&&jt,emissiveMap:bt,normalMapObjectSpace:gt&&M.normalMapType===Su,normalMapTangentSpace:gt&&M.normalMapType===Mu,metalnessMap:Gt,roughnessMap:ce,anisotropy:ee,anisotropyMap:K,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Rt,dispersion:E,iridescence:H,iridescenceMap:At,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:Mt,sheenRoughnessMap:Bt,specularMap:xt,specularColorMap:mt,specularIntensityMap:Wt,transmission:j,transmissionMap:z,thicknessMap:it,gradientMap:ft,opaque:M.transparent===!1&&M.blending===Zi&&M.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:Q,combine:M.combine,mapUv:Ht&&_(M.map.channel),aoMapUv:ie&&_(M.aoMap.channel),lightMapUv:Ot&&_(M.lightMap.channel),bumpMapUv:Et&&_(M.bumpMap.channel),normalMapUv:gt&&_(M.normalMap.channel),displacementMapUv:jt&&_(M.displacementMap.channel),emissiveMapUv:bt&&_(M.emissiveMap.channel),metalnessMapUv:Gt&&_(M.metalnessMap.channel),roughnessMapUv:ce&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:Dt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(M.sheenRoughnessMap.channel),specularMapUv:xt&&_(M.specularMap.channel),specularColorMapUv:mt&&_(M.specularColorMap.channel),specularIntensityMapUv:Wt&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:it&&_(M.thicknessMap.channel),alphaMapUv:Tt&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(gt||ee),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Ht||Tt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:wt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Ht&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&M.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return he.vertexUv1s=h.has(1),he.vertexUv2s=h.has(2),he.vertexUv3s=h.has(3),h.clear(),he}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(v,M),S(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=g[M.type],C;if(v){let L=Yn[v];C=Du.clone(L.uniforms)}else C=M.uniforms;return C}function w(M,v){let C;for(let L=0,B=u.length;L<B;L++){let k=u[L];if(k.cacheKey===v){C=k,++C.usedTimes;break}}return C===void 0&&(C=new e_(n,v,M,r),u.push(C)),C}function T(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function s_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function r_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,c,d,g,_,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:c,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=c,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,c,d,g,_,m){let p=o(f,c,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,c,d,g,_,m){let p=o(f,c,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,c){e.length>1&&e.sort(f||r_),i.length>1&&i.sort(c||ef),s.length>1&&s.sort(c||ef)}function u(){for(let f=t,c=n.length;f<c;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function o_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nf,n.set(i,[o])):s>=r.length?(o=new nf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ae};break;case"SpotLight":e={position:new O,direction:new O,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function l_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var c_=0;function h_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function u_(n){let t=new a_,e=l_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let s=new O,r=new xe,o=new xe;function a(h){let u=0,f=0,c=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,S=0,y=0,w=0,T=0,A=0;h.sort(h_);for(let M=0,v=h.length;M<v;M++){let C=h[M],L=C.color,B=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*B,f+=L.g*B,c+=L.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],B);A++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=X,d++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(L).multiplyScalar(B),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[_]=X;let tt=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,tt.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=tt.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=W,y++}_++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(L).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let tt=C.shadow,G=e.get(C);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=c;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=A,i.version=c_++)}function l(h,u){let f=0,c=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,b=h.length;p<b;p++){let S=h[p];if(S.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=i.point[c];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),c++}else if(S.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function sf(n){let t=new u_(n),e=[],i=[];function s(u){h.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function f_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sf(n),t.set(s,[a])):r>=o.length?(a=new sf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(n,t,e){let i=new Tr,s=new te,r=new te,o=new Se,a=new qo({depthPacking:yu}),l=new Yo,h={},u=e.maxTextureSize,f={[ai]:Ke,[Ke]:ai,[Sn]:Sn},c=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ke(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ci),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=p!==Xn&&this.type===Xn,k=p===Xn&&this.type!==Xn;for(let W=0,X=T.length;W<X;W++){let tt=T[W],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let rt=G.getFrameExtents();if(s.multiply(rt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,G.mapSize.y=r.y)),G.map===null||B===!0||k===!0){let yt=this.type!==Xn?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new Hn(s.x,s.y,yt),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ct=G.getViewportCount();for(let yt=0;yt<ct;yt++){let wt=G.getViewport(yt);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),L.viewport(o),G.updateMatrices(tt,yt),i=G.getFrustum(),y(A,R,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Xn&&b(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,C)};function b(T,A){let R=t.update(_);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(s.x,s.y)),c.uniforms.shadow_pass.value=T.map.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,c,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,d,_,null)}function S(T,A,R,M){let v=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=v.uuid,B=A.uuid,k=h[L];k===void 0&&(k={},h[L]=k);let W=k[B];W===void 0&&(W=v.clone(),k[B]=W,A.addEventListener("dispose",w)),v=W}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=n.properties.get(v);L.light=R}return v}function y(T,A,R,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Xn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let B=t.update(T),k=T.material;if(Array.isArray(k)){let W=B.groups;for(let X=0,tt=W.length;X<tt;X++){let G=W[X],rt=k[G.materialIndex];if(rt&&rt.visible){let ct=S(T,rt,M,v);T.onBeforeShadow(n,T,A,R,B,ct,G),n.renderBufferDirect(R,null,B,ct,T,G),T.onAfterShadow(n,T,A,R,B,ct,G)}}}else if(k.visible){let W=S(T,k,M,v);T.onBeforeShadow(n,T,A,R,B,W,null),n.renderBufferDirect(R,null,B,W,T,null),T.onAfterShadow(n,T,A,R,B,W,null)}}let L=T.children;for(let B=0,k=L.length;B<k;B++)y(L[B],A,R,M,v)}function w(T){T.target.removeEventListener("dispose",w);for(let R in h){let M=h[R],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var g_={[sa]:ra,[oa]:ca,[aa]:ha,[Ji]:la,[ra]:sa,[ca]:oa,[ha]:aa,[la]:Ji};function __(n,t){function e(){let z=!1,it=new Se,ft=null,Tt=new Se(0,0,0,0);return{setMask:function(at){ft!==at&&!z&&(n.colorMask(at,at,at,at),ft=at)},setLocked:function(at){z=at},setClear:function(at,Q,Ct,Xt,he){he===!0&&(at*=Xt,Q*=Xt,Ct*=Xt),it.set(at,Q,Ct,Xt),Tt.equals(it)===!1&&(n.clearColor(at,Q,Ct,Xt),Tt.copy(it))},reset:function(){z=!1,ft=null,Tt.set(-1,0,0,0)}}}function i(){let z=!1,it=!1,ft=null,Tt=null,at=null;return{setReversed:function(Q){if(it!==Q){let Ct=t.get("EXT_clip_control");Q?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),it=Q;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return it},setTest:function(Q){Q?nt(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(Q){ft!==Q&&!z&&(n.depthMask(Q),ft=Q)},setFunc:function(Q){if(it&&(Q=g_[Q]),Tt!==Q){switch(Q){case sa:n.depthFunc(n.NEVER);break;case ra:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case Ji:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case la:n.depthFunc(n.GEQUAL);break;case ca:n.depthFunc(n.GREATER);break;case ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=Q}},setLocked:function(Q){z=Q},setClear:function(Q){at!==Q&&(it&&(Q=1-Q),n.clearDepth(Q),at=Q)},reset:function(){z=!1,ft=null,Tt=null,at=null,it=!1}}}function s(){let z=!1,it=null,ft=null,Tt=null,at=null,Q=null,Ct=null,Xt=null,he=null;return{setTest:function(se){z||(se?nt(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(se){it!==se&&!z&&(n.stencilMask(se),it=se)},setFunc:function(se,mn,gn){(ft!==se||Tt!==mn||at!==gn)&&(n.stencilFunc(se,mn,gn),ft=se,Tt=mn,at=gn)},setOp:function(se,mn,gn){(Q!==se||Ct!==mn||Xt!==gn)&&(n.stencilOp(se,mn,gn),Q=se,Ct=mn,Xt=gn)},setLocked:function(se){z=se},setClear:function(se){he!==se&&(n.clearStencil(se),he=se)},reset:function(){z=!1,it=null,ft=null,Tt=null,at=null,Q=null,Ct=null,Xt=null,he=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,u={},f={},c=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,y=null,w=null,T=null,A=new ae(0,0,0),R=0,M=!1,v=null,C=null,L=null,B=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=tt>=2);let rt=null,ct={},yt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),kt=new Se().fromArray(yt),Pt=new Se().fromArray(wt);function Vt(z,it,ft,Tt){let at=new Uint8Array(4),Q=n.createTexture();n.bindTexture(z,Q),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ft;Ct++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(it+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return Q}let J={};J[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Ji),Et(!1),gt(fc),nt(n.CULL_FACE),ie(ci);function nt(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function pt(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ht(z,it){return f[z]!==it?(n.bindFramebuffer(z,it),f[z]=it,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=it),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=it),!0):!1}function St(z,it){let ft=d,Tt=!1;if(z){ft=c.get(it),ft===void 0&&(ft=[],c.set(it,ft));let at=z.textures;if(ft.length!==at.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ct=at.length;Q<Ct;Q++)ft[Q]=n.COLOR_ATTACHMENT0+Q;ft.length=at.length,Tt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(ft)}function Ht(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let pe={[Ai]:n.FUNC_ADD,[qh]:n.FUNC_SUBTRACT,[Yh]:n.FUNC_REVERSE_SUBTRACT};pe[Zh]=n.MIN,pe[Jh]=n.MAX;let D={[$h]:n.ZERO,[Kh]:n.ONE,[jh]:n.SRC_COLOR,[Do]:n.SRC_ALPHA,[su]:n.SRC_ALPHA_SATURATE,[nu]:n.DST_COLOR,[tu]:n.DST_ALPHA,[Qh]:n.ONE_MINUS_SRC_COLOR,[Uo]:n.ONE_MINUS_SRC_ALPHA,[iu]:n.ONE_MINUS_DST_COLOR,[eu]:n.ONE_MINUS_DST_ALPHA,[ru]:n.CONSTANT_COLOR,[ou]:n.ONE_MINUS_CONSTANT_COLOR,[au]:n.CONSTANT_ALPHA,[lu]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(z,it,ft,Tt,at,Q,Ct,Xt,he,se){if(z===ci){_===!0&&(pt(n.BLEND),_=!1);return}if(_===!1&&(nt(n.BLEND),_=!0),z!==Xh){if(z!==m||se!==M){if((p!==Ai||y!==Ai)&&(n.blendEquation(n.FUNC_ADD),p=Ai,y=Ai),se)switch(z){case Zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFunc(n.ONE,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,S=null,w=null,T=null,A.set(0,0,0),R=0,m=z,M=se}return}at=at||it,Q=Q||ft,Ct=Ct||Tt,(it!==p||at!==y)&&(n.blendEquationSeparate(pe[it],pe[at]),p=it,y=at),(ft!==b||Tt!==S||Q!==w||Ct!==T)&&(n.blendFuncSeparate(D[ft],D[Tt],D[Q],D[Ct]),b=ft,S=Tt,w=Q,T=Ct),(Xt.equals(A)===!1||he!==R)&&(n.blendColor(Xt.r,Xt.g,Xt.b,he),A.copy(Xt),R=he),m=z,M=!1}function Ot(z,it){z.side===Sn?pt(n.CULL_FACE):nt(n.CULL_FACE);let ft=z.side===Ke;it&&(ft=!ft),Et(ft),z.blending===Zi&&z.transparent===!1?ie(ci):ie(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Tt=z.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function gt(z){z!==Hh?(nt(n.CULL_FACE),z!==C&&(z===fc?n.cullFace(n.BACK):z===Gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),C=z}function jt(z){z!==L&&(X&&n.lineWidth(z),L=z)}function bt(z,it,ft){z?(nt(n.POLYGON_OFFSET_FILL),(B!==it||k!==ft)&&(n.polygonOffset(it,ft),B=it,k=ft)):pt(n.POLYGON_OFFSET_FILL)}function Gt(z){z?nt(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function ce(z){z===void 0&&(z=n.TEXTURE0+W-1),rt!==z&&(n.activeTexture(z),rt=z)}function ee(z,it,ft){ft===void 0&&(rt===null?ft=n.TEXTURE0+W-1:ft=rt);let Tt=ct[ft];Tt===void 0&&(Tt={type:void 0,texture:void 0},ct[ft]=Tt),(Tt.type!==z||Tt.texture!==it)&&(rt!==ft&&(n.activeTexture(ft),rt=ft),n.bindTexture(z,it||J[z]),Tt.type=z,Tt.texture=it)}function I(){let z=ct[rt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){kt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),kt.copy(z))}function Bt(z){Pt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Pt.copy(z))}function xt(z,it){let ft=h.get(it);ft===void 0&&(ft=new WeakMap,h.set(it,ft));let Tt=ft.get(z);Tt===void 0&&(Tt=n.getUniformBlockIndex(it,z.name),ft.set(z,Tt))}function mt(z,it){let Tt=h.get(it).get(z);l.get(it)!==Tt&&(n.uniformBlockBinding(it,Tt,z.__bindingPointIndex),l.set(it,Tt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},rt=null,ct={},f={},c=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,y=null,w=null,T=null,A=new ae(0,0,0),R=0,M=!1,v=null,C=null,L=null,B=null,k=null,kt.set(0,0,n.canvas.width,n.canvas.height),Pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:pt,bindFramebuffer:ht,drawBuffers:St,useProgram:Ht,setBlending:ie,setMaterial:Ot,setFlipSided:Et,setCullFace:gt,setLineWidth:jt,setPolygonOffset:bt,setScissorTest:Gt,activeTexture:ce,bindTexture:ee,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:At,texImage3D:lt,updateUBOMapping:xt,uniformBlockBinding:mt,texStorage2D:dt,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:K,compressedTexSubImage3D:Dt,scissor:Mt,viewport:Bt,reset:Wt}}function x_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,u=new WeakMap,f,c=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):mr("canvas")}function _(I,E,H){let $=1,j=ee(I);if((j.width>H||j.height>H)&&($=H/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor($*j.width),Dt=Math.floor($*j.height);f===void 0&&(f=g(K,Dt));let dt=E?g(K,Dt):f;return dt.width=K,dt.height=Dt,dt.getContext("2d").drawImage(I,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+Dt+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,E,H,$,j=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=E;if(E===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),E===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Dt=j?dr:ne.getTransfer($);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Dt===ge?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(I,E){let H;return I?E===null||E===Ui||E===ks?H=n.DEPTH24_STENCIL8:E===Dn?H=n.DEPTH32F_STENCIL8:E===Bs&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===ks?H=n.DEPTH_COMPONENT24:E===Dn?H=n.DEPTH_COMPONENT32F:E===Bs&&(H=n.DEPTH_COMPONENT16),H}function w(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=I.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&u.delete(E)}function A(I){let E=I.target;E.removeEventListener("dispose",A),v(E)}function R(I){let E=i.get(I);if(E.__webglInit===void 0)return;let H=I.source,$=c.get(H);if($){let j=$[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(I),Object.keys($).length===0&&c.delete(H)}i.remove(I)}function M(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let H=I.source,$=c.get(H);delete $[E.__cacheKey],o.memory.textures--}function v(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let j=0;j<E.__webglFramebuffer[$].length;j++)n.deleteFramebuffer(E.__webglFramebuffer[$][j]);else n.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)n.deleteFramebuffer(E.__webglFramebuffer[$]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=I.textures;for(let $=0,j=H.length;$<j;$++){let K=i.get(H[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(I)}let C=0;function L(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function k(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function W(I,E){let H=i.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,I,E);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function X(I,E){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function tt(I,E){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){J(H,I,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function G(I,E){let H=i.get(I);if(I.version>0&&H.__version!==I.version){nt(H,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let rt={[No]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},ct={[rn]:n.NEAREST,[xu]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},yt={[bu]:n.NEVER,[Ru]:n.ALWAYS,[wu]:n.LESS,[Ec]:n.LEQUAL,[Tu]:n.EQUAL,[Cu]:n.GEQUAL,[Eu]:n.GREATER,[Au]:n.NOTEQUAL};function wt(I,E){if(E.type===Dn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===da||E.magFilter===Fr||E.magFilter===Di||E.minFilter===Ln||E.minFilter===da||E.minFilter===Fr||E.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,rt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ct[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==Fr&&E.minFilter!==Di||E.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function kt(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));let $=E.source,j=c.get($);j===void 0&&(j={},c.set($,j));let K=k(E);if(K!==I.__cacheKey){j[K]===void 0&&(j[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[K].usedTimes++;let Dt=j[I.__cacheKey];Dt!==void 0&&(j[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(E)),I.__cacheKey=K,I.__webglTexture=j[K].texture}return H}function Pt(I,E,H){return Math.floor(Math.floor(I/H)/E)}function Vt(I,E,H,$){let K=I.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,$,E.data);else{K.sort((lt,Mt)=>lt.start-Mt.start);let Dt=0;for(let lt=1;lt<K.length;lt++){let Mt=K[Dt],Bt=K[lt],xt=Mt.start+Mt.count,mt=Pt(Bt.start,E.width,4),Wt=Pt(Mt.start,E.width,4);Bt.start<=xt+1&&mt===Wt&&Pt(Bt.start+Bt.count-1,E.width,4)===mt?Mt.count=Math.max(Mt.count,Bt.start+Bt.count-Mt.start):(++Dt,K[Dt]=Bt)}K.length=Dt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let lt=0,Mt=K.length;lt<Mt;lt++){let Bt=K[lt],xt=Math.floor(Bt.start/4),mt=Math.ceil(Bt.count/4),Wt=xt%E.width,z=Math.floor(xt/E.width),it=mt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Wt,z,it,ft,H,$,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function J(I,E,H){let $=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=n.TEXTURE_3D);let j=kt(I,E),K=E.source;e.bindTexture($,I.__webglTexture,n.TEXTURE0+H);let Dt=i.get(K);if(K.version!==Dt.__version||j===!0){e.activeTexture(n.TEXTURE0+H);let dt=ne.getPrimaries(ne.workingColorSpace),Rt=E.colorSpace===ui?null:ne.getPrimaries(E.colorSpace),At=E.colorSpace===ui||dt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let lt=_(E.image,!1,s.maxTextureSize);lt=ce(E,lt);let Mt=r.convert(E.format,E.colorSpace),Bt=r.convert(E.type),xt=S(E.internalFormat,Mt,Bt,E.colorSpace,E.isVideoTexture);wt($,E);let mt,Wt=E.mipmaps,z=E.isVideoTexture!==!0,it=Dt.__version===void 0||j===!0,ft=K.dataReady,Tt=w(E,lt);if(E.isDepthTexture)xt=y(E.format===Vs,E.type),it&&(z?e.texStorage2D(n.TEXTURE_2D,1,xt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,xt,lt.width,lt.height,0,Mt,Bt,null));else if(E.isDataTexture)if(Wt.length>0){z&&it&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,Wt[0].width,Wt[0].height);for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],z?ft&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,mt.width,mt.height,Mt,Bt,mt.data):e.texImage2D(n.TEXTURE_2D,at,xt,mt.width,mt.height,0,Mt,Bt,mt.data);E.generateMipmaps=!1}else z?(it&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,lt.width,lt.height),ft&&Vt(E,lt,Mt,Bt)):e.texImage2D(n.TEXTURE_2D,0,xt,lt.width,lt.height,0,Mt,Bt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,xt,Wt[0].width,Wt[0].height,lt.depth);for(let at=0,Q=Wt.length;at<Q;at++)if(mt=Wt[at],E.format!==bn)if(Mt!==null)if(z){if(ft)if(E.layerUpdates.size>0){let Ct=Lc(mt.width,mt.height,E.format,E.type);for(let Xt of E.layerUpdates){let he=mt.data.subarray(Xt*Ct/mt.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Xt,mt.width,mt.height,1,Mt,he)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,lt.depth,Mt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,xt,mt.width,mt.height,lt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,lt.depth,Mt,Bt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,xt,mt.width,mt.height,lt.depth,0,Mt,Bt,mt.data)}else{z&&it&&e.texStorage2D(n.TEXTURE_2D,Tt,xt,Wt[0].width,Wt[0].height);for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],E.format!==bn?Mt!==null?z?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,mt.width,mt.height,Mt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,xt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ft&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,mt.width,mt.height,Mt,Bt,mt.data):e.texImage2D(n.TEXTURE_2D,at,xt,mt.width,mt.height,0,Mt,Bt,mt.data)}else if(E.isDataArrayTexture)if(z){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,xt,lt.width,lt.height,lt.depth),ft)if(E.layerUpdates.size>0){let at=Lc(lt.width,lt.height,E.format,E.type);for(let Q of E.layerUpdates){let Ct=lt.data.subarray(Q*at/lt.data.BYTES_PER_ELEMENT,(Q+1)*at/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,Mt,Bt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Bt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,lt.width,lt.height,lt.depth,0,Mt,Bt,lt.data);else if(E.isData3DTexture)z?(it&&e.texStorage3D(n.TEXTURE_3D,Tt,xt,lt.width,lt.height,lt.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Bt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,xt,lt.width,lt.height,lt.depth,0,Mt,Bt,lt.data);else if(E.isFramebufferTexture){if(it)if(z)e.texStorage2D(n.TEXTURE_2D,Tt,xt,lt.width,lt.height);else{let at=lt.width,Q=lt.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,xt,at,Q,0,Mt,Bt,null),at>>=1,Q>>=1}}else if(Wt.length>0){if(z&&it){let at=ee(Wt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,xt,at.width,at.height)}for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],z?ft&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Mt,Bt,mt):e.texImage2D(n.TEXTURE_2D,at,xt,Mt,Bt,mt);E.generateMipmaps=!1}else if(z){if(it){let at=ee(lt);e.texStorage2D(n.TEXTURE_2D,Tt,xt,at.width,at.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Bt,lt)}else e.texImage2D(n.TEXTURE_2D,0,xt,Mt,Bt,lt);m(E)&&p($),Dt.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function nt(I,E,H){if(E.image.length!==6)return;let $=kt(I,E),j=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let K=i.get(j);if(j.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+H);let Dt=ne.getPrimaries(ne.workingColorSpace),dt=E.colorSpace===ui?null:ne.getPrimaries(E.colorSpace),Rt=E.colorSpace===ui||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!At&&!lt?Mt[Q]=_(E.image[Q],!0,s.maxCubemapSize):Mt[Q]=lt?E.image[Q].image:E.image[Q],Mt[Q]=ce(E,Mt[Q]);let Bt=Mt[0],xt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),Wt=S(E.internalFormat,xt,mt,E.colorSpace),z=E.isVideoTexture!==!0,it=K.__version===void 0||$===!0,ft=j.dataReady,Tt=w(E,Bt);wt(n.TEXTURE_CUBE_MAP,E);let at;if(At){z&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Wt,Bt.width,Bt.height);for(let Q=0;Q<6;Q++){at=Mt[Q].mipmaps;for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct];E.format!==bn?xt!==null?z?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Xt.width,Xt.height,xt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Xt.width,Xt.height,xt,mt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Wt,Xt.width,Xt.height,0,xt,mt,Xt.data)}}}else{if(at=E.mipmaps,z&&it){at.length>0&&Tt++;let Q=ee(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,xt,mt,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Mt[Q].width,Mt[Q].height,0,xt,mt,Mt[Q].data);for(let Ct=0;Ct<at.length;Ct++){let he=at[Ct].image[Q].image;z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,he.width,he.height,xt,mt,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Wt,he.width,he.height,0,xt,mt,he.data)}}else{z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt,mt,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,xt,mt,Mt[Q]);for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct];z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,xt,mt,Xt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Wt,xt,mt,Xt.image[Q])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),K.__version=j.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pt(I,E,H,$,j,K){let Dt=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),Rt=S(H.internalFormat,Dt,dt,H.colorSpace),At=i.get(E),lt=i.get(H);if(lt.__renderTarget=E,!At.__hasExternalTextures){let Mt=Math.max(1,E.width>>K),Bt=Math.max(1,E.height>>K);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,K,Rt,Mt,Bt,E.depth,0,Dt,dt,null):e.texImage2D(j,K,Rt,Mt,Bt,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,lt.__webglTexture,0,jt(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,lt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(I,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let $=E.depthTexture,j=$&&$.isDepthTexture?$.type:null,K=y(E.stencilBuffer,j),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=jt(E);bt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let $=E.textures;for(let j=0;j<$.length;j++){let K=$[j],Dt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),Rt=S(K.internalFormat,Dt,dt,K.colorSpace),At=jt(E);H&&bt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Rt,E.width,E.height):bt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Rt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let j=$.__webglTexture,K=jt(E);if(E.depthTexture.format===Is)bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(E.depthTexture.format===Vs)bt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ht(I){let E=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=$}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?St(E.__webglFramebuffer[0],I):St(E.__webglFramebuffer,I)}else if(H){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=n.createRenderbuffer(),ht(E.__webglDepthbuffer[$],I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,K)}}else{let $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ht(E.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(I,E,H){let $=i.get(I);E!==void 0&&pt($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ht(I)}function D(I){let E=I.texture,H=i.get(I),$=i.get(E);I.addEventListener("dispose",A);let j=I.textures,K=I.isWebGLCubeRenderTarget===!0,Dt=j.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=E.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)H.__webglFramebuffer[dt][Rt]=n.createFramebuffer()}else H.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)H.__webglFramebuffer[dt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,Rt=j.length;dt<Rt;dt++){let At=i.get(j[dt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let Rt=j[dt];H.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let At=r.convert(Rt.format,Rt.colorSpace),lt=r.convert(Rt.type),Mt=S(Rt.internalFormat,At,lt,Rt.colorSpace,I.isXRRenderTarget===!0),Bt=jt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Mt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),wt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)pt(H.__webglFramebuffer[dt][Rt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Rt);else pt(H.__webglFramebuffer[dt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let dt=0,Rt=j.length;dt<Rt;dt++){let At=j[dt],lt=i.get(At),Mt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),wt(Mt,At),pt(H.__webglFramebuffer,I,At,n.COLOR_ATTACHMENT0+dt,Mt,0),m(At)&&p(Mt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),wt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)pt(H.__webglFramebuffer[Rt],I,E,n.COLOR_ATTACHMENT0,dt,Rt);else pt(H.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,dt,0);m(E)&&p(dt),e.unbindTexture()}I.depthBuffer&&Ht(I)}function ie(I){let E=I.textures;for(let H=0,$=E.length;H<$;H++){let j=E[H];if(m(j)){let K=b(I),Dt=i.get(j).__webglTexture;e.bindTexture(K,Dt),p(K),e.unbindTexture()}}}let Ot=[],Et=[];function gt(I){if(I.samples>0){if(bt(I)===!1){let E=I.textures,H=I.width,$=I.height,j=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),dt=E.length>1;if(dt)for(let At=0;At<E.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Rt=I.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);let lt=i.get(E[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,j,n.NEAREST),l===!0&&(Ot.length=0,Et.length=0,Ot.push(n.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ot.push(K),Et.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let At=0;At<E.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);let lt=i.get(E[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function jt(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function ce(I,E){let H=I.colorSpace,$=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==$i&&H!==ui&&(ne.getTransfer(H)===ge?($!==bn||j!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=pe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=bt}function v_(n,t){function e(i,s=ui){let r,o=ne.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return n.BYTE;if(i===yc)return n.SHORT;if(i===Bs)return n.UNSIGNED_SHORT;if(i===pa)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===zs)return n.HALF_FLOAT;if(i===bc)return n.ALPHA;if(i===wc)return n.RGB;if(i===bn)return n.RGBA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===_a)return n.RED;if(i===xa)return n.RED_INTEGER;if(i===Tc)return n.RG;if(i===va)return n.RG_INTEGER;if(i===ya)return n.RGBA_INTEGER;if(i===Or||i===Br||i===zr||i===kr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===Sa||i===ba||i===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Ea||i===Aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===Ea)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Ra||i===Ia||i===Pa||i===La||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ia)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===La)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===Ga||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,f=null,c=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Xc,p={},b=e.getContextAttributes(),S=null,y=null,w=[],T=[],A=new te,R=null,M=new sn;M.viewport=new Se;let v=new sn;v.viewport=new Se;let C=[M,v],L=new ia,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=w[J];return nt===void 0&&(nt=new Us,w[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=w[J];return nt===void 0&&(nt=new Us,w[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=w[J];return nt===void 0&&(nt=new Us,w[J]=nt),nt.getHandSpace()};function W(J){let nt=T.indexOf(J.inputSource);if(nt===-1)return;let pt=w[nt];pt!==void 0&&(pt.update(J.inputSource,J.frame,h||o),pt.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",tt);for(let J=0;J<w.length;J++){let nt=T[J];nt!==null&&(T[J]=null,w[J].disconnect(nt))}B=null,k=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(S),d=null,c=null,f=null,s=null,y=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ht=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=b.stencil?Vs:Is,ht=b.stencil?ks:Ui);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(Ht),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new Hn(c.textureWidth,c.textureHeight,{format:bn,type:qn,depthTexture:new Er(c.textureWidth,c.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{let pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hn(d.framebufferWidth,d.framebufferHeight,{format:bn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(J){for(let nt=0;nt<J.removed.length;nt++){let pt=J.removed[nt],ht=T.indexOf(pt);ht>=0&&(T[ht]=null,w[ht].disconnect(pt))}for(let nt=0;nt<J.added.length;nt++){let pt=J.added[nt],ht=T.indexOf(pt);if(ht===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=T.length){T.push(pt),ht=Ht;break}else if(T[Ht]===null){T[Ht]=pt,ht=Ht;break}if(ht===-1)break}let St=w[ht];St&&St.connect(pt)}}let G=new O,rt=new O;function ct(J,nt,pt){G.setFromMatrixPosition(nt.matrixWorld),rt.setFromMatrixPosition(pt.matrixWorld);let ht=G.distanceTo(rt),St=nt.projectionMatrix.elements,Ht=pt.projectionMatrix.elements,pe=St[14]/(St[10]-1),D=St[14]/(St[10]+1),ie=(St[9]+1)/St[5],Ot=(St[9]-1)/St[5],Et=(St[8]-1)/St[0],gt=(Ht[8]+1)/Ht[0],jt=pe*Et,bt=pe*gt,Gt=ht/(-Et+gt),ce=Gt*-Et;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ce),J.translateZ(Gt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),St[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let ee=pe+Gt,I=D+Gt,E=jt-ce,H=bt+(ht-ce),$=ie*D/I*ee,j=Ot*D/I*ee;J.projectionMatrix.makePerspective(E,H,$,j,ee,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function yt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let nt=J.near,pt=J.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),L.near=v.near=M.near=nt,L.far=v.far=M.far=pt,(B!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,k=L.far),L.layers.mask=J.layers.mask|6,M.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let ht=J.parent,St=L.cameras;yt(L,ht);for(let Ht=0;Ht<St.length;Ht++)yt(St[Ht],ht);St.length===2?ct(L,M,v):L.projectionMatrix.copy(M.projectionMatrix),wt(J,L,ht)};function wt(J,nt,pt){pt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(J){l=J,c!==null&&(c.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let kt=null;function Pt(J,nt){if(u=nt.getViewerPose(h||o),g=nt,u!==null){let pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ht=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,ht=!0);for(let D=0;D<pt.length;D++){let ie=pt[D],Ot=null;if(d!==null)Ot=d.getViewport(ie);else{let gt=f.getViewSubImage(c,ie);Ot=gt.viewport,D===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let Et=C[D];Et===void 0&&(Et=new sn,Et.layers.enable(D),Et.viewport=new Se,C[D]=Et),Et.matrix.fromArray(ie.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(ie.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),D===0&&(L.matrix.copy(Et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ht===!0&&L.cameras.push(Et)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let D=f.getDepthInformation(pt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<pt.length;D++){let ie=pt[D].camera;if(ie){let Ot=p[ie];Ot||(Ot=new Ar,p[ie]=Ot);let Et=f.getCameraImage(ie);Ot.sourceTexture=Et}}}}for(let pt=0;pt<w.length;pt++){let ht=T[pt],St=w[pt];ht!==null&&St!==void 0&&St.update(ht,nt,h||o)}kt&&kt(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Vt=new rf;Vt.setAnimationLoop(Pt),this.setAnimationLoop=function(J){kt=J},this.dispose=function(){}}},is=new on,S_=new xe;function b_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),c(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,y=b.envMapRotation;S&&(m.envMap.value=S,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(is)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function w_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let y=S.program;i.uniformBlockBinding(b,y)}function h(b,S){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(b,w);let T=t.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function u(b){let S=f();b.__bindingPointIndex=S;let y=n.createBuffer(),w=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(b){let S=s[b.id],y=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,A=y.length;T<A;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=R.length;M<v;M++){let C=R[M];if(d(C,T,M,w)===!0){let L=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],k=0;for(let W=0;W<B.length;W++){let X=B[W],tt=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,L+k,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,S,y,w){let T=b.value,A=S+"_"+y;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let S=b.uniforms,y=0,w=16;for(let A=0,R=S.length;A<R;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,C=M.length;v<C;v++){let L=M[v],B=Array.isArray(L.value)?L.value:[L.value];for(let k=0,W=B.length;k<W;k++){let X=B[k],tt=_(X),G=y%w,rt=G%tt.boundary,ct=G+rt;y+=rt,ct!==0&&w-ct<tt.storage&&(y+=w-ct),L.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=tt.storage}}}let T=y%w;return T>0&&(y+=w-T),b.__size=y,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Qa=class{constructor(t={}){let{canvas:e=Iu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=un;let T=0,A=0,R=null,M=-1,v=null,C=new Se,L=new Se,B=null,k=new ae(0),W=0,X=e.width,tt=e.height,G=1,rt=null,ct=null,yt=new Se(0,0,X,tt),wt=new Se(0,0,X,tt),kt=!1,Pt=new Tr,Vt=!1,J=!1,nt=new xe,pt=new O,ht=new Se,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function pe(){return R===null?G:1}let D=i;function ie(x,P){return e.getContext(x,P)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let P="webgl2";if(D=ie(P,x),D===null)throw ie(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ot,Et,gt,jt,bt,Gt,ce,ee,I,E,H,$,j,K,Dt,dt,Rt,At,lt,Mt,Bt,xt,mt,Wt;function z(){Ot=new Hg(D),Ot.init(),xt=new v_(D,Ot),Et=new Ng(D,Ot,t,xt),gt=new __(D,Ot),Et.reversedDepthBuffer&&c&&gt.buffers.depth.setReversed(!0),jt=new Xg(D),bt=new s_,Gt=new x_(D,Ot,gt,bt,Et,xt,jt),ce=new Og(y),ee=new Vg(y),I=new Kd(D),mt=new Dg(D,I),E=new Gg(D,I,jt,mt),H=new Yg(D,E,I,jt),lt=new qg(D,Et,Gt),dt=new Fg(bt),$=new i_(y,ce,ee,Ot,Et,mt,dt),j=new b_(y,bt),K=new o_,Dt=new f_(Ot),At=new Lg(y,ce,ee,gt,H,d,l),Rt=new m_(y,H,Et),Wt=new w_(D,jt,Et,gt),Mt=new Ug(D,Ot,jt),Bt=new Wg(D,Ot,jt),jt.programs=$.programs,y.capabilities=Et,y.extensions=Ot,y.properties=bt,y.renderLists=K,y.shadowMap=Rt,y.state=gt,y.info=jt}z();let it=new qc(y,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=Ot.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ot.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(x){x!==void 0&&(G=x,this.setSize(X,tt,!1))},this.getSize=function(x){return x.set(X,tt)},this.setSize=function(x,P,N=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,tt=P,e.width=Math.floor(x*G),e.height=Math.floor(P*G),N===!0&&(e.style.width=x+"px",e.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(X*G,tt*G).floor()},this.setDrawingBufferSize=function(x,P,N){X=x,tt=P,G=N,e.width=Math.floor(x*N),e.height=Math.floor(P*N),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(yt)},this.setViewport=function(x,P,N,F){x.isVector4?yt.set(x.x,x.y,x.z,x.w):yt.set(x,P,N,F),gt.viewport(C.copy(yt).multiplyScalar(G).round())},this.getScissor=function(x){return x.copy(wt)},this.setScissor=function(x,P,N,F){x.isVector4?wt.set(x.x,x.y,x.z,x.w):wt.set(x,P,N,F),gt.scissor(L.copy(wt).multiplyScalar(G).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(x){gt.setScissorTest(kt=x)},this.setOpaqueSort=function(x){rt=x},this.setTransparentSort=function(x){ct=x},this.getClearColor=function(x){return x.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,N=!0){let F=0;if(x){let U=!1;if(R!==null){let Z=R.texture.format;U=Z===ya||Z===va||Z===xa}if(U){let Z=R.texture.type,et=Z===qn||Z===Ui||Z===Bs||Z===ks||Z===ma||Z===ga,ut=At.getClearColor(),_t=At.getClearAlpha(),Lt=ut.r,Nt=ut.g,Ut=ut.b;et?(g[0]=Lt,g[1]=Nt,g[2]=Ut,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Lt,_[1]=Nt,_[2]=Ut,_[3]=_t,D.clearBufferiv(D.COLOR,0,_))}else F|=D.COLOR_BUFFER_BIT}P&&(F|=D.DEPTH_BUFFER_BIT),N&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),At.dispose(),K.dispose(),Dt.dispose(),bt.dispose(),ce.dispose(),ee.dispose(),H.dispose(),mt.dispose(),Wt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",gn),it.removeEventListener("sessionend",ro),Qn.stop()};function ft(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let x=jt.autoReset,P=Rt.enabled,N=Rt.autoUpdate,F=Rt.needsUpdate,U=Rt.type;z(),jt.autoReset=x,Rt.enabled=P,Rt.autoUpdate=N,Rt.needsUpdate=F,Rt.type=U}function at(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Q(x){let P=x.target;P.removeEventListener("dispose",Q),Ct(P)}function Ct(x){Xt(x),bt.remove(x)}function Xt(x){let P=bt.get(x).programs;P!==void 0&&(P.forEach(function(N){$.releaseProgram(N)}),x.isShaderMaterial&&$.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,N,F,U,Z){P===null&&(P=St);let et=U.isMesh&&U.matrixWorld.determinant()<0,ut=Dl(x,P,N,F,U);gt.setMaterial(F,et);let _t=N.index,Lt=1;if(F.wireframe===!0){if(_t=E.getWireframeAttribute(N),_t===void 0)return;Lt=2}let Nt=N.drawRange,Ut=N.attributes.position,Jt=Nt.start*Lt,Qt=(Nt.start+Nt.count)*Lt;Z!==null&&(Jt=Math.max(Jt,Z.start*Lt),Qt=Math.min(Qt,(Z.start+Z.count)*Lt)),_t!==null?(Jt=Math.max(Jt,0),Qt=Math.min(Qt,_t.count)):Ut!=null&&(Jt=Math.max(Jt,0),Qt=Math.min(Qt,Ut.count));let ve=Qt-Jt;if(ve<0||ve===1/0)return;mt.setup(U,F,ut,N,_t);let ue,me=Mt;if(_t!==null&&(ue=I.get(_t),me=Bt,me.setIndex(ue)),U.isMesh)F.wireframe===!0?(gt.setLineWidth(F.wireframeLinewidth*pe()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(U.isLine){let Ft=F.linewidth;Ft===void 0&&(Ft=1),gt.setLineWidth(Ft*pe()),U.isLineSegments?me.setMode(D.LINES):U.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else U.isPoints?me.setMode(D.POINTS):U.isSprite&&me.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))me.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ft=U._multiDrawStarts,be=U._multiDrawCounts,re=U._multiDrawCount,an=_t?I.get(_t).bytesPerElement:1,ms=bt.get(F).currentProgram.getUniforms();for(let ln=0;ln<re;ln++)ms.setValue(D,"_gl_DrawID",ln),me.render(Ft[ln]/an,be[ln])}else if(U.isInstancedMesh)me.renderInstances(Jt,ve,U.count);else if(N.isInstancedBufferGeometry){let Ft=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,be=Math.min(N.instanceCount,Ft);me.renderInstances(Jt,ve,be)}else me.render(Jt,ve)};function he(x,P,N){x.transparent===!0&&x.side===Sn&&x.forceSinglePass===!1?(x.side=Ke,x.needsUpdate=!0,ps(x,P,N),x.side=ai,x.needsUpdate=!0,ps(x,P,N),x.side=Sn):ps(x,P,N)}this.compile=function(x,P,N=null){N===null&&(N=x),p=Dt.get(N),p.init(P),S.push(p),N.traverseVisible(function(U){U.isLight&&U.layers.test(P.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),x!==N&&x.traverseVisible(function(U){U.isLight&&U.layers.test(P.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let F=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let Z=U.material;if(Z)if(Array.isArray(Z))for(let et=0;et<Z.length;et++){let ut=Z[et];he(ut,N,U),F.add(ut)}else he(Z,N,U),F.add(Z)}),p=S.pop(),F},this.compileAsync=function(x,P,N=null){let F=this.compile(x,P,N);return new Promise(U=>{function Z(){if(F.forEach(function(et){bt.get(et).currentProgram.isReady()&&F.delete(et)}),F.size===0){U(x);return}setTimeout(Z,10)}Ot.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let se=null;function mn(x){se&&se(x)}function gn(){Qn.stop()}function ro(){Qn.start()}let Qn=new rf;Qn.setAnimationLoop(mn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(x){se=x,it.setAnimationLoop(x),x===null?Qn.stop():Qn.start()},it.addEventListener("sessionstart",gn),it.addEventListener("sessionend",ro),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(P),P=it.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,P,R),p=Dt.get(x,S.length),p.init(P),S.push(p),nt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Pt.setFromProjectionMatrix(nt,Pn,P.reversedDepth),J=this.localClippingEnabled,Vt=dt.init(this.clippingPlanes,J),m=K.get(x,b.length),m.init(),b.push(m),it.enabled===!0&&it.isPresenting===!0){let Z=y.xr.getDepthSensingMesh();Z!==null&&tr(Z,P,-1/0,y.sortObjects)}tr(x,P,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,ct),Ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ht&&At.addToRenderList(m,x),this.info.render.frame++,Vt===!0&&dt.beginShadows();let N=p.state.shadowsArray;Rt.render(N,x,P),Vt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=m.opaque,U=m.transmissive;if(p.setupLights(),P.isArrayCamera){let Z=P.cameras;if(U.length>0)for(let et=0,ut=Z.length;et<ut;et++){let _t=Z[et];er(F,U,x,_t)}Ht&&At.render(x);for(let et=0,ut=Z.length;et<ut;et++){let _t=Z[et];oo(m,x,_t,_t.viewport)}}else U.length>0&&er(F,U,x,P),Ht&&At.render(x),oo(m,x,P);R!==null&&A===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),x.isScene===!0&&x.onAfterRender(y,x,P),mt.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Vt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function tr(x,P,N,F){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)N=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Pt.intersectsSprite(x)){F&&ht.setFromMatrixPosition(x.matrixWorld).applyMatrix4(nt);let et=H.update(x),ut=x.material;ut.visible&&m.push(x,et,ut,N,ht.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Pt.intersectsObject(x))){let et=H.update(x),ut=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ht.copy(x.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),ht.copy(et.boundingSphere.center)),ht.applyMatrix4(x.matrixWorld).applyMatrix4(nt)),Array.isArray(ut)){let _t=et.groups;for(let Lt=0,Nt=_t.length;Lt<Nt;Lt++){let Ut=_t[Lt],Jt=ut[Ut.materialIndex];Jt&&Jt.visible&&m.push(x,et,Jt,N,ht.z,Ut)}}else ut.visible&&m.push(x,et,ut,N,ht.z,null)}}let Z=x.children;for(let et=0,ut=Z.length;et<ut;et++)tr(Z[et],P,N,F)}function oo(x,P,N,F){let U=x.opaque,Z=x.transmissive,et=x.transparent;p.setupLightsView(N),Vt===!0&&dt.setGlobalState(y.clippingPlanes,N),F&&gt.viewport(C.copy(F)),U.length>0&&ds(U,P,N),Z.length>0&&ds(Z,P,N),et.length>0&&ds(et,P,N),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function er(x,P,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[F.id]===void 0&&(p.state.transmissionRenderTarget[F.id]=new Hn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?zs:qn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let Z=p.state.transmissionRenderTarget[F.id],et=F.viewport||C;Z.setSize(et.z*y.transmissionResolutionScale,et.w*y.transmissionResolutionScale);let ut=y.getRenderTarget(),_t=y.getActiveCubeFace(),Lt=y.getActiveMipmapLevel();y.setRenderTarget(Z),y.getClearColor(k),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&At.render(N);let Nt=y.toneMapping;y.toneMapping=hi;let Ut=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),p.setupLightsView(F),Vt===!0&&dt.setGlobalState(y.clippingPlanes,F),ds(x,N,F),Gt.updateMultisampleRenderTarget(Z),Gt.updateRenderTargetMipmap(Z),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Qt=0,ve=P.length;Qt<ve;Qt++){let ue=P[Qt],me=ue.object,Ft=ue.geometry,be=ue.material,re=ue.group;if(be.side===Sn&&me.layers.test(F.layers)){let an=be.side;be.side=Ke,be.needsUpdate=!0,nr(me,N,F,Ft,be,re),be.side=an,be.needsUpdate=!0,Jt=!0}}Jt===!0&&(Gt.updateMultisampleRenderTarget(Z),Gt.updateRenderTargetMipmap(Z))}y.setRenderTarget(ut,_t,Lt),y.setClearColor(k,W),Ut!==void 0&&(F.viewport=Ut),y.toneMapping=Nt}function ds(x,P,N){let F=P.isScene===!0?P.overrideMaterial:null;for(let U=0,Z=x.length;U<Z;U++){let et=x[U],ut=et.object,_t=et.geometry,Lt=et.group,Nt=et.material;Nt.allowOverride===!0&&F!==null&&(Nt=F),ut.layers.test(N.layers)&&nr(ut,P,N,_t,Nt,Lt)}}function nr(x,P,N,F,U,Z){x.onBeforeRender(y,P,N,F,U,Z),x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(y,P,N,F,x,Z),U.transparent===!0&&U.side===Sn&&U.forceSinglePass===!1?(U.side=Ke,U.needsUpdate=!0,y.renderBufferDirect(N,P,F,U,x,Z),U.side=ai,U.needsUpdate=!0,y.renderBufferDirect(N,P,F,U,x,Z),U.side=Sn):y.renderBufferDirect(N,P,F,U,x,Z),x.onAfterRender(y,P,N,F,U,Z)}function ps(x,P,N){P.isScene!==!0&&(P=St);let F=bt.get(x),U=p.state.lights,Z=p.state.shadowsArray,et=U.state.version,ut=$.getParameters(x,U.state,Z,P,N),_t=$.getProgramCacheKey(ut),Lt=F.programs;F.environment=x.isMeshStandardMaterial?P.environment:null,F.fog=P.fog,F.envMap=(x.isMeshStandardMaterial?ee:ce).get(x.envMap||F.environment),F.envMapRotation=F.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Lt===void 0&&(x.addEventListener("dispose",Q),Lt=new Map,F.programs=Lt);let Nt=Lt.get(_t);if(Nt!==void 0){if(F.currentProgram===Nt&&F.lightsStateVersion===et)return ao(x,ut),Nt}else ut.uniforms=$.getUniforms(x),x.onBeforeCompile(ut,y),Nt=$.acquireProgram(ut,_t),Lt.set(_t,Nt),F.uniforms=ut.uniforms;let Ut=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),ao(x,ut),F.needsLights=q(x),F.lightsStateVersion=et,F.needsLights&&(Ut.ambientLightColor.value=U.state.ambient,Ut.lightProbe.value=U.state.probe,Ut.directionalLights.value=U.state.directional,Ut.directionalLightShadows.value=U.state.directionalShadow,Ut.spotLights.value=U.state.spot,Ut.spotLightShadows.value=U.state.spotShadow,Ut.rectAreaLights.value=U.state.rectArea,Ut.ltc_1.value=U.state.rectAreaLTC1,Ut.ltc_2.value=U.state.rectAreaLTC2,Ut.pointLights.value=U.state.point,Ut.pointLightShadows.value=U.state.pointShadow,Ut.hemisphereLights.value=U.state.hemi,Ut.directionalShadowMap.value=U.state.directionalShadowMap,Ut.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ut.spotShadowMap.value=U.state.spotShadowMap,Ut.spotLightMatrix.value=U.state.spotLightMatrix,Ut.spotLightMap.value=U.state.spotLightMap,Ut.pointShadowMap.value=U.state.pointShadowMap,Ut.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=Nt,F.uniformsList=null,Nt}function ir(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Ws.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function ao(x,P){let N=bt.get(x);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.batchingColor=P.batchingColor,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.instancingMorph=P.instancingMorph,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function Dl(x,P,N,F,U){P.isScene!==!0&&(P=St),Gt.resetTextureUnits();let Z=P.fog,et=F.isMeshStandardMaterial?P.environment:null,ut=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$i,_t=(F.isMeshStandardMaterial?ee:ce).get(F.envMap||et),Lt=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Nt=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ut=!!N.morphAttributes.position,Jt=!!N.morphAttributes.normal,Qt=!!N.morphAttributes.color,ve=hi;F.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=y.toneMapping);let ue=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,me=ue!==void 0?ue.length:0,Ft=bt.get(F),be=p.state.lights;if(Vt===!0&&(J===!0||x!==v)){let Je=x===v&&F.id===M;dt.setState(F,x,Je)}let re=!1;F.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==be.state.version||Ft.outputColorSpace!==ut||U.isBatchedMesh&&Ft.batching===!1||!U.isBatchedMesh&&Ft.batching===!0||U.isBatchedMesh&&Ft.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ft.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ft.instancing===!1||!U.isInstancedMesh&&Ft.instancing===!0||U.isSkinnedMesh&&Ft.skinning===!1||!U.isSkinnedMesh&&Ft.skinning===!0||U.isInstancedMesh&&Ft.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ft.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ft.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ft.instancingMorph===!1&&U.morphTexture!==null||Ft.envMap!==_t||F.fog===!0&&Ft.fog!==Z||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==dt.numPlanes||Ft.numIntersection!==dt.numIntersection)||Ft.vertexAlphas!==Lt||Ft.vertexTangents!==Nt||Ft.morphTargets!==Ut||Ft.morphNormals!==Jt||Ft.morphColors!==Qt||Ft.toneMapping!==ve||Ft.morphTargetsCount!==me)&&(re=!0):(re=!0,Ft.__version=F.version);let an=Ft.currentProgram;re===!0&&(an=ps(F,P,U));let ms=!1,ln=!1,sr=!1,we=an.getUniforms(),_n=Ft.uniforms;if(gt.useProgram(an.program)&&(ms=!0,ln=!0,sr=!0),F.id!==M&&(M=F.id,ln=!0),ms||v!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",x.projectionMatrix),we.setValue(D,"viewMatrix",x.matrixWorldInverse);let en=we.map.cameraPosition;en!==void 0&&en.setValue(D,pt.setFromMatrixPosition(x.matrixWorld)),Et.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&we.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),v!==x&&(v=x,ln=!0,sr=!0)}if(U.isSkinnedMesh){we.setOptional(D,U,"bindMatrix"),we.setOptional(D,U,"bindMatrixInverse");let Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),we.setValue(D,"boneTexture",Je.boneTexture,Gt))}U.isBatchedMesh&&(we.setOptional(D,U,"batchingTexture"),we.setValue(D,"batchingTexture",U._matricesTexture,Gt),we.setOptional(D,U,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",U._indirectTexture,Gt),we.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",U._colorsTexture,Gt));let xn=N.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&lt.update(U,N,an),(ln||Ft.receiveShadow!==U.receiveShadow)&&(Ft.receiveShadow=U.receiveShadow,we.setValue(D,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(_n.envMap.value=_t,_n.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&P.environment!==null&&(_n.envMapIntensity.value=P.environmentIntensity),ln&&(we.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&V(_n,sr),Z&&F.fog===!0&&j.refreshFogUniforms(_n,Z),j.refreshMaterialUniforms(_n,F,G,tt,p.state.transmissionRenderTarget[x.id]),Ws.upload(D,ir(Ft),_n,Gt)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ws.upload(D,ir(Ft),_n,Gt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&we.setValue(D,"center",U.center),we.setValue(D,"modelViewMatrix",U.modelViewMatrix),we.setValue(D,"normalMatrix",U.normalMatrix),we.setValue(D,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Je=F.uniformsGroups;for(let en=0,Ul=Je.length;en<Ul;en++){let Hi=Je[en];Wt.update(Hi,an),Wt.bind(Hi,an)}}return an}function V(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function q(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(x,P,N){let F=bt.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),bt.get(x.texture).__webglTexture=P,bt.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:N,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let N=bt.get(x);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0};let ot=D.createFramebuffer();this.setRenderTarget=function(x,P=0,N=0){R=x,T=P,A=N;let F=!0,U=null,Z=!1,et=!1;if(x){let _t=bt.get(x);if(_t.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),F=!1;else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(x);else if(_t.__hasExternalTextures)Gt.rebindTextures(x,bt.get(x.texture).__webglTexture,bt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ut=x.depthTexture;if(_t.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(x.width!==Ut.image.width||x.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(x)}}let Lt=x.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(et=!0);let Nt=bt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Nt[P])?U=Nt[P][N]:U=Nt[P],Z=!0):x.samples>0&&Gt.useMultisampledRTT(x)===!1?U=bt.get(x).__webglMultisampledFramebuffer:Array.isArray(Nt)?U=Nt[N]:U=Nt,C.copy(x.viewport),L.copy(x.scissor),B=x.scissorTest}else C.copy(yt).multiplyScalar(G).floor(),L.copy(wt).multiplyScalar(G).floor(),B=kt;if(N!==0&&(U=ot),gt.bindFramebuffer(D.FRAMEBUFFER,U)&&F&&gt.drawBuffers(x,U),gt.viewport(C),gt.scissor(L),gt.setScissorTest(B),Z){let _t=bt.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,_t.__webglTexture,N)}else if(et){let _t=P;for(let Lt=0;Lt<x.textures.length;Lt++){let Nt=bt.get(x.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,Nt.__webglTexture,N,_t)}}else if(x!==null&&N!==0){let _t=bt.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,N)}M=-1},this.readRenderTargetPixels=function(x,P,N,F,U,Z,et,ut=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&et!==void 0&&(_t=_t[et]),_t){gt.bindFramebuffer(D.FRAMEBUFFER,_t);try{let Lt=x.textures[ut],Nt=Lt.format,Ut=Lt.type;if(!Et.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-F&&N>=0&&N<=x.height-U&&(x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ut),D.readPixels(P,N,F,U,xt.convert(Nt),xt.convert(Ut),Z))}finally{let Lt=R!==null?bt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(x,P,N,F,U,Z,et,ut=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&et!==void 0&&(_t=_t[et]),_t)if(P>=0&&P<=x.width-F&&N>=0&&N<=x.height-U){gt.bindFramebuffer(D.FRAMEBUFFER,_t);let Lt=x.textures[ut],Nt=Lt.format,Ut=Lt.type;if(!Et.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.bufferData(D.PIXEL_PACK_BUFFER,Z.byteLength,D.STREAM_READ),x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ut),D.readPixels(P,N,F,U,xt.convert(Nt),xt.convert(Ut),0);let Qt=R!==null?bt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Qt);let ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Pu(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Z),D.deleteBuffer(Jt),D.deleteSync(ve),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,N=0){let F=Math.pow(2,-N),U=Math.floor(x.image.width*F),Z=Math.floor(x.image.height*F),et=P!==null?P.x:0,ut=P!==null?P.y:0;Gt.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,N,0,0,et,ut,U,Z),gt.unbindTexture()};let Y=D.createFramebuffer(),st=D.createFramebuffer();this.copyTextureToTexture=function(x,P,N=null,F=null,U=0,Z=null){Z===null&&(U!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=U,U=0):Z=0);let et,ut,_t,Lt,Nt,Ut,Jt,Qt,ve,ue=x.isCompressedTexture?x.mipmaps[Z]:x.image;if(N!==null)et=N.max.x-N.min.x,ut=N.max.y-N.min.y,_t=N.isBox3?N.max.z-N.min.z:1,Lt=N.min.x,Nt=N.min.y,Ut=N.isBox3?N.min.z:0;else{let xn=Math.pow(2,-U);et=Math.floor(ue.width*xn),ut=Math.floor(ue.height*xn),x.isDataArrayTexture?_t=ue.depth:x.isData3DTexture?_t=Math.floor(ue.depth*xn):_t=1,Lt=0,Nt=0,Ut=0}F!==null?(Jt=F.x,Qt=F.y,ve=F.z):(Jt=0,Qt=0,ve=0);let me=xt.convert(P.format),Ft=xt.convert(P.type),be;P.isData3DTexture?(Gt.setTexture3D(P,0),be=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Gt.setTexture2DArray(P,0),be=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(P,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let re=D.getParameter(D.UNPACK_ROW_LENGTH),an=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ms=D.getParameter(D.UNPACK_SKIP_PIXELS),ln=D.getParameter(D.UNPACK_SKIP_ROWS),sr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);let we=x.isDataArrayTexture||x.isData3DTexture,_n=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let xn=bt.get(x),Je=bt.get(P),en=bt.get(xn.__renderTarget),Ul=bt.get(Je.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let Hi=0;Hi<_t;Hi++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(x).__webglTexture,U,Ut+Hi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,Z,ve+Hi)),D.blitFramebuffer(Lt,Nt,et,ut,Jt,Qt,et,ut,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||bt.has(x)){let xn=bt.get(x),Je=bt.get(P);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Y),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,st);for(let en=0;en<_t;en++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xn.__webglTexture,U,Ut+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xn.__webglTexture,U),_n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,Z,ve+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,Z),U!==0?D.blitFramebuffer(Lt,Nt,et,ut,Jt,Qt,et,ut,D.COLOR_BUFFER_BIT,D.NEAREST):_n?D.copyTexSubImage3D(be,Z,Jt,Qt,ve+en,Lt,Nt,et,ut):D.copyTexSubImage2D(be,Z,Jt,Qt,Lt,Nt,et,ut);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _n?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(be,Z,Jt,Qt,ve,et,ut,_t,me,Ft,ue.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(be,Z,Jt,Qt,ve,et,ut,_t,me,ue.data):D.texSubImage3D(be,Z,Jt,Qt,ve,et,ut,_t,me,Ft,ue):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Z,Jt,Qt,et,ut,me,Ft,ue.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Z,Jt,Qt,ue.width,ue.height,me,ue.data):D.texSubImage2D(D.TEXTURE_2D,Z,Jt,Qt,et,ut,me,Ft,ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,an),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ms),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sr),Z===0&&P.generateMipmaps&&D.generateMipmap(be),gt.unbindTexture()},this.initRenderTarget=function(x){bt.get(x).__webglFramebuffer===void 0&&Gt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Gt.setTextureCube(x,0):x.isData3DTexture?Gt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Gt.setTexture2DArray(x,0):Gt.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,gt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var oe=(n,t)=>(n%t+t)%t;function je(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function pn(n,t){for(let e=n.length-1;e>0;--e){let i=Math.floor(t()*(e+1));[n[e],n[i]]=[n[i],n[e]]}return n}function ze(...n){let t=2654435769;for(let e of n)for(let i of[e%4294967296,Math.floor(e/4294967296)])t=Math.imul(t^i,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16;return t>>>0}var Ni=Math.PI*2,el=Math.sin,Zc=Math.cos,T_=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];function hf(n,t,e,i,s,r){let o=je(1022),a=Math.min(devicePixelRatio,2);n.width=t*a,n.height=e*a;let l=n.getContext("2d");l.scale(a,a);let h=(d,g,_,m,...p)=>{let b=l.createRadialGradient(d,g,_,d,g,m);return p.forEach((S,y)=>b.addColorStop(y/(p.length-1),S)),b},u=d=>{l.fillStyle=d,l.fillRect(0,0,t,e)},f=(d,g,_=.8)=>{l.beginPath(),l.arc(0,0,d,0,Ni),l.strokeStyle=g,l.lineWidth=_,l.stroke()};u("#07080d"),u(h(i,s,r*.2,Math.max(t,e)*.8,"#131a2e","#0c0f1a","#08090f","#050508"));let c=l.createLinearGradient(0,0,0,s+r);c.addColorStop(0,"#ffe3b01f"),c.addColorStop(.6,"#ffe3b00a"),c.addColorStop(1,"#ffe3b000"),l.save(),l.filter="blur(26px)",l.fillStyle=c,l.beginPath(),l.moveTo(i-r*.16,-60),l.lineTo(i+r*.16,-60),l.lineTo(i+r*1.25,s+r),l.lineTo(i-r*1.25,s+r),l.fill(),l.restore(),l.save(),l.translate(i,s),l.save(),l.beginPath(),l.arc(0,0,r*1.02,0,Ni),l.clip(),l.fillStyle=h(-r*.25,-r*.42,0,r*1.5,"#2b4c8c","#18305f","#0e1c3d","#080e20"),l.fillRect(-r*1.1,-r*1.1,r*2.2,r*2.2),l.lineWidth=.55;for(let d=0;d<46;d++){let g=r*(.1+d*.0162);l.beginPath();for(let _=0;_<=360;_+=2){let m=_/360*Ni,p=g+r*.017*el(m*24+d%2*Math.PI);l.lineTo(Zc(m)*p,el(m)*p)}l.strokeStyle=d%2?"#a9c6ff1c":"#ffe6b516",l.stroke()}for(let d=0;d<150;d++){let g=o()*Ni,_=r*Math.sqrt(o())*.83,m=o()**5*1.5+.35;l.globalAlpha=.25+o()*.6,l.fillStyle=m>1?"#ffe3ab":"#cfe0ff",l.beginPath(),l.arc(Zc(g)*_,el(g)*_,m,0,Ni),l.fill()}l.globalAlpha=1,l.restore(),f(r*1.02,"#e7c98a99",1.1),f(r*.985,"#00000055",5),f(r*.93,"#e7c98a4d",.7),f(r*.8,"#e7c98a2e",.6);for(let d=0;d<120;d++)l.save(),l.rotate(d*Ni/120),l.beginPath(),l.moveTo(0,-r*.93),l.lineTo(0,-r*(d%10===0?.905:.918)),l.strokeStyle=d%10===0?"#ffe1a4cc":"#e7c98a66",l.lineWidth=d%10===0?1.3:.7,l.stroke(),l.restore();l.fillStyle="#ecd09a8f",l.textAlign="center",l.textBaseline="middle",l.font=Math.max(9,r*.074)+'px "FO Caps",Georgia,serif',T_.forEach((d,g)=>{l.save(),l.rotate(g*Ni/12),l.translate(0,-r*.858),l.fillText(d,0,0),l.restore()});for(let[d,g]of[[.6,.3],[2.7,.34],[4.8,.28]])l.beginPath(),l.arc(Zc(d)*r*g,el(d)*r*g,r*.48,0,Ni),l.strokeStyle="#e7c98a20",l.lineWidth=.7,l.stroke();l.restore(),l.save(),l.translate(i,s+r*1.02),l.scale(1,.09),l.fillStyle=h(0,0,0,r*.95,"#ffe2ac42","#ffe2ac14","#ffe2ac00"),l.fillRect(-r,-r,r*2,r*2),l.restore(),u(h(i,s,r*.9,Math.max(t,e)*.74,"#00000000","#0000001c","#00000094")),l.globalAlpha=.035;for(let d=0;d<t*e/160;d++)l.fillStyle=d%2?"#fff":"#000",l.fillRect(o()*t,o()*e,1.2,1.2);l.globalAlpha=1}function ff(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Pe,h=0;for(let u=0;u<n.length;++u){let f=n[u],c=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,u),h+=d}}if(e){let u=0,f=[];for(let c=0;c<n.length;++c){let d=n[c].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=n[c].attributes.position.count}l.setIndex(f)}for(let u in r){let f=uf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<f;++c){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][c]);let g=uf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function uf(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new We(o,e,i),l=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=u.count;c<d;c++)for(let g=0;g<e;g++){let _=u.getComponent(c,g);a.setComponent(c+f,g,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var nl=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],qs=(n,t)=>n.map((e,i)=>e-t[i]),E_=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],A_=n=>{let t=Math.hypot(...n);return n.map(e=>e/t)};function Jc(n){let t=[],e=n.length;for(let h=0;h<e;h++)for(let u=h+1;u<e;u++)for(let f=u+1;f<e;f++){let[c,d,g]=[h,u,f].map(p=>n[p]);if([qs(c,d),qs(d,g),qs(g,c)].some(p=>Math.abs(Math.hypot(...p)-2)>1e-6))continue;let _=A_(E_(qs(d,c),qs(g,c))),m=[h,u,f];nl(_,c)<0&&(_=_.map(p=>-p),m=[h,f,u]),n.every(p=>nl(_,qs(p,c))<1e-6)&&t.push({loop:m,normal:_,center:c.map((p,b)=>(c[b]+d[b]+g[b])/3)})}let i=h=>oe(Math.atan2(h.center[0],h.center[2])+1e-6,Math.PI*2);t.sort((h,u)=>Math.abs(u.center[1]-h.center[1])>1e-6?u.center[1]-h.center[1]:i(h)-i(u));let s=[],r=t.map(()=>[]),o=new Map;t.forEach(({loop:h},u)=>h.forEach((f,c)=>{let d=h[(c+1)%3],g=Math.min(f,d)+":"+Math.max(f,d);o.has(g)?s[o.get(g)].push(u,c):(o.set(g,s.length),s.push([u,c])),r[u][c]=o.get(g)}));let a=t.map((h,u)=>r[u].map(f=>s[f][0]===u?s[f][2]:s[f][0])),l=t.map((h,u)=>t.reduce((f,c,d)=>nl(h.normal,c.normal)<nl(h.normal,t[f].normal)-1e-9?d:f,u));return{vertices:n,faces:t,edges:s,sides:r,near:a,across:l,radius:Math.max(...n.map(h=>Math.hypot(...h)))}}var wn=Math.SQRT2,il=2**-.25,df=(1+Math.sqrt(5))/2,pf={octa:Jc([[wn,0,0],[-wn,0,0],[0,wn,0],[0,-wn,0],[0,0,wn],[0,0,-wn]]),hexa:Jc([[0,il+wn,0],[0,-il-wn,0],...[0,1,2,3].map(n=>[wn*Math.sin(n*Math.PI/2),il,wn*Math.cos(n*Math.PI/2)]),...[0,1,2,3].map(n=>[wn*Math.sin((n+.5)*Math.PI/2),-il,wn*Math.cos((n+.5)*Math.PI/2)])]),icosa:Jc([-1,1].flatMap(n=>[-df,df].flatMap(t=>[[0,n,t],[n,t,0],[t,0,n]])))},Tn=n=>pf[n.solid];function mf(n,t){let{sides:e}=Tn(n),i=e.map(s=>s.map(r=>n.edges[r]));return n.portals.forEach(([s,r],o)=>{if(!t[o])return;let[a,l]=[i[s],i[r]];i[s]=[l[0],l[2],l[1]],i[r]=[a[0],a[2],a[1]]}),i}function Kc(n,t){return mf(n,t.slice(n.n)).map((e,i)=>[0,1,2].map(s=>e[oe(s-t[i],3)]))}function os(n,t){let e=Kc(n,t);return Tn(n).edges.map(([i,s,r,o])=>e[i][s]===e[r][o])}function C_(n,t){let{near:e,edges:i}=Tn(n),s=mf(n,t),r=[];for(let o=0;o<3;o++){let a=Array(n.n).fill(-1),l=[0];a[0]=o;let h=!0;for(;l.length&&h;){let u=l.pop();e[u].forEach((f,c)=>{let d=s[u][oe(c-a[u],3)],g=e[f].indexOf(u),_=s[f].indexOf(d);if(_<0){h=!1;return}let m=oe(g-_,3);a[f]<0?(a[f]=m,l.push(f)):a[f]!==m&&(h=!1)})}h&&i.every(([u,f,c,d])=>s[u][oe(f-a[u],3)]===s[c][oe(d-a[c],3)])&&r.push([...a,...t])}return r}function gf(n){let t=n.length,e=n.map((i,s)=>[...i,...i.map((r,o)=>+(s===o))]);for(let i=0;i<t;i++){let s=e.findIndex((r,o)=>o>=i&&r[i]);if(s<0)return null;[e[i],e[s]]=[e[s],e[i]],e[i][i]===2&&(e[i]=e[i].map(r=>oe(-r,3)));for(let r=0;r<t;r++)if(r!==i&&e[r][i]){let o=e[r][i];e[r]=e[r].map((a,l)=>oe(a-o*e[i][l],3))}}return e.map(i=>i.slice(t))}var _f=(n,t)=>t.map((e,i)=>{let s=Array(n).fill(0);s[i]=1;for(let[r,o]of e)s[r]=oe(s[r]+o,3);return s}),$c=new WeakMap;function R_(n){if(!$c.has(n)){let t=[];for(let e=0;e<1<<n.portals.length;e++)t.push(...C_(n,n.portals.map((i,s)=>e>>s&1)));$c.set(n,{answers:t,inverse:gf(_f(n.n,n.pulls))})}return $c.get(n)}var xf=(n,t)=>n.locks.find(e=>e[0]===t);function Gr(n,t,e){if(!Number.isInteger(e)||e<0||e>=t.length)return!1;let i=xf(n,e);return!i||os(n,t)[i[1]]}function rl(n,t,e,i){if(!Gr(n,t,e)||Math.abs(i)!==1||!Number.isInteger(i))return!1;if(e>=n.n){let[s,r]=n.portals[e-n.n];return[t[s],t[r]]=[oe(-t[r],3),oe(-t[s],3)],t[e]^=1,!0}t[e]=oe(t[e]+i,3);for(let[s,r]of n.pulls[e])t[s]=oe(t[s]+i*r,3);return!0}function sl(n,t){let{answers:e,inverse:i}=R_(n),s=null;for(let r of e){let o=t.slice(),a=[];n.portals.forEach((u,f)=>{o[n.n+f]!==r[n.n+f]&&(rl(n,o,n.n+f,1),a.push([n.n+f,1]))});let l=Array.from({length:n.n},(u,f)=>oe(r[f]-o[f],3)),h=[];for(let u=0;u<n.n;u++){let f=0;for(let c=0;c<n.n;c++)f+=l[c]*i[c][u];f=oe(f,3),f&&(xf(n,u)?h:a).push([u,f===1?1:-1])}a.push(...h),(!s||a.length<s.length)&&(s=a)}return s}function I_(n,t){let e=Array(n.edges.length).fill(-1);for(;;)if(e.fill(-1),n.edges.every(([s,,r],o)=>{let a=new Set([...n.sides[s],...n.sides[r]].map(h=>e[h])),l=[0,1,2,3,4,5].filter(h=>!a.has(h));return l.length&&(e[o]=l[Math.floor(t()*l.length)]),l.length}))return e}function ol(n,t,{solid:e,magnets:i=0,twins:s=0,reverse:r=!1,cyclic:o=!1,locks:a=0,portals:l=0,floor:h=3,extra:u=2}){let f=je(t),c=pf[e],d=c.faces.length,g=w=>Math.floor(f()*w),_={...n,seed:t,solid:e,n:d,base:3,edges:I_(c,f),pulls:Array.from({length:d},()=>[]),portals:[],locks:[]},m=pn(c.faces.map((w,T)=>T),f);for(let w=0;w<l;w++){let T=m.find(R=>m.includes(c.across[R])&&!c.near[R].includes(c.across[R])),A=c.across[T];_.portals.push([T,A]),m.splice(m.indexOf(T),1),m.splice(m.indexOf(A),1)}let p=[];for(let w=0;w<a;w++)p.push(m.pop());for(let w of p){let T=c.edges.map((A,R)=>R).filter(A=>{let[R,,M]=c.edges[A];return m.includes(R)&&m.includes(M)});T.length&&_.locks.push([w,T[g(T.length)]])}if(i){let w=0;do _.pulls=Array.from({length:d},()=>[]),m.slice(0,i).forEach((T,A)=>{let R=L=>L!==T&&!_.portals.flat().includes(L)&&(o||!m.includes(L)||m.indexOf(L)>A),M=pn(c.near[T].filter(R),f),v=R(c.across[T])?[c.across[T]]:[],C=f()<.5?[...v,...M]:[...M,...v];_.pulls[T]=C.slice(0,A<s?2:1).map(L=>[L,r&&f()<.45?-1:1])}),++w>40&&(o=!1);while(!gf(_f(d,_.pulls)))}let b=Array(d+_.portals.length).fill(0),S=b.map((w,T)=>T),y=h;for(let w=1;;w++){w%80===0&&y>1&&y--;let T=b.slice(),A=[],R=pn(S.slice(),f),M=_.locks.map(L=>L[0]);_.locks.length&&M.push(c.edges[_.locks[0][1]][0]),_.portals.length&&M.push(d);let v=[...M,...R.filter(L=>!M.includes(L))],C=Math.max(M.length,h+g(u+1));for(let L=0;L<C;L++){let B=v[L%v.length],k=g(2)*2-1;Gr(_,T,B)&&(rl(_,T,B,k),A.push([B,k]))}if(!(os(_,T).every(Boolean)||sl(_,T).length<y)&&!(w<240&&_.locks.length&&Gr(_,T,_.locks[0][0])))return _.start=T,_.trace=A,_.par=sl(_,T).length,_}}var Xr=72,L_=[0,130,330,700,1400],D_=n=>L_.filter(t=>n-Xr>=t).length-1,U_=n=>(n-Xr+1)/(n-Xr+901),N_=(n,t)=>{for(;t;)[n,t]=[t,n%t];return n},F_=(n,t)=>Array.from({length:(n>>1)+1},(e,i)=>i?2*i===n?[i]:[i,-i]:t?[]:[0]);function O_(n){let t=[[1]];for(let e of n.slice().reverse()){let i=t[0],s=Array(i.length+e.length-1).fill(0);i.forEach((r,o)=>e.forEach((a,l)=>s[o+l]+=r*a.length)),t.unshift(s)}return t}function vf(n,t,e){let i=BigInt(e),s=ze(n,1);for(;N_(BigInt(s),i)>1n;)s++;return Number((BigInt(s)*BigInt(t)+BigInt(ze(n,2)))%i)}function B_(n,t,e,i){let s=e;return n.map((r,o)=>{for(let a=0;a<r.length;a++)for(let l of r[a]){let h=t[o+1][s-a]??0;if(i<h)return s-=a,l;i-=h}})}function z_(n,t,e,i){let s=Array.from({length:n},()=>[]);for(let r=0;r<n-1;r++){if(e.drive.includes(r))continue;let o=[r+1,r+2,r+3].filter(a=>a<n&&!e.pulled.includes(a));s[r]=pn(o,i).slice(0,r<t?2:1).sort((a,l)=>a-l).map(a=>[a,i()<.5?-1:1])}return s}var Wr;function k_(){if(Wr)return Wr;Wr=[];let n=new Set;for(let t of[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(let e=1;e<27;e++){let[i,s,r]=t,o=[[],[],[]];[[i,s,e%3],[i,r,Math.floor(e/3)%3],[s,r,Math.floor(e/9)]].forEach(([h,u,f])=>f&&o[h].push([u,f===2?-1:1])),o.forEach(h=>h.sort((u,f)=>u[0]-f[0]));let a=JSON.stringify(o);if(n.has(a)||["[[[1,1]],[],[]]","[[[1,1]],[[2,1]],[]]"].includes(a))continue;n.add(a);let l=(h,u)=>{let f=h.map(d=>d-u),c=0;for(let d of t){let g=oe(f[d]+3,8)-3;c+=Math.abs(g);for(let[_,m]of o[d])f[_]-=g*m}return c};for(let h=1;h<256;h++){let u=[h>>6,h>>3&7,h&7],f=Math.min(l(u,0),l(u,4));f>4&&(Wr[f]??=[]).push([o,u,t])}}return Wr}function yf(n,t,e,i,s){let r=ze(i,t),o=je(ze(r,3)),a=D_(t),l=U_(t),h=ze(i,n,57065),u={id:(n+1)*s,k:n,step:s-1,mode:"endless",value:t,seed:r,base:[8,8,6,8,5,3,3,8][n],links:[],pin:-1,wild:-1,split:[],mirror:[],palette:pn([0,1,2,3,4,5],o),pattern:pn([0,1,2,3,4,5],o)};if(n===5||n===6){let c=n===6,d=ol(u,r,{solid:c?"icosa":"hexa",magnets:(c?9:7)+a,twins:4+a,reverse:!0,cyclic:!0,locks:a>1?3:2,portals:a>2?3:2,floor:Math.round(c?14+3.4*l:11+2.8*l),extra:3});return Object.assign(d,{links:Array(d.n).fill(0)})}let f=ze(r,4)%2;if(n===1){let c=Math.round(6+2.4*l),d=c+f,g=e;c===8&&(d=8,e%5===1||e%5===3?(d=9,g=Math.floor(e*2/5)):e%20===19&&(d=10,g=Math.floor(e/20)));let _=k_()[d],[m,p,b]=_[vf(h,g,_.length)];Object.assign(u,{n:3,links:[0,0,0],order:b.slice(),pulls:m.map(S=>S.map(y=>y.slice())),start:p.slice()})}else{u.n=n===0?[5,5,6,6,7][a]:[,,6,5,12,,,6][n],n===2&&(u.split=[[],[1],[1],[1,4],[1,4]][a]),n===3&&(u.split=a>1?[1,2,3]:[1,3]),n===4&&(u.split=a>1?[2,5,6,9]:[2,6,9]),n>1&&n<5&&(u.mirror=n===4?[4,8]:[2]),n>1&&n<5&&(u.pin=u.n-1),n===4&&(u.wild=u.n-2);let c=n===7?5:u.pin,d=n===7?ze(r,5)%3:0;n===7&&(u.locks=[[5,d]]),u.links=Array(u.n).fill(0),u.pulls=z_(u.n,a+1,{drive:[c,u.wild],pulled:[c,u.wild,d]},o);let g=Array.from({length:u.n+u.split.length},(w,T)=>F_(u.base,T===c||c>=0&&T===d)),_=O_(g),[m,p]=[[.55,.79],,[.55,.76],[.46,.7],[.56,.84],,,[.63,.83]][n],b=Math.round(g.reduce((w,T)=>w+T.length-1,0)*(m+(p-m)*l))+f,S=B_(g,_,b,vf(h,e,_[0][b]));u.trace=[];let y=Array.from(S.keys());c>=0&&y.unshift(...y.splice(c,1));for(let w of y)for(let T=Math.abs(S[w]);T>0;T--)u.trace.push([w,Math.sign(S[w])])}return u}var Mf=(n,t,e)=>{let i=(e-1)%n.length,s=n.filter(r=>r===t).length;return Math.floor((e-1)/n.length)*s+n.slice(0,i).filter(r=>r===t).length};var di=["\uD504\uB9AC\uC998 \uD0D1","\uADA4\uB3C4 \uB9C1 \uAD6C\uCCB4","\uC721\uAC01 \uACB0\uC815 \uCF54\uC5B4","\uBD84\uD560 \uAE30\uC5B4 \uD1A0\uD15C","\uB2E4\uBA74 \uB2E4\uC774\uC5BC \uC720\uBB3C","\uC2ED\uC721\uBA74\uCCB4 \uAE30\uC5B4 \uCF54\uC5B4","\uC815\uC774\uC2ED\uBA74\uCCB4 \uCC9C\uCCB4 \uC624\uBE0C","\uC774\uC911 \uB3D9\uC2EC \uD68C\uC804 \uAD6C"],ll=["\uD0DC\uC591","\uCD08\uC2B9\uB2EC","\uD30C\uB3C4","\uB9C8\uB984\uBAA8","\uB098\uBB47\uC78E","\uBCC4"],An=["#ffad2e","#ab78ff","#28c7ff","#ff516c","#2fe1ac","#ff83d8"],Sf=["\uD638\uBC15","\uBCF4\uB77C","\uD558\uB298","\uB2E4\uD64D","\uBE44\uCDE8","\uBD84\uD64D"],Ue=240,Bi=di.length,jc=Bi*Ue,Zt=n=>n.k===5||n.k===6,Zr=n=>Array(n.n+(Zt(n)?n.portals:n.split).length).fill(0),Ys=(n=Date.now())=>new Date(n+324e5).toISOString().slice(0,10).replaceAll("-",""),V_=n=>Math.round(Date.UTC(+n.slice(0,4),+n.slice(4,6)-1,+n.slice(6))/864e5),Qc=(n=Ys())=>{let t=V_(String(n)),e=oe(t*3,Bi),i=Number(n);return Jr(e,20+ze(i,7)%200,"daily",i,ze(i,218))};function H_(n=1){return En(961+n%240,"master",n)}var G_=[[[0,-1],[1,1],[3,-1],[3,-1]],[[0,1],[0,1],[2,-1],[3,1],[3,1]],[[0,-1],[1,1],[1,1],[2,-1],[3,1]],[[0,1],[0,1],[1,-1],[2,1],[2,1],[3,-1]],[[0,1],[1,-1],[1,-1],[2,1],[3,-1],[3,-1]]],W_=Array.from({length:Bi},()=>({seeds:[],layouts:new Set}));function En(n,t="journey",e=n){if(!Number.isInteger(n)||n<1||n>jc||!Number.isSafeInteger(e)||e<1)throw RangeError();let i=(Math.imul(e,1664525)^(t==="master"?705852:t==="daily"?668413:545576))>>>0;if(t!=="journey")return al(n,t,e,i);let s=Math.floor((n-1)/Ue),r=(n-1)%Ue;if(s>4)return Jr(s,r,t,n,ze(n,30));let{seeds:o,layouts:a}=W_[s];for(;o.length<=r;){let l=s*Ue+o.length+1,h=(Math.imul(l,1664525)^545576)>>>0;for(;;){let u=al(l,t,l,h),f=[u.base,u.start,u.links,u.mirror,u.pin,u.split].join("/");if(!a.has(f)){if(a.add(f),o.push(h),l===n)return u;break}h=h+2654435769>>>0}}return al(n,t,n,o[r])}function Jr(n,t,e,i,s,r=0){let o=n*Ue+t+1;if(n<5)return al(o,e,i,s,r);let a={id:o,k:n,step:t,mode:e,value:i,base:3,links:[],pin:-1,wild:-1,split:[],mirror:[]},l=je(ze(s,3)),h=()=>pn([0,1,2,3,4,5],l);if(Object.assign(a,{palette:h(),pattern:h()}),n===7)return X_(a,s,r);let u=n===6,f=d=>t>=d,c=ol(a,s,{solid:u?"icosa":"hexa",magnets:r?Math.min(3,r-2):t===0?0:Math.min(u?9:7,1+Math.floor(t/14)),twins:f(90)?Math.min(4,Math.floor(t/50)):0,reverse:f(24),cyclic:f(170),locks:r?0:f(130)?2:f(8)?1:0,portals:r?+(r>4):f(150)?2:f(16)?1:0,floor:r||Math.min(u?13:11,(u?5:4)+Math.floor(t/(u?14:18))),extra:r?0:2});return c.links=Array(c.n).fill(0),c}function X_(n,t,e){let{step:i}=n,s=je(t),r=h=>Math.floor(s()*h),o=6,a={...n,seed:t,n:o,base:8,links:Array(o).fill(0),pulls:Array.from({length:o},()=>[]),locks:[]};if(!e&&i>=12&&a.locks.push([5,r(3)]),i>=1){let h=e?1:Math.min(5,1+Math.floor(i/24));for(let u of pn([0,1,2,3,4],s).slice(0,h)){let f=[u+3,u+1,u+2].filter(d=>d<o),c=i>=100&&f.length>1?f.slice(0,2):[f[s()<.6?0:r(f.length)]];a.pulls[u]=c.map(d=>[d,i>=10&&s()<.6?-1:1])}}let l=e||Math.min(14,5+Math.floor(i/20));for(;;){let h=Zr(a),u=[],f=(c,d)=>{Ve(a,h,c)&&(Un(a,h,c,d),u.push([c,d]))};for(a.locks.length&&(f(5,r(2)*2-1),f(a.locks[0][1],r(2)*2-1));u.length<l+r(3);){let c=r(o),d=r(2)*2-1;for(let g=1+r(e?1:3);g--;)f(c,d)}if(!(Fn(a,h)||fi(a,h).length<l||a.locks.length&&Ve(a,h,5)))return a.start=h,a.trace=u,a.par=fi(a,h).length,a}}function al(n,t,e,i,s=0){let r=Math.floor((n-1)/Ue),o=(n-1)%Ue,a=je(i),l=A=>Math.floor(a()*A),h=[o<30?4:5,3,6,5,12][r],u=[o>=40&&o%3?8:6,8,6,8,5][r],f=t==="master",c=n>=571?h-1:-1,d=n>=961?h-2:-1,g=n>=961?[2,6,9]:n>=821?[1,3]:[],_=n>=961?[4,8]:n>=681?[2]:[],m=Array.from({length:h},(A,R)=>R===h-1||R+1===c||R===d?0:r===3?-1:r===4?R%3===0||f||o>90?R%2?-1:1:0:r===2?R%2===0||o>=110?R%2?-1:1:0:r===1?o>80&&(!R||o>160)?1:0:o>=20&&(R%2===0||o>=120)?o>=120&&R%2?-1:1:0),p=n===1?[0,2,4,5,1,3]:pn([0,1,2,3,4,5],a),b=n<=5?p.slice():pn([0,1,2,3,4,5],a),S={id:n,k:r,step:o,mode:t,value:e,seed:i,n:h,base:u,links:m,pin:c,wild:d,split:g,mirror:_,palette:p,pattern:b},y=s?s+2:f?38+l(15):r===0?8+Math.floor(n/24):Math.min(36,4+Math.floor(n/36)),w=[],T=Zr(S);if(n<=5&&!s)for(let[A,R]of G_[n-1])w.push([A,R]),Un(S,T,A,R);else{let A=s||[o<30?5:6,4,6,8,f?17:12][r];do{T.fill(0),w.length=0;for(let R=0;R<y;R++){let M=T.map((k,W)=>W).filter(k=>Ve(S,T,k)),v=c>=0&&R===0?c:c>=0&&R===1?0:M[l(M.length)],C=w.at(-1),L=C&&C[0]===v?C[1]:l(2)*2-1,B=T.slice();Un(S,T,v,L),Fn(S,T)&&(T.splice(0,T.length,...B),L=-L,Un(S,T,v,L)),w.push([v,L])}}while(fi(S,T).length<A)}return S.start=T,S.trace=w,S.par=fi(S,T).length,S}function Ve(n,t,e){return Zt(n)?Gr(n,t,e):!Number.isInteger(e)||e<0||e>=t.length?!1:n.k===7?n.locks.every(([i,s])=>i!==e||t[s]===0):e!==n.pin||t[0]===0}var Qe=(n,t)=>n.pulls?n.pulls[t]||[]:n.links[t]?[[t+1,n.links[t]]]:[],th=(n,t)=>n.split.includes(t)?n.n+n.split.indexOf(t):t,bf=(n,t,e)=>oe(t[th(n,e)]*(n.mirror.includes(e)?-1:1),n.base);function Un(n,t,e,i){if(Zt(n))return rl(n,t,e,i);if(!Ve(n,t,e)||Math.abs(i)!==1||!Number.isInteger(i))return!1;t[e]=oe(t[e]+i,n.base);for(let[s,r]of Qe(n,e))t[s]=oe(t[s]+i*r,n.base);return!0}function Ze(n,t,e=0){let i=n.k===1?[[4,1,3,2,5,0,2,3],[4,2,0,3,5,1,1,0],[2,5,1,4,3,0,0,1]][t][e]:null,s=n.k===0||n.k===7?e:n.k===1?i:t+e,r=oe(s+((n.k===3||n.k===7)&&e>=6?2:0),6),o=e<6?r:n.k===3||n.k===7?(r+1)%6:n.k===0?(r+3)%6:r;return[n.palette[r],n.pattern[o]]}function Zn(n,t,e,i=0){let s=t[e]+(e===n.wild?1+t[0]:0);return[Ze(n,e,oe(i-s,n.base))[0],Ze(n,e,oe(i-bf(n,t,e),n.base))[1]]}var Zs=[[0,0,1,0],[0,4,1,4],[0,2,2,4],[0,6,2,0],[1,2,2,6],[1,6,2,2]];function cl(n,t,[e,i,s,r]){let o=Zn(n,t,e,i),a=Zn(n,t,s,r);return o[0]===a[0]&&o[1]===a[1]}function Nn(n,t,e){if(Zt(n)){let i=os(n,t);return Tn(n).sides[e].every(s=>i[s])}return n.k===1?Zs.every(i=>i[0]!==e&&i[2]!==e||cl(n,t,i)):(e===n.wild||t[e]===0)&&bf(n,t,e)===0}function Fi(n,t){return Zt(n)?os(n,t):n.k===1?Zs.map(e=>cl(n,t,e)):Array.from({length:n.n},(e,i)=>Nn(n,t,i))}var Fn=(n,t)=>Fi(n,t).every(Boolean);function fi(n,t){if(Zt(n))return sl(n,t);let e=r=>{let o=t.map(l=>oe(l-r,n.base)),a=[];for(let l of n.order??o.keys()){let h=o[l]>n.base/2?1:-1;for(;o[l];){if(!Un(n,o,l,h))throw Error("\uC7A0\uAE08 \uC21C\uC11C\uAC00 \uB9DE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");a.push([l,h])}}return a},i=e(0);if(n.k!==1)return i;let s=e(4);return s.length<i.length?s:i}var wf=(n,t)=>t<=n.par?3:t<=n.par+Math.max(2,Math.ceil(n.par/3))?2:1;function Oi(n,t=[]){let e=n.start.slice();for(let[i,s]of t)if(Fn(n,e)||!Un(n,e,i,s))throw Error("\uAE30\uB85D\uC744 \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.");return{p:n,s:e,history:t.slice()}}function q_(n,t,e){return Fn(n.p,n.s)||!Un(n.p,n.s,t,e)?!1:(n.history.push([t,e]),!0)}function eh(n){if(!n.history.length)return!1;let[t,e]=n.history.pop();return Un(n.p,n.s,t,-e)}function $r(n){let{p:t,history:e}=n,i=[t.mode,t.value,e];return t.run&&i.push(t.run),t.mode==="endless"&&!t.legacy&&i.push(2),JSON.stringify(i)}function hl(n){try{let[t,e,i,s,r]=JSON.parse(n);if(!Array.isArray(i)||!Number.isSafeInteger(e)||!["journey","daily","master","endless","exact"].includes(t))throw Error();let o=t==="daily"?Qc():t==="journey"?En(e):t==="master"?H_(e):t==="exact"?fl(e):ul(s,e,r===void 0);return Oi(o,e===o.value?i:[])}catch{return Oi(En(1))}}var qr=[5,0,6,2,7,1,5,3,6,4,7],nh=(...n)=>{if(!n.every(t=>Number.isSafeInteger(t)&&t>0))throw RangeError()};function ul(n,t,e=!1){nh(n,t);let i=qr[(t-1)%qr.length],s=i===4?90:Ue-1,r=(a,l=0)=>{let h=Math.min(s,Math.floor((a-1)*3.4)+(a>1?ze(n,a,1)%6:0));return Jr(i,h,"endless",a,l?ze(n,a,2,l):ze(n,a))};if(e)return Object.assign(r(t),{run:n,legacy:!0});if(t>=Xr){let a=yf(i,t,Mf(qr,i,t),n,Ue);if(!a.start){a.start=Zr(a);for(let[l,h]of a.trace)if(!Un(a,a.start,l,h))throw Error("\uC7A0\uAE08 \uC21C\uC11C\uAC00 \uB9DE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.")}return i===1&&(a.trace=fi({...a,k:0},a.start).reverse().map(([l,h])=>[l,-h])),a.par??=fi(a,a.start).length,Object.assign(a,{run:n})}if(i>4)return Object.assign(r(t),{run:n});let o=new Set;for(let a=1+(t-1)%qr.length;a<=t;a+=qr.length)for(let l=0;;l++){let h=r(a,l),u=[h.base,h.start,h.links,h.mirror,h.pin,h.split].join("/");if(!o.has(u)){if(a===t)return Object.assign(h,{run:n});o.add(u);break}}}function fl(n){nh(n);let t=[5,7,6,0,5,2,6,3][(n-1)%8];return Jr(t,Math.min(Ue-1,Math.floor((n-1)*2.5)),"exact",n,ze(n,59308))}function ih(n,t){nh(n,t);let e=[5,0,6,2,7,1][(t-1)%6],i=Math.min(6,2+Math.floor((t-1)/4));return Object.assign(Jr(e,Math.min(9,t),"rush",t,ze(n,t,9),i),{run:n})}var Y_=n=>Math.max(3,9-Math.floor(n/4)),dl=(n,t)=>Math.min(12,Math.max(0,n))+t.par+Y_(t.value),Yr=n=>n>1;function zi(n,t){let e=n.start.slice(),i=new Set;Fi(n,e).forEach((u,f)=>u&&i.add(f));let s=0,r=0,o=0,a=0,l=0,h=[];for(let[u,f]of t){Un(n,e,u,f),h=[],Fi(n,e).forEach((d,g)=>{d&&!i.has(g)&&(i.add(g),h.push(g))});let c=h.length;r=c?Math.min(9,r+(Yr(c)?c+1:1)):0,Yr(c)&&l++,o=Math.max(o,r),a=c*c*50*r,s+=a}return{total:s,chain:r,best:o,fresh:h.length,lit:h,gain:a,cascades:l}}var sh=9e4,Z_=(n,t=0)=>Yr(n)?Math.max(500,Math.min(3,n-1)*1e3-Math.floor(t/5)*500):0,J_=(n,t)=>Math.min(sh,n+t),pl=n=>n>15e3||n<=0?0:550+Math.round(550*(n/15e3)**.8);function rh(n,t){let e=new Set(Array.isArray(t)?t:[]);if(!Array.isArray(t)){let i=n.p.start.slice();for(let[s,r]of n.history)Un(n.p,i,s,r),Fi(n.p,i).forEach((o,a)=>{o&&e.add(a)})}return e}function Tf(n,t,e,i){let{p:s,s:r,history:o}=n,a=Math.sign(e),l=i?.paid??(n.paid??=rh(n)),h=0,u=0,f=0,c,d,g=!1,_=[];for(;h<Math.abs(e)&&!g&&!(s.mode==="exact"&&o.length>=s.par||s.mode==="endless"&&i.reserve<=0||!q_(n,t,a));){h++,g=Fn(s,r),c=zi(s,o),Yr(c.fresh)&&(d=c),_=c.lit.filter(m=>!l.has(m));for(let m of _)l.add(m);if(i){if(s.mode==="endless")i.reserve--,!g&&Yr(_.length)&&(i.reserve++,f++);else if(s.mode==="rush"){let m=Z_(_.length,i.clears);m&&(i.left=J_(i.left,m),i.hold=900,u+=m)}}}return{steps:h,win:g,score:c,surge:d,bonus:u,wound:f,due:_}}var oh=["M0 -30A30 30 0 1 0 .1 -30 M0 -20A20 20 0 1 1 -.1 -20 "+Array.from({length:8},(n,t)=>{let e=t*Math.PI/4;return"M"+[[0,-60],[7,-36],[-7,-36]].map(([i,s])=>[i*Math.cos(e)-s*Math.sin(e),s*Math.cos(e)+i*Math.sin(e)].join(" ")).join("L")+"Z"}).join(" "),"M20 -49 A52 52 0 1 0 50 20 Q-24 46 20 -49ZM29 -33L33 -19L47 -15L33 -11L29 3L25 -11L11 -15L25 -19Z",[-24,0,24].map(n=>"M-54 "+n+"q24 -26 54 -7t54 -6v15q-25 24 -54 6t-54 6Z").join(" "),"M0 -56L48 0L0 56L-48 0ZM0 -37L-31 0L0 37L31 0ZM0 -22L17 0L0 22L-17 0Z","M-41 40Q-62 -33 42 -51Q60 43 -29 42L18 -20L-34 32L-45 51L-53 46Z","M0 -55L16 -17L55 -15L24 12L34 51L0 29L-34 51L-24 12L-55 -15L-16 -17Z"];function ah([n,t],e=""){return'<svg class="seal '+e+'" viewBox="-72 -72 144 144" color="'+An[n]+'"><path d="'+oh[t]+'" fill-rule="evenodd"/></svg>'}var Ef=["#a74703","#462099","#005594","#980e30","#006952","#a81772"],$_=["#ffe890","#dbc5ff","#adffff","#ffb075","#aaffdc","#ffcee2"];function K_(n,t,e){n.beginPath();for(let i=0;i<4;i++)n.rotate(Math.PI/2),n.lineTo(-t+e,-t),n.lineTo(t-e,-t);n.closePath()}function j_(){let n=document.createElement("canvas");n.width=n.height=2048;let t=n.getContext("2d"),e=je(712);for(let s=0;s<6;s++)for(let r=0;r<7;r++){t.save(),t.translate(s*256+128,r*256+128);let o=t.createLinearGradient(-78,-120,56,135);[$_[s],An[s],Ef[s],Ef[s],An[s]].forEach((l,h)=>o.addColorStop(h/4,l)),t.fillStyle=o,t.fillRect(-128,-128,256,256);for(let l=0;l<38;l++){t.beginPath();let h=l*Math.PI/19;for(let[u,f]of[[h,182],[h+.27,181],[h+.08,49+e()*55]])t.lineTo(Math.cos(u)*f,Math.sin(u)*f);t.fillStyle=l%2?"#ffffff19":"#14062920",t.fill()}let a=t.createRadialGradient(0,5,15,0,4,120);a.addColorStop(0,"#05092b44"),a.addColorStop(.69,"#00134702"),a.addColorStop(1,"#ffffff2a"),t.fillStyle=a,t.fillRect(-128,-128,256,256);for(let l=0;l<85;l++)t.fillStyle="#fff9d977",t.fillRect(e()*245-122,e()*245-122,1+e()*2,1+e()*1.4);K_(t,114,24),t.strokeStyle="#fff7ca88",t.lineWidth=2.5,t.stroke();for(let l=0;l<4;l++){t.rotate(Math.PI/2),t.fillStyle="#fff4ca",t.beginPath(),t.moveTo(0,-113),t.lineTo(5,-106),t.lineTo(0,-100),t.lineTo(-5,-106),t.fill();for(let h=0;h<=s;h++)t.fillRect((h-s/2)*10,-95,5,5)}if(r!==6){let l=new Path2D(oh[r]);t.scale(1.22,1.33),t.save(),t.translate(0,4),t.fillStyle="#76513a",t.shadowColor="#140d27",t.shadowBlur=11,t.shadowOffsetY=6,t.fill(l,"evenodd"),t.restore(),t.fillStyle="#fff4c6",t.lineWidth=3,t.strokeStyle="#50273877",t.stroke(l),t.fill(l,"evenodd"),t.translate(0,-1.5),t.strokeStyle="white",t.lineWidth=1.6,t.stroke(l)}t.restore()}let i=new Ns(n);return i.anisotropy=4,i}var Af,Q_={gold:"#dca557",edge:"#ffe2ab",gun:"#27334d",indigo:"#1e3b72",night:"#070b16",ice:"#8df3ea",amber:"#ffb648",violet:"#bb93ff",rose:"#ff9478"},Jn={wave:{value:new Se(0,0,-18,-99)},tone:{value:new O}},Rf=`
varying vec3 N;
varying vec3 V;
varying vec2 coord;
void main(){
 vec4 mv=modelViewMatrix*vec4(position,1.);
 V=mv.xyz; N=normalize(normalMatrix*normal);
 coord=uv;
 gl_Position=projectionMatrix*mv;
}`,tx=`
varying vec3 N;
varying vec3 V;
varying vec2 coord;
uniform vec3 hue;
uniform float shine;
uniform float pulse;
uniform sampler2D facets;
uniform vec2 cell;
uniform vec4 wave;
uniform vec3 waveTone;
// A dark studio: one wide softbox above, two strip lights, a warm floor bounce.
vec3 studio(vec3 r){
 float top=smoothstep(.5,.96,r.y);
 float left=smoothstep(.17,.02,abs(r.x+.56))*smoothstep(-.5,.1,r.y);
 float right=smoothstep(.07,.0,abs(r.x-.68))*smoothstep(-.7,-.1,r.y);
 float low=smoothstep(-.25,-.95,r.y);
 return mix(vec3(.05,.055,.08),vec3(.24,.27,.36),.5+.5*r.y)
  +vec3(1.,.96,.88)*top*.6+vec3(.86,.93,1.)*left*1.05+vec3(1.,.9,.74)*right*.8+vec3(.5,.31,.16)*low*.42;
}
float facet(float id,vec2 look){return .5+.5*sin(id*2.399+look.x*(1.+.3*sin(id*5.1))+look.y*(1.+.3*cos(id*3.7)));}
void main(){
 vec3 n=normalize(N);
 vec3 eye=normalize(vec3(0.,0.,1.)-V*.016);
 vec3 ref=reflect(-eye,n);
 float fres=pow(1.-max(0.,dot(n,eye)),3.);
 float diffuse=dot(n,normalize(vec3(-.42,.75,.58)));
 vec3 env=studio(ref);
 vec3 rgb;
 if(cell.x<-1.5){
   // Brilliant cut: flat facets fan out from the table and flash one by one as the view turns.
   vec2 q=(coord-vec2(0.,cell.y))*vec2(1.,1.75);
   float r=length(q),turn=atan(q.y,q.x)/6.28318;
   vec2 look=ref.xy*vec2(2.6,2.1)+n.xy*1.3;
   float lower=facet(floor(turn*14.),look),upper=facet(floor(turn*10.+.5)+31.,look.yx);
   float cut=mix(upper,lower,smoothstep(.205,.215,r));
   float ridge=1.-smoothstep(.0,.016,abs(r-.21));
   vec3 body=mix(hue*hue*.3,hue*1.04,.38+.44*cut);
   rgb=body*(.86+.22*diffuse)+pow(hue,vec3(.5))*(smoothstep(.86,1.,cut)*.2+ridge*.1);
   rgb+=env*(.12+fres*.55);
 }else if(cell.x<0.){
   rgb=hue*(.27+.27*diffuse+env*mix(.62,1.12,shine));
   rgb+=vec3(.5,.68,1.)*fres*.2;
 }else{
   vec2 tc=(vec2(cell.x,7.-cell.y)+mix(vec2(.012),vec2(.988),coord))*.125;
   rgb=texture2D(facets,tc).rgb*(.76+.2*diffuse+.1*n.z);
   rgb+=env*(.13+fres*.5);
 }
 rgb+=pulse*vec3(.92,.86,.66);
 float reach=distance(V,wave.xyz)-wave.w;
 rgb+=(exp(-reach*reach*13.)+.32*smoothstep(-1.5,0.,reach)*step(reach,0.))*waveTone*(cell.x<-.5&&cell.x>-1.5?.55:1.)*(.45+.55*max(0.,n.z));
 gl_FragColor=vec4(rgb,1.);
}`,ex={magnet:6,reverse:7,lock:8,portal:9,key:10},nx=["M-46 -44V6A46 46 0 0 0 46 6V-44H18V4A18 18 0 0 1 -18 4V-44ZM-46 -58H-18V-51H-46ZM18 -58H46V-51H18Z","M-12 -52L-52 -20L-12 12V-8H40V-32H-12ZM12 52L52 26V24L12 -2V14H-40V36H12Z","M-40 -6H40V52H-40ZM-28 -6V-24A28 28 0 0 1 28 -24V-6H14V-24A14 14 0 0 0 -14 -24V-6Z","M0 -58L22 -24H8V24H22L0 58L-22 24H-8V-24H-22ZM-34 -40V40L-58 0ZM34 -40V40L58 0Z","M0 -56A24 24 0 0 1 10 -10V56H-10V44H-26V28H-10V-10A24 24 0 0 1 0 -56ZM0 -42A10 10 0 1 0 .1 -42Z"],Cf;function ix(){let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d");[...oh,...nx].forEach((i,s)=>{let r=new Path2D(i);if(t.save(),t.translate(s%4*256+128,Math.floor(s/4)*256+128),t.scale(1.62,1.62),s>=6){t.fillStyle="#051122",t.beginPath(),t.arc(0,0,75,0,Math.PI*2),t.fill(),t.fillStyle=["#88fff2","#ffa895","#ffe7a4","#ecc4ff","#ffe7a4"][s-6],t.fill(r,"evenodd"),t.restore();return}t.save(),t.shadowColor="#0a0614",t.shadowBlur=9,t.shadowOffsetY=4,t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#1a1020cc",t.stroke(r),t.restore();let o=t.createLinearGradient(-30,-60,36,60);o.addColorStop(0,"#fffdf2"),o.addColorStop(.45,"#ffeec4"),o.addColorStop(1,"#e9bd72"),t.fillStyle=o,t.fill(r,"evenodd"),t.lineWidth=1.2,t.strokeStyle="#fffbe8",t.stroke(r),t.restore()});let e=new Ns(n);return e.anisotropy=8,e}function Kr(n){Cf??=ix();let t=typeof n=="string"?ex[n]:n;return new qe({transparent:!0,depthWrite:!1,side:Sn,vertexShader:Rf,fragmentShader:`
varying vec3 N;
varying vec2 coord;
uniform sampler2D sheet;
uniform float slot;
uniform float pulse;
void main(){
 vec2 at=vec2(mod(slot,4.),3.-floor(slot/4.+.01));
 vec4 t=texture2D(sheet,(at+mix(vec2(.01),vec2(.99),coord))*.25);
 float a=t.a;
 gl_FragColor=vec4(t.rgb/max(a,.001)*(slot>=6.?1.:(.74+.3*max(0.,normalize(N).z)))+pulse*.3,a);
}`,uniforms:{sheet:{value:Cf},slot:{value:t},pulse:{value:0}},premultipliedAlpha:!1})}function as(n,t=0){return On(An[n]??n,[-2,t])}var If=(n,t)=>n.uniforms.hue.value.set(...Pf(An[t])),Pf=n=>n.slice(1).match(/../g).map(t=>parseInt(t,16)/255);function On(n,t=null){Af??=j_();let e=Q_[n]||n||"#ffffff";return new qe({vertexShader:Rf,fragmentShader:tx,uniforms:{hue:{value:new O(...Pf(e))},shine:{value:["gold","edge"].includes(n)?1:.45},pulse:{value:n==="ice"?.38:0},facets:{value:Af},cell:{value:t||[-1,-1]},wave:Jn.wave,waveTone:Jn.tone}})}var $n=Math.PI*2,{sin:sx,cos:rx}=Math,Lf=new O(0,1,0);function Uf(n){let t=[],e=[];n((...s)=>{for(let r of s)t.push(...r),e.push(r[0],r[1])});let i=new Pe;return i.setAttribute("position",new fe(t,3)),i.setAttribute("uv",new fe(e,2)),i.computeVertexNormals(),i}var ox=(n,t,e,i)=>{let s=n.reduce((o,a)=>o+a[0],0)/n.length,r=n.reduce((o,a)=>o+a[1],0)/n.length;return n.map(o=>[s+(o[0]-s)*t,r+(o[1]-r)*e,i])};function Js(n,t){let e=t.map(([s,r,o])=>ox(n,s,r,o)),i=n.length;return Uf(s=>{for(let o=1;o<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i,h=e[o-1],u=e[o];s(h[a],h[l],u[l]),s(h[a],u[l],u[a])}let r=e.at(-1);for(let o=1;o<i-1;o++)s(r[0],r[o],r[o+1])})}function Df(n,t,e,i){let s=(f,c,d,g)=>[[-f+d,-c],[f-d,-c],[f,-c+d],[f,c-d],[f-d,c],[-f+d,c],[-f,c-d],[-f,-c+d]].map(_=>[..._,g]),r=s(n/2,t/2,.2,0),o=s(n/2-.02,t/2-.02,.19,i*.62),a=s(n/2-e*.36,t/2-e*.36,.16,i),l=s(n/2-e*.8,t/2-e*.8,.12,i),h=s(n/2-e,t/2-e,.1,i*.5),u=s(n/2-e,t/2-e,.1,0);return Uf(f=>{for(let[c,d]of[[r,o],[o,a],[a,l],[l,h],[h,u],[u,r]])for(let g=0;g<8;g++){let _=(g+1)%8;f(c[g],c[_],d[_]),f(c[g],d[_],d[g])}})}function Nf(n,t){let{root:e,group:i,put:s,disc:r,loop:o,stud:a,band:l,batch:h,dial:u,metal:f}=t,c=Tn(n),d=v=>new O(...v),g=[],_=[],m=[],p=[[.292,.225],[.69,.437],[.742,.527],[-.742,.527],[-.69,.437],[-.292,.225]],b=Js(p,[[1,1,.02],[.985,.97,.085],[.86,.7,.148]]),S=Js(p,[[1.035,1.09,0],[1.035,1.09,.045],[1.01,1.02,.062]]),y=Js([[0,-1.045],[.905,.5225],[-.905,.5225]],[[1,1,-.04],[1,1,0],[.985,.985,.016]]),w=Js([[0,-1.1547],[1,.5774],[-1,.5774]],[[1,1,0]]),T=new Gn(.35,.35),A=new Gn(.35,.35),R=i(e);c.faces.forEach(({loop:v,normal:C,center:L},B)=>{let k=d(L),W=d(C),X=d(c.vertices[v[0]]).add(d(c.vertices[v[1]])).multiplyScalar(.5).sub(k).normalize(),tt=i(e,...k.clone().addScaledVector(W,-.03));tt.quaternion.setFromRotationMatrix(new xe().makeBasis(X.clone().cross(W),X,W)),s(tt,w,"night",0,0,-.045);let{wheel:G}=u(B,tt,new O(0,0,1));s(G,y,"gun");let rt=[];for(let pt=0;pt<3;pt++){let ht=i(G);ht.rotation.z=pt*$n/3,s(ht,S,"gold");let St=s(ht,b,as(0,.39),0,0,.028),Ht=s(ht,T,Kr(0),0,.385,.182);St.userData.dynamic=Ht.userData.dynamic=!0,rt.push({gem:St,glyph:Ht});for(let pe of[-1,1])a(ht,pe*.795,.475,.05,.035,"edge")}h(G);let ct=i(tt),yt=i(ct),wt=i(yt,0,0,.07);wt.rotation.x=Math.PI/2,r(wt,.176,.12,0,"gold",36),l(wt,14,.186,0,.034,.1,.05,"edge"),r(wt,.15,.03,.064,"gun",36),o(wt,.15,.012,.078,"edge"),h(yt);let kt=n.portals.some(pt=>pt.includes(B)),Pt=n.locks.some(pt=>pt[0]===B),Vt=n.pulls[B],J=kt?"portal":Pt?"lock":Vt.length?Vt[0][1]>0?"magnet":"reverse":null,nt=On(kt?"violet":Pt?"amber":Vt.length&&Vt[0][1]<0?"rose":"ice");if(J){let pt=s(ct,new Wn(.175,.018,8,40),nt,0,0,.157),ht=s(ct,A,Kr(J),0,0,.178);ht.userData.dynamic=pt.userData.dynamic=!0}else{let pt=s(ct,new Fs(.066,20,10,0,$n,0,Math.PI/2),as("#ff3f63"),0,0,.142);pt.rotation.x=Math.PI/2;let ht=s(ct,new Wn(.074,.014,8,28),"edge",0,0,.147);ht.userData.dynamic=!0}g.push({wheel:G,hub:ct,gear:yt,stones:rt,lamp:nt,lift:0})}),c.edges.forEach(([v,C,L],B)=>{let{loop:k}=c.faces[v],W=d(c.vertices[k[C]]),X=d(c.vertices[k[(C+1)%3]]),tt=d(c.faces[v].normal).add(d(c.faces[L].normal)).normalize(),G=On("edge"),rt=W.distanceTo(X),ct=s(e,new Ii(.03,.03,rt-.1,8),G,...W.clone().lerp(X,.5).addScaledVector(tt,.028));if(ct.quaternion.setFromUnitVectors(Lf,X.clone().sub(W).normalize()),_.push({rail:ct,material:G}),n.locks.some(yt=>yt[1]===B)){let yt=s(e,new Fs(.1,16,10),On("amber"),...W.clone().lerp(X,.5).addScaledVector(tt,.09));m.push({pin:yt,e:B})}}),c.vertices.forEach(v=>{let C=i(R,...d(v).multiplyScalar(1.012));C.quaternion.setFromUnitVectors(Lf,d(v).normalize()),r(C,.115,.1,0,"gold",10,.15),r(C,.075,.07,.07,"edge",10,.115)}),h(R);function M(v,C,L,B,k,W){let X=Pt=>B*(!W||W.has(Pt)?1:.22),tt=os(n,v),G=k&&k.t<.5,rt=G?k.was:v,ct=ax(n,rt),yt=L>=0?Qe(n,L).map(Pt=>Pt[0]):[],wt=n.portals.find(Pt=>Pt.includes(L)),kt=k?n.portals[k.i-n.n]:null;g.forEach(({wheel:Pt,hub:Vt,gear:J,stones:nt,lamp:pt},ht)=>{let St=C[ht],Ht=Math.abs(St-Math.round(St)),pe=Math.min(1,Ht*5)*.17+(ht===L?.075:0);Pt.rotation.z=St*$n/3,Pt.position.z=Vt.position.z=pe,J.rotation.z=-St*$n*2/3;let D=kt?.includes(ht)?Math.max(.03,Math.abs(1-2*k.t)):1;Pt.scale.set(D,1,1),Vt.scale.set(D,1,1);let ie=ht===L?.13:yt.includes(ht)||wt?.includes(ht)?.09:0;nt.forEach(({gem:Ot,glyph:Et},gt)=>{let jt=c.sides[ht][(gt+v[ht])%3],bt=tt[jt],Gt=ct[ht][gt];If(Ot.material,n.palette[Gt]),Et.material.uniforms.slot.value=n.pattern[Gt],Ot.material.uniforms.pulse.value=ie+(bt?.05+X(jt)*.8:0),Et.material.uniforms.pulse.value=bt?1:0}),pt.uniforms.pulse.value=n.locks.some(Ot=>Ot[0]===ht)?Ve(n,v,ht)?.5:-.3:.2}),_.forEach(({rail:Pt,material:Vt},J)=>{Vt.uniforms.pulse.value=tt[J]?.5+X(J)*.9:-.36,Pt.scale.x=Pt.scale.z=tt[J]?1.4+X(J)*1.1:.8});for(let{pin:Pt,e:Vt}of m)Pt.material.uniforms.pulse.value=tt[Vt]?.55:-.05}return{radius:c.radius+.1,view:n.k===5?[.2,-.4,0]:[.18,-.32,.1],update:M,sphere:!0}}function ax(n,t){return Kc(n,t).map((e,i)=>[0,1,2].map(s=>e[(s+t[i])%3]))}function Ff(n,t){let{root:e,group:i,put:s,disc:r,loop:o,stud:a,band:l,batch:h,dial:u}=t,f=[.63,0,-.63],c=[],d=[],g=new Gn(.21,.21),_=new Gn(.4,.4);for(let y=0;y<6;y++){let w=y<3,T=f[y%3],A=w?2.18:1.36,R=A*rx(T),M=A*sx(T),v=i(e,0,M),{wheel:C,lamp:L}=u(y,v),B=$n*R/8*(w?.94:.9),k=w?1.23:.8,W=w?Df(B*1.02,k*1.02,.2,.1):null,X=w?Df(B*.97,k*.965,.165,.13):null,tt=[[-B/2+.12,-k/2],[B/2-.12,-k/2],[B/2,-k/2+.12],[B/2,k/2-.12],[B/2-.12,k/2],[-B/2+.12,k/2],[-B/2,k/2-.12],[-B/2,-k/2+.12]],G=w?null:Js(tt,[[.95,.95,.02],[.93,.93,.1],[.68,.68,.2]]),rt=w?null:Js(tt,[[1.02,1.02,-.05],[1.02,1.02,.04],[.96,.96,.06]]);for(let ct=0;ct<8;ct++){let[yt,wt]=Ze(n,y,ct),kt=i(C);kt.rotation.y=ct*$n/8;let Pt=i(kt,0,0,R);Pt.rotation.x=-T,s(Pt,w?W:rt,"gold");let Vt=s(Pt,w?X:G,w?On(An[yt]):as(yt),0,0,w?.05:.02);if(Vt.userData.dynamic=!0,d.push({gem:Vt,i:y}),w)for(let J of[-1,1]){let nt=s(Pt,g,Kr(wt),0,J*(k*.4825-.075),.187);nt.userData.dynamic=!0}else s(Pt,_,Kr(wt),0,0,.226).userData.dynamic=!0;for(let J of[-1,1])a(Pt,J*B*.5,0,.05,w?.052:.035,L)}h(C),(Qe(n,y).length||n.locks.some(ct=>ct[0]===y))&&c.push({lamp:L,i:y})}let m=i(e);for(let y=0;y<4;y++){let w=s(m,new Wn(2.4,.021,8,120),"gold");w.rotation.y=(y+.5)*$n/8}for(let y of[1,-1]){let w=i(m,0,1.93*y);y<0&&(w.rotation.x=Math.PI),r(w,1.14,.05,-.07,"night",64),r(w,1.17,.07,-.02,"gold",64,1.24),r(w,1.1,.06,.045,"indigo",64,1.16),o(w,1.05,.016,.08,"edge"),o(w,.62,.014,.21,"edge"),l(w,60,.98,.08,.013,.02,.08,"gold"),r(w,.8,.09,.11,"gun",64,.92),r(w,.58,.08,.19,"gold",8,.72),r(w,.4,.12,.28,"indigo",8,.5),r(w,.12,.2,.42,"edge",8,.3);for(let T=0;T<8;T++){let A=i(w);A.rotation.y=y>0?T*$n/8:Math.PI-T*$n/8,s(A,new Xe(.5,.085,.15),An[Ze(n,0,T)[0]],0,.06,1.17),a(A,0,.08,1.3,.1,An[Ze(n,0,T)[0]])}}h(m);let p=i(e);a(p,0,0,0,.52,"#ffd993"),o(p,.66,.02,0,"gold");let b=n.locks[0];function S(y,w,T,A){let R=T>=0?Qe(n,T).map(M=>M[0]):[];t.dials.forEach(({wheel:M,lamp:v,i:C})=>{M.rotation.y=w[C]*$n/8,v.uniforms.pulse.value=b?.[0]===C&&!Ve(n,y,C)?-.55:Nn(n,y,C)?.55:-.4});for(let{gem:M,i:v}of d)M.material.uniforms.pulse.value=(v===T?.2:R.includes(v)?.1:0)+(Nn(n,y,v)?.045+A*.5:0)}return{radius:2.5,view:[.24,-.2,0],update:S,sphere:!0}}var Me=Math.PI,ls=Me*2,{cos:ki,sin:ml}=Math,Of=new O(0,1,0),lh=new O(0,0,1),Ee=(n,t=0,e=0,i=0)=>{let s=new yn;return s.position.set(t,e,i),n.add(s),s};function gl(n,t,e){let i=[],s=[],r=n*.5,o=t*.5,a=Math.min(r,o)*.26,l=(g,_)=>[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]].map(([m,p])=>[m*g,p*g,_]),h=l(1,0),u=l(.96,e*.6),f=l(.84,e);function c(...g){for(let _ of g)i.push(..._),s.push(.5+_[0]/n/.84,.5+_[1]/t/.84)}for(let g=0;g<8;g++){let _=(g+1)%8;c(f[g],f[_],[0,0,e]),c(h[_],h[g],[0,0,0]);for(let[m,p]of[[h,u],[u,f]])c(m[g],m[_],p[g]),c(m[_],p[_],p[g])}let d=new Pe;return d.setAttribute("position",new fe(i,3)),d.setAttribute("uv",new fe(s.map(g=>Math.min(1,Math.max(0,g))),2)),d.computeVertexNormals(),d}function pi(n){let t=new Map;n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert();n.traverse(i=>{!i.isMesh||i.userData.dynamic||(t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(i))});for(let[i,s]of t){if(s.length<2)continue;let r=s.map(o=>{let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return a.applyMatrix4(e.clone().multiply(o.matrixWorld)),o.removeFromParent(),o.geometry.dispose(),a});n.add(new ke(ff(r),i)),r.forEach(o=>o.dispose())}}function Bf(n){let t=new yn,e=new Map,i=[],s=[],r=[],o=b=>(e.has(b)||e.set(b,On(b)),e.get(b));function a(b,S,y,w=0,T=0,A=0){let R=new ke(S,typeof y=="string"?o(y):y);return R.position.set(w,T,A),b.add(R),R}function l(b,S,y,w,T,A=64,R=S){return a(b,new Ii(S,R,y,A,1,!1,Me/A),T,0,w)}function h(b,S,y,w,T){let A=a(b,new Wn(S,y,8,64),T,0,w);return A.rotation.x=Me/2,A}function u(b,S,y,w,T,A="edge"){return a(b,new Lr(T),A,S,y,w)}function f(b,S,y,w,T,A,R,M,v=0){for(let C=0;C<S;C++){let L=ls*C/S+v;a(b,new Xe(T,A,R),M,ml(L)*y,w,ki(L)*y).rotation.y=L}}function c(b,S,y,w,T,A,R){a(b,gl(S*1.04,y*1.04,w*.69),"gold"),a(b,gl(S*.964,y*.96,w*.81),"night",0,0,w*.22);let M=a(b,gl(S*.897,y*.89,w),On(null,R),0,0,w*.42);return M.userData.dynamic=!0,T!==null&&s.push({face:M,i:T,j:A}),M}let d=(b,S,y=Of)=>{let w=Ee(S),T=On("ice");S.userData.dial=b;let A={anchor:S,wheel:w,axis:y,lamp:T,i:b};return i.push(A),A};if(n.k>4){let b={root:t,group:Ee,put:a,disc:l,loop:h,stud:u,band:f,batch:pi,dial:d,metal:o,dials:i};return{root:t,dials:i,dispose:p,...(n.k===7?Ff:Nf)(n,b)}}let g,_=[.28,-.19,0];if(n.k===0){let b=n.base,S=1.55,y=S*ki(Me/b),w=2*S*ml(Me/b),T=b===6?.98:.84,A=T*n.n/2;g=Math.hypot(S+.15,A+.22);for(let R=0;R<n.n;R++){let M=Ee(t,0,A-(R+.5)*T),{wheel:v,lamp:C}=d(R,M);l(v,S,.975*T,0,"gun",b);for(let L of[-1,1])l(v,S+.042,.046,L*T*.451,"gold",b),l(v,S+.028,.024,L*T*.49,"night",b);for(let L=0;L<b;L++){let B=Ee(v);B.rotation.y=L*ls/b;let k=Ee(B,0,0,y-.012);c(k,w*.957,T*.91,.137,R,L,Zn(n,n.start,R,L));for(let W of[-1,1])u(k,0,W*T*.435,.054,.061,C),u(k,W*w*.467,0,.05,.052),a(k,new Xe(.024,T*.69,.032),"gold",W*w*.48,0,.012)}pi(v)}for(let R of[1,-1]){let M=Ee(t,0,A*R);R<0&&(M.rotation.x=Me),l(M,S+.046,.09,.025,"gold",b,S+.01),l(M,S+.045,.11,.112,"indigo",b,S+.05),l(M,S-.11,.106,.21,"edge",b,S+.07),l(M,S-.126,.02,.27,"gun",b);for(let v=0;v<b;v++){let C=ls*v/b,L=Ee(M);L.rotation.y=C;let B=An[Ze(n,0,R>0?v:oe(b/2-v,b))[0]];a(L,new Xe(w*.49,.043,.032),B,0,.115,(S+.05)*ki(Me/b));let k=u(L,0,.12,(S+.08)*ki(Me/b),.136,"edge");k.scale.y=.92,u(L,0,.125,(S+.171)*ki(Me/b),.096,B);for(let W of[-1,1])u(L,w*.36*W,.12,(S+.055)*ki(Me/b),.04,"gold")}h(M,1.14,.018,.285,"edge"),h(M,1.06,.009,.286,"gold"),h(M,.62,.019,.3,"edge"),h(M,.49,.032,.3,"gold"),f(M,72,1.002,.29,.018,.022,.058,"gold");for(let v=0;v<12;v++){let C=Ee(M);C.rotation.y=v*Me/6,u(C,0,.294,.73,v%2?.22:.32,v%2?"gold":"edge").scale.set(.28,.12,1)}l(M,.47,.065,.298,"night",12),l(M,.37,.105,.378,"#31eddf",8,.45),l(M,.15,.122,.49,"#8ffff9",8,.37),pi(M)}}else if(n.k===1){g=2.57,_=[.39,-.53,.17],u(t,0,0,0,.68,as("#52e9ff"));let b=Ee(t);b.rotation.z=.54,b.rotation.x=.49,h(b,.75,.038,0,"gold"),h(b,.83,.015,0,"ice");for(let S=0;S<3;S++){let y=Ee(t),{wheel:w,lamp:T}=d(S,y),A=1.36+S*.5;S===0&&(y.rotation.z=-Me/2),S===2&&(y.rotation.x=Me/2,y.rotateY(Me)),h(w,A,.14,0,"indigo");for(let R of[-1,1])h(w,A,.034,.132*R,"gold");f(w,64,A+.136,0,.029,.122,.018,"edge");for(let R=0;R<8;R++){let M=Ee(w);M.rotation.y=R*Me/4;let v=Ee(M,0,0,A);if(c(v,.69,.66,.123,S,R,Zn(n,n.start,S,R)).parent.children.slice(-3).forEach(C=>{C.rotation.y=Me,C.position.z=-C.position.z}),c(v,.78,.73,.164,S,R,Zn(n,n.start,S,R)),R%2===0){let C=Ee(y);C.rotation.y=R*Me/4;let L=On("ice");r.push({light:L,joint:Zs.find(([B,k,W,X])=>B===S&&R===k||W===S&&R===X)});for(let B of[-1,1])u(C,0,B*.435,A,.087,L)}}pi(w)}}else{let b=n.k===4,S=n.k===3;g=b?2.14:S?2.78:2.82,_=b?[.16,-.18,-.09]:S?[.33,-.25,.02]:[.18,-.13,0];let y=[];if(b){let w=new Rr(2),T=w.attributes.normal,A=Ee(t);a(A,w,"gun");for(let C=0;C<T.count;C+=3){let L=new O().fromBufferAttribute(T,C);y.some(B=>B.dot(L)>.995)||y.push(L)}y.sort((C,L)=>L.z-C.z||C.x-L.x);let R=new Te().setFromUnitVectors(y[0],lh);y.forEach(C=>C.applyQuaternion(R)),A.quaternion.copy(R);let M=new Ir(w),v=M.attributes.position;for(let C=0;C<v.count;C+=2){let L=new O().fromBufferAttribute(v,C),B=new O().fromBufferAttribute(v,C+1),k=L.clone().lerp(B,.5);a(A,new Ii(.032,.032,L.distanceTo(B),8),"gold",...k).quaternion.setFromUnitVectors(Of,B.clone().sub(L).normalize()),u(A,...L,.078,"edge"),u(A,...B,.078,"edge")}M.dispose(),pi(A)}else if(!S){let w=Ee(t);w.rotation.x=Me/2,l(w,1.75,.33,0,"night",6),l(w,1.04,.23,.24,"gold",6),l(w,.95,.36,.46,"indigo",6,1.034),l(w,.73,.37,.815,"#28bace",6,.89),l(w,.22,.45,1.21,"#89faff",6,.73),f(w,6,.87,.68,.05,.07,.22,"gold",Me/6);for(let T=0;T<6;T++){let A=ls*T/6+Me/6,R=u(t,1.75*ml(A),1.75*ki(A),-.23,.59,as("#4aa3e0"));R.scale.set(.46,1,1),R.rotation.z=-A}pi(w)}for(let w=0;w<n.n;w++){let T=ls*w/n.n,A=Ee(t);if(b)A.position.copy(y[w]).multiplyScalar(1.596),A.quaternion.setFromUnitVectors(lh,y[w]);else if(S){let rt=[[-.9,1.53],[.9,1.53],[0,0],[-.9,-1.53],[.9,-1.53]];A.position.set(...rt[w],-.18*Math.abs(w-2))}else A.position.set(1.79*ml(T),1.79*ki(T),.06);let R=d(w,A,lh),{wheel:M,lamp:v}=R,C=Ee(M);C.rotation.x=Me/2;let L=b?5:S?48:6,B=b?.22:.45;l(C,.9,B,.018,"gun",L,.8),l(C,.85,.065,B/2,"gold",L,.91),l(C,.811,.08,B/2+.055,"indigo",L,.846),S&&(f(C,16,.905,0,.169,.33,.157,"gold",w%2?Me/16:0),f(C,16,.9,.171,.126,.022,.114,"gun",w%2?Me/16:0),h(C,.718,.022,.337,"edge"));let k=B/2+.112;h(C,.502,.036,k,"gold"),h(C,.424,.022,k,v);for(let rt=0;rt<n.base;rt++){let ct=ls*rt/n.base,yt=Ze(n,w,rt),wt=Ee(C);wt.rotation.y=ct+Me;let kt=Ee(wt,0,k,.608);kt.rotation.x=-Me/2;let Pt=c(kt,.297,.276,.062,w,rt,yt);Pt.userData.bead=!0}let W=Ee(A,0,0,k+.034),X=c(W,.754,.754,.113,w,0,Zn(n,n.start,w));X.userData.window=!0;let tt=Ee(A,0,.807,k+.093);a(tt,gl(.4,.48,.2),"gun",0,-.037,-.17);let G=Ze(n,w);if(c(tt,.394,.369,.08,null,0,w===n.wild?[0,G[1]]:G),u(A,0,.627,k+.097,.075,"edge"),n.pin===w){let rt=Ee(A,0,-.56,k+.13);R.lock=rt,a(rt,new Xe(.38,.24,.155),"gold"),a(rt,new Wn(.113,.034,6,16),"edge",0,.12),u(rt,0,0,.095,.054,"night")}if(n.mirror.includes(w))for(let rt of[-1,1])a(A,new Xe(.039,.26,.06),"ice",rt*.47,0,k+.065);pi(M),pi(W),pi(tt)}}function m(b,S,y,w){for(let{light:T,joint:A}of r)T.uniforms.pulse.value=cl(n,b,A)?.65:-.44;for(let{i:T,wheel:A,axis:R,lamp:M,lock:v}of i)A.setRotationFromAxisAngle(R,S[T]*ls/n.base),M.uniforms.pulse.value=Nn(n,b,T)?.6:-.46,v&&(v.visible=!Ve(n,b,T));for(let{face:T,i:A,j:R}of s){let{cell:M,pulse:v}=T.material.uniforms;if(T.userData.bead){let C=oe(R+b[A],n.base);M.value=Zn(n,b,A,C)}else T.userData.window?M.value=Zn(n,b,A):M.value=Zn(n,b,A,oe(R+b[A],n.base));v.value=(y===A?.185:0)+w*(Nn(n,b,A)?.7:.24)}}function p(){let b=new Set(e.values());t.traverse(S=>{S.isMesh&&(S.geometry.dispose(),b.add(S.material))});for(let S of b)S.dispose()}return{root:t,dials:i,radius:g,view:_,update:m,dispose:p}}var zf=Math.PI*2;function kf(){let n=0,t=0;return(e,i,s)=>{let r=pl(i);s||(n=(n+e/(2*(r||1100)))%1);let o=s?1:(1-Math.cos(zf*n))/2,a=.82+.18*o;return t+=((r?1-i/15e3:0)-t)*(1-Math.exp(-e/400)),{tip:a,beat:r?o*.55:0,shade:r?s?.64:.14+.46*t+.26*o:0}}}var _l=[[0,[.86,.04,.13]],[9,[.93,.09,.13]],[24,[1,.36,.13]],[42,[.95,.6,.24]],[90,[.86,.66,.36]]];function xl(n){let t=1;for(;t<_l.length-1&&n>_l[t][0];)t++;let[e,i]=_l[t-1],[s,r]=_l[t],o=Math.min(1,Math.max(0,(n-e)/(s-e)));return i.map((a,l)=>a+(r[l]-a)*o)}var jr=n=>"rgb("+n.map(t=>Math.round(t*255)).join(" ")+")";function Vf(){let n=new yn,t=new Xe(.036,.056,.07),e=90;t.setAttribute("idx",new Ri(Float32Array.from({length:e},(a,l)=>l),1));let i=new qe({uniforms:{left:{value:e},tone:{value:new O(1,1,1)},tip:{value:1},beat:{value:0},gain:{value:0}},vertexShader:`
attribute float idx;
varying float side;
uniform float left;
uniform float beat;
varying float id;
varying vec3 N;
void main(){
 id=idx;
 float alive=1.-step(left,idx),last=alive*step(left-1.,idx);
 vec3 p=position*(1.+last*.3);
 // Every fifth link is a longer hour marker, like the batons of a watch dial.
 float five=step(mod(idx,5.),.5);
 p.x*=1.+.35*five;p.y=p.y*(1.+.5*five)-.014*five;
 side=position.x/.018;
 p.y+=.018*beat*alive;
 if(alive<.5)p*=vec3(.62,.34,.5);
 N=normalize(normalMatrix*mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
}`,fragmentShader:`
varying float id;
varying float side;
varying vec3 N;
uniform float left;
uniform float tip;
uniform float beat;
uniform float gain;
uniform vec3 tone;
void main(){
 // Two polished slopes meet on the centre line of each baton.
 float slope=step(0.,side)*.34,edge=1.-smoothstep(.0,.16,abs(side));
 float light=.5+.42*max(0.,dot(N,normalize(vec3(-.35,.65,.7))))-slope+.5*edge;
 vec3 rgb=vec3(.085,.09,.12)*light*1.6;
 if(id<left){
  float last=step(left-1.,id),lamp=1.+beat*.7;
  rgb=tone*light*1.12*lamp+vec3(1.,.92,.74)*edge*.14;
  rgb=mix(rgb,vec3(1.,.93,.72)*tip,last);
  // Won back seconds arrive as a bright run along the end of the ring.
  rgb+=gain*vec3(.75,1.,.95)*smoothstep(left-7.,left,id);
 }
 gl_FragColor=vec4(rgb,1.);
}`}),s=new wr(t,i,e),r=new xe,o=new Te;for(let a=0;a<e;a++){let l=(a+.5)*zf/e;r.compose(new O(Math.sin(l),Math.cos(l),0),o.setFromEuler(new on(0,0,-l)),new O(1,1,1)),s.setMatrixAt(a,r)}return s.frustumCulled=!1,n.add(s),{root:n,uniforms:i.uniforms,dispose(){t.dispose(),i.dispose(),s.dispose()}}}var Ie=Math.PI*2,mi=(n,t,e)=>Math.min(e,Math.max(t,n)),ch=new O(1,0,0),lx=new O(0,1,0),vl=n=>new Te().setFromAxisAngle(lx,n),Hf=(n,t)=>vl(n).premultiply(new Te().setFromAxisAngle(ch,t)),cx=n=>{let t=Math.round(n),e=n-t;return t+4*e*e*e};function hx(){let n=0;return t=>t<n?!1:(n=t+520,!0)}function Gf(n,t,e,i,s,r){let o=matchMedia("(prefers-reduced-motion:reduce)"),a=hx(),l=new Qa({canvas:n,alpha:!0,antialias:!0,powerPreference:"low-power"}),h=new br,u=new Os(-1,1,1,-1,.01,80),f=new Ur;u.position.z=18;let c=t.getContext("2d"),d=i.getContext("2d"),g={id:null},_=je(982),m,p,b,S,y,w,T,A,R,M,v=[],C,L=[],B=-1,k,W=-5e3,X=-5e3,tt=0,G=!0,rt=0,ct=320,yt,wt=null,kt=null,Pt=!1,Vt=0,J=null,nt,pt,ht,St=[],Ht=[],pe=[],D=[],ie=null,Ot=null,Et=null,gt=0,jt=0,bt=0,Gt=1,ce=null,ee=null,I=0,E=0,H=0,$=null,j=null,K=-9999,Dt=kf(),dt=document.querySelector("#peril"),Rt=()=>{if(jt=bt=0,ce){let V=ce;ce=null,V.run()}},At=new fn,lt=new Te;function Mt(){if(!(lt.equals(p.root.quaternion)&&!ee)){if(lt.copy(p.root.quaternion),p.sphere?T=ht*.93/p.radius:(At.setFromObject(p.root,!0),T=Math.min(nt,(b/2-8)/Math.max(-At.min.x,At.max.x),(pt/2-8)/Math.max(-At.min.y,At.max.y))),ee){let V=(gt-ee.t)/ee.span;V>=1&&(ee=null,lt.set(0,0,0,0)),T*=1+Bt(V,ee?.size??0)}u.left=-y/T,u.right=(b-y)/T,u.top=w/T,u.bottom=(w-S)/T,u.updateProjectionMatrix()}}let Bt=(V,q)=>V<1?q*Math.exp(-4.2*V)*Math.cos(V*11):0,xt=()=>{G=!0,tt||(Vt=performance.now(),tt=requestAnimationFrame(er))};function mt(){if(!p)return;b=innerWidth,S=innerHeight;let V=s.getBoundingClientRect(),q=document.querySelector("dialog.finish[open]");if(q&&(S>=b?(V.y=document.querySelector("header").getBoundingClientRect().bottom+8,V.height=q.offsetTop-V.y-12):S>520&&(V.x=12,V.width=q.offsetLeft-24)),y=V.x+V.width/2,w=V.y+V.height*.5,pt=Math.max(40,V.height),ht=Math.min(V.width*.5-13,pt*.5-6)*(j===null?1:.925),!p.sphere){let ot=new fn().setFromObject(p.root,!0).getSize(new O);nt=Math.min(ht*1.72/ot.x,ht*1.72/ot.y,ht*1.02/p.radius)}A=Math.min(devicePixelRatio,2),l.setPixelRatio(A),l.setSize(b,S,!1),lt.set(0,0,0,0),Mt();for(let[ot,Y]of[[t,c],[i,d]])ot.width=b*A,ot.height=S*A,Y.setTransform(A,0,0,A,0,0);hf(e,b,S,y,w,ht),Wt(),xt()}function Wt(){if(d.clearRect(0,0,b,S),Pt)return;let V=Fi(m.p,m.s),q=V.length,ot=Math.min(.05,.2/q*2);d.save(),d.translate(y,w),d.lineCap="butt",V.forEach((Y,st)=>{let x=-Math.PI/2+st*Ie/q+ot/2,P=x+Ie/q-ot;d.beginPath(),d.arc(0,0,ht*.985,x,P),d.lineWidth=Y?3:1,d.strokeStyle=Y?"#ffdd98":"#c9ae7a55",d.shadowColor="#ffbe5c",d.shadowBlur=Y?12:0,d.stroke()}),J!==null&&(d.shadowBlur=0,d.lineWidth=2,d.strokeStyle="#ffffff14",d.beginPath(),d.arc(0,0,ht*.95,0,Ie),d.stroke(),d.strokeStyle=J<.25?"#ff8d72":"#8fe6df",d.shadowColor=d.strokeStyle,d.shadowBlur=8,d.beginPath(),d.arc(0,0,ht*.95,-Math.PI/2,-Math.PI/2+Ie*mi(J,0,1)),d.stroke()),d.restore()}function z(V,q=!1){p&&(h.remove(p.root),p.dispose()),m=V,p=Bf(m.p),h.add(p.root),Pt=q,n.dataset.moving="true",v=m.s.slice(),R=new Te().setFromEuler(new on(...p.view)),B=-1,C=M=k=wt=kt=ce=ee=Et=Ot=ie=null,jt=bt=0,g.id=null,g.i=void 0,L=[],St=[],Ht=[],pe=[],D=[],X=W=-5e3,Jn.wave.value.w=-99,Jn.tone.value.set(0,0,0),p.root.quaternion.copy(R),!o.matches&&!document.hidden&&(yt=vl(-1.25).multiply(R),p.root.quaternion.copy(yt),M=R.clone(),rt=gt,ct=m.p.mode==="rush"?420:900),p.update(m.s,v,-1,0),mt()}let it=V=>[y+V.x*T,w-V.y*T];function ft(V){let{anchor:q,axis:ot}=p.dials[V];return{center:q.getWorldPosition(new O),axis:ot.clone().applyQuaternion(q.getWorldQuaternion(new Te))}}function Tt(V){let q=m.p;if(Zt(q)){let st=Tn(q),[x,P]=st.edges[V],N=st.faces[x].loop,F=new O(...st.vertices[N[P]]).add(new O(...st.vertices[N[(P+1)%3]])).multiplyScalar(.52).applyQuaternion(p.root.quaternion);return{at:F,out:F.clone().normalize()}}if(q.k===1){let[st,x]=Zs[V],P=1.36+st*.5,N=x*Math.PI/4,F=p.dials[st].anchor.localToWorld(new O(Math.sin(N)*P,0,Math.cos(N)*P));return{at:F,out:F.clone().normalize()}}let{center:ot,axis:Y}=ft(V);if(q.k===0||q.k===7){let st=q.k===0?1.6:V<3?2.2:1.5;return{at:ot.clone().add(new O(0,0,st)),out:new O(0,ot.y*.3,1).normalize(),wide:st}}return{at:ot.clone().addScaledVector(Y,.3),out:Y}}let at=["#ff5a6e","#ffa24a","#ffe27a","#8dffc4","#6fd6ff","#b79bff"];function Q(V,q,ot=[]){let Y=gt,st=ot.length,x=st>1||q;if((st||q)&&C&&C.swap===void 0&&(C=null,v=m.s.slice()),o.matches||!st&&!q)return;if(!a(performance.now())){if(!st)return;let F=ot[0],{at:U,wide:Z}=Tt(F);pe.push({j:F,at:U,wide:Z,t:Y,span:240}),jt=34;return}W=Y,Ot=q?null:new Set(ot),q&&(X=Y);let P=ot.map(Tt),N=ft(V).center;if(Et={t:Y,at:q?new O:N,span:q?1150:x?820:480,far:q?5.4:x?4.6:2.3,power:q?.5:x?.62:.42,tone:x||I>.3?[1,.76,.38]:[.45,.95,1]},ee={t:Y,span:q?620:x?460:240,size:q?.05:x?.034+.006*Math.min(st,4):.011+.012*I},jt=q?120:x?85:34+30*I,x&&(bt=Gt=q?460:st>2?500:300),P.forEach(({at:F,out:U,wide:Z},et)=>{pe.push({j:ot[et],at:F,t:Y+et*(x?9:45),span:q||x?620:420,wide:Z});let ut=x?13:8,_t=new O(U.y,-U.x,.2).normalize(),Lt=U.clone().cross(_t);for(let Qt=0;Qt<ut;Qt++){let ve=Qt*Ie/ut+_()*.5,ue=.35+_()*.95,me=U.clone().addScaledVector(_t,Math.cos(ve)*ue).addScaledVector(Lt,Math.sin(ve)*ue).normalize(),Ft=Z?F.clone().addScaledVector(ch,(_()-.5)*Z*1.3):F;Ht.push({at:Ft,dir:me,t:Y+(x?et*9:et*45+_()*30),span:(x?620:330)*(.7+.5*_()),reach:p.radius*(x?.85:.42)*(.55+.7*_())*(1+.35*I),tone:at[(Qt+et)%6],w:x?.085:.055})}let[Nt,Ut]=it(F);St.push({x:Nt,y:Ut,t:Y+et*45,size:ht*(.2+.1*st+.18*I),gold:x||I>.3});let Jt=6+st*5+Math.round(I*10);for(let Qt=0;Qt<Jt;Qt++){let ve=_()*Ie,ue=(.32+.12*st+.2*I)*ht*(.25+.8*_());L.push(Ct(Nt,Ut,ve,ue,Y+et*45,380+_()*420,1))}}),x&&St.push({x:it(N)[0],y:it(N)[1],t:Y,size:ht*1.15,gold:!0}),q){St.push({x:y,y:w,t:Y,size:ht*1.5,gold:!0},{x:y,y:w,t:Y+130,size:ht*1.25,gold:!0});for(let F=0;F<130;F++)L.push(Ct(y,w,_()*Ie,1.35*ht*(.25+.8*_()),Y,900+_()*900,1.25));for(let F=0;F<26;F++){let U=F*Ie/26,Z=new O(Math.cos(U),Math.sin(U),.35).normalize();Ht.push({at:new O,dir:Z,t:Y+_()*90,span:900,reach:p.radius*1.55*(.7+.5*_()),tone:at[F%6],w:.11})}}}function Ct(V,q,ot,Y,st,x,P){return{x:V,y:q,dx:Math.cos(ot)*Y,dy:Math.sin(ot)*Y,born:st,life:x,spin:_()*6-3,tone:["#fff1cf","#ffd78c","#e9a94f","#ffffff","#a8ece6"][Math.floor(_()*5)],rad:(_()*2.6+1.3)*P}}function Xt(V,q,ot,Y=1){c.save(),c.translate(V,q),c.rotate(ot),c.lineCap="round",c.lineJoin="round",c.globalAlpha=Y,c.beginPath();for(let st of[-6,4])c.moveTo(st,-8),c.lineTo(st+7,0),c.lineTo(st,8);c.strokeStyle="#071222",c.lineWidth=9,c.stroke(),c.strokeStyle="#9ffff5",c.lineWidth=3.5,c.stroke(),c.restore()}function he(V,q,ot,Y,st=1.35){let x=V.clone().add(q).multiplyScalar(.5);x.length()<.3&&x.add(new O(p.radius*.8,0,.4)),x.setLength(Math.max(V.length(),q.length())*st);let P=new Pr(V,x,q).getPoints(40),N=mi(ht/95,2.4,4.6),[F,U]=it(q),Z=q.z<-.2;if(c.save(),c.lineCap="round",c.lineJoin="round",Zt(m.p)&&V.z>0){let[et,ut]=it(V);c.beginPath(),c.rect(0,0,b,S),c.moveTo(et+T*.21,ut),c.arc(et,ut,T*.21,0,Ie),c.clip("evenodd")}for(let et of[!0,!1]){c.beginPath();let ut=!1;for(let _t of P){let[Lt,Nt]=it(_t);if(_t.z<-.2!==et){ut=!1;continue}ut?c.lineTo(Lt,Nt):c.moveTo(Lt,Nt),ut=!0}c.globalAlpha=et?.78:1,c.setLineDash([]),c.shadowBlur=0,c.strokeStyle="#05070de0",c.lineWidth=N+5,c.stroke(),c.strokeStyle=ot,c.shadowColor=ot,c.shadowBlur=2,c.lineWidth=N,c.setLineDash([N*3,N*2.2]),c.lineDashOffset=-Y*N*2.6,c.stroke()}c.setLineDash([]),c.shadowBlur=0,c.globalAlpha=Z?.9:1,c.beginPath(),c.arc(F,U,N*2.5,0,Ie),c.fillStyle="#05070de0",c.fill(),c.strokeStyle=ot,c.lineWidth=N*.7,c.stroke(),c.beginPath(),c.arc(F,U,N*.95,0,Ie),c.fillStyle=ot,c.fill(),c.restore()}function se(V){let q=Tn(m.p),{loop:ot,normal:Y}=q.faces[V],st=new O(...Y).multiplyScalar(.12);c.save(),c.beginPath();for(let x of ot){let[P,N]=it(new O(...q.vertices[x]).multiplyScalar(.97).add(st).applyQuaternion(p.root.quaternion));c.lineTo(P,N)}c.closePath(),c.lineJoin="round",c.strokeStyle="#05070dcc",c.lineWidth=6,c.stroke(),c.strokeStyle="#fff3d2",c.shadowColor="#ffc766",c.shadowBlur=14,c.lineWidth=2.4,c.stroke(),c.restore()}let mn=()=>!Pt&&B>=0&&m.p.k>4&&!C&&(Qe(m.p,B).length||m.p.portals?.some(V=>V.includes(B))||m.p.locks.some(V=>V[0]===B));function gn(V){let q=m.p,ot=ft(B).center,Y=P=>{let N=ft(P);return q.k===7?new O(P<3?1.75:1,N.center.y*.96,1.1).applyQuaternion(new Te):N.center},st=q.k===7?Y(B):ot;for(let[P,N]of Qe(q,B))he(st,Y(P),N>0?"#86fff2":"#ff9989",V,q.k===7?1.05:1.35);if(q.k===7)return;let x=q.portals.find(P=>P.includes(B));x&&he(st,Y(x[0]===B?x[1]:x[0]),"#e0baff",V,1.5);for(let[P,N]of q.locks)if(P===B){let F=Tn(q),[U,Z]=F.edges[N],et=F.faces[U].loop,ut=new O(...F.vertices[et[Z]]).add(new O(...F.vertices[et[(Z+1)%3]])).multiplyScalar(.52);he(st,ut.applyQuaternion(p.root.quaternion),"#ffc566",V)}}function ro(V){c.clearRect(0,0,b,S);let q=o.matches?0:V/640,ot=g.id!==null&&g.tap!==null&&g.far<8?g.tap:B;if(Zt(m.p)&&ot>=0&&!Pt&&!C&&ft(ot).axis.z>.05&&se(ot),mn()&&!M&&gn(q),k&&g.id===null&&!M){let[Y,st]=k,{axis:x,center:P}=ft(Y);if(m.p.k===0||m.p.k===7){let[N,F]=it(P),U=m.p.k===0?1.7:Y<3?2.3:1.6;Xt(N+st*(T*U+6+4*Math.sin(q)),F,st>0?0:Math.PI)}else{let N=(m.p.k===1?1.36+Y*.5:Zt(m.p)?.74:.89)*T,[F,U]=it(P),Z=m.p.k===1?st:-st;c.save(),c.translate(F,U),m.p.k===1&&c.scale(1,-.84),c.beginPath(),c.arc(0,0,N,-Math.PI*.74,-Math.PI*.26),c.lineWidth=9,c.strokeStyle="#071222",c.stroke(),c.strokeStyle="#9ffff5",c.lineWidth=3.5,c.stroke(),Xt(Z*.66*N,-.75*N,Z>0?.75:Math.PI-.75),c.restore()}}if(!o.matches){Qn(V),St=St.filter(Y=>V-Y.t<900);for(let Y of St){let st=(V-Y.t)/900,x=1-(1-st)**3;if(!(st<0)){c.save(),c.translate(Y.x,Y.y),c.shadowBlur=18,c.shadowColor=Y.gold?"#ffbc55":"#7cece4";for(let P=0;P<(Y.gold?3:1);P++)c.globalAlpha=(1-st)**1.4,c.strokeStyle=Y.gold?P===1?"#fff6dc":"#ffce7c":"#a9f4ed",c.lineWidth=2.4-P*.7,c.beginPath(),c.arc(0,0,Math.max(1,Y.size*x-P*9),0,Ie),c.stroke();if(Y.gold)for(let P=0;P<48;P++)c.rotate(Ie/48),c.beginPath(),c.moveTo(Y.size*x+5,0),c.lineTo(Y.size*x+(P%4?10:18),0),c.lineWidth=1,c.stroke();c.restore()}}L=L.filter(Y=>V-Y.born<Y.life);for(let Y of L){let st=(V-Y.born)/Y.life,x=1-(1-st)**2.4,P=Y.rad*(1.25-st);st<0||(c.save(),c.globalAlpha=(1-st)**.8,c.fillStyle=Y.tone,c.translate(Y.x+Y.dx*x,Y.y+Y.dy*x+st*st*52),c.rotate(Y.spin*st),c.beginPath(),c.moveTo(0,-P*1.9),c.lineTo(P,0),c.lineTo(0,P*1.9),c.lineTo(-P,0),c.fill(),c.restore())}c.globalAlpha=1}}function Qn(V){c.save(),c.globalCompositeOperation="lighter",c.lineCap="round",D=D.filter(q=>V-q.t<230+260*I);for(let q=1;q<D.length;q++){let ot=D[q],Y=D.findLast((x,P)=>P<q&&x.key===ot.key);if(!Y||ot.t-Y.t>90)continue;let st=1-(V-ot.t)/(230+260*I);c.globalAlpha=st*(ot.z>-.3?.35+.6*I:.12),c.strokeStyle=I>.3?"#ffb84a":"#bfeee9",c.lineWidth=(1.4+4.5*I)*st+.4,c.beginPath(),c.moveTo(Y.x,Y.y),c.lineTo(ot.x,ot.y),c.stroke()}Ht=Ht.filter(q=>V-q.t<q.span);for(let q of Ht){let ot=(V-q.t)/q.span;if(ot<0)continue;let Y=1-(1-Math.min(1,.2+ot*2.6))**3,st=q.reach*Math.max(0,ot-.35)*.8,x=q.at.clone().addScaledVector(q.dir,st),P=q.at.clone().addScaledVector(q.dir,q.reach*Y+st),[N,F]=it(x),[U,Z]=it(P),et=Math.hypot(U-N,Z-F);if(et<2)continue;let ut=-(Z-F)/et*q.w*T,_t=(U-N)/et*q.w*T,Lt=c.createLinearGradient(N,F,U,Z);Lt.addColorStop(0,"#fffbe6"),Lt.addColorStop(.22,q.tone),Lt.addColorStop(1,q.tone+"00"),c.globalAlpha=(1-ot)**1.3*(x.z<-.4?.25:.9),c.fillStyle=Lt,c.beginPath(),c.moveTo(N-ut*.25,F-_t*.25),c.lineTo(N+ut*.25,F+_t*.25),c.lineTo(U+ut,Z+_t),c.lineTo(U-ut,Z-_t),c.fill()}c.globalCompositeOperation="source-over",pe=pe.filter(q=>V-q.t<q.span);for(let q of pe){let ot=(V-q.t)/q.span;if(ot<0)continue;let Y=1+.2*(1-Math.min(1,ot*3.2))**3,st;if(Zt(m.p)){let x=Tn(m.p),[P,N,F]=x.edges[q.j],U=x.faces[P].loop,Z=new O(...x.vertices[U[N]]).add(new O(...x.vertices[U[(N+1)%3]])).multiplyScalar(.5);if(st=[x.vertices[U[N]],x.faces[P].center,x.vertices[U[(N+1)%3]],x.faces[F].center].map(et=>new O(...et).sub(Z).multiplyScalar(Y).add(Z).multiplyScalar(1.05).applyQuaternion(p.root.quaternion)),Z.applyQuaternion(p.root.quaternion).z<0)continue;st=st.map(it)}else{let[x,P]=it(q.at),N=(q.wide??.62)*T*Y,F=(q.wide?.42:.62)*T*Y;st=[[x-N,P],[x,P-F],[x+N,P],[x,P+F]]}c.beginPath(),st.forEach(([x,P])=>c.lineTo(x,P)),c.closePath(),c.lineJoin="round",c.globalAlpha=(1-ot)**.9,c.shadowColor="#ffbf5a",c.shadowBlur=20,c.strokeStyle="#fff6da",c.lineWidth=3.4*(1-ot)+.8,c.stroke(),c.globalAlpha=.16*(1-ot)**2,c.fillStyle="#ffe9b8",c.fill()}if(c.shadowBlur=0,I>.3&&!o.matches){c.globalCompositeOperation="lighter";for(let q=0;q<2;q++){let ot=V*(.0011+.0016*I)+q*Math.PI;for(let Y=0;Y<22;Y++)c.globalAlpha=I*(1-Y/22)**2*.9,c.strokeStyle=Y<3?"#fff3cf":"#ffac3d",c.lineWidth=(1-Y/22)*(3+3*I)+.5,c.beginPath(),c.arc(y,w,ht*.985,ot-(Y+1)*.034,ot-Y*.034),c.stroke()}}c.restore()}function tr(){if(ie&&ie.length===v.length&&!o.matches)for(let{i:V,anchor:q,axis:ot}of p.dials){if(Math.abs(v[V]-ie[V])<.012||D.length>420)continue;let Y=m.p.k,st=ot.y>.5,x=Y===0?1.62:Y===1?1.36+V*.5:Y===7?(V<3?2.3:1.5)*(V%3===1?1:.81):Zt(m.p)?1.08:.92,P=Zt(m.p)?3:4;for(let N=0;N<P;N++){let F=v[V]*Ie/m.p.base+(st?(N+.5)*Ie/4:-Math.PI/2+N*Ie/P),U=q.localToWorld(st?new O(Math.sin(F)*x,0,Math.cos(F)*x):new O(Math.cos(F)*x,Math.sin(F)*x,.2)),[Z,et]=it(U);D.push({key:V*8+N,x:Z,y:et,z:U.z,t:gt})}}ie=v.slice()}function oo(V){if(j===null||!$)return;let q=$.uniforms,ot=performance.now(),Y=xl(j),st=Dt(V,j*1e3,o.matches);q.left.value=j,q.tone.value.set(...Y),q.tip.value=st.tip,q.beat.value=st.beat,q.gain.value=o.matches?0:Math.sin(Math.PI*mi((ot-K)/1100,0,1))**2,dt.style.opacity=r.blocked()||document.hidden?0:st.shade;let x=ht*1.085/T;if($.root.scale.set(x,x,x),$.root.rotation.set(o.matches?0:.1*Math.sin(ot/1700),o.matches?0:.1*Math.cos(ot/2100),0),o.matches||r.blocked())return;H+=V*(j<5?.16:j<15?.09:j<45?.03:.008);let P=j/90*Ie;if(j<15&&_()<V*(j<5?.05:.02)){let N=_()<.5?_()*.13:1-_()*.13;L.push({x:b*N,y:S*(.55+.45*_()),dx:(_()-.5)*40,dy:-S*(.16+.2*_()),born:gt,life:900+_()*700,spin:0,tone:jr(Y),rad:_()*1.6+.8})}for(;H>1;H--){let N=P-Math.PI/2+.25+_()*1.7,F=ht*(.08+.3*_())*(j<15?1.5:1);L.push({x:y+Math.sin(P)*ht*1.085,y:w-Math.cos(P)*ht*1.085,dx:Math.cos(N)*F,dy:Math.sin(N)*F,born:gt,life:260+_()*460,spin:0,tone:_()<.4?"#fff2cc":jr(Y),rad:_()*1.5+.7})}}function er(V){tt=0;let q=Math.min(100,Math.max(0,V-Vt));Vt=V;let ot=jt>0?0:bt>0?.2+.8*(1-bt/Gt)**1.5:1,Y=q*ot;if(jt>0?jt-=q:bt>0&&(bt=Math.max(0,bt-q)),gt+=Y,V=gt,I+=(E-I)*Math.min(1,q/160),ce&&V>=ce.t){let P=ce;ce=null,P.run()}if(M&&(!o.matches||a(performance.now()))){let P=o.matches?1:mi((V-rt)/ct,0,1);p.root.quaternion.slerpQuaternions(yt,M,1-(1-P)**4),P===1&&(p.root.quaternion.copy(M),M=null),G=!0}else if(kt){let P=mi((V-kt.t)/1900,0,1);p.root.quaternion.copy(vl((1-(1-P)**4)*Ie).multiply(kt.q)),P===1&&(kt=null),G=!0}else if(wt&&g.id===null){p.root.quaternion.premultiply(Hf(wt.x*Y,wt.y*Y));let P=Math.exp(-Y*.0034);wt.x*=P,wt.y*=P,Math.hypot(wt.x,wt.y)<6e-5&&(wt=null),G=!0}else Pt&&g.id===null&&!o.matches&&(p.root.quaternion.multiply(vl(Y*22e-5)),G=!0);let st=null;if(C){let P=o.matches?1:mi((V-C.t)/(C.swap===void 0?340:620),0,1);if(C.swap!==void 0)st={i:C.swap,was:C.was,t:P},v=P<.5?C.from:C.to;else{let N=P===1?1:1-Math.exp(-6.4*P)*Math.cos(10.5*P);v=C.from.map((F,U)=>F+(C.to[U]-F)*N)}P===1&&(v=m.s.slice(),C=null,st=null),G=!0}if(Et){let P=(V-Et.t)/Et.span;P>=1?(Et=null,Jn.wave.value.w=-99,Jn.tone.value.set(0,0,0)):(Jn.wave.value.set(Et.at.x,Et.at.y,Et.at.z-u.position.z,Et.far*(1-(1-P)**1.7)),Jn.tone.value.set(...Et.tone).multiplyScalar(Et.power*(1-P)**.8)),G=!0}(ee||j!==null)&&(G=!0),(G||V-W<640)&&(p.update(m.s,v,g.i??B,o.matches?0:Math.max(0,1-(V-W)/600)*(V-X<700?.5:.6),st,Ot),Mt(),tr(),oo(q),l.render(h,u),G=!1,n.dataset.moving=String(!!(M||C||wt||kt||ce||g.id!==null))),ro(V);let x=Pt||k||mn();(M||C||wt||kt||ce||Et||ee||jt>0||bt>0||L.length||St.length||Ht.length||pe.length||D.length||V-W<700||j!==null&&!document.hidden||Math.abs(E-I)>.02||!o.matches&&(x||I>.3)&&g.id===null&&!document.hidden)&&(tt=requestAnimationFrame(er))}function ds(V,q){f.setFromCamera({x:V/b*2-1,y:1-2*q/S},u);let ot=f.intersectObject(p.root)[0];if(!ot)return{};for(let Y=ot.object;Y;Y=Y.parent)if(Y.userData.dial!==void 0)return{i:Y.userData.dial,point:ot.point};return{}}function nr(V,q=0,ot=!0){k=q?[V,q]:null,B=V;let Y;if(V<0||m.p.k===0||m.p.k===7)Y=V<0||q||ot?R.clone():null;else if(Zt(m.p)){let{axis:st}=ft(V);(ot||st.z<.62)&&(Y=new Te().setFromUnitVectors(st,new O(.1,.2,1).normalize()).multiply(p.root.quaternion))}else{let st=p.dials[V].anchor.quaternion.clone().invert();Y=m.p.k===1?new Te().setFromAxisAngle(ch,.92).multiply(st):st}Y&&(yt=p.root.quaternion.clone(),M=Y,rt=gt,ct=m.p.mode==="rush"?300:460,wt=kt=null,n.dataset.moving="true"),xt()}function ps(V,q){v=m.s.slice();let ot=m.p.n;v[V]+=q;for(let[Y,st]of Qe(m.p,V))v[Y]+=q*st;!Zt(m.p)&&V>=ot&&(v[m.p.split[V-ot]]+=q),xt()}function ir(V,q,ot,Y){let st=()=>Q(V,ot,Y);q&&!o.matches?ce={t:gt+q,run:st}:st()}function ao(V,q,ot=!1,Y){Rt();let st=v.slice(),x=m.p,P=Zt(x),N=m.s.slice();if(P&&V>=x.n){let[F,U]=x.portals[V-x.n],Z=m.s.slice();[Z[F],Z[U]]=[(3-m.s[U])%3,(3-m.s[F])%3],Z[V]^=1,C={from:Z,to:N,swap:V,was:Z,t:gt},ir(F,310,ot,Y)}else{for(let F=0;F<N.length;F++)N[F]+=Math.round((st[F]-N[F])/x.base)*x.base;!P&&V>=x.n&&(N[x.split[V-x.n]]+=q),C={from:st,to:N,t:gt},V!==null&&ir(!P&&V>=x.n?x.split[V-x.n]:V,Math.max(...st.map((F,U)=>Math.abs(F-N[U])))>.3?52:0,ot,Y)}n.dataset.moving="true",o.matches&&k&&(M=null),k=null,P||(B=-1),ot&&(B=-1,M=wt=null,o.matches||(kt={q:p.root.quaternion.clone(),t:gt+220})),Wt(),xt()}n.addEventListener("pointerdown",V=>{if(g.id!==null||V.button!==0||r.blocked())return;let q=V.clientX,ot=V.clientY,{i:Y,point:st}=Pt?{}:ds(q,ot),x=Zt(m.p),P=x&&Y!==void 0?Y:null;x&&Y!==r.selected()&&(Y=void 0);let N=Y===void 0?null:r.channel(Y);if(!(N===-1&&!x)){if(N===-1&&(Y=void 0),Rt(),C&&(v=m.s.slice(),C=null),n.setPointerCapture(V.pointerId),n.focus({preventScroll:!0}),kt=wt=M=null,Object.assign(g,{id:V.pointerId,x:q,y:ot,i:Y,channel:N,delta:0,tap:P,far:0,q:p.root.quaternion.clone(),px:q,py:ot,pt:performance.now(),vx:0,vy:0}),(!x||P===null)&&(k=null),x||(B=-1),Y!==void 0){let{center:F,axis:U}=ft(Y),Z=st.sub(F);Z.addScaledVector(U,-Z.dot(U));let et=U.clone().cross(Z),ut=Math.hypot(et.x,et.y);g.dir=ut<.11?[1,0]:[et.x/ut,-et.y/ut],g.step=mi(T*Math.max(ut,.63)*Ie/m.p.base,36,132),g.polar=Math.abs(U.z)>.68&&Math.hypot(Z.x,Z.y)*T>9,g.center=it(F),g.sign=Math.sign(U.z),g.last=Math.atan2(g.center[1]-ot,q-g.center[0])}xt()}}),n.addEventListener("pointermove",V=>{if(V.pointerId!==g.id)return;let{x:q,y:ot,i:Y,q:st,channel:x,dir:P,center:N,delta:F}=g,U=V.clientX-q,Z=V.clientY-ot;if(g.far=Math.max(g.far,Math.hypot(U,Z)),Y===void 0){if(g.tap!==null&&g.far<8)return;let et=performance.now(),ut=Math.max(4,et-g.pt);g.vx=.6*g.vx+.4*(V.clientX-g.px)/ut,g.vy=.6*g.vy+.4*(V.clientY-g.py)/ut,Object.assign(g,{px:V.clientX,py:V.clientY,pt:et}),k=null,p.root.quaternion.copy(Hf(U*.011,Z*.011)).multiply(st),xt();return}if(g.polar){let et=Math.atan2(N[1]-V.clientY,V.clientX-N[0]),ut=et-g.last;g.last=et,g.delta+=Math.atan2(Math.sin(ut),Math.cos(ut))*g.sign*m.p.base/Ie}else g.delta=(U*P[0]+Z*P[1])/g.step;g.delta=mi(g.delta,-m.p.base,m.p.base),Math.round(F)!==Math.round(g.delta)&&r.tick(),ps(x,cx(g.delta))});function Dl(V){if(V.pointerId!==g.id)return;let{channel:q,delta:ot,i:Y,tap:st,far:x}=g;if(g.id=null,g.i=void 0,st!==null&&x<8&&V.type==="pointerup"){v=m.s.slice(),st===r.selected()?r.press(st):(r.select(st),nr(st,0,!1)),xt();return}if(Y===void 0){let N=performance.now()-g.pt<70,F=Math.hypot(g.vx,g.vy);if(N&&F>.12&&!o.matches&&V.type==="pointerup"){let U=Math.min(1,2.2/F)*.011;wt={x:g.vx*U,y:g.vy*U},n.dataset.moving="true"}xt();return}if(V.type!=="pointerup"){v=m.s.slice(),xt();return}let P=Math.sign(ot)*Math.floor(Math.abs(ot)+.55);P===0&&Math.abs(ot)<.07&&(B=Y,r.select(Y)),P?r.act(q,P):(C={from:v.slice(),to:m.s.slice(),t:gt},xt())}for(let V of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(V,Dl);return window.addEventListener("resize",mt),o.addEventListener("change",()=>{o.matches&&(L=[],St=[],pe=[],D=[],Ht=[],W=K=-9999,wt=kt=ee=Et=null,Jn.tone.value.set(0,0,0),Rt()),xt()}),document.addEventListener("visibilitychange",()=>{!document.hidden&&p&&xt()}),{load:z,snap:ao,focus:nr,layout:mt,top:()=>w-ht*(j===null?1:1.13),busy:()=>g.id!==null,mark:V=>{B=V,k=null,xt()},heat:V=>{E=mi(V,0,1),p&&xt()},gain:()=>{let V=performance.now();V-K>=1100&&(K=V),xt()},chrono:V=>{let q=j;j=V,V===null?(dt.style.opacity=0,$&&(h.remove($.root),$.dispose(),$=null)):$||($=Vf(),h.add($.root)),q===null!=(V===null)&&mt(),xt()},power:V=>{J=V,p&&Wt()},refresh:()=>{Wt(),xt()}}}var Ae,cs,hh,yl;function Wf(){if(window.AudioContext){if(!Ae){Ae=new AudioContext({sampleRate:48e3}),cs=Ae.createGain(),cs.gain.value=.51,cs.connect(Ae.destination),hh=Ae.createBuffer(1,2100,Ae.sampleRate);let n=hh.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=(Math.random()*2-1)*Math.exp(-t/375)}Ae.state==="suspended"&&Ae.resume()}}function uh(n){Ae&&cs.gain.setTargetAtTime(n?0:.51,Ae.currentTime,.006)}function Ml(n){if(!Ae)return;let t=Ae.currentTime;if(!yl){if(!n)return;let e=Ae.createGain(),i=Ae.createBiquadFilter();e.gain.value=0,i.type="lowpass",i.Q.value=2.2,i.frequency.value=240;for(let s of[130.81,196.4,261.1]){let r=Ae.createOscillator();r.type="sawtooth",r.frequency.value=s,r.connect(i),r.start(t)}i.connect(e).connect(cs),yl={out:e,filter:i}}yl.out.gain.setTargetAtTime(n*.055,t,n?.18:.45),yl.filter.frequency.setTargetAtTime(240+1100*n,t,.25)}function Xf(n,t=1){if(!Ae)return;let e=Ae.currentTime;function i(r,o,a,l=0,h=1){let u=Ae.createOscillator(),f=Ae.createGain(),c=e+l;u.frequency.setValueAtTime(r,c),u.frequency.exponentialRampToValueAtTime(r*h,c+a),f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(o,c+.002),f.gain.exponentialRampToValueAtTime(1e-4,c+a),u.connect(f).connect(cs),u.start(c),u.stop(c+a+.01)}let s=[1,1.125,1.25,1.5,1.6667,2,2.25,2.5,3][Math.min(8,Math.max(0,t-1))];if(n==="heart")for(let[r,o]of[[0,1],[.15,.66]])i(64,.34*o*t,.2,r,.62),i(152,.24*o*t,.12,r,.55),i(228,.09*o*t,.07,r,.6);else if(n==="tick")i(t>1?2300:1720,.075*t,.035,0,.8),i(860,.05*t,.03,0,.7);else if(n==="cascade")i(65.4,.34,.95,0,1.5),[523.25,659.26,783.99,1046.5,1318.5,1568].slice(0,3+t).forEach((r,o)=>{i(r*(o%2?1.002:1),.15-o*.012,1.15,.03+o*.055),i(r*3.01,.026,.5,.03+o*.055)});else if(n==="portal")[392,587.33,880].forEach((r,o)=>i(r,.15,.5,o*.07,1.5));else if(n==="unlock")i(140,.3,.14,0,.6),[783.99,1046.5].forEach((r,o)=>i(r,.17,.8,.09+o*.08));else if(n==="stop")[392,329.63,261.63].forEach((r,o)=>i(r,.2,.9,o*.17,.97));else if(n==="win"||n==="match")(n==="win"?[523.25,659.26,783.99,1174.66]:[659.26*s,987.77*s]).forEach((o,a)=>{i(o,.237-a*.013,1.04,a*.048),i(o*2.008,.07,.65,a*.048)});else{let r=Ae.createBufferSource(),o=Ae.createBiquadFilter();o.type="bandpass",o.frequency.value=n==="step"?3500:1920,o.Q.value=1.8,r.buffer=hh,r.connect(o).connect(cs),r.start(e),i(n==="step"?1110:530,.24,.071,0,.51),i(180,.18,.11,0,.7)}}var It=n=>document.querySelector(n),ux={grid:"M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM17 13.4 20.6 17 17 20.6 13.4 17Z",undo:"M8.5 5 4 9.5 8.5 14M4.5 9.5H14a5.5 5.5 0 0 1 0 11H9",reset:"M6 5v14M19 5.5 9.5 12l9.5 6.5Z",hint:"M12 3v2M4.8 6.2l1.4 1.4M19.2 6.2l-1.4 1.4M9.5 18h5M10.5 21h3M9.5 18c0-2-2.5-3-2.5-6a5 5 0 0 1 10 0c0 3-2.5 4-2.5 6",help:"M9.2 9a3 3 0 1 1 4.3 2.7c-1.1.6-1.5 1.2-1.5 2.5M12 17.4v.2",home:"M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",close:"M6 6l12 12M18 6 6 18",star:"M12 1.5 19 8.5 12 22.5 5 8.5ZM5 8.5H19M9 8.5l3 14 3-14-3-7Z",loud:"M4 9.5h3.5L12 6v12l-4.5-3.5H4ZM15.5 9q2.4 3 0 6M18.3 6.6q4.4 5.4 0 10.8",silent:"M4 9.5h3.5L12 6v12l-4.5-3.5H4ZM16 9.8l4.4 4.4m0-4.4L16 14.2",back:"M14.5 5 8 12l6.5 7",forward:"M9.5 5 16 12l-6.5 7",ccw:"M5 5v5h5M5.4 10A7.6 7.6 0 1 1 4.6 14",cw:"M19 5v5h-5M18.6 10A7.6 7.6 0 1 0 19.4 14",journey:"M12 3a9 9 0 1 0 .01 0M15.6 8.4l-2.2 5-5 2.2 2.2-5Z",endless:"M12 12c-2-2.8-3.7-4-5.5-4a4 4 0 0 0 0 8c1.8 0 3.5-1.2 5.5-4s3.7-4 5.5-4a4 4 0 0 1 0 8c-1.8 0-3.5-1.2-5.5-4Z",daily:"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5ZM17 4v4M15 6h4",rush:"M12 6a7.5 7.5 0 1 0 .01 0M12 9.5v4l2.5 1.5M10 2.5h4M12 2.5V6",exact:"M12 4a8 8 0 1 0 .01 0M12 9a3 3 0 1 0 .01 0M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5",magnet:"M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4ZM6 7.5h4M14 7.5h4",reverse:"M8 4 4 8l4 4M4 8h12M16 12l4 4-4 4M20 16H8",lock:"M6 11h12v9H6ZM8.5 11V8a3.5 3.5 0 0 1 7 0v3",portal:"M12 3v18M8.5 7 4 12l4.5 5ZM15.5 7l4.5 5-4.5 5Z",spark:"M12 2.5 13.8 10.2 21.5 12l-7.7 1.8L12 21.5l-1.8-7.7L2.5 12l7.7-1.8Z",split:"M12 4a8 8 0 1 0 .01 0M12 8.5a3.5 3.5 0 1 0 .01 0",free:"M12 5v14M6 8.5l12 7M18 8.5l-12 7"},kn=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ux[n]+'"/></svg>';for(let n of document.querySelectorAll("[data-icon]"))n.innerHTML=kn(n.dataset.icon);var hs=(n,t)=>{try{return localStorage.getItem((t?"fo1.":"fo2.")+n)}catch{return null}},$f=!0;function gi(n,t){try{localStorage.setItem("fo2."+n,t)}catch{$f=!1}}function js(n,t){try{let e=JSON.parse(hs(n,t));return e&&typeof e=="object"&&!Array.isArray(e)?e:{}}catch{return{}}}var Ks={...js("stars",!0),...js("stars")},Fe=js("best"),Bn=(n,t=0)=>Number.isSafeInteger(n)&&n>=t?n:t,zt=Oi(En(1201)),jn="title",Ne=5,_i=(hs("mute")??hs("mute",!0))==="1",de=-1,Kn=!1,vi=!1,Vi,qf,le=null,Kt=null,ph=It("main"),Oe=It("dialog"),mh=It("#modal"),fh=It("#pickers"),no=["I","II","III","IV","V","VI","VII","VIII"],fx=["\uCE35\uCE35\uC774 \uC313\uC778 \uC5EC\uC12F \uBA74\uC758 \uD0D1","\uC11C\uB85C \uAFF0\uB6AB\uC740 \uC138 \uAC1C\uC758 \uACE0\uB9AC","\uAC00\uC6B4\uB370 \uC218\uC815\uC744 \uB450\uB978 \uC5EC\uC12F \uACB0\uC815","\uB9DE\uBB3C\uB824 \uAC70\uAFB8\uB85C \uB3C4\uB294 \uB2E4\uC12F \uD1B1\uB2C8","\uC5F4\uB450 \uBA74\uC5D0 \uC228\uC740 \uC790\uBB3C\uC1E0\uC640 \uAC70\uC6B8","\uC815\uC0BC\uAC01\uD615 \uC5F4\uC5EC\uC12F \uBA74, \uBAA8\uC11C\uB9AC \uC2A4\uBB3C\uB137","\uC815\uC0BC\uAC01\uD615 \uC2A4\uBB34 \uBA74, \uBAA8\uC11C\uB9AC \uC11C\uB978","\uBC14\uAE65 \uAD6C \uC138 \uACB9, \uC548\uCABD \uAD6C \uC138 \uACB9"],Kf=[["journey","\uC5EC\uC815"],["endless","\uBB34\uD55C \uD0DC\uC5FD"],["daily","\uC624\uB298\uC758 \uC720\uBB3C"],["rush","90\uCD08 \uC5F0\uC1C4"],["exact","\uCD5C\uC18C \uC218"]],gh;document.addEventListener("touchstart",n=>{let t=n.target.closest("button"),e=n.touches[0];gh=t&&n.touches.length===1?{b:t,x:e.clientX,y:e.clientY}:null},{passive:!0});document.addEventListener("touchend",n=>{let t=gh;if(gh=null,!t||!n.cancelable||n.touches.length)return;let e=n.changedTouches[0];Math.hypot(e.clientX-t.x,e.clientY-t.y)>12||document.elementFromPoint(e.clientX,e.clientY)?.closest("button")!==t.b||(n.preventDefault(),t.b.click())},{passive:!1});function jf(){It("#sound").innerHTML="<i>"+kn(_i?"silent":"loud")+"</i>",It("#sound").ariaLabel=It("#sound").title=_i?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"}var tn=(n,t)=>{_i||Xf(n,t)},Qf=n=>{navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(n)},td=()=>{_i||(Wf(),uh(!1))};for(let n of["pointerdown","pointerup","keydown"])document.addEventListener(n,td,{capture:!0});It("#sound").onclick=()=>{_i=!_i,gi("mute",+_i),td(),uh(_i),jf(),tn("match"),Pl()};jf();var wl=n=>[0,1,7].includes(n.k),xi=(n,t)=>n.k===1?["X\uCD95","Y\uCD95","Z\uCD95"][t]:n.k===0?"\uC704\uC5D0\uC11C "+(t+1)+"\uCE35":n.k===7?(t<3?"\uBC14\uAE65 \uAD6C ":"\uC548\uCABD \uAD6C ")+["\uC704","\uAC00\uC6B4\uB370","\uC544\uB798"][t%3]+" \uACE0\uB9AC":Zt(n)?"\uC774 \uBA74":t+1+"\uBC88",_h=([n,t])=>Sf[n]+" "+ll[t],Yf=n=>n.mode+":"+n.value,ed=n=>n.mode==="journey"?no[n.k]+" \xB7 No. "+String(n.step+1).padStart(3,"0"):n.mode==="daily"?"DAILY \xB7 "+String(n.value).slice(4,6)+"."+String(n.value).slice(6):n.mode==="endless"?"ENDLESS \xB7 "+n.value:n.mode==="rush"?"90 SECONDS":"EXACT \xB7 "+n.value;function Ce(n,t=0){clearTimeout(qf),It("#guide").textContent=n,t&&(qf=setTimeout(io,t))}function io(){let{p:n,s:t}=zt;if(n.mode==="exact"&&zt.history.length>=n.par&&!Fn(n,t))return Ce("\uC218\uB97C \uBAA8\uB450 \uC37C\uC5B4\uC694. \uB418\uB3CC\uB824\uC11C \uB2E4\uB978 \uAE38\uC744 \uCC3E\uC544\uBD10\uC694.");if(Zt(n)&&de>=0&&de<n.n)return Tl(de);Ce(["\uCE35\uC744 \uBC00\uC5B4 \uAC19\uC740 \uC0C9\uACFC \uBB38\uC591\uC744 \uC138\uB85C\uB85C \uB9DE\uCDB0\uC694.","\uACE0\uB9AC\uAC00 \uB9CC\uB098\uB294 \uACF3\uC5D0 \uAC19\uC740 \uBCF4\uC11D\uC744 \uB193\uC544\uC694.","\uAC00\uC6B4\uB370 \uBCF4\uC11D\uC744 \uC704\uCABD \uC791\uC740 \uBCF4\uC11D\uACFC \uB9DE\uCDB0\uC694.","\uD1B1\uB2C8\uB97C \uB3CC\uB824 \uC774\uC6C3 \uBCF4\uC11D\uB3C4 \uD568\uAED8 \uB9DE\uCDB0\uC694.","\uBA74\uC744 \uACE8\uB77C \uD070 \uBCF4\uC11D\uACFC \uC791\uC740 \uBCF4\uC11D\uC744 \uB9DE\uCDB0\uC694.","\uBA74\uC744 \uB3CC\uB824 \uBAA8\uC11C\uB9AC\uB9C8\uB2E4 \uAC19\uC740 \uBCF4\uC11D\uC744 \uB9DE\uB300\uC694.","\uBA74\uC744 \uB3CC\uB824 \uBAA8\uC11C\uB9AC\uB9C8\uB2E4 \uAC19\uC740 \uBCF4\uC11D\uC744 \uB9DE\uB300\uC694.","\uAF2D\uB300\uAE30 \uC0C9\uC5D0 \uB9DE\uCDB0 \uBC14\uAE65 \uD2C0\uACFC \uC548\uCABD \uBCF4\uC11D\uC744 \uB3CC\uB824\uC694."][n.k]),n.pin>=0&&de===n.pin&&!Ve(n,t,n.pin)&&Ce("1\uBC88 \uBCF4\uC11D\uC744 \uB9DE\uCD94\uBA74 \uC7A0\uAE08 \uD540\uC774 \uC5F4\uB824\uC694.")}function Tl(n){let{p:t,s:e}=zt,i=Qe(t,n);if(!Ve(t,e,n))return Ce(Zt(t)?"\uD638\uBC15\uC0C9 \uAD6C\uC2AC\uC774 \uB2EC\uB9B0 \uBAA8\uC11C\uB9AC\uB97C \uB9DE\uCD94\uBA74 \uC7A0\uAE08\uC774 \uD480\uB824\uC694.":"\uBC14\uAE65 \uAD6C "+["\uC704","\uAC00\uC6B4\uB370","\uC544\uB798"][t.locks[0][1]]+" \uACE0\uB9AC\uB97C \uB9DE\uCD94\uBA74 \uC7A0\uAE08\uC774 \uD480\uB824\uC694.");if(Zt(t)&&t.portals.some(s=>s.includes(n)))return Ce("\uAC70\uC6B8 \uBA74\uC774\uC5D0\uC694. \uC9DD\uACFC \uD1B5\uC9F8\uB85C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.");if(i.length){let s=Zt(t)?"\uC774\uC5B4\uC9C4 "+(i.length>1?"\uB450 \uBA74\uC774":"\uBA74\uC774"):i.map(o=>xi(t,o[0])).join(", ")+"\uAC00",r=i.filter(o=>o[1]<0).length;return Ce("\uC790\uC11D\uC774\uC5D0\uC694. "+s+(r===i.length?" \uBC18\uB300\uB85C \uB3CC\uC544\uC694.":r?" \uD568\uAED8, \uD558\uB098\uB294 \uBC18\uB300\uB85C \uB3CC\uC544\uC694.":" \uD568\uAED8 \uB3CC\uC544\uC694."))}Ce(Zt(t)?"\uD654\uC0B4\uD45C\uB85C \uB3CC\uB9AC\uAC70\uB098, \uBA74\uC744 \uD55C \uBC88 \uB354 \uB20C\uB7EC\uC694.":xi(t,n)+"\uB97C \uC88C\uC6B0\uB85C \uBC00\uC5B4\uC694.")}function to(){let{p:n,s:t}=zt;fh.className=Zt(n)?n.portals.length?"reserve":"":n.n>7?"many":"",fh.replaceChildren();for(let[i]of[["left"],["right"]])It("#"+i).disabled=de<0||de>=n.n&&Zt(n);let e=(i,s,r,o="")=>{let a=document.createElement("button");return a.innerHTML=i,a.ariaLabel=a.title=s,a.className=o,a.onclick=()=>{us()||r()},fh.append(a),a};if(Zt(n)){let i=n.portals.findIndex(s=>s.includes(de));i>=0&&(e("<i>"+kn("portal")+"</i>\uC9DD\uACFC \uBC14\uAFB8\uAE30","\uC9DD\uACFC \uBC14\uAFB8\uAE30",()=>Al(n.n+i,1),"channel").id="swap");return}for(let i=0;i<n.n;i++){let s=xi(n,i)+(wl(n)?"":" \uBAA9\uD45C "+_h(Ze(n,i)))+(Nn(n,t,i)?" \uC77C\uCE58":""),r=Ve(n,t,i)?n.wild===i?"free":n.mirror.includes(i)?"mirror":n.split.includes(i)?"split":Qe(n,i).length?Qe(n,i)[0][1]>0?"magnet":"reverse":"":"lock",o=n.k===1?"XYZ"[i]:n.k===7?["I","II","III"][i%3]:i+1;e((wl(n)?o:ah(Ze(n,i))+"<sub>"+o+"</sub>")+(r?'<span class="flag '+r+'">'+kn(r==="mirror"?"portal":r)+"</span>":""),s,()=>eo(i,!0),(Nn(n,t,i)?"good ":"")+(de===i?"active ":"")+(n.k===7&&i>2?"inner"+(i===3?" first":""):"")).dataset.ring=i}n.split.length&&e("<i>"+kn("split")+"</i>"+(Kn?"\uBB38\uC591 \uD68C\uC804":"\uC0C9 \uD68C\uC804"),Kn?"\uBB38\uC591 \uD68C\uC804":"\uC0C9 \uD68C\uC804",()=>{Kn=!Kn,n.split.includes(de)||(de=n.split[0]),eo(de,!0)},"channel")}function eo(n,t=!1){de=n,t?_e.focus(n):_e.mark(n),to();let{p:e,s:i}=zt;if(tn("step"),e.k>4)return Tl(n);if(!Ve(e,i,n))return io();if(e.pulls&&Qe(e,n).length&&!e.split.includes(n))return Tl(n);e.k===0?Ce(xi(e,n)+"\uC744 \uC88C\uC6B0\uB85C \uBC00\uC5B4\uC694."+(Qe(e,n).length?" \uB2E4\uC74C \uCE35\uB3C4 \uD568\uAED8 \uB3CC\uC544\uC694.":"")):n===e.wild?Ce("\uC790\uC720 \uBCF4\uC11D\uC740 "+ll[Ze(e,n)[1]]+" \uBB38\uC591\uB9CC \uB9DE\uCDB0\uC694."):e.k===1?Ce(xi(e,n)+" \uACE0\uB9AC\uC758 \uAD50\uCC28\uC810 \uB124 \uACF3\uC744 \uB9DE\uCDB0\uC694."):e.split.includes(n)?Ce(xi(e,n)+"\uC5D0\uC11C "+(Kn?"\uBB38\uC591":"\uC0C9")+"\uB9CC \uB3CC\uB824\uC694. \uBAA9\uD45C\uB294 "+_h(Ze(e,n))+"\uC774\uC5D0\uC694."):Ce(xi(e,n)+" \uBAA9\uD45C\uB294 "+_h(Ze(e,n))+" \uBCF4\uC11D\uC774\uC5D0\uC694."+(e.mirror.includes(n)?" \uBB38\uC591\uC740 \uBC18\uB300\uB85C \uB3CC\uC544\uC694.":e.links[n]?" "+(n+2)+"\uBC88\uB3C4 \uB3CC\uC544\uC694.":""))}var nd=n=>(Math.max(0,n)/1e3).toFixed(n<1e4?1:0);function id(){let{p:n,s:t,history:e}=zt,i=Fi(n,t),s=i.filter(Boolean).length+"<em>/ "+i.length+"</em>",r=(a,l,h="",u="")=>'<div class="'+h+'"><dd id="'+u+'">'+l+"</dd><dt>"+a+"</dt></div>",o=(a,l)=>a<=l?"low":"";It("#stats").innerHTML=n.mode==="endless"?r("\uB0A8\uC740 \uD0DC\uC5FD",le.reserve,o(le.reserve,3),"reserve")+r("\uC774\uC740 \uBE5B",s)+r("\uC810\uC218",le.score+zi(n,e).total):n.mode==="rush"?r("\uB0A8\uC740 \uCD08",nd(Kt.left),o(Kt.left,1e4),"time")+r("\uC644\uC131",Kt.clears)+r("\uC810\uC218",Kt.score+zi(n,e).total):n.mode==="exact"?r("\uB0A8\uC740 \uC218",n.par-e.length,o(n.par-e.length,1),"rest")+r("\uC774\uC740 \uBE5B",s):r("\uC774\uB3D9",e.length,"","moves")+r("\uCD5C\uC18C",n.par,"","par")+r("\uC774\uC740 \uBE5B",s)}function dx(){let{p:n,s:t}=zt;n.mode==="rush"||Fn(n,t)||(gi(n.mode,n.mode==="endless"?JSON.stringify({save:$r(zt),reserve:le.reserve,score:le.score,paid:[...le.paid]}):$r(zt)),n.mode==="journey"&&gi("shelf",n.k))}function Il(){let{p:n}=zt;It("#tag").textContent=ed(n),It("h1").textContent=di[n.k],It("#undo").disabled=!zt.history.length,It("#hint").disabled=n.mode==="exact"||n.mode==="rush",id(),to(),io(),dx(),_e.power(n.mode==="endless"?le.reserve/le.full:null),_e.chrono(n.mode==="rush"?Kt.left/1e3:null),Pl(),_e.refresh(),$f||Ce("\uC774 \uCC3D\uC744 \uB2EB\uC73C\uBA74 \uAE30\uB85D\uC774 \uC0AC\uB77C\uC838\uC694.")}function sd(n){jn=n,ph.dataset.screen=n,ph.classList.remove("won")}function zn(n,t){if(clearTimeout(Vi),Oe.open&&Oe.close(),n.mode!=="rush"&&(Kt=null),n.mode!=="endless"&&(le=null),sd("play"),zt=t||Oi(n),Kt&&(Kt.paid=new Set),le&&!t&&(le.paid=new Set),vi=!1,Fn(zt.p,zt.s))return ld();showBoard()}
function showBoard(){
  const {p:board,s:state,history}=zt
  Kn=false
  de=Zt(board)?-1:0
  _e.load(zt)
  Il()
  _e.layout()
  if(board.mode!=="journey"||board.step!==0||history.length||board.k<=4)return
  const [face,turn]=fi(board,state)[0]
  de=face
  _e.focus(face,turn)
  to()
  if(Zt(board))Ce("빛나는 면을 "+(turn>0?"반시계":"시계")+" 방향으로 한 칸 돌려요.")
  else Ce(xi(board,face)+"를 화살표 쪽으로 밀어 봐요.")
}
function us(){return Oe.open||vi}function xh(n){let{p:t,s:e}=zt;return Ve(t,e,n)?Kn&&!Zt(t)?th(t,n):n:(px(n),tn("step"),-1)}var px=n=>zt.p.k>4?Tl(n):Ce("1\uBC88\uC744 \uBA3C\uC800 \uB9DE\uCDB0\uC57C \uD540\uC774 \uC5F4\uB824\uC694.",2400);function Pl(){let n=jn==="play"?Math.min(1,Math.max(0,(zi(zt.p,zt.history).chain-1)/6)):0;_e.heat(n),Ml(_i||Oe.open||document.hidden||n<.3?0:n)}document.addEventListener("visibilitychange",()=>Pl());function rd(){let n=It("#chain");if(!n.firstChild)return;let t=Math.ceil(It("#stats").getBoundingClientRect().bottom)+8,e=_e.top()-6;n.classList.toggle("compact",e-t<72),n.style.setProperty("--banner-top",Math.max(t,e-n.offsetHeight)+"px")}window.addEventListener("resize",()=>requestAnimationFrame(rd));function El(n,t,e=!1){let i=It("#chain");i.innerHTML=(e?"<em>RESONANCE CASCADE</em>":"")+"<b>"+n+"</b><span>"+t+"</span>",i.classList.toggle("grand",e),i.classList.remove("on"),rd(),i.offsetWidth,i.classList.add("on")}function Al(n,t){if(us()||jn!=="play"||n<0||!t)return;let{s:e,p:i}=zt,s=Zt(i),r=s&&n>=i.n,o=r?de:!s&&n>=i.n?i.split[n-i.n]:n,a=i.k>4&&i.locks.filter(m=>!Ve(i,e,m[0])).length,{steps:l,win:h,score:u,surge:f,bonus:c,wound:d,due:g}=Tf(zt,n,t,le||Kt);if(!l){io(),_e.snap(null,0);return}de=o;let _=a&&i.locks.filter(m=>!Ve(i,e,m[0])).length<a;c&&_e.gain(),_e.snap(n,l*Math.sign(t),h,g),Il(),Qf(h?[18,50,18,50,60]:f?[10,30,16]:9),h&&ld(),f&&(El("\uACF5\uBA85 \uC1C4\uB3C4","\xD7"+f.chain+" \xB7 +"+f.gain+(c?" \xB7 +"+c/1e3+"\uCD08":d?" \xB7 \uD0DC\uC5FD +"+d:""),!0),tn("cascade",Math.min(3,f.fresh-1))),!h&&(f||(u.chain>2&&El("\xD7"+u.chain,"\uC5F0\uC1C4 \uC810\uB4F1"),tn(r?"portal":_?"unlock":u.fresh?"match":"click",u.chain)),_&&Ce("\uC7A0\uAE08\uC774 \uD480\uB838\uC5B4\uC694.",2200),le&&le.reserve<=0&&gx())}var _e=Gf(It("#scene"),It("#spark"),It("#sky"),It("#dial"),It("#space"),{blocked:()=>us(),select:eo,channel:xh,act:Al,tick:()=>{tn("step"),Qf(5)},selected:()=>de,press:n=>{let t=xh(n);t>=0&&Al(t,-1)}});function fs(){return!us()&&!_e.busy()&&jn==="play"}var vh=n=>{if(!fs()||de<0)return;let t=xh(de);t>=0&&Al(t,wl(zt.p)?n:-n)},bl=null;for(let n of["pointerdown","keydown"])document.addEventListener(n,()=>{bl=null},{capture:!0});for(let[n,t]of[["left",-1],["right",1]]){let e=It("#"+n);e.addEventListener("pointerdown",i=>{i.button===0&&i.isPrimary&&(bl=e,vh(t))}),e.onclick=()=>{bl===e?bl=null:vh(t)}}It("#undo").onclick=()=>{if(!fs()||!zt.history.length)return;let[n,t]=zt.history.at(-1);eh(zt)&&(_e.snap(n,-t),tn("click"),Il())};It("#reset").onclick=()=>{if(fs()){for(tn("click");eh(zt););showBoard()}};It("#home").onclick=()=>{if(!fs())return;let{p:n,s:t}=zt;if(Zt(n)){let e=Array.from({length:n.n},(s,r)=>r).filter(s=>!Nn(n,t,s)),i=e.find(s=>s>de)??e[0];eo(i,!0)}else _e.focus(-1),io()};It("#hint").onclick=()=>{if(!fs())return;let{p:n,s:t}=zt,[e,i]=fi(n,t)[0];if(tn("step"),Zt(n)&&e>=n.n)return de=n.portals[e-n.n][0],_e.focus(de),to(),Ce("\uAC70\uC6B8 \uBA74\uC744 \uC9DD\uACFC \uBC14\uAFD4\uC694.");Kn=!Zt(n)&&e>=n.n,de=Kn?n.split[e-n.n]:e;let s=wl(n)?i>0?"\uC624\uB978\uCABD":"\uC67C\uCABD":i>0?"\uBC18\uC2DC\uACC4 \uBC29\uD5A5":"\uC2DC\uACC4 \uBC29\uD5A5",r=n.split.includes(de)?Kn?" \uBB38\uC591":" \uC0C9":"";_e.focus(de,i),to(),Ce(xi(n,de)+r+(Zt(n)?"\uC744 ":", ")+s+"\uC73C\uB85C \uD55C \uCE78 \uB3CC\uB824\uC694.")};function Ll(n,t=!1){mh.innerHTML=n,It("#close").hidden=t,It("#close").style.display=t?"none":"",Oe.classList.toggle("finish",t),Oe.open||Oe.showModal(),Ml(0),Oe.focus({preventScroll:!0}),Oe.scrollTop=0}Oe.addEventListener("close",()=>Pl());Oe.oncancel=n=>{vi&&n.preventDefault()};Oe.onclick=n=>{n.target===Oe&&!vi&&Oe.close()};It("#close").onclick=()=>Oe.close();var od=(n,t=!1)=>'<div class="stars" role="img" aria-label="\uBCC4 '+n+'\uAC1C">'+("<i>"+kn("star")+"</i>").repeat(n)+(t?('<i class="dim">'+kn("star")+"</i>").repeat(3-n):"")+"</div>",ad=n=>'<dl class="figures">'+n.map(([t,e])=>"<div><dd>"+e+"</dd><dt>"+t+"</dt></div>").join("")+"</dl>",mx=(n,t)=>'<div class="actions"><button id="next" class="primary">'+n+'</button><button id="retry" class="quiet">'+t+"</button></div>";function yh({kicker:n,head:t,body:e="",list:i,main:s,quiet:r,next:o,retry:a}){Ll('<div class="kicker">'+n+"</div>"+e+'<h2 id="modalTitle">'+t+"</h2>"+ad(i)+mx(s,r),!0),ph.classList.add("won"),_e.layout(),It("#next").onclick=o,It("#retry").onclick=a,It("#next").focus({preventScroll:!0})}function $s(n,t){return Fe[n]=Math.max(Bn(Fe[n]),t),gi("best",JSON.stringify(Fe)),Fe[n]}function ld(){vi=!0;let{p:n,history:t}=zt,e=zi(n,t);if(Ce(Zt(n)?"\uBAA8\uB4E0 \uBAA8\uC11C\uB9AC\uAC00 \uC774\uC5B4\uC84C\uC5B4\uC694.":"\uBAA8\uB4E0 \uBCF4\uC11D\uC774 \uBE5B\uB098\uC694."),tn("win"),n.mode==="endless"){let o=ul(le.id,n.value+1),a=le.reserve;le.score+=e.total,le.reserve=le.full=dl(a,o),gi("endless",JSON.stringify({save:$r(Oi(o)),reserve:le.reserve,score:le.score})),$s("wave",n.value),$s("endless",le.score),El(n.value,"\uB2E8\uACC4 \uD1B5\uACFC \xB7 \uD0DC\uC5FD "+le.reserve),Vi=setTimeout(()=>zn(o),1900);return}if(n.mode==="rush"){Kt.score+=e.total+250*Kt.clears,Kt.clears++,El("+"+(e.total+250*(Kt.clears-1)),Kt.clears+"\uAC1C \uC644\uC131");let o=ih(n.run,n.value+1);Vi=setTimeout(()=>{Kt&&zn(o)},680);return}let i=n.mode==="exact"?3:wf(n,t.length),s=n.mode==="journey"?n.id<jc?En(n.id+1):En(1):n.mode==="exact"?fl(n.value+1):n;if(n.mode==="exact"?$s("exact",n.value):(Ks[Yf(n)]=Math.max(Bn(Ks[Yf(n)]),i),gi("stars",JSON.stringify(Ks))),n.mode==="daily"&&Fe.day!==n.value){let o=Number(Ys(Date.now()-864e5));Fe.streak=Fe.day===o?Bn(Fe.streak)+1:1,Fe.day=n.value,gi("best",JSON.stringify(Fe))}n.mode!=="daily"&&gi(n.mode,$r(Oi(s)));let r=n.mode==="journey"?$s("p"+n.id,e.total):0;return Vi=setTimeout(()=>yh({kicker:ed(n),body:od(i,!0),head:i===3?"\uAC00\uC7A5 \uC9E7\uC740 \uAE38\uC774\uC5C8\uC5B4\uC694":"\uACB0\uC774 \uC774\uC5B4\uC84C\uC5B4\uC694",list:[["\uC774\uB3D9",t.length+" / "+n.par],n.mode==="daily"?["\uC5F0\uC18D \uC644\uC131",Fe.streak+"\uC77C"]:["\uCD5C\uACE0 \uC5F0\uC1C4","\xD7"+e.best],["\uC810\uC218",e.total]],main:n.mode==="daily"?"\uB2E4\uB978 \uC720\uBB3C \uBCF4\uAE30":n.mode==="exact"?"\uB2E4\uC74C \uB3C4\uC804":"\uB2E4\uC74C \uC720\uBB3C\uD310",quiet:n.mode==="journey"&&i<3?"\uB354 \uC9E7\uAC8C \uB2E4\uC2DC \uD480\uAE30":"\uB2E4\uC2DC \uD480\uAE30",next:()=>n.mode==="daily"?so():zn(s),retry:()=>zn(n)}),1500),r}
function showRunResult(options){
  yh(options)
  const readyAt=performance.now()+300
  for(const id of ["#next","#retry"]){
    const button=It(id)
    const action=button.onclick
    // A press can begin during the guard and end after it.
    let earlyPress=false
    button.onpointerdown=()=>{earlyPress=performance.now()<readyAt}
    button.onpointercancel=()=>{earlyPress=false}
    button.onclick=event=>{
      const ignore=performance.now()<readyAt||(earlyPress&&event.detail>0)
      earlyPress=false
      if(!ignore)action()
    }
  }
}
function gx(){
  vi=true
  const score=le.score+zi(zt.p,zt.history).total
  $s("endless",score)
  gi("endless","")
  Ce("태엽이 다 풀렸어요.")
  tn("stop")
  showRunResult({kicker:"ENDLESS",head:"태엽이 멈췄어요",
    list:[["닿은 단계",zt.p.value],["점수",score],["최고 점수",Fe.endless]],
    main:"새 태엽 감기",quiet:"처음 화면으로",next:()=>Rl("endless",true),retry:so})
}
function _x(){
  vi=true
  clearTimeout(Vi)
  Cl(null)
  _e.chrono(null)
  const {clears}=Kt
  const score=Kt.score+(Fn(zt.p,zt.s)?0:zi(zt.p,zt.history).total)
  Kt=null
  $s("rush",score)
  Ce("시간이 다 됐어요.")
  tn("stop")
  showRunResult({kicker:"90 SECONDS",head:clears?clears+"개를 완성했어요":"90초를 다 썼어요",
    list:[["완성",clears],["점수",score],["최고 점수",Fe.rush]],
    main:"한 번 더",quiet:"처음 화면으로",next:()=>Rl("rush"),retry:so})
}
var Zf=performance.now();setInterval(()=>{let n=performance.now(),t=n-Zf;if(Zf=n,!Kt||jn!=="play"||Oe.open||document.hidden)return Cl(null);if(vi)return;if(Kt.hold>0){Kt.hold-=t;return}let e=Kt.left;if(Kt.left-=Math.min(t,400),Kt.left<=0)return Kt.left=0,id(),_x();It("#time").textContent=nd(Kt.left),It("#time").parentNode.classList.toggle("low",Kt.left<15e3),It("#time").style.color=Kt.left<42e3?jr(xl(Math.max(16,Kt.left/1e3))):"",_e.chrono(Kt.left/1e3),Cl(Kt.left),Kt.left<3e4&&Math.ceil(e/1e3)!==Math.ceil(Kt.left/1e3)&&tn("tick",Kt.left<5e3?2:Kt.left<15e3?1.4:1)},50);var dh=0;function Cl(n){let t=pl(n),e=performance.now();if(!t){dh=0;return}e<dh||(dh=e+t,tn("heart",n<5e3?1.25:.8+.3*(1-n/15e3)))}var Jf=()=>1+Math.floor(Math.random()*4294967295);function Rl(n,t=!1){if(n==="rush")return Zf=performance.now(),Kt={left:sh,score:0,clears:0,hold:0},zn(ih(Jf(),1));if(n==="endless"){let i=t?{}:js("endless"),s=i.save?hl(i.save):null;if(s?.p.mode==="endless"&&Bn(i.reserve,1)===i.reserve)return le={id:s.p.run,reserve:i.reserve,score:Bn(i.score),paid:rh(s,i.paid)},le.full=Math.max(le.reserve,dl(0,s.p)),zn(s.p,s);let r=ul(Jf(),1);return le={id:r.run,score:0,reserve:dl(0,r)},le.full=le.reserve,zn(r)}let e=hl(hs(n));(e.p.mode!==n||n==="daily"&&Fn(e.p,e.s))&&(e=Oi(n==="daily"?Qc():n==="exact"?fl(1):En(1201))),zn(e.p,e)}var xx={endless:()=>["\uB05D\uC5C6\uC774 \uC5B4\uB824\uC6CC\uC9C0\uB294 \uC720\uBB3C\uC744 \uC774\uC5B4\uC11C \uD480\uC5B4\uC694. \uD55C \uBC88 \uB3CC\uB9B4 \uB54C\uB9C8\uB2E4 \uD0DC\uC5FD\uC774 \uD55C \uCE78 \uD480\uB9AC\uACE0, \uD55C \uBC88\uC5D0 \uB450 \uACF3 \uC774\uC0C1 \uC0C8\uB85C \uBC1D\uD788\uBA74 \uACF5\uBA85 \uC1C4\uB3C4\uB85C \uD55C \uCE78\uC744 \uB3CC\uB824\uBC1B\uC544\uC694. \uAC19\uC740 \uC790\uB9AC\uC5D0\uB294 \uD55C \uD310\uC5D0 \uD55C \uBC88\uB9CC \uD0DC\uC5FD\uC744 \uC918\uC694. \uD310\uC744 \uD480\uBA74 \uD0DC\uC5FD\uC774 \uB2E4\uC2DC \uAC10\uACA8\uC694.",[["\uCD5C\uACE0 \uB2E8\uACC4",Bn(Fe.wave)],["\uCD5C\uACE0 \uC810\uC218",Bn(Fe.endless)]],js("endless").save?"\uC774\uC5B4\uC11C \uAC10\uAE30":"\uD0DC\uC5FD \uAC10\uAE30"],daily:()=>["\uD55C\uAD6D \uB0A0\uC9DC\uB85C \uD558\uB8E8\uC5D0 \uD558\uB098, \uBAA8\uB450\uAC00 \uAC19\uC740 \uC720\uBB3C\uC744 \uD480\uC5B4\uC694.",[["\uC5F0\uC18D \uC644\uC131",([Number(Ys()),Number(Ys(Date.now()-864e5))].includes(Fe.day)?Bn(Fe.streak):0)+"\uC77C"],["\uC624\uB298\uC758 \uBCC4",Bn(Ks["daily:"+Ys()])+" / 3"]],"\uC624\uB298\uC758 \uC720\uBB3C \uC5F4\uAE30"],rush:()=>["90\uCD08 \uB3D9\uC548 \uC9E7\uC740 \uC720\uBB3C\uC744 \uC26C\uC9C0 \uC54A\uACE0 \uC774\uC5B4 \uD480\uC5B4\uC694. \uD55C \uBC88\uC5D0 \uB450 \uACF3 \uC774\uC0C1 \uBC1D\uD788\uBA74 \uACF5\uBA85 \uC1C4\uB3C4\uAC00 \uC77C\uC5B4\uB098 \uC2DC\uACC4\uAC00 \uB418\uAC10\uAE30\uACE0 \uBC30\uC218\uAC00 \uB6F0\uC5B4\uC694. \uD78C\uD2B8\uB294 \uC4F8 \uC218 \uC5C6\uC5B4\uC694.",[["\uCD5C\uACE0 \uC810\uC218",Bn(Fe.rush)]],"\uC2DC\uC791\uD558\uAE30"],exact:()=>["\uAC00\uC7A5 \uC9E7\uC740 \uAE38\uB85C\uB9CC \uD480 \uC218 \uC788\uC5B4\uC694. \uC218\uB97C \uB2E4 \uC4F0\uBA74 \uB418\uB3CC\uB824\uC11C \uB2E4\uC2DC \uC0DD\uAC01\uD574\uC694. \uD78C\uD2B8\uB294 \uC4F8 \uC218 \uC5C6\uC5B4\uC694.",[["\uC644\uC131\uD55C \uB3C4\uC804",Bn(Fe.exact)]],"\uB3C4\uC804\uD558\uAE30"]};function vx(n){if(n==="journey")return Qr(Ne*12);let[t,e,i]=xx[n](),s=Kf.find(o=>o[0]===n)[1],r=n==="endless"&&js("endless").save;Ll('<div class="kicker">'+n.toUpperCase()+'</div><h2 id="modalTitle">'+s+'</h2><p class="lead">'+t+"</p>"+ad(e)+'<div class="actions"><button id="go" class="primary">'+i+"</button>"+(r?'<button id="anew" class="quiet">\uC0C8\uB85C \uC2DC\uC791\uD558\uAE30</button>':"")+"</div>"),It("#go").onclick=()=>Rl(n),r&&(It("#anew").onclick=()=>Rl(n,!0))}function Qr(n){let t=n*20+1,e=Math.floor(n/12),i="";for(let s=t;s<t+20;s++){let r=Ks["journey:"+s],o=(s-1)%Ue+1;i+='<button data-id="'+s+'" aria-label="'+di[e]+" "+o+'" class="'+(jn==="play"&&zt.p.mode==="journey"&&zt.p.id===s?"here":"")+'">'+o+(Number.isInteger(r)&&r>0&&r<=3?od(r):"")+"</button>"}Ll('<h2 id="modalTitle">\uC720\uBB3C \uC804\uC2DC\uC2E4</h2><div class="numerals">'+no.map((s,r)=>'<button data-part="'+r+'" aria-label="'+di[r]+'" aria-current="'+(r===e)+'">'+s+"</button>").join("")+'</div><div class="pager"><button id="prev" class="round" aria-label="\uC55E\uCABD" '+(n===0?"disabled":"")+"><i>"+kn("back")+"</i></button><div><b>"+di[e]+"</b><span>"+((t-1)%Ue+1)+" \xB7 "+((t-1)%Ue+20)+'</span></div><button id="more" class="round" aria-label="\uB4A4\uCABD" '+(n===Bi*12-1?"disabled":"")+"><i>"+kn("forward")+'</i></button></div><div class="levels">'+i+"</div>"),It("#prev").onclick=()=>Qr(n-1),It("#more").onclick=()=>Qr(n+1);for(let s of mh.querySelectorAll("[data-part]"))s.onclick=()=>Qr(Number(s.dataset.part)*12);for(let s of mh.querySelectorAll("[data-id]"))s.onclick=()=>zn(En(Number(s.dataset.id)))}It("#levels").onclick=()=>{!us()&&!_e.busy()&&Qr(jn==="play"&&zt.p.mode==="journey"?Math.floor((zt.p.id-1)/20):Ne*12)};It("#help").onclick=()=>{if(us()||_e.busy())return;let n=jn==="play"?zt.p.k:Ne,t=jn==="play"?zt.p:En(n*Ue+1),e=["\uC704\uC544\uB798 \uD14C\uB450\uB9AC\uC758 \uC791\uC740 \uBCF4\uC11D\uC774 \uAE30\uC900\uC774\uC5D0\uC694. \uAC19\uC740 \uC0C9\uACFC \uBB38\uC591\uC774 \uD55C \uC904\uB85C \uC774\uC5B4\uC9C0\uAC8C \uCE35\uC744 \uBC00\uC5B4\uC694.","\uACE0\uB9AC \uB450 \uAC1C\uAC00 \uB9CC\uB098\uB294 \uC790\uB9AC\uB9C8\uB2E4 \uC0C9\uACFC \uBB38\uC591\uC744 \uB9DE\uCDB0\uC694. \uAD50\uCC28\uC810\uC5D0 \uD478\uB978 \uD540\uC774 \uCF1C\uC838\uC694. \uC5EC\uC12F \uACF3\uC5D0 \uBD88\uC744 \uCF1C\uBA74 \uC644\uC131\uC774\uC5D0\uC694.","\uC5EC\uC12F \uACB0\uC815\uC744 \uB3CC\uB824 \uAC00\uC6B4\uB370 \uBCF4\uC11D\uC744 \uC704\uCABD \uD45C\uC2DD\uACFC \uB9DE\uCDB0\uC694.",t.pulls?"\uC790\uC11D\uC774 \uB2EC\uB9B0 \uD1B1\uB2C8\uB97C \uB3CC\uB9AC\uBA74 \uC5F0\uACB0\uB41C \uD1B1\uB2C8\uB3C4 \uB3CC\uC544\uC694. \uC7A0\uAE08\uC740 1\uBC88\uC744 \uBA3C\uC800 \uB9DE\uCDB0\uC694.":"\uD1B1\uB2C8\uB97C \uB3CC\uB9AC\uBA74 \uB2E4\uC74C \uBC88\uD638\uAC00 \uBC18\uB300\uB85C \uB3CC\uC544\uC694. \uC7A0\uAE34 \uD1B1\uB2C8\uB294 1\uBC88\uC744 \uBA3C\uC800 \uB9DE\uCDB0\uC57C \uD574\uC694.","\uBC88\uD638\uB97C \uB204\uB974\uBA74 \uB4B7\uBA74\uB3C4 \uC55E\uC73C\uB85C \uC640\uC694. \uC791\uC740 \uD45C\uC2DD\uC5D0 \uD070 \uBCF4\uC11D\uC744 \uB9DE\uCDB0\uC694. \uC790\uC720 \uBCF4\uC11D\uC740 \uBB38\uC591\uB9CC \uB9DE\uC73C\uBA74 \uB3FC\uC694.","\uC815\uC0BC\uAC01\uD615 \uC5F4\uC5EC\uC12F \uC7A5\uC744 \uB9DE\uBD99\uC778 \uC785\uCCB4\uC608\uC694. \uBA74\uC744 \uB3CC\uB824 \uC2A4\uBB3C\uB124 \uBAA8\uC11C\uB9AC \uC591\uCABD\uC5D0 \uAC19\uC740 \uBCF4\uC11D\uC744 \uB9DE\uB300\uC694.","\uC815\uC0BC\uAC01\uD615 \uC2A4\uBB34 \uC7A5\uC73C\uB85C \uB41C \uC815\uC774\uC2ED\uBA74\uCCB4\uC608\uC694. \uBA74\uC744 \uB3CC\uB824 \uC11C\uB978 \uBAA8\uC11C\uB9AC \uC591\uCABD\uC5D0 \uAC19\uC740 \uBCF4\uC11D\uC744 \uB9DE\uB300\uC694.","\uBC14\uAE65 \uAD6C\uC5D0\uB294 \uBCF4\uC11D \uD2C0\uC774, \uC548\uCABD \uAD6C\uC5D0\uB294 \uBCF4\uC11D\uC774 \uC788\uC5B4\uC694. \uAF2D\uB300\uAE30 \uD45C\uC2DC\uC640 \uAC19\uC740 \uC0C9\uC774 \uC138\uB85C\uB85C \uC774\uC5B4\uC9C0\uAC8C \uC5EC\uC12F \uACE0\uB9AC\uB97C \uB3CC\uB824\uC694."][n],i=(s,r)=>"<i>"+kn(s)+"</i><p>"+r+"</p>";Ll('<div class="kicker">'+no[n]+'</div><h2 id="modalTitle">'+di[n]+"</h2><section><p>"+e+'</p><div id="legend">'+ll.map((s,r)=>"<span>"+ah([r,r])+s+"</span>").join("")+'</div><p>\uBB38\uC591\uACFC \uC0C9\uC758 \uC9DD\uC740 \uD310\uB9C8\uB2E4 \uBC14\uB00C\uC5B4\uC694. \uAC19\uC740 \uBB38\uC591\uB07C\uB9AC\uB9CC \uC774\uC5B4\uC838\uC694.</p><h3>\uC7A5\uCE58</h3><div class="rules">'+i("magnet","<b>\uC790\uC11D</b>\uC740 \uC774\uC5B4\uC9C4 \uC9DD\uB3C4 \uD568\uAED8 \uB3CC\uB824\uC694. \uBD89\uC740\uBE5B \uC790\uC11D\uC740 \uC9DD\uC744 \uBC18\uB300\uB85C \uB3CC\uB824\uC694.")+i("lock","<b>\uC704\uC0C1 \uC7A0\uAE08</b>\uC740 \uC815\uD574\uC9C4 \uC5F4\uC1E0 \uC790\uB9AC\uB97C \uB9DE\uCD94\uBA74 \uD480\uB824\uC694. \uB2E4\uBA74\uCCB4\uC758 \uC5F4\uC1E0\uB294 \uD638\uBC15\uC0C9 \uAD6C\uC2AC\uC774\uC5D0\uC694.")+i("portal",Zt(t)?"<b>\uAC70\uC6B8 \uBA74</b>\uC740 \uC9DD\uACFC \uC790\uB9AC\uB97C \uD1B5\uC9F8\uB85C \uBC14\uAFD4\uC694. \uBCF4\uC11D \uC21C\uC11C\uB3C4 \uAC70\uC6B8\uCC98\uB7FC \uB4A4\uC9D1\uD600\uC694.":"<b>\uAC70\uC6B8</b>\uC740 \uBB38\uC591\uB9CC \uBC18\uB300\uB85C \uB3CC\uB824\uC694.")+i("spark","<b>\uC5F0\uC1C4</b>\uB294 \uBE5B\uC744 \uC787\uB2EC\uC544 \uBC1D\uD788\uBA74 \uC313\uC5EC\uC694. \uC774\uC744\uC218\uB85D \uC810\uC218 \uBC30\uC218\uAC00 \uCEE4\uC838\uC694.")+i("rush","<b>\uACF5\uBA85 \uC1C4\uB3C4</b>\uB294 \uD55C \uC218\uB85C \uB450 \uACF3 \uC774\uC0C1 \uBC1D\uD790 \uB54C \uC77C\uC5B4\uB098\uC694. \uBC30\uC218\uAC00 \uD06C\uAC8C \uB6F0\uACE0, 90\uCD08 \uC5F0\uC1C4\uC5D0\uC11C\uB294 \uC2DC\uAC04\uC774, \uBB34\uD55C \uD0DC\uC5FD\uC5D0\uC11C\uB294 \uD0DC\uC5FD\uC774 \uB3CC\uC544\uC640\uC694. \uAC19\uC740 \uC790\uB9AC\uB85C\uB294 \uD55C \uD310\uC5D0 \uD55C \uBC88\uB9CC \uB3CC\uB824\uBC1B\uC544\uC694.")+"</div><h3>\uC870\uC791</h3><p>"+(n===5||n===6?"\uBA74\uC744 \uB20C\uB7EC \uACE0\uB974\uACE0 \uD654\uC0B4\uD45C\uB85C \uB3CC\uB824\uC694. \uACE0\uB978 \uBA74\uC744 \uC190\uB05D\uC73C\uB85C \uBE44\uD2C0\uAC70\uB098 \uD55C \uBC88 \uB354 \uB20C\uB7EC\uB3C4 \uB3CC\uC544\uC694. \uB2E4\uB978 \uACF3\uC744 \uBC00\uBA74 \uC720\uBB3C \uC804\uCCB4\uAC00 \uB3CC\uC544\uC694.":"\uBD80\uD488\uC744 \uBC00\uBA74 \uB3CC\uC544\uAC00\uC694. \uBE48 \uACF3\uC744 \uBC00\uBA74 \uC720\uBB3C \uC804\uCCB4\uAC00 \uB3CC\uC544\uC694.")+' \uD0A4\uBCF4\uB4DC\uB294 \uC704\uC544\uB798\uB85C \uACE0\uB974\uACE0 \uC88C\uC6B0\uB85C \uB3CC\uB824\uC694. H\uB294 \uD78C\uD2B8, Z\uB294 \uB418\uB3CC\uB9AC\uAE30\uC608\uC694.</p></section><div class="actions"><button id="okay" class="primary">\uB3CC\uC544\uAC00\uAE30</button></div>'),It("#okay").onclick=()=>Oe.close()};function Qs(n,t=!1){Ne=(n+Bi)%Bi,It("#numeral").textContent=no[Ne],It("#relic").textContent=di[Ne],It("#facts").textContent=Ne===5||Ne===6?"면을 눌러 고르고 화살표로 돌려요.":fx[Ne];let e=hl(hs("journey")),i=hs("journey")&&e.p.mode==="journey"&&e.p.k===Ne;It("#begin").textContent=i?"\uC774\uC5B4\uC11C \uD480\uAE30":"\uC774 \uC720\uBB3C \uC5F4\uAE30",It("#begin").onclick=()=>{if(i)return zn(e.p,e);let r=1;for(;r<Ue&&Ks["journey:"+(Ne*Ue+r)];)r++;zn(En(Ne*Ue+r))};for(let[r,o]of[...It("#ticks").children].entries())o.setAttribute("aria-current",r===Ne);let s=En(Ne*Ue+1);if(zt={p:s,s:Zr(s),history:[]},de=-1,_e.power(null),_e.chrono(null),_e.heat(0),Ml(0),Cl(null),_e.load(zt,!0),t){let r=It("#exhibit");r.classList.remove("swap"),r.offsetWidth,r.classList.add("swap"),tn("step")}}function so(){clearTimeout(Vi),Oe.open&&Oe.close(),vi=!1,le=Kt=null,sd("title"),Qs(Ne)}It("#ticks").innerHTML=no.map((n,t)=>'<button data-shelf="'+t+'" aria-label="'+di[t]+'"></button>').join("");for(let n of It("#ticks").children)n.onclick=()=>Qs(+n.dataset.shelf,!0);It("#before").onclick=()=>Qs(Ne-1,!0);It("#after").onclick=()=>Qs(Ne+1,!0);It("#modes").innerHTML=Kf.map(([n,t])=>'<button data-mode="'+n+'"><i>'+kn(n)+"</i>"+t+"</button>").join("");for(let n of It("#modes").children)n.onclick=()=>vx(n.dataset.mode);It("#lobby").onclick=()=>{fs()&&(Ne=zt.p.k,so())};document.addEventListener("keydown",n=>{if(n.repeat||us()||n.altKey||n.ctrlKey||n.metaKey)return;if(jn==="title"){n.key==="ArrowLeft"?Qs(Ne-1,!0):n.key==="ArrowRight"&&Qs(Ne+1,!0);return}if(!fs())return;let{p:t}=zt;if(n.key==="ArrowUp"||n.key==="ArrowDown")eo(de<0?0:(de+(n.key==="ArrowUp"?-1:1)+t.n)%t.n,!0);else if(n.key==="ArrowLeft"||n.key==="ArrowRight")vh(n.key==="ArrowRight"?1:-1);else if(n.code==="KeyH")It("#hint").click();else if(n.code==="KeyZ")It("#undo").click();else if(n.code==="KeyX")It("#swap")?.click();else return;n.preventDefault()});var Sl=Number(hs("shelf")??5);Ne=Number.isInteger(Sl)&&Sl>=0&&Sl<Bi?Sl:5;so();document.fonts.ready.then(()=>_e.layout());})();
