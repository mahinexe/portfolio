var y9=0,V7=1,A9=2;var T4=1,L9=2,G3=3,W2=0,I0=1,v2=2,l3=0,q3=1,E7=2,T7=3,F7=4,S9=5;var r3=100,_9=101,H9=102,V9=103,E9=104,T9=200,F9=201,k9=202,Z9=203,k7=204,Z7=205,D9=206,R9=207,P9=208,B9=209,I9=210,N9=211,O9=212,U9=213,G9=214,C5=0,y5=1,A5=2,H3=3,L5=4,S5=5,_5=6,H5=7,D7=0,q9=1,W9=2,d2=0,R7=1,P7=2,B7=3,F4=4,I7=5,N7=6,O7=7;var U7=300,h3=301,W3=302,c6=303,i6=304,V5=1e3,u2=1001,E5=1002,C0=1003,X9=1004;var k4=1005;var R0=1006,l6=1007;var V2=1008;var O0=1009,G7=1010,q7=1011,X3=1012,r6=1013,s2=1014,c2=1015,i2=1016,h6=1017,n6=1018,n3=1020,W7=35902,X7=35899,j7=1021,Y7=1022,l2=1023,_2=1026,E2=1027,K7=1028,o6=1029,X2=1030,u6=1031;var m6=1033,Z4=33776,D4=33777,R4=33778,P4=33779,p6=35840,g6=35841,v6=35842,d6=35843,f6=36196,z6=37492,M6=37496,b6=37488,x6=37489,B4=37490,w6=37491,C6=37808,y6=37809,A6=37810,L6=37811,S6=37812,_6=37813,H6=37814,V6=37815,E6=37816,T6=37817,F6=37818,k6=37819,Z6=37820,D6=37821,R6=36492,P6=36494,B6=36495,I6=36283,N6=36284,I4=36285,O6=36286;var n4=2300,T5=2301,x5=2302,x7=2303,w7=2400,C7=2401,y7=2402;var j9=3200;var U6=0,Y9=1,T2="",E0="srgb",o4="srgb-linear",u4="linear",Q1="srgb";var w5=7680;var K9=519,J9=512,Q9=513,$9=514,J7=515,tt=516,et=517,Q7=518,$7=519,t8=35044;var e8="300 es",Y0=2e3,V3=2001;function ae(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function se(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function m4(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function at(){let s=m4("canvas");return s.style.display="block",s}var q8={},E3=null;function p4(...s){let t="THREE."+s.shift();E3?E3("log",t,...s):console.log(t,...s)}function st(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function V1(...s){s=st(s);let t="THREE."+s.shift();if(E3)E3("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function T1(...s){s=st(s);let t="THREE."+s.shift();if(E3)E3("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function l4(...s){let t=s.join(" ");t in q8||(q8[t]=!0,V1(...s))}function ct(s,t,e){return new Promise(function(a,c){function i(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:c();break;case s.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:a()}}setTimeout(i,e)})}var it={[C5]:C5,[A5]:_5,[L5]:L5,[H3]:S5,[y5]:y5,[_5]:A5,[H5]:H5,[S5]:H3},m2=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let c=a[t];if(c!==void 0){let i=c.indexOf(e);i!==-1&&c.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let c=a.slice(0);for(let i=0,l=c.length;i<l;i++)c[i].call(this,t);t.target=null}}},H0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],W8=1234567,r4=Math.PI/180,T3=180/Math.PI;function j2(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(H0[s&255]+H0[s>>8&255]+H0[s>>16&255]+H0[s>>24&255]+"-"+H0[t&255]+H0[t>>8&255]+"-"+H0[t>>16&15|64]+H0[t>>24&255]+"-"+H0[e&63|128]+H0[e>>8&255]+"-"+H0[e>>16&255]+H0[e>>24&255]+H0[a&255]+H0[a>>8&255]+H0[a>>16&255]+H0[a>>24&255]).toLowerCase()}function X1(s,t,e){return Math.max(t,Math.min(e,s))}function a8(s,t){return(s%t+t)%t}function ce(s,t,e,a,c){return a+(s-t)*(c-a)/(e-t)}function ie(s,t,e){return s!==t?(e-s)/(t-s):0}function h4(s,t,e){return(1-e)*s+e*t}function le(s,t,e,a){return h4(s,t,1-Math.exp(-e*a))}function re(s,t=1){return t-Math.abs(a8(s,t*2)-t)}function he(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ne(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function oe(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ue(s,t){return s+Math.random()*(t-s)}function me(s){return s*(.5-Math.random())}function pe(s){s!==void 0&&(W8=s);let t=W8+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ge(s){return s*r4}function ve(s){return s*T3}function de(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function fe(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function s8(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ze(s,t,e,a,c){let i=Math.cos,l=Math.sin,r=i(e/2),h=l(e/2),n=i((t+a)/2),o=l((t+a)/2),v=i((t-a)/2),u=l((t-a)/2),g=i((a-t)/2),f=l((a-t)/2);switch(c){case"XYX":s.set(r*o,h*v,h*u,r*n);break;case"YZY":s.set(h*u,r*o,h*v,r*n);break;case"ZXZ":s.set(h*v,h*u,r*o,r*n);break;case"XZX":s.set(r*o,h*f,h*g,r*n);break;case"YXY":s.set(h*g,r*o,h*f,r*n);break;case"ZYZ":s.set(h*f,h*g,r*o,r*n);break;default:V1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+c)}}function G6(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function c8(s,t){if(t.constructor===Float32Array)return s;let e=G6(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function i8(s,t){if(t.constructor===Float32Array)return s;let e=G6(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var l8={DEG2RAD:r4,RAD2DEG:T3,generateUUID:j2,clamp:X1,euclideanModulo:a8,mapLinear:ce,inverseLerp:ie,lerp:h4,damp:le,pingpong:re,smoothstep:he,smootherstep:ne,randInt:oe,randFloat:ue,randFloatSpread:me,seededRandom:pe,degToRad:ge,radToDeg:ve,isPowerOfTwo:de,ceilPowerOfTwo:fe,floorPowerOfTwo:s8,setQuaternionFromProperEuler:ze,normalize:i8,denormalize:c8},u8=class u8{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,a=this.y,c=t.elements;return this.x=c[0]*e+c[3]*a+c[6],this.y=c[1]*e+c[4]*a+c[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=X1(this.x,t.x,e.x),this.y=X1(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=X1(this.x,t,e),this.y=X1(this.y,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(X1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(X1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let a=Math.cos(e),c=Math.sin(e),i=this.x-t.x,l=this.y-t.y;return this.x=i*a-l*c+t.x,this.y=i*c+l*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};u8.prototype.isVector2=!0;var P1=u8,p2=class{constructor(t=0,e=0,a=0,c=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=c}static slerpFlat(t,e,a,c,i,l,r){let h=a[c+0],n=a[c+1],o=a[c+2],v=a[c+3],u=i[l+0],g=i[l+1],f=i[l+2],b=i[l+3];if(v!==b||h!==u||n!==g||o!==f){let p=h*u+n*g+o*f+v*b;p<0&&(u=-u,g=-g,f=-f,b=-b,p=-p);let m=1-r;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);m=Math.sin(m*x)/S,r=Math.sin(r*x)/S,h=h*m+u*r,n=n*m+g*r,o=o*m+f*r,v=v*m+b*r}else{h=h*m+u*r,n=n*m+g*r,o=o*m+f*r,v=v*m+b*r;let x=1/Math.sqrt(h*h+n*n+o*o+v*v);h*=x,n*=x,o*=x,v*=x}}t[e]=h,t[e+1]=n,t[e+2]=o,t[e+3]=v}static multiplyQuaternionsFlat(t,e,a,c,i,l){let r=a[c],h=a[c+1],n=a[c+2],o=a[c+3],v=i[l],u=i[l+1],g=i[l+2],f=i[l+3];return t[e]=r*f+o*v+h*g-n*u,t[e+1]=h*f+o*u+n*v-r*g,t[e+2]=n*f+o*g+r*u-h*v,t[e+3]=o*f-r*v-h*u-n*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,c){return this._x=t,this._y=e,this._z=a,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,c=t._y,i=t._z,l=t._order,r=Math.cos,h=Math.sin,n=r(a/2),o=r(c/2),v=r(i/2),u=h(a/2),g=h(c/2),f=h(i/2);switch(l){case"XYZ":this._x=u*o*v+n*g*f,this._y=n*g*v-u*o*f,this._z=n*o*f+u*g*v,this._w=n*o*v-u*g*f;break;case"YXZ":this._x=u*o*v+n*g*f,this._y=n*g*v-u*o*f,this._z=n*o*f-u*g*v,this._w=n*o*v+u*g*f;break;case"ZXY":this._x=u*o*v-n*g*f,this._y=n*g*v+u*o*f,this._z=n*o*f+u*g*v,this._w=n*o*v-u*g*f;break;case"ZYX":this._x=u*o*v-n*g*f,this._y=n*g*v+u*o*f,this._z=n*o*f-u*g*v,this._w=n*o*v+u*g*f;break;case"YZX":this._x=u*o*v+n*g*f,this._y=n*g*v+u*o*f,this._z=n*o*f-u*g*v,this._w=n*o*v-u*g*f;break;case"XZY":this._x=u*o*v-n*g*f,this._y=n*g*v-u*o*f,this._z=n*o*f+u*g*v,this._w=n*o*v+u*g*f;break;default:V1("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,c=Math.sin(a);return this._x=t.x*c,this._y=t.y*c,this._z=t.z*c,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],c=e[4],i=e[8],l=e[1],r=e[5],h=e[9],n=e[2],o=e[6],v=e[10],u=a+r+v;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(o-h)*g,this._y=(i-n)*g,this._z=(l-c)*g}else if(a>r&&a>v){let g=2*Math.sqrt(1+a-r-v);this._w=(o-h)/g,this._x=.25*g,this._y=(c+l)/g,this._z=(i+n)/g}else if(r>v){let g=2*Math.sqrt(1+r-a-v);this._w=(i-n)/g,this._x=(c+l)/g,this._y=.25*g,this._z=(h+o)/g}else{let g=2*Math.sqrt(1+v-a-r);this._w=(l-c)/g,this._x=(i+n)/g,this._y=(h+o)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(X1(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let c=Math.min(1,e/a);return this.slerp(t,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,c=t._y,i=t._z,l=t._w,r=e._x,h=e._y,n=e._z,o=e._w;return this._x=a*o+l*r+c*n-i*h,this._y=c*o+l*h+i*r-a*n,this._z=i*o+l*n+a*h-c*r,this._w=l*o-a*r-c*h-i*n,this._onChangeCallback(),this}slerp(t,e){let a=t._x,c=t._y,i=t._z,l=t._w,r=this.dot(t);r<0&&(a=-a,c=-c,i=-i,l=-l,r=-r);let h=1-e;if(r<.9995){let n=Math.acos(r),o=Math.sin(n);h=Math.sin(h*n)/o,e=Math.sin(e*n)/o,this._x=this._x*h+a*e,this._y=this._y*h+c*e,this._z=this._z*h+i*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+a*e,this._y=this._y*h+c*e,this._z=this._z*h+i*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),c=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(c*Math.sin(t),c*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},m8=class m8{constructor(t=0,e=0,a=0){this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(X8.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(X8.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,a=this.y,c=this.z,i=t.elements;return this.x=i[0]*e+i[3]*a+i[6]*c,this.y=i[1]*e+i[4]*a+i[7]*c,this.z=i[2]*e+i[5]*a+i[8]*c,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,a=this.y,c=this.z,i=t.elements,l=1/(i[3]*e+i[7]*a+i[11]*c+i[15]);return this.x=(i[0]*e+i[4]*a+i[8]*c+i[12])*l,this.y=(i[1]*e+i[5]*a+i[9]*c+i[13])*l,this.z=(i[2]*e+i[6]*a+i[10]*c+i[14])*l,this}applyQuaternion(t){let e=this.x,a=this.y,c=this.z,i=t.x,l=t.y,r=t.z,h=t.w,n=2*(l*c-r*a),o=2*(r*e-i*c),v=2*(i*a-l*e);return this.x=e+h*n+l*v-r*o,this.y=a+h*o+r*n-i*v,this.z=c+h*v+i*o-l*n,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,a=this.y,c=this.z,i=t.elements;return this.x=i[0]*e+i[4]*a+i[8]*c,this.y=i[1]*e+i[5]*a+i[9]*c,this.z=i[2]*e+i[6]*a+i[10]*c,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=X1(this.x,t.x,e.x),this.y=X1(this.y,t.y,e.y),this.z=X1(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=X1(this.x,t,e),this.y=X1(this.y,t,e),this.z=X1(this.z,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(X1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let a=t.x,c=t.y,i=t.z,l=e.x,r=e.y,h=e.z;return this.x=c*h-i*r,this.y=i*l-a*h,this.z=a*r-c*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return $6.copy(this).projectOnVector(t),this.sub($6)}reflect(t){return this.sub($6.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(X1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y,c=this.z-t.z;return e*e+a*a+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){let c=Math.sin(e)*t;return this.x=c*Math.sin(a),this.y=Math.cos(e)*t,this.z=c*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),c=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=c,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};m8.prototype.isVector3=!0;var k=m8,$6=new k,X8=new p2,p8=class p8{constructor(t,e,a,c,i,l,r,h,n){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,c,i,l,r,h,n)}set(t,e,a,c,i,l,r,h,n){let o=this.elements;return o[0]=t,o[1]=c,o[2]=r,o[3]=e,o[4]=i,o[5]=h,o[6]=a,o[7]=l,o[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,c=e.elements,i=this.elements,l=a[0],r=a[3],h=a[6],n=a[1],o=a[4],v=a[7],u=a[2],g=a[5],f=a[8],b=c[0],p=c[3],m=c[6],x=c[1],S=c[4],y=c[7],L=c[2],A=c[5],d=c[8];return i[0]=l*b+r*x+h*L,i[3]=l*p+r*S+h*A,i[6]=l*m+r*y+h*d,i[1]=n*b+o*x+v*L,i[4]=n*p+o*S+v*A,i[7]=n*m+o*y+v*d,i[2]=u*b+g*x+f*L,i[5]=u*p+g*S+f*A,i[8]=u*m+g*y+f*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8];return e*l*o-e*r*n-a*i*o+a*r*h+c*i*n-c*l*h}invert(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],v=o*l-r*n,u=r*h-o*i,g=n*i-l*h,f=e*v+a*u+c*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/f;return t[0]=v*b,t[1]=(c*n-o*a)*b,t[2]=(r*a-c*l)*b,t[3]=u*b,t[4]=(o*e-c*h)*b,t[5]=(c*i-r*e)*b,t[6]=g*b,t[7]=(a*h-n*e)*b,t[8]=(l*e-a*i)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,c,i,l,r){let h=Math.cos(i),n=Math.sin(i);return this.set(a*h,a*n,-a*(h*l+n*r)+l+t,-c*n,c*h,-c*(-n*l+h*r)+r+e,0,0,1),this}scale(t,e){return l4("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(t7.makeScale(t,e)),this}rotate(t){return l4("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(t7.makeRotation(-t)),this}translate(t,e){return l4("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(t7.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,a=t.elements;for(let c=0;c<9;c++)if(e[c]!==a[c])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};p8.prototype.isMatrix3=!0;var Z1=p8,t7=new Z1,j8=new Z1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y8=new Z1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Me(){let s={enabled:!0,workingColorSpace:o4,spaces:{},convert:function(c,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===Q1&&(c.r=S2(c.r),c.g=S2(c.g),c.b=S2(c.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(c.applyMatrix3(this.spaces[i].toXYZ),c.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Q1&&(c.r=_3(c.r),c.g=_3(c.g),c.b=_3(c.b))),c},workingToColorSpace:function(c,i){return this.convert(c,this.workingColorSpace,i)},colorSpaceToWorking:function(c,i){return this.convert(c,i,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===T2?u4:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,i=this.workingColorSpace){return c.fromArray(this.spaces[i].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,i,l){return c.copy(this.spaces[l].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[o4]:{primaries:t,whitePoint:a,transfer:u4,toXYZ:j8,fromXYZ:Y8,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:E0},outputColorSpaceConfig:{drawingBufferColorSpace:E0}},[E0]:{primaries:t,whitePoint:a,transfer:Q1,toXYZ:j8,fromXYZ:Y8,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:E0}}}),s}var W1=Me();function S2(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _3(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var u3,F5=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{u3===void 0&&(u3=m4("canvas")),u3.width=t.width,u3.height=t.height;let c=u3.getContext("2d");t instanceof ImageData?c.putImageData(t,0,0):c.drawImage(t,0,0,t.width,t.height),a=u3}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=m4("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let c=a.getImageData(0,0,t.width,t.height),i=c.data;for(let l=0;l<i.length;l++)i[l]=S2(i[l]/255)*255;return a.putImageData(c,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(S2(e[a]/255)*255):e[a]=S2(e[a]);return{data:e,width:t.width,height:t.height}}else return V1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},be=0,F3=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:be++}),this.uuid=j2(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},c=this.data;if(c!==null){let i;if(Array.isArray(c)){i=[];for(let l=0,r=c.length;l<r;l++)c[l].isDataTexture?i.push(e7(c[l].image)):i.push(e7(c[l]))}else i=e7(c);a.url=i}return e||(t.images[this.uuid]=a),a}};function e7(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?F5.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(V1("Texture: Unable to serialize Texture."),{})}var xe=0,a7=new k,P0=class s extends m2{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,a=u2,c=u2,i=R0,l=V2,r=l2,h=O0,n=s.DEFAULT_ANISOTROPY,o=T2){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xe++}),this.uuid=j2(),this.name="",this.source=new F3(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=c,this.magFilter=i,this.minFilter=l,this.anisotropy=n,this.format=r,this.internalFormat=null,this.type=h,this.offset=new P1(0,0),this.repeat=new P1(1,1),this.center=new P1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z1,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(a7).x}get height(){return this.source.getSize(a7).y}get depth(){return this.source.getSize(a7).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let a=t[e];if(a===void 0){V1(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let c=this[e];if(c===void 0){V1(`Texture.setValues(): property '${e}' does not exist.`);continue}c&&a&&c.isVector2&&a.isVector2||c&&a&&c.isVector3&&a.isVector3||c&&a&&c.isMatrix3&&a.isMatrix3?c.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==U7)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case V5:t.x=t.x-Math.floor(t.x);break;case u2:t.x=t.x<0?0:1;break;case E5:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case V5:t.y=t.y-Math.floor(t.y);break;case u2:t.y=t.y<0?0:1;break;case E5:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};P0.DEFAULT_IMAGE=null;P0.DEFAULT_MAPPING=U7;P0.DEFAULT_ANISOTROPY=1;var g8=class g8{constructor(t=0,e=0,a=0,c=1){this.x=t,this.y=e,this.z=a,this.w=c}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,c){return this.x=t,this.y=e,this.z=a,this.w=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,a=this.y,c=this.z,i=this.w,l=t.elements;return this.x=l[0]*e+l[4]*a+l[8]*c+l[12]*i,this.y=l[1]*e+l[5]*a+l[9]*c+l[13]*i,this.z=l[2]*e+l[6]*a+l[10]*c+l[14]*i,this.w=l[3]*e+l[7]*a+l[11]*c+l[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,a,c,i,h=t.elements,n=h[0],o=h[4],v=h[8],u=h[1],g=h[5],f=h[9],b=h[2],p=h[6],m=h[10];if(Math.abs(o-u)<.01&&Math.abs(v-b)<.01&&Math.abs(f-p)<.01){if(Math.abs(o+u)<.1&&Math.abs(v+b)<.1&&Math.abs(f+p)<.1&&Math.abs(n+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(n+1)/2,y=(g+1)/2,L=(m+1)/2,A=(o+u)/4,d=(v+b)/4,w=(f+p)/4;return S>y&&S>L?S<.01?(a=0,c=.707106781,i=.707106781):(a=Math.sqrt(S),c=A/a,i=d/a):y>L?y<.01?(a=.707106781,c=0,i=.707106781):(c=Math.sqrt(y),a=A/c,i=w/c):L<.01?(a=.707106781,c=.707106781,i=0):(i=Math.sqrt(L),a=d/i,c=w/i),this.set(a,c,i,e),this}let x=Math.sqrt((p-f)*(p-f)+(v-b)*(v-b)+(u-o)*(u-o));return Math.abs(x)<.001&&(x=1),this.x=(p-f)/x,this.y=(v-b)/x,this.z=(u-o)/x,this.w=Math.acos((n+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=X1(this.x,t.x,e.x),this.y=X1(this.y,t.y,e.y),this.z=X1(this.z,t.z,e.z),this.w=X1(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=X1(this.x,t,e),this.y=X1(this.y,t,e),this.z=X1(this.z,t,e),this.w=X1(this.w,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(X1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};g8.prototype.isVector4=!0;var n0=g8,k5=class extends m2{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:R0,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new n0(0,0,t,e),this.scissorTest=!1,this.viewport=new n0(0,0,t,e),this.textures=[];let c=a.count;for(let i=0;i<c;i++)this.textures[i]=new P0({width:t,height:e,depth:a.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:R0,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let c=0,i=this.textures.length;c<i;c++)this.textures[c].image.width=t,this.textures[c].image.height=e,this.textures[c].image.depth=a,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let c=Object.assign({},t.textures[e].image);this.textures[e].source=new F3(c)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},q0=class extends k5{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}},g4=class extends P0{constructor(t=null,e=1,a=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:c},this.magFilter=C0,this.minFilter=C0,this.wrapR=u2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Z5=class extends P0{constructor(t=null,e=1,a=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:c},this.magFilter=C0,this.minFilter=C0,this.wrapR=u2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var s6=class s6{constructor(t,e,a,c,i,l,r,h,n,o,v,u,g,f,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,c,i,l,r,h,n,o,v,u,g,f,b,p)}set(t,e,a,c,i,l,r,h,n,o,v,u,g,f,b,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=a,m[12]=c,m[1]=i,m[5]=l,m[9]=r,m[13]=h,m[2]=n,m[6]=o,m[10]=v,m[14]=u,m[3]=g,m[7]=f,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s6().fromArray(this.elements)}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){let e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,a=t.elements,c=1/m3.setFromMatrixColumn(t,0).length(),i=1/m3.setFromMatrixColumn(t,1).length(),l=1/m3.setFromMatrixColumn(t,2).length();return e[0]=a[0]*c,e[1]=a[1]*c,e[2]=a[2]*c,e[3]=0,e[4]=a[4]*i,e[5]=a[5]*i,e[6]=a[6]*i,e[7]=0,e[8]=a[8]*l,e[9]=a[9]*l,e[10]=a[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,a=t.x,c=t.y,i=t.z,l=Math.cos(a),r=Math.sin(a),h=Math.cos(c),n=Math.sin(c),o=Math.cos(i),v=Math.sin(i);if(t.order==="XYZ"){let u=l*o,g=l*v,f=r*o,b=r*v;e[0]=h*o,e[4]=-h*v,e[8]=n,e[1]=g+f*n,e[5]=u-b*n,e[9]=-r*h,e[2]=b-u*n,e[6]=f+g*n,e[10]=l*h}else if(t.order==="YXZ"){let u=h*o,g=h*v,f=n*o,b=n*v;e[0]=u+b*r,e[4]=f*r-g,e[8]=l*n,e[1]=l*v,e[5]=l*o,e[9]=-r,e[2]=g*r-f,e[6]=b+u*r,e[10]=l*h}else if(t.order==="ZXY"){let u=h*o,g=h*v,f=n*o,b=n*v;e[0]=u-b*r,e[4]=-l*v,e[8]=f+g*r,e[1]=g+f*r,e[5]=l*o,e[9]=b-u*r,e[2]=-l*n,e[6]=r,e[10]=l*h}else if(t.order==="ZYX"){let u=l*o,g=l*v,f=r*o,b=r*v;e[0]=h*o,e[4]=f*n-g,e[8]=u*n+b,e[1]=h*v,e[5]=b*n+u,e[9]=g*n-f,e[2]=-n,e[6]=r*h,e[10]=l*h}else if(t.order==="YZX"){let u=l*h,g=l*n,f=r*h,b=r*n;e[0]=h*o,e[4]=b-u*v,e[8]=f*v+g,e[1]=v,e[5]=l*o,e[9]=-r*o,e[2]=-n*o,e[6]=g*v+f,e[10]=u-b*v}else if(t.order==="XZY"){let u=l*h,g=l*n,f=r*h,b=r*n;e[0]=h*o,e[4]=-v,e[8]=n*o,e[1]=u*v+b,e[5]=l*o,e[9]=g*v-f,e[2]=f*v-g,e[6]=r*o,e[10]=b*v+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(we,t,Ce)}lookAt(t,e,a){let c=this.elements;return U0.subVectors(t,e),U0.lengthSq()===0&&(U0.z=1),U0.normalize(),Z2.crossVectors(a,U0),Z2.lengthSq()===0&&(Math.abs(a.z)===1?U0.x+=1e-4:U0.z+=1e-4,U0.normalize(),Z2.crossVectors(a,U0)),Z2.normalize(),j4.crossVectors(U0,Z2),c[0]=Z2.x,c[4]=j4.x,c[8]=U0.x,c[1]=Z2.y,c[5]=j4.y,c[9]=U0.y,c[2]=Z2.z,c[6]=j4.z,c[10]=U0.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,c=e.elements,i=this.elements,l=a[0],r=a[4],h=a[8],n=a[12],o=a[1],v=a[5],u=a[9],g=a[13],f=a[2],b=a[6],p=a[10],m=a[14],x=a[3],S=a[7],y=a[11],L=a[15],A=c[0],d=c[4],w=c[8],P=c[12],E=c[1],F=c[5],B=c[9],q=c[13],V=c[2],O=c[6],j=c[10],N=c[14],e1=c[3],U=c[7],Q=c[11],t1=c[15];return i[0]=l*A+r*E+h*V+n*e1,i[4]=l*d+r*F+h*O+n*U,i[8]=l*w+r*B+h*j+n*Q,i[12]=l*P+r*q+h*N+n*t1,i[1]=o*A+v*E+u*V+g*e1,i[5]=o*d+v*F+u*O+g*U,i[9]=o*w+v*B+u*j+g*Q,i[13]=o*P+v*q+u*N+g*t1,i[2]=f*A+b*E+p*V+m*e1,i[6]=f*d+b*F+p*O+m*U,i[10]=f*w+b*B+p*j+m*Q,i[14]=f*P+b*q+p*N+m*t1,i[3]=x*A+S*E+y*V+L*e1,i[7]=x*d+S*F+y*O+L*U,i[11]=x*w+S*B+y*j+L*Q,i[15]=x*P+S*q+y*N+L*t1,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[4],c=t[8],i=t[12],l=t[1],r=t[5],h=t[9],n=t[13],o=t[2],v=t[6],u=t[10],g=t[14],f=t[3],b=t[7],p=t[11],m=t[15],x=h*g-n*u,S=r*g-n*v,y=r*u-h*v,L=l*g-n*o,A=l*u-h*o,d=l*v-r*o;return e*(b*x-p*S+m*y)-a*(f*x-p*L+m*A)+c*(f*S-b*L+m*d)-i*(f*y-b*A+p*d)}determinantAffine(){let t=this.elements,e=t[0],a=t[4],c=t[8],i=t[1],l=t[5],r=t[9],h=t[2],n=t[6],o=t[10];return e*(l*o-r*n)-a*(i*o-r*h)+c*(i*n-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){let c=this.elements;return t.isVector3?(c[12]=t.x,c[13]=t.y,c[14]=t.z):(c[12]=t,c[13]=e,c[14]=a),this}invert(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],v=t[9],u=t[10],g=t[11],f=t[12],b=t[13],p=t[14],m=t[15],x=e*r-a*l,S=e*h-c*l,y=e*n-i*l,L=a*h-c*r,A=a*n-i*r,d=c*n-i*h,w=o*b-v*f,P=o*p-u*f,E=o*m-g*f,F=v*p-u*b,B=v*m-g*b,q=u*m-g*p,V=x*q-S*B+y*F+L*E-A*P+d*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/V;return t[0]=(r*q-h*B+n*F)*O,t[1]=(c*B-a*q-i*F)*O,t[2]=(b*d-p*A+m*L)*O,t[3]=(u*A-v*d-g*L)*O,t[4]=(h*E-l*q-n*P)*O,t[5]=(e*q-c*E+i*P)*O,t[6]=(p*y-f*d-m*S)*O,t[7]=(o*d-u*y+g*S)*O,t[8]=(l*B-r*E+n*w)*O,t[9]=(a*E-e*B-i*w)*O,t[10]=(f*A-b*y+m*x)*O,t[11]=(v*y-o*A-g*x)*O,t[12]=(r*P-l*F-h*w)*O,t[13]=(e*F-a*P+c*w)*O,t[14]=(b*S-f*L-p*x)*O,t[15]=(o*L-v*S+u*x)*O,this}scale(t){let e=this.elements,a=t.x,c=t.y,i=t.z;return e[0]*=a,e[4]*=c,e[8]*=i,e[1]*=a,e[5]*=c,e[9]*=i,e[2]*=a,e[6]*=c,e[10]*=i,e[3]*=a,e[7]*=c,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],c=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,c))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let a=Math.cos(e),c=Math.sin(e),i=1-a,l=t.x,r=t.y,h=t.z,n=i*l,o=i*r;return this.set(n*l+a,n*r-c*h,n*h+c*r,0,n*r+c*h,o*r+a,o*h-c*l,0,n*h-c*r,o*h+c*l,i*h*h+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,c,i,l){return this.set(1,a,i,0,t,1,l,0,e,c,1,0,0,0,0,1),this}compose(t,e,a){let c=this.elements,i=e._x,l=e._y,r=e._z,h=e._w,n=i+i,o=l+l,v=r+r,u=i*n,g=i*o,f=i*v,b=l*o,p=l*v,m=r*v,x=h*n,S=h*o,y=h*v,L=a.x,A=a.y,d=a.z;return c[0]=(1-(b+m))*L,c[1]=(g+y)*L,c[2]=(f-S)*L,c[3]=0,c[4]=(g-y)*A,c[5]=(1-(u+m))*A,c[6]=(p+x)*A,c[7]=0,c[8]=(f+S)*d,c[9]=(p-x)*d,c[10]=(1-(u+b))*d,c[11]=0,c[12]=t.x,c[13]=t.y,c[14]=t.z,c[15]=1,this}decompose(t,e,a){let c=this.elements;t.x=c[12],t.y=c[13],t.z=c[14];let i=this.determinantAffine();if(i===0)return a.set(1,1,1),e.identity(),this;let l=m3.set(c[0],c[1],c[2]).length(),r=m3.set(c[4],c[5],c[6]).length(),h=m3.set(c[8],c[9],c[10]).length();i<0&&(l=-l),J0.copy(this);let n=1/l,o=1/r,v=1/h;return J0.elements[0]*=n,J0.elements[1]*=n,J0.elements[2]*=n,J0.elements[4]*=o,J0.elements[5]*=o,J0.elements[6]*=o,J0.elements[8]*=v,J0.elements[9]*=v,J0.elements[10]*=v,e.setFromRotationMatrix(J0),a.x=l,a.y=r,a.z=h,this}makePerspective(t,e,a,c,i,l,r=Y0,h=!1){let n=this.elements,o=2*i/(e-t),v=2*i/(a-c),u=(e+t)/(e-t),g=(a+c)/(a-c),f,b;if(h)f=i/(l-i),b=l*i/(l-i);else if(r===Y0)f=-(l+i)/(l-i),b=-2*l*i/(l-i);else if(r===V3)f=-l/(l-i),b=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=u,n[12]=0,n[1]=0,n[5]=v,n[9]=g,n[13]=0,n[2]=0,n[6]=0,n[10]=f,n[14]=b,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(t,e,a,c,i,l,r=Y0,h=!1){let n=this.elements,o=2/(e-t),v=2/(a-c),u=-(e+t)/(e-t),g=-(a+c)/(a-c),f,b;if(h)f=1/(l-i),b=l/(l-i);else if(r===Y0)f=-2/(l-i),b=-(l+i)/(l-i);else if(r===V3)f=-1/(l-i),b=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=0,n[12]=u,n[1]=0,n[5]=v,n[9]=0,n[13]=g,n[2]=0,n[6]=0,n[10]=f,n[14]=b,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(t){let e=this.elements,a=t.elements;for(let c=0;c<16;c++)if(e[c]!==a[c])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}};s6.prototype.isMatrix4=!0;var e0=s6,m3=new k,J0=new e0,we=new k(0,0,0),Ce=new k(1,1,1),Z2=new k,j4=new k,U0=new k,K8=new e0,J8=new p2,e2=class s{constructor(t=0,e=0,a=0,c=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=c}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,c=this._order){return this._x=t,this._y=e,this._z=a,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){let c=t.elements,i=c[0],l=c[4],r=c[8],h=c[1],n=c[5],o=c[9],v=c[2],u=c[6],g=c[10];switch(e){case"XYZ":this._y=Math.asin(X1(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-o,g),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(u,n),this._z=0);break;case"YXZ":this._x=Math.asin(-X1(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(r,g),this._z=Math.atan2(h,n)):(this._y=Math.atan2(-v,i),this._z=0);break;case"ZXY":this._x=Math.asin(X1(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-l,n)):(this._y=0,this._z=Math.atan2(h,i));break;case"ZYX":this._y=Math.asin(-X1(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(h,i)):(this._x=0,this._z=Math.atan2(-l,n));break;case"YZX":this._z=Math.asin(X1(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,n),this._y=Math.atan2(-v,i)):(this._x=0,this._y=Math.atan2(r,g));break;case"XZY":this._z=Math.asin(-X1(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,n),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-o,g),this._y=0);break;default:V1("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return K8.makeRotationFromQuaternion(t),this.setFromRotationMatrix(K8,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return J8.setFromEuler(this),this.setFromQuaternion(J8,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};e2.DEFAULT_ORDER="XYZ";var k3=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ye=0,Q8=new k,p3=new p2,b2=new e0,Y4=new k,Q3=new k,Ae=new k,Le=new p2,$8=new k(1,0,0),t9=new k(0,1,0),e9=new k(0,0,1),a9={type:"added"},Se={type:"removed"},g3={type:"childadded",child:null},s7={type:"childremoved",child:null},F0=class s extends m2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ye++}),this.uuid=j2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new e2,a=new p2,c=new k(1,1,1);function i(){a.setFromEuler(e,!1)}function l(){e.setFromQuaternion(a,void 0,!1)}e._onChange(i),a._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new e0},normalMatrix:{value:new Z1}}),this.matrix=new e0,this.matrixWorld=new e0,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return p3.setFromAxisAngle(t,e),this.quaternion.multiply(p3),this}rotateOnWorldAxis(t,e){return p3.setFromAxisAngle(t,e),this.quaternion.premultiply(p3),this}rotateX(t){return this.rotateOnAxis($8,t)}rotateY(t){return this.rotateOnAxis(t9,t)}rotateZ(t){return this.rotateOnAxis(e9,t)}translateOnAxis(t,e){return Q8.copy(t).applyQuaternion(this.quaternion),this.position.add(Q8.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($8,t)}translateY(t){return this.translateOnAxis(t9,t)}translateZ(t){return this.translateOnAxis(e9,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(b2.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?Y4.copy(t):Y4.set(t,e,a);let c=this.parent;this.updateWorldMatrix(!0,!1),Q3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?b2.lookAt(Q3,Y4,this.up):b2.lookAt(Y4,Q3,this.up),this.quaternion.setFromRotationMatrix(b2),c&&(b2.extractRotation(c.matrixWorld),p3.setFromRotationMatrix(b2),this.quaternion.premultiply(p3.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(T1("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(a9),g3.child=t,this.dispatchEvent(g3),g3.child=null):T1("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Se),s7.child=t,this.dispatchEvent(s7),s7.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),b2.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),b2.multiply(t.parent.matrixWorld)),t.applyMatrix4(b2),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(a9),g3.child=t,this.dispatchEvent(g3),g3.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,c=this.children.length;a<c;a++){let l=this.children[a].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);let c=this.children;for(let i=0,l=c.length;i<l;i++)c[i].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Q3,t,Ae),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Q3,Le,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,a=t.y,c=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*a-i[8]*c,i[13]+=a-i[1]*e-i[5]*a-i[9]*c,i[14]+=c-i[2]*e-i[6]*a-i[10]*c}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e,a=!1){let c=this.parent;if(t===!0&&c!==null&&c.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),e===!0){let i=this.children;for(let l=0,r=i.length;l<r;l++)i[l].updateWorldMatrix(!1,!0,a)}}toJSON(t){let e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let c={};c.uuid=this.uuid,c.type=this.type,c.name=this.name,c.castShadow=this.castShadow,c.receiveShadow=this.receiveShadow,c.visible=this.visible,c.frustumCulled=this.frustumCulled,c.renderOrder=this.renderOrder,c.static=this.static,c.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.pivot!==null&&(c.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(c.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(c.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(r=>({...r})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(t),c.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function i(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=i(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let h=r.shapes;if(Array.isArray(h))for(let n=0,o=h.length;n<o;n++){let v=h[n];i(t.shapes,v)}else i(t.shapes,h)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let h=0,n=this.material.length;h<n;h++)r.push(i(t.materials,this.material[h]));c.material=r}else c.material=i(t.materials,this.material);if(this.children.length>0){c.children=[];for(let r=0;r<this.children.length;r++)c.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){c.animations=[];for(let r=0;r<this.animations.length;r++){let h=this.animations[r];c.animations.push(i(t.animations,h))}}if(e){let r=l(t.geometries),h=l(t.materials),n=l(t.textures),o=l(t.images),v=l(t.shapes),u=l(t.skeletons),g=l(t.animations),f=l(t.nodes);r.length>0&&(a.geometries=r),h.length>0&&(a.materials=h),n.length>0&&(a.textures=n),o.length>0&&(a.images=o),v.length>0&&(a.shapes=v),u.length>0&&(a.skeletons=u),g.length>0&&(a.animations=g),f.length>0&&(a.nodes=f)}return a.object=c,a;function l(r){let h=[];for(let n in r){let o=r[n];delete o.metadata,h.push(o)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){let c=t.children[a];this.add(c.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};F0.DEFAULT_UP=new k(0,1,0);F0.DEFAULT_MATRIX_AUTO_UPDATE=!0;F0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var L2=class extends F0{constructor(){super(),this.isGroup=!0,this.type="Group"}},_e={type:"move"},Z3=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new L2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new L2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new L2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let c=null,i=null,l=null,r=this._targetRay,h=this._grip,n=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(n&&t.hand){l=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,a),m=this._getHandJoint(n,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let o=n.joints["index-finger-tip"],v=n.joints["thumb-tip"],u=o.position.distanceTo(v.position),g=.02,f=.005;n.inputState.pinching&&u>g+f?(n.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!n.inputState.pinching&&u<=g-f&&(n.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,a),i!==null&&(h.matrix.fromArray(i.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,i.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(i.linearVelocity)):h.hasLinearVelocity=!1,i.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(i.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(c=e.getPose(t.targetRaySpace,a),c===null&&i!==null&&(c=i),c!==null&&(r.matrix.fromArray(c.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,c.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(c.linearVelocity)):r.hasLinearVelocity=!1,c.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(c.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(_e)))}return r!==null&&(r.visible=c!==null),h!==null&&(h.visible=i!==null),n!==null&&(n.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let a=new L2;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}},lt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},D2={h:0,s:0,l:0},K4={h:0,s:0,l:0};function c7(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var N1=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let c=t;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=E0){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,W1.colorSpaceToWorking(this,e),this}setRGB(t,e,a,c=W1.workingColorSpace){return this.r=t,this.g=e,this.b=a,W1.colorSpaceToWorking(this,c),this}setHSL(t,e,a,c=W1.workingColorSpace){if(t=a8(t,1),e=X1(e,0,1),a=X1(a,0,1),e===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+e):a+e-a*e,l=2*a-i;this.r=c7(l,i,t+1/3),this.g=c7(l,i,t),this.b=c7(l,i,t-1/3)}return W1.colorSpaceToWorking(this,c),this}setStyle(t,e=E0){function a(i){i!==void 0&&parseFloat(i)<1&&V1("Color: Alpha component of "+t+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=c[1],r=c[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:V1("Color: Unknown color model "+t)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=c[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(i,16),e);V1("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=E0){let a=lt[t.toLowerCase()];return a!==void 0?this.setHex(a,e):V1("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=S2(t.r),this.g=S2(t.g),this.b=S2(t.b),this}copyLinearToSRGB(t){return this.r=_3(t.r),this.g=_3(t.g),this.b=_3(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=E0){return W1.workingToColorSpace(V0.copy(this),t),Math.round(X1(V0.r*255,0,255))*65536+Math.round(X1(V0.g*255,0,255))*256+Math.round(X1(V0.b*255,0,255))}getHexString(t=E0){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=W1.workingColorSpace){W1.workingToColorSpace(V0.copy(this),e);let a=V0.r,c=V0.g,i=V0.b,l=Math.max(a,c,i),r=Math.min(a,c,i),h,n,o=(r+l)/2;if(r===l)h=0,n=0;else{let v=l-r;switch(n=o<=.5?v/(l+r):v/(2-l-r),l){case a:h=(c-i)/v+(c<i?6:0);break;case c:h=(i-a)/v+2;break;case i:h=(a-c)/v+4;break}h/=6}return t.h=h,t.s=n,t.l=o,t}getRGB(t,e=W1.workingColorSpace){return W1.workingToColorSpace(V0.copy(this),e),t.r=V0.r,t.g=V0.g,t.b=V0.b,t}getStyle(t=E0){W1.workingToColorSpace(V0.copy(this),t);let e=V0.r,a=V0.g,c=V0.b;return t!==E0?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(c*255)})`}offsetHSL(t,e,a){return this.getHSL(D2),this.setHSL(D2.h+t,D2.s+e,D2.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL(D2),t.getHSL(K4);let a=h4(D2.h,K4.h,e),c=h4(D2.s,K4.s,e),i=h4(D2.l,K4.l,e);return this.setHSL(a,c,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,c=this.b,i=t.elements;return this.r=i[0]*e+i[3]*a+i[6]*c,this.g=i[1]*e+i[4]*a+i[7]*c,this.b=i[2]*e+i[5]*a+i[8]*c,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},V0=new N1;N1.NAMES=lt;var v4=class extends F0{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new e2,this.environmentIntensity=1,this.environmentRotation=new e2,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Q0=new k,x2=new k,i7=new k,w2=new k,v3=new k,d3=new k,s9=new k,l7=new k,r7=new k,h7=new k,n7=new n0,o7=new n0,u7=new n0,A2=class s{constructor(t=new k,e=new k,a=new k){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,c){c.subVectors(a,e),Q0.subVectors(t,e),c.cross(Q0);let i=c.lengthSq();return i>0?c.multiplyScalar(1/Math.sqrt(i)):c.set(0,0,0)}static getBarycoord(t,e,a,c,i){Q0.subVectors(c,e),x2.subVectors(a,e),i7.subVectors(t,e);let l=Q0.dot(Q0),r=Q0.dot(x2),h=Q0.dot(i7),n=x2.dot(x2),o=x2.dot(i7),v=l*n-r*r;if(v===0)return i.set(0,0,0),null;let u=1/v,g=(n*h-r*o)*u,f=(l*o-r*h)*u;return i.set(1-g-f,f,g)}static containsPoint(t,e,a,c){return this.getBarycoord(t,e,a,c,w2)===null?!1:w2.x>=0&&w2.y>=0&&w2.x+w2.y<=1}static getInterpolation(t,e,a,c,i,l,r,h){return this.getBarycoord(t,e,a,c,w2)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(i,w2.x),h.addScaledVector(l,w2.y),h.addScaledVector(r,w2.z),h)}static getInterpolatedAttribute(t,e,a,c,i,l){return n7.setScalar(0),o7.setScalar(0),u7.setScalar(0),n7.fromBufferAttribute(t,e),o7.fromBufferAttribute(t,a),u7.fromBufferAttribute(t,c),l.setScalar(0),l.addScaledVector(n7,i.x),l.addScaledVector(o7,i.y),l.addScaledVector(u7,i.z),l}static isFrontFacing(t,e,a,c){return Q0.subVectors(a,e),x2.subVectors(t,e),Q0.cross(x2).dot(c)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,c){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[c]),this}setFromAttributeAndIndices(t,e,a,c){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Q0.subVectors(this.c,this.b),x2.subVectors(this.a,this.b),Q0.cross(x2).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,c,i){return s.getInterpolation(t,this.a,this.b,this.c,e,a,c,i)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let a=this.a,c=this.b,i=this.c,l,r;v3.subVectors(c,a),d3.subVectors(i,a),l7.subVectors(t,a);let h=v3.dot(l7),n=d3.dot(l7);if(h<=0&&n<=0)return e.copy(a);r7.subVectors(t,c);let o=v3.dot(r7),v=d3.dot(r7);if(o>=0&&v<=o)return e.copy(c);let u=h*v-o*n;if(u<=0&&h>=0&&o<=0&&h-o>0)return l=h/(h-o),e.copy(a).addScaledVector(v3,l);h7.subVectors(t,i);let g=v3.dot(h7),f=d3.dot(h7);if(f>=0&&g<=f)return e.copy(i);let b=g*n-h*f;if(b<=0&&n>=0&&f<=0)return r=n/(n-f),e.copy(a).addScaledVector(d3,r);let p=o*f-g*v;if(p<=0&&v-o>=0&&g-f>=0)return s9.subVectors(i,c),r=(v-o)/(v-o+(g-f)),e.copy(c).addScaledVector(s9,r);let m=1/(p+b+u);return l=b*m,r=u*m,e.copy(a).addScaledVector(v3,l).addScaledVector(d3,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},I2=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint($0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint($0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=$0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let i=a.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,r=i.count;l<r;l++)t.isMesh===!0?t.getVertexPosition(l,$0):$0.fromBufferAttribute(i,l),$0.applyMatrix4(t.matrixWorld),this.expandByPoint($0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),J4.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),J4.copy(a.boundingBox)),J4.applyMatrix4(t.matrixWorld),this.union(J4)}let c=t.children;for(let i=0,l=c.length;i<l;i++)this.expandByObject(c[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$0),$0.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($3),Q4.subVectors(this.max,$3),f3.subVectors(t.a,$3),z3.subVectors(t.b,$3),M3.subVectors(t.c,$3),R2.subVectors(z3,f3),P2.subVectors(M3,z3),Q2.subVectors(f3,M3);let e=[0,-R2.z,R2.y,0,-P2.z,P2.y,0,-Q2.z,Q2.y,R2.z,0,-R2.x,P2.z,0,-P2.x,Q2.z,0,-Q2.x,-R2.y,R2.x,0,-P2.y,P2.x,0,-Q2.y,Q2.x,0];return!m7(e,f3,z3,M3,Q4)||(e=[1,0,0,0,1,0,0,0,1],!m7(e,f3,z3,M3,Q4))?!1:($4.crossVectors(R2,P2),e=[$4.x,$4.y,$4.z],m7(e,f3,z3,M3,Q4))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(C2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),C2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),C2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),C2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),C2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),C2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),C2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),C2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(C2),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},C2=[new k,new k,new k,new k,new k,new k,new k,new k],$0=new k,J4=new I2,f3=new k,z3=new k,M3=new k,R2=new k,P2=new k,Q2=new k,$3=new k,Q4=new k,$4=new k,$2=new k;function m7(s,t,e,a,c){for(let i=0,l=s.length-3;i<=l;i+=3){$2.fromArray(s,i);let r=c.x*Math.abs($2.x)+c.y*Math.abs($2.y)+c.z*Math.abs($2.z),h=t.dot($2),n=e.dot($2),o=a.dot($2);if(Math.max(-Math.max(h,n,o),Math.min(h,n,o))>r)return!1}return!0}var g0=new k,t5=new P1,He=0,N0=class extends m2{constructor(t,e,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:He++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=t8,this.updateRanges=[],this.gpuType=c2,this.version=0,this._normalizationScale=t!==void 0?G6(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let c=0,i=this.itemSize;c<i;c++)this.array[t+c]=e.array[a+c];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)t5.fromBufferAttribute(this,e),t5.applyMatrix3(t),this.setXY(e,t5.x,t5.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)g0.fromBufferAttribute(this,e),g0.applyMatrix3(t),this.setXYZ(e,g0.x,g0.y,g0.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)g0.fromBufferAttribute(this,e),g0.applyMatrix4(t),this.setXYZ(e,g0.x,g0.y,g0.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)g0.fromBufferAttribute(this,e),g0.applyNormalMatrix(t),this.setXYZ(e,g0.x,g0.y,g0.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)g0.fromBufferAttribute(this,e),g0.transformDirection(t),this.setXYZ(e,g0.x,g0.y,g0.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,c){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=c,this}setXYZW(t,e,a,c,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=c,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c8(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):i8(t,this.array)}};var d4=class extends N0{constructor(t,e,a){super(new Uint16Array(t),e,a)}};var f4=class extends N0{constructor(t,e,a){super(new Uint32Array(t),e,a)}};var d0=class extends N0{constructor(t,e,a){super(new Float32Array(t),e,a)}},Ve=new I2,t4=new k,p7=new k,N2=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):Ve.setFromPoints(t).getCenter(a);let c=0;for(let i=0,l=t.length;i<l;i++)c=Math.max(c,a.distanceToSquared(t[i]));return this.radius=Math.sqrt(c),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;t4.subVectors(t,this.center);let e=t4.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),c=(a-this.radius)*.5;this.center.addScaledVector(t4,c/a),this.radius+=c}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(p7.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(t4.copy(t.center).add(p7)),this.expandByPoint(t4.copy(t.center).sub(p7))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ee=0,j0=new e0,g7=new F0,b3=new k,G0=new I2,e4=new I2,w0=new k,A0=class s extends m2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ee++}),this.uuid=j2(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ae(t)?f4:d4)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let i=new Z1().getNormalMatrix(t);a.applyNormalMatrix(i),a.needsUpdate=!0}let c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(t),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return j0.makeRotationFromQuaternion(t),this.applyMatrix4(j0),this}rotateX(t){return j0.makeRotationX(t),this.applyMatrix4(j0),this}rotateY(t){return j0.makeRotationY(t),this.applyMatrix4(j0),this}rotateZ(t){return j0.makeRotationZ(t),this.applyMatrix4(j0),this}translate(t,e,a){return j0.makeTranslation(t,e,a),this.applyMatrix4(j0),this}scale(t,e,a){return j0.makeScale(t,e,a),this.applyMatrix4(j0),this}lookAt(t){return g7.lookAt(t),g7.updateMatrix(),this.applyMatrix4(g7.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(b3).negate(),this.translate(b3.x,b3.y,b3.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let a=[];for(let c=0,i=t.length;c<i;c++){let l=t[c];a.push(l.x,l.y,l.z||0)}this.setAttribute("position",new d0(a,3))}else{let a=Math.min(t.length,e.count);for(let c=0;c<a;c++){let i=t[c];e.setXYZ(c,i.x,i.y,i.z||0)}t.length>e.count&&V1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new I2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){T1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let i=e[a];G0.setFromBufferAttribute(i),this.morphTargetsRelative?(w0.addVectors(this.boundingBox.min,G0.min),this.boundingBox.expandByPoint(w0),w0.addVectors(this.boundingBox.max,G0.max),this.boundingBox.expandByPoint(w0)):(this.boundingBox.expandByPoint(G0.min),this.boundingBox.expandByPoint(G0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&T1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new N2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){T1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let a=this.boundingSphere.center;if(G0.setFromBufferAttribute(t),e)for(let i=0,l=e.length;i<l;i++){let r=e[i];e4.setFromBufferAttribute(r),this.morphTargetsRelative?(w0.addVectors(G0.min,e4.min),G0.expandByPoint(w0),w0.addVectors(G0.max,e4.max),G0.expandByPoint(w0)):(G0.expandByPoint(e4.min),G0.expandByPoint(e4.max))}G0.getCenter(a);let c=0;for(let i=0,l=t.count;i<l;i++)w0.fromBufferAttribute(t,i),c=Math.max(c,a.distanceToSquared(w0));if(e)for(let i=0,l=e.length;i<l;i++){let r=e[i],h=this.morphTargetsRelative;for(let n=0,o=r.count;n<o;n++)w0.fromBufferAttribute(r,n),h&&(b3.fromBufferAttribute(t,n),w0.add(b3)),c=Math.max(c,a.distanceToSquared(w0))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&T1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){T1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=e.position,c=e.normal,i=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==a.count)&&(l=new N0(new Float32Array(4*a.count),4),this.setAttribute("tangent",l));let r=[],h=[],n=new Uint8Array(a.count);for(let P=0;P<a.count;P++)r[P]=new k,h[P]=new k;let o=new k,v=new k,u=new k,g=new P1,f=new P1,b=new P1,p=new k,m=new k;function x(P,E,F){n[P]=n[E]=n[F]=1,o.fromBufferAttribute(a,P),v.fromBufferAttribute(a,E),u.fromBufferAttribute(a,F),g.fromBufferAttribute(i,P),f.fromBufferAttribute(i,E),b.fromBufferAttribute(i,F),v.sub(o),u.sub(o),f.sub(g),b.sub(g);let B=1/(f.x*b.y-b.x*f.y);isFinite(B)&&(p.copy(v).multiplyScalar(b.y).addScaledVector(u,-f.y).multiplyScalar(B),m.copy(u).multiplyScalar(f.x).addScaledVector(v,-b.x).multiplyScalar(B),r[P].add(p),r[E].add(p),r[F].add(p),h[P].add(m),h[E].add(m),h[F].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,E=S.length;P<E;++P){let F=S[P],B=F.start,q=F.count;for(let V=B,O=B+q;V<O;V+=3)x(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new k,L=new k,A=new k,d=new k;function w(P){A.fromBufferAttribute(c,P),d.copy(A);let E=r[P];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),L.crossVectors(d,E);let B=L.dot(h[P])<0?-1:1;l.setXYZW(P,y.x,y.y,y.z,B)}for(let P=0,E=a.count;P<E;++P)n[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==e.count)a=new N0(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let u=0,g=a.count;u<g;u++)a.setXYZ(u,0,0,0);let c=new k,i=new k,l=new k,r=new k,h=new k,n=new k,o=new k,v=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let f=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);c.fromBufferAttribute(e,f),i.fromBufferAttribute(e,b),l.fromBufferAttribute(e,p),o.subVectors(l,i),v.subVectors(c,i),o.cross(v),r.fromBufferAttribute(a,f),h.fromBufferAttribute(a,b),n.fromBufferAttribute(a,p),r.add(o),h.add(o),n.add(o),a.setXYZ(f,r.x,r.y,r.z),a.setXYZ(b,h.x,h.y,h.z),a.setXYZ(p,n.x,n.y,n.z)}else for(let u=0,g=e.count;u<g;u+=3)c.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),l.fromBufferAttribute(e,u+2),o.subVectors(l,i),v.subVectors(c,i),o.cross(v),a.setXYZ(u+0,o.x,o.y,o.z),a.setXYZ(u+1,o.x,o.y,o.z),a.setXYZ(u+2,o.x,o.y,o.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)w0.fromBufferAttribute(t,e),w0.normalize(),t.setXYZ(e,w0.x,w0.y,w0.z)}toNonIndexed(){function t(r,h){let n=r.array,o=r.itemSize,v=r.normalized,u=new n.constructor(h.length*o),g=0,f=0;for(let b=0,p=h.length;b<p;b++){r.isInterleavedBufferAttribute?g=h[b]*r.data.stride+r.offset:g=h[b]*o;for(let m=0;m<o;m++)u[f++]=n[g++]}return new N0(u,o,v)}if(this.index===null)return V1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,a=this.index.array,c=this.attributes;for(let r in c){let h=c[r],n=t(h,a);e.setAttribute(r,n)}let i=this.morphAttributes;for(let r in i){let h=[],n=i[r];for(let o=0,v=n.length;o<v;o++){let u=n[o],g=t(u,a);h.push(g)}e.morphAttributes[r]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let r=0,h=l.length;r<h;r++){let n=l[r];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let n in h)h[n]!==void 0&&(t[n]=h[n]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let a=this.attributes;for(let h in a){let n=a[h];t.data.attributes[h]=n.toJSON(t.data)}let c={},i=!1;for(let h in this.morphAttributes){let n=this.morphAttributes[h],o=[];for(let v=0,u=n.length;v<u;v++){let g=n[v];o.push(g.toJSON(t.data))}o.length>0&&(c[h]=o,i=!0)}i&&(t.data.morphAttributes=c,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let c=t.attributes;for(let n in c){let o=c[n];this.setAttribute(n,o.clone(e))}let i=t.morphAttributes;for(let n in i){let o=[],v=i[n];for(let u=0,g=v.length;u<g;u++)o.push(v[u].clone(e));this.morphAttributes[n]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let n=0,o=l.length;n<o;n++){let v=l[n];this.addGroup(v.start,v.count,v.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},D5=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=t8,this.updateRanges=[],this.version=0,this.uuid=j2()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,a){t*=this.stride,a*=e.stride;for(let c=0,i=this.stride;c<i;c++)this.array[t+c]=e.array[a+c];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=c9(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let a=new this.array.constructor(t.arrayBuffers[e]),c=new this.constructor(a,this.stride);return c.setUsage(this.usage),c}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=c9(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function c9(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=j2()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var D0=new k,z4=class s{constructor(t,e,a,c=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=a,this.normalized=c,this._normalizationScale=t!==void 0?G6(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,a=this.data.count;e<a;e++)D0.fromBufferAttribute(this,e),D0.applyMatrix4(t),this.setXYZ(e,D0.x,D0.y,D0.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)D0.fromBufferAttribute(this,e),D0.applyNormalMatrix(t),this.setXYZ(e,D0.x,D0.y,D0.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)D0.fromBufferAttribute(this,e),D0.transformDirection(t),this.setXYZ(e,D0.x,D0.y,D0.z);return this}getComponent(t,e){let a=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+e]=a,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=a,this}setXYZ(t,e,a,c){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=c,this}setXYZW(t,e,a,c,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=a,this.data.array[t+2]=c,this.data.array[t+3]=i,this}clone(t){if(t===void 0){p4("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let c=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[c+i])}return new N0(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){p4("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let a=0;a<this.count;a++){let c=a*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[c+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):c8(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):i8(t,this.data.array)}},v7=new k,Te=new k,Fe=new Z1,t2=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,c){return this.normal.set(t,e,a),this.constant=c,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let c=v7.subVectors(a,e).cross(Te.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(c,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,a=!0){let c=t.delta(v7),i=this.normal.dot(c);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/i;return a===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(c,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||Fe.getNormalMatrix(t),c=this.coplanarPoint(v7).applyMatrix4(t),i=this.normal.applyMatrix3(a).normalize();return this.constant=-c.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ke=0,a2=class extends m2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ke++}),this.uuid=j2(),this.name="",this.type="Material",this.blending=q3,this.side=W2,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=k7,this.blendDst=Z7,this.blendEquation=r3,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N1(0,0,0),this.blendAlpha=0,this.depthFunc=H3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K9,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=w5,this.stencilZFail=w5,this.stencilZPass=w5,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){V1(`Material: parameter '${e}' has value of undefined.`);continue}let c=this[e];if(c===void 0){V1(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(a):c&&c.isVector2&&a&&a.isVector2||c&&c.isEuler&&a&&a.isEuler||c&&c.isVector3&&a&&a.isVector3?c.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function c(i){let l=[];for(let r in i){let h=i[r];delete h.metadata,l.push(h)}return l}if(e){let i=c(t.textures),l=c(t.images);i.length>0&&(a.textures=i),l.length>0&&(a.images=l)}return a}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new N1().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new t2().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new P1().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P1().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let c=e.length;a=new Array(c);for(let i=0;i!==c;++i)a[i]=e[i].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},D3=class extends a2{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new N1(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},x3,a4=new k,w3=new k,C3=new k,y3=new P1,s4=new P1,rt=new e0,e5=new k,c4=new k,a5=new k,i9=new P1,d7=new P1,l9=new P1,R3=class extends F0{constructor(t=new D3){if(super(),this.isSprite=!0,this.type="Sprite",x3===void 0){x3=new A0;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new D5(e,5);x3.setIndex([0,1,2,0,2,3]),x3.setAttribute("position",new z4(a,3,0,!1)),x3.setAttribute("uv",new z4(a,2,3,!1))}this.geometry=x3,this.material=t,this.center=new P1(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&T1('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),w3.setFromMatrixScale(this.matrixWorld),rt.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),C3.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&w3.multiplyScalar(-C3.z);let a=this.material.rotation,c,i;a!==0&&(i=Math.cos(a),c=Math.sin(a));let l=this.center;s5(e5.set(-.5,-.5,0),C3,l,w3,c,i),s5(c4.set(.5,-.5,0),C3,l,w3,c,i),s5(a5.set(.5,.5,0),C3,l,w3,c,i),i9.set(0,0),d7.set(1,0),l9.set(1,1);let r=t.ray.intersectTriangle(e5,c4,a5,!1,a4);if(r===null&&(s5(c4.set(-.5,.5,0),C3,l,w3,c,i),d7.set(0,1),r=t.ray.intersectTriangle(e5,a5,c4,!1,a4),r===null))return;let h=t.ray.origin.distanceTo(a4);h<t.near||h>t.far||e.push({distance:h,point:a4.clone(),uv:A2.getInterpolation(a4,e5,c4,a5,i9,d7,l9,new P1),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function s5(s,t,e,a,c,i){y3.subVectors(s,e).addScalar(.5).multiply(a),c!==void 0?(s4.x=i*y3.x-c*y3.y,s4.y=c*y3.x+i*y3.y):s4.copy(y3),s.copy(t),s.x+=s4.x,s.y+=s4.y,s.applyMatrix4(rt)}var y2=new k,f7=new k,c5=new k,i5=new k,a3=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,y2)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=y2.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(y2.copy(this.origin).addScaledVector(this.direction,e),y2.distanceToSquared(t))}distanceSqToSegment(t,e,a,c){f7.copy(t).add(e).multiplyScalar(.5),c5.copy(e).sub(t).normalize(),i5.copy(this.origin).sub(f7);let i=t.distanceTo(e)*.5,l=-this.direction.dot(c5),r=i5.dot(this.direction),h=-i5.dot(c5),n=i5.lengthSq(),o=Math.abs(1-l*l),v,u,g,f;if(o>0)if(v=l*h-r,u=l*r-h,f=i*o,v>=0)if(u>=-f)if(u<=f){let b=1/o;v*=b,u*=b,g=v*(v+l*u+2*r)+u*(l*v+u+2*h)+n}else u=i,v=Math.max(0,-(l*u+r)),g=-v*v+u*(u+2*h)+n;else u=-i,v=Math.max(0,-(l*u+r)),g=-v*v+u*(u+2*h)+n;else u<=-f?(v=Math.max(0,-(-l*i+r)),u=v>0?-i:Math.min(Math.max(-i,-h),i),g=-v*v+u*(u+2*h)+n):u<=f?(v=0,u=Math.min(Math.max(-i,-h),i),g=u*(u+2*h)+n):(v=Math.max(0,-(l*i+r)),u=v>0?i:Math.min(Math.max(-i,-h),i),g=-v*v+u*(u+2*h)+n);else u=l>0?-i:i,v=Math.max(0,-(l*u+r)),g=-v*v+u*(u+2*h)+n;return a&&a.copy(this.origin).addScaledVector(this.direction,v),c&&c.copy(f7).addScaledVector(c5,u),g}intersectSphere(t,e){if(t.radius<0)return null;y2.subVectors(t.center,this.origin);let a=y2.dot(this.direction),c=y2.dot(y2)-a*a,i=t.radius*t.radius;if(c>i)return null;let l=Math.sqrt(i-c),r=a-l,h=a+l;return h<0?null:r<0?this.at(h,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,c,i,l,r,h,n=1/this.direction.x,o=1/this.direction.y,v=1/this.direction.z,u=this.origin;return n>=0?(a=(t.min.x-u.x)*n,c=(t.max.x-u.x)*n):(a=(t.max.x-u.x)*n,c=(t.min.x-u.x)*n),o>=0?(i=(t.min.y-u.y)*o,l=(t.max.y-u.y)*o):(i=(t.max.y-u.y)*o,l=(t.min.y-u.y)*o),a>l||i>c||((i>a||isNaN(a))&&(a=i),(l<c||isNaN(c))&&(c=l),v>=0?(r=(t.min.z-u.z)*v,h=(t.max.z-u.z)*v):(r=(t.max.z-u.z)*v,h=(t.min.z-u.z)*v),a>h||r>c)||((r>a||a!==a)&&(a=r),(h<c||c!==c)&&(c=h),c<0)?null:this.at(a>=0?a:c,e)}intersectsBox(t){return this.intersectBox(t,y2)!==null}intersectTriangle(t,e,a,c,i){let l=this.origin,r=this.direction,h=r.x,n=r.y,o=r.z,v=t.x-l.x,u=t.y-l.y,g=t.z-l.z,f=e.x-l.x,b=e.y-l.y,p=e.z-l.z,m=a.x-l.x,x=a.y-l.y,S=a.z-l.z,y=Math.abs(h),L=Math.abs(n),A=Math.abs(o),d,w,P,E,F,B,q,V,O,j,N,e1;if(y>=L&&y>=A?(P=h,B=v,O=f,e1=m,h>=0?(d=n,w=o,E=u,F=g,q=b,V=p,j=x,N=S):(d=o,w=n,E=g,F=u,q=p,V=b,j=S,N=x)):L>=A?(P=n,B=u,O=b,e1=x,n>=0?(d=o,w=h,E=g,F=v,q=p,V=f,j=S,N=m):(d=h,w=o,E=v,F=g,q=f,V=p,j=m,N=S)):(P=o,B=g,O=p,e1=S,o>=0?(d=h,w=n,E=v,F=u,q=f,V=b,j=m,N=x):(d=n,w=h,E=u,F=v,q=b,V=f,j=x,N=m)),P===0)return null;let U=d/P,Q=w/P,t1=1/P,M1=E-U*B,k1=F-Q*B,X=q-U*O,p1=V-Q*O,z1=j-U*e1,L1=N-Q*e1,g1=z1*p1-L1*X,C1=M1*L1-k1*z1,h0=X*k1-p1*M1;if(c){if(g1<0||C1<0||h0<0)return null}else if((g1<0||C1<0||h0<0)&&(g1>0||C1>0||h0>0))return null;let _1=g1+C1+h0;if(_1===0)return null;let Y1=t1*(g1*B+C1*O+h0*e1);return(_1>0?Y1<0:Y1>0)?null:this.at(Y1/_1,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},s3=class extends a2{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new N1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e2,this.combine=D7,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},r9=new e0,t3=new a3,l5=new N2,h9=new k,r5=new k,h5=new k,n5=new k,z7=new k,o5=new k,n9=new k,u5=new k,B0=class extends F0{constructor(t=new A0,e=new s3){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let c=e[a[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=c.length;i<l;i++){let r=c[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(t,e){let a=this.geometry,c=a.attributes.position,i=a.morphAttributes.position,l=a.morphTargetsRelative;e.fromBufferAttribute(c,t);let r=this.morphTargetInfluences;if(i&&r){o5.set(0,0,0);for(let h=0,n=i.length;h<n;h++){let o=r[h],v=i[h];o!==0&&(z7.fromBufferAttribute(v,t),l?o5.addScaledVector(z7,o):o5.addScaledVector(z7.sub(e),o))}e.add(o5)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,c=this.material,i=this.matrixWorld;c!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),l5.copy(a.boundingSphere),l5.applyMatrix4(i),t3.copy(t.ray).recast(t.near),!(l5.containsPoint(t3.origin)===!1&&(t3.intersectSphere(l5,h9)===null||t3.origin.distanceToSquared(h9)>(t.far-t.near)**2))&&(r9.copy(i).invert(),t3.copy(t.ray).applyMatrix4(r9),!(a.boundingBox!==null&&t3.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,t3)))}_computeIntersections(t,e,a){let c,i=this.geometry,l=this.material,r=i.index,h=i.attributes.position,n=i.attributes.uv,o=i.attributes.uv1,v=i.attributes.normal,u=i.groups,g=i.drawRange;if(r!==null)if(Array.isArray(l))for(let f=0,b=u.length;f<b;f++){let p=u[f],m=l[p.materialIndex],x=Math.max(p.start,g.start),S=Math.min(r.count,Math.min(p.start+p.count,g.start+g.count));for(let y=x,L=S;y<L;y+=3){let A=r.getX(y),d=r.getX(y+1),w=r.getX(y+2);c=m5(this,m,t,a,n,o,v,A,d,w),c&&(c.faceIndex=Math.floor(y/3),c.face.materialIndex=p.materialIndex,e.push(c))}}else{let f=Math.max(0,g.start),b=Math.min(r.count,g.start+g.count);for(let p=f,m=b;p<m;p+=3){let x=r.getX(p),S=r.getX(p+1),y=r.getX(p+2);c=m5(this,l,t,a,n,o,v,x,S,y),c&&(c.faceIndex=Math.floor(p/3),e.push(c))}}else if(h!==void 0)if(Array.isArray(l))for(let f=0,b=u.length;f<b;f++){let p=u[f],m=l[p.materialIndex],x=Math.max(p.start,g.start),S=Math.min(h.count,Math.min(p.start+p.count,g.start+g.count));for(let y=x,L=S;y<L;y+=3){let A=y,d=y+1,w=y+2;c=m5(this,m,t,a,n,o,v,A,d,w),c&&(c.faceIndex=Math.floor(y/3),c.face.materialIndex=p.materialIndex,e.push(c))}}else{let f=Math.max(0,g.start),b=Math.min(h.count,g.start+g.count);for(let p=f,m=b;p<m;p+=3){let x=p,S=p+1,y=p+2;c=m5(this,l,t,a,n,o,v,x,S,y),c&&(c.faceIndex=Math.floor(p/3),e.push(c))}}}};function Ze(s,t,e,a,c,i,l,r){let h;if(t.side===I0?h=a.intersectTriangle(l,i,c,!0,r):h=a.intersectTriangle(c,i,l,t.side===W2,r),h===null)return null;u5.copy(r),u5.applyMatrix4(s.matrixWorld);let n=e.ray.origin.distanceTo(u5);return n<e.near||n>e.far?null:{distance:n,point:u5.clone(),object:s}}function m5(s,t,e,a,c,i,l,r,h,n){s.getVertexPosition(r,r5),s.getVertexPosition(h,h5),s.getVertexPosition(n,n5);let o=Ze(s,t,e,a,r5,h5,n5,n9);if(o){let v=new k;A2.getBarycoord(n9,r5,h5,n5,v),c&&(o.uv=A2.getInterpolatedAttribute(c,r,h,n,v,new P1)),i&&(o.uv1=A2.getInterpolatedAttribute(i,r,h,n,v,new P1)),l&&(o.normal=A2.getInterpolatedAttribute(l,r,h,n,v,new k),o.normal.dot(a.direction)>0&&o.normal.multiplyScalar(-1));let u={a:r,b:h,c:n,normal:new k,materialIndex:0};A2.getNormal(r5,h5,n5,u.normal),o.face=u,o.barycoord=v}return o}var R5=class extends P0{constructor(t=null,e=1,a=1,c,i,l,r,h,n=C0,o=C0,v,u){super(null,l,r,h,n,o,c,i,v,u),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var e3=new N2,De=new P1(.5,.5),p5=new k,O2=class{constructor(t=new t2,e=new t2,a=new t2,c=new t2,i=new t2,l=new t2){this.planes=[t,e,a,c,i,l]}set(t,e,a,c,i,l){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(a),r[3].copy(c),r[4].copy(i),r[5].copy(l),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=Y0,a=!1){let c=this.planes,i=t.elements,l=i[0],r=i[1],h=i[2],n=i[3],o=i[4],v=i[5],u=i[6],g=i[7],f=i[8],b=i[9],p=i[10],m=i[11],x=i[12],S=i[13],y=i[14],L=i[15];if(c[0].setComponents(n-l,g-o,m-f,L-x).normalize(),c[1].setComponents(n+l,g+o,m+f,L+x).normalize(),c[2].setComponents(n+r,g+v,m+b,L+S).normalize(),c[3].setComponents(n-r,g-v,m-b,L-S).normalize(),a)c[4].setComponents(h,u,p,y).normalize(),c[5].setComponents(n-h,g-u,m-p,L-y).normalize();else if(c[4].setComponents(n-h,g-u,m-p,L-y).normalize(),e===Y0)c[5].setComponents(n+h,g+u,m+p,L+y).normalize();else if(e===V3)c[5].setComponents(h,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),e3.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),e3.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(e3)}intersectsSprite(t){e3.center.set(0,0,0);let e=De.distanceTo(t.center);return e3.radius=.7071067811865476+e,e3.applyMatrix4(t.matrixWorld),this.intersectsSphere(e3)}intersectsSphere(t){let e=this.planes,a=t.center,c=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(a)<c)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let c=e[a];if(p5.x=c.normal.x>0?t.max.x:t.min.x,p5.y=c.normal.y>0?t.max.y:t.min.y,p5.z=c.normal.z>0?t.max.z:t.min.z,c.distanceToPoint(p5)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},o9=new e0,P5=class s{constructor(){this.coordinateSystem=Y0,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,a=this._frustums;for(let c=0;c<e.length;c++){let i=e[c];o9.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a[c]===void 0&&(a[c]=new O2),a[c].setFromProjectionMatrix(o9,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,a=t._frustums;for(let c=0;c<t._count;c++)e[c]===void 0&&(e[c]=new O2),e[c].copy(a[c]);return this._count=t._count,this}clone(){return new s().copy(this)}};var c3=class extends a2{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new N1(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},B5=new k,I5=new k,u9=new e0,i4=new a3,g5=new N2,M7=new k,m9=new k,i3=class extends F0{constructor(t=new A0,e=new c3){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[0];for(let c=1,i=e.count;c<i;c++)B5.fromBufferAttribute(e,c-1),I5.fromBufferAttribute(e,c),a[c]=a[c-1],a[c]+=B5.distanceTo(I5);t.setAttribute("lineDistance",new d0(a,1))}else V1("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,c=this.matrixWorld,i=t.params.Line.threshold,l=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),g5.copy(a.boundingSphere),g5.applyMatrix4(c),g5.radius+=i,t.ray.intersectsSphere(g5)===!1)return;u9.copy(c).invert(),i4.copy(t.ray).applyMatrix4(u9);let r=i/((this.scale.x+this.scale.y+this.scale.z)/3),h=r*r,n=this.isLineSegments?2:1,o=a.index,u=a.attributes.position;if(o!==null){let g=Math.max(0,l.start),f=Math.min(o.count,l.start+l.count);for(let b=g,p=f-1;b<p;b+=n){let m=o.getX(b),x=o.getX(b+1),S=v5(this,t,i4,h,m,x,b);S&&e.push(S)}if(this.isLineLoop){let b=o.getX(f-1),p=o.getX(g),m=v5(this,t,i4,h,b,p,f-1);m&&e.push(m)}}else{let g=Math.max(0,l.start),f=Math.min(u.count,l.start+l.count);for(let b=g,p=f-1;b<p;b+=n){let m=v5(this,t,i4,h,b,b+1,b);m&&e.push(m)}if(this.isLineLoop){let b=v5(this,t,i4,h,f-1,g,f-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let c=e[a[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=c.length;i<l;i++){let r=c[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}};function v5(s,t,e,a,c,i,l){let r=s.geometry.attributes.position;if(B5.fromBufferAttribute(r,c),I5.fromBufferAttribute(r,i),e.distanceSqToSegment(B5,I5,M7,m9)>a)return;M7.applyMatrix4(s.matrixWorld);let n=t.ray.origin.distanceTo(M7);if(!(n<t.near||n>t.far))return{distance:n,point:m9.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}var M4=class extends i3{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},P3=class extends a2{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new N1(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},p9=new e0,A7=new a3,d5=new N2,f5=new k,B3=class extends F0{constructor(t=new A0,e=new P3){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,c=this.matrixWorld,i=t.params.Points.threshold,l=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),d5.copy(a.boundingSphere),d5.applyMatrix4(c),d5.radius+=i,t.ray.intersectsSphere(d5)===!1)return;p9.copy(c).invert(),A7.copy(t.ray).applyMatrix4(p9);let r=i/((this.scale.x+this.scale.y+this.scale.z)/3),h=r*r,n=a.index,v=a.attributes.position;if(n!==null){let u=Math.max(0,l.start),g=Math.min(n.count,l.start+l.count);for(let f=u,b=g;f<b;f++){let p=n.getX(f);f5.fromBufferAttribute(v,p),g9(f5,p,h,c,t,e,this)}}else{let u=Math.max(0,l.start),g=Math.min(v.count,l.start+l.count);for(let f=u,b=g;f<b;f++)f5.fromBufferAttribute(v,f),g9(f5,f,h,c,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let c=e[a[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=c.length;i<l;i++){let r=c[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}};function g9(s,t,e,a,c,i,l){let r=A7.distanceSqToPoint(s);if(r<e){let h=new k;A7.closestPointToPoint(s,h),h.applyMatrix4(a);let n=c.ray.origin.distanceTo(h);if(n<c.near||n>c.far)return;i.push({distance:n,distanceToRay:Math.sqrt(r),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}var b4=class extends P0{constructor(t=[],e=h3,a,c,i,l,r,h,n,o){super(t,e,a,c,i,l,r,h,n,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},x4=class extends P0{constructor(t,e,a,c,i,l,r,h,n){super(t,e,a,c,i,l,r,h,n),this.isCanvasTexture=!0,this.needsUpdate=!0}};var H2=class extends P0{constructor(t,e,a=s2,c,i,l,r=C0,h=C0,n,o=_2,v=1){if(o!==_2&&o!==E2)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:v};super(u,c,i,l,r,h,o,a,n),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new F3(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},w4=class extends H2{constructor(t,e=s2,a=h3,c,i,l=C0,r=C0,h,n=_2){let o={width:t,height:t,depth:1},v=[o,o,o,o,o,o];super(t,t,e,a,c,i,l,r,h,n),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},C4=class extends P0{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},I3=class s extends A0{constructor(t=1,e=1,a=1,c=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:c,heightSegments:i,depthSegments:l};let r=this;c=Math.floor(c),i=Math.floor(i),l=Math.floor(l);let h=[],n=[],o=[],v=[],u=0,g=0;f("z","y","x",-1,-1,a,e,t,l,i,0),f("z","y","x",1,-1,a,e,-t,l,i,1),f("x","z","y",1,1,t,a,e,c,l,2),f("x","z","y",1,-1,t,a,-e,c,l,3),f("x","y","z",1,-1,t,e,a,c,i,4),f("x","y","z",-1,-1,t,e,-a,c,i,5),this.setIndex(h),this.setAttribute("position",new d0(n,3)),this.setAttribute("normal",new d0(o,3)),this.setAttribute("uv",new d0(v,2));function f(b,p,m,x,S,y,L,A,d,w,P){let E=y/d,F=L/w,B=y/2,q=L/2,V=A/2,O=d+1,j=w+1,N=0,e1=0,U=new k;for(let Q=0;Q<j;Q++){let t1=Q*F-q;for(let M1=0;M1<O;M1++){let k1=M1*E-B;U[b]=k1*x,U[p]=t1*S,U[m]=V,n.push(U.x,U.y,U.z),U[b]=0,U[p]=0,U[m]=A>0?1:-1,o.push(U.x,U.y,U.z),v.push(M1/d),v.push(1-Q/w),N+=1}}for(let Q=0;Q<w;Q++)for(let t1=0;t1<d;t1++){let M1=u+t1+O*Q,k1=u+t1+O*(Q+1),X=u+(t1+1)+O*(Q+1),p1=u+(t1+1)+O*Q;h.push(M1,k1,p1),h.push(k1,X,p1),e1+=6}r.addGroup(g,e1,P),g+=e1,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var y4=class s extends A0{constructor(t=1,e=1,a=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:c};let i=t/2,l=e/2,r=Math.floor(a),h=Math.floor(c),n=r+1,o=h+1,v=t/r,u=e/h,g=[],f=[],b=[],p=[];for(let m=0;m<o;m++){let x=m*u-l;for(let S=0;S<n;S++){let y=S*v-i;f.push(y,-x,0),b.push(0,0,1),p.push(S/r),p.push(1-m/h)}}for(let m=0;m<h;m++)for(let x=0;x<r;x++){let S=x+n*m,y=x+n*(m+1),L=x+1+n*(m+1),A=x+1+n*m;g.push(S,y,A),g.push(y,L,A)}this.setIndex(g),this.setAttribute("position",new d0(f,3)),this.setAttribute("normal",new d0(b,3)),this.setAttribute("uv",new d0(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var A4=class s extends A0{constructor(t=1,e=32,a=16,c=0,i=Math.PI*2,l=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:a,phiStart:c,phiLength:i,thetaStart:l,thetaLength:r},e=Math.max(3,Math.floor(e)),a=Math.max(2,Math.floor(a));let h=Math.min(l+r,Math.PI),n=0,o=[],v=new k,u=new k,g=[],f=[],b=[],p=[];for(let m=0;m<=a;m++){let x=[],S=m/a,y=l+S*r,L=t*Math.cos(y),A=Math.sqrt(t*t-L*L),d=0;m===0&&l===0?d=.5/e:m===a&&h===Math.PI&&(d=-.5/e);for(let w=0;w<=e;w++){let P=w/e,E=c+P*i;v.x=-A*Math.cos(E),v.y=L,v.z=A*Math.sin(E),f.push(v.x,v.y,v.z),u.copy(v).normalize(),b.push(u.x,u.y,u.z),p.push(P+d,1-S),x.push(n++)}o.push(x)}for(let m=0;m<a;m++)for(let x=0;x<e;x++){let S=o[m][x+1],y=o[m][x],L=o[m+1][x],A=o[m+1][x+1];(m!==0||l>0)&&g.push(S,y,A),(m!==a-1||h<Math.PI)&&g.push(y,L,A)}this.setIndex(g),this.setAttribute("position",new d0(f,3)),this.setAttribute("normal",new d0(b,3)),this.setAttribute("uv",new d0(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var N3=class s extends A0{constructor(t=1,e=.4,a=12,c=48,i=Math.PI*2,l=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:a,tubularSegments:c,arc:i,thetaStart:l,thetaLength:r},a=Math.floor(a),c=Math.floor(c);let h=[],n=[],o=[],v=[],u=new k,g=new k,f=new k;for(let b=0;b<=a;b++){let p=l+b/a*r;for(let m=0;m<=c;m++){let x=m/c*i;g.x=(t+e*Math.cos(p))*Math.cos(x),g.y=(t+e*Math.cos(p))*Math.sin(x),g.z=e*Math.sin(p),n.push(g.x,g.y,g.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(g,u).normalize(),o.push(f.x,f.y,f.z),v.push(m/c),v.push(b/a)}}for(let b=1;b<=a;b++)for(let p=1;p<=c;p++){let m=(c+1)*b+p-1,x=(c+1)*(b-1)+p-1,S=(c+1)*(b-1)+p,y=(c+1)*b+p;h.push(m,x,y),h.push(x,S,y)}this.setIndex(h),this.setAttribute("position",new d0(n,3)),this.setAttribute("normal",new d0(o,3)),this.setAttribute("uv",new d0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function o3(s){let t={};for(let e in s){t[e]={};for(let a in s[e]){let c=s[e][a];if(v9(c))c.isRenderTargetTexture?(V1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=c.clone();else if(Array.isArray(c))if(v9(c[0])){let i=[];for(let l=0,r=c.length;l<r;l++)i[l]=c[l].clone();t[e][a]=i}else t[e][a]=c.slice();else t[e][a]=c}}return t}function k0(s){let t={};for(let e=0;e<s.length;e++){let a=o3(s[e]);for(let c in a)t[c]=a[c]}return t}function v9(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Re(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function r8(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W1.workingColorSpace}var ht={clone:o3,merge:k0},Pe=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Be=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,g2=class extends a2{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pe,this.fragmentShader=Be,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=o3(t.uniforms),this.uniformsGroups=Re(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let c in this.uniforms){let l=this.uniforms[c].value;l&&l.isTexture?e.uniforms[c]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[c]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[c]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[c]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[c]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[c]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[c]={type:"m4",value:l.toArray()}:e.uniforms[c]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let a={};for(let c in this.extensions)this.extensions[c]===!0&&(a[c]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let a in t.uniforms){let c=t.uniforms[a];switch(this.uniforms[a]={},c.type){case"t":this.uniforms[a].value=e[c.value]||null;break;case"c":this.uniforms[a].value=new N1().setHex(c.value);break;case"v2":this.uniforms[a].value=new P1().fromArray(c.value);break;case"v3":this.uniforms[a].value=new k().fromArray(c.value);break;case"v4":this.uniforms[a].value=new n0().fromArray(c.value);break;case"m3":this.uniforms[a].value=new Z1().fromArray(c.value);break;case"m4":this.uniforms[a].value=new e0().fromArray(c.value);break;default:this.uniforms[a].value=c.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},N5=class extends g2{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},L4=class extends a2{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new N1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=U6,this.normalScale=new P1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new e2,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var O5=class extends a2{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j9,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},U5=class extends a2{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function A3(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function z5(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var U2=class{constructor(t,e,a,c){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=c!==void 0?c:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,c=e[a],i=e[a-1];a:{t:{let l;e:{s:if(!(t<c)){for(let r=a+2;;){if(c===void 0){if(t<i)break s;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===r)break;if(i=c,c=e[++a],t<c)break t}l=e.length;break e}if(!(t>=i)){let r=e[1];t<r&&(a=2,i=r);for(let h=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===h)break;if(c=i,i=e[--a-1],t>=i)break t}l=a,a=0;break e}break a}for(;a<l;){let r=a+l>>>1;t<e[r]?l=r:a=r+1}if(c=e[a],i=e[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(c===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,c)}return this.interpolate_(a,i,t,c)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,c=this.valueSize,i=t*c;for(let l=0;l!==c;++l)e[l]=a[i+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},G5=class extends U2{constructor(t,e,a,c){super(t,e,a,c),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:w7,endingEnd:w7}}intervalChanged_(t,e,a){let c=this.parameterPositions,i=t-2,l=t+1,r=c[i],h=c[l];if(r===void 0)switch(this.getSettings_().endingStart){case C7:i=t,r=2*e-a;break;case y7:i=c.length-2,r=e+c[i]-c[i+1];break;default:i=t,r=a}if(h===void 0)switch(this.getSettings_().endingEnd){case C7:l=t,h=2*a-e;break;case y7:l=1,h=a+c[1]-c[0];break;default:l=t-1,h=e}let n=(a-e)*.5,o=this.valueSize;this._weightPrev=n/(e-r),this._weightNext=n/(h-a),this._offsetPrev=i*o,this._offsetNext=l*o}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this._offsetPrev,v=this._offsetNext,u=this._weightPrev,g=this._weightNext,f=(a-e)/(c-e),b=f*f,p=b*f,m=-u*p+2*u*b-u*f,x=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*f+1,S=(-1-g)*p+(1.5+g)*b+.5*f,y=g*p-g*b;for(let L=0;L!==r;++L)i[L]=m*l[o+L]+x*l[n+L]+S*l[h+L]+y*l[v+L];return i}},q5=class extends U2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=(a-e)/(c-e),v=1-o;for(let u=0;u!==r;++u)i[u]=l[n+u]*v+l[h+u]*o;return i}},W5=class extends U2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t){return this.copySampleValue_(t-1)}},X5=class extends U2{interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this.inTangents,v=this.outTangents;if(!o||!v){let f=(a-e)/(c-e),b=1-f;for(let p=0;p!==r;++p)i[p]=l[n+p]*b+l[h+p]*f;return i}let u=r*2,g=t-1;for(let f=0;f!==r;++f){let b=l[n+f],p=l[h+f],m=g*u+f*2,x=v[m],S=v[m+1],y=t*u+f*2,L=o[y],A=o[y+1],d=Ne(a,e,x,L,c);i[f]=nt(d,b,S,A,p)}return i}};function nt(s,t,e,a,c){let i=1-s;return i*i*i*t+3*i*i*s*e+3*i*s*s*a+s*s*s*c}function Ie(s,t,e,a,c){let i=1-s;return 3*i*i*(e-t)+6*i*s*(a-e)+3*s*s*(c-a)}function Ne(s,t,e,a,c){let i=(s-t)/(c-t);for(let l=0;l<8;l++){let r=nt(i,t,e,a,c)-s;if(Math.abs(r)<1e-10)break;let h=Ie(i,t,e,a,c);if(Math.abs(h)<1e-10)break;i=Math.max(0,Math.min(1,i-r/h))}return i}var W0=class{constructor(t,e,a,c){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=A3(e,this.TimeBufferType),this.values=A3(a,this.ValueBufferType),this.setInterpolation(c||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:A3(t.times,Array),values:A3(t.values,Array)};let c=t.getInterpolation();c!==t.DefaultInterpolation&&(a.interpolation=c),z5(t.settings)&&(a.settings={inTangents:A3(t.settings.inTangents,Array),outTangents:A3(t.settings.outTangents,Array)})}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new W5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new q5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new G5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new X5(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case n4:e=this.InterpolantFactoryMethodDiscrete;break;case T5:e=this.InterpolantFactoryMethodLinear;break;case x5:e=this.InterpolantFactoryMethodSmooth;break;case x7:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return V1("KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return n4;case this.InterpolantFactoryMethodLinear:return T5;case this.InterpolantFactoryMethodSmooth:return x5;case this.InterpolantFactoryMethodBezier:return x7}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,c=e.length;a!==c;++a)e[a]+=t;z5(this.settings)&&(d9(this.settings.inTangents,t),d9(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,c=e.length;a!==c;++a)e[a]*=t;z5(this.settings)&&(f9(this.settings.inTangents,t),f9(this.settings.outTangents,t))}return this}trim(t,e){let a=this.times,c=a.length,i=0,l=c-1;for(;i!==c&&a[i]<t;)++i;for(;l!==-1&&a[l]>e;)--l;if(++l,i!==0||l!==c){i>=l&&(l=Math.max(l,1),i=l-1);let r=this.getValueSize();this.times=a.slice(i,l),this.values=this.values.slice(i*r,l*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(T1("KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,c=this.values,i=a.length;i===0&&(T1("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let r=0;r!==i;r++){let h=a[r];if(typeof h=="number"&&isNaN(h)){T1("KeyframeTrack: Time is not a valid number.",this,r,h),t=!1;break}if(l!==null&&l>h){T1("KeyframeTrack: Out of order keys.",this,r,h,l),t=!1;break}l=h}if(c!==void 0&&se(c))for(let r=0,h=c.length;r!==h;++r){let n=c[r];if(isNaN(n)){T1("KeyframeTrack: Value is not a valid number.",this,r,n),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),c=this.getInterpolation()===x5,i=t.length-1,l=1;for(let r=1;r<i;++r){let h=!1,n=t[r],o=t[r+1];if(n!==o&&(r!==1||n!==t[0]))if(c)h=!0;else{let v=r*a,u=v-a,g=v+a;for(let f=0;f!==a;++f){let b=e[v+f];if(b!==e[u+f]||b!==e[g+f]){h=!0;break}}}if(h){if(r!==l){t[l]=t[r];let v=r*a,u=l*a;for(let g=0;g!==a;++g)e[u+g]=e[v+g]}++l}}if(i>0){t[l]=t[i];for(let r=i*a,h=l*a,n=0;n!==a;++n)e[h+n]=e[r+n];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,c=new a(this.name,t,e);return c.createInterpolant=this.createInterpolant,z5(this.settings)&&(c.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),c}};function d9(s,t){for(let e=0,a=s.length;e!==a;e+=2)s[e]+=t}function f9(s,t){for(let e=0,a=s.length;e!==a;e+=2)s[e]*=t}W0.prototype.ValueTypeName="";W0.prototype.TimeBufferType=Float32Array;W0.prototype.ValueBufferType=Float32Array;W0.prototype.DefaultInterpolation=T5;var G2=class extends W0{constructor(t,e,a){super(t,e,a)}};G2.prototype.ValueTypeName="bool";G2.prototype.ValueBufferType=Array;G2.prototype.DefaultInterpolation=n4;G2.prototype.InterpolantFactoryMethodLinear=void 0;G2.prototype.InterpolantFactoryMethodSmooth=void 0;var j5=class extends W0{constructor(t,e,a,c){super(t,e,a,c)}};j5.prototype.ValueTypeName="color";var Y5=class extends W0{constructor(t,e,a,c){super(t,e,a,c)}};Y5.prototype.ValueTypeName="number";var K5=class extends U2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=(a-e)/(c-e),n=t*r;for(let o=n+r;n!==o;n+=4)p2.slerpFlat(i,0,l,n-r,l,n,h);return i}},S4=class extends W0{constructor(t,e,a,c){super(t,e,a,c)}InterpolantFactoryMethodLinear(t){return new K5(this.times,this.values,this.getValueSize(),t)}};S4.prototype.ValueTypeName="quaternion";S4.prototype.InterpolantFactoryMethodSmooth=void 0;var q2=class extends W0{constructor(t,e,a){super(t,e,a)}};q2.prototype.ValueTypeName="string";q2.prototype.ValueBufferType=Array;q2.prototype.DefaultInterpolation=n4;q2.prototype.InterpolantFactoryMethodLinear=void 0;q2.prototype.InterpolantFactoryMethodSmooth=void 0;var J5=class extends W0{constructor(t,e,a,c){super(t,e,a,c)}};J5.prototype.ValueTypeName="vector";var Q5=class{constructor(t,e,a){let c=this,i=!1,l=0,r=0,h,n=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this._abortController=null,this.itemStart=function(o){r++,i===!1&&c.onStart!==void 0&&c.onStart(o,l,r),i=!0},this.itemEnd=function(o){l++,c.onProgress!==void 0&&c.onProgress(o,l,r),l===r&&(i=!1,c.onLoad!==void 0&&c.onLoad())},this.itemError=function(o){c.onError!==void 0&&c.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),h?h(o):o},this.setURLModifier=function(o){return h=o,this},this.addHandler=function(o,v){return n.push(o,v),this},this.removeHandler=function(o){let v=n.indexOf(o);return v!==-1&&n.splice(v,2),this},this.getHandler=function(o){for(let v=0,u=n.length;v<u;v+=2){let g=n[v],f=n[v+1];if(g.global&&(g.lastIndex=0),g.test(o))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ot=new Q5,$5=class{constructor(t){this.manager=t!==void 0?t:ot,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let a=this;return new Promise(function(c,i){a.load(t,c,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$5.DEFAULT_MATERIAL_NAME="__DEFAULT";var _4=class extends F0{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new N1(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var b7=new e0,z9=new k,M9=new k,t6=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P1(512,512),this.mapType=O0,this.map=null,this.mapPass=null,this.matrix=new e0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new O2,this._frameExtents=new P1(1,1),this._viewportCount=1,this._viewports=[new n0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;z9.setFromMatrixPosition(t.matrixWorld),e.position.copy(z9),M9.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M9),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,a,c){b7.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.setFromProjectionMatrix(b7,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,l=c?c.z/i.x:1,r=c?c.w/i.y:1,h=c?c.x/i.x:0,n=c?c.y/i.y:0;t.coordinateSystem===V3||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*r,0,.5*r+n,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*r,0,.5*r+n,0,0,.5,.5,0,0,0,1),e.multiply(b7)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},M5=new k,b5=new p2,o2=new k,H4=class extends F0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new e0,this.projectionMatrix=new e0,this.projectionMatrixInverse=new e0,this.coordinateSystem=Y0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(M5,b5,o2),o2.x===1&&o2.y===1&&o2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(M5,b5,o2.set(1,1,1)).invert()}updateWorldMatrix(t,e,a=!1){super.updateWorldMatrix(t,e,a),this.matrixWorld.decompose(M5,b5,o2),o2.x===1&&o2.y===1&&o2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(M5,b5,o2.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},B2=new k,b9=new P1,x9=new P1,T0=class extends H4{constructor(t=50,e=1,a=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=c,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=T3*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(r4*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return T3*2*Math.atan(Math.tan(r4*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){B2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(B2.x,B2.y).multiplyScalar(-t/B2.z),B2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(B2.x,B2.y).multiplyScalar(-t/B2.z)}getViewSize(t,e){return this.getViewBounds(t,b9,x9),e.subVectors(x9,b9)}setViewOffset(t,e,a,c,i,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=c,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(r4*.5*this.fov)/this.zoom,a=2*e,c=this.aspect*a,i=-.5*c,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,n=l.fullHeight;i+=l.offsetX*c/h,e-=l.offsetY*a/n,c*=l.width/h,a*=l.height/n}let r=this.filmOffset;r!==0&&(i+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+c,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var L7=class extends t6{constructor(){super(new T0(90,1,.5,500)),this.isPointLightShadow=!0}},O3=class extends _4{constructor(t,e,a=0,c=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=c,this.shadow=new L7}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},e6=class extends H4{constructor(t=-1,e=1,a=1,c=-1,i=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=c,this.near=i,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,c,i,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=c,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,c=(this.top+this.bottom)/2,i=a-t,l=a+t,r=c+e,h=c-e;if(this.view!==null&&this.view.enabled){let n=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=n*this.view.offsetX,l=i+n*this.view.width,r-=o*this.view.offsetY,h=r-o*this.view.height}this.projectionMatrix.makeOrthographic(i,l,r,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var V4=class extends _4{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var L3=-90,S3=1,U3=class extends F0{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let c=new T0(L3,S3,t,e);c.layers=this.layers,this.add(c);let i=new T0(L3,S3,t,e);i.layers=this.layers,this.add(i);let l=new T0(L3,S3,t,e);l.layers=this.layers,this.add(l);let r=new T0(L3,S3,t,e);r.layers=this.layers,this.add(r);let h=new T0(L3,S3,t,e);h.layers=this.layers,this.add(h);let n=new T0(L3,S3,t,e);n.layers=this.layers,this.add(n)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[a,c,i,l,r,h]=e;for(let n of e)this.remove(n);if(t===Y0)a.up.set(0,1,0),a.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===V3)a.up.set(0,-1,0),a.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let n of e)this.add(n),n.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:c}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,l,r,h,n,o]=this.children,v=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let b=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(a,0,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(a,1,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(a,2,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(a,3,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(a,4,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),a.texture.mipmapsAutoUpdate=b,t.setRenderTarget(a,5,c),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(v,u,g),t.xr.enabled=f,a.texture.needsPMREMUpdate=!0}},a6=class extends T0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var h8="\\[\\]\\.:\\/",Oe=new RegExp("["+h8+"]","g"),n8="[^"+h8+"]",Ue="[^"+h8.replace("\\.","")+"]",Ge=/((?:WC+[\/:])*)/.source.replace("WC",n8),qe=/(WCOD+)?/.source.replace("WCOD",Ue),We=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",n8),Xe=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",n8),je=new RegExp("^"+Ge+qe+We+Xe+"$"),Ye=["material","materials","bones","map"],S7=class{constructor(t,e,a){let c=a||r0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,c)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,c=this._bindings[a];c!==void 0&&c.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let c=this._targetGroup.nCachedObjects_,i=a.length;c!==i;++c)a[c].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},r0=class s{constructor(t,e,a){this.path=e,this.parsedPath=a||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,a){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,a):new s(t,e,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Oe,"")}static parseTrackName(t){let e=je.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},c=a.nodeName&&a.nodeName.lastIndexOf(".");if(c!==void 0&&c!==-1){let i=a.nodeName.substring(c+1);Ye.indexOf(i)!==-1&&(a.nodeName=a.nodeName.substring(0,c),a.objectName=i)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(e);if(a!==void 0)return a}if(t.children){let a=function(i){for(let l=0;l<i.length;l++){let r=i[l];if(r.name===e||r.uuid===e)return r;let h=a(r.children);if(h)return h}return null},c=a(t.children);if(c)return c}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)t[e++]=a[c]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,a=e.objectName,c=e.propertyName,i=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V1("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let n=e.objectIndex;switch(a){case"materials":if(!t.material){T1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){T1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){T1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===n){n=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){T1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){T1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){T1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(n!==void 0){if(t[n]===void 0){T1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[n]}}let l=t[c];if(l===void 0){let n=e.nodeName;T1("PropertyBinding: Trying to update property for track: "+n+"."+c+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(i!==void 0){if(c==="morphTargetInfluences"){if(!t.geometry){T1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){T1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=c;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};r0.Composite=S7;r0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};r0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};r0.prototype.GetterByBindingType=[r0.prototype._getValue_direct,r0.prototype._getValue_array,r0.prototype._getValue_arrayElement,r0.prototype._getValue_toArray];r0.prototype.SetterByBindingTypeAndVersioning=[[r0.prototype._setValue_direct,r0.prototype._setValue_direct_setNeedsUpdate,r0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_array,r0.prototype._setValue_array_setNeedsUpdate,r0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_arrayElement,r0.prototype._setValue_arrayElement_setNeedsUpdate,r0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_fromArray,r0.prototype._setValue_fromArray_setNeedsUpdate,r0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wl=new Float32Array(1);var w9=new e0,E4=class{constructor(t,e,a=0,c=1/0){this.ray=new a3(t,e),this.near=a,this.far=c,this.camera=null,this.layers=new k3,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):T1("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return w9.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(w9),this}intersectObject(t,e=!0,a=[]){return _7(t,this,a,e),a.sort(C9),a}intersectObjects(t,e=!0,a=[]){for(let c=0,i=t.length;c<i;c++)_7(t[c],this,a,e);return a.sort(C9),a}};function C9(s,t){return s.distance-t.distance}function _7(s,t,e,a){let c=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(c=!1),c===!0&&a===!0){let i=s.children;for(let l=0,r=i.length;l<r;l++)_7(i[l],t,e,!0)}}var v8=class v8{constructor(t,e,a,c){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,a,c)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let a=0;a<4;a++)this.elements[a]=t[a+e];return this}set(t,e,a,c){let i=this.elements;return i[0]=t,i[2]=e,i[1]=a,i[3]=c,this}};v8.prototype.isMatrix2=!0;var H7=v8;function o8(s,t,e,a){let c=Ke(a);switch(e){case j7:return s*t;case K7:return s*t/c.components*c.byteLength;case o6:return s*t/c.components*c.byteLength;case X2:return s*t*2/c.components*c.byteLength;case u6:return s*t*2/c.components*c.byteLength;case Y7:return s*t*3/c.components*c.byteLength;case l2:return s*t*4/c.components*c.byteLength;case m6:return s*t*4/c.components*c.byteLength;case Z4:case D4:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case R4:case P4:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case g6:case d6:return Math.max(s,16)*Math.max(t,8)/4;case p6:case v6:return Math.max(s,8)*Math.max(t,8)/2;case f6:case z6:case b6:case x6:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case M6:case B4:case w6:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case C6:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case y6:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case A6:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case L6:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case S6:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _6:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case H6:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case V6:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case E6:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case T6:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case F6:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case k6:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Z6:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case D6:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case R6:case P6:case B6:return Math.ceil(s/4)*Math.ceil(t/4)*16;case I6:case N6:return Math.ceil(s/4)*Math.ceil(t/4)*8;case I4:case O6:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ke(s){switch(s){case O0:case G7:return{byteLength:1,components:1};case X3:case q7:case i2:return{byteLength:2,components:1};case h6:case n6:return{byteLength:2,components:4};case s2:case r6:case c2:return{byteLength:4,components:1};case W7:case X7:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?V1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tt(){let s=null,t=!1,e=null,a=null;function c(i,l){a=s.requestAnimationFrame(c),e(i,l)}return{start:function(){t!==!0&&e!==null&&s!==null&&(a=s.requestAnimationFrame(c),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){s=i}}}function Qe(s){let t=new WeakMap;function e(r,h){let n=r.array,o=r.usage,v=n.byteLength,u=s.createBuffer();s.bindBuffer(h,u),s.bufferData(h,n,o),r.onUploadCallback();let g;if(n instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&n instanceof Float16Array)g=s.HALF_FLOAT;else if(n instanceof Uint16Array)r.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(n instanceof Int16Array)g=s.SHORT;else if(n instanceof Uint32Array)g=s.UNSIGNED_INT;else if(n instanceof Int32Array)g=s.INT;else if(n instanceof Int8Array)g=s.BYTE;else if(n instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(n instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+n);return{buffer:u,type:g,bytesPerElement:n.BYTES_PER_ELEMENT,version:r.version,size:v}}function a(r,h,n){let o=h.array,v=h.updateRanges;if(s.bindBuffer(n,r),v.length===0)s.bufferSubData(n,0,o);else{v.sort((g,f)=>g.start-f.start);let u=0;for(let g=1;g<v.length;g++){let f=v[u],b=v[g];b.start<=f.start+f.count+1?f.count=Math.max(f.count,b.start+b.count-f.start):(++u,v[u]=b)}v.length=u+1;for(let g=0,f=v.length;g<f;g++){let b=v[g];s.bufferSubData(n,b.start*o.BYTES_PER_ELEMENT,o,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function c(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);let h=t.get(r);h&&(s.deleteBuffer(h.buffer),t.delete(r))}function l(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let o=t.get(r);(!o||o.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,e(r,h));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(n.buffer,r,h),n.version=r.version}}return{get:c,remove:i,update:l}}var $e=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ta=`#ifdef USE_ALPHAHASH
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
#endif`,ea=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aa=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ca=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ia=`#ifdef USE_AOMAP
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
#endif`,la=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ra=`#ifdef USE_BATCHING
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
#endif`,ha=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,na=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ua=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ma=`#ifdef USE_IRIDESCENCE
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
#endif`,pa=`#ifdef USE_BUMPMAP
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
#endif`,ga=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,va=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,da=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,za=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ma=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ba=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wa=`#define PI 3.141592653589793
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
} // validated`,Ca=`vec3 transformedNormal = objectNormal;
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
#endif`,ya=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Aa=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,La=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sa=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_a="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ha=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Va=`#ifdef USE_ENVMAP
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
#endif`,Ea=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ta=`#ifdef USE_ENVMAP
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
#endif`,Fa=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ka=`#ifdef USE_ENVMAP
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
#endif`,Za=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Da=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ra=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pa=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ba=`#ifdef USE_GRADIENTMAP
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
}`,Ia=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Na=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Oa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ua=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ga=`#ifdef USE_ENVMAP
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
#endif`,qa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ja=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ya=`PhysicalMaterial material;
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
#endif`,Ka=`uniform sampler2D dfgLUT;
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
}`,Ja=`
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
#endif`,Qa=`#if defined( RE_IndirectDiffuse )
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
#endif`,$a=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ts=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,es=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,as=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ss=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,is=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ls=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hs=`#if defined( USE_POINTS_UV )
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
#endif`,ns=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,os=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,us=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ms=`#if defined( USE_MORPHCOLORS )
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
#endif`,ps=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gs=`#ifdef USE_MORPHTARGETS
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
#endif`,vs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ds=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fs=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ms=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xs=`#ifdef USE_NORMALMAP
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
#endif`,ws=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cs=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ys=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,As=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ls=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ss=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_s=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hs=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vs=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Es=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ts=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ks=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zs=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ds=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rs=`float getShadowMask() {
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
}`,Ps=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bs=`#ifdef USE_SKINNING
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
#endif`,Is=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ns=`#ifdef USE_SKINNING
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
#endif`,Os=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Us=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qs=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ws=`#ifdef USE_TRANSMISSION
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
#endif`,Xs=`#ifdef USE_TRANSMISSION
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
#endif`,js=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ys=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ks=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Js=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qs=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$s=`uniform sampler2D t2D;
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
}`,tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ec=`uniform float backgroundBlurriness;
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
}`,ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cc=`#include <common>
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
}`,ic=`#if DEPTH_PACKING == 3200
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
}`,lc=`#define DISTANCE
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
}`,rc=`#define DISTANCE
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oc=`uniform float scale;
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
}`,uc=`uniform vec3 diffuse;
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
}`,mc=`#include <common>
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
}`,pc=`uniform vec3 diffuse;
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
}`,gc=`#define LAMBERT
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
}`,vc=`#define LAMBERT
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
}`,dc=`#define MATCAP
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
}`,fc=`#define MATCAP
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
}`,zc=`#define NORMAL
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
}`,Mc=`#define NORMAL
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
}`,bc=`#define PHONG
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
}`,xc=`#define PHONG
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
}`,wc=`#define STANDARD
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
}`,Cc=`#define STANDARD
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
}`,yc=`#define TOON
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
}`,Ac=`#define TOON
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
}`,Lc=`uniform float size;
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
}`,Sc=`uniform vec3 diffuse;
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
}`,_c=`#include <common>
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
}`,Hc=`uniform vec3 color;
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
}`,Vc=`uniform float rotation;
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
}`,Ec=`uniform vec3 diffuse;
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
}`,U1={alphahash_fragment:$e,alphahash_pars_fragment:ta,alphamap_fragment:ea,alphamap_pars_fragment:aa,alphatest_fragment:sa,alphatest_pars_fragment:ca,aomap_fragment:ia,aomap_pars_fragment:la,batching_pars_vertex:ra,batching_vertex:ha,begin_vertex:na,beginnormal_vertex:oa,bsdfs:ua,iridescence_fragment:ma,bumpmap_pars_fragment:pa,clipping_planes_fragment:ga,clipping_planes_pars_fragment:va,clipping_planes_pars_vertex:da,clipping_planes_vertex:fa,color_fragment:za,color_pars_fragment:Ma,color_pars_vertex:ba,color_vertex:xa,common:wa,defaultnormal_vertex:Ca,displacementmap_pars_vertex:ya,displacementmap_vertex:Aa,emissivemap_fragment:La,emissivemap_pars_fragment:Sa,colorspace_fragment:_a,colorspace_pars_fragment:Ha,envmap_fragment:Va,envmap_common_pars_fragment:Ea,envmap_pars_fragment:Ta,envmap_pars_vertex:Fa,envmap_physical_pars_fragment:Ga,envmap_vertex:ka,fog_vertex:Za,fog_pars_vertex:Da,fog_fragment:Ra,fog_pars_fragment:Pa,gradientmap_pars_fragment:Ba,lightmap_pars_fragment:Ia,lights_lambert_fragment:Na,lights_lambert_pars_fragment:Oa,lights_pars_begin:Ua,lights_toon_fragment:qa,lights_toon_pars_fragment:Wa,lights_phong_fragment:Xa,lights_phong_pars_fragment:ja,lights_physical_fragment:Ya,lights_physical_pars_fragment:Ka,lights_fragment_begin:Ja,lights_fragment_maps:Qa,lights_fragment_end:$a,lightprobes_pars_fragment:ts,logdepthbuf_fragment:es,logdepthbuf_pars_fragment:as,logdepthbuf_pars_vertex:ss,logdepthbuf_vertex:cs,map_fragment:is,map_pars_fragment:ls,map_particle_fragment:rs,map_particle_pars_fragment:hs,metalnessmap_fragment:ns,metalnessmap_pars_fragment:os,morphinstance_vertex:us,morphcolor_vertex:ms,morphnormal_vertex:ps,morphtarget_pars_vertex:gs,morphtarget_vertex:vs,normal_fragment_begin:ds,normal_fragment_maps:fs,normal_pars_fragment:zs,normal_pars_vertex:Ms,normal_vertex:bs,normalmap_pars_fragment:xs,clearcoat_normal_fragment_begin:ws,clearcoat_normal_fragment_maps:Cs,clearcoat_pars_fragment:ys,iridescence_pars_fragment:As,opaque_fragment:Ls,packing:Ss,premultiplied_alpha_fragment:_s,project_vertex:Hs,dithering_fragment:Vs,dithering_pars_fragment:Es,roughnessmap_fragment:Ts,roughnessmap_pars_fragment:Fs,shadowmap_pars_fragment:ks,shadowmap_pars_vertex:Zs,shadowmap_vertex:Ds,shadowmask_pars_fragment:Rs,skinbase_vertex:Ps,skinning_pars_vertex:Bs,skinning_vertex:Is,skinnormal_vertex:Ns,specularmap_fragment:Os,specularmap_pars_fragment:Us,tonemapping_fragment:Gs,tonemapping_pars_fragment:qs,transmission_fragment:Ws,transmission_pars_fragment:Xs,uv_pars_fragment:js,uv_pars_vertex:Ys,uv_vertex:Ks,worldpos_vertex:Js,background_vert:Qs,background_frag:$s,backgroundCube_vert:tc,backgroundCube_frag:ec,cube_vert:ac,cube_frag:sc,depth_vert:cc,depth_frag:ic,distance_vert:lc,distance_frag:rc,equirect_vert:hc,equirect_frag:nc,linedashed_vert:oc,linedashed_frag:uc,meshbasic_vert:mc,meshbasic_frag:pc,meshlambert_vert:gc,meshlambert_frag:vc,meshmatcap_vert:dc,meshmatcap_frag:fc,meshnormal_vert:zc,meshnormal_frag:Mc,meshphong_vert:bc,meshphong_frag:xc,meshphysical_vert:wc,meshphysical_frag:Cc,meshtoon_vert:yc,meshtoon_frag:Ac,points_vert:Lc,points_frag:Sc,shadow_vert:_c,shadow_frag:Hc,sprite_vert:Vc,sprite_frag:Ec},d1={common:{diffuse:{value:new N1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z1},alphaMap:{value:null},alphaMapTransform:{value:new Z1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z1}},envmap:{envMap:{value:null},envMapRotation:{value:new Z1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z1},normalScale:{value:new P1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new N1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new N1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z1},alphaTest:{value:0},uvTransform:{value:new Z1}},sprite:{diffuse:{value:new N1(16777215)},opacity:{value:1},center:{value:new P1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z1},alphaMap:{value:null},alphaMapTransform:{value:new Z1},alphaTest:{value:0}}},z2={basic:{uniforms:k0([d1.common,d1.specularmap,d1.envmap,d1.aomap,d1.lightmap,d1.fog]),vertexShader:U1.meshbasic_vert,fragmentShader:U1.meshbasic_frag},lambert:{uniforms:k0([d1.common,d1.specularmap,d1.envmap,d1.aomap,d1.lightmap,d1.emissivemap,d1.bumpmap,d1.normalmap,d1.displacementmap,d1.fog,d1.lights,{emissive:{value:new N1(0)},envMapIntensity:{value:1}}]),vertexShader:U1.meshlambert_vert,fragmentShader:U1.meshlambert_frag},phong:{uniforms:k0([d1.common,d1.specularmap,d1.envmap,d1.aomap,d1.lightmap,d1.emissivemap,d1.bumpmap,d1.normalmap,d1.displacementmap,d1.fog,d1.lights,{emissive:{value:new N1(0)},specular:{value:new N1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U1.meshphong_vert,fragmentShader:U1.meshphong_frag},standard:{uniforms:k0([d1.common,d1.envmap,d1.aomap,d1.lightmap,d1.emissivemap,d1.bumpmap,d1.normalmap,d1.displacementmap,d1.roughnessmap,d1.metalnessmap,d1.fog,d1.lights,{emissive:{value:new N1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U1.meshphysical_vert,fragmentShader:U1.meshphysical_frag},toon:{uniforms:k0([d1.common,d1.aomap,d1.lightmap,d1.emissivemap,d1.bumpmap,d1.normalmap,d1.displacementmap,d1.gradientmap,d1.fog,d1.lights,{emissive:{value:new N1(0)}}]),vertexShader:U1.meshtoon_vert,fragmentShader:U1.meshtoon_frag},matcap:{uniforms:k0([d1.common,d1.bumpmap,d1.normalmap,d1.displacementmap,d1.fog,{matcap:{value:null}}]),vertexShader:U1.meshmatcap_vert,fragmentShader:U1.meshmatcap_frag},points:{uniforms:k0([d1.points,d1.fog]),vertexShader:U1.points_vert,fragmentShader:U1.points_frag},dashed:{uniforms:k0([d1.common,d1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U1.linedashed_vert,fragmentShader:U1.linedashed_frag},depth:{uniforms:k0([d1.common,d1.displacementmap]),vertexShader:U1.depth_vert,fragmentShader:U1.depth_frag},normal:{uniforms:k0([d1.common,d1.bumpmap,d1.normalmap,d1.displacementmap,{opacity:{value:1}}]),vertexShader:U1.meshnormal_vert,fragmentShader:U1.meshnormal_frag},sprite:{uniforms:k0([d1.sprite,d1.fog]),vertexShader:U1.sprite_vert,fragmentShader:U1.sprite_frag},background:{uniforms:{uvTransform:{value:new Z1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U1.background_vert,fragmentShader:U1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z1}},vertexShader:U1.backgroundCube_vert,fragmentShader:U1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U1.cube_vert,fragmentShader:U1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U1.equirect_vert,fragmentShader:U1.equirect_frag},distance:{uniforms:k0([d1.common,d1.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U1.distance_vert,fragmentShader:U1.distance_frag},shadow:{uniforms:k0([d1.lights,d1.fog,{color:{value:new N1(0)},opacity:{value:1}}]),vertexShader:U1.shadow_vert,fragmentShader:U1.shadow_frag}};z2.physical={uniforms:k0([z2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z1},clearcoatNormalScale:{value:new P1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z1},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z1},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z1},sheen:{value:0},sheenColor:{value:new N1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z1},transmissionSamplerSize:{value:new P1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z1},attenuationDistance:{value:0},attenuationColor:{value:new N1(0)},specularColor:{value:new N1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z1},anisotropyVector:{value:new P1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z1}}]),vertexShader:U1.meshphysical_vert,fragmentShader:U1.meshphysical_frag};var q6={r:0,b:0,g:0},Tc=new e0,Ft=new Z1;Ft.set(-1,0,0,0,1,0,0,0,1);function Fc(s,t,e,a,c,i){let l=new N1(0),r=c===!0?0:1,h,n,o=null,v=0,u=null;function g(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let y=x.backgroundBlurriness>0;S=t.get(S,y)}return S}function f(x){let S=!1,y=g(x);y===null?p(l,r):y&&y.isColor&&(p(y,1),S=!0);let L=s.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,i):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(x,S){let y=g(S);y&&y.isCubeTexture?(n===void 0&&(n=new B0(new I3(1,1,1),new g2({name:"BackgroundCubeMaterial",uniforms:o3(z2.backgroundCube.uniforms),vertexShader:z2.backgroundCube.vertexShader,fragmentShader:z2.backgroundCube.fragmentShader,side:I0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),n.geometry.deleteAttribute("uv"),n.onBeforeRender=function(L,A,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(n.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(n)),n.material.uniforms.envMap.value=y,n.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,n.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,n.material.uniforms.backgroundRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&n.material.uniforms.backgroundRotation.value.premultiply(Ft),n.material.toneMapped=W1.getTransfer(y.colorSpace)!==Q1,(o!==y||v!==y.version||u!==s.toneMapping)&&(n.material.needsUpdate=!0,o=y,v=y.version,u=s.toneMapping),n.layers.enableAll(),x.unshift(n,n.geometry,n.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new B0(new y4(2,2),new g2({name:"BackgroundMaterial",uniforms:o3(z2.background.uniforms),vertexShader:z2.background.vertexShader,fragmentShader:z2.background.fragmentShader,side:W2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=W1.getTransfer(y.colorSpace)!==Q1,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(o!==y||v!==y.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,o=y,v=y.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,S){x.getRGB(q6,r8(s)),e.buffers.color.setClear(q6.r,q6.g,q6.b,S,i)}function m(){n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(x,S=1){l.set(x),r=S,p(l,r)},getClearAlpha:function(){return r},setClearAlpha:function(x){r=x,p(l,r)},render:f,addToRenderList:b,dispose:m}}function kc(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},c=u(null),i=c,l=!1;function r(F,B,q,V,O){let j=!1,N=v(F,V,q,B);i!==N&&(i=N,n(i.object)),j=g(F,V,q,O),j&&f(F,V,q,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(j||l)&&(l=!1,y(F,B,q,V),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function h(){return s.createVertexArray()}function n(F){return s.bindVertexArray(F)}function o(F){return s.deleteVertexArray(F)}function v(F,B,q,V){let O=V.wireframe===!0,j=a[B.id];j===void 0&&(j={},a[B.id]=j);let N=F.isInstancedMesh===!0?F.id:0,e1=j[N];e1===void 0&&(e1={},j[N]=e1);let U=e1[q.id];U===void 0&&(U={},e1[q.id]=U);let Q=U[O];return Q===void 0&&(Q=u(h()),U[O]=Q),Q}function u(F){let B=[],q=[],V=[];for(let O=0;O<e;O++)B[O]=0,q[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:V,object:F,attributes:{},index:null}}function g(F,B,q,V){let O=i.attributes,j=B.attributes,N=0,e1=q.getAttributes();for(let U in e1)if(e1[U].location>=0){let t1=O[U],M1=j[U];if(M1===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(M1=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(M1=F.instanceColor)),t1===void 0||t1.attribute!==M1||M1&&t1.data!==M1.data)return!0;N++}return i.attributesNum!==N||i.index!==V}function f(F,B,q,V){let O={},j=B.attributes,N=0,e1=q.getAttributes();for(let U in e1)if(e1[U].location>=0){let t1=j[U];t1===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(t1=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(t1=F.instanceColor));let M1={};M1.attribute=t1,t1&&t1.data&&(M1.data=t1.data),O[U]=M1,N++}i.attributes=O,i.attributesNum=N,i.index=V}function b(){let F=i.newAttributes;for(let B=0,q=F.length;B<q;B++)F[B]=0}function p(F){m(F,0)}function m(F,B){let q=i.newAttributes,V=i.enabledAttributes,O=i.attributeDivisors;q[F]=1,V[F]===0&&(s.enableVertexAttribArray(F),V[F]=1),O[F]!==B&&(s.vertexAttribDivisor(F,B),O[F]=B)}function x(){let F=i.newAttributes,B=i.enabledAttributes;for(let q=0,V=B.length;q<V;q++)B[q]!==F[q]&&(s.disableVertexAttribArray(q),B[q]=0)}function S(F,B,q,V,O,j,N){N===!0?s.vertexAttribIPointer(F,B,q,O,j):s.vertexAttribPointer(F,B,q,V,O,j)}function y(F,B,q,V){b();let O=V.attributes,j=q.getAttributes(),N=B.defaultAttributeValues;for(let e1 in j){let U=j[e1];if(U.location>=0){let Q=O[e1];if(Q===void 0&&(e1==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),e1==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let t1=Q.normalized,M1=Q.itemSize,k1=t.get(Q);if(k1===void 0)continue;let X=k1.buffer,p1=k1.type,z1=k1.bytesPerElement,L1=p1===s.INT||p1===s.UNSIGNED_INT||Q.gpuType===r6;if(Q.isInterleavedBufferAttribute){let g1=Q.data,C1=g1.isInterleavedBuffer===!0?g1.stride:g1.itemSize,h0=Q.offset;if(g1.isInstancedInterleavedBuffer||g1.isInstancedBufferAttribute){for(let _1=0;_1<U.locationSize;_1++)m(U.location+_1,g1.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=g1.meshPerAttribute*g1.count)}else for(let _1=0;_1<U.locationSize;_1++)p(U.location+_1);s.bindBuffer(s.ARRAY_BUFFER,X);for(let _1=0;_1<U.locationSize;_1++)S(U.location+_1,M1/U.locationSize,p1,t1,C1*z1,(h0+M1/U.locationSize*_1)*z1,L1)}else{if(Q.isInstancedBufferAttribute){for(let g1=0;g1<U.locationSize;g1++)m(U.location+g1,Q.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let g1=0;g1<U.locationSize;g1++)p(U.location+g1);s.bindBuffer(s.ARRAY_BUFFER,X);for(let g1=0;g1<U.locationSize;g1++)S(U.location+g1,M1/U.locationSize,p1,t1,M1*z1,M1/U.locationSize*g1*z1,L1)}}else if(N!==void 0){let t1=N[e1];if(t1!==void 0)switch(t1.length){case 2:s.vertexAttrib2fv(U.location,t1);break;case 3:s.vertexAttrib3fv(U.location,t1);break;case 4:s.vertexAttrib4fv(U.location,t1);break;default:s.vertexAttrib1fv(U.location,t1)}}}}x()}function L(){P();for(let F in a){let B=a[F];for(let q in B){let V=B[q];for(let O in V){let j=V[O];for(let N in j)o(j[N].object),delete j[N];delete V[O]}}delete a[F]}}function A(F){if(a[F.id]===void 0)return;let B=a[F.id];for(let q in B){let V=B[q];for(let O in V){let j=V[O];for(let N in j)o(j[N].object),delete j[N];delete V[O]}}delete a[F.id]}function d(F){for(let B in a){let q=a[B];for(let V in q){let O=q[V];if(O[F.id]===void 0)continue;let j=O[F.id];for(let N in j)o(j[N].object),delete j[N];delete O[F.id]}}}function w(F){for(let B in a){let q=a[B],V=F.isInstancedMesh===!0?F.id:0,O=q[V];if(O!==void 0){for(let j in O){let N=O[j];for(let e1 in N)o(N[e1].object),delete N[e1];delete O[j]}delete q[V],Object.keys(q).length===0&&delete a[B]}}}function P(){E(),l=!0,i!==c&&(i=c,n(i.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:r,reset:P,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:p,disableUnusedAttributes:x}}function Zc(s,t,e){let a;function c(h){a=h}function i(h,n){s.drawArrays(a,h,n),e.update(n,a,1)}function l(h,n,o){o!==0&&(s.drawArraysInstanced(a,h,n,o),e.update(n,a,o))}function r(h,n,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,h,0,n,0,o);let u=0;for(let g=0;g<o;g++)u+=n[g];e.update(u,a,1)}this.setMode=c,this.render=i,this.renderInstances=l,this.renderMultiDraw=r}function Dc(s,t,e,a){let c;function i(){if(c!==void 0)return c;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");c=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function l(d){return!(d!==l2&&a.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(d){let w=d===i2&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==O0&&d!==c2&&!w&&a.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=e.precision!==void 0?e.precision:"highp",o=h(n);o!==n&&(V1("WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&V1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&V1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:r,precision:n,logarithmicDepthBuffer:u,reversedDepthBuffer:v,maxTextures:g,maxVertexTextures:f,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:L,samples:A}}function Rc(s){let t=this,e=null,a=0,c=!1,i=!1,l=new t2,r=new Z1,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,u){let g=v.length!==0||u||a!==0||c;return c=u,a=v.length,g},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(v,u){e=o(v,u,0)},this.setState=function(v,u,g){let f=v.clippingPlanes,b=v.clipIntersection,p=v.clipShadows,m=s.get(v);if(!c||f===null||f.length===0||i&&!p)i?o(null):n();else{let x=i?0:a,S=x*4,y=m.clippingState||null;h.value=y,y=o(f,u,S,g);for(let L=0;L!==S;++L)y[L]=e[L];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function n(){h.value!==e&&(h.value=e,h.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function o(v,u,g,f){let b=v!==null?v.length:0,p=null;if(b!==0){if(p=h.value,f!==!0||p===null){let m=g+b*4,x=u.matrixWorldInverse;r.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=g;S!==b;++S,y+=4)l.copy(v[S]).applyMatrix4(x,r),l.normal.toArray(p,y),p[y+3]=l.constant}h.value=p,h.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var U4=class extends q0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let a={width:t,height:t,depth:1},c=[a,a,a,a,a,a];this.texture=new b4(c),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new I3(5,5,5),i=new g2({name:"CubemapFromEquirect",uniforms:o3(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:I0,blending:l3});i.uniforms.tEquirect.value=e;let l=new B0(c,i),r=e.minFilter;return e.minFilter===V2&&(e.minFilter=R0),new U3(1,10,this).update(t,l),e.minFilter=r,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,a=!0,c=!0){let i=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,a,c);t.setRenderTarget(i)}},ut=256,Pc=3,Bc=20,kt=256,Zt=16,Ic=3,Nc=new k,Oc=new N1,X6=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new U3(1,10,null),this._boxMesh=new B0(new I3(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,a=.1,c=100,i={}){let{size:l=256,position:r=Nc}=i,h=this._renderer;this._setSize(l);let n=this._allocateTarget(),o=this._getSourceTarget(!0);e>0&&(o.texture.mipmapsAutoUpdate=!1);let v=h.autoClear,u=h.autoClearColor,g=h.autoClearDepth,f=h.autoClearStencil,b=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(t.background=h.getClearColor(Oc));let p=new U3(a,c,o);return p.position.copy(r),p.update(h,t),h.autoClear=v,h.autoClearColor=u,h.autoClearDepth=g,h.autoClearStencil=f,t.background=b,e>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(n,e)),this._applyPMREM(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ut,s8(t))}_fromTexture(t,e){t.mapping===h3||t.mapping===W3?this._setSize(t.image.length===0?ut:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,e=mt(t,!1,!1),a=Math.log2(t)-Pc;for(let c=0;c<=a;c++)e.texture.mipmaps.push({width:t>>c,height:t>>c});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==e||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=mt(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,a){let c=this._boxMesh,i=this._cubeCamera;c.material=a,i.renderTarget=t,i.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),i.update(this._renderer,c),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===h3||t.mapping===W3?(this._cubemapMaterial===null&&(this._cubemapMaterial=gt()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pt()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uc(),this._integrationMaterial=Gc());let e=this._cubeSize,a=t.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/Zt);for(let l=0;l<=a;l++){let r=s.lodToRoughness(l,a);if(l>a-Ic)i.roughness.value=r,this._renderCube(t,l,this._integrationMaterial);else{let h=r>0?Math.log2(e)+.5*Math.log2(6/(kt*Math.pow(r,4)))+.5:0;c.roughness.value=r,c.lodBias.value=h,this._renderCube(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qc());let a=this._blurMaterial,c=a.uniforms,i=this._sourceTarget;c.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,c.envMap.value=i.texture,this._renderCube(t,0,a),c.envMap.value=t.texture,this._renderCube(i,0,a)}};function mt(s,t,e){return new U4(s,{minFilter:V2,generateMipmaps:t,type:i2,colorSpace:o4,depthBuffer:e})}function G4(s,t,e){return new g2({name:s,uniforms:t,vertexShader:U1.cube_vert,fragmentShader:e,side:I0,blending:l3,depthTest:!1,depthWrite:!1})}function Uc(){return G4("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kt}u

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
	`)}function Gc(){return G4("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zt}},`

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
	`)}function qc(){return G4("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bc}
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
	`)}function pt(){return G4("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gt(){return G4("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wc(s){let t=new WeakMap,e=new WeakMap,a=null;function c(u,g=!1){return u==null?null:g?l(u):i(u)}function i(u){if(u&&u.isTexture){let g=u.mapping;if(g===c6||g===i6)if(t.has(u)){let f=t.get(u).texture;return r(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let b=new U4(f.height);return b.fromEquirectangularTexture(s,u),t.set(u,b),u.addEventListener("dispose",n),r(b.texture,u.mapping)}else return null}}return u}function l(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,f=g===c6||g===i6,b=g===h3||g===W3;if(f||b){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return a===null&&(a=new X6(s)),p=f?a.fromEquirectangular(u,p):a.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return f&&x&&x.height>0||b&&x&&h(x)?(a===null&&(a=new X6(s)),p=f?a.fromEquirectangular(u):a.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",o),p.texture):null}}}return u}function r(u,g){return g===c6?u.mapping=h3:g===i6&&(u.mapping=W3),u}function h(u){let g=0,f=6;for(let b=0;b<f;b++)u[b]!==void 0&&g++;return g===f}function n(u){let g=u.target;g.removeEventListener("dispose",n);let f=t.get(g);f!==void 0&&(t.delete(g),f.dispose())}function o(u){let g=u.target;g.removeEventListener("dispose",o);let f=e.get(g);f!==void 0&&(e.delete(g),f.dispose())}function v(){t=new WeakMap,e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:c,dispose:v}}function Xc(s){let t={};function e(a){if(t[a]!==void 0)return t[a];let c=s.getExtension(a);return t[a]=c,c}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){let c=e(a);return c===null&&l4("WebGLRenderer: "+a+" extension not supported."),c}}}function jc(s,t,e,a){let c={},i=new WeakMap,l=new FinalizationRegistry(f=>delete c[f]);function r(f){h(f.target)}function h(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",r),delete c[f.id],l.unregister(f);let b=i.get(f);b&&(t.remove(b),i.delete(f)),a.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function n(f,b){return c[b.id]!==void 0||(b.addEventListener("dispose",r),c[b.id]=new WeakRef(b),l.register(b,b.id,b),e.memory.geometries++),b}function o(f){let b=f.attributes;for(let p in b)t.update(b[p],s.ARRAY_BUFFER)}function v(f){let b=f.index,p=f.attributes.position,m=0;if(p===void 0)return;let x=b!==null?b.array.length:p.array.length/3-1,S=p.count>=65535?f4:d4,y=new S(Math.ceil(x/3)*6,1),L=y.array;if(b!==null){let d=b.array;m=b.version;for(let w=0,P=0;w<x;w+=3){let E=d[w+0],F=d[w+1],B=d[w+2];L[P++]=E,L[P++]=F,L[P++]=F,L[P++]=B,L[P++]=B,L[P++]=E}}else{m=p.version;for(let d=0,w=0;d<x;d+=3){let P=d+0,E=d+1,F=d+2;L[w++]=P,L[w++]=E,L[w++]=E,L[w++]=F,L[w++]=F,L[w++]=P}}y.version=m;let A=i.get(f);A&&t.remove(A),i.set(f,y)}function u(f){let b=i.get(f);if(b){let p=f.index;p!==null&&b.version<p.version&&v(f)}else v(f);return i.get(f)}function g(){for(let f in c){let b=c[f].deref();b!==void 0&&h(b)}}return{get:n,update:o,getWireframeAttribute:u,dispose:g}}function Yc(s,t,e){let a;function c(v){a=v}let i,l;function r(v){i=v.type,l=v.bytesPerElement}function h(v,u){s.drawElements(a,u,i,v*l),e.update(u,a,1)}function n(v,u,g){g!==0&&(s.drawElementsInstanced(a,u,i,v*l,g),e.update(u,a,g))}function o(v,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,i,v,0,g);let b=0;for(let p=0;p<g;p++)b+=u[p];e.update(b,a,1)}this.setMode=c,this.setIndex=r,this.render=h,this.renderInstances=n,this.renderMultiDraw=o}function Kc(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(i,l,r){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=r*(i/3);break;case s.LINES:e.lines+=r*(i/2);break;case s.LINE_STRIP:e.lines+=r*(i-1);break;case s.LINE_LOOP:e.lines+=r*i;break;case s.POINTS:e.points+=r*i;break;default:T1("WebGLInfo: Unknown draw mode:",l);break}}function c(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:c,update:a}}function Jc(s,t,e){let a=new WeakMap,c=new n0;function i(l,r,h){let n=l.morphTargetInfluences,o=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=o!==void 0?o.length:0,u=a.get(r);if(u===void 0||u.count!==v){let P=function(){d.dispose(),a.delete(r),r.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let g=r.morphAttributes.position!==void 0,f=r.morphAttributes.normal!==void 0,b=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],x=r.morphAttributes.color||[],S=0;g===!0&&(S=1),f===!0&&(S=2),b===!0&&(S=3);let y=r.attributes.position.count*S,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*L*4*v),d=new g4(A,y,L,v);d.type=c2,d.needsUpdate=!0;let w=S*4;for(let E=0;E<v;E++){let F=p[E],B=m[E],q=x[E],V=y*L*4*E;for(let O=0;O<F.count;O++){let j=O*w;g===!0&&(c.fromBufferAttribute(F,O),A[V+j+0]=c.x,A[V+j+1]=c.y,A[V+j+2]=c.z,A[V+j+3]=0),f===!0&&(c.fromBufferAttribute(B,O),A[V+j+4]=c.x,A[V+j+5]=c.y,A[V+j+6]=c.z,A[V+j+7]=0),b===!0&&(c.fromBufferAttribute(q,O),A[V+j+8]=c.x,A[V+j+9]=c.y,A[V+j+10]=c.z,A[V+j+11]=q.itemSize===4?c.w:1)}}u={count:v,texture:d,size:new P1(y,L)},a.set(r,u),r.addEventListener("dispose",P)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let g=0;for(let b=0;b<n.length;b++)g+=n[b];let f=r.morphTargetsRelative?1:1-g;h.getUniforms().setValue(s,"morphTargetBaseInfluence",f),h.getUniforms().setValue(s,"morphTargetInfluences",n)}h.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:i}}function Qc(s,t,e,a,c){let i=new WeakMap;function l(n){let o=c.render.frame,v=n.geometry,u=t.get(n,v);if(i.get(u)!==o&&(t.update(u),i.set(u,o)),n.isInstancedMesh&&(n.hasEventListener("dispose",h)===!1&&n.addEventListener("dispose",h),i.get(n)!==o&&(e.update(n.instanceMatrix,s.ARRAY_BUFFER),n.instanceColor!==null&&e.update(n.instanceColor,s.ARRAY_BUFFER),i.set(n,o))),n.isSkinnedMesh){let g=n.skeleton;i.get(g)!==o&&(g.update(),i.set(g,o))}return u}function r(){i=new WeakMap}function h(n){let o=n.target;o.removeEventListener("dispose",h),a.releaseStatesOfObject(o),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:l,dispose:r}}var $c={[R7]:"LINEAR_TONE_MAPPING",[P7]:"REINHARD_TONE_MAPPING",[B7]:"CINEON_TONE_MAPPING",[F4]:"ACES_FILMIC_TONE_MAPPING",[N7]:"AGX_TONE_MAPPING",[O7]:"NEUTRAL_TONE_MAPPING",[I7]:"CUSTOM_TONE_MAPPING"};function ti(s,t,e,a,c,i){let l=new q0(t,e,{type:s,depthBuffer:c,stencilBuffer:i,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,h=null,n=null,o=new A0;o.setAttribute("position",new d0([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new d0([0,2,0,0,2,0],2));let v=new N5({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new B0(o,v),g=new e6(-1,1,1,-1,0,1),f=null,b=null,p=!1,m,x=null,S=[],y=!1;this.setSize=function(L,A){l.setSize(L,A),r!==null&&r.setSize(L,A),h!==null&&h.setSize(L,A);for(let d=0;d<S.length;d++){let w=S[d];w.setSize&&w.setSize(L,A)}},this.setEffects=function(L){S=L,y=S.length>0&&S[0].isRenderPass===!0;let A=l.width,d=l.height;S.length>0&&r===null&&(r=new q0(A,d,{type:i2,depthBuffer:!1,stencilBuffer:!1}),h=new q0(A,d,{type:i2,depthBuffer:!1,stencilBuffer:!1}));let w=c===!0&&S.some(P=>P.needsDepthTexture===!0);w!==(l.depthTexture!==null)&&(w===!0&&n===null&&(n=new H2(A,d),i===!0&&(n.format=E2,n.type=n3)),l.dispose(),l.depthTexture=w?n:null,l.resolveDepthBuffer=w,l.storeMultisampledDepthBuffer=w);for(let P=0;P<S.length;P++){let E=S[P];E.setSize&&E.setSize(A,d),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(n)}},this.begin=function(L,A){if(p||L.toneMapping===d2&&S.length===0)return!1;if(x=A,A!==null){let d=A.width,w=A.height;(l.width!==d||l.height!==w)&&this.setSize(d,w)}return y===!1&&L.setRenderTarget(l),m=L.toneMapping,L.toneMapping=d2,!0},this.hasRenderPass=function(){return y},this.end=function(L,A){L.toneMapping=m,p=!0;let d=l,w=r;for(let P=0;P<S.length;P++){let E=S[P];E.enabled!==!1&&(E.render(L,w,d,A),E.needsSwap!==!1&&(d=w,w=w===r?h:r))}if(f!==L.outputColorSpace||b!==L.toneMapping){f=L.outputColorSpace,b=L.toneMapping,v.defines={},W1.getTransfer(f)===Q1&&(v.defines.SRGB_TRANSFER="");let P=$c[b];P&&(v.defines[P]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=d.texture,L.setRenderTarget(x),L.render(u,g),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){l.dispose(),r!==null&&r.dispose(),h!==null&&h.dispose(),o.dispose(),v.dispose()}}var Dt=new P0,Rt=new H2(1,1),Pt=new w4(1),Bt=new g4,It=new Z5,Nt=new b4,vt=[],dt=[],ft=new Float32Array(16),zt=new Float32Array(9),Mt=new Float32Array(4);function Y3(s,t,e){let a=s[0];if(a<=0||a>0)return s;let c=t*e,i=vt[c];if(i===void 0&&(i=new Float32Array(c),vt[c]=i),t!==0){a.toArray(i,0);for(let l=1,r=0;l!==t;++l)r+=e,s[l].toArray(i,r)}return i}function f0(s,t){if(s.length!==t.length)return!1;for(let e=0,a=s.length;e<a;e++)if(s[e]!==t[e])return!1;return!0}function z0(s,t){for(let e=0,a=t.length;e<a;e++)s[e]=t[e]}function Y6(s,t){let e=dt[t];e===void 0&&(e=new Int32Array(t),dt[t]=e);for(let a=0;a!==t;++a)e[a]=s.allocateTextureUnit();return e}function ei(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ai(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(f0(e,t))return;s.uniform2fv(this.addr,t),z0(e,t)}}function si(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(f0(e,t))return;s.uniform3fv(this.addr,t),z0(e,t)}}function ci(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(f0(e,t))return;s.uniform4fv(this.addr,t),z0(e,t)}}function ii(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(f0(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),z0(e,t)}else{if(f0(e,a))return;Mt.set(a),s.uniformMatrix2fv(this.addr,!1,Mt),z0(e,a)}}function li(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(f0(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),z0(e,t)}else{if(f0(e,a))return;zt.set(a),s.uniformMatrix3fv(this.addr,!1,zt),z0(e,a)}}function ri(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(f0(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),z0(e,t)}else{if(f0(e,a))return;ft.set(a),s.uniformMatrix4fv(this.addr,!1,ft),z0(e,a)}}function hi(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ni(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(f0(e,t))return;s.uniform2iv(this.addr,t),z0(e,t)}}function oi(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(f0(e,t))return;s.uniform3iv(this.addr,t),z0(e,t)}}function ui(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(f0(e,t))return;s.uniform4iv(this.addr,t),z0(e,t)}}function mi(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function pi(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(f0(e,t))return;s.uniform2uiv(this.addr,t),z0(e,t)}}function gi(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(f0(e,t))return;s.uniform3uiv(this.addr,t),z0(e,t)}}function vi(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(f0(e,t))return;s.uniform4uiv(this.addr,t),z0(e,t)}}function K6(s){return s.version===0&&(s.compareFunction=$7,s.needsUpdate=!0),s}function di(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c);let i;this.type===s.SAMPLER_2D_SHADOW?i=K6(Rt):i=Dt,e.setTexture2D(t||i,c)}function fi(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c),e.setTexture3D(t||It,c)}function zi(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c);let i;this.type===s.SAMPLER_CUBE_SHADOW?i=K6(Pt):i=Nt,e.setTextureCube(t||i,c)}function Mi(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c),e.setTexture2DArray(t||Bt,c)}function bi(s){switch(s){case 5126:return ei;case 35664:return ai;case 35665:return si;case 35666:return ci;case 35674:return ii;case 35675:return li;case 35676:return ri;case 5124:case 35670:return hi;case 35667:case 35671:return ni;case 35668:case 35672:return oi;case 35669:case 35673:return ui;case 5125:return mi;case 36294:return pi;case 36295:return gi;case 36296:return vi;case 35678:case 36198:case 36298:case 36306:case 35682:return di;case 35679:case 36299:case 36307:return fi;case 35680:case 36300:case 36308:case 36293:return zi;case 36289:case 36303:case 36311:case 36292:return Mi}}function xi(s,t){s.uniform1fv(this.addr,t)}function wi(s,t){let e=Y3(t,this.size,2);s.uniform2fv(this.addr,e)}function Ci(s,t){let e=Y3(t,this.size,3);s.uniform3fv(this.addr,e)}function yi(s,t){let e=Y3(t,this.size,4);s.uniform4fv(this.addr,e)}function Ai(s,t){let e=Y3(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Li(s,t){let e=Y3(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Si(s,t){let e=Y3(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _i(s,t){s.uniform1iv(this.addr,t)}function Hi(s,t){s.uniform2iv(this.addr,t)}function Vi(s,t){s.uniform3iv(this.addr,t)}function Ei(s,t){s.uniform4iv(this.addr,t)}function Ti(s,t){s.uniform1uiv(this.addr,t)}function Fi(s,t){s.uniform2uiv(this.addr,t)}function ki(s,t){s.uniform3uiv(this.addr,t)}function Zi(s,t){s.uniform4uiv(this.addr,t)}function Di(s,t,e){let a=this.cache,c=t.length,i=Y6(e,c);f0(a,i)||(s.uniform1iv(this.addr,i),z0(a,i));let l;this.type===s.SAMPLER_2D_SHADOW?l=K6(Rt):l=Dt;for(let r=0;r!==c;++r)e.setTexture2D(t[r]||l,i[r])}function Ri(s,t,e){let a=this.cache,c=t.length,i=Y6(e,c);f0(a,i)||(s.uniform1iv(this.addr,i),z0(a,i));for(let l=0;l!==c;++l)e.setTexture3D(t[l]||It,i[l])}function Pi(s,t,e){let a=this.cache,c=t.length,i=Y6(e,c);f0(a,i)||(s.uniform1iv(this.addr,i),z0(a,i));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=K6(Pt):l=Nt;for(let r=0;r!==c;++r)e.setTextureCube(t[r]||l,i[r])}function Bi(s,t,e){let a=this.cache,c=t.length,i=Y6(e,c);f0(a,i)||(s.uniform1iv(this.addr,i),z0(a,i));for(let l=0;l!==c;++l)e.setTexture2DArray(t[l]||Bt,i[l])}function Ii(s){switch(s){case 5126:return xi;case 35664:return wi;case 35665:return Ci;case 35666:return yi;case 35674:return Ai;case 35675:return Li;case 35676:return Si;case 5124:case 35670:return _i;case 35667:case 35671:return Hi;case 35668:case 35672:return Vi;case 35669:case 35673:return Ei;case 5125:return Ti;case 36294:return Fi;case 36295:return ki;case 36296:return Zi;case 35678:case 36198:case 36298:case 36306:case 35682:return Di;case 35679:case 36299:case 36307:return Ri;case 35680:case 36300:case 36308:case 36293:return Pi;case 36289:case 36303:case 36311:case 36292:return Bi}}var z8=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=bi(e.type)}},M8=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ii(e.type)}},b8=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){let c=this.seq;for(let i=0,l=c.length;i!==l;++i){let r=c[i];r.setValue(t,e[r.id],a)}}},d8=/(\w+)(\])?(\[|\.)?/g;function bt(s,t){s.seq.push(t),s.map[t.id]=t}function Ni(s,t,e){let a=s.name,c=a.length;for(d8.lastIndex=0;;){let i=d8.exec(a),l=d8.lastIndex,r=i[1],h=i[2]==="]",n=i[3];if(h&&(r=r|0),n===void 0||n==="["&&l+2===c){bt(e,n===void 0?new z8(r,s,t):new M8(r,s,t));break}else{let v=e.map[r];v===void 0&&(v=new b8(r),bt(e,v)),e=v}}}var j3=class{constructor(t,e){this.seq=[],this.map={};let a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){let r=t.getActiveUniform(e,l),h=t.getUniformLocation(e,r.name);Ni(r,h,this)}let c=[],i=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?c.push(l):i.push(l);c.length>0&&(this.seq=c.concat(i))}setValue(t,e,a,c){let i=this.map[e];i!==void 0&&i.setValue(t,a,c)}setOptional(t,e,a){let c=e[a];c!==void 0&&this.setValue(t,a,c)}static upload(t,e,a,c){for(let i=0,l=e.length;i!==l;++i){let r=e[i],h=a[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,c)}}static seqWithValue(t,e){let a=[];for(let c=0,i=t.length;c!==i;++c){let l=t[c];l.id in e&&a.push(l)}return a}};function xt(s,t,e){let a=s.createShader(t);return s.shaderSource(a,e),s.compileShader(a),a}var Oi=37297,Ui=0;function Gi(s,t){let e=s.split(`
`),a=[],c=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let l=c;l<i;l++){let r=l+1;a.push(`${r===t?">":" "} ${r}: ${e[l]}`)}return a.join(`
`)}var wt=new Z1;function qi(s){W1._getMatrix(wt,W1.workingColorSpace,s);let t=`mat3( ${wt.elements.map(e=>e.toFixed(4))} )`;switch(W1.getTransfer(s)){case u4:return[t,"LinearTransferOETF"];case Q1:return[t,"sRGBTransferOETF"];default:return V1("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ct(s,t,e){let a=s.getShaderParameter(t,s.COMPILE_STATUS),i=(s.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let l=/ERROR: 0:(\d+)/.exec(i);if(l){let r=parseInt(l[1]);return e.toUpperCase()+`

`+i+`

`+Gi(s.getShaderSource(t),r)}else return i}function Wi(s,t){let e=qi(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xi={[R7]:"Linear",[P7]:"Reinhard",[B7]:"Cineon",[F4]:"ACESFilmic",[N7]:"AgX",[O7]:"Neutral",[I7]:"Custom"};function ji(s,t){let e=Xi[t];return e===void 0?(V1("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var W6=new k;function Yi(){W1.getLuminanceCoefficients(W6);let s=W6.x.toFixed(4),t=W6.y.toFixed(4),e=W6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ki(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(O4).join(`
`)}function Ji(s){let t=[];for(let e in s){let a=s[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function Qi(s,t){let e={},a=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let c=0;c<a;c++){let i=s.getActiveAttrib(t,c),l=i.name,r=1;i.type===s.FLOAT_MAT2&&(r=2),i.type===s.FLOAT_MAT3&&(r=3),i.type===s.FLOAT_MAT4&&(r=4),e[l]={type:i.type,location:s.getAttribLocation(t,l),locationSize:r}}return e}function O4(s){return s!==""}function yt(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function At(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $i=/^[ \t]*#include +<([\w\d./]+)>/gm;function x8(s){return s.replace($i,tl)}function tl(s,t){let e=U1[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return x8(e)}var el=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lt(s){return s.replace(el,al)}function al(s,t,e,a){let c="";for(let i=parseInt(t);i<parseInt(e);i++)c+=a.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return c}function St(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sl={[T4]:"SHADOWMAP_TYPE_PCF",[G3]:"SHADOWMAP_TYPE_VSM"};function cl(s){return sl[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var il={[W3]:"ENVMAP_MODE_REFRACTION"};function ll(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":il[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rl={[D7]:"ENVMAP_BLENDING_MULTIPLY",[q9]:"ENVMAP_BLENDING_MIX",[W9]:"ENVMAP_BLENDING_ADD"};function hl(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":rl[s.combine]||"ENVMAP_BLENDING_NONE"}function nl(s,t,e,a){let c=s.getContext(),i=e.defines,l=e.vertexShader,r=e.fragmentShader,h=cl(e),n=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=ll(e),v=hl(e),u=Ki(e),g=Ji(i),f=c.createProgram(),b,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(O4).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(O4).join(`
`),p.length>0&&(p+=`
`)):(b=[St(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(O4).join(`
`),p=[St(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.envMap?"#define "+o:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==d2?"#define TONE_MAPPING":"",e.toneMapping!==d2?U1.tonemapping_pars_fragment:"",e.toneMapping!==d2?ji("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",U1.colorspace_pars_fragment,Wi("linearToOutputTexel",e.outputColorSpace),Yi(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(O4).join(`
`)),l=x8(l),l=yt(l,e),l=At(l,e),r=x8(r),r=yt(r,e),r=At(r,e),l=Lt(l),r=Lt(r),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===e8?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===e8?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+b+l,S=m+p+r,y=xt(c,c.VERTEX_SHADER,x),L=xt(c,c.FRAGMENT_SHADER,S);c.attachShader(f,y),c.attachShader(f,L),e.index0AttributeName!==void 0?c.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&c.bindAttribLocation(f,0,"position"),c.linkProgram(f);function A(E){if(s.debug.checkShaderErrors){let F=c.getProgramInfoLog(f)||"",B=c.getShaderInfoLog(y)||"",q=c.getShaderInfoLog(L)||"",V=F.trim(),O=B.trim(),j=q.trim(),N=!0,e1=!0;if(c.getProgramParameter(f,c.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(c,f,y,L);else{let U=Ct(c,y,"vertex"),Q=Ct(c,L,"fragment");T1("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(f,c.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+U+`
`+Q)}else V!==""?V1("WebGLProgram: Program Info Log:",V):(O===""||j==="")&&(e1=!1);e1&&(E.diagnostics={runnable:N,programLog:V,vertexShader:{log:O,prefix:b},fragmentShader:{log:j,prefix:p}})}c.deleteShader(y),c.deleteShader(L),d=new j3(c,f),w=Qi(c,f)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=c.getProgramParameter(f,Oi)),P},this.destroy=function(){a.releaseStatesOfProgram(this),c.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ui++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=L,this}var ol=0,w8=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,a){let c=this._getShaderCacheForMaterial(t);return c.has(e)===!1&&(c.add(e),e.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){let e=this.shaderCache,a=e.get(t);return a===void 0&&(a=new C8(t),e.set(t,a)),a}},C8=class{constructor(t){this.id=ol++,this.code=t,this.usedTimes=0}};function ul(s){return s===X2||s===B4||s===I4}function ml(s,t,e,a,c,i){let l=new k3,r=new w8,h=new Set,n=[],o=new Map,v=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return h.add(d),d===0?"uv":`uv${d}`}function f(d,w,P,E,F,B){let q=E.fog,V=F.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=t.get(d.envMap||O,j),e1=u[d.type],U=a.precision;d.precision!==null&&(U=a.getMaxPrecision(d.precision),U!==d.precision&&V1("WebGLProgram.getParameters:",d.precision,"not supported, using",U,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,t1=Q!==void 0?Q.length:0,M1=0;V.morphAttributes.position!==void 0&&(M1=1),V.morphAttributes.normal!==void 0&&(M1=2),V.morphAttributes.color!==void 0&&(M1=3);let k1,X,p1,z1;if(e1){let v1=z2[e1];k1=v1.vertexShader,X=v1.fragmentShader}else{k1=d.vertexShader,X=d.fragmentShader;let v1=r.getVertexShaderStage(d),$1=r.getFragmentShaderStage(d);r.update(d,v1,$1),p1=v1.id,z1=$1.id}let L1=s.getRenderTarget(),g1=s.state.buffers.depth.getReversed(),C1=F.isInstancedMesh===!0,h0=F.isBatchedMesh===!0,_1=!!d.map,Y1=!!d.matcap,K1=!!N,B1=K1&&N.isPMREMTexture===!0,m0=!!d.aoMap,o0=!!d.lightMap,L0=!!d.bumpMap&&d.wireframe===!1,i0=!!d.normalMap,X0=!!d.displacementMap,$=!!d.emissiveMap,E1=!!d.metalnessMap,F1=!!d.roughnessMap,a0=d.anisotropy>0,T=d.clearcoat>0,M0=d.diffuseRoughness>0,s0=d.dispersion>0,t0=d.retroreflectivity>0,i1=d.iridescence>0,v0=d.sheen>0,H1=d.transmission>0,D1=a0&&!!d.anisotropyMap,C=T&&!!d.clearcoatMap,z=T&&!!d.clearcoatNormalMap,D=T&&!!d.clearcoatRoughnessMap,a1=M0&&!!d.diffuseRoughnessMap,J=i1&&!!d.iridescenceMap,l1=i1&&!!d.iridescenceThicknessMap,u1=v0&&!!d.sheenColorMap,W=v0&&!!d.sheenRoughnessMap,Y=!!d.specularMap,h1=!!d.specularColorMap,_=!!d.specularIntensityMap,K=H1&&!!d.transmissionMap,G=H1&&!!d.thicknessMap,n1=!!d.gradientMap,c1=!!d.alphaMap,r1=d.alphaTest>0,A1=!!d.alphaHash,O1=!!d.extensions,s1=d2;d.toneMapped&&(L1===null||L1.isXRRenderTarget===!0)&&(s1=s.toneMapping);let S1=B1?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,I1={shaderID:e1,shaderType:d.type,shaderName:d.name,vertexShader:k1,fragmentShader:X,defines:d.defines,customVertexShaderID:p1,customFragmentShaderID:z1,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:U,batching:h0,batchingColor:h0&&F._colorsTexture!==null,instancing:C1,instancingColor:C1&&F.instanceColor!==null,instancingMorph:C1&&F.morphTexture!==null,outputColorSpace:L1===null?s.outputColorSpace:L1.isXRRenderTarget===!0?L1.texture.colorSpace:W1.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:_1,matcap:Y1,envMap:K1,envMapMode:K1&&N.mapping,envMapPMREM:B1,envMapMaxLod:B1?S1.length-1:null,envMapSize:B1?S1[0].width:null,aoMap:m0,lightMap:o0,bumpMap:L0,normalMap:i0,displacementMap:X0,emissiveMap:$,normalMapObjectSpace:i0&&d.normalMapType===Y9,normalMapTangentSpace:i0&&d.normalMapType===U6,packedNormalMap:i0&&d.normalMapType===U6&&ul(d.normalMap.format),metalnessMap:E1,roughnessMap:F1,anisotropy:a0,anisotropyMap:D1,clearcoat:T,clearcoatMap:C,clearcoatNormalMap:z,clearcoatRoughnessMap:D,diffuseRoughness:M0,diffuseRoughnessMap:a1,dispersion:s0,retroreflection:t0,iridescence:i1,iridescenceMap:J,iridescenceThicknessMap:l1,sheen:v0,sheenColorMap:u1,sheenRoughnessMap:W,specularMap:Y,specularColorMap:h1,specularIntensityMap:_,transmission:H1,transmissionMap:K,thicknessMap:G,gradientMap:n1,opaque:d.transparent===!1&&d.blending===q3&&d.alphaToCoverage===!1,alphaMap:c1,alphaTest:r1,alphaHash:A1,combine:d.combine,mapUv:_1&&g(d.map.channel),aoMapUv:m0&&g(d.aoMap.channel),lightMapUv:o0&&g(d.lightMap.channel),bumpMapUv:L0&&g(d.bumpMap.channel),normalMapUv:i0&&g(d.normalMap.channel),displacementMapUv:X0&&g(d.displacementMap.channel),emissiveMapUv:$&&g(d.emissiveMap.channel),metalnessMapUv:E1&&g(d.metalnessMap.channel),roughnessMapUv:F1&&g(d.roughnessMap.channel),anisotropyMapUv:D1&&g(d.anisotropyMap.channel),clearcoatMapUv:C&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:z&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:a1&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:l1&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:u1&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:W&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:h1&&g(d.specularColorMap.channel),specularIntensityMapUv:_&&g(d.specularIntensityMap.channel),transmissionMapUv:K&&g(d.transmissionMap.channel),thicknessMapUv:G&&g(d.thicknessMap.channel),alphaMapUv:c1&&g(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(i0||a0),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(_1||c1),fog:!!q,useFog:d.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&i0===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:g1,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:t1,morphTextureStride:M1,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(v1=>v1.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:d.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:s1,decodeVideoTexture:_1&&d.map.isVideoTexture===!0&&W1.getTransfer(d.map.colorSpace)===Q1,decodeVideoTextureEmissive:$&&d.emissiveMap.isVideoTexture===!0&&W1.getTransfer(d.emissiveMap.colorSpace)===Q1,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===v2,flipSided:d.side===I0,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:O1&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O1&&d.extensions.multiDraw===!0||h0)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return I1.vertexUv1s=h.has(1),I1.vertexUv2s=h.has(2),I1.vertexUv3s=h.has(3),h.clear(),I1}function b(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)w.push(P),w.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(p(w,d),m(w,d),w.push(s.outputColorSpace)),w.push(d.customProgramCacheKey),w.join()}function p(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbes),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function m(d,w){l.disableAll(),w.instancing&&l.enable(0),w.instancingColor&&l.enable(1),w.instancingMorph&&l.enable(2),w.matcap&&l.enable(3),w.envMap&&l.enable(4),w.normalMapObjectSpace&&l.enable(5),w.normalMapTangentSpace&&l.enable(6),w.clearcoat&&l.enable(7),w.iridescence&&l.enable(8),w.alphaTest&&l.enable(9),w.vertexColors&&l.enable(10),w.vertexAlphas&&l.enable(11),w.vertexUv1s&&l.enable(12),w.vertexUv2s&&l.enable(13),w.vertexUv3s&&l.enable(14),w.vertexTangents&&l.enable(15),w.anisotropy&&l.enable(16),w.alphaHash&&l.enable(17),w.batching&&l.enable(18),w.dispersion&&l.enable(19),w.retroreflection&&l.enable(24),w.diffuseRoughness&&l.enable(25),w.batchingColor&&l.enable(20),w.gradientMap&&l.enable(21),w.packedNormalMap&&l.enable(22),w.vertexNormals&&l.enable(23),d.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),w.numLightProbeGrids>0&&l.enable(22),w.hasPositionAttribute&&l.enable(23),d.push(l.mask)}function x(d){let w=u[d.type],P;if(w){let E=z2[w];P=ht.clone(E.uniforms)}else P=d.uniforms;return P}function S(d,w){let P=o.get(w);return P!==void 0?++P.usedTimes:(P=new nl(s,w,d,c),n.push(P),o.set(w,P)),P}function y(d){if(--d.usedTimes===0){let w=n.indexOf(d);n[w]=n[n.length-1],n.pop(),o.delete(d.cacheKey),d.destroy()}}function L(d){r.remove(d)}function A(){r.dispose()}return{getParameters:f,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:L,programs:n,dispose:A}}function pl(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let r=s.get(l);return r===void 0&&(r={},s.set(l,r)),r}function a(l){s.delete(l)}function c(l,r,h){s.get(l)[r]=h}function i(){s=new WeakMap}return{has:t,get:e,remove:a,update:c,dispose:i}}function gl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function _t(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ht(){let s=[],t=0,e=[],a=[],c=[];function i(){t=0,e.length=0,a.length=0,c.length=0}function l(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function r(u,g,f,b,p,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:g,material:f,materialVariant:l(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=g,x.material=f,x.materialVariant=l(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function h(u,g,f,b,p,m,x){x.reversedDepth===!0&&(p=-p);let S=r(u,g,f,b,p,m);f.transmission>0?a.push(S):f.transparent===!0?c.push(S):e.push(S)}function n(u,g,f,b,p,m){let x=r(u,g,f,b,p,m);f.transmission>0?a.unshift(x):f.transparent===!0?c.unshift(x):e.unshift(x)}function o(u,g){e.length>1&&e.sort(u||gl),a.length>1&&a.sort(g||_t),c.length>1&&c.sort(g||_t)}function v(){for(let u=t,g=s.length;u<g;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:a,transparent:c,init:i,push:h,unshift:n,finish:v,sort:o}}function vl(){let s=new WeakMap;function t(a,c){let i=s.get(a),l;return i===void 0?(l=new Ht,s.set(a,[l])):c>=i.length?(l=new Ht,i.push(l)):l=i[c],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function dl(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new N1};break;case"SpotLight":e={position:new k,direction:new k,color:new N1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new N1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new N1,groundColor:new N1};break;case"RectAreaLight":e={color:new N1,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function fl(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P1,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var zl=0;function Ml(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bl(s){let t=new dl,e=fl(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let n=0;n<9;n++)a.probe.push(new k);let c=new k,i=new e0,l=new e0;function r(n){let o=0,v=0,u=0;for(let B=0;B<9;B++)a.probe[B].set(0,0,0);let g=0,f=0,b=0,p=0,m=0,x=0,S=0,y=0,L=0,A=0,d=0,w=0,P=0,E=0;n.sort(Ml);for(let B=0,q=n.length;B<q;B++){let V=n[B],O=V.color,j=V.intensity,N=V.distance,e1=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===X2?e1=V.shadow.map.texture:e1=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)o+=O.r*j,v+=O.g*j,u+=O.b*j;else if(V.isLightProbe){for(let U=0;U<9;U++)a.probe[U].addScaledVector(V.sh.coefficients[U],j);E++}else if(V.isSunLight){let U=t.get(V);if(U.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Q=V.shadow,t1=e.get(V);t1.shadowIntensity=Q.intensity,t1.shadowBias=Q.bias,t1.shadowNormalBias=Q.normalBias,t1.shadowRadius=Q.radius,t1.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),a.sunShadow[f]=t1,a.sunShadowMap[f]=e1;let M1=Q.getViewportCount();for(let k1=0;k1<M1;k1++)a.sunShadowMatrix[b+k1]=Q.getMatrix(k1),a.sunShadowCascade[b+k1]=Q._cascadeData[k1];b+=M1,f++}a.sun[g]=U,g++}else if(V.isDirectionalLight){let U=t.get(V);if(U.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Q=V.shadow,t1=e.get(V);t1.shadowIntensity=Q.intensity,t1.shadowBias=Q.bias,t1.shadowNormalBias=Q.normalBias,t1.shadowRadius=Q.radius,t1.shadowMapSize=Q.mapSize,a.directionalShadow[p]=t1,a.directionalShadowMap[p]=e1,a.directionalShadowMatrix[p]=V.shadow.matrix,L++}a.directional[p]=U,p++}else if(V.isSpotLight){let U=t.get(V);U.position.setFromMatrixPosition(V.matrixWorld),U.color.copy(O).multiplyScalar(j),U.distance=N,U.coneCos=Math.cos(V.angle),U.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),U.decay=V.decay,a.spot[x]=U;let Q=V.shadow;if(V.map&&(a.spotLightMap[w]=V.map,w++,Q.updateMatrices(V),V.castShadow&&P++),a.spotLightMatrix[x]=Q.matrix,V.castShadow){let t1=e.get(V);t1.shadowIntensity=Q.intensity,t1.shadowBias=Q.bias,t1.shadowNormalBias=Q.normalBias,t1.shadowRadius=Q.radius,t1.shadowMapSize=Q.mapSize,a.spotShadow[x]=t1,a.spotShadowMap[x]=e1,d++}x++}else if(V.isRectAreaLight){let U=t.get(V);U.color.copy(O).multiplyScalar(j),U.halfWidth.set(V.width*.5,0,0),U.halfHeight.set(0,V.height*.5,0),a.rectArea[S]=U,S++}else if(V.isPointLight){let U=t.get(V);if(U.color.copy(V.color).multiplyScalar(V.intensity),U.distance=V.distance,U.decay=V.decay,V.castShadow){let Q=V.shadow,t1=e.get(V);t1.shadowIntensity=Q.intensity,t1.shadowBias=Q.bias,t1.shadowNormalBias=Q.normalBias,t1.shadowRadius=Q.radius,t1.shadowMapSize=Q.mapSize,t1.shadowCameraNear=Q.camera.near,t1.shadowCameraFar=Q.camera.far,a.pointShadow[m]=t1,a.pointShadowMap[m]=e1,a.pointShadowMatrix[m]=V.shadow.matrix,A++}a.point[m]=U,m++}else if(V.isHemisphereLight){let U=t.get(V);U.skyColor.copy(V.color).multiplyScalar(j),U.groundColor.copy(V.groundColor).multiplyScalar(j),a.hemi[y]=U,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=d1.LTC_FLOAT_1,a.rectAreaLTC2=d1.LTC_FLOAT_2):(a.rectAreaLTC1=d1.LTC_HALF_1,a.rectAreaLTC2=d1.LTC_HALF_2)),a.ambient[0]=o,a.ambient[1]=v,a.ambient[2]=u;let F=a.hash;(F.sunLength!==g||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==S||F.hemiLength!==y||F.numSunShadows!==f||F.numDirectionalShadows!==L||F.numPointShadows!==A||F.numSpotShadows!==d||F.numSpotMaps!==w||F.numLightProbes!==E)&&(a.sun.length=g,a.directional.length=p,a.spot.length=x,a.rectArea.length=S,a.point.length=m,a.hemi.length=y,a.sunShadow.length=f,a.sunShadowMap.length=f,a.sunShadowMatrix.length=b,a.sunShadowCascade.length=b,a.directionalShadow.length=L,a.directionalShadowMap.length=L,a.directionalShadowMatrix.length=L,a.pointShadow.length=A,a.pointShadowMap.length=A,a.pointShadowMatrix.length=A,a.spotShadow.length=d,a.spotShadowMap.length=d,a.spotLightMatrix.length=d+w-P,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=P,a.numLightProbes=E,F.sunLength=g,F.directionalLength=p,F.pointLength=m,F.spotLength=x,F.rectAreaLength=S,F.hemiLength=y,F.numSunShadows=f,F.numDirectionalShadows=L,F.numPointShadows=A,F.numSpotShadows=d,F.numSpotMaps=w,F.numLightProbes=E,a.version=zl++)}function h(n,o){let v=0,u=0,g=0,f=0,b=0,p=0,m=o.matrixWorldInverse;for(let x=0,S=n.length;x<S;x++){let y=n[x];if(y.isSunLight){let L=a.sun[v];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(m),v++}else if(y.isDirectionalLight){let L=a.directional[u];L.direction.setFromMatrixPosition(y.matrixWorld),c.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(c),L.direction.transformDirection(m),u++}else if(y.isSpotLight){let L=a.spot[f];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(y.matrixWorld),c.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(c),L.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let L=a.rectArea[b];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(m),l.identity(),i.copy(y.matrixWorld),i.premultiply(m),l.extractRotation(i),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(l),L.halfHeight.applyMatrix4(l),b++}else if(y.isPointLight){let L=a.point[g];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let L=a.hemi[p];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(m),p++}}}return{setup:r,setupView:h,state:a}}function Vt(s){let t=new bl(s),e=[],a=[],c=[];function i(v){o.camera=v,e.length=0,a.length=0,c.length=0}function l(v){v.isLightProbeGrid?c.push(v):e.push(v)}function r(v){a.push(v)}function h(){t.setup(e),c.sort((v,u)=>v.priority-u.priority||v.id-u.id)}function n(v){t.setupView(e,v)}let o={lightsArray:e,shadowsArray:a,lightProbeGridArray:c,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:o,setupLights:h,setupLightsView:n,pushLight:l,pushShadow:r}}function xl(s){let t=new WeakMap;function e(c,i=0){let l=t.get(c),r;return l===void 0?(r=new Vt(s),t.set(c,[r])):i>=l.length?(r=new Vt(s),l.push(r)):r=l[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}var wl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cl=`uniform sampler2D shadow_pass;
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
}`,yl=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Al=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Et=new e0,N4=new k,f8=new k;function Ll(s,t,e){let a=new O2,c=new P1,i=new P1,l=new n0,r=new O5,h=new U5,n={},o=e.maxTextureSize,v={[W2]:I0,[I0]:W2,[v2]:v2},u=new g2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P1},radius:{value:4}},vertexShader:wl,fragmentShader:Cl}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let f=new A0;f.setAttribute("position",new N0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new B0(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T4;let m=this.type;this.render=function(A,d,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===L9&&(V1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=T4);let P=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(l3),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=m!==this.type;q&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(O=>O.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,O=A.length;V<O;V++){let j=A[V],N=j.shadow;if(N===void 0){V1("WebGLShadowMap:",j,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;c.copy(N.mapSize);let e1=N.getFrameExtents();c.multiply(e1),i.copy(N.mapSize),(c.x>o||c.y>o)&&(c.x>o&&(i.x=Math.floor(o/e1.x),c.x=i.x*e1.x,N.mapSize.x=i.x),c.y>o&&(i.y=Math.floor(o/e1.y),c.y=i.y*e1.y,N.mapSize.y=i.y));let U=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=U,N.map===null||q===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===G3){if(j.isPointLight){V1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new q0(c.x,c.y,{format:X2,type:i2,minFilter:R0,magFilter:R0,generateMipmaps:!1}),N.map.texture.name=j.name+".shadowMap",N.map.depthTexture=new H2(c.x,c.y,c2),N.map.depthTexture.name=j.name+".shadowMapDepth",N.map.depthTexture.format=_2,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=C0,N.map.depthTexture.magFilter=C0}else j.isPointLight?(N.map=new U4(c.x),N.map.depthTexture=new w4(c.x,s2)):(N.map=new q0(c.x,c.y),N.map.depthTexture=new H2(c.x,c.y,s2)),N.map.depthTexture.name=j.name+".shadowMap",N.map.depthTexture.format=_2,this.type===T4?(N.map.depthTexture.compareFunction=U?Q7:J7,N.map.depthTexture.minFilter=R0,N.map.depthTexture.magFilter=R0):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=C0,N.map.depthTexture.magFilter=C0);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==c.x||N.map.height!==c.y)&&N.map.setSize(c.x,c.y);let Q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();j.isPointLight!==!0&&N.updateMatrices(j,w);let t1=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let M1=0;M1<Q;M1++){let k1=N.getCamera(M1);if(j.isPointLight){let X=N.camera,p1=N.matrix,z1=j.distance||X.far;z1!==X.far&&(X.far=z1,X.updateProjectionMatrix()),N4.setFromMatrixPosition(j.matrixWorld),X.position.copy(N4),f8.copy(X.position),f8.add(yl[M1]),X.up.copy(Al[M1]),X.lookAt(f8),X.updateMatrixWorld(),p1.makeTranslation(-N4.x,-N4.y,-N4.z),Et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Et,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,M1),s.clear();else{M1===0&&(s.setRenderTarget(N.map),s.clear());let X=N.getViewport(M1);l.set(i.x*X.x,i.y*X.y,i.x*X.z,i.y*X.w),B.viewport(l)}a=N.getFrustum(M1),y(d,w,k1,j,t1,this.type)}N.isPointLightShadow!==!0&&this.type===G3&&x(N,w),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(P,E,F)};function x(A,d){let w=t.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new q0(c.x,c.y,{format:X2,type:i2}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(d,null,w,u,b,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(d,null,w,g,b,null)}function S(A,d,w,P){let E=null,F=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)E=F;else if(E=w.isPointLight===!0?h:r,s.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let B=E.uuid,q=d.uuid,V=n[B];V===void 0&&(V={},n[B]=V);let O=V[q];O===void 0&&(O=E.clone(),V[q]=O,d.addEventListener("dispose",L)),E=O}if(E.visible=d.visible,E.wireframe=d.wireframe,P===G3?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:v[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=s.properties.get(E);B.light=w}return E}function y(A,d,w,P,E,F){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===G3)&&(!A.frustumCulled||A.intersectsFrustum(a))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let V=t.update(A),O=A.material;if(Array.isArray(O)){let j=V.groups;for(let N=0,e1=j.length;N<e1;N++){let U=j[N],Q=O[U.materialIndex];if(Q&&Q.visible){let t1=S(A,Q,P,F);A.onBeforeShadow(s,A,d,w,V,t1,U),s.renderBufferDirect(w,null,V,t1,A,U),A.onAfterShadow(s,A,d,w,V,t1,U)}}}else if(O.visible){let j=S(A,O,P,F);A.onBeforeShadow(s,A,d,w,V,j,null),s.renderBufferDirect(w,null,V,j,A,null),A.onAfterShadow(s,A,d,w,V,j,null)}}let q=A.children;for(let V=0,O=q.length;V<O;V++)y(q[V],d,w,P,E,F)}function L(A){A.target.removeEventListener("dispose",L);for(let w in n){let P=n[w],E=A.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function Sl(s,t){function e(){let _=!1,K=new n0,G=null,n1=new n0(0,0,0,0);return{setMask:function(c1){G!==c1&&!_&&(s.colorMask(c1,c1,c1,c1),G=c1)},setLocked:function(c1){_=c1},setClear:function(c1,r1,A1,O1,s1){s1===!0&&(c1*=O1,r1*=O1,A1*=O1),K.set(c1,r1,A1,O1),n1.equals(K)===!1&&(s.clearColor(c1,r1,A1,O1),n1.copy(K))},reset:function(){_=!1,G=null,n1.set(-1,0,0,0)}}}function a(){let _=!1,K=!1,G=null,n1=null,c1=null;return{setReversed:function(r1){if(K!==r1){let A1=t.get("EXT_clip_control");r1?A1.clipControlEXT(A1.LOWER_LEFT_EXT,A1.ZERO_TO_ONE_EXT):A1.clipControlEXT(A1.LOWER_LEFT_EXT,A1.NEGATIVE_ONE_TO_ONE_EXT),K=r1;let O1=c1;c1=null,this.setClear(O1)}},getReversed:function(){return K},setTest:function(r1){r1?g1(s.DEPTH_TEST):C1(s.DEPTH_TEST)},setMask:function(r1){G!==r1&&!_&&(s.depthMask(r1),G=r1)},setFunc:function(r1){if(K&&(r1=it[r1]),n1!==r1){switch(r1){case C5:s.depthFunc(s.NEVER);break;case y5:s.depthFunc(s.ALWAYS);break;case A5:s.depthFunc(s.LESS);break;case H3:s.depthFunc(s.LEQUAL);break;case L5:s.depthFunc(s.EQUAL);break;case S5:s.depthFunc(s.GEQUAL);break;case _5:s.depthFunc(s.GREATER);break;case H5:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}n1=r1}},setLocked:function(r1){_=r1},setClear:function(r1){c1!==r1&&(c1=r1,K&&(r1=1-r1),s.clearDepth(r1))},reset:function(){_=!1,G=null,n1=null,c1=null,K=!1}}}function c(){let _=!1,K=null,G=null,n1=null,c1=null,r1=null,A1=null,O1=null,s1=null;return{setTest:function(S1){_||(S1?g1(s.STENCIL_TEST):C1(s.STENCIL_TEST))},setMask:function(S1){K!==S1&&!_&&(s.stencilMask(S1),K=S1)},setFunc:function(S1,I1,v1){(G!==S1||n1!==I1||c1!==v1)&&(s.stencilFunc(S1,I1,v1),G=S1,n1=I1,c1=v1)},setOp:function(S1,I1,v1){(r1!==S1||A1!==I1||O1!==v1)&&(s.stencilOp(S1,I1,v1),r1=S1,A1=I1,O1=v1)},setLocked:function(S1){_=S1},setClear:function(S1){s1!==S1&&(s.clearStencil(S1),s1=S1)},reset:function(){_=!1,K=null,G=null,n1=null,c1=null,r1=null,A1=null,O1=null,s1=null}}}let i=new e,l=new a,r=new c,h={},n=new WeakMap,o={},v={},u={},g=new WeakMap,f=[],b=null,p=!1,m=null,x=null,S=null,y=null,L=null,A=null,d=null,w=new N1(0,0,0),P=0,E=!1,F=null,B=null,q=null,V=null,O=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,e1=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(e1=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=e1>=1):U.indexOf("OpenGL ES")!==-1&&(e1=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=e1>=2);let Q=null,t1={},M1=s.getParameter(s.SCISSOR_BOX),k1=s.getParameter(s.VIEWPORT),X=new n0().fromArray(M1),p1=new n0().fromArray(k1);function z1(_,K,G,n1){let c1=new Uint8Array(4),r1=s.createTexture();s.bindTexture(_,r1),s.texParameteri(_,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(_,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let A1=0;A1<G;A1++)_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,n1,0,s.RGBA,s.UNSIGNED_BYTE,c1):s.texImage2D(K+A1,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,c1);return r1}let L1={};L1[s.TEXTURE_2D]=z1(s.TEXTURE_2D,s.TEXTURE_2D,1),L1[s.TEXTURE_CUBE_MAP]=z1(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),L1[s.TEXTURE_2D_ARRAY]=z1(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),L1[s.TEXTURE_3D]=z1(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),l.setClear(1),r.setClear(0),g1(s.DEPTH_TEST),l.setFunc(H3),L0(!1),i0(V7),g1(s.CULL_FACE),m0(l3);function g1(_){o[_]!==!0&&(s.enable(_),o[_]=!0)}function C1(_){o[_]!==!1&&(s.disable(_),o[_]=!1)}function h0(_,K){return u[_]!==K?(s.bindFramebuffer(_,K),u[_]=K,_===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=K),_===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=K),!0):!1}function _1(_,K){let G=f,n1=!1;if(_){G=g.get(K),G===void 0&&(G=[],g.set(K,G));let c1=_.textures;if(G.length!==c1.length||G[0]!==s.COLOR_ATTACHMENT0){for(let r1=0,A1=c1.length;r1<A1;r1++)G[r1]=s.COLOR_ATTACHMENT0+r1;G.length=c1.length,n1=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,n1=!0);n1&&s.drawBuffers(G)}function Y1(_){return b!==_?(s.useProgram(_),b=_,!0):!1}let K1={[r3]:s.FUNC_ADD,[_9]:s.FUNC_SUBTRACT,[H9]:s.FUNC_REVERSE_SUBTRACT};K1[V9]=s.MIN,K1[E9]=s.MAX;let B1={[T9]:s.ZERO,[F9]:s.ONE,[k9]:s.SRC_COLOR,[k7]:s.SRC_ALPHA,[I9]:s.SRC_ALPHA_SATURATE,[P9]:s.DST_COLOR,[D9]:s.DST_ALPHA,[Z9]:s.ONE_MINUS_SRC_COLOR,[Z7]:s.ONE_MINUS_SRC_ALPHA,[B9]:s.ONE_MINUS_DST_COLOR,[R9]:s.ONE_MINUS_DST_ALPHA,[N9]:s.CONSTANT_COLOR,[O9]:s.ONE_MINUS_CONSTANT_COLOR,[U9]:s.CONSTANT_ALPHA,[G9]:s.ONE_MINUS_CONSTANT_ALPHA};function m0(_,K,G,n1,c1,r1,A1,O1,s1,S1){if(_===l3){p===!0&&(C1(s.BLEND),p=!1);return}if(p===!1&&(g1(s.BLEND),p=!0),_!==S9){if(_!==m||S1!==E){if((x!==r3||L!==r3)&&(s.blendEquation(s.FUNC_ADD),x=r3,L=r3),S1)switch(_){case q3:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case E7:s.blendFunc(s.ONE,s.ONE);break;case T7:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case F7:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:T1("WebGLState: Invalid blending: ",_);break}else switch(_){case q3:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case E7:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case T7:T1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F7:T1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:T1("WebGLState: Invalid blending: ",_);break}S=null,y=null,A=null,d=null,w.set(0,0,0),P=0,m=_,E=S1}return}c1=c1||K,r1=r1||G,A1=A1||n1,(K!==x||c1!==L)&&(s.blendEquationSeparate(K1[K],K1[c1]),x=K,L=c1),(G!==S||n1!==y||r1!==A||A1!==d)&&(s.blendFuncSeparate(B1[G],B1[n1],B1[r1],B1[A1]),S=G,y=n1,A=r1,d=A1),(O1.equals(w)===!1||s1!==P)&&(s.blendColor(O1.r,O1.g,O1.b,s1),w.copy(O1),P=s1),m=_,E=!1}function o0(_,K){_.side===v2?C1(s.CULL_FACE):g1(s.CULL_FACE);let G=_.side===I0;K&&(G=!G),L0(G),_.blending===q3&&_.transparent===!1?m0(l3):m0(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),l.setFunc(_.depthFunc),l.setTest(_.depthTest),l.setMask(_.depthWrite),i.setMask(_.colorWrite);let n1=_.stencilWrite;r.setTest(n1),n1&&(r.setMask(_.stencilWriteMask),r.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),r.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),$(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?g1(s.SAMPLE_ALPHA_TO_COVERAGE):C1(s.SAMPLE_ALPHA_TO_COVERAGE)}function L0(_){F!==_&&(_?s.frontFace(s.CW):s.frontFace(s.CCW),F=_)}function i0(_){_!==y9?(g1(s.CULL_FACE),_!==B&&(_===V7?s.cullFace(s.BACK):_===A9?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):C1(s.CULL_FACE),B=_}function X0(_){_!==q&&(N&&s.lineWidth(_),q=_)}function $(_,K,G){_?(g1(s.POLYGON_OFFSET_FILL),(V!==K||O!==G)&&(V=K,O=G,l.getReversed()&&(K=-K,G=-G),s.polygonOffset(K,G))):C1(s.POLYGON_OFFSET_FILL)}function E1(_){_?g1(s.SCISSOR_TEST):C1(s.SCISSOR_TEST)}function F1(_){_===void 0&&(_=s.TEXTURE0+j-1),Q!==_&&(s.activeTexture(_),Q=_)}function a0(_,K,G){G===void 0&&(Q===null?G=s.TEXTURE0+j-1:G=Q);let n1=t1[G];n1===void 0&&(n1={type:void 0,texture:void 0},t1[G]=n1),(n1.type!==_||n1.texture!==K)&&(Q!==G&&(s.activeTexture(G),Q=G),s.bindTexture(_,K||L1[_]),n1.type=_,n1.texture=K)}function T(){let _=t1[Q];_!==void 0&&_.type!==void 0&&(s.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function M0(){try{s.compressedTexImage2D(...arguments)}catch(_){T1("WebGLState:",_)}}function s0(){try{s.compressedTexImage3D(...arguments)}catch(_){T1("WebGLState:",_)}}function t0(){try{s.texSubImage2D(...arguments)}catch(_){T1("WebGLState:",_)}}function i1(){try{s.texSubImage3D(...arguments)}catch(_){T1("WebGLState:",_)}}function v0(){try{s.compressedTexSubImage2D(...arguments)}catch(_){T1("WebGLState:",_)}}function H1(){try{s.compressedTexSubImage3D(...arguments)}catch(_){T1("WebGLState:",_)}}function D1(){try{s.texStorage2D(...arguments)}catch(_){T1("WebGLState:",_)}}function C(){try{s.texStorage3D(...arguments)}catch(_){T1("WebGLState:",_)}}function z(){try{s.texImage2D(...arguments)}catch(_){T1("WebGLState:",_)}}function D(){try{s.texImage3D(...arguments)}catch(_){T1("WebGLState:",_)}}function a1(_){return v[_]!==void 0?v[_]:s.getParameter(_)}function J(_,K){v[_]!==K&&(s.pixelStorei(_,K),v[_]=K)}function l1(_){X.equals(_)===!1&&(s.scissor(_.x,_.y,_.z,_.w),X.copy(_))}function u1(_){p1.equals(_)===!1&&(s.viewport(_.x,_.y,_.z,_.w),p1.copy(_))}function W(_,K){let G=n.get(K);G===void 0&&(G=new WeakMap,n.set(K,G));let n1=G.get(_);n1===void 0&&(n1=s.getUniformBlockIndex(K,_.name),s.uniformBlockBinding(K,n1,n1),G.set(_,n1))}function Y(_,K,G){let c1=n.get(K).get(_);h[c1]!==G&&(s.bindBufferBase(s.UNIFORM_BUFFER,c1,G),h[c1]=G)}function h1(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),o={},v={},Q=null,t1={},u={},h={},g=new WeakMap,f=[],b=null,p=!1,m=null,x=null,S=null,y=null,L=null,A=null,d=null,w=new N1(0,0,0),P=0,E=!1,F=null,B=null,q=null,V=null,O=null,X.set(0,0,s.canvas.width,s.canvas.height),p1.set(0,0,s.canvas.width,s.canvas.height),i.reset(),l.reset(),r.reset()}return{buffers:{color:i,depth:l,stencil:r},enable:g1,disable:C1,bindFramebuffer:h0,drawBuffers:_1,useProgram:Y1,setBlending:m0,setMaterial:o0,setFlipSided:L0,setCullFace:i0,setLineWidth:X0,setPolygonOffset:$,setScissorTest:E1,activeTexture:F1,bindTexture:a0,unbindTexture:T,compressedTexImage2D:M0,compressedTexImage3D:s0,texImage2D:z,texImage3D:D,pixelStorei:J,getParameter:a1,updateUBOMapping:W,uniformBlockBinding:Y,texStorage2D:D1,texStorage3D:C,texSubImage2D:t0,texSubImage3D:i1,compressedTexSubImage2D:v0,compressedTexSubImage3D:H1,scissor:l1,viewport:u1,reset:h1}}function _l(s,t,e,a,c,i,l){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),n=new P1,o=new WeakMap,v=new Set,u,g=new WeakMap,f=new Set,b=new FinalizationRegistry(C=>f.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,z){return p?new OffscreenCanvas(C,z):m4("canvas")}function x(C,z,D){let a1=1,J=D1(C);if((J.width>D||J.height>D)&&(a1=D/Math.max(J.width,J.height)),a1<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let l1=Math.floor(a1*J.width),u1=Math.floor(a1*J.height);u===void 0&&(u=m(l1,u1));let W=z?m(l1,u1):u;return W.width=l1,W.height=u1,W.getContext("2d").drawImage(C,0,0,l1,u1),V1("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+l1+"x"+u1+")."),W}else return"data"in C&&V1("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){s.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(C,z,D,a1,J,l1=!1){if(C!==null){if(s[C]!==void 0)return s[C];V1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let u1;a1&&(u1=t.get("EXT_texture_norm16"),u1||V1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=z;if(z===s.RED&&(D===s.FLOAT&&(W=s.R32F),D===s.HALF_FLOAT&&(W=s.R16F),D===s.UNSIGNED_BYTE&&(W=s.R8),D===s.UNSIGNED_SHORT&&u1&&(W=u1.R16_EXT),D===s.SHORT&&u1&&(W=u1.R16_SNORM_EXT)),z===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.R8UI),D===s.UNSIGNED_SHORT&&(W=s.R16UI),D===s.UNSIGNED_INT&&(W=s.R32UI),D===s.BYTE&&(W=s.R8I),D===s.SHORT&&(W=s.R16I),D===s.INT&&(W=s.R32I)),z===s.RG&&(D===s.FLOAT&&(W=s.RG32F),D===s.HALF_FLOAT&&(W=s.RG16F),D===s.UNSIGNED_BYTE&&(W=s.RG8),D===s.UNSIGNED_SHORT&&u1&&(W=u1.RG16_EXT),D===s.SHORT&&u1&&(W=u1.RG16_SNORM_EXT)),z===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RG8UI),D===s.UNSIGNED_SHORT&&(W=s.RG16UI),D===s.UNSIGNED_INT&&(W=s.RG32UI),D===s.BYTE&&(W=s.RG8I),D===s.SHORT&&(W=s.RG16I),D===s.INT&&(W=s.RG32I)),z===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RGB8UI),D===s.UNSIGNED_SHORT&&(W=s.RGB16UI),D===s.UNSIGNED_INT&&(W=s.RGB32UI),D===s.BYTE&&(W=s.RGB8I),D===s.SHORT&&(W=s.RGB16I),D===s.INT&&(W=s.RGB32I)),z===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),D===s.UNSIGNED_INT&&(W=s.RGBA32UI),D===s.BYTE&&(W=s.RGBA8I),D===s.SHORT&&(W=s.RGBA16I),D===s.INT&&(W=s.RGBA32I)),z===s.RGB&&(D===s.UNSIGNED_SHORT&&u1&&(W=u1.RGB16_EXT),D===s.SHORT&&u1&&(W=u1.RGB16_SNORM_EXT),D===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),z===s.RGBA){let Y=l1?u4:W1.getTransfer(J);D===s.FLOAT&&(W=s.RGBA32F),D===s.HALF_FLOAT&&(W=s.RGBA16F),D===s.UNSIGNED_BYTE&&(W=Y===Q1?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT&&u1&&(W=u1.RGBA16_EXT),D===s.SHORT&&u1&&(W=u1.RGBA16_SNORM_EXT),D===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function d(C,z){let D;return C?z===null||z===s2||z===n3?D=s.DEPTH24_STENCIL8:z===c2?D=s.DEPTH32F_STENCIL8:z===X3&&(D=s.DEPTH24_STENCIL8,V1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===s2||z===n3?D=s.DEPTH_COMPONENT24:z===c2?D=s.DEPTH_COMPONENT32F:z===X3&&(D=s.DEPTH_COMPONENT16),D}function w(C,z){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==C0&&C.minFilter!==R0?Math.log2(Math.max(z.width,z.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?z.mipmaps.length:1}function P(C){let z=new WeakRef(C);a.get(C).__ref=z,f.add(z),b.register(C,z,z)}function E(C){let z=a.get(C).__ref;z!==void 0&&(f.delete(z),b.unregister(z))}function F(C){q(C.target)}function B(C){V(C.target)}function q(C){C.removeEventListener("dispose",F),E(C),j(C),C.isVideoTexture&&o.delete(C),C.isHTMLTexture&&v.delete(C)}function V(C){C.removeEventListener("dispose",B),E(C),e1(C)}function O(){for(let C of f){let z=C.deref();z!==void 0&&(z.isRenderTarget===!0?V(z):q(z))}f.clear(),v.clear()}function j(C){let z=a.get(C);if(z.__webglInit===void 0)return;let D=C.source,a1=g.get(D);if(a1){let J=a1[z.__cacheKey];J.usedTimes--,J.usedTimes===0&&N(C),Object.keys(a1).length===0&&g.delete(D)}a.remove(C)}function N(C){let z=a.get(C);s.deleteTexture(z.__webglTexture);let D=C.source,a1=g.get(D);delete a1[z.__cacheKey],l.memory.textures--}function e1(C){let z=a.get(C);z.__depthDisposeCallback&&z.__depthDisposeCallback();let D=C.depthTexture;if(D&&D.renderTarget===C&&q(D),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(z.__webglFramebuffer[J]))for(let l1=0;l1<z.__webglFramebuffer[J].length;l1++)s.deleteFramebuffer(z.__webglFramebuffer[J][l1]);else s.deleteFramebuffer(z.__webglFramebuffer[J]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[J])}else{if(Array.isArray(z.__webglFramebuffer))for(let J=0;J<z.__webglFramebuffer.length;J++)s.deleteFramebuffer(z.__webglFramebuffer[J]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let J=0;J<z.__webglColorRenderbuffer.length;J++)z.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[J]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let a1=C.textures;for(let J=0,l1=a1.length;J<l1;J++){let u1=a.get(a1[J]);u1.__webglTexture&&(s.deleteTexture(u1.__webglTexture),l.memory.textures--),a.remove(a1[J])}a.remove(C)}let U=0;function Q(){U=0}function t1(){return U}function M1(C){U=C}function k1(){let C=U;return C>=c.maxTextures&&V1("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+c.maxTextures),U+=1,C}function X(C){let z=[];return z.push(C.wrapS),z.push(C.wrapT),z.push(C.wrapR||0),z.push(C.magFilter),z.push(C.minFilter),z.push(C.anisotropy),z.push(C.internalFormat),z.push(C.format),z.push(C.type),z.push(C.generateMipmaps),z.push(C.mipmapsAutoUpdate),z.push(C.premultiplyAlpha),z.push(C.flipY),z.push(C.unpackAlignment),z.push(C.colorSpace),z.join()}function p1(C,z){let D=a.get(C);if(C.isVideoTexture&&v0(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&D.__version!==C.version){let a1=C.image;if(a1===null)V1("WebGLRenderer: Texture marked for update but no image data found.");else if(a1.complete===!1)V1("WebGLRenderer: Texture marked for update but image is incomplete");else{o0(D,C,z);return}}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+z)}function z1(C,z){let D=a.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){o0(D,C,z);return}else C.isExternalTexture&&(D.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+z)}function L1(C,z){let D=a.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&D.__version!==C.version){o0(D,C,z);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+z)}function g1(C,z){let D=a.get(C);if(C.version>0&&D.__version!==C.version){L0(D,C,z);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+z)}let C1={[V5]:s.REPEAT,[u2]:s.CLAMP_TO_EDGE,[E5]:s.MIRRORED_REPEAT},h0={[C0]:s.NEAREST,[X9]:s.NEAREST_MIPMAP_NEAREST,[k4]:s.NEAREST_MIPMAP_LINEAR,[R0]:s.LINEAR,[l6]:s.LINEAR_MIPMAP_NEAREST,[V2]:s.LINEAR_MIPMAP_LINEAR},_1={[J9]:s.NEVER,[$7]:s.ALWAYS,[Q9]:s.LESS,[J7]:s.LEQUAL,[$9]:s.EQUAL,[Q7]:s.GEQUAL,[tt]:s.GREATER,[et]:s.NOTEQUAL};function Y1(C,z){if(z.type===c2&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===R0||z.magFilter===l6||z.magFilter===k4||z.magFilter===V2||z.minFilter===R0||z.minFilter===l6||z.minFilter===k4||z.minFilter===V2)&&V1("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,C1[z.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,C1[z.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,C1[z.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,h0[z.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,h0[z.minFilter]),z.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,_1[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===C0||z.minFilter!==k4&&z.minFilter!==V2||z.type===c2&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||a.get(z).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,c.getMaxAnisotropy())),a.get(z).__currentAnisotropy=z.anisotropy}}}function K1(C,z){let D=!1;C.__webglInit===void 0&&(C.__webglInit=!0,z.addEventListener("dispose",F),P(z));let a1=z.source,J=g.get(a1);J===void 0&&(J={},g.set(a1,J));let l1=X(z);if(l1!==C.__cacheKey){J[l1]===void 0&&(J[l1]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,D=!0),J[l1].usedTimes++;let u1=J[C.__cacheKey];u1!==void 0&&(J[C.__cacheKey].usedTimes--,u1.usedTimes===0&&N(z)),C.__cacheKey=l1,C.__webglTexture=J[l1].texture}return D}function B1(C,z,D){return Math.floor(Math.floor(C/D)/z)}function m0(C,z,D,a1){let l1=C.updateRanges;if(l1.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,z.width,z.height,D,a1,z.data);else{l1.sort((_,K)=>_.start-K.start);let u1=0;for(let _=1;_<l1.length;_++){let K=l1[u1],G=l1[_],n1=K.start+K.count,c1=B1(G.start,z.width,4),r1=B1(K.start,z.width,4);G.start<=n1+1&&c1===r1&&B1(G.start+G.count-1,z.width,4)===c1?K.count=Math.max(K.count,G.start+G.count-K.start):(++u1,l1[u1]=G)}l1.length=u1+1;let W=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),h1=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,z.width);for(let _=0,K=l1.length;_<K;_++){let G=l1[_],n1=Math.floor(G.start/4),c1=Math.ceil(G.count/4),r1=n1%z.width,A1=Math.floor(n1/z.width),O1=c1,s1=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,r1),e.pixelStorei(s.UNPACK_SKIP_ROWS,A1),e.texSubImage2D(s.TEXTURE_2D,0,r1,A1,O1,s1,D,a1,z.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,W),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,h1)}}function o0(C,z,D){let a1=s.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(a1=s.TEXTURE_2D_ARRAY),z.isData3DTexture&&(a1=s.TEXTURE_3D);let J=K1(C,z),l1=z.source;e.bindTexture(a1,C.__webglTexture,s.TEXTURE0+D);let u1=a.get(l1);if(l1.version!==u1.__version||J===!0){if(e.activeTexture(s.TEXTURE0+D),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let s1=W1.getPrimaries(W1.workingColorSpace),S1=z.colorSpace===T2?null:W1.getPrimaries(z.colorSpace),I1=z.colorSpace===T2||s1===S1?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,I1)}e.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment);let Y=x(z.image,!1,c.maxTextureSize);Y=H1(z,Y);let h1=i.convert(z.format,z.colorSpace),_=i.convert(z.type),K=A(z.internalFormat,h1,_,z.normalized,z.colorSpace,z.isVideoTexture);Y1(a1,z);let G,n1=z.mipmaps,c1=z.isVideoTexture!==!0,r1=u1.__version===void 0||J===!0,A1=l1.dataReady,O1=w(z,Y);if(z.isDepthTexture)K=d(z.format===E2,z.type),r1&&(c1?e.texStorage2D(s.TEXTURE_2D,1,K,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,K,Y.width,Y.height,0,h1,_,null));else if(z.isDataTexture)if(n1.length>0){c1&&r1&&e.texStorage2D(s.TEXTURE_2D,O1,K,n1[0].width,n1[0].height);for(let s1=0,S1=n1.length;s1<S1;s1++)G=n1[s1],c1?A1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,G.width,G.height,h1,_,G.data):e.texImage2D(s.TEXTURE_2D,s1,K,G.width,G.height,0,h1,_,G.data);z.generateMipmaps=!1}else c1?(r1&&e.texStorage2D(s.TEXTURE_2D,O1,K,Y.width,Y.height),A1&&m0(z,Y,h1,_)):e.texImage2D(s.TEXTURE_2D,0,K,Y.width,Y.height,0,h1,_,Y.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){c1&&r1&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O1,K,n1[0].width,n1[0].height,Y.depth);for(let s1=0,S1=n1.length;s1<S1;s1++)if(G=n1[s1],z.format!==l2)if(h1!==null)if(c1){if(A1)if(z.layerUpdates.size>0){let I1=o8(G.width,G.height,z.format,z.type);for(let v1 of z.layerUpdates){let $1=G.data.subarray(v1*I1/G.data.BYTES_PER_ELEMENT,(v1+1)*I1/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,v1,G.width,G.height,1,h1,$1)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,0,G.width,G.height,Y.depth,h1,G.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,s1,K,G.width,G.height,Y.depth,0,G.data,0,0);else V1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else c1?A1&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,0,G.width,G.height,Y.depth,h1,_,G.data):e.texImage3D(s.TEXTURE_2D_ARRAY,s1,K,G.width,G.height,Y.depth,0,h1,_,G.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{c1&&r1&&e.texStorage2D(s.TEXTURE_2D,O1,K,n1[0].width,n1[0].height);for(let s1=0,S1=n1.length;s1<S1;s1++)G=n1[s1],z.format!==l2?h1!==null?c1?A1&&e.compressedTexSubImage2D(s.TEXTURE_2D,s1,0,0,G.width,G.height,h1,G.data):e.compressedTexImage2D(s.TEXTURE_2D,s1,K,G.width,G.height,0,G.data):V1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):c1?A1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,G.width,G.height,h1,_,G.data):e.texImage2D(s.TEXTURE_2D,s1,K,G.width,G.height,0,h1,_,G.data)}else if(z.isDataArrayTexture)if(c1){if(r1&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O1,K,Y.width,Y.height,Y.depth),A1)if(z.layerUpdates.size>0){let s1=o8(Y.width,Y.height,z.format,z.type);for(let S1 of z.layerUpdates){let I1=Y.data.subarray(S1*s1/Y.data.BYTES_PER_ELEMENT,(S1+1)*s1/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,S1,Y.width,Y.height,1,h1,_,I1)}z.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,h1,_,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,Y.width,Y.height,Y.depth,0,h1,_,Y.data);else if(z.isData3DTexture)c1?(r1&&e.texStorage3D(s.TEXTURE_3D,O1,K,Y.width,Y.height,Y.depth),A1&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,h1,_,Y.data)):e.texImage3D(s.TEXTURE_3D,0,K,Y.width,Y.height,Y.depth,0,h1,_,Y.data);else if(z.isFramebufferTexture){if(r1)if(c1)e.texStorage2D(s.TEXTURE_2D,O1,K,Y.width,Y.height);else{let s1=Y.width,S1=Y.height;for(let I1=0;I1<O1;I1++)e.texImage2D(s.TEXTURE_2D,I1,K,s1,S1,0,h1,_,null),s1>>=1,S1>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in s){let s1=s.canvas;if(s1.hasAttribute("layoutsubtree")||s1.setAttribute("layoutsubtree","true"),Y.parentNode!==s1){s1.appendChild(Y),v.add(z),s1.onpaint=S1=>{let I1=S1.changedElements;for(let v1 of v)I1.includes(v1.image)&&(v1.needsUpdate=!0)},s1.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Y);else{let I1=s.RGBA,v1=s.RGBA,$1=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,I1,v1,$1,Y)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(n1.length>0){if(c1&&r1){let s1=D1(n1[0]);e.texStorage2D(s.TEXTURE_2D,O1,K,s1.width,s1.height)}for(let s1=0,S1=n1.length;s1<S1;s1++)G=n1[s1],c1?A1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,h1,_,G):e.texImage2D(s.TEXTURE_2D,s1,K,h1,_,G);z.generateMipmaps=!1}else if(c1){if(r1){let s1=D1(Y);e.texStorage2D(s.TEXTURE_2D,O1,K,s1.width,s1.height)}A1&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,h1,_,Y)}else e.texImage2D(s.TEXTURE_2D,0,K,h1,_,Y);S(z)&&z.mipmapsAutoUpdate===!0&&y(a1),u1.__version=l1.version,z.onUpdate&&z.onUpdate(z)}C.__version=z.version}function L0(C,z,D){if(z.image.length!==6)return;let a1=K1(C,z),J=z.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+D);let l1=a.get(J);if(J.version!==l1.__version||a1===!0){e.activeTexture(s.TEXTURE0+D);let u1=W1.getPrimaries(W1.workingColorSpace),W=z.colorSpace===T2?null:W1.getPrimaries(z.colorSpace),Y=z.colorSpace===T2||u1===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let h1=z.isCompressedTexture||z.image[0].isCompressedTexture,_=z.image[0]&&z.image[0].isDataTexture,K=[];for(let v1=0;v1<6;v1++)!h1&&!_?K[v1]=x(z.image[v1],!0,c.maxCubemapSize):K[v1]=_?z.image[v1].image:z.image[v1],K[v1]=H1(z,K[v1]);let G=K[0],n1=i.convert(z.format,z.colorSpace),c1=i.convert(z.type),r1=A(z.internalFormat,n1,c1,z.normalized,z.colorSpace),A1=z.isVideoTexture!==!0,O1=l1.__version===void 0||a1===!0,s1=J.dataReady,S1=w(z,G);Y1(s.TEXTURE_CUBE_MAP,z);let I1;if(z.isDepthTexture){if(r1=d(z.format===E2,z.type),O1)if(A1)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,r1,G.width,G.height);else for(let v1=0;v1<6;v1++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,r1,G.width,G.height,0,n1,c1,null)}else if(h1){A1&&O1&&e.texStorage2D(s.TEXTURE_CUBE_MAP,S1,r1,G.width,G.height);for(let v1=0;v1<6;v1++){I1=K[v1].mipmaps;for(let $1=0;$1<I1.length;$1++){let b0=I1[$1];z.format!==l2?n1!==null?A1?s1&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1,0,0,b0.width,b0.height,n1,b0.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1,r1,b0.width,b0.height,0,b0.data):V1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1,0,0,b0.width,b0.height,n1,c1,b0.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1,r1,b0.width,b0.height,0,n1,c1,b0.data)}}}else{if(I1=z.mipmaps,A1&&O1){I1.length>0&&S1++;let v1=D1(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,S1,r1,v1.width,v1.height)}for(let v1=0;v1<6;v1++)if(_){A1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,0,0,K[v1].width,K[v1].height,n1,c1,K[v1].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,r1,K[v1].width,K[v1].height,0,n1,c1,K[v1].data);for(let $1=0;$1<I1.length;$1++){let F2=I1[$1].image[v1].image;A1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1+1,0,0,F2.width,F2.height,n1,c1,F2.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1+1,r1,F2.width,F2.height,0,n1,c1,F2.data)}}else{A1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,0,0,n1,c1,K[v1]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,0,r1,n1,c1,K[v1]);for(let $1=0;$1<I1.length;$1++){let b0=I1[$1];A1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1+1,0,0,n1,c1,b0.image[v1]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+v1,$1+1,r1,n1,c1,b0.image[v1])}}}S(z)&&z.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),l1.__version=J.version,z.onUpdate&&z.onUpdate(z)}C.__version=z.version}function i0(C,z,D,a1,J,l1){let u1=i.convert(D.format,D.colorSpace),W=i.convert(D.type),Y=A(D.internalFormat,u1,W,D.normalized,D.colorSpace),h1=a.get(z),_=a.get(D);if(_.__renderTarget=z,!h1.__hasExternalTextures){let K=Math.max(1,z.width>>l1),G=Math.max(1,z.height>>l1);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,l1,Y,K,G,z.depth,0,u1,W,null):e.texImage2D(J,l1,Y,K,G,0,u1,W,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),i1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,a1,J,_.__webglTexture,0,t0(z)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,a1,J,_.__webglTexture,l1),e.bindFramebuffer(s.FRAMEBUFFER,null)}function X0(C,z,D){if(s.bindRenderbuffer(s.RENDERBUFFER,C),z.depthBuffer){let a1=z.depthTexture,J=a1&&a1.isDepthTexture?a1.type:null,l1=d(z.stencilBuffer,J),u1=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;i1(z)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,t0(z),l1,z.width,z.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,t0(z),l1,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,l1,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,u1,s.RENDERBUFFER,C)}else{let a1=z.textures;for(let J=0;J<a1.length;J++){let l1=a1[J],u1=i.convert(l1.format,l1.colorSpace),W=i.convert(l1.type),Y=A(l1.internalFormat,u1,W,l1.normalized,l1.colorSpace);i1(z)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,t0(z),Y,z.width,z.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,t0(z),Y,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,Y,z.width,z.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $(C,z,D){let a1=z.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=a.get(z.depthTexture);J.__renderTarget=z;let l1=a1?z.depthTexture.image[0]:z.depthTexture.image;(!J.__webglTexture||l1.width!==z.width||l1.height!==z.height)&&(l1.width=z.width,l1.height=z.height,z.depthTexture.needsUpdate=!0),a1?g1(z.depthTexture,0):p1(z.depthTexture,0);let u1=J.__webglTexture,W=t0(z),Y=a1?s.TEXTURE_CUBE_MAP_POSITIVE_X+D:s.TEXTURE_2D,h1=z.depthTexture.format===E2?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(z.depthTexture.format===_2)i1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,h1,Y,u1,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,h1,Y,u1,0);else if(z.depthTexture.format===E2)i1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,h1,Y,u1,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,h1,Y,u1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function E1(C){let z=a.get(C),D=C.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==C.depthTexture){let a1=C.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),a1){let J=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,a1.removeEventListener("dispose",J)};a1.addEventListener("dispose",J),z.__depthDisposeCallback=J}z.__boundDepthTexture=a1}if(C.depthTexture&&!z.__autoAllocateDepthBuffer)if(D)for(let a1=0;a1<6;a1++)$(z.__webglFramebuffer[a1],C,a1);else C.texture.mipmaps.length>0?$(z.__webglFramebuffer[0],C,0):$(z.__webglFramebuffer,C,0);else if(D){z.__webglDepthbuffer=[];for(let a1=0;a1<6;a1++)if(e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[a1]),z.__webglDepthbuffer[a1]===void 0)z.__webglDepthbuffer[a1]=s.createRenderbuffer(),X0(z.__webglDepthbuffer[a1],C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,l1=z.__webglDepthbuffer[a1];s.bindRenderbuffer(s.RENDERBUFFER,l1),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,l1)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=s.createRenderbuffer(),X0(z.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,l1=z.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,l1),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,l1)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function F1(C,z,D){let a1=a.get(C);z!==void 0&&i0(a1.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&E1(C)}function a0(C){let z=C.texture,D=a.get(C),a1=a.get(z);C.addEventListener("dispose",B),P(C);let J=C.textures,l1=C.isWebGLCubeRenderTarget===!0,u1=J.length>1;if(u1||(a1.__webglTexture===void 0&&(a1.__webglTexture=s.createTexture()),a1.__version=z.version,l.memory.textures++),l1){D.__webglFramebuffer=[];for(let W=0;W<6;W++)if(z.mipmaps.length>0){D.__webglFramebuffer[W]=[];for(let Y=0;Y<z.mipmaps.length;Y++)D.__webglFramebuffer[W][Y]=s.createFramebuffer()}else D.__webglFramebuffer[W]=s.createFramebuffer()}else{if(z.mipmaps.length>0){D.__webglFramebuffer=[];for(let W=0;W<z.mipmaps.length;W++)D.__webglFramebuffer[W]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(u1)for(let W=0,Y=J.length;W<Y;W++){let h1=a.get(J[W]);h1.__webglTexture===void 0&&(h1.__webglTexture=s.createTexture(),l.memory.textures++)}if(C.samples>0&&i1(C)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let W=0;W<J.length;W++){let Y=J[W];D.__webglColorRenderbuffer[W]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[W]);let h1=i.convert(Y.format,Y.colorSpace),_=i.convert(Y.type),K=A(Y.internalFormat,h1,_,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),G=t0(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,G,K,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,D.__webglColorRenderbuffer[W])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),X0(D.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(l1){e.bindTexture(s.TEXTURE_CUBE_MAP,a1.__webglTexture),Y1(s.TEXTURE_CUBE_MAP,z);for(let W=0;W<6;W++)if(z.mipmaps.length>0)for(let Y=0;Y<z.mipmaps.length;Y++)i0(D.__webglFramebuffer[W][Y],C,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else i0(D.__webglFramebuffer[W],C,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);S(z)?y(s.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}else if(u1){for(let W=0,Y=J.length;W<Y;W++){let h1=J[W],_=a.get(h1),K=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,_.__webglTexture),Y1(K,h1),i0(D.__webglFramebuffer,C,h1,s.COLOR_ATTACHMENT0+W,K,0),S(h1)&&y(K)}e.unbindTexture()}else{let W=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,a1.__webglTexture),Y1(W,z),z.mipmaps.length>0)for(let Y=0;Y<z.mipmaps.length;Y++)i0(D.__webglFramebuffer[Y],C,z,s.COLOR_ATTACHMENT0,W,Y);else i0(D.__webglFramebuffer,C,z,s.COLOR_ATTACHMENT0,W,0);S(z)?y(W):z.mipmaps.length>0&&s.texParameteri(W,s.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&E1(C)}function T(C){let z=C.textures;for(let D=0,a1=z.length;D<a1;D++){let J=z[D];if(S(J)&&J.mipmapsAutoUpdate===!0){let l1=L(C),u1=a.get(J).__webglTexture;e.bindTexture(l1,u1),y(l1),e.unbindTexture()}}}let M0=[];function s0(C){if(C.samples>0){if(i1(C)===!1){let z=C.textures,D=C.width,a1=C.height,J=s.COLOR_BUFFER_BIT,l1=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,u1=a.get(C),W=z.length>1;if(W)for(let h1=0;h1<z.length;h1++)e.bindFramebuffer(s.FRAMEBUFFER,u1.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+h1,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,u1.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+h1,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,u1.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,u1.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,u1.__webglFramebuffer);for(let h1=0;h1<z.length;h1++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),W){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,u1.__webglColorRenderbuffer[h1]);let _=a.get(z[h1]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_,0)}s.blitFramebuffer(0,0,D,a1,0,0,D,a1,J,s.NEAREST),h===!0&&(M0.length=0,M0.push(s.COLOR_ATTACHMENT0+h1),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&M0.push(l1),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,M0))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),W)for(let h1=0;h1<z.length;h1++){e.bindFramebuffer(s.FRAMEBUFFER,u1.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+h1,s.RENDERBUFFER,u1.__webglColorRenderbuffer[h1]);let _=a.get(z[h1]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,u1.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+h1,s.TEXTURE_2D,_,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,u1.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&h){let z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[z])}}}function t0(C){return Math.min(c.maxSamples,C.samples)}function i1(C){let z=a.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function v0(C){let z=l.render.frame;o.get(C)!==z&&(o.set(C,z),C.update())}function H1(C,z){let D=C.colorSpace,a1=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||D!==o4&&D!==T2&&(W1.getTransfer(D)===Q1?(a1!==l2||J!==O0)&&V1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):T1("WebGLTextures: Unsupported texture color space:",D)),z}function D1(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(n.width=C.naturalWidth||C.width,n.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(n.width=C.displayWidth,n.height=C.displayHeight):(n.width=C.width,n.height=C.height),n}this.allocateTextureUnit=k1,this.resetTextureUnits=Q,this.getTextureUnits=t1,this.setTextureUnits=M1,this.setTexture2D=p1,this.setTexture2DArray=z1,this.setTexture3D=L1,this.setTextureCube=g1,this.rebindTextures=F1,this.setupRenderTarget=a0,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=s0,this.setupDepthRenderbuffer=E1,this.setupFrameBufferTexture=i0,this.useMultisampledRTT=i1,this.dispose=O}function Hl(s,t){function e(a,c=T2){let i,l=W1.getTransfer(c);if(a===O0)return s.UNSIGNED_BYTE;if(a===h6)return s.UNSIGNED_SHORT_4_4_4_4;if(a===n6)return s.UNSIGNED_SHORT_5_5_5_1;if(a===W7)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===X7)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===G7)return s.BYTE;if(a===q7)return s.SHORT;if(a===X3)return s.UNSIGNED_SHORT;if(a===r6)return s.INT;if(a===s2)return s.UNSIGNED_INT;if(a===c2)return s.FLOAT;if(a===i2)return s.HALF_FLOAT;if(a===j7)return s.ALPHA;if(a===Y7)return s.RGB;if(a===l2)return s.RGBA;if(a===_2)return s.DEPTH_COMPONENT;if(a===E2)return s.DEPTH_STENCIL;if(a===K7)return s.RED;if(a===o6)return s.RED_INTEGER;if(a===X2)return s.RG;if(a===u6)return s.RG_INTEGER;if(a===m6)return s.RGBA_INTEGER;if(a===Z4||a===D4||a===R4||a===P4)if(l===Q1)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(a===Z4)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===D4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===R4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===P4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(a===Z4)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===D4)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===R4)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===P4)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===p6||a===g6||a===v6||a===d6)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(a===p6)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===g6)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===v6)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===d6)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===f6||a===z6||a===M6||a===b6||a===x6||a===B4||a===w6)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(a===f6||a===z6)return l===Q1?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(a===M6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(a===b6)return i.COMPRESSED_R11_EAC;if(a===x6)return i.COMPRESSED_SIGNED_R11_EAC;if(a===B4)return i.COMPRESSED_RG11_EAC;if(a===w6)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===C6||a===y6||a===A6||a===L6||a===S6||a===_6||a===H6||a===V6||a===E6||a===T6||a===F6||a===k6||a===Z6||a===D6)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(a===C6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===y6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===A6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===L6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===S6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===_6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===H6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===V6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===E6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===T6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===F6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===k6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Z6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===D6)return l===Q1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===R6||a===P6||a===B6)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(a===R6)return l===Q1?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===P6)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===B6)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===I6||a===N6||a===I4||a===O6)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(a===I6)return i.COMPRESSED_RED_RGTC1_EXT;if(a===N6)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===I4)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===O6)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===n3?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:e}}var Vl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,El=`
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

}`,y8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let a=new C4(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,a=new g2({vertexShader:Vl,fragmentShader:El,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B0(new y4(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A8=class extends m2{constructor(t,e){super();let a=this,c=null,i=1,l=null,r="local-floor",h=1,n=null,o=null,v=null,u=null,g=null,f=null,b=typeof XRWebGLBinding<"u",p=new y8,m={},x=e.getContextAttributes(),S=null,y=null,L=[],A=[],d=new P1,w=null,P=null,E=new T0;E.viewport=new n0;let F=new T0;F.viewport=new n0;let B=[E,F],q=new a6,V=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let p1=L[X];return p1===void 0&&(p1=new Z3,L[X]=p1),p1.getTargetRaySpace()},this.getControllerGrip=function(X){let p1=L[X];return p1===void 0&&(p1=new Z3,L[X]=p1),p1.getGripSpace()},this.getHand=function(X){let p1=L[X];return p1===void 0&&(p1=new Z3,L[X]=p1),p1.getHandSpace()};function j(X){let p1=A.indexOf(X.inputSource);if(p1===-1)return;let z1=L[p1];z1!==void 0&&(z1.update(X.inputSource,X.frame,n||l),z1.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){c.removeEventListener("select",j),c.removeEventListener("selectstart",j),c.removeEventListener("selectend",j),c.removeEventListener("squeeze",j),c.removeEventListener("squeezestart",j),c.removeEventListener("squeezeend",j),c.removeEventListener("end",N),c.removeEventListener("inputsourceschange",e1);for(let X=0;X<L.length;X++){let p1=A[X];p1!==null&&(A[X]=null,L[X].disconnect(p1))}V=null,O=null,p.reset();for(let X in m)delete m[X];if(t.setRenderTarget(S),g=null,u=null,v=null,c=null,y=null,k1.stop(),a.isPresenting=!1,t.setPixelRatio(w),t.setSize(d.width,d.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){i=X,a.isPresenting===!0&&V1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){r=X,a.isPresenting===!0&&V1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return n||l},this.setReferenceSpace=function(X){n=X},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return v===null&&b&&(v=new XRWebGLBinding(c,e)),v},this.getFrame=function(){return f},this.getSession=function(){return c},this.setSession=async function(X){if(c=X,c!==null){if(S=t.getRenderTarget(),c.addEventListener("select",j),c.addEventListener("selectstart",j),c.addEventListener("selectend",j),c.addEventListener("squeeze",j),c.addEventListener("squeezestart",j),c.addEventListener("squeezeend",j),c.addEventListener("end",N),c.addEventListener("inputsourceschange",e1),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let z1=null,L1=null,g1=null;x.depth&&(g1=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z1=x.stencil?E2:_2,L1=x.stencil?n3:s2);let C1={colorFormat:e.RGBA8,depthFormat:g1,scaleFactor:i};v=this.getBinding(),u=v.createProjectionLayer(C1),c.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new q0(u.textureWidth,u.textureHeight,{format:l2,type:O0,depthTexture:new H2(u.textureWidth,u.textureHeight,L1,void 0,void 0,void 0,void 0,void 0,void 0,z1),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z1={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(c,e,z1),c.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new q0(g.framebufferWidth,g.framebufferHeight,{format:l2,type:O0,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),n=null,l=await c.requestReferenceSpace(r),k1.setContext(c),k1.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function e1(X){for(let p1=0;p1<X.removed.length;p1++){let z1=X.removed[p1],L1=A.indexOf(z1);L1>=0&&(A[L1]=null,L[L1].disconnect(z1))}for(let p1=0;p1<X.added.length;p1++){let z1=X.added[p1],L1=A.indexOf(z1);if(L1===-1){for(let C1=0;C1<L.length;C1++)if(C1>=A.length){A.push(z1),L1=C1;break}else if(A[C1]===null){A[C1]=z1,L1=C1;break}if(L1===-1)break}let g1=L[L1];g1&&g1.connect(z1)}}function U(X,p1){p1===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(p1.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(c===null)return;let p1=X.near,z1=X.far;p.texture!==null&&(p.depthNear>0&&(p1=p.depthNear),p.depthFar>0&&(z1=p.depthFar)),q.near=F.near=E.near=p1,q.far=F.far=E.far=z1,(V!==q.near||O!==q.far)&&(c.updateRenderState({depthNear:q.near,depthFar:q.far}),V=q.near,O=q.far),q.layers.mask=X.layers.mask|6,E.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let L1=X.parent,g1=q.cameras;U(q,L1);for(let C1=0;C1<g1.length;C1++)U(g1[C1],L1);q.projectionMatrix.copy(E.projectionMatrix),q.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,q,L1)};function Q(X,p1,z1){z1===null?X.matrix.copy(p1.matrixWorld):(X.matrix.copy(z1.matrixWorld),X.matrix.invert(),X.matrix.multiply(p1.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(p1.projectionMatrix),X.projectionMatrixInverse.copy(p1.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=T3*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&g===null))return h},this.setFoveation=function(X){h=X,u!==null&&(u.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(X){return m[X]};let t1=null;function M1(X,p1){if(o=p1.getViewerPose(n||l),f=p1,o!==null){let z1=o.views;g!==null&&(t.setRenderTargetFramebuffer(y,g.framebuffer),t.setRenderTarget(y));let L1=!1;z1.length!==q.cameras.length&&(q.cameras.length=0,L1=!0);for(let _1=0;_1<z1.length;_1++){let Y1=z1[_1],K1=null;if(g!==null)K1=g.getViewport(Y1);else{let m0=v.getViewSubImage(u,Y1);K1=m0.viewport,_1===0&&(t.setRenderTargetTextures(y,m0.colorTexture,m0.depthStencilTexture),t.setRenderTarget(y))}let B1=B[_1];B1===void 0&&(B1=new T0,B1.layers.enable(_1),B1.viewport=new n0,B[_1]=B1),B1.matrix.fromArray(Y1.transform.matrix),B1.matrix.decompose(B1.position,B1.quaternion,B1.scale),B1.projectionMatrix.fromArray(Y1.projectionMatrix),B1.projectionMatrixInverse.copy(B1.projectionMatrix).invert(),B1.viewport.set(K1.x,K1.y,K1.width,K1.height),_1===0&&(q.matrix.copy(B1.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),L1===!0&&q.cameras.push(B1)}let g1=c.enabledFeatures;if(g1&&g1.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&b){v=a.getBinding();let _1=v.getDepthInformation(z1[0]);_1&&_1.isValid&&_1.texture&&p.init(_1,c.renderState)}if(g1&&g1.includes("camera-access")&&b){t.state.unbindTexture(),v=a.getBinding();for(let _1=0;_1<z1.length;_1++){let Y1=z1[_1].camera;if(Y1){let K1=m[Y1];K1||(K1=new C4,m[Y1]=K1);let B1=v.getCameraImage(Y1);K1.sourceTexture=B1}}}}for(let z1=0;z1<L.length;z1++){let L1=A[z1],g1=L[z1];L1!==null&&g1!==void 0&&g1.update(L1,p1,n||l)}t1&&t1(X,p1),p1.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:p1}),f=null}let k1=new Tt;k1.setAnimationLoop(M1),this.setAnimationLoop=function(X){t1=X},this.dispose=function(){}}},Tl=new e0,Ot=new Z1;Ot.set(-1,0,0,0,1,0,0,0,1);function Fl(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function a(p,m){m.color.getRGB(p.fogColor.value,r8(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function c(p,m,x,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?i(p,m):m.isMeshLambertMaterial?(i(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(i(p,m),v(p,m)):m.isMeshPhongMaterial?(i(p,m),o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(i(p,m),u(p,m),m.isMeshPhysicalMaterial&&g(p,m,y)):m.isMeshMatcapMaterial?(i(p,m),f(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),b(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(l(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?h(p,m,x,S):m.isSpriteMaterial?n(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===I0&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===I0&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Tl.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ot),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function h(p,m,x,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function n(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function o(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function v(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===I0&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:c}}function kl(s,t,e,a){let c={},i={};function l(x,S){let y=S.program;a.uniformBlockBinding(x,y,c[x.id])}function r(x,S){let y=c[x.id];y===void 0&&(f(x),y=h(x),c[x.id]=y,x.addEventListener("dispose",p));let L=S.program;a.updateUBOMapping(x,L);let A=t.render.frame;i[x.id]!==A&&(n(x),i[x.id]=A)}function h(x){let S=s.createBuffer(),y=x.__size,L=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,L),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function n(x){let S=c[x.id],y=x.uniforms,L=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,d=y.length;A<d;A++){let w=y[A];if(Array.isArray(w))for(let P=0,E=w.length;P<E;P++)o(w[P],A,P,L);else o(w,A,0,L)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function o(x,S,y,L){if(u(x,S,y,L)===!0){let A=x.__offset,d=x.value;if(Array.isArray(d)){let w=0;for(let P=0;P<d.length;P++){let E=d[P],F=b(E,!0);v(E,x.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else v(d,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,x.__data)}}function v(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function u(x,S,y,L){let A=x.value,d=S+"_"+y;if(Array.isArray(A)){L[d]===void 0&&(L[d]=[]);let w=L[d],P=!1;for(let E=0;E<A.length;E++)g(A[E],w,E)===!0&&(P=!0);return P}return g(A,L,d)}function g(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let L=S[y];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function f(x){let S=x.uniforms,y=0,L=16;for(let d=0,w=S.length;d<w;d++){let P=Array.isArray(S[d])?S[d]:[S[d]];for(let E=0,F=P.length;E<F;E++){let B=P[E],q=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(S[d])||Array.isArray(B.value),O=y;for(let N=0,e1=q.length;N<e1;N++){let U=q[N],Q=b(U,V),t1=y%L,M1=t1%Q.boundary,k1=t1+M1;y+=M1,k1!==0&&L-k1<Q.storage&&(y+=L-k1),N===0&&(O=y),y+=Q.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((y-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let A=y%L;return A>0&&(y+=L-A),x.__size=y,x.__cache={},this}function b(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?V1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):V1("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let S=x.target;S.removeEventListener("dispose",p),s.deleteBuffer(c[S.id]),delete c[S.id],delete i[S.id]}function m(){for(let x in c)s.deleteBuffer(c[x]);c={},i={}}return{bind:l,update:r,dispose:m}}var Zl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f2=null;function Dl(){return f2===null&&(f2=new R5(Zl,16,16,X2,i2),f2.name="DFG_LUT",f2.minFilter=R0,f2.magFilter=R0,f2.wrapS=u2,f2.wrapT=u2,f2.generateMipmaps=!1,f2.needsUpdate=!0),f2}var j6=class{constructor(t={}){let{canvas:e=at(),context:a=null,depth:c=!0,stencil:i=!1,alpha:l=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:n=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:u=!1,outputBufferType:g=O0}=t;this.isWebGLRenderer=!0;let f;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=a.getContextAttributes().alpha}else f=l;let b=g,p=new Set([m6,u6,o6]),m=new Set([O0,s2,X3,n3,h6,n6]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},L=null,A=null,d=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=d2,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,B=null,q=null,V=null,O=null;this._outputColorSpace=E0;let j=0,N=0,e1=null,U=-1,Q=null,t1=new n0,M1=new n0,k1=null,X=new N1(0),p1=0,z1=e.width,L1=e.height,g1=1,C1=null,h0=null,_1=new n0(0,0,z1,L1),Y1=new n0(0,0,z1,L1),K1=!1,B1=new O2,m0=new P5,o0=!1,L0=!1,i0=new e0,X0=new k,$=new n0,E1={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F1=!1;function a0(){return e1===null?g1:1}let T=a;function M0(M,H){return e.getContext(M,H)}let s0,t0,i1,v0,H1,D1,C,z,D,a1,J,l1,u1,W,Y,h1,_,K,G,n1,c1,r1,A1;try{let M={alpha:!0,depth:c,stencil:i,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:n,powerPreference:o,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",S1,!1),e.addEventListener("webglcontextrestored",I1,!1),e.addEventListener("webglcontextcreationerror",v1,!1),T===null){let H="webgl2";if(T=M0(H,M),T===null)throw M0(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}O1()}catch(M){throw e.removeEventListener("webglcontextlost",S1,!1),e.removeEventListener("webglcontextrestored",I1,!1),e.removeEventListener("webglcontextcreationerror",v1,!1),T1("WebGLRenderer: "+M.message),M}function O1(){s0=new Xc(T),s0.init(),c1=new Hl(T,s0),t0=new Dc(T,s0,t,c1),i1=new Sl(T,s0),t0.reversedDepthBuffer&&u&&i1.buffers.depth.setReversed(!0),q=T.createFramebuffer(),V=T.createFramebuffer(),O=T.createFramebuffer(),v0=new Kc(T),H1=new pl,D1=new _l(T,s0,i1,H1,t0,c1,v0),C=new Wc(E),z=new Qe(T),r1=new kc(T,z),D=new jc(T,z,v0,r1),a1=new Qc(T,D,z,r1,v0),K=new Jc(T,t0,D1),Y=new Rc(H1),J=new ml(E,C,s0,t0,r1,Y),l1=new Fl(E,H1),u1=new vl,W=new xl(s0),_=new Fc(E,C,i1,a1,f,h),h1=new Ll(E,a1,t0),A1=new kl(T,v0,t0,i1),G=new Zc(T,s0,v0),n1=new Yc(T,s0,v0),v0.programs=J.programs,E.capabilities=t0,E.extensions=s0,E.properties=H1,E.renderLists=u1,E.shadowMap=h1,E.state=i1,E.info=v0}b!==O0&&(P=new ti(b,e.width,e.height,r,c,i));let s1=new A8(E,T);this.xr=s1,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=s0.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=s0.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return g1},this.setPixelRatio=function(M){M!==void 0&&(g1=M,this.setSize(z1,L1,!1))},this.getSize=function(M){return M.set(z1,L1)},this.setSize=function(M,H,I=!0){if(s1.isPresenting){V1("WebGLRenderer: Can't change size while VR device is presenting.");return}z1=M,L1=H,e.width=Math.floor(M*g1),e.height=Math.floor(H*g1),I===!0&&(e.style.width=M+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(z1*g1,L1*g1).floor()},this.setDrawingBufferSize=function(M,H,I){z1=M,L1=H,g1=I,e.width=Math.floor(M*I),e.height=Math.floor(H*I),this.setViewport(0,0,M,H)},this.setEffects=function(M){if(b===O0){T1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let H=0;H<M.length;H++)if(M[H].isOutputPass===!0){V1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(t1)},this.getViewport=function(M){return M.copy(_1)},this.setViewport=function(M,H,I,Z){M.isVector4?_1.set(M.x,M.y,M.z,M.w):_1.set(M,H,I,Z),i1.viewport(t1.copy(_1).multiplyScalar(a0()).round())},this.getScissor=function(M){return M.copy(Y1)},this.setScissor=function(M,H,I,Z){M.isVector4?Y1.set(M.x,M.y,M.z,M.w):Y1.set(M,H,I,Z),i1.scissor(M1.copy(Y1).multiplyScalar(a0()).round())},this.getScissorTest=function(){return K1},this.setScissorTest=function(M){i1.setScissorTest(K1=M)},this.setOpaqueSort=function(M){C1=M},this.setTransparentSort=function(M){h0=M},this.getClearColor=function(M){return M.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(M=!0,H=!0,I=!0){let Z=0;if(M){let R=!1;if(e1!==null){let m1=e1.texture.format;R=p.has(m1)}if(R){let m1=e1.texture.type,b1=m.has(m1),o1=_.getClearColor(),f1=_.getClearAlpha(),y1=o1.r,R1=o1.g,G1=o1.b;b1?(x[0]=y1,x[1]=R1,x[2]=G1,x[3]=f1,T.clearBufferuiv(T.COLOR,0,x)):(S[0]=y1,S[1]=R1,S[2]=G1,S[3]=f1,T.clearBufferiv(T.COLOR,0,S))}else Z|=T.COLOR_BUFFER_BIT}H&&(Z|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(Z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&T.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),B=M},this.dispose=function(){e.removeEventListener("webglcontextlost",S1,!1),e.removeEventListener("webglcontextrestored",I1,!1),e.removeEventListener("webglcontextcreationerror",v1,!1),_.dispose(),u1.dispose(),W.dispose(),D1.dispose(),H1.dispose(),C.dispose(),a1.dispose(),D.dispose(),r1.dispose(),A1.dispose(),J.dispose(),s1.dispose(),s1.removeEventListener("sessionstart",Z8),s1.removeEventListener("sessionend",D8),Y2.stop()};function S1(M){M.preventDefault(),p4("WebGLRenderer: Context Lost."),F=!0}function I1(){p4("WebGLRenderer: Context Restored."),F=!1;let M=v0.autoReset,H=h1.enabled,I=h1.autoUpdate,Z=h1.needsUpdate,R=h1.type;O1(),v0.autoReset=M,h1.enabled=H,h1.autoUpdate=I,h1.needsUpdate=Z,h1.type=R}function v1(M){T1("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $1(M){let H=M.target;H.removeEventListener("dispose",$1),b0(H)}function b0(M){F2(M),H1.remove(M)}function F2(M){let H=H1.get(M).programs;H!==void 0&&(H.forEach(function(I){J.releaseProgram(I)}),M.isShaderMaterial&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,I,Z,R,m1){H===null&&(H=E1);let b1=R.isMesh&&R.matrixWorld.determinantAffine()<0,o1=$t(M,H,I,Z,R);i1.setMaterial(Z,b1);let f1=I.index,y1=1;if(Z.wireframe===!0){if(f1=D.getWireframeAttribute(I),f1===void 0)return;y1=2}let R1=I.drawRange,G1=I.attributes.position,x1=R1.start*y1,q1=(R1.start+R1.count)*y1;m1!==null&&(x1=Math.max(x1,m1.start*y1),q1=Math.min(q1,(m1.start+m1.count)*y1)),f1!==null?(x1=Math.max(x1,0),q1=Math.min(q1,f1.count)):G1!=null&&(x1=Math.max(x1,0),q1=Math.min(q1,G1.count));let p0=q1-x1;if(p0<0||p0===1/0)return;r1.setup(R,Z,o1,I,f1);let l0,c0=G;if(f1!==null&&(l0=z.get(f1),c0=n1,c0.setIndex(l0)),R.isMesh)Z.wireframe===!0?(i1.setLineWidth(Z.wireframeLinewidth*a0()),c0.setMode(T.LINES)):c0.setMode(T.TRIANGLES);else if(R.isLine){let S0=Z.linewidth;S0===void 0&&(S0=1),i1.setLineWidth(S0*a0()),R.isLineSegments?c0.setMode(T.LINES):R.isLineLoop?c0.setMode(T.LINE_LOOP):c0.setMode(T.LINE_STRIP)}else R.isPoints?c0.setMode(T.POINTS):R.isSprite&&c0.setMode(T.TRIANGLES);if(R.isBatchedMesh)if(s0.get("WEBGL_multi_draw"))c0.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let S0=R._multiDrawStarts,w1=R._multiDrawCounts,Z0=R._multiDrawCount,J1=f1?z.get(f1).bytesPerElement:1,K2=H1.get(Z).currentProgram.getUniforms();for(let _0=0;_0<Z0;_0++)K2.setValue(T,"_gl_DrawID",_0),c0.render(S0[_0]/J1,w1[_0])}else if(R.isInstancedMesh)c0.renderInstances(x1,p0,R.count);else if(I.isInstancedBufferGeometry){let S0=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,w1=Math.min(I.instanceCount,S0);c0.renderInstances(x1,p0,w1)}else c0.render(x1,p0)};function k8(M,H,I,Z){B!==null&&M.isNodeMaterial&&B.setObject(Z,M),o0===!0&&Y.setState(M,I,!1),M.transparent===!0&&M.side===v2&&M.forceSinglePass===!1?(M.side=I0,M.needsUpdate=!0,J3(M,H,Z),M.side=W2,M.needsUpdate=!0,J3(M,H,Z),M.side=v2):J3(M,H,Z)}this.compile=function(M,H,I=null){I===null&&(I=M),B!==null&&B.renderStart(M,H,I),A=W.get(I),A.init(H),w.push(A),I.traverseVisible(function(R){R.isLight&&R.layers.test(H.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),M!==I&&M.traverseVisible(function(R){R.isLight&&R.layers.test(H.layers)&&(A.pushLight(R),R.castShadow&&A.pushShadow(R))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),L0=this.localClippingEnabled,o0=Y.init(this.clippingPlanes,L0),o0===!0&&Y.setGlobalState(this.clippingPlanes,H),B!==null&&h1.render(A.state.shadowsArray,I,H);let Z=new Set;return M.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let m1=R.material;if(m1)if(Array.isArray(m1))for(let b1=0;b1<m1.length;b1++){let o1=m1[b1];k8(o1,I,H,R),Z.add(o1)}else k8(m1,I,H,R),Z.add(m1)}),A=w.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(M,H,I=null){let Z=this.compile(M,H,I);return new Promise(R=>{function m1(){if(Z.forEach(function(b1){let f1=H1.get(b1).currentProgram;(f1===void 0||f1.isReady())&&Z.delete(b1)}),Z.size===0){R(M);return}setTimeout(m1,10)}s0.get("KHR_parallel_shader_compile")!==null?m1():setTimeout(m1,10)})};let J6=null;function Jt(M){J6&&J6(M)}function Z8(){Y2.stop()}function D8(){Y2.start()}let Y2=new Tt;Y2.setAnimationLoop(Jt),typeof self<"u"&&Y2.setContext(self),this.setAnimationLoop=function(M){J6=M,s1.setAnimationLoop(M),M===null?Y2.stop():Y2.start()},s1.addEventListener("sessionstart",Z8),s1.addEventListener("sessionend",D8),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){T1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(M,H);let I=s1.enabled===!0&&s1.isPresenting===!0,Z=P!==null&&(e1===null||I)&&P.begin(E,e1);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),s1.enabled===!0&&s1.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(s1.cameraAutoUpdate===!0&&s1.updateCamera(H),H=s1.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,H,e1),A=W.get(M,w.length),A.init(H),A.state.textureUnits=D1.getTextureUnits(),w.push(A),i0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?m0.setFromArrayCamera(H):B1.setFromProjectionMatrix(i0,Y0,H.reversedDepth),L0=this.localClippingEnabled,o0=Y.init(this.clippingPlanes,L0),L=u1.get(M,d.length),L.init(),d.push(L),this.info.render.frame++,s1.enabled===!0&&s1.isPresenting===!0){let b1=E.xr.getDepthSensingMesh();b1!==null&&Q6(b1,H,-1/0,E.sortObjects)}Q6(M,H,0,E.sortObjects),L.finish(),B!==null&&B.updateLights(A.state.lightsArray),E.sortObjects===!0&&L.sort(C1,h0),F1=s1.enabled===!1||s1.isPresenting===!1||s1.hasDepthSensing()===!1,F1&&_.addToRenderList(L,M),this.info.autoReset===!0&&this.info.reset(),o0===!0&&Y.beginShadows();let R=A.state.shadowsArray;if(h1.render(R,M,H),o0===!0&&Y.endShadows(),(Z&&P.hasRenderPass())===!1){let b1=L.opaque,o1=L.transmissive;if(A.setupLights(),H.isArrayCamera){let f1=H.cameras;if(o1.length>0)for(let y1=0,R1=f1.length;y1<R1;y1++){let G1=f1[y1];P8(b1,o1,M,G1)}F1&&_.render(M);for(let y1=0,R1=f1.length;y1<R1;y1++){let G1=f1[y1];R8(L,M,G1,G1.viewport)}}else o1.length>0&&P8(b1,o1,M,H),F1&&_.render(M),R8(L,M,H)}e1!==null&&N===0&&(D1.updateMultisampleRenderTarget(e1),D1.updateRenderTargetMipmap(e1)),Z&&P.end(E),M.isScene===!0&&M.onAfterRender(E,M,H),r1.resetDefaultState(),U=-1,Q=null,w.pop(),w.length>0?(A=w[w.length-1],D1.setTextureUnits(A.state.textureUnits),o0===!0&&Y.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?L=d[d.length-1]:L=null,B!==null&&B.renderEnd()};function Q6(M,H,I,Z){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)I=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let b1=H.isArrayCamera?m0:B1;if(!M.frustumCulled||M.intersectsFrustum(b1)){Z&&$.setFromMatrixPosition(M.matrixWorld).applyMatrix4(i0);let o1=a1.update(M),f1=M.material;f1.visible&&L.push(M,o1,f1,I,$.z,null,H)}}else if(M.isMesh||M.isLine||M.isPoints){let b1=H.isArrayCamera?m0:B1;if(!M.frustumCulled||M.intersectsFrustum(b1)){let o1=a1.update(M),f1=M.material;if(Z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$.copy(M.boundingSphere.center)):(o1.boundingSphere===null&&o1.computeBoundingSphere(),$.copy(o1.boundingSphere.center)),$.applyMatrix4(M.matrixWorld).applyMatrix4(i0)),Array.isArray(f1)){let y1=o1.groups;for(let R1=0,G1=y1.length;R1<G1;R1++){let x1=y1[R1],q1=f1[x1.materialIndex];q1&&q1.visible&&L.push(M,o1,q1,I,$.z,x1,H)}}else f1.visible&&L.push(M,o1,f1,I,$.z,null,H)}}}let m1=M.children;for(let b1=0,o1=m1.length;b1<o1;b1++)Q6(m1[b1],H,I,Z)}function R8(M,H,I,Z){let{opaque:R,transmissive:m1,transparent:b1}=M;A.setupLightsView(I),o0===!0&&Y.setGlobalState(E.clippingPlanes,I),Z&&i1.viewport(t1.copy(Z)),R.length>0&&W4(R,H,I),m1.length>0&&W4(m1,H,I),b1.length>0&&W4(b1,H,I),i1.buffers.depth.setTest(!0),i1.buffers.depth.setMask(!0),i1.buffers.color.setMask(!0),i1.setPolygonOffset(!1)}function P8(M,H,I,Z){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){let x1=s0.has("EXT_color_buffer_half_float")||s0.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new q0(1,1,{generateMipmaps:!0,type:x1?i2:O0,minFilter:V2,samples:Math.max(4,t0.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W1.workingColorSpace})}let m1=A.state.transmissionRenderTarget[Z.id],b1=Z.viewport||t1;m1.setSize(b1.z*E.transmissionResolutionScale,b1.w*E.transmissionResolutionScale);let o1=E.getRenderTarget(),f1=E.getActiveCubeFace(),y1=E.getActiveMipmapLevel();E.setRenderTarget(m1),E.getClearColor(X),p1=E.getClearAlpha(),p1<1&&E.setClearColor(16777215,.5),E.clear(),F1&&_.render(I);let R1=E.toneMapping;E.toneMapping=d2;let G1=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),o0===!0&&Y.setGlobalState(E.clippingPlanes,Z),W4(M,I,Z),D1.updateMultisampleRenderTarget(m1),D1.updateRenderTargetMipmap(m1),s0.has("WEBGL_multisampled_render_to_texture")===!1){let x1=!1;for(let q1=0,p0=H.length;q1<p0;q1++){let l0=H[q1],{object:c0,geometry:S0,material:w1,group:Z0}=l0;if(w1.side===v2&&c0.layers.test(Z.layers)){let J1=w1.side;w1.side=I0,w1.needsUpdate=!0,B8(c0,I,Z,S0,w1,Z0),w1.side=J1,w1.needsUpdate=!0,x1=!0}}x1===!0&&(D1.updateMultisampleRenderTarget(m1),D1.updateRenderTargetMipmap(m1))}E.setRenderTarget(o1,f1,y1),E.setClearColor(X,p1),G1!==void 0&&(Z.viewport=G1),E.toneMapping=R1}function W4(M,H,I){let Z=H.isScene===!0?H.overrideMaterial:null;for(let R=0,m1=M.length;R<m1;R++){let b1=M[R],{object:o1,geometry:f1,group:y1}=b1,R1=b1.material;R1.allowOverride===!0&&Z!==null&&(R1=Z),o1.layers.test(I.layers)&&B8(o1,H,I,f1,R1,y1)}}function B8(M,H,I,Z,R,m1){B!==null&&R.isNodeMaterial&&B.setObject(M,R),M.onBeforeRender(E,H,I,Z,R,m1),M.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),R.onBeforeRender(E,H,I,Z,M,m1),R.transparent===!0&&R.side===v2&&R.forceSinglePass===!1?(R.side=I0,R.needsUpdate=!0,E.renderBufferDirect(I,H,Z,R,M,m1),R.side=W2,R.needsUpdate=!0,E.renderBufferDirect(I,H,Z,R,M,m1),R.side=v2):E.renderBufferDirect(I,H,Z,R,M,m1),M.onAfterRender(E,H,I,Z,R,m1)}function I8(M){let H=0;for(let I of M)I.texture!==null&&H++;return H}function J3(M,H,I){H.isScene!==!0&&(H=E1);let Z=H1.get(M),R=A.state.lights,m1=A.state.shadowsArray,b1=R.state.version,o1=J.getParameters(M,R.state,m1,H,I,A.state.lightProbeGridArray),f1=J.getProgramCacheKey(o1),y1=Z.programs;Z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let R1=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Z.envMap=C.get(M.envMap||Z.environment,R1),Z.envMapRotation=Z.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,y1===void 0&&(M.addEventListener("dispose",$1),y1=new Map,Z.programs=y1,Z.programVariants=new Map);let G1=y1.get(f1);if(G1!==void 0){if(Z.currentProgram===G1&&Z.lightsStateVersion===b1)return O8(M,o1),G1}else o1.uniforms=J.getUniforms(M),B!==null&&M.isNodeMaterial&&B.build(M,I,o1),M.onBeforeCompile(o1,E),G1=J.acquireProgram(o1,f1),y1.set(f1,G1),Z.uniforms=o1.uniforms;let x1=Z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(x1.clippingPlanes=Y.uniform),O8(M,o1),Z.needsLights=ee(M),Z.lightsStateVersion=b1,Z.needsLights&&(x1.ambientLightColor.value=R.state.ambient,x1.lightProbe.value=R.state.probe,x1.sunLights.value=R.state.sun,x1.sunLightShadows.value=R.state.sunShadow,x1.directionalLights.value=R.state.directional,x1.directionalLightShadows.value=R.state.directionalShadow,x1.spotLights.value=R.state.spot,x1.spotLightShadows.value=R.state.spotShadow,x1.rectAreaLights.value=R.state.rectArea,x1.ltc_1.value=R.state.rectAreaLTC1,x1.ltc_2.value=R.state.rectAreaLTC2,x1.pointLights.value=R.state.point,x1.pointLightShadows.value=R.state.pointShadow,x1.hemisphereLights.value=R.state.hemi,x1.sunShadowMatrix.value=R.state.sunShadowMatrix,x1.sunShadowCascade.value=R.state.sunShadowCascade,x1.directionalShadowMatrix.value=R.state.directionalShadowMatrix,x1.spotLightMatrix.value=R.state.spotLightMatrix,x1.spotLightMap.value=R.state.spotLightMap,x1.pointShadowMatrix.value=R.state.pointShadowMatrix),Z.numLightProbeGrids=I8(A.state.lightProbeGridArray),Z.currentProgram=G1,Z.uniformsList=null,G1}function Qt(M,H,I,Z,R){let m1=H1.get(M),b1=m1.currentProgram.id+","+Z+","+R,o1=m1.programVariants.get(b1);return o1===void 0?(o1=J3(M,H,I),m1.programVariants.set(b1,o1)):(m1.currentProgram=o1,m1.uniformsList=null,m1.outputColorSpace=Z,m1.toneMapping=R),o1}function N8(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=j3.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function O8(M,H){let I=H1.get(M);I.outputColorSpace=H.outputColorSpace,I.batching=H.batching,I.batchingColor=H.batchingColor,I.instancing=H.instancing,I.instancingColor=H.instancingColor,I.instancingMorph=H.instancingMorph,I.skinning=H.skinning,I.morphTargets=H.morphTargets,I.morphNormals=H.morphNormals,I.morphColors=H.morphColors,I.morphTargetsCount=H.morphTargetsCount,I.numClippingPlanes=H.numClippingPlanes,I.numIntersection=H.numClipIntersection,I.vertexAlphas=H.vertexAlphas,I.vertexTangents=H.vertexTangents,I.toneMapping=H.toneMapping}function $t(M,H,I,Z,R){H.isScene!==!0&&(H=E1),D1.resetTextureUnits();let m1=H.fog,b1=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,o1=e1===null?E.outputColorSpace:e1.isXRRenderTarget===!0?e1.texture.colorSpace:W1.workingColorSpace,f1=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,y1=C.get(Z.envMap||b1,f1),R1=Z.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,G1=!!I.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),x1=!!I.morphAttributes.position,q1=!!I.morphAttributes.normal,p0=!!I.morphAttributes.color,l0=d2;Z.toneMapped&&(e1===null||e1.isXRRenderTarget===!0)&&(l0=E.toneMapping);let c0=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,S0=c0!==void 0?c0.length:0,w1=H1.get(Z),Z0=A.state.lights;if(o0===!0&&(L0===!0||M!==Q)){let u0=M===Q&&Z.id===U;Y.setState(Z,M,u0)}let J1=!1,K2=!1;Z.version===w1.__version?w1.needsLights&&w1.lightsStateVersion!==Z0.state.version||R.isBatchedMesh&&w1.batching===!1||!R.isBatchedMesh&&w1.batching===!0||R.isBatchedMesh&&w1.batchingColor===!0&&R._colorsTexture===null||R.isBatchedMesh&&w1.batchingColor===!1&&R._colorsTexture!==null||R.isInstancedMesh&&w1.instancing===!1||!R.isInstancedMesh&&w1.instancing===!0||R.isSkinnedMesh&&w1.skinning===!1||!R.isSkinnedMesh&&w1.skinning===!0||R.isInstancedMesh&&w1.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&w1.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&w1.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&w1.instancingMorph===!1&&R.morphTexture!==null||w1.envMap!==y1||Z.fog===!0&&w1.fog!==m1||w1.numClippingPlanes!==void 0&&(w1.numClippingPlanes!==Y.numPlanes||w1.numIntersection!==Y.numIntersection)||w1.vertexAlphas!==R1||w1.vertexTangents!==G1||w1.morphTargets!==x1||w1.morphNormals!==q1||w1.morphColors!==p0||w1.morphTargetsCount!==S0||w1.numLightProbeGrids!==I8(A.state.lightProbeGridArray)?J1=!0:(w1.outputColorSpace!==o1||w1.toneMapping!==l0)&&(K2=!0):(J1=!0,w1.__version=Z.version);let _0=w1.currentProgram;(J1===!0||K2===!0)&&(_0=K2===!0?Qt(Z,H,R,o1,l0):J3(Z,H,R),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,_0,w1));let X4=!1,k2=!1,J2=!1,j1=_0.getUniforms(),y0=w1.uniforms;if(i1.useProgram(_0.program)&&(X4=!0,k2=!0,J2=!0),Z.id!==U&&(U=Z.id,k2=!0),X4||Q!==M){i1.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),j1.setValue(T,"projectionMatrix",M.projectionMatrix),j1.setValue(T,"viewMatrix",M.matrixWorldInverse);let x0=j1.map.cameraPosition;x0!==void 0&&x0.setValue(T,X0.setFromMatrixPosition(M.matrixWorld)),t0.logarithmicDepthBuffer&&j1.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&j1.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,k2=!0,J2=!0)}if(w1.needsLights&&(Z0.state.sunShadowMap.length>0&&j1.setValue(T,"sunShadowMap",Z0.state.sunShadowMap,D1),Z0.state.directionalShadowMap.length>0&&j1.setValue(T,"directionalShadowMap",Z0.state.directionalShadowMap,D1),Z0.state.spotShadowMap.length>0&&j1.setValue(T,"spotShadowMap",Z0.state.spotShadowMap,D1),Z0.state.pointShadowMap.length>0&&j1.setValue(T,"pointShadowMap",Z0.state.pointShadowMap,D1)),R.isSkinnedMesh){j1.setOptional(T,R,"bindMatrix"),j1.setOptional(T,R,"bindMatrixInverse");let u0=R.skeleton;u0&&(u0.boneTexture===null&&u0.computeBoneTexture(),j1.setValue(T,"boneTexture",u0.boneTexture,D1))}R.isBatchedMesh&&(j1.setOptional(T,R,"batchingTexture"),j1.setValue(T,"batchingTexture",R._matricesTexture,D1),j1.setOptional(T,R,"batchingIdTexture"),j1.setValue(T,"batchingIdTexture",R._indirectTexture,D1),j1.setOptional(T,R,"batchingColorTexture"),R._colorsTexture!==null&&j1.setValue(T,"batchingColorTexture",R._colorsTexture,D1));let K0=I.morphAttributes;if((K0.position!==void 0||K0.normal!==void 0||K0.color!==void 0)&&K.update(R,I,_0),(k2||w1.receiveShadow!==R.receiveShadow)&&(w1.receiveShadow=R.receiveShadow,j1.setValue(T,"receiveShadow",R.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(y0.envMapIntensity.value=H.environmentIntensity),y0.dfgLUT!==void 0&&(y0.dfgLUT.value=Dl()),k2){if(j1.setValue(T,"toneMappingExposure",E.toneMappingExposure),w1.needsLights&&te(y0,J2),m1&&Z.fog===!0&&l1.refreshFogUniforms(y0,m1),l1.refreshMaterialUniforms(y0,Z,g1,L1,A.state.transmissionRenderTarget[M.id]),w1.needsLights&&w1.numLightProbeGrids>0){let u0=y,x0=0;for(let M2 of A.state.lightProbeGridArray)M2.texture!==null&&(u0.textures[x0]=M2.texture,u0.min[x0]=M2.boundingBox.min,u0.max[x0]=M2.boundingBox.max,u0.resolution[x0]=M2.resolution,x0++);for(let M2 in u0)u0[M2].length=x0;y0.probesSH.value=u0.textures,y0.probesMin.value=u0.min,y0.probesMax.value=u0.max,y0.probesResolution.value=u0.resolution}j3.upload(T,N8(w1),y0,D1)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(j3.upload(T,N8(w1),y0,D1),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&j1.setValue(T,"center",R.center),j1.setValue(T,"modelViewMatrix",R.modelViewMatrix),j1.setValue(T,"normalMatrix",R.normalMatrix),j1.setValue(T,"modelMatrix",R.matrixWorld),Z.uniformsGroups!==void 0){let u0=Z.uniformsGroups;for(let x0=0,M2=u0.length;x0<M2;x0++){let G8=u0[x0];A1.update(G8,_0),A1.bind(G8,_0)}}return _0}function te(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.sunLights.needsUpdate=H,M.sunLightShadows.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function ee(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return e1},this.setRenderTargetTextures=function(M,H,I){let Z=H1.get(M);Z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),H1.get(M.texture).__webglTexture=H,H1.get(M.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:I,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,H){let I=H1.get(M);I.__webglFramebuffer=H,I.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,I=0){e1=M,j=H,N=I;let Z=null,R=!1,m1=!1;if(M){let o1=H1.get(M);if(o1.__useDefaultFramebuffer!==void 0){i1.bindFramebuffer(T.FRAMEBUFFER,o1.__webglFramebuffer),t1.copy(M.viewport),M1.copy(M.scissor),k1=M.scissorTest,i1.viewport(t1),i1.scissor(M1),i1.setScissorTest(k1),U=-1;return}else if(o1.__webglFramebuffer===void 0)D1.setupRenderTarget(M);else if(o1.__hasExternalTextures)D1.rebindTextures(M,H1.get(M.texture).__webglTexture,H1.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let R1=M.depthTexture;if(o1.__boundDepthTexture!==R1){if(R1!==null&&H1.has(R1)&&(M.width!==R1.image.width||M.height!==R1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");D1.setupDepthRenderbuffer(M)}}let f1=M.texture;(f1.isData3DTexture||f1.isDataArrayTexture||f1.isCompressedArrayTexture)&&(m1=!0);let y1=H1.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(y1[H])?Z=y1[H][I]:Z=y1[H],R=!0):M.samples>0&&D1.useMultisampledRTT(M)===!1?Z=H1.get(M).__webglMultisampledFramebuffer:Array.isArray(y1)?Z=y1[I]:Z=y1,t1.copy(M.viewport),M1.copy(M.scissor),k1=M.scissorTest}else t1.copy(_1).multiplyScalar(g1).floor(),M1.copy(Y1).multiplyScalar(g1).floor(),k1=K1;if(I!==0&&(Z=q),i1.bindFramebuffer(T.FRAMEBUFFER,Z)&&i1.drawBuffers(M,Z),i1.viewport(t1),i1.scissor(M1),i1.setScissorTest(k1),R){let o1=H1.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+H,o1.__webglTexture,I)}else if(m1){let o1=H;for(let f1=0;f1<M.textures.length;f1++){let y1=H1.get(M.textures[f1]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+f1,y1.__webglTexture,I,o1)}}else if(M!==null&&I!==0){let o1=H1.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,o1.__webglTexture,I)}U=-1};function U8(M){let H=H1.get(M);return(H.__readFormat!==M.format||H.__readType!==M.type)&&(H.__readFormat=M.format,H.__readType=M.type,H.__formatReadable=t0.textureFormatReadable(M.format),H.__typeReadable=t0.textureTypeReadable(M.type)),H}this.readRenderTargetPixels=function(M,H,I,Z,R,m1,b1,o1=0){if(!(M&&M.isWebGLRenderTarget)){T1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let f1=H1.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&b1!==void 0&&(f1=f1[b1],Array.isArray(f1)&&(f1=f1[0])),f1){i1.bindFramebuffer(T.FRAMEBUFFER,f1);try{let y1=M.textures[o1],R1=y1.format,G1=y1.type;M.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+o1);let x1=U8(y1);if(x1.__formatReadable===!1){T1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(x1.__typeReadable===!1){T1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-Z&&I>=0&&I<=M.height-R&&T.readPixels(H,I,Z,R,c1.convert(R1),c1.convert(G1),m1)}finally{let y1=e1!==null?H1.get(e1).__webglFramebuffer:null;i1.bindFramebuffer(T.FRAMEBUFFER,y1)}}},this.readRenderTargetPixelsAsync=async function(M,H,I,Z,R,m1,b1,o1=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let f1=H1.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&b1!==void 0&&(f1=f1[b1],Array.isArray(f1)&&(f1=f1[0])),f1)if(H>=0&&H<=M.width-Z&&I>=0&&I<=M.height-R){i1.bindFramebuffer(T.FRAMEBUFFER,f1);let y1=M.textures[o1],R1=y1.format,G1=y1.type;M.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+o1);let x1=U8(y1);if(x1.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(x1.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let q1=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,q1),T.bufferData(T.PIXEL_PACK_BUFFER,m1.byteLength,T.STREAM_READ),T.readPixels(H,I,Z,R,c1.convert(R1),c1.convert(G1),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let p0=e1!==null?H1.get(e1).__webglFramebuffer:null;i1.bindFramebuffer(T.FRAMEBUFFER,p0);let l0=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ct(T,l0,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,q1),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,m1),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(q1),T.deleteSync(l0),m1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,H=null,I=0){let Z=Math.pow(2,-I),R=Math.floor(M.image.width*Z),m1=Math.floor(M.image.height*Z),b1=H!==null?H.x:0,o1=H!==null?H.y:0;D1.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,I,0,0,b1,o1,R,m1),i1.unbindTexture()},this.copyTextureToTexture=function(M,H,I=null,Z=null,R=0,m1=0){let b1,o1,f1,y1,R1,G1,x1,q1,p0,l0=M.isCompressedTexture?M.mipmaps[m1]:M.image;if(I!==null)b1=I.max.x-I.min.x,o1=I.max.y-I.min.y,f1=I.isBox3?I.max.z-I.min.z:1,y1=I.min.x,R1=I.min.y,G1=I.isBox3?I.min.z:0;else{let j1=Math.pow(2,-R);b1=Math.floor(l0.width*j1),o1=Math.floor(l0.height*j1),M.isDataArrayTexture?f1=l0.depth:M.isData3DTexture?f1=Math.floor(l0.depth*j1):f1=1,y1=0,R1=0,G1=0}Z!==null?(x1=Z.x,q1=Z.y,p0=Z.z):(x1=0,q1=0,p0=0);let c0=c1.convert(H.format),S0=c1.convert(H.type),w1;H.isData3DTexture?(D1.setTexture3D(H,0),w1=T.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D1.setTexture2DArray(H,0),w1=T.TEXTURE_2D_ARRAY):(D1.setTexture2D(H,0),w1=T.TEXTURE_2D),i1.activeTexture(T.TEXTURE0),i1.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,H.flipY),i1.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),i1.pixelStorei(T.UNPACK_ALIGNMENT,H.unpackAlignment);let Z0=i1.getParameter(T.UNPACK_ROW_LENGTH),J1=i1.getParameter(T.UNPACK_IMAGE_HEIGHT),K2=i1.getParameter(T.UNPACK_SKIP_PIXELS),_0=i1.getParameter(T.UNPACK_SKIP_ROWS),X4=i1.getParameter(T.UNPACK_SKIP_IMAGES);i1.pixelStorei(T.UNPACK_ROW_LENGTH,l0.width),i1.pixelStorei(T.UNPACK_IMAGE_HEIGHT,l0.height),i1.pixelStorei(T.UNPACK_SKIP_PIXELS,y1),i1.pixelStorei(T.UNPACK_SKIP_ROWS,R1),i1.pixelStorei(T.UNPACK_SKIP_IMAGES,G1);let k2=M.isDataArrayTexture||M.isData3DTexture,J2=H.isDataArrayTexture||H.isData3DTexture;if(M.isDepthTexture){let j1=H1.get(M),y0=H1.get(H),K0=H1.get(j1.__renderTarget),u0=H1.get(y0.__renderTarget);i1.bindFramebuffer(T.READ_FRAMEBUFFER,K0.__webglFramebuffer),i1.bindFramebuffer(T.DRAW_FRAMEBUFFER,u0.__webglFramebuffer);for(let x0=0;x0<f1;x0++)k2&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,H1.get(M).__webglTexture,R,G1+x0),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,H1.get(H).__webglTexture,m1,p0+x0)),T.blitFramebuffer(y1,R1,y1+b1,R1+o1,x1,q1,x1+b1,q1+o1,T.DEPTH_BUFFER_BIT,T.NEAREST);i1.bindFramebuffer(T.READ_FRAMEBUFFER,null),i1.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(R!==0||M.isRenderTargetTexture||H1.has(M)){let j1=H1.get(M),y0=H1.get(H);i1.bindFramebuffer(T.READ_FRAMEBUFFER,V),i1.bindFramebuffer(T.DRAW_FRAMEBUFFER,O);for(let K0=0;K0<f1;K0++)k2?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,j1.__webglTexture,R,G1+K0):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,j1.__webglTexture,R),J2?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,y0.__webglTexture,m1,p0+K0):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,y0.__webglTexture,m1),R!==0?T.blitFramebuffer(y1,R1,y1+b1,R1+o1,x1,q1,x1+b1,q1+o1,T.COLOR_BUFFER_BIT,T.NEAREST):J2?T.copyTexSubImage3D(w1,m1,x1,q1,p0+K0,y1,R1,b1,o1):T.copyTexSubImage2D(w1,m1,x1,q1,y1,R1,b1,o1);i1.bindFramebuffer(T.READ_FRAMEBUFFER,null),i1.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else J2?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(w1,m1,x1,q1,p0,b1,o1,f1,c0,S0,l0.data):H.isCompressedArrayTexture?T.compressedTexSubImage3D(w1,m1,x1,q1,p0,b1,o1,f1,c0,l0.data):T.texSubImage3D(w1,m1,x1,q1,p0,b1,o1,f1,c0,S0,l0):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,m1,x1,q1,b1,o1,c0,S0,l0.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,m1,x1,q1,l0.width,l0.height,c0,l0.data):T.texSubImage2D(T.TEXTURE_2D,m1,x1,q1,b1,o1,c0,S0,l0);i1.pixelStorei(T.UNPACK_ROW_LENGTH,Z0),i1.pixelStorei(T.UNPACK_IMAGE_HEIGHT,J1),i1.pixelStorei(T.UNPACK_SKIP_PIXELS,K2),i1.pixelStorei(T.UNPACK_SKIP_ROWS,_0),i1.pixelStorei(T.UNPACK_SKIP_IMAGES,X4),m1===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&T.generateMipmap(w1),i1.unbindTexture()},this.initRenderTarget=function(M){H1.get(M).__webglFramebuffer===void 0&&D1.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D1.setTextureCube(M,0):M.isData3DTexture?D1.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D1.setTexture2DArray(M,0):D1.setTexture2D(M,0),i1.unbindTexture()},this.resetState=function(){j=0,N=0,e1=null,i1.reset(),r1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Y0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=W1._getDrawingBufferColorSpace(t),e.unpackColorSpace=W1._getUnpackColorSpace()}};var r2='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',h2='</title><path d="',n2='"/></svg>';var L8={title:"Burp Suite",slug:"burpsuite",get svg(){return r2+"Burp Suite"+h2+this.path+n2},path:"M0 0v24h24V0Zm11.063 3.357h1.874v2.756L10.41 9.2h2.527v3.748h4.579l-4.578 5.592v2.104h-1.876v-2.758l2.528-3.086h-2.527V11.05h-4.58l4.58-5.592Z",source:"https://portswigger.net",hex:"FF6633"};var Ut={title:"C",slug:"c",get svg(){return r2+"C"+h2+this.path+n2},path:"M16.5921 9.1962s-.354-3.298-3.627-3.39c-3.2741-.09-4.9552 2.474-4.9552 6.14 0 3.6651 1.858 6.5972 5.0451 6.5972 3.184 0 3.5381-3.665 3.5381-3.665l6.1041.365s.36 3.31-2.196 5.836c-2.552 2.5241-5.6901 2.9371-7.8762 2.9201-2.19-.017-5.2261.034-8.1602-2.97-2.938-3.0101-3.436-5.9302-3.436-8.8002 0-2.8701.556-6.6702 4.047-9.5502C7.444.72 9.849 0 12.254 0c10.0422 0 10.7172 9.2602 10.7172 9.2602z",source:"https://commons.wikimedia.org/wiki/File:The_C_Programming_Language_logo.svg",hex:"A8B9CC"},Gt={title:"C++",slug:"cplusplus",get svg(){return r2+"C++"+h2+this.path+n2},path:"M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z",source:"https://github.com/isocpp/logos/tree/64ef037049f87ac74875dbe72695e59118b52186",hex:"00599C"};var qt={title:"Flutter",slug:"flutter",get svg(){return r2+"Flutter"+h2+this.path+n2},path:"M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z",source:"https://flutter.dev/brand",hex:"02569B",guidelines:"https://flutter.dev/brand"};var S8={title:"Git",slug:"git",get svg(){return r2+"Git"+h2+this.path+n2},path:"M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z",source:"https://git-scm.com/community/logos",hex:"F03C2E",license:{type:"CC-BY-3.0",url:"https://spdx.org/licenses/CC-BY-3.0"}};var Wt={title:"IntelliJ IDEA",slug:"intellijidea",get svg(){return r2+"IntelliJ IDEA"+h2+this.path+n2},path:"M0 0v24h24V0zm3.723 3.111h5v1.834h-1.39v6.277h1.39v1.834h-5v-1.834h1.444V4.945H3.723zm11.055 0H17v6.5c0 .612-.055 1.111-.222 1.556-.167.444-.39.777-.723 1.11-.277.279-.666.557-1.11.668a3.933 3.933 0 0 1-1.445.278c-.778 0-1.444-.167-1.944-.445a4.81 4.81 0 0 1-1.279-1.056l1.39-1.555c.277.334.555.555.833.722.277.167.611.278.945.278.389 0 .721-.111 1-.389.221-.278.333-.667.333-1.278zM2.222 19.5h9V21h-9z",source:"https://www.jetbrains.com/idea/",hex:"000000",guidelines:"https://www.jetbrains.com/company/brand/"};var _8={title:"Linux",slug:"linux",get svg(){return r2+"Linux"+h2+this.path+n2},path:"M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z",source:"https://www.linuxfoundation.org/the-linux-mark/",hex:"FCC624"};var H8={title:"Metasploit",slug:"metasploit",get svg(){return r2+"Metasploit"+h2+this.path+n2},path:"M11.353 0h1.368q4.19.218 8.144 1.616.217.077.216.309-.015 4.033-.002 12.102 0 .81-.093 1.173c-.217.845-.76 1.635-1.326 2.325q-.318.388-1.024 1.046-2.955 2.75-6.01 5.094-.183.14-.516.335h-.17q-.627-.42-.945-.673-3.992-3.184-5.442-4.459-1.348-1.185-2.169-2.611c-.369-.64-.466-1.287-.465-2.099q.01-6.048.002-12.218c0-.183.09-.264.261-.325Q7.145.227 11.352 0ZM7.474 7.864q0-.094.069-.031l2.797 2.516a.374.372 21.2 0 1 .122.276l-.006 4.333a.182.182 0 0 0 .183.184l2.524-.018a.11.11 89.8 0 0 .108-.11q-.007-2.201.01-4.461.002-.173.146-.29 1.397-1.145 2.946-2.393.068-.055.068.032v10.881q0 .092.063.024.794-.865 1.628-1.838.71-.83.984-1.87.26-.989.262-1.997.007-4.754.009-9.768a.136.136 0 0 0-.137-.136q-1.15.004-2.424 0c-.287-.002-.441-.022-.619.149Q14.16 5.317 11.982 7.4a.046.046 0 0 1-.062 0Q9.782 5.437 7.769 3.525c-.234-.222-.515-.381-.843-.373q-1.09.026-2.33.005-.184-.004-.184.18-.003 4.54.005 9.032.002.536.036 1.027c.076 1.093.2 2.126.803 3.021.574.852 1.329 1.656 2.126 2.405q.023.022.054.026.04.006.04-.034z",source:"https://github.com/rapid7/metasploit-framework/blob/f8bd7dfd834354c9a2e2c03e1d9f5d53f8881954/docs/assets/images/favicon.png",hex:"2596CD"};var Xt={title:"PyCharm",slug:"pycharm",get svg(){return r2+"PyCharm"+h2+this.path+n2},path:"M7.833 6.666v-.055c0-1-.667-1.5-1.778-1.5H4.389v3.055h1.723c1.111 0 1.721-.666 1.721-1.5zM0 0v24h24V0H0zm2.223 3.167h4c2.389 0 3.833 1.389 3.833 3.445v.055c0 2.278-1.778 3.5-4.001 3.5H4.389v2.945H2.223V3.167zM11.277 21h-9v-1.5h9V21zm4.779-7.777c-2.944.055-5.111-2.223-5.111-5.057C10.944 5.333 13.056 3 16.111 3c1.889 0 3 .611 3.944 1.556l-1.389 1.61c-.778-.722-1.556-1.111-2.556-1.111-1.658 0-2.873 1.375-2.887 3.084.014 1.709 1.174 3.083 2.887 3.083 1.111 0 1.833-.445 2.61-1.167l1.39 1.389c-.999 1.112-2.166 1.779-4.054 1.779z",source:"https://www.jetbrains.com/company/brand/logos/",hex:"000000",guidelines:"https://www.jetbrains.com/company/brand/"};var V8={title:"Python",slug:"python",get svg(){return r2+"Python"+h2+this.path+n2},path:"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088",source:"https://www.python.org/community/logos/",hex:"3776AB",guidelines:"https://www.python.org/community/logos/"};var E8={title:"Wireshark",slug:"wireshark",get svg(){return r2+"Wireshark"+h2+this.path+n2},path:"m2.95 0c-1.62 0-2.95 1.32-2.95 2.95v18.1c0 1.63 1.32 2.95 2.95 2.95h18.1c1.62 0 2.95-1.32 2.95-2.95v-18.1c-.00024-1.63-1.32-2.95-2.95-2.95zm0 1.09h18.1c1.04 0 1.85.818 1.85 1.86v14h-5.27c-.335-.796-2.57-6.47.283-10.9a.516.517 0 0 0-.443-.794c-5.24.0827-8.2 3.19-9.74 6.21-1.35 2.64-1.63 4.91-1.69 5.53h-4.95v-14c0-1.04.817-1.86 1.85-1.86zm13.6 5.24c-2.62 5.24.248 11.4.248 11.4a.516.517 0 0 0 .469.301h5.62v3.05c0 1.04-.817 1.86-1.85 1.86h-18.1c-1.04 0-1.85-.818-1.85-1.86v-3.05h5.39a.516.517 0 0 0 .514-.477s.226-2.8 1.66-5.62c1.34-2.62 3.67-5.17 7.91-5.57z",source:"https://gitlab.com/wanduow/wireshark/-/blob/cd5539b0f76975474869984a9d2f0fce29d5c21e/image/wsicon.svg",hex:"1679A7"};var Pl="M68.0171 95.3445C69.529 95.9335 71.2532 95.8957 72.7793 95.1614L92.544 85.651C94.6209 84.6516 95.9417 82.5497 95.9417 80.2437V15.7568C95.9417 13.4508 94.6209 11.3489 92.5441 10.3495L72.7792 0.838806C70.7764 -0.124924 68.4325 0.111129 66.6746 1.38907C66.4235 1.57162 66.1844 1.77545 65.9599 2.00008L28.1225 36.5198L11.6413 24.0092C10.1071 22.8447 7.96114 22.9401 6.53621 24.2363L1.25016 29.0447C-0.4928 30.6302 -0.494797 33.3722 1.24584 34.9603L15.5389 48.0001L1.24584 61.0399C-0.494797 62.6279 -0.4928 65.37 1.25016 66.9555L6.53621 71.7639C7.96114 73.0601 10.1071 73.1555 11.6413 71.9909L28.1225 59.4804L65.9599 94.0001C66.5584 94.599 67.2612 95.05 68.0171 95.3445ZM71.9562 26.207L43.2464 48.0001L71.9562 69.7932V26.207Z",q4=[{id:"c",name:"C",category:"Programming Languages",description:"A foundational language for learning programming and low-level concepts.",iconPath:Ut.path,iconColor:"#a8c9ff",usageContext:"Used in the University Course Registration System project."},{id:"cpp",name:"C++",category:"Programming Languages",description:"A general-purpose language used for coursework and algorithmic problem solving.",iconPath:Gt.path,iconColor:"#65aaff",usageContext:"Used in the Scholarship Allocation System project."},{id:"python",name:"Python",category:"Programming Languages",description:"A versatile language used for scripting, automation and data-focused projects.",iconPath:V8.path,iconColor:`#${V8.hex}`,usageContext:"Used in JARVIS Assistant and Image Compression Using SVD."},{id:"vscode",name:"Visual Studio Code",category:"Development Tools",description:"A source-code editor with extensions for editing, debugging and working across languages.",iconPath:Pl,iconColor:"#28a8f2",iconViewBoxSize:96,iconFillRule:"evenodd"},{id:"pycharm",name:"PyCharm",category:"Development Tools",description:"A Python-focused integrated development environment from JetBrains.",iconPath:Xt.path,iconColor:"#f5f5f5"},{id:"intellij-idea",name:"IntelliJ IDEA",category:"Development Tools",description:"A JetBrains integrated development environment for JVM and other languages.",iconPath:Wt.path,iconColor:"#f5f5f5"},{id:"data-structures",name:"Data Structures",category:"Computer Science Foundations",description:"Core structures for organizing and working with data.",iconPath:"M5 5h5v5H5z M14 5h5v5h-5z M5 14h5v5H5z M14 14h5v5h-5z M10 7.5h4 M7.5 10v4 M16.5 10v4 M10 16.5h4",iconColor:"#c5ff00",iconStyle:"line"},{id:"algorithms",name:"Algorithms",category:"Computer Science Foundations",description:"Step-by-step methods for solving computational problems.",iconPath:"M4 6h5v5H4z M15 13h5v5h-5z M9 8.5h3a3 3 0 0 1 3 3v1.5 M12 11l3 3 3-3",iconColor:"#00e7ff",iconStyle:"line"},{id:"git",name:"Git",category:"Tools & Platforms",description:"A distributed version control system for tracking changes in code.",iconPath:S8.path,iconColor:`#${S8.hex}`},{id:"linux",name:"Linux",category:"Operating Systems",description:"An open-source, Unix-like operating system used across servers, desktops and development environments.",iconPath:_8.path,iconColor:`#${_8.hex}`},{id:"wireshark",name:"Wireshark",category:"Cybersecurity & Network Tools",description:"A network protocol analyzer for inspecting and understanding network traffic.",iconPath:E8.path,iconColor:`#${E8.hex}`},{id:"burp-suite",name:"Burp Suite",category:"Cybersecurity & Network Tools",description:"A web application security testing platform with tools for inspecting HTTP traffic.",iconPath:L8.path,iconColor:`#${L8.hex}`},{id:"metasploit",name:"Metasploit",category:"Cybersecurity & Network Tools",description:"A penetration testing framework used to assess and validate security controls.",iconPath:H8.path,iconColor:`#${H8.hex}`},{id:"flutter",name:"Flutter",category:"Frameworks & UI",description:"A UI toolkit for building applications for multiple platforms from a shared codebase.",iconPath:qt.path,iconColor:"#59b5ff"},{id:"cybersecurity",name:"Cybersecurity Fundamentals",category:"Cybersecurity",description:"Foundational security concepts that support ongoing cybersecurity learning.",iconPath:"M12 2 4 5v6c0 5.1 3.4 8.8 8 11 4.6-2.2 8-5.9 8-11V5l-8-3z M9 12l2 2 4-4",iconColor:"#c5ff00",iconStyle:"line"}];var K3=1,T8=1.27,jt=.38,Bl=.12,Yt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,F8=navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4,Il=s=>{let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");if(!e)throw new Error("Unable to create the technology icon canvas.");let a=78,c=s.iconViewBoxSize??24;e.beginPath(),e.arc(64,64,59,0,Math.PI*2),e.fillStyle="#08131d",e.fill(),e.shadowColor="rgba(0, 231, 255, 0.68)",e.shadowBlur=12,e.lineWidth=3,e.strokeStyle="#c5ff00",e.stroke(),e.shadowBlur=0,e.beginPath(),e.arc(64,64,54,0,Math.PI*2),e.lineWidth=1,e.strokeStyle="rgba(0, 231, 255, 0.52)",e.stroke(),e.save(),e.translate((t.width-a)/2,(t.height-a)/2),e.scale(a/c,a/c),e.fillStyle=s.iconColor,e.strokeStyle=s.iconColor,e.lineWidth=1.6,e.lineCap="round",e.lineJoin="round";let i=new Path2D(s.iconPath);s.iconStyle==="line"?e.stroke(i):e.fill(i,s.iconFillRule??"nonzero"),e.restore();let l=new x4(t);return l.colorSpace=E0,l.anisotropy=1,l},Nl=(s,t,e)=>{let a=new A0().setFromPoints(s);e.add(new i3(a,t))},Ol=s=>{let t=new c3({color:"#00dff5",transparent:!0,opacity:.22}),e=new c3({color:"#c5ff00",transparent:!0,opacity:.38});for(let a=-2;a<=2;a+=1){let c=a*Math.PI/7,i=K3*Math.cos(c),l=K3*Math.sin(c),r=[];for(let n=0;n<64;n+=1){let o=n/64*Math.PI*2;r.push(new k(i*Math.cos(o),l,i*Math.sin(o)))}let h=new A0().setFromPoints(r);s.add(new M4(h,a===0?e:t))}for(let a=0;a<8;a+=1){let c=a/8*Math.PI,i=[];for(let l=0;l<64;l+=1){let r=l/63*Math.PI*2;i.push(new k(K3*Math.cos(r)*Math.cos(c),K3*Math.sin(r),K3*Math.cos(r)*Math.sin(c)))}Nl(i,t,s)}},Ul=s=>{let t=new Float32Array(s*3),e=new Float32Array(s*3),a=new N1,c=Math.PI*(3-Math.sqrt(5));for(let r=0;r<s;r+=1){let h=1-r/Math.max(1,s-1)*2,n=Math.sqrt(1-h*h),o=c*r,v=r%5===0?2.05+r%17/16*.55:1.42+r%17/16*.9;t[r*3]=Math.cos(o)*n*v,t[r*3+1]=h*v,t[r*3+2]=Math.sin(o)*n*v,a.set(r%23===0?"#ffffff":r%11===0?"#a78bfa":r%4===0?"#c5ff00":r%3===0?"#00e7ff":"#c8d8e8"),e[r*3]=a.r,e[r*3+1]=a.g,e[r*3+2]=a.b}let i=new A0;i.setAttribute("position",new N0(t,3)),i.setAttribute("color",new N0(e,3));let l=new P3({size:.036,vertexColors:!0,transparent:!0,opacity:.9,sizeAttenuation:!0,depthWrite:!1});return new B3(i,l)},Kt=(s,t)=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg"),a=t.iconViewBoxSize??24;e.setAttribute("viewBox",`0 0 ${a} ${a}`),e.setAttribute("aria-hidden","true");let c=document.createElementNS("http://www.w3.org/2000/svg","path");c.setAttribute("d",t.iconPath),t.iconStyle==="line"?(c.setAttribute("fill","none"),c.setAttribute("stroke",t.iconColor),c.setAttribute("stroke-width","1.5"),c.setAttribute("stroke-linecap","round"),c.setAttribute("stroke-linejoin","round")):(c.setAttribute("fill",t.iconColor),c.setAttribute("fill-rule",t.iconFillRule??"nonzero")),e.appendChild(c),s.replaceChildren(e)},Gl=s=>{let t=document.createElement("button");t.className="technology-option",t.type="button",t.dataset.technologyId=s.id,t.setAttribute("aria-pressed","false");let e=document.createElement("span");e.className="technology-option-icon",Kt(e,s);let a=document.createElement("span");a.className="technology-option-name",a.textContent=s.name;let c=document.createElement("span");return c.className="technology-option-category",c.textContent=s.category,t.append(e,a,c),t},ql=(s,t)=>{if(!t){let h=document.createElement("p");h.className="technology-prompt",h.textContent="Select a technology to explore.",s.replaceChildren(h);return}let e=document.createElement("div");e.className="technology-detail";let a=document.createElement("span");a.className="technology-detail-icon",Kt(a,t);let c=document.createElement("div");c.className="technology-detail-heading";let i=document.createElement("p");i.className="technology-category",i.textContent=t.category;let l=document.createElement("h3");l.textContent=t.name,c.append(i,l);let r=document.createElement("p");if(r.className="technology-description",r.textContent=t.description,e.append(a,c,r),t.usageContext){let h=document.createElement("p");h.className="technology-usage",h.textContent=t.usageContext,e.appendChild(h)}s.replaceChildren(e)},Co=()=>{let s=document.querySelector("[data-tech-galaxy]"),t=s?.querySelector("[data-galaxy-canvas]"),e=s?.querySelector("[data-galaxy-stage]"),a=s?.querySelector("[data-technology-list]"),c=s?.querySelector("[data-technology-details]"),i=s?.querySelector("[data-galaxy-tooltip]"),l=s?.querySelector("[data-galaxy-status]"),r=s?.querySelector("[data-rotation-toggle]"),h=s?.querySelector("[data-rotation-label]"),n=s?.querySelector("[data-reset-globe]"),o=s?.querySelector("[data-clear-selection]");if(!s||!t||!e||!a||!c||!i||!l||!r||!h||!n||!o)return;let v=new Map,u=[],g=!1,f=()=>{};q4.forEach($=>{let E1=Gl($);v.set($.id,E1);let F1=document.createElement("li");F1.appendChild(E1),a.appendChild(F1)});let b=null,p=null,m=$=>{b=$,ql(c,$),o.disabled=$===null,v.forEach((E1,F1)=>{let a0=F1===$?.id;E1.classList.toggle("is-selected",a0),E1.setAttribute("aria-pressed",String(a0))}),_1(),f()};v.forEach($=>{$.addEventListener("click",()=>{let E1=q4.find(F1=>F1.id===$.dataset.technologyId);E1&&m(b?.id===E1.id?null:E1)})}),o.addEventListener("click",()=>m(null));let x,S=0,y=!1,L=Yt,A=0,d=null,w=null,P=$=>{console.warn("The technology globe could not start; the accessible list remains available.",$),g=!1,e.classList.add("is-static"),l.textContent="3D preview unavailable \xB7 explore the technology list below",r.disabled=!0,n.disabled=!0,i.classList.remove("is-visible"),e.classList.remove("is-hovering"),t.replaceChildren()};try{x=new j6({alpha:!0,antialias:!F8,powerPreference:"low-power"})}catch($){P($),r.disabled=!0,n.disabled=!0,r.setAttribute("aria-pressed","true"),r.setAttribute("aria-label","Globe rotation unavailable"),h.textContent="Rotation unavailable";return}x.setClearColor(0,0),x.outputColorSpace=E0,x.toneMapping=F4,x.toneMappingExposure=1.12,g=!0,t.appendChild(x.domElement),x.domElement.setAttribute("aria-hidden","true"),x.domElement.setAttribute("role","presentation"),x.domElement.style.touchAction="pan-y";let E=new v4,F=new T0(38,1,.1,40);F.position.set(0,0,5.2);let B=new L2;E.add(B);let q=new A4(K3,32,24),V=new L4({color:"#08131d",roughness:.94,metalness:.08,emissive:"#071c2b",emissiveIntensity:.72});B.add(new B0(q,V)),Ol(B),E.add(new V4("#9ec8ff",1.05));let O=new O3("#c5ff00",7,8);O.position.set(-2.2,2.4,3.1),E.add(O);let j=new O3("#00e7ff",5,7);j.position.set(2.4,-1.7,-2.6),E.add(j);let N=new s3({color:"#00e7ff",transparent:!0,opacity:.3,depthWrite:!1}),e1=new B0(new N3(1.47,.004,5,144),N);e1.rotation.set(1.18,-.24,.22),E.add(e1);let U=new s3({color:"#a78bfa",transparent:!0,opacity:.52,depthWrite:!1}),Q=new B0(new N3(1.54,.006,5,96,Math.PI*.48),U);Q.rotation.set(.58,.62,-.76),E.add(Q);let t1=F8?180:window.innerWidth<=760?320:640,M1=Ul(t1);M1.rotation.x=.28,E.add(M1);let k1=Math.PI*(3-Math.sqrt(5));q4.forEach(($,E1)=>{let F1=1-2*(E1+.5)/q4.length,a0=Math.sqrt(1-F1*F1),T=E1*k1,M0=a0*Math.cos(T),s0=a0*Math.sin(T),t0=new D3({map:Il($),transparent:!0,depthWrite:!1,sizeAttenuation:!0}),i1=new R3(t0);i1.position.set(M0*T8,F1*T8,s0*T8),i1.scale.setScalar(jt),B.add(i1),u.push({technology:$,sprite:i1,baseY:i1.position.y,phase:E1*.91})});let X=new E4,p1=new P1,z1=new k,L1=new k,g1=new e2(0,0,0),C1={x:0,y:0,pointerId:-1,node:null},h0=!1,_1=()=>{u.forEach(({technology:$,sprite:E1})=>{let F1=$.id===b?.id,a0=$.id===p?.technology.id;E1.scale.setScalar(jt*(F1?1.16:a0?1.22:1)),E1.material.opacity=b&&!F1?.48:1,E1.material.color.set(F1?"#efffbd":"#ffffff")})};f=()=>{g&&x.render(E,F)};let Y1=$=>{if(S=0,!(!y||L)){if($-A>=32){let E1=Math.min(($-A)/1e3,.08);A=$,B.rotation.y+=Bl*E1,u.forEach(F1=>{F1.sprite.position.y=F1.baseY+Math.sin($/1600+F1.phase)*.012}),M1.rotation.y+=E1*.012,f()}S=window.requestAnimationFrame(Y1)}},K1=()=>{!y||L||S!==0||(A=performance.now()-34,S=window.requestAnimationFrame(Y1))},B1=()=>{S!==0&&(window.cancelAnimationFrame(S),S=0)},m0=()=>{let $=e.getBoundingClientRect();if($.width===0||$.height===0)return;let E1=Math.min(window.devicePixelRatio||1,F8||$.width<=540?1:1.5);x.setPixelRatio(E1),x.setSize($.width,$.height,!1),F.aspect=$.width/$.height,F.updateProjectionMatrix(),f()},o0=($,E1)=>{let F1=x.domElement.getBoundingClientRect();p1.x=($-F1.left)/F1.width*2-1,p1.y=-((E1-F1.top)/F1.height)*2+1,B.updateMatrixWorld(!0),X.setFromCamera(p1,F);let a0=X.intersectObjects(u.map(T=>T.sprite),!1);F.getWorldDirection(L1),L1.negate();for(let T of a0){let M0=u.find(t0=>t0.sprite===T.object);if(!M0)continue;if(M0.sprite.getWorldPosition(z1),z1.normalize().dot(L1)>.08)return M0}return null},L0=($,E1,F1)=>{let a0=e.getBoundingClientRect();i.textContent=`${$.technology.name} \xB7 ${$.technology.category}`,i.style.left=`${Math.max(10,Math.min(E1-a0.left,a0.width-210))}px`,i.style.top=`${Math.max(10,Math.min(F1-a0.top-46,a0.height-44))}px`,i.classList.add("is-visible")},i0=($,E1,F1)=>{p!==$&&(p=$),_1(),$?(e.classList.add("is-hovering"),L0($,E1,F1)):(e.classList.remove("is-hovering"),i.classList.remove("is-visible")),f()};x.domElement.addEventListener("pointermove",$=>{if(C1.pointerId===$.pointerId){let E1=$.clientX-C1.x,F1=$.clientY-C1.y;Math.abs(E1)+Math.abs(F1)>5&&(h0=!0,C1.node||(B.rotation.y+=E1*.006,B.rotation.x=l8.clamp(B.rotation.x+F1*.004,-.65,.65),f()),C1.x=$.clientX,C1.y=$.clientY);return}$.pointerType==="mouse"&&i0(o0($.clientX,$.clientY),$.clientX,$.clientY)}),x.domElement.addEventListener("pointerdown",$=>{C1.x=$.clientX,C1.y=$.clientY,C1.pointerId=$.pointerId,C1.node=o0($.clientX,$.clientY),h0=!1,x.domElement.setPointerCapture($.pointerId)}),x.domElement.addEventListener("pointerup",$=>{if(C1.pointerId===$.pointerId){if(!h0){let E1=o0($.clientX,$.clientY)??C1.node;E1&&m(b?.id===E1.technology.id?null:E1.technology)}C1.pointerId=-1,C1.node=null}}),x.domElement.addEventListener("pointercancel",()=>{C1.pointerId=-1,C1.node=null}),x.domElement.addEventListener("pointerleave",()=>{C1.pointerId===-1&&i0(null,0,0)}),r.setAttribute("aria-pressed",String(L)),h.textContent=L?"Resume rotation":"Pause rotation",Yt&&(l.textContent="Rotation paused by reduced-motion preference \xB7 select a node to explore"),r.addEventListener("click",()=>{L=!L,r.setAttribute("aria-pressed",String(L)),r.setAttribute("aria-label",L?"Resume globe rotation":"Pause globe rotation"),h.textContent=L?"Resume rotation":"Pause rotation",L?B1():K1()}),n.addEventListener("click",()=>{B.rotation.copy(g1),u.forEach($=>{$.sprite.position.y=$.baseY}),f()}),w=typeof IntersectionObserver<"u"?new IntersectionObserver(([$])=>{y=$.isIntersecting,y?K1():B1()},{threshold:.12}):null,w?.observe(e),w||(y=!0,K1()),typeof ResizeObserver<"u"?(d=new ResizeObserver(m0),d.observe(e)):window.addEventListener("resize",m0),x.domElement.addEventListener("webglcontextlost",$=>{$.preventDefault(),B1(),P(new Error("The WebGL context was lost.")),L=!0,w?.disconnect(),d?.disconnect(),r.setAttribute("aria-pressed","true"),r.setAttribute("aria-label","Globe rotation unavailable"),h.textContent="Rotation unavailable",x.dispose()}),m0(),(L||!y)&&f();let X0=()=>{B1(),w?.disconnect(),d?.disconnect(),window.removeEventListener("resize",m0),E.traverse($=>{$ instanceof B0||$ instanceof i3||$ instanceof B3?($.geometry.dispose(),(Array.isArray($.material)?$.material:[$.material]).forEach(F1=>{"map"in F1&&F1.map&&F1.map.dispose(),F1.dispose()})):$ instanceof R3&&($.material.map?.dispose(),$.material.dispose())}),x.dispose()};window.addEventListener("pagehide",X0,{once:!0})};export{Co as initializeTechGalaxy};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
