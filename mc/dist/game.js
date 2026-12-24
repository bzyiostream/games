(()=>{var Ll="170";var yd=0,lc=1,bd=2;var xh=1,_d=2,ki=3,nn=0,Fe=1,Le=2,tn=0,qn=1,Zn=2,cc=3,hc=4,vd=5,yn=100,Md=101,wd=102,Sd=103,Ed=104,Td=200,Ad=201,Rd=202,Cd=203,ma=204,ga=205,Id=206,Pd=207,Ld=208,Dd=209,kd=210,Nd=211,Ud=212,Bd=213,Od=214,xa=0,ya=1,ba=2,Kn=3,_a=4,va=5,Ma=6,wa=7,Dl=0,Fd=1,zd=2,en=0,Hd=1,Vd=2,Gd=3,Wd=4,qd=5,Xd=6,Yd=7;var yh=300,Jn=301,jn=302,Sa=303,Ea=304,Zr=306,Qn=1e3,wi=1001,Ta=1002,Ee=1003,$d=1004;var Fs=1005;var oi=1006,Bo=1007;var Ui=1008;var Fi=1009,bh=1010,_h=1011,As=1012,kl=1013,_n=1014,Si=1015,Ls=1016,Nl=1017,Ul=1018,ts=1020,vh=35902,Mh=1021,wh=1022,gi=1023,Sh=1024,Eh=1025,Xn=1026,es=1027,Bl=1028,Ol=1029,Th=1030,Fl=1031;var zl=1033,mr=33776,gr=33777,xr=33778,yr=33779,Aa=35840,Ra=35841,Ca=35842,Ia=35843,Pa=36196,La=37492,Da=37496,ka=37808,Na=37809,Ua=37810,Ba=37811,Oa=37812,Fa=37813,za=37814,Ha=37815,Va=37816,Ga=37817,Wa=37818,qa=37819,Xa=37820,Ya=37821,br=36492,$a=36494,Za=36495,Ah=36283,Ka=36284,Ja=36285,ja=36286;var vr=2300,Qa=2301,Oo=2302,dc=2400,uc=2401,fc=2402;var Zd=3200,Kd=3201;var Rh=0,Jd=1,ji="",_e="srgb",as="srgb-linear",Kr="linear",oe="srgb";var Cn=7680;var pc=519,jd=512,Qd=513,tu=514,Ch=515,eu=516,iu=517,nu=518,su=519,mc=35044,Ih=35048;var gc="300 es",Bi=2e3,Mr=2001,sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _r=Math.PI/180,tl=180/Math.PI;function Ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ye(s,t,e){return Math.max(t,Math.min(e,s))}function ru(s,t){return(s%t+t)%t}function Fo(s,t,e){return(1-e)*s+e*t}function gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var jt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],b=n[1],v=n[4],_=n[7],P=n[2],T=n[5],A=n[8];return r[0]=o*x+a*b+l*P,r[3]=o*m+a*v+l*T,r[6]=o*p+a*_+l*A,r[1]=c*x+h*b+d*P,r[4]=c*m+h*v+d*T,r[7]=c*p+h*_+d*A,r[2]=u*x+f*b+g*P,r[5]=u*m+f*v+g*T,r[8]=u*p+f*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new zt;function Ph(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ou(){let s=wr("canvas");return s.style.display="block",s}var xc={};function Ss(s){s in xc||(xc[s]=!0,console.warn(s))}function au(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function lu(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cu(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var yc=[.64,.33,.3,.6,.15,.06],bc=[.2126,.7152,.0722],_c=[.3127,.329],vc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[as]:{primaries:yc,whitePoint:_c,transfer:Kr,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:bc,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:yc,whitePoint:_c,transfer:oe,toXYZ:vc,fromXYZ:Mc,luminanceCoefficients:bc,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}});var In,el=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{In===void 0&&(In=wr("canvas")),In.width=t.width,In.height=t.height;let i=In.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=In}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hu=0,Sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ho(n[o].image)):r.push(Ho(n[o]))}else r=Ho(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?el.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var du=0,$e=class s extends sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=wi,n=wi,r=oi,o=Ui,a=gi,l=Fi,c=s.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Ds(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=yh;$e.DEFAULT_ANISOTROPY=1;var ve=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,P=(p+1)/2,T=(h+u)/4,A=(d+x)/4,I=(g+m)/4;return v>_&&v>P?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=T/i,r=A/i):_>P?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=T/n,r=I/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=A/r,n=I/r),this.set(i,n,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends sn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new $e(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Er=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends $e{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-a,p=l*u+c*f+h*g+d*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),T=Math.atan2(P,p*b);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let _=a*b;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new R,wc=new rn,Hi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Hs.subVectors(this.max,xs),Pn.subVectors(t.a,xs),Ln.subVectors(t.b,xs),Dn.subVectors(t.c,xs),Xi.subVectors(Ln,Pn),Yi.subVectors(Dn,Ln),dn.subVectors(Pn,Dn);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-dn.z,dn.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,dn.z,0,-dn.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-dn.y,dn.x,0];return!Go(e,Pn,Ln,Dn,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,Pn,Ln,Dn,Hs))?!1:(Vs.crossVectors(Xi,Yi),e=[Vs.x,Vs.y,Vs.z],Go(e,Pn,Ln,Dn,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new R,new R,new R,new R,new R,new R,new R,new R],fi=new R,zs=new Hi,Pn=new R,Ln=new R,Dn=new R,Xi=new R,Yi=new R,dn=new R,xs=new R,Hs=new R,Vs=new R,un=new R;function Go(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){un.fromArray(s,r);let a=n.x*Math.abs(un.x)+n.y*Math.abs(un.y)+n.z*Math.abs(un.z),l=t.dot(un),c=e.dot(un),h=i.dot(un);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var uu=new Hi,ys=new R,Wo=new R,Vi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):uu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ys,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Wo)),this.expandByPoint(ys.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new R,qo=new R,Gs=new R,$i=new R,Xo=new R,Ws=new R,Yo=new R,Rs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){qo.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=$i.dot(this.direction),l=-$i.dot(Gs),c=$i.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(qo).addScaledVector(Gs,u),f}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),n=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,n,r){Xo.subVectors(e,t),Ws.subVectors(i,t),Yo.crossVectors(Xo,Ws);let o=this.direction.dot(Yo),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);let l=a*this.direction.dot(Ws.crossVectors($i,Ws));if(l<0)return null;let c=a*this.direction.dot(Xo.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(Yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class s{constructor(t,e,i,n,r,o,a,l,c,h,d,u,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,i,n,r,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/kn.setFromMatrixColumn(t,0).length(),r=1/kn.setFromMatrixColumn(t,1).length(),o=1/kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fu,t,pu)}lookAt(t,e,i){let n=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Zi.crossVectors(i,ti),Zi.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Zi.crossVectors(i,ti)),Zi.normalize(),qs.crossVectors(ti,Zi),n[0]=Zi.x,n[4]=qs.x,n[8]=ti.x,n[1]=Zi.y,n[5]=qs.y,n[9]=ti.y,n[2]=Zi.z,n[6]=qs.z,n[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],_=i[11],P=i[15],T=n[0],A=n[4],I=n[8],S=n[12],M=n[1],C=n[5],H=n[9],O=n[13],W=n[2],$=n[6],V=n[10],Q=n[14],G=n[3],it=n[7],rt=n[11],ut=n[15];return r[0]=o*T+a*M+l*W+c*G,r[4]=o*A+a*C+l*$+c*it,r[8]=o*I+a*H+l*V+c*rt,r[12]=o*S+a*O+l*Q+c*ut,r[1]=h*T+d*M+u*W+f*G,r[5]=h*A+d*C+u*$+f*it,r[9]=h*I+d*H+u*V+f*rt,r[13]=h*S+d*O+u*Q+f*ut,r[2]=g*T+x*M+m*W+p*G,r[6]=g*A+x*C+m*$+p*it,r[10]=g*I+x*H+m*V+p*rt,r[14]=g*S+x*O+m*Q+p*ut,r[3]=b*T+v*M+_*W+P*G,r[7]=b*A+v*C+_*$+P*it,r[11]=b*I+v*H+_*V+P*rt,r[15]=b*S+v*O+_*Q+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-n*c*d-r*a*u+i*c*u+n*a*f-i*l*f)+x*(+e*l*f-e*c*u+r*o*u-n*o*f+n*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*d+e*a*u+n*o*d-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=d*m*c-x*u*c+x*l*f-a*m*f-d*l*p+a*u*p,v=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,_=h*x*c-g*d*c+g*a*f-o*x*f-h*a*p+o*d*p,P=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,T=e*b+i*v+n*_+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=b*A,t[1]=(x*u*r-d*m*r-x*n*f+i*m*f+d*n*p-i*u*p)*A,t[2]=(a*m*r-x*l*r+x*n*c-i*m*c-a*n*p+i*l*p)*A,t[3]=(d*l*r-a*u*r-d*n*c+i*u*c+a*n*f-i*l*f)*A,t[4]=v*A,t[5]=(h*m*r-g*u*r+g*n*f-e*m*f-h*n*p+e*u*p)*A,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*n*c-e*u*c-o*n*f+e*l*f)*A,t[8]=_*A,t[9]=(g*d*r-h*x*r-g*i*f+e*x*f+h*i*p-e*d*p)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*f-e*a*f)*A,t[12]=P*A,t[13]=(h*x*n-g*d*n+g*i*u-e*x*u-h*i*m+e*d*m)*A,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*d*n-h*a*n+h*i*l-e*d*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,b=l*c,v=l*h,_=l*d,P=i.x,T=i.y,A=i.z;return n[0]=(1-(x+p))*P,n[1]=(f+_)*P,n[2]=(g-v)*P,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+p))*T,n[6]=(m+b)*T,n[7]=0,n[8]=(g+v)*A,n[9]=(m-b)*A,n[10]=(1-(u+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=kn.set(n[0],n[1],n[2]).length(),o=kn.set(n[4],n[5],n[6]).length(),a=kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],pi.copy(this);let c=1/r,h=1/o,d=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Bi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),f,g;if(a===Bi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Bi){let l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-r),u=(e+t)*c,f=(i+n)*h,g,x;if(a===Bi)g=(o+r)*d,x=-2*d;else if(a===Mr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},kn=new R,pi=new de,fu=new R(0,0,0),pu=new R(1,1,1),Zi=new R,qs=new R,ti=new R,Sc=new de,Ec=new rn,He=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mu=0,Tc=new R,Nn=new rn,Pi=new de,Xs=new R,bs=new R,gu=new R,xu=new rn,Ac=new R(1,0,0),Rc=new R(0,1,0),Cc=new R(0,0,1),Ic={type:"added"},yu={type:"removed"},Un={type:"childadded",child:null},$o={type:"childremoved",child:null},Te=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new He,i=new rn,n=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xs.copy(t):Xs.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(bs,Xs,this.up):Pi.lookAt(Xs,bs,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),Nn.setFromRotationMatrix(Pi),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Un.child=t,this.dispatchEvent(Un),Un.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yu),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Un.child=t,this.dispatchEvent(Un),Un.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Te.DEFAULT_UP=new R(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new R,Li=new R,Zo=new R,Di=new R,Bn=new R,On=new R,Pc=new R,Ko=new R,Jo=new R,jo=new R,Qo=new ve,ta=new ve,ea=new ve,Qi=class s{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),mi.subVectors(t,e),n.cross(mi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){mi.subVectors(n,e),Li.subVectors(i,e),Zo.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Li),l=mi.dot(Zo),c=Li.dot(Li),h=Li.dot(Zo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Qo.setScalar(0),ta.setScalar(0),ea.setScalar(0),Qo.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,i),ea.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Qo,r.x),o.addScaledVector(ta,r.y),o.addScaledVector(ea,r.z),o}static isFrontFacing(t,e,i,n){return mi.subVectors(i,e),Li.subVectors(t,e),mi.cross(Li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),mi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Bn.subVectors(n,i),On.subVectors(r,i),Ko.subVectors(t,i);let l=Bn.dot(Ko),c=On.dot(Ko);if(l<=0&&c<=0)return e.copy(i);Jo.subVectors(t,n);let h=Bn.dot(Jo),d=On.dot(Jo);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Bn,o);jo.subVectors(t,r);let f=Bn.dot(jo),g=On.dot(jo);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(On,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Pc.subVectors(r,n),a=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(Pc,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Bn,o).addScaledVector(On,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ia(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var st=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=ru(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ia(o,r,t+1/3),this.g=ia(o,r,t),this.b=ia(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Lh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Zt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ye(Oe.r*255,0,255))*65536+Math.round(Ye(Oe.g*255,0,255))*256+Math.round(Ye(Oe.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Oe.copy(this),e);let i=Oe.r,n=Oe.g,r=Oe.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=_e){Zt.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,i=Oe.g,n=Oe.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Ys);let i=Fo(Ki.h,Ys.h,e),n=Fo(Ki.s,Ys.s,e),r=Fo(Ki.l,Ys.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new st;st.NAMES=Lh;var bu=0,Gi=class extends sn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ds(),this.name="",this.blending=qn,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(i.blending=this.blending),this.side!==nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ma&&(i.blendSrc=this.blendSrc),this.blendDst!==ga&&(i.blendDst=this.blendDst),this.blendEquation!==yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qt=class extends Gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new R,$s=new jt,ze=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),i=Xe(i,this.array),n=Xe(n,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var is=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ns=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},_u=0,ri=new de,na=new Te,Fn=new R,ei=new Hi,_s=new Hi,Ie=new R,De=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?ns:is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(ei.min,_s.min),ei.expandByPoint(Ie),Ie.addVectors(ei.max,_s.max),ei.expandByPoint(Ie)):(ei.expandByPoint(_s.min),ei.expandByPoint(_s.max))}ei.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Fn.fromBufferAttribute(t,c),Ie.add(Fn)),n=Math.max(n,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new R,l[I]=new R;let c=new R,h=new R,d=new R,u=new jt,f=new jt,g=new jt,x=new R,m=new R;function p(I,S,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,S=b.length;I<S;++I){let M=b[I],C=M.start,H=M.count;for(let O=C,W=C+H;O<W;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new R,_=new R,P=new R,T=new R;function A(I){P.fromBufferAttribute(n,I),T.copy(P);let S=a[I];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(T,S);let C=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,C)}for(let I=0,S=b.length;I<S;++I){let M=b[I],C=M.start,H=M.count;for(let O=C,W=C+H;O<W;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ze(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new de,fn=new Rs,Zs=new Vi,Dc=new R,Ks=new R,Js=new R,js=new R,sa=new R,Qs=new R,kc=new R,tr=new R,Pt=class extends Te{constructor(t=new De,e=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(sa.fromBufferAttribute(d,t),o?Qs.addScaledVector(sa,h):Qs.addScaledVector(sa.sub(e),h))}e.add(Qs)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere),Zs.applyMatrix4(r),fn.copy(t.ray).recast(t.near),!(Zs.containsPoint(fn.origin)===!1&&(fn.intersectSphere(Zs,Dc)===null||fn.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),fn.copy(t.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,P=v;_<P;_+=3){let T=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);n=er(this,p,t,i,c,h,d,T,A,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=er(this,o,t,i,c,h,d,b,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,P=v;_<P;_+=3){let T=_,A=_+1,I=_+2;n=er(this,p,t,i,c,h,d,T,A,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,_=m+2;n=er(this,o,t,i,c,h,d,b,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function vu(s,t,e,i,n,r,o,a){let l;if(t.side===Fe?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===nn,a),l===null)return null;tr.copy(a),tr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:s}}function er(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Ks),s.getVertexPosition(l,Js),s.getVertexPosition(c,js);let h=vu(s,t,e,i,Ks,Js,js,kc);if(h){let d=new R;Qi.getBarycoord(kc,Ks,Js,js,d),n&&(h.uv=Qi.getInterpolatedAttribute(n,a,l,c,d,new jt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,d,new jt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,d,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Qi.getNormal(Ks,Js,js,u.normal),h.face=u,h.barycoord=d}return h}var Ut=class s extends De{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function g(x,m,p,b,v,_,P,T,A,I,S){let M=_/A,C=P/I,H=_/2,O=P/2,W=T/2,$=A+1,V=I+1,Q=0,G=0,it=new R;for(let rt=0;rt<V;rt++){let ut=rt*C-O;for(let Ct=0;Ct<$;Ct++){let Kt=Ct*M-H;it[x]=Kt*b,it[m]=ut*v,it[p]=W,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[p]=T>0?1:-1,h.push(it.x,it.y,it.z),d.push(Ct/A),d.push(1-rt/I),Q+=1}}for(let rt=0;rt<I;rt++)for(let ut=0;ut<A;ut++){let Ct=u+ut+$*rt,Kt=u+ut+$*(rt+1),Y=u+(ut+1)+$*(rt+1),tt=u+(ut+1)+$*rt;l.push(Ct,Kt,tt),l.push(Kt,Y,tt),G+=6}a.addGroup(f,G,S),f+=G,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ve(s){let t={};for(let e=0;e<s.length;e++){let i=ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Mu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var wu={clone:ss,merge:Ve},Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ar=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new R,Nc=new jt,Uc=new jt,Ge=class extends Ar{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Uc),e.subVectors(Uc,Nc)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zn=-90,Hn=1,sl=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(zn,Hn,t,e);n.layers=this.layers,this.add(n);let r=new Ge(zn,Hn,t,e);r.layers=this.layers,this.add(r);let o=new Ge(zn,Hn,t,e);o.layers=this.layers,this.add(o);let a=new Ge(zn,Hn,t,e);a.layers=this.layers,this.add(a);let l=new Ge(zn,Hn,t,e);l.layers=this.layers,this.add(l);let c=new Ge(zn,Hn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Rr=class extends $e{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Jn,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Rr(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ut(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:tn});r.uniforms.tEquirect.value=e;let o=new Pt(n,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=oi),new sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ra=new R,Tu=new R,Au=new zt,Ni=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ra.subVectors(i,e).cross(Tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ra),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Au.getNormalMatrix(t),n=this.coplanarPoint(ra).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pn=new Vi,ir=new R,Cs=class{constructor(t=new Ni,e=new Ni,i=new Ni,n=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],b=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-r,u-c,m-f,_-p).normalize(),i[1].setComponents(l+r,u+c,m+f,_+p).normalize(),i[2].setComponents(l+o,u+h,m+g,_+b).normalize(),i[3].setComponents(l-o,u-h,m-g,_-b).normalize(),i[4].setComponents(l-a,u-d,m-x,_-v).normalize(),e===Bi)i[5].setComponents(l+a,u+d,m+x,_+v).normalize();else if(e===Mr)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(t){return pn.center.set(0,0,0),pn.radius=.7071067811865476,pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ir.x=n.normal.x>0?t.max.x:t.min.x,ir.y=n.normal.y>0?t.max.y:t.min.y,ir.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kh(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ru(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var rs=class s extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let v=0;v<c;v++){let _=v*d-r;g.push(_,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,_=b+c*(p+1),P=b+1+c*(p+1),T=b+1+c*p;f.push(v,_,T),f.push(_,P,T)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iu=`#ifdef USE_ALPHAHASH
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
#endif`,Pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bu=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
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
#endif`,Gu=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ju=`#define PI 3.141592653589793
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
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Rf=`struct PhysicalMaterial {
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
}`,Cf=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ip=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,Yp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,jp=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,im=`#define TOON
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
}`,nm=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Cu,alphahash_pars_fragment:Iu,alphamap_fragment:Pu,alphamap_pars_fragment:Lu,alphatest_fragment:Du,alphatest_pars_fragment:ku,aomap_fragment:Nu,aomap_pars_fragment:Uu,batching_pars_vertex:Bu,batching_vertex:Ou,begin_vertex:Fu,beginnormal_vertex:zu,bsdfs:Hu,iridescence_fragment:Vu,bumpmap_pars_fragment:Gu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Xu,clipping_planes_vertex:Yu,color_fragment:$u,color_pars_fragment:Zu,color_pars_vertex:Ku,color_vertex:Ju,common:ju,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:tf,displacementmap_pars_vertex:ef,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:of,colorspace_pars_fragment:af,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:hf,envmap_pars_vertex:df,envmap_physical_pars_fragment:Mf,envmap_vertex:uf,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:xf,lightmap_pars_fragment:yf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:_f,lights_pars_begin:vf,lights_toon_fragment:wf,lights_toon_pars_fragment:Sf,lights_phong_fragment:Ef,lights_phong_pars_fragment:Tf,lights_physical_fragment:Af,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:If,lights_fragment_end:Pf,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Nf,map_fragment:Uf,map_pars_fragment:Bf,map_particle_fragment:Of,map_particle_pars_fragment:Ff,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Wf,morphtarget_pars_vertex:qf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:$f,normal_pars_fragment:Zf,normal_pars_vertex:Kf,normal_vertex:Jf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ep,iridescence_pars_fragment:ip,opaque_fragment:np,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:op,dithering_fragment:ap,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:xp,skinnormal_vertex:yp,specularmap_fragment:bp,specularmap_pars_fragment:_p,tonemapping_fragment:vp,tonemapping_pars_fragment:Mp,transmission_fragment:wp,transmission_pars_fragment:Sp,uv_pars_fragment:Ep,uv_pars_vertex:Tp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Ip,backgroundCube_vert:Pp,backgroundCube_frag:Lp,cube_vert:Dp,cube_frag:kp,depth_vert:Np,depth_frag:Up,distanceRGBA_vert:Bp,distanceRGBA_frag:Op,equirect_vert:Fp,equirect_frag:zp,linedashed_vert:Hp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Wp,meshlambert_vert:qp,meshlambert_frag:Xp,meshmatcap_vert:Yp,meshmatcap_frag:$p,meshnormal_vert:Zp,meshnormal_frag:Kp,meshphong_vert:Jp,meshphong_frag:jp,meshphysical_vert:Qp,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:im,points_vert:nm,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:lm},ot={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Mi={basic:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new st(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ve([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ve([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new st(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ve([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ve([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ve([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ve([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ve([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ve([ot.lights,ot.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Mi.physical={uniforms:Ve([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var nr={r:0,b:0,g:0},mn=new He,cm=new de;function hm(s,t,e,i,n,r,o){let a=new st(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,_=g(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let P=s.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Zr)?(h===void 0&&(h=new Pt(new Ut(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:ss(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),mn.copy(v.backgroundRotation),mn.x*=-1,mn.y*=-1,mn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(mn)),h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==oe,(d!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pt(new rs(2,2),new ai({name:"BackgroundMaterial",uniforms:ss(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(nr,Dh(s)),i.buffers.color.setClear(nr.r,nr.g,nr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m}}function dm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(M,C,H,O,W){let $=!1,V=d(O,H,C);r!==V&&(r=V,c(r.object)),$=f(M,O,H,W),$&&g(M,O,H,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,C,H,O),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,C,H){let O=H.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let $=W[C.id];$===void 0&&($={},W[C.id]=$);let V=$[O];return V===void 0&&(V=u(l()),$[O]=V),V}function u(M){let C=[],H=[],O=[];for(let W=0;W<e;W++)C[W]=0,H[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,C,H,O){let W=r.attributes,$=C.attributes,V=0,Q=H.getAttributes();for(let G in Q)if(Q[G].location>=0){let rt=W[G],ut=$[G];if(ut===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),rt===void 0||rt.attribute!==ut||ut&&rt.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(M,C,H,O){let W={},$=C.attributes,V=0,Q=H.getAttributes();for(let G in Q)if(Q[G].location>=0){let rt=$[G];rt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let ut={};ut.attribute=rt,rt&&rt.data&&(ut.data=rt.data),W[G]=ut,V++}r.attributes=W,r.attributesNum=V,r.index=O}function x(){let M=r.newAttributes;for(let C=0,H=M.length;C<H;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let H=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,O[M]===0&&(s.enableVertexAttribArray(M),O[M]=1),W[M]!==C&&(s.vertexAttribDivisor(M,C),W[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let H=0,O=C.length;H<O;H++)C[H]!==M[H]&&(s.disableVertexAttribArray(H),C[H]=0)}function v(M,C,H,O,W,$,V){V===!0?s.vertexAttribIPointer(M,C,H,W,$):s.vertexAttribPointer(M,C,H,O,W,$)}function _(M,C,H,O){x();let W=O.attributes,$=H.getAttributes(),V=C.defaultAttributeValues;for(let Q in $){let G=$[Q];if(G.location>=0){let it=W[Q];if(it===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){let rt=it.normalized,ut=it.itemSize,Ct=t.get(it);if(Ct===void 0)continue;let Kt=Ct.buffer,Y=Ct.type,tt=Ct.bytesPerElement,yt=Y===s.INT||Y===s.UNSIGNED_INT||it.gpuType===kl;if(it.isInterleavedBufferAttribute){let at=it.data,Et=at.stride,Lt=it.offset;if(at.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,at.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let Bt=0;Bt<G.locationSize;Bt++)v(G.location+Bt,ut/G.locationSize,Y,rt,Et*tt,(Lt+ut/G.locationSize*Bt)*tt,yt)}else{if(it.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,it.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let at=0;at<G.locationSize;at++)v(G.location+at,ut/G.locationSize,Y,rt,ut*tt,ut/G.locationSize*at*tt,yt)}}else if(V!==void 0){let rt=V[Q];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(G.location,rt);break;case 3:s.vertexAttrib3fv(G.location,rt);break;case 4:s.vertexAttrib4fv(G.location,rt);break;default:s.vertexAttrib1fv(G.location,rt)}}}}b()}function P(){I();for(let M in i){let C=i[M];for(let H in C){let O=C[H];for(let W in O)h(O[W].object),delete O[W];delete C[H]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let H in C){let O=C[H];for(let W in O)h(O[W].object),delete O[W];delete C[H]}delete i[M.id]}function A(M){for(let C in i){let H=i[C];if(H[M.id]===void 0)continue;let O=H[M.id];for(let W in O)h(O[W].object),delete O[W];delete H[M.id]}}function I(){S(),o=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function um(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==gi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!I)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:T}}function pm(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Ni,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,v=b*4,_=p.clippingState||null;l.value=_,_=h(g,u,v,f);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function mm(s){let t=new WeakMap;function e(o,a){return a===Sa?o.mapping=Jn:a===Ea&&(o.mapping=jn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===Ea)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Cr=class extends Ar{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wn=4,Bc=[.125,.215,.35,.446,.526,.582],bn=20,oa=new Cr,Oc=new st,aa=null,la=0,ca=0,ha=!1,xn=(1+Math.sqrt(5))/2,Vn=1/xn,Fc=[new R(-xn,Vn,0),new R(xn,Vn,0),new R(-Vn,0,xn),new R(Vn,0,xn),new R(0,xn,-Vn),new R(0,xn,Vn),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){aa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(aa,la,ca),this._renderer.xr.enabled=ha,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jn||t.mapping===jn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),aa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Ls,format:gi,colorSpace:as,depthBuffer:!1},n=zc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=xm(r,t,e)}return n}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,i,n){let a=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oc),h.toneMapping=en,h.autoClear=!1;let f=new Qt({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Pt(new Ut,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Oc),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;sr(n,b*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Jn||t.mapping===jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;sr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,oa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fc[(n-r-1)%Fc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Pt(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):bn;m>bn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bn}`);let p=[],b=0;for(let A=0;A<bn;++A){let I=A/x,S=Math.exp(-I*I/2);p.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let _=this._sizeLods[n],P=3*_*(n>v-Wn?n-v+Wn:0),T=4*(this._cubeSize-_);sr(e,P,T,3*_,2*_),l.setRenderTarget(e),l.render(d,oa)}};function gm(s){let t=[],e=[],i=[],n=s,r=s-Wn+1+Bc.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Wn?l=Bc[o-s+Wn-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,I=T>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];b.set(S,x*g*T),v.set(u,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let P=new De;P.setAttribute("position",new ze(b,x)),P.setAttribute("uv",new ze(v,m)),P.setAttribute("faceIndex",new ze(_,p)),t.push(P),n>Wn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zc(s,t,e){let i=new zi(s,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function xm(s,t,e){let i=new Float32Array(bn),n=new R(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:bn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Hc(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Vc(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function ym(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sa||l===Ea,h=l===Jn||l===jn;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ir(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Ir(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ss("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function _m(s,t,e,i){let n={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete n[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,_=b.length;v<_;v+=3){let P=b[v+0],T=b[v+1],A=b[v+2];u.push(P,T,T,A,A,P)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let P=v+0,T=v+1,A=v+2;u.push(P,T,T,A,A,P)}}else return;let m=new(Ph(u)?ns:is)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function vm(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Mm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function wm(s,t,e){let i=new WeakMap,n=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,P=1;_>t.maxTextureSize&&(P=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*P*4*d),A=new Er(T,_,P,d);A.type=Si,A.needsUpdate=!0;let I=v*4;for(let M=0;M<d;M++){let C=m[M],H=p[M],O=b[M],W=_*P*4*M;for(let $=0;$<C.count;$++){let V=$*I;f===!0&&(n.fromBufferAttribute(C,$),T[W+V+0]=n.x,T[W+V+1]=n.y,T[W+V+2]=n.z,T[W+V+3]=0),g===!0&&(n.fromBufferAttribute(H,$),T[W+V+4]=n.x,T[W+V+5]=n.y,T[W+V+6]=n.z,T[W+V+7]=0),x===!0&&(n.fromBufferAttribute(O,$),T[W+V+8]=n.x,T[W+V+9]=n.y,T[W+V+10]=n.z,T[W+V+11]=O.itemSize===4?n.w:1)}}u={count:d,texture:A,size:new jt(_,P)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Sm(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Pr=class extends $e{constructor(t,e,i,n,r,o,a,l,c,h=Xn){if(h!==Xn&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xn&&(i=_n),i===void 0&&h===es&&(i=ts),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ee,this.minFilter=l!==void 0?l:Ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nh=new $e,Gc=new Pr(1,1),Uh=new Er,Bh=new nl,Oh=new Rr,Wc=[],qc=[],Xc=new Float32Array(16),Yc=new Float32Array(9),$c=new Float32Array(4);function ls(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Wc[n];if(r===void 0&&(r=new Float32Array(n),Wc[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Jr(s,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Em(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function Rm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function Cm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;$c.set(i),s.uniformMatrix2fv(this.addr,!1,$c),Re(e,i)}}function Im(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Yc.set(i),s.uniformMatrix3fv(this.addr,!1,Yc),Re(e,i)}}function Pm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Xc.set(i),s.uniformMatrix4fv(this.addr,!1,Xc),Re(e,i)}}function Lm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Dm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function Nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function Um(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function Om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function zm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Gc.compareFunction=Ch,r=Gc):r=Nh,e.setTexture2D(t||r,n)}function Hm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Bh,n)}function Vm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Oh,n)}function Gm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Uh,n)}function Wm(s){switch(s){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return km;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Bm;case 36295:return Om;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}function qm(s,t){s.uniform1fv(this.addr,t)}function Xm(s,t){let e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function Ym(s,t){let e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function $m(s,t){let e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function Zm(s,t){let e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Km(s,t){let e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jm(s,t){let e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function jm(s,t){s.uniform1iv(this.addr,t)}function Qm(s,t){s.uniform2iv(this.addr,t)}function t0(s,t){s.uniform3iv(this.addr,t)}function e0(s,t){s.uniform4iv(this.addr,t)}function i0(s,t){s.uniform1uiv(this.addr,t)}function n0(s,t){s.uniform2uiv(this.addr,t)}function s0(s,t){s.uniform3uiv(this.addr,t)}function r0(s,t){s.uniform4uiv(this.addr,t)}function o0(s,t,e){let i=this.cache,n=t.length,r=Jr(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Nh,r[o])}function a0(s,t,e){let i=this.cache,n=t.length,r=Jr(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Bh,r[o])}function l0(s,t,e){let i=this.cache,n=t.length,r=Jr(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Oh,r[o])}function c0(s,t,e){let i=this.cache,n=t.length,r=Jr(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Uh,r[o])}function h0(s){switch(s){case 5126:return qm;case 35664:return Xm;case 35665:return Ym;case 35666:return $m;case 35674:return Zm;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return i0;case 36294:return n0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}var ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}},al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h0(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},da=/(\w+)(\])?(\[|\.)?/g;function Zc(s,t){s.seq.push(t),s.map[t.id]=t}function d0(s,t,e){let i=s.name,n=i.length;for(da.lastIndex=0;;){let r=da.exec(i),o=da.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Zc(e,c===void 0?new ol(a,s,t):new al(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new ll(a),Zc(e,d)),e=d}}}var $n=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);d0(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Kc(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var u0=37297,f0=0;function p0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Jc=new zt;function m0(s){Zt._getMatrix(Jc,Zt.workingColorSpace,s);let t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function jc(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+p0(s.getShaderSource(t),o)}else return n}function g0(s,t){let e=m0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x0(s,t){let e;switch(t){case Hd:e="Linear";break;case Vd:e="Reinhard";break;case Gd:e="Cineon";break;case Wd:e="ACESFilmic";break;case Xd:e="AgX";break;case Yd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rr=new R;function y0(){Zt.getLuminanceCoefficients(rr);let s=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function _0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function v0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Es(s){return s!==""}function Qc(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(s){return s.replace(M0,S0)}var w0=new Map;function S0(s,t){let e=Gt[t];if(e===void 0){let i=w0.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(s){return s.replace(E0,T0)}function T0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ih(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function A0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ki&&(t="SHADOWMAP_TYPE_VSM"),t}function R0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Jn:case jn:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case jn:t="ENVMAP_MODE_REFRACTION";break}return t}function I0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case Fd:t="ENVMAP_BLENDING_MIX";break;case zd:t="ENVMAP_BLENDING_ADD";break}return t}function P0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function L0(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A0(e),c=R0(e),h=C0(e),d=I0(e),u=P0(e),f=b0(e),g=_0(r),x=n.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),p.length>0&&(p+=`
`)):(m=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),p=[ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Gt.tonemapping_pars_fragment:"",e.toneMapping!==en?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,g0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),o=cl(o),o=Qc(o,e),o=th(o,e),a=cl(a),a=Qc(a,e),a=th(a,e),o=eh(o),a=eh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,_=b+p+a,P=Kc(n,n.VERTEX_SHADER,v),T=Kc(n,n.FRAGMENT_SHADER,_);n.attachShader(x,P),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let H=n.getProgramInfoLog(x).trim(),O=n.getShaderInfoLog(P).trim(),W=n.getShaderInfoLog(T).trim(),$=!0,V=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,P,T);else{let Q=jc(n,P,"vertex"),G=jc(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||W==="")&&(V=!1);V&&(C.diagnostics={runnable:$,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:p}})}n.deleteShader(P),n.deleteShader(T),I=new $n(n,x),S=v0(n,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,u0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}var D0=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dl(t),e.set(t,i)),i}},dl=class{constructor(t){this.id=D0++,this.code=t,this.usedTimes=0}};function k0(s,t,e,i,n,r,o){let a=new Tr,l=new hl,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,H,O){let W=H.fog,$=O.geometry,V=S.isMeshStandardMaterial?H.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),G=Q&&Q.mapping===Zr?Q.image.height:null,it=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ut=rt!==void 0?rt.length:0,Ct=0;$.morphAttributes.position!==void 0&&(Ct=1),$.morphAttributes.normal!==void 0&&(Ct=2),$.morphAttributes.color!==void 0&&(Ct=3);let Kt,Y,tt,yt;if(it){let se=Mi[it];Kt=se.vertexShader,Y=se.fragmentShader}else Kt=S.vertexShader,Y=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);let at=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Bt=O.isBatchedMesh===!0,ae=!!S.map,Wt=!!S.matcap,ue=!!Q,D=!!S.aoMap,Ne=!!S.lightMap,qt=!!S.bumpMap,Xt=!!S.normalMap,Tt=!!S.displacementMap,re=!!S.emissiveMap,At=!!S.metalnessMap,E=!!S.roughnessMap,y=S.anisotropy>0,B=S.clearcoat>0,K=S.dispersion>0,j=S.iridescence>0,Z=S.sheen>0,Mt=S.transmission>0,ct=y&&!!S.anisotropyMap,pt=B&&!!S.clearcoatMap,$t=B&&!!S.clearcoatNormalMap,et=B&&!!S.clearcoatRoughnessMap,mt=j&&!!S.iridescenceMap,It=j&&!!S.iridescenceThicknessMap,Dt=Z&&!!S.sheenColorMap,gt=Z&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Vt=!!S.specularColorMap,ce=!!S.specularIntensityMap,L=Mt&&!!S.transmissionMap,lt=Mt&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,ft=S.alphaTest>0,ht=!!S.alphaHash,Ot=!!S.extensions,be=en;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(be=s.toneMapping);let Ue={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:Y,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:Wt,envMap:ue,envMapMode:ue&&Q.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Ne,bumpMap:qt,normalMap:Xt,displacementMap:u&&Tt,emissiveMap:re,normalMapObjectSpace:Xt&&S.normalMapType===Jd,normalMapTangentSpace:Xt&&S.normalMapType===Rh,metalnessMap:At,roughnessMap:E,anisotropy:y,anisotropyMap:ct,clearcoat:B,clearcoatMap:pt,clearcoatNormalMap:$t,clearcoatRoughnessMap:et,dispersion:K,iridescence:j,iridescenceMap:mt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Dt,sheenRoughnessMap:gt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:ce,transmission:Mt,transmissionMap:L,thicknessMap:lt,gradientMap:q,opaque:S.transparent===!1&&S.blending===qn&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ht,combine:S.combine,mapUv:ae&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:Ne&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:Xt&&x(S.normalMap.channel),displacementMapUv:Tt&&x(S.displacementMap.channel),emissiveMapUv:re&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:E&&x(S.roughnessMap.channel),anisotropyMapUv:ct&&x(S.anisotropyMap.channel),clearcoatMapUv:pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(S.sheenRoughnessMap.channel),specularMapUv:Yt&&x(S.specularMap.channel),specularColorMapUv:Vt&&x(S.specularColorMap.channel),specularIntensityMapUv:ce&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Xt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(ae||J),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Le,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],C;if(M){let H=Mi[M];C=wu.clone(H.uniforms)}else C=S.uniforms;return C}function P(S,M){let C;for(let H=0,O=h.length;H<O;H++){let W=h[H];if(W.cacheKey===M){C=W,++C.usedTimes;break}}return C===void 0&&(C=new L0(s,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function N0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function U0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sh(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,f,g,x,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||U0),i.length>1&&i.sort(u||nh),n.length>1&&n.sort(u||nh)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function B0(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new sh,s.set(i,[o])):n>=r.length?(o=new sh,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function O0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new st};break;case"SpotLight":e={position:new R,direction:new R,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function F0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var z0=0;function H0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function V0(s){let t=new O0,e=F0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let n=new R,r=new de,o=new de;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,v=0,_=0,P=0,T=0,A=0;c.sort(H0);for(let S=0,M=c.length;S<M;S++){let C=c[S],H=C.color,O=C.intensity,W=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*O,d+=H.g*O,u+=H.b*O;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],O);A++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=C.shadow.matrix,b++}i.directional[f]=V,f++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=W,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let Q=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,Q.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=Q.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=$,_++}x++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=V,m++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Q=C.shadow,G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(O),V.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==P||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=P,I.numLightProbes=A,i.version=z0++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function rh(s){let t=new V0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G0(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new rh(s),t.set(n,[a])):r>=o.length?(a=new rh(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ul=class extends Gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function X0(s,t,e){let i=new Cs,n=new jt,r=new jt,o=new ve,a=new ul({depthPacking:Kd}),l=new fl,c={},h=e.maxTextureSize,d={[nn]:Fe,[Fe]:nn,[Le]:Le},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:W0,fragmentShader:q0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),H=s.state;H.setBlending(tn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=p!==ki&&this.type===ki,W=p===ki&&this.type!==ki;for(let $=0,V=T.length;$<V;$++){let Q=T[$],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let it=G.getFrameExtents();if(n.multiply(it),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||O===!0||W===!0){let ut=this.type!==ki?{minFilter:Ee,magFilter:Ee}:{};G.map!==null&&G.map.dispose(),G.map=new zi(n.x,n.y,ut),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let rt=G.getViewportCount();for(let ut=0;ut<rt;ut++){let Ct=G.getViewport(ut);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),H.viewport(o),G.updateMatrices(Q,ut),i=G.getFrustum(),_(A,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ki&&b(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,C)};function b(T,A){let I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zi(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,I,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,I,f,x,null)}function v(T,A,I,S){let M=null,C=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=M.uuid,O=A.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let $=W[O];$===void 0&&($=M.clone(),W[O]=$,A.addEventListener("dispose",P)),M=$}if(M.visible=A.visible,M.wireframe=A.wireframe,S===ki?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=s.properties.get(M);H.light=I}return M}function _(T,A,I,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ki)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let O=t.update(T),W=T.material;if(Array.isArray(W)){let $=O.groups;for(let V=0,Q=$.length;V<Q;V++){let G=$[V],it=W[G.materialIndex];if(it&&it.visible){let rt=v(T,it,S,M);T.onBeforeShadow(s,T,A,I,O,rt,G),s.renderBufferDirect(I,null,O,rt,T,G),T.onAfterShadow(s,T,A,I,O,rt,G)}}}else if(W.visible){let $=v(T,W,S,M);T.onBeforeShadow(s,T,A,I,O,$,null),s.renderBufferDirect(I,null,O,$,T,null),T.onAfterShadow(s,T,A,I,O,$,null)}}let H=T.children;for(let O=0,W=H.length;O<W;O++)_(H[O],A,I,S,M)}function P(T){T.target.removeEventListener("dispose",P);for(let I in c){let S=c[I],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Y0={[xa]:ya,[ba]:Ma,[_a]:wa,[Kn]:va,[ya]:xa,[Ma]:ba,[wa]:_a,[va]:Kn};function $0(s,t){function e(){let L=!1,lt=new ve,q=null,J=new ve(0,0,0,0);return{setMask:function(ft){q!==ft&&!L&&(s.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){L=ft},setClear:function(ft,ht,Ot,be,Ue){Ue===!0&&(ft*=be,ht*=be,Ot*=be),lt.set(ft,ht,Ot,be),J.equals(lt)===!1&&(s.clearColor(ft,ht,Ot,be),J.copy(lt))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function i(){let L=!1,lt=!1,q=null,J=null,ft=null;return{setReversed:function(ht){if(lt!==ht){let Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let be=ft;ft=null,this.setClear(be)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?at(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(ht){q!==ht&&!L&&(s.depthMask(ht),q=ht)},setFunc:function(ht){if(lt&&(ht=Y0[ht]),J!==ht){switch(ht){case xa:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case ba:s.depthFunc(s.LESS);break;case Kn:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ht}},setLocked:function(ht){L=ht},setClear:function(ht){ft!==ht&&(lt&&(ht=1-ht),s.clearDepth(ht),ft=ht)},reset:function(){L=!1,q=null,J=null,ft=null,lt=!1}}}function n(){let L=!1,lt=null,q=null,J=null,ft=null,ht=null,Ot=null,be=null,Ue=null;return{setTest:function(se){L||(se?at(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(se){lt!==se&&!L&&(s.stencilMask(se),lt=se)},setFunc:function(se,di,Ai){(q!==se||J!==di||ft!==Ai)&&(s.stencilFunc(se,di,Ai),q=se,J=di,ft=Ai)},setOp:function(se,di,Ai){(ht!==se||Ot!==di||be!==Ai)&&(s.stencilOp(se,di,Ai),ht=se,Ot=di,be=Ai)},setLocked:function(se){L=se},setClear:function(se){Ue!==se&&(s.clearStencil(se),Ue=se)},reset:function(){L=!1,lt=null,q=null,J=null,ft=null,ht=null,Ot=null,be=null,Ue=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,P=null,T=null,A=new st(0,0,0),I=0,S=!1,M=null,C=null,H=null,O=null,W=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=Q>=2);let it=null,rt={},ut=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Kt=new ve().fromArray(ut),Y=new ve().fromArray(Ct);function tt(L,lt,q,J){let ft=new Uint8Array(4),ht=s.createTexture();s.bindTexture(L,ht),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<q;Ot++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(lt+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ht}let yt={};yt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(s.DEPTH_TEST),o.setFunc(Kn),qt(!1),Xt(lc),at(s.CULL_FACE),D(tn);function at(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Et(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Lt(L,lt){return d[L]!==lt?(s.bindFramebuffer(L,lt),d[L]=lt,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=lt),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Bt(L,lt){let q=f,J=!1;if(L){q=u.get(lt),q===void 0&&(q=[],u.set(lt,q));let ft=L.textures;if(q.length!==ft.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Ot=ft.length;ht<Ot;ht++)q[ht]=s.COLOR_ATTACHMENT0+ht;q.length=ft.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function ae(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Wt={[yn]:s.FUNC_ADD,[Md]:s.FUNC_SUBTRACT,[wd]:s.FUNC_REVERSE_SUBTRACT};Wt[Sd]=s.MIN,Wt[Ed]=s.MAX;let ue={[Td]:s.ZERO,[Ad]:s.ONE,[Rd]:s.SRC_COLOR,[ma]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Ld]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Cd]:s.ONE_MINUS_SRC_COLOR,[ga]:s.ONE_MINUS_SRC_ALPHA,[Dd]:s.ONE_MINUS_DST_COLOR,[Pd]:s.ONE_MINUS_DST_ALPHA,[Nd]:s.CONSTANT_COLOR,[Ud]:s.ONE_MINUS_CONSTANT_COLOR,[Bd]:s.CONSTANT_ALPHA,[Od]:s.ONE_MINUS_CONSTANT_ALPHA};function D(L,lt,q,J,ft,ht,Ot,be,Ue,se){if(L===tn){x===!0&&(Et(s.BLEND),x=!1);return}if(x===!1&&(at(s.BLEND),x=!0),L!==vd){if(L!==m||se!==S){if((p!==yn||_!==yn)&&(s.blendEquation(s.FUNC_ADD),p=yn,_=yn),se)switch(L){case qn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.ONE,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,v=null,P=null,T=null,A.set(0,0,0),I=0,m=L,S=se}return}ft=ft||lt,ht=ht||q,Ot=Ot||J,(lt!==p||ft!==_)&&(s.blendEquationSeparate(Wt[lt],Wt[ft]),p=lt,_=ft),(q!==b||J!==v||ht!==P||Ot!==T)&&(s.blendFuncSeparate(ue[q],ue[J],ue[ht],ue[Ot]),b=q,v=J,P=ht,T=Ot),(be.equals(A)===!1||Ue!==I)&&(s.blendColor(be.r,be.g,be.b,Ue),A.copy(be),I=Ue),m=L,S=!1}function Ne(L,lt){L.side===Le?Et(s.CULL_FACE):at(s.CULL_FACE);let q=L.side===Fe;lt&&(q=!q),qt(q),L.blending===qn&&L.transparent===!1?D(tn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;a.setTest(J),J&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function qt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function Xt(L){L!==yd?(at(s.CULL_FACE),L!==C&&(L===lc?s.cullFace(s.BACK):L===bd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),C=L}function Tt(L){L!==H&&(V&&s.lineWidth(L),H=L)}function re(L,lt,q){L?(at(s.POLYGON_OFFSET_FILL),(O!==lt||W!==q)&&(s.polygonOffset(lt,q),O=lt,W=q)):Et(s.POLYGON_OFFSET_FILL)}function At(L){L?at(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function E(L){L===void 0&&(L=s.TEXTURE0+$-1),it!==L&&(s.activeTexture(L),it=L)}function y(L,lt,q){q===void 0&&(it===null?q=s.TEXTURE0+$-1:q=it);let J=rt[q];J===void 0&&(J={type:void 0,texture:void 0},rt[q]=J),(J.type!==L||J.texture!==lt)&&(it!==q&&(s.activeTexture(q),it=q),s.bindTexture(L,lt||yt[L]),J.type=L,J.texture=lt)}function B(){let L=rt[it];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $t(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(L){Kt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Kt.copy(L))}function gt(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Yt(L,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let J=q.get(L);J===void 0&&(J=s.getUniformBlockIndex(lt,L.name),q.set(L,J))}function Vt(L,lt){let J=c.get(lt).get(L);l.get(lt)!==J&&(s.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},it=null,rt={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,_=null,P=null,T=null,A=new st(0,0,0),I=0,S=!1,M=null,C=null,H=null,O=null,W=null,Kt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Et,bindFramebuffer:Lt,drawBuffers:Bt,useProgram:ae,setBlending:D,setMaterial:Ne,setFlipSided:qt,setCullFace:Xt,setLineWidth:Tt,setPolygonOffset:re,setScissorTest:At,activeTexture:E,bindTexture:y,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:mt,texImage3D:It,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:$t,texStorage3D:et,texSubImage2D:Z,texSubImage3D:Mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Dt,viewport:gt,reset:ce}}function oh(s,t,e,i){let n=Z0(i);switch(e){case Mh:return s*t;case Sh:return s*t;case Eh:return s*t*2;case Bl:return s*t/n.components*n.byteLength;case Ol:return s*t/n.components*n.byteLength;case Th:return s*t*2/n.components*n.byteLength;case Fl:return s*t*2/n.components*n.byteLength;case wh:return s*t*3/n.components*n.byteLength;case gi:return s*t*4/n.components*n.byteLength;case zl:return s*t*4/n.components*n.byteLength;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(s,16)*Math.max(t,8)/4;case Aa:case Ca:return Math.max(s,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case br:case $a:case Za:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ah:case Ka:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ja:case ja:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(s){switch(s){case Fi:case bh:return{byteLength:1,components:1};case As:case _h:case Ls:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case _n:case kl:case Si:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function K0(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):wr("canvas")}function x(E,y,B){let K=1,j=At(E);if((j.width>B||j.height>B)&&(K=B/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(K*j.width),Mt=Math.floor(K*j.height);d===void 0&&(d=g(Z,Mt));let ct=y?g(Z,Mt):d;return ct.width=Z,ct.height=Mt,ct.getContext("2d").drawImage(E,0,0,Z,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Mt+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(E,y,B,K,j=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=y;if(y===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8)),y===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),y===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8)),y===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),y===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),y===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),y===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),y===s.RGBA){let Mt=j?Kr:Zt.getTransfer(K);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=Mt===oe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(E,y){let B;return E?y===null||y===_n||y===ts?B=s.DEPTH24_STENCIL8:y===Si?B=s.DEPTH32F_STENCIL8:y===As&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_n||y===ts?B=s.DEPTH_COMPONENT24:y===Si?B=s.DEPTH_COMPONENT32F:y===As&&(B=s.DEPTH_COMPONENT16),B}function P(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ee&&E.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function A(E){let y=E.target;y.removeEventListener("dispose",A),M(y)}function I(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=u.get(B);if(K){let j=K[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(E),Object.keys(K).length===0&&u.delete(B)}i.remove(E)}function S(E){let y=i.get(E);s.deleteTexture(y.__webglTexture);let B=E.source,K=u.get(B);delete K[y.__cacheKey],o.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let j=0;j<y.__webglFramebuffer[K].length;j++)s.deleteFramebuffer(y.__webglFramebuffer[K][j]);else s.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)s.deleteFramebuffer(y.__webglFramebuffer[K]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,j=B.length;K<j;K++){let Z=i.get(B[K]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[K])}i.remove(E)}let C=0;function H(){C=0}function O(){let E=C;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),C+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function $(E,y){let B=i.get(E);if(E.isVideoTexture&&Tt(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,E,y);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+y)}function V(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+y)}function Q(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+y)}function G(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){tt(B,E,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+y)}let it={[Qn]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Ta]:s.MIRRORED_REPEAT},rt={[Ee]:s.NEAREST,[$d]:s.NEAREST_MIPMAP_NEAREST,[Fs]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[Bo]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},ut={[jd]:s.NEVER,[su]:s.ALWAYS,[Qd]:s.LESS,[Ch]:s.LEQUAL,[tu]:s.EQUAL,[nu]:s.GEQUAL,[eu]:s.GREATER,[iu]:s.NOTEQUAL};function Ct(E,y){if(y.type===Si&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===Bo||y.magFilter===Fs||y.magFilter===Ui||y.minFilter===oi||y.minFilter===Bo||y.minFilter===Fs||y.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,it[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,it[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,it[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,rt[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,rt[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ee||y.minFilter!==Fs&&y.minFilter!==Ui||y.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let K=y.source,j=u.get(K);j===void 0&&(j={},u.set(K,j));let Z=W(y);if(Z!==E.__cacheKey){j[Z]===void 0&&(j[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[Z].usedTimes++;let Mt=j[E.__cacheKey];Mt!==void 0&&(j[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(y)),E.__cacheKey=Z,E.__webglTexture=j[Z].texture}return B}function Y(E,y,B){let K=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=s.TEXTURE_3D);let j=Kt(E,y),Z=y.source;e.bindTexture(K,E.__webglTexture,s.TEXTURE0+B);let Mt=i.get(Z);if(Z.version!==Mt.__version||j===!0){e.activeTexture(s.TEXTURE0+B);let ct=Zt.getPrimaries(Zt.workingColorSpace),pt=y.colorSpace===ji?null:Zt.getPrimaries(y.colorSpace),$t=y.colorSpace===ji||ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let et=x(y.image,!1,n.maxTextureSize);et=re(y,et);let mt=r.convert(y.format,y.colorSpace),It=r.convert(y.type),Dt=v(y.internalFormat,mt,It,y.colorSpace,y.isVideoTexture);Ct(K,y);let gt,Yt=y.mipmaps,Vt=y.isVideoTexture!==!0,ce=Mt.__version===void 0||j===!0,L=Z.dataReady,lt=P(y,et);if(y.isDepthTexture)Dt=_(y.format===es,y.type),ce&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Dt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Dt,et.width,et.height,0,mt,It,null));else if(y.isDataTexture)if(Yt.length>0){Vt&&ce&&e.texStorage2D(s.TEXTURE_2D,lt,Dt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],Vt?L&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,It,gt.data):e.texImage2D(s.TEXTURE_2D,q,Dt,gt.width,gt.height,0,mt,It,gt.data);y.generateMipmaps=!1}else Vt?(ce&&e.texStorage2D(s.TEXTURE_2D,lt,Dt,et.width,et.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,mt,It,et.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,et.width,et.height,0,mt,It,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Dt,Yt[0].width,Yt[0].height,et.depth);for(let q=0,J=Yt.length;q<J;q++)if(gt=Yt[q],y.format!==gi)if(mt!==null)if(Vt){if(L)if(y.layerUpdates.size>0){let ft=oh(gt.width,gt.height,y.format,y.type);for(let ht of y.layerUpdates){let Ot=gt.data.subarray(ht*ft/gt.data.BYTES_PER_ELEMENT,(ht+1)*ft/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,ht,gt.width,gt.height,1,mt,Ot)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Dt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,gt.width,gt.height,et.depth,mt,It,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Dt,gt.width,gt.height,et.depth,0,mt,It,gt.data)}else{Vt&&ce&&e.texStorage2D(s.TEXTURE_2D,lt,Dt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],y.format!==gi?mt!==null?Vt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?L&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,gt.width,gt.height,mt,It,gt.data):e.texImage2D(s.TEXTURE_2D,q,Dt,gt.width,gt.height,0,mt,It,gt.data)}else if(y.isDataArrayTexture)if(Vt){if(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Dt,et.width,et.height,et.depth),L)if(y.layerUpdates.size>0){let q=oh(et.width,et.height,y.format,y.type);for(let J of y.layerUpdates){let ft=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,mt,It,ft)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,et.width,et.height,et.depth,0,mt,It,et.data);else if(y.isData3DTexture)Vt?(ce&&e.texStorage3D(s.TEXTURE_3D,lt,Dt,et.width,et.height,et.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,It,et.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,et.width,et.height,et.depth,0,mt,It,et.data);else if(y.isFramebufferTexture){if(ce)if(Vt)e.texStorage2D(s.TEXTURE_2D,lt,Dt,et.width,et.height);else{let q=et.width,J=et.height;for(let ft=0;ft<lt;ft++)e.texImage2D(s.TEXTURE_2D,ft,Dt,q,J,0,mt,It,null),q>>=1,J>>=1}}else if(Yt.length>0){if(Vt&&ce){let q=At(Yt[0]);e.texStorage2D(s.TEXTURE_2D,lt,Dt,q.width,q.height)}for(let q=0,J=Yt.length;q<J;q++)gt=Yt[q],Vt?L&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,mt,It,gt):e.texImage2D(s.TEXTURE_2D,q,Dt,mt,It,gt);y.generateMipmaps=!1}else if(Vt){if(ce){let q=At(et);e.texStorage2D(s.TEXTURE_2D,lt,Dt,q.width,q.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,It,et)}else e.texImage2D(s.TEXTURE_2D,0,Dt,mt,It,et);m(y)&&p(K),Mt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function tt(E,y,B){if(y.image.length!==6)return;let K=Kt(E,y),j=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+B);let Z=i.get(j);if(j.version!==Z.__version||K===!0){e.activeTexture(s.TEXTURE0+B);let Mt=Zt.getPrimaries(Zt.workingColorSpace),ct=y.colorSpace===ji?null:Zt.getPrimaries(y.colorSpace),pt=y.colorSpace===ji||Mt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let $t=y.isCompressedTexture||y.image[0].isCompressedTexture,et=y.image[0]&&y.image[0].isDataTexture,mt=[];for(let J=0;J<6;J++)!$t&&!et?mt[J]=x(y.image[J],!0,n.maxCubemapSize):mt[J]=et?y.image[J].image:y.image[J],mt[J]=re(y,mt[J]);let It=mt[0],Dt=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),Yt=v(y.internalFormat,Dt,gt,y.colorSpace),Vt=y.isVideoTexture!==!0,ce=Z.__version===void 0||K===!0,L=j.dataReady,lt=P(y,It);Ct(s.TEXTURE_CUBE_MAP,y);let q;if($t){Vt&&ce&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Yt,It.width,It.height);for(let J=0;J<6;J++){q=mt[J].mipmaps;for(let ft=0;ft<q.length;ft++){let ht=q[ft];y.format!==gi?Dt!==null?Vt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,Dt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Yt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ht.width,ht.height,Dt,gt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Yt,ht.width,ht.height,0,Dt,gt,ht.data)}}}else{if(q=y.mipmaps,Vt&&ce){q.length>0&&lt++;let J=At(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Vt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,mt[J].width,mt[J].height,Dt,gt,mt[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,mt[J].width,mt[J].height,0,Dt,gt,mt[J].data);for(let ft=0;ft<q.length;ft++){let Ot=q[ft].image[J].image;Vt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ot.width,Ot.height,Dt,gt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Yt,Ot.width,Ot.height,0,Dt,gt,Ot.data)}}else{Vt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,gt,mt[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Dt,gt,mt[J]);for(let ft=0;ft<q.length;ft++){let ht=q[ft];Vt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Dt,gt,ht.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Yt,Dt,gt,ht.image[J])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),Z.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function yt(E,y,B,K,j,Z){let Mt=r.convert(B.format,B.colorSpace),ct=r.convert(B.type),pt=v(B.internalFormat,Mt,ct,B.colorSpace),$t=i.get(y),et=i.get(B);if(et.__renderTarget=y,!$t.__hasExternalTextures){let mt=Math.max(1,y.width>>Z),It=Math.max(1,y.height>>Z);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,pt,mt,It,y.depth,0,Mt,ct,null):e.texImage2D(j,Z,pt,mt,It,0,Mt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Xt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,j,et.__webglTexture,0,qt(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,j,et.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(E,y,B){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,j=K&&K.isDepthTexture?K.type:null,Z=_(y.stencilBuffer,j),Mt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=qt(y);Xt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Z,y.width,y.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Z,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Z,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,E)}else{let K=y.textures;for(let j=0;j<K.length;j++){let Z=K[j],Mt=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),pt=v(Z.internalFormat,Mt,ct,Z.colorSpace),$t=qt(y);B&&Xt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,pt,y.width,y.height):Xt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$t,pt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,pt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let j=K.__webglTexture,Z=qt(y);if(y.depthTexture.format===Xn)Xt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(y.depthTexture.format===es)Xt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Lt(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Et(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=s.createRenderbuffer(),at(y.__webglDepthbuffer[K],E,!1);else{let j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),at(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(E,y,B){let K=i.get(E);y!==void 0&&yt(K.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Lt(E)}function ae(E){let y=E.texture,B=i.get(E),K=i.get(y);E.addEventListener("dispose",A);let j=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Mt=j.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=y.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let pt=0;pt<y.mipmaps.length;pt++)B.__webglFramebuffer[ct][pt]=s.createFramebuffer()}else B.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)B.__webglFramebuffer[ct]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let ct=0,pt=j.length;ct<pt;ct++){let $t=i.get(j[ct]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Xt(E)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let pt=j[ct];B.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);let $t=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),mt=v(pt.internalFormat,$t,et,pt.colorSpace,E.isXRRenderTarget===!0),It=qt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,It,mt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),at(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,y);for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)yt(B.__webglFramebuffer[ct][pt],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else yt(B.__webglFramebuffer[ct],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,pt=j.length;ct<pt;ct++){let $t=j[ct],et=i.get($t);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Ct(s.TEXTURE_2D,$t),yt(B.__webglFramebuffer,E,$t,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m($t)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),Ct(ct,y),y.mipmaps&&y.mipmaps.length>0)for(let pt=0;pt<y.mipmaps.length;pt++)yt(B.__webglFramebuffer[pt],E,y,s.COLOR_ATTACHMENT0,ct,pt);else yt(B.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,ct,0);m(y)&&p(ct),e.unbindTexture()}E.depthBuffer&&Lt(E)}function Wt(E){let y=E.textures;for(let B=0,K=y.length;B<K;B++){let j=y[B];if(m(j)){let Z=b(E),Mt=i.get(j).__webglTexture;e.bindTexture(Z,Mt),p(Z),e.unbindTexture()}}}let ue=[],D=[];function Ne(E){if(E.samples>0){if(Xt(E)===!1){let y=E.textures,B=E.width,K=E.height,j=s.COLOR_BUFFER_BIT,Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(E),ct=y.length>1;if(ct)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let $t=i.get(y[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$t,0)}s.blitFramebuffer(0,0,B,K,0,0,B,K,j,s.NEAREST),l===!0&&(ue.length=0,D.length=0,ue.push(s.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let $t=i.get(y[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function qt(E){return Math.min(n.maxSamples,E.samples)}function Xt(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(E){let y=o.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function re(E,y){let B=E.colorSpace,K=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==as&&B!==ji&&(Zt.getTransfer(B)===oe?(K!==gi||j!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function At(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Xt}function J0(s,t){function e(i,n=ji){let r,o=Zt.getTransfer(n);if(i===Fi)return s.UNSIGNED_BYTE;if(i===Nl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return s.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return s.BYTE;if(i===_h)return s.SHORT;if(i===As)return s.UNSIGNED_SHORT;if(i===kl)return s.INT;if(i===_n)return s.UNSIGNED_INT;if(i===Si)return s.FLOAT;if(i===Ls)return s.HALF_FLOAT;if(i===Mh)return s.ALPHA;if(i===wh)return s.RGB;if(i===gi)return s.RGBA;if(i===Sh)return s.LUMINANCE;if(i===Eh)return s.LUMINANCE_ALPHA;if(i===Xn)return s.DEPTH_COMPONENT;if(i===es)return s.DEPTH_STENCIL;if(i===Bl)return s.RED;if(i===Ol)return s.RED_INTEGER;if(i===Th)return s.RG;if(i===Fl)return s.RG_INTEGER;if(i===zl)return s.RGBA_INTEGER;if(i===mr||i===gr||i===xr||i===yr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Aa||i===Ra||i===Ca||i===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pa||i===La||i===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pa||i===La)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ka||i===Na||i===Ua||i===Ba||i===Oa||i===Fa||i===za||i===Ha||i===Va||i===Ga||i===Wa||i===qa||i===Xa||i===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===br||i===$a||i===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===br)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Ka||i===Ja||i===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===br)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var pl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rt=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new $e,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:Q0,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends sn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new ml,m=e.getContextAttributes(),p=null,b=null,v=[],_=[],P=new jt,T=null,A=new Ge;A.viewport=new ve;let I=new Ge;I.viewport=new ve;let S=[A,I],M=new pl,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Ts,v[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Ts,v[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=v[Y];return tt===void 0&&(tt=new Ts,v[Y]=tt),tt.getHandSpace()};function O(Y){let tt=_.indexOf(Y.inputSource);if(tt===-1)return;let yt=v[tt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||o),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",$);for(let Y=0;Y<v.length;Y++){let tt=_[Y];tt!==null&&(_[Y]=null,v[Y].disconnect(tt))}C=null,H=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,b=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",W),n.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zi(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,yt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?es:Xn,yt=m.stencil?ts:_n);let Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Et),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new zi(u.textureWidth,u.textureHeight,{format:gi,type:Fi,depthTexture:new Pr(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Y){for(let tt=0;tt<Y.removed.length;tt++){let yt=Y.removed[tt],at=_.indexOf(yt);at>=0&&(_[at]=null,v[at].disconnect(yt))}for(let tt=0;tt<Y.added.length;tt++){let yt=Y.added[tt],at=_.indexOf(yt);if(at===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=_.length){_.push(yt),at=Lt;break}else if(_[Lt]===null){_[Lt]=yt,at=Lt;break}if(at===-1)break}let Et=v[at];Et&&Et.connect(yt)}}let V=new R,Q=new R;function G(Y,tt,yt){V.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(yt.matrixWorld);let at=V.distanceTo(Q),Et=tt.projectionMatrix.elements,Lt=yt.projectionMatrix.elements,Bt=Et[14]/(Et[10]-1),ae=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],ue=(Et[9]-1)/Et[5],D=(Et[8]-1)/Et[0],Ne=(Lt[8]+1)/Lt[0],qt=Bt*D,Xt=Bt*Ne,Tt=at/(-D+Ne),re=Tt*-D;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(re),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let At=Bt+Tt,E=ae+Tt,y=qt-re,B=Xt+(at-re),K=Wt*ae/E*At,j=ue*ae/E*At;Y.projectionMatrix.makePerspective(y,B,K,j,At,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function it(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let tt=Y.near,yt=Y.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),M.near=I.near=A.near=tt,M.far=I.far=A.far=yt,(C!==M.near||H!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,H=M.far),A.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let at=Y.parent,Et=M.cameras;it(M,at);for(let Lt=0;Lt<Et.length;Lt++)it(Et[Lt],at);Et.length===2?G(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),rt(Y,M,at)};function rt(Y,tt,yt){yt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=tl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ut=null;function Ct(Y,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let at=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let Lt=0;Lt<yt.length;Lt++){let Bt=yt[Lt],ae=null;if(f!==null)ae=f.getViewport(Bt);else{let ue=d.getViewSubImage(u,Bt);ae=ue.viewport,Lt===0&&(t.setRenderTargetTextures(b,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(b))}let Wt=S[Lt];Wt===void 0&&(Wt=new Ge,Wt.layers.enable(Lt),Wt.viewport=new ve,S[Lt]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ae.x,ae.y,ae.width,ae.height),Lt===0&&(M.matrix.copy(Wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(Wt)}let Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Lt=d.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(t,Lt,n.renderState)}}for(let yt=0;yt<v.length;yt++){let at=_[yt],Et=v[yt];at!==null&&Et!==void 0&&Et.update(at,tt,c||o)}ut&&ut(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Kt=new kh;Kt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){ut=Y},this.dispose=function(){}}},gn=new He,eg=new de;function ig(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Dh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,gn.copy(_),gn.x*=-1,gn.y*=-1,gn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gn.y*=-1,gn.z*=-1),m.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(gn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ng(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let _=v.program;i.uniformBlockBinding(b,_)}function c(b,v){let _=n[b.id];_===void 0&&(g(b),_=h(b),n[b.id]=_,b.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(b,P);let T=t.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let v=d();b.__bindingPointIndex=v;let _=s.createBuffer(),P=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=n[b.id],_=b.uniforms,P=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=I.length;S<M;S++){let C=I[S];if(f(C,T,S,P)===!0){let H=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],W=0;for(let $=0;$<O.length;$++){let V=O[$],Q=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,H+W,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,v,_,P){let T=b.value,A=v+"_"+_;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{let I=P[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return P[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let v=b.uniforms,_=0,P=16;for(let A=0,I=v.length;A<I;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=S.length;M<C;M++){let H=S[M],O=Array.isArray(H.value)?H.value:[H.value];for(let W=0,$=O.length;W<$;W++){let V=O[W],Q=x(V),G=_%P,it=G%Q.boundary,rt=G+it;_+=it,rt!==0&&P-rt<Q.storage&&(_+=P-rt),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=Q.storage}}}let T=_%P;return T>0&&(_+=P-T),b.__size=_,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function p(){for(let b in n)s.deleteBuffer(n[b]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var Lr=class{constructor(t={}){let{canvas:e=ou(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=en,this.toneMappingExposure=1;let _=this,P=!1,T=0,A=0,I=null,S=-1,M=null,C=new ve,H=new ve,O=null,W=new st(0),$=0,V=e.width,Q=e.height,G=1,it=null,rt=null,ut=new ve(0,0,V,Q),Ct=new ve(0,0,V,Q),Kt=!1,Y=new Cs,tt=!1,yt=!1,at=new de,Et=new de,Lt=new R,Bt=new ve,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ue(){return I===null?G:1}let D=i;function Ne(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),D===null){let k="webgl2";if(D=Ne(k,w),D===null)throw Ne(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Xt,Tt,re,At,E,y,B,K,j,Z,Mt,ct,pt,$t,et,mt,It,Dt,gt,Yt,Vt,ce,L;function lt(){qt=new bm(D),qt.init(),Vt=new J0(D,qt),Xt=new fm(D,qt,t,Vt),Tt=new $0(D,qt),Xt.reverseDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),re=new Mm(D),At=new N0,E=new K0(D,qt,Tt,At,Xt,Vt,re),y=new mm(_),B=new ym(_),K=new Ru(D),ce=new dm(D,K),j=new _m(D,K,re,ce),Z=new Sm(D,j,K,re),Dt=new wm(D,Xt,E),et=new pm(At),Mt=new k0(_,y,B,qt,Xt,ce,et),ct=new ig(_,At),pt=new B0,$t=new G0(qt),It=new hm(_,y,B,Tt,Z,f,l),mt=new X0(_,Z,Xt),L=new ng(D,re,Xt,Tt),gt=new um(D,qt,re),Yt=new vm(D,qt,re),re.programs=Mt.programs,_.capabilities=Xt,_.extensions=qt,_.properties=At,_.renderLists=pt,_.shadowMap=mt,_.state=Tt,_.info=re}lt();let q=new gl(_,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(V,Q,!1))},this.getSize=function(w){return w.set(V,Q)},this.setSize=function(w,k,F=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Q=k,e.width=Math.floor(w*G),e.height=Math.floor(k*G),F===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(V*G,Q*G).floor()},this.setDrawingBufferSize=function(w,k,F){V=w,Q=k,G=F,e.width=Math.floor(w*F),e.height=Math.floor(k*F),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,k,F,z){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,k,F,z),Tt.viewport(C.copy(ut).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,k,F,z){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,k,F,z),Tt.scissor(H.copy(Ct).multiplyScalar(G).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){Tt.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(w=!0,k=!0,F=!0){let z=0;if(w){let U=!1;if(I!==null){let nt=I.texture.format;U=nt===zl||nt===Fl||nt===Ol}if(U){let nt=I.texture.type,dt=nt===Fi||nt===_n||nt===As||nt===ts||nt===Nl||nt===Ul,bt=It.getClearColor(),_t=It.getClearAlpha(),Nt=bt.r,Ft=bt.g,vt=bt.b;dt?(g[0]=Nt,g[1]=Ft,g[2]=vt,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Nt,x[1]=Ft,x[2]=vt,x[3]=_t,D.clearBufferiv(D.COLOR,0,x))}else z|=D.COLOR_BUFFER_BIT}k&&(z|=D.DEPTH_BUFFER_BIT),F&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),pt.dispose(),$t.dispose(),At.dispose(),y.dispose(),B.dispose(),Z.dispose(),ce.dispose(),L.dispose(),Mt.dispose(),q.dispose(),q.removeEventListener("sessionstart",tc),q.removeEventListener("sessionend",ec),hn.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=re.autoReset,k=mt.enabled,F=mt.autoUpdate,z=mt.needsUpdate,U=mt.type;lt(),re.autoReset=w,mt.enabled=k,mt.autoUpdate=F,mt.needsUpdate=z,mt.type=U}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ot(w){let k=w.target;k.removeEventListener("dispose",Ot),be(k)}function be(w){Ue(w),At.remove(w)}function Ue(w){let k=At.get(w).programs;k!==void 0&&(k.forEach(function(F){Mt.releaseProgram(F)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,F,z,U,nt){k===null&&(k=ae);let dt=U.isMesh&&U.matrixWorld.determinant()<0,bt=md(w,k,F,z,U);Tt.setMaterial(z,dt);let _t=F.index,Nt=1;if(z.wireframe===!0){if(_t=j.getWireframeAttribute(F),_t===void 0)return;Nt=2}let Ft=F.drawRange,vt=F.attributes.position,Jt=Ft.start*Nt,he=(Ft.start+Ft.count)*Nt;nt!==null&&(Jt=Math.max(Jt,nt.start*Nt),he=Math.min(he,(nt.start+nt.count)*Nt)),_t!==null?(Jt=Math.max(Jt,0),he=Math.min(he,_t.count)):vt!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,vt.count));let fe=he-Jt;if(fe<0||fe===1/0)return;ce.setup(U,z,bt,F,_t);let qe,ie=gt;if(_t!==null&&(qe=K.get(_t),ie=Yt,ie.setIndex(qe)),U.isMesh)z.wireframe===!0?(Tt.setLineWidth(z.wireframeLinewidth*ue()),ie.setMode(D.LINES)):ie.setMode(D.TRIANGLES);else if(U.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),Tt.setLineWidth(wt*ue()),U.isLineSegments?ie.setMode(D.LINES):U.isLineLoop?ie.setMode(D.LINE_LOOP):ie.setMode(D.LINE_STRIP)}else U.isPoints?ie.setMode(D.POINTS):U.isSprite&&ie.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ie.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))ie.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,Ri=U._multiDrawCounts,ne=U._multiDrawCount,ui=_t?K.get(_t).bytesPerElement:1,Rn=At.get(z).currentProgram.getUniforms();for(let Qe=0;Qe<ne;Qe++)Rn.setValue(D,"_gl_DrawID",Qe),ie.render(wt[Qe]/ui,Ri[Qe])}else if(U.isInstancedMesh)ie.renderInstances(Jt,fe,U.count);else if(F.isInstancedBufferGeometry){let wt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ri=Math.min(F.instanceCount,wt);ie.renderInstances(Jt,fe,Ri)}else ie.render(Jt,fe)};function se(w,k,F){w.transparent===!0&&w.side===Le&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,Os(w,k,F),w.side=nn,w.needsUpdate=!0,Os(w,k,F),w.side=Le):Os(w,k,F)}this.compile=function(w,k,F=null){F===null&&(F=w),p=$t.get(F),p.init(k),v.push(p),F.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==F&&w.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let z=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let nt=U.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){let bt=nt[dt];se(bt,F,U),z.add(bt)}else se(nt,F,U),z.add(nt)}),v.pop(),p=null,z},this.compileAsync=function(w,k,F=null){let z=this.compile(w,k,F);return new Promise(U=>{function nt(){if(z.forEach(function(dt){At.get(dt).currentProgram.isReady()&&z.delete(dt)}),z.size===0){U(w);return}setTimeout(nt,10)}qt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let di=null;function Ai(w){di&&di(w)}function tc(){hn.stop()}function ec(){hn.start()}let hn=new kh;hn.setAnimationLoop(Ai),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(w){di=w,q.setAnimationLoop(w),w===null?hn.stop():hn.start()},q.addEventListener("sessionstart",tc),q.addEventListener("sessionend",ec),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,k,I),p=$t.get(w,v.length),p.init(k),v.push(p),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(Et),yt=this.localClippingEnabled,tt=et.init(this.clippingPlanes,yt),m=pt.get(w,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&Uo(nt,k,-1/0,_.sortObjects)}Uo(w,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,rt),Wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Wt&&It.addToRenderList(m,w),this.info.render.frame++,tt===!0&&et.beginShadows();let F=p.state.shadowsArray;mt.render(F,w,k),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(p.setupLights(),k.isArrayCamera){let nt=k.cameras;if(U.length>0)for(let dt=0,bt=nt.length;dt<bt;dt++){let _t=nt[dt];nc(z,U,w,_t)}Wt&&It.render(w);for(let dt=0,bt=nt.length;dt<bt;dt++){let _t=nt[dt];ic(m,w,_t,_t.viewport)}}else U.length>0&&nc(z,U,w,k),Wt&&It.render(w),ic(m,w,k);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,k),ce.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],tt===!0&&et.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Uo(w,k,F,z){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)F=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){z&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let dt=Z.update(w),bt=w.material;bt.visible&&m.push(w,dt,bt,F,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let dt=Z.update(w),bt=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Bt.copy(dt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(bt)){let _t=dt.groups;for(let Nt=0,Ft=_t.length;Nt<Ft;Nt++){let vt=_t[Nt],Jt=bt[vt.materialIndex];Jt&&Jt.visible&&m.push(w,dt,Jt,F,Bt.z,vt)}}else bt.visible&&m.push(w,dt,bt,F,Bt.z,null)}}let nt=w.children;for(let dt=0,bt=nt.length;dt<bt;dt++)Uo(nt[dt],k,F,z)}function ic(w,k,F,z){let U=w.opaque,nt=w.transmissive,dt=w.transparent;p.setupLightsView(F),tt===!0&&et.setGlobalState(_.clippingPlanes,F),z&&Tt.viewport(C.copy(z)),U.length>0&&Bs(U,k,F),nt.length>0&&Bs(nt,k,F),dt.length>0&&Bs(dt,k,F),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function nc(w,k,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new zi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Ls:Fi,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[z.id],dt=z.viewport||C;nt.setSize(dt.z,dt.w);let bt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(W),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&It.render(F);let _t=_.toneMapping;_.toneMapping=en;let Nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),tt===!0&&et.setGlobalState(_.clippingPlanes,z),Bs(w,F,z),E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let vt=0,Jt=k.length;vt<Jt;vt++){let he=k[vt],fe=he.object,qe=he.geometry,ie=he.material,wt=he.group;if(ie.side===Le&&fe.layers.test(z.layers)){let Ri=ie.side;ie.side=Fe,ie.needsUpdate=!0,sc(fe,F,z,qe,ie,wt),ie.side=Ri,ie.needsUpdate=!0,Ft=!0}}Ft===!0&&(E.updateMultisampleRenderTarget(nt),E.updateRenderTargetMipmap(nt))}_.setRenderTarget(bt),_.setClearColor(W,$),Nt!==void 0&&(z.viewport=Nt),_.toneMapping=_t}function Bs(w,k,F){let z=k.isScene===!0?k.overrideMaterial:null;for(let U=0,nt=w.length;U<nt;U++){let dt=w[U],bt=dt.object,_t=dt.geometry,Nt=z===null?dt.material:z,Ft=dt.group;bt.layers.test(F.layers)&&sc(bt,k,F,_t,Nt,Ft)}}function sc(w,k,F,z,U,nt){w.onBeforeRender(_,k,F,z,U,nt),w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(_,k,F,z,w,nt),U.transparent===!0&&U.side===Le&&U.forceSinglePass===!1?(U.side=Fe,U.needsUpdate=!0,_.renderBufferDirect(F,k,z,U,w,nt),U.side=nn,U.needsUpdate=!0,_.renderBufferDirect(F,k,z,U,w,nt),U.side=Le):_.renderBufferDirect(F,k,z,U,w,nt),w.onAfterRender(_,k,F,z,U,nt)}function Os(w,k,F){k.isScene!==!0&&(k=ae);let z=At.get(w),U=p.state.lights,nt=p.state.shadowsArray,dt=U.state.version,bt=Mt.getParameters(w,U.state,nt,k,F),_t=Mt.getProgramCacheKey(bt),Nt=z.programs;z.environment=w.isMeshStandardMaterial?k.environment:null,z.fog=k.fog,z.envMap=(w.isMeshStandardMaterial?B:y).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Ot),Nt=new Map,z.programs=Nt);let Ft=Nt.get(_t);if(Ft!==void 0){if(z.currentProgram===Ft&&z.lightsStateVersion===dt)return oc(w,bt),Ft}else bt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(bt,_),Ft=Mt.acquireProgram(bt,_t),Nt.set(_t,Ft),z.uniforms=bt.uniforms;let vt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(vt.clippingPlanes=et.uniform),oc(w,bt),z.needsLights=xd(w),z.lightsStateVersion=dt,z.needsLights&&(vt.ambientLightColor.value=U.state.ambient,vt.lightProbe.value=U.state.probe,vt.directionalLights.value=U.state.directional,vt.directionalLightShadows.value=U.state.directionalShadow,vt.spotLights.value=U.state.spot,vt.spotLightShadows.value=U.state.spotShadow,vt.rectAreaLights.value=U.state.rectArea,vt.ltc_1.value=U.state.rectAreaLTC1,vt.ltc_2.value=U.state.rectAreaLTC2,vt.pointLights.value=U.state.point,vt.pointLightShadows.value=U.state.pointShadow,vt.hemisphereLights.value=U.state.hemi,vt.directionalShadowMap.value=U.state.directionalShadowMap,vt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,vt.spotShadowMap.value=U.state.spotShadowMap,vt.spotLightMatrix.value=U.state.spotLightMatrix,vt.spotLightMap.value=U.state.spotLightMap,vt.pointShadowMap.value=U.state.pointShadowMap,vt.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ft,z.uniformsList=null,Ft}function rc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=$n.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function oc(w,k){let F=At.get(w);F.outputColorSpace=k.outputColorSpace,F.batching=k.batching,F.batchingColor=k.batchingColor,F.instancing=k.instancing,F.instancingColor=k.instancingColor,F.instancingMorph=k.instancingMorph,F.skinning=k.skinning,F.morphTargets=k.morphTargets,F.morphNormals=k.morphNormals,F.morphColors=k.morphColors,F.morphTargetsCount=k.morphTargetsCount,F.numClippingPlanes=k.numClippingPlanes,F.numIntersection=k.numClipIntersection,F.vertexAlphas=k.vertexAlphas,F.vertexTangents=k.vertexTangents,F.toneMapping=k.toneMapping}function md(w,k,F,z,U){k.isScene!==!0&&(k=ae),E.resetTextureUnits();let nt=k.fog,dt=z.isMeshStandardMaterial?k.environment:null,bt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,_t=(z.isMeshStandardMaterial?B:y).get(z.envMap||dt),Nt=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ft=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),vt=!!F.morphAttributes.position,Jt=!!F.morphAttributes.normal,he=!!F.morphAttributes.color,fe=en;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(fe=_.toneMapping);let qe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=qe!==void 0?qe.length:0,wt=At.get(z),Ri=p.state.lights;if(tt===!0&&(yt===!0||w!==M)){let si=w===M&&z.id===S;et.setState(z,w,si)}let ne=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Ri.state.version||wt.outputColorSpace!==bt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==_t||z.fog===!0&&wt.fog!==nt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Ft||wt.morphTargets!==vt||wt.morphNormals!==Jt||wt.morphColors!==he||wt.toneMapping!==fe||wt.morphTargetsCount!==ie)&&(ne=!0):(ne=!0,wt.__version=z.version);let ui=wt.currentProgram;ne===!0&&(ui=Os(z,k,U));let Rn=!1,Qe=!1,ps=!1,pe=ui.getUniforms(),vi=wt.uniforms;if(Tt.useProgram(ui.program)&&(Rn=!0,Qe=!0,ps=!0),z.id!==S&&(S=z.id,Qe=!0),Rn||M!==w){Tt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),lu(at),cu(at),pe.setValue(D,"projectionMatrix",at)):pe.setValue(D,"projectionMatrix",w.projectionMatrix),pe.setValue(D,"viewMatrix",w.matrixWorldInverse);let Wi=pe.map.cameraPosition;Wi!==void 0&&Wi.setValue(D,Lt.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pe.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Qe=!0,ps=!0)}if(U.isSkinnedMesh){pe.setOptional(D,U,"bindMatrix"),pe.setOptional(D,U,"bindMatrixInverse");let si=U.skeleton;si&&(si.boneTexture===null&&si.computeBoneTexture(),pe.setValue(D,"boneTexture",si.boneTexture,E))}U.isBatchedMesh&&(pe.setOptional(D,U,"batchingTexture"),pe.setValue(D,"batchingTexture",U._matricesTexture,E),pe.setOptional(D,U,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",U._indirectTexture,E),pe.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",U._colorsTexture,E));let ms=F.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&Dt.update(U,F,ui),(Qe||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,pe.setValue(D,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(vi.envMap.value=_t,vi.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&k.environment!==null&&(vi.envMapIntensity.value=k.environmentIntensity),Qe&&(pe.setValue(D,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&gd(vi,ps),nt&&z.fog===!0&&ct.refreshFogUniforms(vi,nt),ct.refreshMaterialUniforms(vi,z,G,Q,p.state.transmissionRenderTarget[w.id]),$n.upload(D,rc(wt),vi,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($n.upload(D,rc(wt),vi,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pe.setValue(D,"center",U.center),pe.setValue(D,"modelViewMatrix",U.modelViewMatrix),pe.setValue(D,"normalMatrix",U.normalMatrix),pe.setValue(D,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let si=z.uniformsGroups;for(let Wi=0,qi=si.length;Wi<qi;Wi++){let ac=si[Wi];L.update(ac,ui),L.bind(ac,ui)}}return ui}function gd(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function xd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,k,F){At.get(w.texture).__webglTexture=k,At.get(w.depthTexture).__webglTexture=F;let z=At.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let F=At.get(w);F.__webglFramebuffer=k,F.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,F=0){I=w,T=k,A=F;let z=!0,U=null,nt=!1,dt=!1;if(w){let _t=At.get(w);if(_t.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),z=!1;else if(_t.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(_t.__hasExternalTextures)E.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let vt=w.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&At.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);let Ft=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?U=Ft[k][F]:U=Ft[k],nt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?U=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?U=Ft[F]:U=Ft,C.copy(w.viewport),H.copy(w.scissor),O=w.scissorTest}else C.copy(ut).multiplyScalar(G).floor(),H.copy(Ct).multiplyScalar(G).floor(),O=Kt;if(Tt.bindFramebuffer(D.FRAMEBUFFER,U)&&z&&Tt.drawBuffers(w,U),Tt.viewport(C),Tt.scissor(H),Tt.setScissorTest(O),nt){let _t=At.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,F)}else if(dt){let _t=At.get(w.texture),Nt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,F||0,Nt)}S=-1},this.readRenderTargetPixels=function(w,k,F,z,U,nt,dt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){Tt.bindFramebuffer(D.FRAMEBUFFER,bt);try{let _t=w.texture,Nt=_t.format,Ft=_t.type;if(!Xt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-z&&F>=0&&F<=w.height-U&&D.readPixels(k,F,z,U,Vt.convert(Nt),Vt.convert(Ft),nt)}finally{let _t=I!==null?At.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,k,F,z,U,nt,dt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let _t=w.texture,Nt=_t.format,Ft=_t.type;if(!Xt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-z&&F>=0&&F<=w.height-U){Tt.bindFramebuffer(D.FRAMEBUFFER,bt);let vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),D.readPixels(k,F,z,U,Vt.convert(Nt),Vt.convert(Ft),0);let Jt=I!==null?At.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Jt);let he=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await au(D,he,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(vt),D.deleteSync(he),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,F=0){w.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-F),U=Math.floor(w.image.width*z),nt=Math.floor(w.image.height*z),dt=k!==null?k.x:0,bt=k!==null?k.y:0;E.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,dt,bt,U,nt),Tt.unbindTexture()},this.copyTextureToTexture=function(w,k,F=null,z=null,U=0){w.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],k=arguments[2],U=arguments[3]||0,F=null);let nt,dt,bt,_t,Nt,Ft,vt,Jt,he,fe=w.isCompressedTexture?w.mipmaps[U]:w.image;F!==null?(nt=F.max.x-F.min.x,dt=F.max.y-F.min.y,bt=F.isBox3?F.max.z-F.min.z:1,_t=F.min.x,Nt=F.min.y,Ft=F.isBox3?F.min.z:0):(nt=fe.width,dt=fe.height,bt=fe.depth||1,_t=0,Nt=0,Ft=0),z!==null?(vt=z.x,Jt=z.y,he=z.z):(vt=0,Jt=0,he=0);let qe=Vt.convert(k.format),ie=Vt.convert(k.type),wt;k.isData3DTexture?(E.setTexture3D(k,0),wt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),wt=D.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let Ri=D.getParameter(D.UNPACK_ROW_LENGTH),ne=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ui=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),Qe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,fe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_t),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);let ps=w.isDataArrayTexture||w.isData3DTexture,pe=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let vi=At.get(w),ms=At.get(k),si=At.get(vi.__renderTarget),Wi=At.get(ms.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,si.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let qi=0;qi<bt;qi++)ps&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(w).__webglTexture,U,Ft+qi),w.isDepthTexture?(pe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.get(k).__webglTexture,U,he+qi),D.blitFramebuffer(_t,Nt,nt,dt,vt,Jt,nt,dt,D.DEPTH_BUFFER_BIT,D.NEAREST)):pe?D.copyTexSubImage3D(wt,U,vt,Jt,he+qi,_t,Nt,nt,dt):D.copyTexSubImage2D(wt,U,vt,Jt,he+qi,_t,Nt,nt,dt);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pe?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(wt,U,vt,Jt,he,nt,dt,bt,qe,ie,fe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,U,vt,Jt,he,nt,dt,bt,qe,fe.data):D.texSubImage3D(wt,U,vt,Jt,he,nt,dt,bt,qe,ie,fe):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,vt,Jt,nt,dt,qe,ie,fe.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,vt,Jt,fe.width,fe.height,qe,fe.data):D.texSubImage2D(D.TEXTURE_2D,U,vt,Jt,nt,dt,qe,ie,fe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ri),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qe),U===0&&k.generateMipmaps&&D.generateMipmap(wt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,F=null,z=null,U=0){return w.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,w=arguments[2],k=arguments[3],U=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,F,z,U)},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,Tt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Dr=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new st(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xl=class extends $e{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ee,h=Ee,d,u){super(null,o,a,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends ze{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gn=new de,ah=new de,or=[],lh=new Hi,sg=new de,vs=new Pt,Ms=new Vi,Ur=class extends Pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gn),lh.copy(t.boundingBox).applyMatrix4(Gn),this.boundingBox.union(lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gn),Ms.copy(t.boundingSphere).applyMatrix4(Gn),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(i),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Gn),ah.multiplyMatrices(i,Gn),vs.matrixWorld=ah,vs.raycast(t,or);for(let o=0,a=or.length;o<a;o++){let l=or[o];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new xl(new Float32Array(n*this.count),n,this.count,Bl,Si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Is=class extends Gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Br=new R,Or=new R,ch=new de,ws=new Rs,ar=new Vi,ua=new R,hh=new R,yl=class extends Te{constructor(t=new De,e=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Br.fromBufferAttribute(e,n-1),Or.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Br.distanceTo(Or);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(n),ar.radius+=r,t.ray.intersectsSphere(ar)===!1)return;ch.copy(n).invert(),ws.copy(t.ray).applyMatrix4(ch);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),v=lr(this,t,ws,l,p,b);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=lr(this,t,ws,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=lr(this,t,ws,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=lr(this,t,ws,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lr(s,t,e,i,n,r){let o=s.geometry.attributes.position;if(Br.fromBufferAttribute(o,n),Or.fromBufferAttribute(o,r),e.distanceSqToSegment(Br,Or,ua,hh)>i)return;ua.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ua);if(!(l<t.near||l>t.far))return{distance:l,point:hh.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var dh=new R,uh=new R,Fr=class extends yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)dh.fromBufferAttribute(e,n),uh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+dh.distanceTo(uh);t.setAttribute("lineDistance",new me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ps=class extends Gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fh=new de,bl=new Rs,cr=new Vi,hr=new R,zr=class extends Te{constructor(t=new De,e=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(n),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;fh.copy(n).invert(),bl.copy(t.ray).applyMatrix4(fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);hr.fromBufferAttribute(d,m),ph(hr,m,l,n,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)hr.fromBufferAttribute(d,g),ph(hr,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ph(s,t,e,i,n,r,o){let a=bl.distanceSqToPoint(s);if(a<e){let l=new R;bl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var on=class extends $e{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hr=class s extends De{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function b(){let _=new R,P=new R,T=0,A=(e-t)/i;for(let I=0;I<=r;I++){let S=[],M=I/r,C=M*(e-t)+t;for(let H=0;H<=n;H++){let O=H/n,W=O*l+a,$=Math.sin(W),V=Math.cos(W);P.x=C*$,P.y=-M*i+m,P.z=C*V,d.push(P.x,P.y,P.z),_.set($,A,V).normalize(),u.push(_.x,_.y,_.z),f.push(O,1-M),S.push(g++)}x.push(S)}for(let I=0;I<n;I++)for(let S=0;S<r;S++){let M=x[S][I],C=x[S+1][I],H=x[S+1][I+1],O=x[S][I+1];(t>0||S!==0)&&(h.push(M,C,O),T+=3),(e>0||S!==r-1)&&(h.push(C,H,O),T+=3)}c.addGroup(p,T,0),p+=T}function v(_){let P=g,T=new jt,A=new R,I=0,S=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let H=0;H<=n;H++){let W=H/n*l+a,$=Math.cos(W),V=Math.sin(W);A.x=S*V,A.y=m*M,A.z=S*$,d.push(A.x,A.y,A.z),u.push(0,M,0),T.x=$*.5+.5,T.y=V*.5*M+.5,f.push(T.x,T.y),g++}for(let H=0;H<n;H++){let O=P+H,W=C+H;_===!0?h.push(W,W+1,O):h.push(W+1,W,O),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dr=new R,ur=new R,fa=new R,fr=new Qi,Vr=class extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(_r*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=fr;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),fr.getNormal(fa),d[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let v=(b+1)%3,_=d[b],P=d[v],T=fr[h[b]],A=fr[h[v]],I=`${_}_${P}`,S=`${P}_${_}`;S in u&&u[S]?(fa.dot(u[S].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(A.x,A.y,A.z)),u[S]=null):I in u||(u[I]={index0:c[b],index1:c[v],normal:fa.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];dr.fromBufferAttribute(a,x),ur.fromBufferAttribute(a,m),f.push(dr.x,dr.y,dr.z),f.push(ur.x,ur.y,ur.z)}this.setAttribute("position",new me(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Gr=class s extends De{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new R,g=new jt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,v=b,_=b+i+1,P=b+i+2,T=b+1;a.push(v,_,T),a.push(_,P,T)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wr=class s extends De{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new R,u=new R,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){let T=P/e;d.x=-t*Math.cos(n+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(n+T*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-v),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let v=h[p][b+1],_=h[p][b],P=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(v,_,T),(p!==i-1||l<Math.PI)&&f.push(_,P,T)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class extends Gi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function pr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var os=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends os{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=t,a=2*e-i;break;case fc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:o=t,l=2*i-e;break;case fc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+v*o[l+P]+_*o[d+P];return r}},vl=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ml=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&rg(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Qa;var vn=class extends xi{constructor(t,e,i){super(t,e,i)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=vr;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends xi{};wl.prototype.ValueTypeName="color";var Sl=class extends xi{};Sl.prototype.ValueTypeName="number";var El=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends xi{InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends xi{constructor(t,e,i){super(t,e,i)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=vr;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends xi{};Tl.prototype.ValueTypeName="vector";var Al=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},og=new Al,Rl=class{constructor(t){this.manager=t!==void 0?t:og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yr=class extends Xr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pa=new de,mh=new R,gh=new R,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Il=class extends Cl{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",ag=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",lg="[^"+Vl.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",Gl),hg=/(WCOD+)?/.source.replace("WCOD",lg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),fg=new RegExp("^"+cg+hg+dg+ug+"$"),pg=["material","materials","bones","map"],Pl=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);pg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Pl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);var Ht={width:.6,height:1.8,eyeHeight:1.62,walkSpeed:4.5,sprintSpeed:6.3,flySpeed:11.5,waterSpeed:2.9,jumpSpeed:8.6,gravity:27,maxHealth:20,maxAir:12,baseFov:75},cs=64,jr="voxelcraft.save.v2",Wl="voxelcraft.settings.v1",yi=9,wn=36;function Qr(s){let t=1779033703^s.length;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),3432918353),t=t<<13|t>>>19;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0}function bi(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ei(s,t,e=0){let i=Math.imul(s|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var mg=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],li=class{constructor(t=1337){let e=bi(t>>>0),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),o=i[n];i[n]=i[r],i[r]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}noise2(t,e){let i=Math.floor(t)&255,n=Math.floor(e)&255,r=t-Math.floor(t),o=e-Math.floor(e),a=r*r*r*(r*(r*6-15)+10),l=o*o*o*(o*(o*6-15)+10),c=this.perm,h=c[c[i]+n],d=c[c[i]+n+1],u=c[c[i+1]+n],f=c[c[i+1]+n+1],g=(p,b,v)=>{switch(p&7){case 0:return b+v;case 1:return-b+v;case 2:return b-v;case 3:return-b-v;case 4:return b*1.4142;case 5:return-b*1.4142;case 6:return v*1.4142;default:return-v*1.4142}},x=g(h,r,o)+a*(g(u,r-1,o)-g(h,r,o)),m=g(d,r,o-1)+a*(g(f,r-1,o-1)-g(d,r,o-1));return(x+l*(m-x))*.72}noise3(t,e,i){let n=Math.floor(t),r=Math.floor(e),o=Math.floor(i),a=n&255,l=r&255,c=o&255,h=t-n,d=e-r,u=i-o,f=h*h*h*(h*(h*6-15)+10),g=d*d*d*(d*(d*6-15)+10),x=u*u*u*(u*(u*6-15)+10),m=this.perm,p=(Q,G,it,rt)=>{let ut=mg[Q%12];return ut[0]*G+ut[1]*it+ut[2]*rt},b=(Q,G,it)=>m[m[m[a+Q&255]+(l+G&255)]+(c+it&255)],v=p(b(0,0,0),h,d,u),_=p(b(1,0,0),h-1,d,u),P=p(b(0,1,0),h,d-1,u),T=p(b(1,1,0),h-1,d-1,u),A=p(b(0,0,1),h,d,u-1),I=p(b(1,0,1),h-1,d,u-1),S=p(b(0,1,1),h,d-1,u-1),M=p(b(1,1,1),h-1,d-1,u-1),C=v+f*(_-v),H=P+f*(T-P),O=A+f*(I-A),W=S+f*(M-S),$=C+g*(H-C),V=O+g*(W-O);return $+x*(V-$)}fbm2(t,e,i=4,n=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<i;h++)l+=this.noise2(t*a,e*a)*o,c+=o,o*=r,a*=n;return l/c}fbm3(t,e,i,n=3,r=2,o=.5){let a=1,l=1,c=0,h=0;for(let d=0;d<n;d++)c+=this.noise3(t*l,e*l,i*l)*a,h+=a,a*=o,l*=r;return c/h}},te=(s,t,e)=>s<t?t:s>e?e:s,ks=(s,t,e)=>s+(t-s)*e;function ql(){let s=["mossy","amber","cloud","cedar","ember","frost","lucky","north","pebble","sunny","velvet","willow"],t=s[Math.floor(Math.random()*s.length)],e=Math.floor(Math.random()*9e3+1e3);return`${t}-${e}`}var ci=16,an=8,io=4,Sn=["grass_top","grass_side","dirt","stone","cobblestone","sand","sandstone_side","sandstone_top","log_side","log_top","leaves","planks","water","glass","brick","snow","bedrock","coal_ore","iron_ore","cactus_side","cactus_top","glowstone","star_crystal","rune_star","rune_blood","rune_earth"],ee=Object.fromEntries(Sn.map((s,t)=>[s,t]));function eo(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function gg(s){let t=parseInt(s.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function xg(s,t,e){return`rgb(${Math.round(s)},${Math.round(t)},${Math.round(e)})`}function ni(s,t){let[e,i,n]=gg(s);return xg(Math.min(255,Math.max(0,e*t)),Math.min(255,Math.max(0,i*t)),Math.min(255,Math.max(0,n*t)))}function to(s,t){let e=new Float32Array(t*t);for(let i=0;i<e.length;i++)e[i]=s();return(i,n)=>{let r=i/ci*t,o=n/ci*t,a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l;c=c*c*(3-2*c),h=h*h*(3-2*h);let d=m=>(m%t+t)%t,u=e[d(l)*t+d(a)],f=e[d(l)*t+d(a+1)],g=e[d(l+1)*t+d(a)],x=e[d(l+1)*t+d(a+1)];return u+(f-u)*c+(g-u)*h+(u-f-g+x)*c*h}}function Ke(s,t,e,i=3,n=.45){let r=to(t,i),o=e.length;for(let a=0;a<16;a++)for(let l=0;l<16;l++){let c=r(l,a)+(t()-.5)*n,h=Math.max(0,Math.min(o-1,Math.floor(c*o)));s.fillStyle=e[h],s.fillRect(l,a,1,1)}}function St(s,t,e,i){s.fillStyle=i,s.fillRect(t,e,1,1)}function Xl(s,t){Ke(s,t,["#62686f","#727980","#81888f","#8f969d","#9ca3a9"],3,.5);let e=[[3,4],[4,5],[5,5],[5,6],[10,3],[11,4],[12,4],[12,5],[8,10],[9,10],[9,11],[10,11],[4,12],[5,12],[5,13],[13,9],[14,10]];for(let[n,r]of e)St(s,n,r,"rgba(62,68,75,0.75)");let i=[[6,2],[2,8],[13,13],[7,7],[11,14]];for(let[n,r]of i)St(s,n,r,"rgba(190,197,203,0.55)")}function Fh(s,t,e,i,n){let r=[[0,0],[1,0],[0,1],[1,1],[-1,1],[0,2],[2,1]];for(let[o,a]of r){if(t()<.24)continue;let l=(e+o+16)%16,c=(i+a+16)%16;St(s,l,c,n[Math.floor(t()*n.length)])}}var yg={grass_top(s,t){Ke(s,t,["#3d7c30","#4c9637","#5aaa42","#69bc4e","#7ccd5b"],3,.62);for(let e=0;e<12;e++)St(s,Math.floor(t()*16),Math.floor(t()*16),t()<.55?"#92db6d":"#356f2c")},dirt(s,t){Ke(s,t,["#593b25","#6a492d","#795637","#886340","#96714b"],4,.6);for(let e=0;e<8;e++){let i=Math.floor(t()*15),n=Math.floor(t()*15);St(s,i,n,t()<.5?"#a59a8b":"#4b3220"),t()<.5&&St(s,i+1,n,"#8c8376")}},grass_side(s,t){let e=["#3d7c30","#4c9637","#5aaa42","#69bc4e","#7ccd5b"],i=["#593b25","#6a492d","#795637","#886340","#96714b"],n=to(t,3),r=to(t,4),o=[];for(let a=0;a<16;a++)o.push(3+Math.floor(t()*2)+(t()<.28?1:0));for(let a=0;a<16;a++){let l=o[a];for(let c=0;c<16;c++){if(c<l){let h=n(a,c)+(t()-.5)*.55;s.fillStyle=e[Math.max(0,Math.min(4,Math.floor(h*5)))]}else if(c===l)s.fillStyle="#356c2b";else{let h=r(a,c)+(t()-.5)*.6;s.fillStyle=i[Math.max(0,Math.min(4,Math.floor(h*5)))]}s.fillRect(a,c,1,1)}}},stone(s,t){Xl(s,t)},cobblestone(s,t){s.fillStyle="#42464c",s.fillRect(0,0,16,16);let e=[[1,1,6,4],[8,0,5,5],[14,1,2,4],[0,6,4,5],[5,6,6,4],[12,6,4,5],[0,12,6,4],[7,11,4,5],[12,12,4,4],[6,11,1,2],[11,11,1,2]],i=["#7a8087","#878d93","#70767d","#93999f","#81878e"];for(let[n,r,o,a]of e){let l=i[Math.floor(t()*i.length)];for(let c=0;c<a;c++)for(let h=0;h<o;h++){let d=l;(c===0||h===0)&&(d=ni(l,1.16)),(c===a-1||h===o-1)&&(d=ni(l,.78)),t()<.16&&(d=ni(l,.9+t()*.2)),St(s,n+h,r+c,d)}}for(let n=0;n<6;n++)St(s,Math.floor(t()*16),Math.floor(t()*16),"rgba(205,211,216,0.45)")},sand(s,t){Ke(s,t,["#c9b76b","#d6c680","#e1d394","#ebdfa7","#f3e7b7"],3,.5);for(let e=0;e<10;e++)St(s,Math.floor(t()*16),Math.floor(t()*16),t()<.5?"#b7a25a":"#faf0c8")},sandstone_side(s,t){Ke(s,t,["#c6b26e","#d3c081","#dfcd93","#e9d9a4"],2,.32);for(let e of[0,15])s.fillStyle="rgba(150,128,74,0.55)",s.fillRect(0,e,16,1);for(let e of[4,8,11])s.fillStyle="rgba(170,148,92,0.35)",s.fillRect(0,e,16,1),s.fillStyle="rgba(255,244,204,0.3)",s.fillRect(0,e+1,16,1)},sandstone_top(s,t){Ke(s,t,["#d3c07f","#dfcd90","#ead9a3","#f2e3b5"],3,.35),s.strokeStyle="rgba(170,148,90,0.5)",s.strokeRect(1.5,1.5,13,13),s.strokeStyle="rgba(255,246,214,0.35)",s.strokeRect(4.5,4.5,7,7)},log_side(s,t){let e=["#4a3320","#5b4126","#6d4f2e","#7f5e38","#906d44"],i=[2,3,2,1,2,3,2,1,2,3,2,1,2,3,2,1];for(let o=0;o<16;o++)for(let a=0;a<16;a++){let l=i[(o+(a>7?0:1))%16]+(t()<.32?t()<.5?-1:1:0);l=Math.max(0,Math.min(4,l)),St(s,o,a,e[l])}let n=[[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[10,7],[10,8],[10,9],[10,10],[10,11],[10,12],[6,12],[6,13],[6,14],[6,15]],r=[[5,2],[5,3],[5,4],[5,5],[13,8],[13,9],[13,10],[13,11],[8,0],[8,1],[8,2]];for(let[o,a]of n)St(s,o,a,"#3c2917");for(let[o,a]of r)St(s,o,a,"#a17b4f");St(s,11,4,"#3c2917"),St(s,12,4,"#3c2917"),St(s,11,5,"#3c2917")},log_top(s,t){let e=["#9b7a48","#ad8b57","#bd9c67","#c9aa76"];for(let i=0;i<16;i++)for(let n=0;n<16;n++){if(n===0||i===0||n===15||i===15){St(s,n,i,"#4f3721");continue}if(n===1||i===1||n===14||i===14){St(s,n,i,"#6b4d2c");continue}let r=n-7.5,o=i-7.5,a=Math.sqrt(r*r+o*o),l=Math.floor(a*1.12),c=e[(l+(t()<.25?1:0))%e.length];a<1.5&&(c="#7d5d35"),St(s,n,i,c)}St(s,7,7,"#6a4c2c"),St(s,8,8,"#8b6b40")},leaves(s,t){let e=["#2f6d2a","#387a30","#418636","#4b923d","#56a047"],i=to(t,4);for(let n=0;n<16;n++)for(let r=0;r<16;r++){if(t()<.105)continue;let o=i(r,n)+(t()-.5)*.42;St(s,r,n,e[Math.max(0,Math.min(e.length-1,Math.floor(o*e.length)))])}for(let n=0;n<7;n++){let r=Math.floor(t()*14),o=Math.floor(t()*14);St(s,r,o,"rgba(122,190,92,0.85)"),St(s,r+1,o,"rgba(108,176,82,0.7)"),t()<.6&&St(s,r,o+1,"rgba(112,180,85,0.65)")}for(let n=0;n<5;n++){let r=Math.floor(t()*15),o=Math.floor(t()*15);St(s,r,o,"rgba(38,88,34,0.75)"),t()<.5&&St(s,r+1,o+1,"rgba(38,88,34,0.65)")}},planks(s,t){let e=["#9c7442","#aa804a","#b78c54","#c3985f"],i=[5,11,3,13];for(let n=0;n<4;n++){let r=n*4;for(let a=0;a<4;a++)for(let l=0;l<16;l++){let c=1+(t()<.45?t()<.5?-1:1:0);c=Math.max(0,Math.min(3,c));let h=e[c];a===3&&(h="#6d502d"),l===i[n]&&(h="#6d502d"),a===0&&l!==i[n]&&(h=ni(h,1.08)),St(s,l,r+a,h)}let o=Math.floor(t()*6)+2;St(s,o,r+1,"#8a6338"),St(s,o+1,r+1,"#8a6338"),St(s,(o+7)%16,r+2,"#d2aa72")}},water(s,t){Ke(s,t,["#2c70c6","#347fd4","#3e8ee0","#4a9cea","#58a9f1"],3,.32);let e=[[2,3,5],[7,8,5],[11,1,4],[14,10,5]];for(let[i,n,r]of e){for(let o=0;o<r;o++)St(s,(n+o)%16,i,"#8ec9ff");St(s,(n+1)%16,i+1,"rgba(40,104,182,0.7)"),St(s,(n+2)%16,i+1,"rgba(40,104,182,0.7)")}for(let[i,n,r]of[[5,10,4],[10,4,3],[1,12,3]])for(let o=0;o<r;o++)St(s,(n+o)%16,i,"rgba(36,100,180,0.6)")},glass(s,t){s.clearRect(0,0,16,16),s.fillStyle="rgba(190,234,255,0.13)",s.fillRect(0,0,16,16),s.fillStyle="rgba(228,248,255,0.92)",s.fillRect(0,0,16,1),s.fillRect(0,15,16,1),s.fillRect(0,0,1,16),s.fillRect(15,0,1,16),s.fillStyle="rgba(150,212,240,0.4)",s.fillRect(2,2,12,1),s.fillRect(2,13,12,1),s.fillRect(2,2,1,12),s.fillRect(13,2,1,12);let e=[[3,6,.65],[4,5,.65],[5,4,.65],[6,3,.55],[9,12,.45],[10,11,.45],[11,10,.4],[12,9,.3]];for(let[i,n,r]of e)St(s,i,n,`rgba(255,255,255,${r})`);St(s,3,12,"rgba(255,255,255,0.25)"),St(s,12,3,"rgba(255,255,255,0.25)")},brick(s,t){s.fillStyle="#c8bdae",s.fillRect(0,0,16,16);let e=["#8e392f","#9c4336","#a94c3e","#b4584a","#843329"];for(let i=0;i<4;i++){let n=i*4+1,r=i%2===0?-3:1;for(let o=r;o<16;o+=8){let a=e[Math.floor(t()*e.length)],l=o+1;for(let h=0;h<3;h++)for(let d=0;d<6;d++){let u=l+d;if(u<0||u>15)continue;let f=a;h===0&&(f=ni(a,1.16)),h===2&&(f=ni(a,.84)),d===0&&(f=ni(f,1.07)),d===5&&(f=ni(f,.9)),St(s,u,n+h,f)}let c=l+1+Math.floor(t()*4);c>=0&&c<16&&St(s,c,n+1,ni(a,.88))}}},snow(s,t){Ke(s,t,["#c9dbea","#d8e6f2","#e6f0f8","#f2f8fd","#ffffff"],3,.35);for(let e=0;e<6;e++)St(s,Math.floor(t()*16),Math.floor(t()*16),"rgba(185,208,228,0.55)")},bedrock(s,t){Ke(s,t,["#15161a","#1f2125","#2a2d32","#363a40","#454a51"],5,.95);for(let e=0;e<7;e++){let i=Math.floor(t()*14),n=Math.floor(t()*15),r=2+Math.floor(t()*2),o=1+Math.floor(t()*2);s.fillStyle=t()<.6?"rgba(10,11,13,0.75)":"rgba(84,90,98,0.55)",s.fillRect(i,n,r,o)}},coal_ore(s,t){Xl(s,t);let e=["#15171b","#1d2025","#282c33","#3a3f48"];for(let[i,n]of[[3,3],[11,3],[6,9],[12,11],[3,12]])Fh(s,t,i,n,e)},iron_ore(s,t){Xl(s,t);let e=["#a36e45","#bb8255","#cf986a","#dfaf84","#ecc39c"];for(let[i,n]of[[4,3],[11,5],[7,10],[3,11],[12,12]])Fh(s,t,i,n,e)},cactus_side(s,t){let e=["#276a2c","#2f7a34","#388a3b","#449743","#50a54e"],i=["#245f29","#327f35","#3c8f3e","#4b9d48"];for(let n=0;n<16;n++){let r=i[n%4];for(let o=0;o<16;o++){let a=ni(r,.92+t()*.18);n%4===0&&(a=ni(a,.82)),St(s,n,o,a)}}for(let n of[2,6,10,14])for(let r of[2,6,10,14])St(s,n,r,"#dcebbd"),St(s,n,(r+1)%16,"#b9d296");for(let n=0;n<4;n++)St(s,Math.floor(t()*16),Math.floor(t()*16),e[4])},cactus_top(s,t){for(let e=0;e<16;e++)for(let i=0;i<16;i++){let n=i-7.5,r=e-7.5,o=Math.sqrt(n*n+r*r),a;i===0||e===0||i===15||e===15?a="#215a27":o>6.3?a="#327d35":o>4.2?a="#3f8d3e":o>2.2?a="#4b9b47":a="#5aac53";let l=Math.atan2(r,n);Math.abs(Math.sin(l*4))<.2&&o>2&&(a=ni(a,.85)),St(s,i,e,ni(a,.94+t()*.12))}},glowstone(s,t){Ke(s,t,["#b57522","#d29230","#e8ad42","#f7c458","#ffd978","#fff0b4"],3,.72);let e=[[3,3,3],[10,2,2],[12,8,3],[5,9,3],[9,13,2],[2,13,2]];for(let[i,n,r]of e)for(let o=0;o<r;o++)for(let a=0;a<r;a++)t()<.15||St(s,i+a,n+o,t()<.5?"#fff3c9":"#ffe28c");for(let i=0;i<12;i++)St(s,Math.floor(t()*16),Math.floor(t()*16),"rgba(150,90,26,0.65)")},star_crystal(s,t){Ke(s,t,["#14244a","#1b305e","#223c72","#2b4a87"],4,.45);let e=(i,n,r,o,a,l)=>{for(let c=-r;c<=r;c++){let h=r-Math.abs(c);for(let d=-h;d<=h;d++){if(Math.abs(d)+Math.abs(c)>r)continue;let u=i+d,f=n+c;if(u<0||u>15||f<0||f>15)continue;let g=a;d<0?g=o:d>0&&(g=l),(c===-r||d===0&&c===-r+1)&&(g="#f2ffff"),St(s,u,f,g)}}};e(4,5,3,"#c4fbff","#5fd8f5","#2b93c9"),e(11,4,2,"#e4dcff","#b59cff","#7a5fd6"),e(10,11,3,"#b9f7ff","#55c9ef","#247fb8"),e(8,8,4,"#d8fdff","#72e1fc","#2fa4dc"),e(4,12,2,"#c9fbff","#59c9ee","#2478ae");for(let[i,n]of[[8,2],[13,8],[1,9],[6,13],[14,13]])St(s,i,n,"#ffffff")},rune_star(s,t){Ke(s,t,["#16233a","#1e314f","#283f63","#324e79"],4,.4);let e=(i,n,r="#7fe9ff")=>{i>=0&&i<=15&&n>=0&&n<=15&&St(s,i,n,r)};for(let i=0;i<16;i++)for(let n=0;n<16;n++){let r=Math.abs(i-7.5)+Math.abs(n-7.5);Math.abs(r-6.2)<.65&&e(i,n,"#6fd6f7"),Math.abs(r-3.2)<.6&&e(i,n,"#a9f3ff")}for(let i=4;i<=11;i++)e(7,i,"#d9fcff"),e(8,i,"#7fe9ff"),i>=6&&i<=9&&(e(i,7,"#d9fcff"),e(i,8,"#7fe9ff"));for(let[i,n]of[[7,7],[8,8],[7,8],[8,7]])St(s,i,n,"#ffffff");St(s,7,1,"#d9fcff"),St(s,8,14,"#6fd6f7"),s.fillStyle="rgba(10,18,34,0.8)",s.fillRect(0,0,16,1),s.fillRect(0,15,16,1),s.fillRect(0,0,1,16),s.fillRect(15,0,1,16)},rune_blood(s,t){Ke(s,t,["#2a1017","#3a151e","#491b25","#59222d"],4,.45);let e=(i,n,r)=>{i>=0&&i<=15&&n>=0&&n<=15&&St(s,i,n,r)};for(let i=3;i<=12;i++){let n=Math.floor((12-i)*.55);e(7-n,i,"#ff8e72"),e(8+n,i,"#ff6a5c"),e(8-n,i,"#ffb199"),e(7+n,i,"#d94a43")}for(let i=5;i<=9;i++){let n=i===7?1:0;for(let r=7-n;r<=8+n;r++)e(r,i,i===7?"#fff0d6":"#ff8e72")}for(let[i,n]of[[2,2],[13,2],[2,13],[13,13]])e(i,n,"#ffb199"),e(i+1,n,"#d94a43"),e(i,n+1,"#d94a43");s.fillStyle="rgba(18,6,10,0.85)",s.fillRect(0,0,16,1),s.fillRect(0,15,16,1),s.fillRect(0,0,1,16),s.fillRect(15,0,1,16)},rune_earth(s,t){Ke(s,t,["#1c2820","#26362a","#314534","#3d5440"],4,.45);let e=(i,n,r)=>{i>=0&&i<=15&&n>=0&&n<=15&&St(s,i,n,r)};for(let i=2;i<=13;i++){let n=(i+2)%4===0?"#ffe08a":"#ffd166";e(i,2,n),e(i,13,"#c79a3e"),e(2,i,"#ffd166"),e(13,i,"#c79a3e")}for(let i=5;i<=10;i++)e(i,5,"#a9e87a"),e(i,10,"#7fc45a"),e(5,i,"#a9e87a"),e(10,i,"#7fc45a");for(let i=7;i<=8;i++)for(let n=7;n<=8;n++)e(n,i,i===7&&n===7?"#fff6c8":"#ffd166");for(let[i,n]of[[3,6],[12,6],[3,9],[12,9],[7,3],[8,12]])e(i,n,"#c8f29a");s.fillStyle="rgba(12,20,14,0.8)",s.fillRect(0,0,16,1),s.fillRect(0,15,16,1),s.fillRect(0,0,1,16),s.fillRect(15,0,1,16)}};function zh(){let s=eo(an*ci,io*ci),t=s.getContext("2d"),e={},i={};return Sn.forEach((n,r)=>{let o=eo(ci,ci),a=o.getContext("2d");a.imageSmoothingEnabled=!1;let l=bi(Qr("tile:"+n));yg[n](a,l),e[n]=o;let c=r%an,h=Math.floor(r/an);t.drawImage(o,c*ci,h*ci);let d=a.getImageData(0,0,ci,ci).data,u=0,f=0,g=0,x=0;for(let m=0;m<d.length;m+=4)d[m+3]<100||(u+=d[m],f+=d[m+1],g+=d[m+2],x++);i[n]=x?[Math.round(u/x),Math.round(f/x),Math.round(g/x)]:[180,180,180]}),{canvas:s,tiles:e,avgColors:i}}function Hh(){let s=bi(20241221),t=[],e=7;for(let r=0;r<e;r++){let o=r/e*Math.PI*2+(s()-.5)*.5,a=7.5,l=7.5,c=9+Math.floor(s()*4);for(let h=0;h<c;h++){let d=o+(s()-.5)*.9;a+=Math.cos(d)*.8,l+=Math.sin(d)*.8;let u=Math.max(0,Math.min(15,Math.round(a))),f=Math.max(0,Math.min(15,Math.round(l))),g=(h+1)/c;t.push({x:u,y:f,frac:g}),s()<.3&&t.push({x:Math.min(15,u+1),y:f,frac:Math.min(1,g+.05)})}}let i=[],n=[.26,.5,.76,1];for(let r of n){let o=eo(ci,ci),a=o.getContext("2d");for(let l of t)l.frac>r||(a.fillStyle="rgba(10,12,18,0.72)",a.fillRect(l.x,l.y,1,1));i.push(o)}return i}function Vh(){let t=eo(128,128),e=t.getContext("2d"),i=e.createImageData(128,128),n=bi(778899),r=c=>{let h=new Float32Array(c*c);for(let d=0;d<h.length;d++)h[d]=n();return h},o=r(8),a=r(16),l=(c,h,d,u)=>{let f=d*h,g=u*h,x=Math.floor(f),m=Math.floor(g),p=f-x,b=g-m;p=p*p*(3-2*p),b=b*b*(3-2*b);let v=I=>(I%h+h)%h,_=c[v(m)*h+v(x)],P=c[v(m)*h+v(x+1)],T=c[v(m+1)*h+v(x)],A=c[v(m+1)*h+v(x+1)];return _+(P-_)*p+(T-_)*b+(_-P-T+A)*p*b};for(let c=0;c<128/2;c++)for(let h=0;h<128/2;h++){let d=h/64,u=c/(128/2),f=l(o,8,d,u)*.68+l(a,16,d,u)*.32;if(f>.555){let g=Math.min(235,150+(f-.555)*420);for(let x=0;x<2;x++)for(let m=0;m<2;m++){let p=((c*2+x)*128+(h*2+m))*4;i.data[p]=255,i.data[p+1]=255,i.data[p+2]=255,i.data[p+3]=g}}}return e.putImageData(i,0,0),t}var N={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLESTONE:4,SAND:5,SANDSTONE:6,LOG:7,LEAVES:8,PLANKS:9,WATER:10,GLASS:11,BRICK:12,SNOW:13,BEDROCK:14,COAL_ORE:15,IRON_ORE:16,CACTUS:17,GLOWSTONE:18,STAR_CRYSTAL:19,RUNE_STAR:20,RUNE_BLOOD:21,RUNE_EARTH:22};function ye(s,t,e,i,n,r={}){return{id:s,key:t,name:e,en:i,top:n[0],side:n[1],bottom:n[2],solid:r.solid!==void 0?r.solid:!0,renderType:r.renderType||"solid",occludes:r.occludes!==void 0?r.occludes:(r.renderType||"solid")==="solid",emissive:!!r.emissive,hardness:r.hardness!==void 0?r.hardness:.5,drop:r.drop!==void 0?r.drop:s,sound:r.sound||"stone",collectible:r.collectible!==void 0?r.collectible:!0,resourceDrop:r.resourceDrop||null,desc:r.desc||""}}var Ce=s=>[s,s,s],Je=[ye(N.AIR,"air","\u7A7A\u6C14","Air",Ce(-1),{solid:!1,hardness:1/0,drop:null,collectible:!1,occludes:!1}),ye(N.GRASS,"grass","\u8349\u65B9\u5757","Grass Block",[ee.grass_top,ee.grass_side,ee.dirt],{hardness:.4,drop:N.DIRT,sound:"grass",desc:"\u539F\u91CE\u4E0A\u6700\u5E38\u89C1\u7684\u5730\u8868\u65B9\u5757"}),ye(N.DIRT,"dirt","\u6CE5\u571F","Dirt",Ce(ee.dirt),{hardness:.35,sound:"grass",desc:"\u677E\u8F6F\u7684\u57FA\u7840\u5EFA\u6750"}),ye(N.STONE,"stone","\u77F3\u5934","Stone",Ce(ee.stone),{hardness:1,drop:N.COBBLESTONE,sound:"stone",desc:"\u6316\u6398\u540E\u6389\u843D\u5706\u77F3"}),ye(N.COBBLESTONE,"cobblestone","\u5706\u77F3","Cobblestone",Ce(ee.cobblestone),{hardness:.9,sound:"stone",desc:"\u575A\u56FA\u800C\u7C97\u72B7\u7684\u77F3\u5757"}),ye(N.SAND,"sand","\u6C99\u5B50","Sand",Ce(ee.sand),{hardness:.3,sound:"sand",desc:"\u5E38\u89C1\u4E8E\u6D77\u6EE9\u4E0E\u6C99\u6F20"}),ye(N.SANDSTONE,"sandstone","\u7802\u5CA9","Sandstone",[ee.sandstone_top,ee.sandstone_side,ee.sandstone_top],{hardness:.75,sound:"stone",desc:"\u5E26\u6709\u5C42\u7406\u7684\u6696\u8272\u77F3\u6750"}),ye(N.LOG,"log","\u6A61\u6728\u539F\u6728","Oak Log",[ee.log_top,ee.log_side,ee.log_top],{hardness:.75,sound:"wood",desc:"\u53EF\u4EE5\u642D\u51FA\u623F\u5C4B\u7684\u6881\u67F1"}),ye(N.LEAVES,"leaves","\u6811\u53F6","Leaves",Ce(ee.leaves),{hardness:.22,sound:"grass",renderType:"cutout",occludes:!1,desc:"\u9542\u7A7A\u7684\u679D\u53F6\uFF0C\u9002\u5408\u70B9\u7F00"}),ye(N.PLANKS,"planks","\u6A61\u6728\u6728\u677F","Oak Planks",Ce(ee.planks),{hardness:.65,sound:"wood",desc:"\u6700\u5E38\u7528\u7684\u6728\u8D28\u5EFA\u6750"}),ye(N.WATER,"water","\u6C34","Water",Ce(ee.water),{solid:!1,hardness:1/0,drop:null,sound:"water",renderType:"water",occludes:!1,collectible:!1,desc:"\u65E0\u6CD5\u76F4\u63A5\u91C7\u96C6\u7684\u6DB2\u4F53"}),ye(N.GLASS,"glass","\u73BB\u7483","Glass",Ce(ee.glass),{hardness:.28,sound:"glass",renderType:"glass",occludes:!1,desc:"\u534A\u900F\u660E\u7684\u900F\u5149\u65B9\u5757"}),ye(N.BRICK,"brick","\u7EA2\u7816\u5757","Bricks",Ce(ee.brick),{hardness:.95,sound:"stone",desc:"\u5E26\u6709\u767D\u8272\u7070\u7F1D\u7684\u7EA2\u7816"}),ye(N.SNOW,"snow","\u96EA\u5757","Snow Block",Ce(ee.snow),{hardness:.3,sound:"sand",desc:"\u5BD2\u51B7\u5730\u5E26\u7684\u7EAF\u767D\u8986\u76D6"}),ye(N.BEDROCK,"bedrock","\u57FA\u5CA9","Bedrock",Ce(ee.bedrock),{hardness:1/0,drop:null,sound:"stone",collectible:!1,desc:"\u4E16\u754C\u5E95\u5C42\uFF0C\u65E0\u6CD5\u7834\u574F"}),ye(N.COAL_ORE,"coal_ore","\u7164\u77FF\u77F3","Coal Ore",Ce(ee.coal_ore),{hardness:1.15,sound:"stone",desc:"\u5D4C\u7740\u9ED1\u8272\u7164\u6676\u7684\u77FF\u77F3"}),ye(N.IRON_ORE,"iron_ore","\u94C1\u77FF\u77F3","Iron Ore",Ce(ee.iron_ore),{hardness:1.25,sound:"stone",desc:"\u5E26\u7740\u6696\u6A59\u8272\u77FF\u8109\u7684\u77FF\u77F3"}),ye(N.CACTUS,"cactus","\u4ED9\u4EBA\u638C","Cactus",[ee.cactus_top,ee.cactus_side,ee.cactus_top],{hardness:.3,sound:"grass",desc:"\u6C99\u6F20\u4E2D\u7684\u7EFF\u8272\u70B9\u7F00"}),ye(N.GLOWSTONE,"glowstone","\u8424\u77F3","Glowstone",Ce(ee.glowstone),{hardness:.45,sound:"glass",emissive:!0,desc:"\u591C\u665A\u4F9D\u7136\u660E\u4EAE\u7684\u53D1\u5149\u65B9\u5757"}),ye(N.STAR_CRYSTAL,"star_crystal","\u661F\u9668\u6676\u7C07","Star Crystal",Ce(ee.star_crystal),{hardness:.4,sound:"glass",emissive:!0,drop:N.STAR_CRYSTAL,resourceDrop:{key:"starDust",amount:2},desc:"\u661F\u9668\u96E8\u843D\u4E0B\u7684\u53D1\u5149\u6676\u7C07\uFF0C\u91C7\u96C6\u540E\u83B7\u5F97\u661F\u5C18\uFF0C\u672C\u8EAB\u4E5F\u53EF\u4EE5\u4F5C\u4E3A\u591C\u706F\u6446\u653E"}),ye(N.RUNE_STAR,"rune_star","\u661F\u7EB9\u7B26\u6587","Star Rune",Ce(ee.rune_star),{hardness:1/0,drop:null,sound:"stone",emissive:!0,collectible:!1,desc:"\u661F\u9668\u796D\u575B\u4E0A\u7684\u8FDC\u53E4\u7B26\u6587\uFF0C\u65E0\u6CD5\u7834\u574F"}),ye(N.RUNE_BLOOD,"rune_blood","\u8840\u7EB9\u7B26\u6587","Blood Rune",Ce(ee.rune_blood),{hardness:1/0,drop:null,sound:"stone",emissive:!0,collectible:!1,desc:"\u8840\u6708\u65B9\u5C16\u7891\u4E0A\u7684\u6697\u7EA2\u7B26\u6587\uFF0C\u65E0\u6CD5\u7834\u574F"}),ye(N.RUNE_EARTH,"rune_earth","\u5CA9\u7EB9\u7B26\u6587","Earth Rune",Ce(ee.rune_earth),{hardness:1/0,drop:null,sound:"stone",emissive:!0,collectible:!1,desc:"\u8FDC\u53E4\u77F3\u50CF\u5C01\u5370\u53F0\u4E0A\u7684\u7B26\u6587\uFF0C\u65E0\u6CD5\u7834\u574F"})];function ke(s){return Je[s]||Je[N.AIR]}function hs(s){return Je[s]?Je[s].solid:!1}function no(s){return Je[s]?Je[s].occludes:!1}var Gh=[N.GRASS,N.DIRT,N.STONE,N.COBBLESTONE,N.SAND,N.SANDSTONE,N.LOG,N.LEAVES,N.PLANKS,N.GLASS,N.BRICK,N.SNOW,N.CACTUS,N.COAL_ORE,N.IRON_ORE,N.GLOWSTONE,N.STAR_CRYSTAL],Wh=s=>s===N.AIR||s===N.WATER,so=s=>s!==N.AIR&&s!==N.WATER;var bg={ocean:{name:"\u9759\u8C27\u6C34\u57DF",color:"#58a6f0"},beach:{name:"\u91D1\u8272\u6C99\u6EE9",color:"#e8d28d"},plains:{name:"\u7E41\u82B1\u5E73\u539F",color:"#7ed05c"},forest:{name:"\u8471\u90C1\u68EE\u6797",color:"#4ea84e"},desert:{name:"\u7099\u70ED\u6C99\u6F20",color:"#e9b45f"},snow:{name:"\u971C\u767D\u96EA\u539F",color:"#d9edfb"}},ln=6,ro=class{constructor(t){this.seedStr=String(t),this.seed=Qr(this.seedStr),this.contNoise=new li(this.seed),this.hillNoise=new li(this.seed^2654435769),this.mountainNoise=new li(this.seed+7919>>>0),this.tempNoise=new li(this.seed^5370206),this.moistNoise=new li(this.seed+104729>>>0),this.caveNoise=new li((this.seed^49734321)>>>0),this.caveNoise2=new li(this.seed+15485863>>>0),this.oreNoise=new li((this.seed^2135587861)>>>0),this.oreNoise2=new li(this.seed+32452843>>>0)}getHeight(t,e){let i=this.contNoise.fbm2(t*.0042+17.3,e*.0042-8.1,4),n=this.hillNoise.fbm2(t*.018+3.7,e*.018+9.2,3),r=this.mountainNoise.fbm2(t*.0052-12.4,e*.0052+6.6,4),o=this.hillNoise.noise2(t*.075,e*.075),a=Math.pow(Math.max(0,r*2+.02),1.5)*36,l=26+3.5+i*25+n*5.2+a+o;return te(Math.floor(l),6,64)}getClimate(t,e){let i=this.tempNoise.fbm2(t*.003+51.2,e*.003+23.7,3),n=this.moistNoise.fbm2(t*.0034-31.4,e*.0034+77.1,3);return{temp:i,moist:n}}getBiome(t,e,i){if(i<=25)return"ocean";if(i<=27)return"beach";let{temp:n,moist:r}=this.getClimate(t,e);return i>=52||n<-.15?"snow":n>.13&&r<.045?"desert":r>.04?"forest":"plains"}getBiomeInfo(t,e){let i=this.getHeight(t,e),n=this.getBiome(t,e,i);return{key:n,height:i,...bg[n]}}findSpawnColumn(){let t=(n,r)=>{let o=this.getHeight(n,r);if(o<=27||o>46)return null;let a=this.getBiome(n,r,o);return a==="forest"||a==="plains"?{x:n,z:r,h:o,biome:a}:null},e=(n,r)=>{let o=0,a=0;for(let l=0;l<8;l++){let c=l/8*Math.PI*2;for(let h of[5,11]){let d=Math.round(n+Math.cos(c)*h),u=Math.round(r+Math.sin(c)*h),f=this.getHeight(d,u),g=this.getBiome(d,u,f);a++,(g==="plains"||g==="forest")&&o++}}return o/a},i=null;for(let n=0;n<=224;n+=4){let r=n===0?1:Math.max(16,Math.floor(Math.PI*2*n/8));for(let o=0;o<r;o++){let a=o/r*Math.PI*2+n*.37,l=t(Math.round(Math.cos(a)*n),Math.round(Math.sin(a)*n));if(!l)continue;let c=e(l.x,l.z);if(l.biome==="plains"&&c>=.875)return l;(!i||c>i.coh||c===i.coh&&l.biome==="plains"&&i.biome==="forest")&&(i={...l,coh:c})}}return i||{x:0,z:0,h:this.getHeight(0,0),biome:"plains"}}getTreesForChunk(t,e){let i=t*16-2,n=t*16+16+1,r=e*16-2,o=e*16+16+1,a=Math.floor(i/ln),l=Math.floor(n/ln),c=Math.floor(r/ln),h=Math.floor(o/ln),d=[],u=this.seed;for(let f=a;f<=l;f++)for(let g=c;g<=h;g++){let x=Math.floor(Ei(f,g,u^79225)*ln),m=Math.floor(Ei(f,g,u^149130)*ln),p=f*ln+x,b=g*ln+m;if(p<i||p>n||b<r||b>o)continue;let v=this.getHeight(p,b);if(v<=27||v>=52)continue;let _=this.getBiome(p,b,v),P=0;if(_==="forest"?P=.66:_==="plains"?P=.2:_==="snow"?P=.34:_==="desert"&&(P=.2),P===0||Ei(f,g,u^1911)>P)continue;let T=Ei(f,g,u^20817);_==="desert"?d.push({x:p,z:b,ground:v,type:"cactus",height:1+Math.floor(T*3)}):_==="snow"||v>=47?d.push({x:p,z:b,ground:v,type:"spruce",height:5+Math.floor(T*3)}):d.push({x:p,z:b,ground:v,type:"oak",height:4+Math.floor(T*3)})}return d}collectTreeBlocks(t,e){let i=(r,o,a,l,c=!1)=>{if(o<1||o>=80)return;let h=`${r},${o},${a}`,d=e.get(h);c&&d!==void 0||d!==N.LOG&&e.set(h,l)};if(t.type==="cactus"){for(let r=1;r<=t.height;r++)i(t.x,t.ground+r,t.z,N.CACTUS);return}let n=t.ground+t.height;for(let r=t.ground+1;r<=n;r++)i(t.x,r,t.z,N.LOG);if(t.type==="spruce"){let r=[[1,0,0],[0,1,0],[-1,1,0],[-2,2,0],[-3,2,0],[-4,1,0]];for(let[o,a]of r){let l=n+o;if(!(l<=t.ground))for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++)Math.abs(c)+Math.abs(h)>a+(o<=-3?1:0)||c===0&&h===0&&o<=0||i(t.x+c,l,t.z+h,N.LEAVES,!0)}i(t.x,n+1,t.z,N.LEAVES,!0)}else{let r=[[-2,2,.25],[-1,2,.12],[0,1,.05],[1,1,.45]];for(let[o,a,l]of r){let c=n+o;for(let h=-a;h<=a;h++)for(let d=-a;d<=a;d++)h===0&&d===0&&o<=0||Math.abs(h)===a&&Math.abs(d)===a&&(l>.4||Ei(t.x+h*31+o,t.z+d*17,this.seed)<l)||o===1&&Math.abs(h)+Math.abs(d)>1||i(t.x+h,c,t.z+d,N.LEAVES,!0);o<=0&&i(t.x,c,t.z,N.LOG)}i(t.x,n+1,t.z,N.LEAVES,!0)}}generateChunk(t){let{blocks:e,cx:i,cz:n}=t;e.fill(0);let r=i*16,o=n*16;for(let l=0;l<16;l++)for(let c=0;c<16;c++){let h=r+c,d=o+l,u=this.getHeight(h,d),f=this.getBiome(h,d,u),g=f==="desert"||f==="beach"||f==="ocean"?N.SAND:f==="snow"?N.SNOW:N.GRASS,x=f==="desert"?N.SAND:f==="ocean"||f==="beach"?N.SAND:N.DIRT,m=Math.max(u,26);for(let p=0;p<=m;p++){let b=N.AIR;if(p===0)b=N.BEDROCK;else if(p<=u){let v=u-p;v===0?b=g:f==="desert"?v<=2?b=N.SAND:v<=5?b=N.SANDSTONE:b=this.stoneOrOre(h,p,d):v<=3?b=x:b=this.stoneOrOre(h,p,d)}else p<=26&&(b=N.WATER);e[c+l*16+p*256]=b}if(u>27){let p=Math.min(u-6,78);for(let b=2;b<=p;b++){let v=this.caveNoise.noise3(h*.042,b*.082,d*.042),_=this.caveNoise2.noise3(h*.03+30,b*.06-11,d*.03+70);Math.abs(v)<.075&&Math.abs(_)<.15&&(e[c+l*16+b*256]=N.AIR)}}}let a=this.getTreesForChunk(i,n);for(let l of a){let c=new Map;this.collectTreeBlocks(l,c);for(let[h,d]of c){let[u,f,g]=h.split(",").map(Number),x=u-r,m=g-o;if(x<0||x>=16||m<0||m>=16)continue;let p=x+m*16+f*256;d===N.LEAVES?e[p]===N.AIR&&(e[p]=N.LEAVES):e[p]=d}}}stoneOrOre(t,e,i){return e<46&&this.oreNoise.noise3(t*.11,e*.11,i*.11+17)>.47?N.COAL_ORE:e<30&&this.oreNoise2.noise3(t*.125+40,e*.125,i*.125-20)>.53?N.IRON_ORE:N.STONE}};var _g=[{dir:[1,0,0],type:"side",shade:.74,corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{dir:[-1,0,0],type:"side",shade:.58,corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{dir:[0,1,0],type:"top",shade:1,corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{dir:[0,-1,0],type:"bottom",shade:.42,corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{dir:[0,0,1],type:"side",shade:.66,corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{dir:[0,0,-1],type:"side",shade:.54,corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}],vg=[.32,.54,.77,1],Mg=[[0,1],[1,1],[1,0],[0,0]],oo=.012,wg=.88,qh=new Map;function Sg(s){let t=qh.get(s);if(t)return t;let e=s%an,i=Math.floor(s/an),n=(e+oo)/an,r=(e+1-oo)/an,o=1-(i+oo)/io,a=1-(i+1-oo)/io;return t=[n,r,a,o],qh.set(s,t),t}function ao(){return{pos:[],uv:[],color:[],index:[]}}function Eg(s,t){if(t===0)return!0;let e=Je[t];if(!e)return!0;if(e.occludes)return!1;switch(s.renderType){case"solid":return!0;case"cutout":return t!==s.id;case"glass":return t!==s.id;case"water":return t!==s.id;default:return!0}}function Xh(s,t){let{blocks:e,cx:i,cz:n}=t,r={solid:ao(),glow:ao(),glass:ao(),water:ao()},o=i*16,a=n*16,l=(h,d,u)=>d<0||d>=80?0:h>=0&&h<16&&u>=0&&u<16?e[h+u*16+d*256]:s.getBlock(o+h,d,a+u);for(let h=0;h<80;h++)for(let d=0;d<16;d++)for(let u=0;u<16;u++){let f=e[u+d*16+h*256];if(f===0)continue;let g=Je[f];if(!g)continue;let x=g.renderType;for(let m=0;m<6;m++){let p=_g[m],b=p.dir[0],v=p.dir[1],_=p.dir[2],P=u+b,T=h+v,A=d+_,I=l(P,T,A);if(!Eg(g,I))continue;let S=p.type==="top"?g.top:p.type==="bottom"?g.bottom:g.side;if(S<0)continue;let[M,C,H,O]=Sg(S),W=g.emissive?"glow":x==="glass"?"glass":x==="water"?"water":"solid",$=r[W],V=$.pos.length/3,Q=(x==="solid"||x==="cutout")&&!g.emissive,G=0,it=1;b!==0?(G=1,it=2):v!==0?(G=0,it=2):(G=0,it=1);let rt=[3,3,3,3];for(let ut=0;ut<4;ut++){let Ct=p.corners[ut],Kt=g.emissive?1:p.shade;if(Q){let Et=Ct[G]===1?1:-1,Lt=Ct[it]===1?1:-1,Bt=0,ae=0,Wt=0,ue=0,D=0,Ne=0;G===0?Bt=Et:G===1?ae=Et:Wt=Et,it===0?ue=Lt:it===1?D=Lt:Ne=Lt;let qt=no(l(P+Bt,T+ae,A+Wt))?1:0,Xt=no(l(P+ue,T+D,A+Ne))?1:0,Tt=no(l(P+Bt+ue,T+ae+D,A+Wt+Ne))?1:0,re=qt&&Xt?0:3-(qt+Xt+Tt);rt[ut]=re,Kt*=vg[re]}let Y=u+Ct[0],tt=h+Ct[1],yt=d+Ct[2];x==="water"&&Ct[1]===1&&(tt-=1-wg),$.pos.push(Y,tt,yt);let at=Mg[ut];$.uv.push(at[0]?C:M,at[1]?H:O),$.color.push(Kt,Kt,Kt)}rt[0]+rt[2]>rt[1]+rt[3]?$.index.push(V+1,V+2,V+3,V+1,V+3,V):$.index.push(V,V+1,V+2,V,V+2,V+3)}}let c={};for(let h of["solid","glow","glass","water"]){let d=r[h];if(d.pos.length===0){c[h]=null;continue}let u=new De;u.setAttribute("position",new me(d.pos,3)),u.setAttribute("uv",new me(d.uv,2)),u.setAttribute("color",new me(d.color,3)),u.setIndex(d.index.length>65535?new ns(d.index,1):new is(d.index,1)),u.computeBoundingSphere(),c[h]=u}return c}var Ti=(s,t)=>`${s},${t}`,lo=(s,t,e)=>s+e*16+t*256,Yl=["solid","glow","glass","water"],Yh=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],co=class{constructor(t,e,i,n=6){this.scene=t,this.terrain=e,this.materials=i,this.renderDistance=n,this.chunks=new Map,this.edits=new Map,this.chunkEdits=new Map,this.chunkGroup=new Rt,this.chunkGroup.name="chunks",this.scene.add(this.chunkGroup),this.offsets=this.buildOffsets(n),this.centerCX=null,this.centerCZ=null,this.stats={generated:0,meshed:0,chunks:0}}buildOffsets(t){let e=[];for(let i=-t;i<=t;i++)for(let n=-t;n<=t;n++){let r=Math.hypot(i,n);r<=t+.5&&e.push([i,n,r])}return e.sort((i,n)=>i[2]-n[2]),e}loadEdits(t){if(this.edits.clear(),this.chunkEdits.clear(),!!Array.isArray(t))for(let e of t){if(!Array.isArray(e)||e.length<2)continue;let i=String(e[0]).split(",").map(Number),n=Number(e[1]);if(i.length!==3||i.some(u=>!Number.isFinite(u)))continue;let[r,o,a]=i;if(o<0||o>=80)continue;this.edits.set(`${r},${o},${a}`,n);let l=Math.floor(r/16),c=Math.floor(a/16),h=Ti(l,c),d=this.chunkEdits.get(h);d||(d=new Map,this.chunkEdits.set(h,d)),d.set(lo(r-l*16,o,a-c*16),n)}}exportEdits(){return Array.from(this.edits.entries())}createChunk(t,e){let i=Ti(t,e),n={cx:t,cz:e,key:i,blocks:new Uint8Array(16*16*80),generated:!1,dirty:!0,group:new Rt,meshes:{},lastMeshed:0};return n.group.name=`chunk_${i}`,n.group.position.set(t*16,0,e*16),n.group.matrixAutoUpdate=!1,n.group.updateMatrix(),this.chunkGroup.add(n.group),this.chunks.set(i,n),n}generateChunk(t){if(t.generated)return t;this.terrain.generateChunk(t);let e=this.chunkEdits.get(t.key);if(e)for(let[i,n]of e)i>=0&&i<t.blocks.length&&(t.blocks[i]=n);return t.generated=!0,t.dirty=!0,this.stats.generated++,t}getOrCreateChunk(t,e){let i=this.chunks.get(Ti(t,e));return i?i.generated||this.generateChunk(i):(i=this.createChunk(t,e),this.generateChunk(i)),i}getBlock(t,e,i){if(e<0||e>=80)return 0;let n=Math.floor(t),r=Math.floor(i),o=Math.floor(n/16),a=Math.floor(r/16);return this.getOrCreateChunk(o,a).blocks[lo(n-o*16,e,r-a*16)]}setBlock(t,e,i,n,r=!0){if(e<1||e>=80)return!1;let o=Math.floor(t),a=Math.floor(i),l=Math.floor(o/16),c=Math.floor(a/16),h=this.getOrCreateChunk(l,c),d=o-l*16,u=a-c*16,f=lo(d,e,u);if(h.blocks[f]===n)return!1;if(h.blocks[f]=n,h.dirty=!0,r){this.edits.set(`${o},${e},${a}`,n);let g=this.chunkEdits.get(h.key);g||(g=new Map,this.chunkEdits.set(h.key,g)),g.set(f,n);for(let[x,m]of Yh){let p=x===-1?d===0:x===1?d===15:!0,b=m===-1?u===0:m===1?u===15:!0;if(!p||!b)continue;let v=this.chunks.get(Ti(l+x,c+m));v&&v.generated&&(v.dirty=!0)}}return!0}getBlockLoaded(t,e,i){if(e<0||e>=80)return 0;let n=Math.floor(t),r=Math.floor(i),o=Math.floor(n/16),a=Math.floor(r/16),l=this.chunks.get(Ti(o,a));return!l||!l.generated?0:l.blocks[lo(n-o*16,e,r-a*16)]}neighborsReady(t,e){for(let[i,n]of Yh){let r=this.chunks.get(Ti(t+i,e+n));if(!r||!r.generated)return!1}return!0}rebuildMesh(t){for(let i of Yl){let n=t.meshes[i];n&&(t.group.remove(n),n.geometry&&n.geometry.dispose(),delete t.meshes[i])}let e=Xh(this,t);for(let i of Yl){let n=e[i];if(!n)continue;let r=new Pt(n,this.materials[i]);r.name=`${t.key}_${i}`,r.matrixAutoUpdate=!1,r.updateMatrix(),r.renderOrder=i==="water"?2:i==="glass"?1:0,t.group.add(r),t.meshes[i]=r}t.dirty=!1,t.lastMeshed=performance.now(),this.stats.meshed++}prime(t,e,i=2,n=null){for(let a=-i-1;a<=i+1;a++)for(let l=-i-1;l<=i+1;l++){let c=t+l,h=e+a,d=this.chunks.get(Ti(c,h));d||(d=this.createChunk(c,h)),d.generated||this.generateChunk(d)}let r=(i*2+1)*(i*2+1),o=0;for(let a=-i;a<=i;a++)for(let l=-i;l<=i;l++){let c=this.chunks.get(Ti(t+l,e+a));c&&c.dirty&&this.neighborsReady(c.cx,c.cz)&&this.rebuildMesh(c),o++,n&&n(o,r)}this.centerCX=t,this.centerCZ=e,this.unloadFar(),this.stats.chunks=this.chunks.size}findSafeSpawn(t){let e=new Set([N.LEAVES,N.LOG,N.CACTUS,N.BEDROCK]),i=(n,r)=>{if(!this.getOrCreateChunk(Math.floor(n/16),Math.floor(r/16)).generated)return null;let a=79,l=0;for(;a>=0&&(l=this.getBlockLoaded(n,a,r),!(l!==0&&l!==N.WATER));)a--;if(a<26||a>60||e.has(l))return null;let c=this.getBlock(n,a+1,r),h=this.getBlock(n,a+2,r);if(c!==0&&c!==N.WATER||h!==0&&h!==N.WATER)return null;for(let d=-3;d<=3;d++)for(let u=-3;u<=3;u++){let f=Math.abs(d)<=1&&Math.abs(u)<=1,g=Math.max(Math.abs(d),Math.abs(u)),x=g<=1?4:g===2?6:8;for(let m=1;m<=x;m++){let p=this.getBlock(n+d,a+m,r+u);if(e.has(p)||f&&m<=2&&p!==0&&p!==N.WATER)return null}}return{x:n+.5,y:a+1.001,z:r+.5}};for(let n=0;n<=16;n++)for(let r=-n;r<=n;r++)for(let o=-n;o<=n;o++){if(Math.max(Math.abs(r),Math.abs(o))!==n)continue;let a=i(t.x+r,t.z+o);if(a)return a}return{x:t.x+.5,y:t.h+1.001,z:t.z+.5}}unloadChunk(t){for(let e of Yl){let i=t.meshes[e];i&&(t.group.remove(i),i.geometry&&i.geometry.dispose(),delete t.meshes[e])}this.chunkGroup.remove(t.group),this.chunks.delete(t.key)}unloadFar(){let t=(this.renderDistance+1.5)*(this.renderDistance+1.5);for(let e of Array.from(this.chunks.values())){let i=e.cx-this.centerCX,n=e.cz-this.centerCZ;i*i+n*n>t&&this.unloadChunk(e)}}update(t,e,i=7){let n=Math.floor(t/16),r=Math.floor(e/16);(n!==this.centerCX||r!==this.centerCZ)&&(this.centerCX=n,this.centerCZ=r,this.unloadFar());let o=0;for(let[l,c]of this.offsets){if(o>=2)break;let h=n+l,d=r+c,u=this.chunks.get(Ti(h,d));u?u.generated||(this.generateChunk(u),o++):(u=this.createChunk(h,d),this.generateChunk(u),o++)}let a=performance.now();for(let[l,c]of this.offsets){let h=this.chunks.get(Ti(n+l,r+c));if(!(!h||!h.generated||!h.dirty)&&this.neighborsReady(h.cx,h.cz)&&(this.rebuildMesh(h),performance.now()-a>i))break}this.stats.chunks=this.chunks.size}flushDirty(t=6){let e=0;for(let i of this.chunks.values()){if(e>=t)break;!i.generated||!i.dirty||this.neighborsReady(i.cx,i.cz)&&(this.rebuildMesh(i),e++)}return e}dispose(){for(let t of this.chunks.values())this.unloadChunk(t);this.chunks.clear(),this.edits.clear(),this.chunkEdits.clear(),this.chunkGroup.parent&&this.chunkGroup.parent.remove(this.chunkGroup)}};function uo(s,t,e,i,n){let r=Math.floor(t.x),o=Math.floor(t.y),a=Math.floor(t.z),l=e.x>0?1:e.x<0?-1:0,c=e.y>0?1:e.y<0?-1:0,h=e.z>0?1:e.z<0?-1:0,d=l!==0?Math.abs(1/e.x):1/0,u=c!==0?Math.abs(1/e.y):1/0,f=h!==0?Math.abs(1/e.z):1/0,g=l>0?(r+1-t.x)*d:l<0?(t.x-r)*d:1/0,x=c>0?(o+1-t.y)*u:c<0?(t.y-o)*u:1/0,m=h>0?(a+1-t.z)*f:h<0?(t.z-a)*f:1/0,p=0,b=0,v=0,_=0;for(let P=0;P<256;P++){let T=s.getBlock(r,o,a);if(T!==0&&n(T))return{x:r,y:o,z:a,id:T,nx:p,ny:b,nz:v,px:r+p,py:o+b,pz:a+v,distance:_};if(g<=x&&g<=m){if(_=g,_>i)break;r+=l,g+=d,p=-l,b=0,v=0}else if(x<=m){if(_=x,_>i)break;o+=c,x+=u,p=0,b=-c,v=0}else{if(_=m,_>i)break;a+=h,m+=f,p=0,b=0,v=-h}}return null}function $h(s){let t=new on(s);t.colorSpace=_e,t.magFilter=Ee,t.minFilter=Ee,t.generateMipmaps=!1,t.wrapS=wi,t.wrapT=wi,t.name="voxel-atlas";let e={map:t,vertexColors:!0,fog:!0},i=new Qt({...e,alphaTest:.5}),n=new Qt({...e,alphaTest:.5}),r=new Qt({...e,transparent:!0,opacity:1,alphaTest:.02,depthWrite:!0}),o=new Qt({...e,transparent:!0,opacity:.78,depthWrite:!1,side:Le});return i.name="voxel-solid",n.name="voxel-glow",r.name="voxel-glass",o.name="voxel-water",{texture:t,solid:i,glow:n,glass:r,water:o}}var Tg=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ag=`
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSunsetColor;
  uniform float uSunsetAmount;
  uniform float uBloodMoon;
  varying vec3 vDir;

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;

    float up = smoothstep(0.0, 0.62, h);
    vec3 col = mix(uHorizonColor, uTopColor, up);
    float down = smoothstep(0.0, -0.5, h);
    col = mix(col, uBottomColor, down * 0.85);

    // \u65E5\u51FA/\u65E5\u843D\u65F6\u5730\u5E73\u7EBF\u9644\u8FD1\u7684\u6696\u8272\u5149\u5E26
    vec2 dh = normalize(dir.xz + vec2(0.0001));
    vec2 sh = normalize(uSunDir.xz + vec2(0.0001));
    float az = max(dot(dh, sh), 0.0);
    float band = pow(1.0 - clamp(abs(h), 0.0, 1.0), 5.0);
    col = mix(col, uSunsetColor, band * pow(az, 2.2) * uSunsetAmount);

    // \u592A\u9633\uFF1A\u6E05\u6670\u7684\u65B9\u5F62\u611F\u5706\u76D8 + \u5149\u6655
    float sd = dot(dir, uSunDir);
    float sunDisc = smoothstep(0.99912, 0.99955, sd);
    float sunGlow = pow(max(sd, 0.0), 64.0) * 0.32 + pow(max(sd, 0.0), 9.0) * 0.07;
    col += uSunColor * (sunDisc * 1.7 + sunGlow);

    // \u6708\u4EAE
    vec3 moonDir = -uSunDir;
    float md = dot(dir, moonDir);
    float moonDisc = smoothstep(0.99912, 0.99955, md);
    float moonNight = 1.0 - smoothstep(-0.08, 0.18, uSunDir.y);
    vec3 moonCol = mix(vec3(0.86, 0.92, 1.0), vec3(1.0, 0.24, 0.18), uBloodMoon);
    // \u6708\u9762\u6DE1\u6DE1\u7684\u9634\u5F71\u7EB9\u7406
    float crater = 0.82 + 0.18 * smoothstep(-0.3, 0.5, sin(dir.x * 90.0) * sin(dir.y * 110.0));
    col = mix(col, moonCol * crater * (1.0 + uBloodMoon * 0.25), moonDisc * moonNight);
    vec3 moonGlow = mix(vec3(0.45, 0.58, 0.9), vec3(1.0, 0.22, 0.14), uBloodMoon);
    col += moonGlow * pow(max(md, 0.0), 140.0) * (0.22 + uBloodMoon * 0.28) * moonNight;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`,le={dayTop:new st("#2a78e0"),dayHorizon:new st("#a4d8ff"),dayBottom:new st("#76abda"),nightTop:new st("#040817"),nightHorizon:new st("#17284c"),nightBottom:new st("#08122a"),sunsetHorizon:new st("#ff9d63"),sunsetTop:new st("#7a6bd0"),daySun:new st("#fff6da"),sunsetSun:new st("#ffb265"),nightTint:new st("#5d70b4"),white:new st("#ffffff"),cloudDay:new st("#ffffff"),cloudNight:new st("#3c4c7c"),bloodTop:new st("#26060f"),bloodHorizon:new st("#8a1b22"),bloodBottom:new st("#22060b"),bloodCloud:new st("#4a0c15"),bloodTint:new st("#ff9a8c"),bloodSun:new st("#ff604c")},fo=class{constructor(t,e,i=6){this.scene=t,this.camera=e,this.renderDistance=i,this.elapsed=0,this.bloodMoon=0,this.bloodMoonTarget=0,this.fog=new Dr(10803455,i*16*.58,i*16*.98),t.fog=this.fog,this.uniforms={uTopColor:{value:le.dayTop.clone()},uHorizonColor:{value:le.dayHorizon.clone()},uBottomColor:{value:le.dayBottom.clone()},uSunDir:{value:new R(0,1,0)},uSunColor:{value:le.daySun.clone()},uSunsetColor:{value:le.sunsetHorizon.clone()},uSunsetAmount:{value:0},uBloodMoon:{value:0}};let n=new Wr(480,32,20),r=new ai({uniforms:this.uniforms,vertexShader:Tg,fragmentShader:Ag,side:Fe,depthWrite:!1,depthTest:!1,fog:!1});this.skyMesh=new Pt(n,r),this.skyMesh.name="sky",this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-1e3,t.add(this.skyMesh),this.starMaterial=new Ps({size:2.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.stars=new zr(this.createStars(),this.starMaterial),this.stars.name="stars",this.stars.frustumCulled=!1,this.stars.renderOrder=-900,t.add(this.stars),this.cloudCanvas=Vh(),this.cloudTexture=new on(this.cloudCanvas),this.cloudTexture.colorSpace=_e,this.cloudTexture.wrapS=Qn,this.cloudTexture.wrapT=Qn,this.cloudTexture.repeat.set(5,5),this.cloudTexture.minFilter=Ui,this.cloudTexture.magFilter=oi,this.cloudTexture.generateMipmaps=!0,this.cloudMaterial=new Qt({map:this.cloudTexture,transparent:!0,opacity:.82,depthWrite:!1,side:Le,fog:!0});let o=new rs(720,720);this.clouds=new Pt(o,this.cloudMaterial),this.clouds.name="clouds",this.clouds.rotation.x=Math.PI/2,this.clouds.position.y=102,this.clouds.frustumCulled=!1,this.clouds.renderOrder=3,t.add(this.clouds),this.sunDir=new R(0,1,0),this.daylight=1,this.sunsetAmount=0,this._tmpTop=new st,this._tmpHorizon=new st,this._tmpBottom=new st,this._tmpSun=new st,this._tmpTint=new st}createStars(){let t=bi(987654321),e=520,i=new Float32Array(e*3),n=new Float32Array(e*3);for(let o=0;o<e;o++){let a=t(),l=t(),c=a*Math.PI*2,h=.03+l*l*.97,d=Math.sqrt(Math.max(0,1-h*h)),u=440;i[o*3]=Math.cos(c)*d*u,i[o*3+1]=h*u,i[o*3+2]=Math.sin(c)*d*u;let f=t(),g=.55+t()*.45;n[o*3]=g*(f>.7?1:.85),n[o*3+1]=g*.92,n[o*3+2]=g*(f>.7?.8:1)}let r=new De;return r.setAttribute("position",new ze(i,3)),r.setAttribute("color",new ze(n,3)),r}setBloodMoon(t){this.bloodMoonTarget=t?1:0}update(t,e,i,n){this.elapsed+=t;let r=n||this.camera,o=(e-.25)*Math.PI*2;this.sunDir.set(Math.cos(o)*.78,Math.sin(o),.42).normalize();let a=this.sunDir.y,l=te((a+.12)/.34,0,1);this.daylight=l*l*(3-2*l);let c=1-te((Math.abs(a)-.02)/.3,0,1);this.sunsetAmount=c*c*(3-2*c);let h=this.daylight,d=this._tmpTop.copy(le.nightTop).lerp(le.dayTop,h).lerp(le.sunsetTop,this.sunsetAmount*.22),u=this._tmpHorizon.copy(le.nightHorizon).lerp(le.dayHorizon,h).lerp(le.sunsetHorizon,this.sunsetAmount*.68),f=this._tmpBottom.copy(le.nightBottom).lerp(le.dayBottom,h).lerp(le.sunsetHorizon,this.sunsetAmount*.35),g=this._tmpSun.copy(le.sunsetSun).lerp(le.daySun,te((a-.02)/.35,0,1));t>0&&(this.bloodMoon+=(this.bloodMoonTarget-this.bloodMoon)*(1-Math.exp(-2.2*t)));let x=this.bloodMoon;if(x>.001&&(d.lerp(le.bloodTop,x*.92),u.lerp(le.bloodHorizon,x*.92),f.lerp(le.bloodBottom,x*.9),g.lerp(le.bloodSun,x)),this.uniforms.uTopColor.value.copy(d),this.uniforms.uHorizonColor.value.copy(u),this.uniforms.uBottomColor.value.copy(f),this.uniforms.uSunDir.value.copy(this.sunDir),this.uniforms.uSunColor.value.copy(g),this.uniforms.uSunsetAmount.value=this.sunsetAmount*(1-x*.8),this.uniforms.uBloodMoon.value=x,this.skyMesh.position.copy(r.position),this.stars.position.copy(r.position),this.clouds.position.x=r.position.x,this.clouds.position.z=r.position.z,this.cloudTexture.offset.x=this.elapsed*.0032%1,this.cloudTexture.offset.y=this.elapsed*.0011%1,this.starMaterial.opacity=(1-h)*.95*(1-x*.9),this.cloudMaterial.color.copy(le.cloudNight).lerp(le.cloudDay,h).lerp(le.sunsetHorizon,this.sunsetAmount*.35),x>.001&&this.cloudMaterial.color.lerp(le.bloodCloud,x*.88),this.cloudMaterial.opacity=.78,this.fog.color.copy(u).lerp(d,.1),this.fog.near=this.renderDistance*16*.68,this.fog.far=this.renderDistance*16*1.02,i){let m=this._tmpTint.copy(le.nightTint).lerp(le.white,h);x>.001&&m.lerp(le.bloodTint,x*.85),i.solid.color.copy(m),i.glass.color.copy(m),i.water.color.copy(m)}}};var ds=180,po=class{constructor(t,e){this.scene=t,this.atlasInfo=e,this.rng=bi(424242),this._color=new st,this._dummy=new Te;let i=new Ut(1.006,1.006,1.006),n=new Vr(i);i.dispose(),this.outlineMat=new Is({color:725536,transparent:!0,opacity:.9}),this.outline=new Fr(n,this.outlineMat),this.outline.name="target-outline",this.outline.visible=!1,this.outline.renderOrder=4,t.add(this.outline),this.crackCanvases=Hh(),this.crackTextures=this.crackCanvases.map(a=>{let l=new on(a);return l.magFilter=Ee,l.minFilter=Ee,l.generateMipmaps=!1,l.colorSpace=_e,l}),this.crackMaterials=this.crackTextures.map(a=>new Qt({map:a,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.crackMesh=new Pt(new Ut(1.01,1.01,1.01),this.crackMaterials[0]),this.crackMesh.name="crack-overlay",this.crackMesh.visible=!1,this.crackMesh.renderOrder=5,t.add(this.crackMesh);let r=new Ut(1,1,1),o=new Qt({color:16777215,fog:!0});this.particlesMesh=new Ur(r,o,ds),this.particlesMesh.name="break-particles",this.particlesMesh.instanceMatrix.setUsage(Ih),this.particlesMesh.frustumCulled=!1,this._initParticles(),t.add(this.particlesMesh)}_initParticles(){this.particles=[],this._dummy.scale.set(0,0,0),this._dummy.position.set(0,0,0),this._dummy.rotation.set(0,0,0),this._dummy.updateMatrix();let t=new st(1,1,1);for(let e=0;e<ds;e++)this.particles.push({active:!1,pos:new R,vel:new R,rot:new He,rotVel:new R,size:.1,life:0,maxLife:1,gravity:20}),this.particlesMesh.setMatrixAt(e,this._dummy.matrix),this.particlesMesh.setColorAt(e,t);this.particlesMesh.instanceMatrix.needsUpdate=!0,this.particlesMesh.instanceColor&&(this.particlesMesh.instanceColor.needsUpdate=!0)}_getTileColor(t){let e=Je[t];if(!e)return[200,200,200];let i=Sn[e.side]||"stone";return this.atlasInfo.avgColors[i]||[200,200,200]}spawnBreak(t,e,i,n,r=14){let[o,a,l]=this._getTileColor(n),c=Je[n],h=0;for(let d=0;d<ds&&h<r;d++){let u=this.particles[d];if(u.active)continue;let f=.88+this.rng()*.24;this._color.setRGB(Math.min(1,o/255*f),Math.min(1,a/255*f),Math.min(1,l/255*f),_e),this.particlesMesh.setColorAt(d,this._color),u.active=!0,u.pos.set(t+.5+(this.rng()-.5)*.7,e+.5+(this.rng()-.5)*.7,i+.5+(this.rng()-.5)*.7),u.vel.set((this.rng()-.5)*3.4,1.3+this.rng()*3.2,(this.rng()-.5)*3.4),u.rot.set(this.rng()*6.28,this.rng()*6.28,this.rng()*6.28),u.rotVel.set((this.rng()-.5)*9,(this.rng()-.5)*9,(this.rng()-.5)*9),u.size=.09+this.rng()*.11,u.life=.45+this.rng()*.45,u.maxLife=u.life,u.gravity=c&&c.sound==="grass"?14:22,h++}h>0&&this.particlesMesh.instanceColor&&(this.particlesMesh.instanceColor.needsUpdate=!0)}spawnDust(t,e,i,n){let[r,o,a]=this._getTileColor(n),l=0;for(let c=0;c<ds&&l<6;c++){let h=this.particles[c];h.active||(this._color.setRGB(r/255,o/255,a/255,_e),this.particlesMesh.setColorAt(c,this._color),h.active=!0,h.pos.set(t+.15+this.rng()*.7,e+1,i+.15+this.rng()*.7),h.vel.set((this.rng()-.5)*1.6,.6+this.rng()*1.2,(this.rng()-.5)*1.6),h.rot.set(0,0,0),h.rotVel.set(0,0,0),h.size=.06+this.rng()*.05,h.life=.3+this.rng()*.2,h.maxLife=h.life,h.gravity=10,l++)}l>0&&this.particlesMesh.instanceColor&&(this.particlesMesh.instanceColor.needsUpdate=!0)}setTarget(t){if(!t){this.outline.visible=!1;return}this.outline.visible=!0,this.outline.position.set(t.x+.5,t.y+.5,t.z+.5)}setMining(t,e){if(!t||e<=.015){this.crackMesh.visible=!1;return}let i=Math.min(3,Math.floor(e*4));this.crackMesh.material=this.crackMaterials[i],this.crackMesh.position.set(t.x+.5,t.y+.5,t.z+.5),this.crackMesh.visible=!0}update(t){if(this.outline.visible){let n=.84+Math.sin(performance.now()*.006)*.1;this.outlineMat.opacity=n}let e=!1,i=this._dummy;for(let n=0;n<ds;n++){let r=this.particles[n];if(!r.active)continue;if(e=!0,r.life-=t,r.life<=0){r.active=!1,i.position.set(0,-1e3,0),i.scale.set(0,0,0),i.rotation.set(0,0,0),i.updateMatrix(),this.particlesMesh.setMatrixAt(n,i.matrix);continue}r.vel.y-=r.gravity*t,r.pos.addScaledVector(r.vel,t),r.rot.x+=r.rotVel.x*t,r.rot.y+=r.rotVel.y*t,r.rot.z+=r.rotVel.z*t;let o=r.life/r.maxLife,a=r.size*Math.min(1,o*2.2);i.position.copy(r.pos),i.rotation.copy(r.rot),i.scale.set(a,a,a),i.updateMatrix(),this.particlesMesh.setMatrixAt(n,i.matrix)}e&&(this.particlesMesh.instanceMatrix.needsUpdate=!0)}reset(){this.outline.visible=!1,this.crackMesh.visible=!1;for(let t=0;t<ds;t++){let e=this.particles[t];e.active&&(e.active=!1,this._dummy.position.set(0,-1e3,0),this._dummy.scale.set(0,0,0),this._dummy.rotation.set(0,0,0),this._dummy.updateMatrix(),this.particlesMesh.setMatrixAt(t,this._dummy.matrix))}this.particlesMesh.instanceMatrix.needsUpdate=!0}};var mo=64,Rg=[32,3],Zh=[60,17],$l=[32,31],Kh=[4,17],Cg=[4,45],Ig=[60,45],Jh=[32,59];function jh(s,t){s.beginPath(),s.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)s.lineTo(t[e][0],t[e][1]);s.closePath()}function Zl(s,t,e,i,n){let[r,o,a,l,c,h]=e;s.save(),jh(s,i),s.clip(),s.imageSmoothingEnabled=!1,s.setTransform(r,o,a,l,c,h),s.drawImage(t,0,0,16,16),s.restore(),n>0&&(s.save(),jh(s,i),s.clip(),s.globalCompositeOperation="source-atop",s.fillStyle=`rgba(8,12,26,${n})`,s.fillRect(0,0,mo,mo),s.restore())}function Qh(s){let t={};for(let i of Gh){let n=Je[i],r=document.createElement("canvas");r.width=mo,r.height=mo;let o=r.getContext("2d");o.imageSmoothingEnabled=!1;let a=s.tiles[Sn[n.top]],l=s.tiles[Sn[n.side]];Zl(o,a,[1.75,14/16,-1.75,14/16,32,3],[Rg,Zh,$l,Kh],0),Zl(o,l,[1.75,14/16,0,28/16,4,17],[Kh,$l,Jh,Cg],.12),Zl(o,l,[1.75,-14/16,0,28/16,32,31],[$l,Zh,Ig,Jh],.28),t[i]=r.toDataURL("image/png")}return t}var td="M1 0h3v1h-3z M5 0h3v1h-3z M0 1h9v2h-9z M1 3h7v1h-7z M2 4h5v1h-5z M3 5h3v1h-3z M4 6h1v1h-1z",Pg=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],kt=s=>document.getElementById(s),ed=s=>{let t=Math.max(0,Math.ceil(s));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},go=class{constructor(t){this.icons=t,this.el={root:kt("hud"),hearts:kt("hearts"),bubbles:kt("bubbles"),locationChip:kt("location-chip"),biomeDot:kt("biome-dot"),biomeName:kt("biome-name"),phaseName:kt("phase-name"),clockText:kt("clock-text"),toast:kt("toast"),miningWrap:kt("mining-wrap"),miningLabel:kt("mining-label"),miningFill:kt("mining-fill"),targetName:kt("target-name"),interactPrompt:kt("interact-prompt"),interactText:kt("interact-text"),crosshair:document.querySelector(".crosshair"),coordX:kt("coord-x"),coordY:kt("coord-y"),coordZ:kt("coord-z"),facing:kt("facing-text"),chunk:kt("chunk-text"),fps:kt("fps-text"),chunks:kt("chunks-text"),modeChip:kt("mode-chip"),itemName:kt("item-name"),hotbar:kt("hotbar"),underwater:kt("underwater-overlay"),damage:kt("damage-overlay"),blood:kt("blood-overlay"),vignette:kt("vignette"),eventChip:kt("event-chip"),eventChipText:kt("event-chip-text"),trackerTitle:kt("tracker-title"),trackerProgress:kt("tracker-progress"),trackerDesc:kt("tracker-desc"),trackerFill:kt("tracker-fill"),trackerHint:kt("tracker-hint"),trackerChips:kt("tracker-chips"),poiArrow:kt("poi-arrow"),poiText:kt("poi-text"),poiCompass:document.querySelector(".poi-compass"),mobCard:kt("mob-card"),mobName:kt("mob-name"),mobRole:kt("mob-role"),mobHp:kt("mob-hp"),mobFill:kt("mob-fill"),mobTip:kt("mob-tip"),toolChips:Array.from(document.querySelectorAll(".tool-chip"))},this.hotbarSlots=[],this.lastHearts=-1,this.lastBubblesKey="",this.lastProgressKey="",this.lastTarget="",this.lastMobKey="",this.lastEventKey="",this.lastTrackerKey="",this.lastCompassKey="",this.lastPromptKey="",this.lastTool="",this.lastCrosshairMob=!1,this._toastTimer=null,this._itemTimer=null,this._cache={},this._buildHearts(),this._buildBubbles(),this._buildHotbar()}_buildHearts(){let t=Ht.maxHealth/2,e="";for(let i=0;i<t;i++)e+=`<span class="heart empty" data-index="${i}">
        <svg viewBox="0 0 9 7" class="heart-base" shape-rendering="crispEdges" aria-hidden="true"><path d="${td}"/></svg>
        <span class="heart-fill-wrap"><svg viewBox="0 0 9 7" class="heart-fill" shape-rendering="crispEdges" aria-hidden="true"><path d="${td}"/></svg></span>
      </span>`;this.el.hearts.innerHTML=e,this.heartEls=Array.from(this.el.hearts.querySelectorAll(".heart"))}_buildBubbles(){let t="";for(let e=0;e<10;e++)t+='<span class="bubble"></span>';this.el.bubbles.innerHTML=t,this.bubbleEls=Array.from(this.el.bubbles.querySelectorAll(".bubble"))}_buildHotbar(){let t="";for(let e=0;e<yi;e++)t+=`<div class="hotbar-slot" data-slot="${e}">
        <span class="slot-key">${e+1}</span>
        <img class="slot-icon" alt="" draggable="false"/>
        <span class="slot-count"></span>
      </div>`;this.el.hotbar.innerHTML=t,this.hotbarSlots=Array.from(this.el.hotbar.querySelectorAll(".hotbar-slot")).map(e=>({el:e,icon:e.querySelector(".slot-icon"),count:e.querySelector(".slot-count")}))}invalidate(){this.lastHearts=-1,this.lastBubblesKey="",this.lastProgressKey="",this.lastTarget=null,this.lastMobKey="",this.lastEventKey="",this.lastTrackerKey="",this.lastCompassKey="",this.lastPromptKey="",this.lastTool="",this._cache={}}show(){this.el.root.classList.remove("hidden")}hide(){this.el.root.classList.add("hidden")}renderHotbar(t){for(let e=0;e<this.hotbarSlots.length;e++){let i=this.hotbarSlots[e],n=t.hotbar[e];if(i.el.classList.toggle("selected",e===t.selected),n){let r=this.icons[n.id];i.icon.getAttribute("src")!==r&&(i.icon.src=r),i.icon.style.visibility="visible",i.count.textContent=String(n.count)}else i.icon.style.visibility="hidden",i.count.textContent=""}}updateHearts(t){if(t!==this.lastHearts){this.lastHearts=t;for(let e=0;e<this.heartEls.length;e++){let i=Math.max(0,Math.min(2,t-e*2))/2,n=this.heartEls[e];n.classList.toggle("full",i>=1),n.classList.toggle("half",i>0&&i<1),n.classList.toggle("empty",i<=0),n.querySelector(".heart-fill-wrap").style.width=`${i*100}%`}}}updateBubbles(t,e,i){let n=i||t<e-.05,r=Math.max(0,Math.min(10,Math.ceil(t/e*10-.001))),o=`${n}|${r}`;if(o!==this.lastBubblesKey){this.lastBubblesKey=o,this.el.bubbles.classList.toggle("visible",n);for(let a=0;a<this.bubbleEls.length;a++)this.bubbleEls[a].classList.toggle("lost",a>=r)}}updateLocation({biomeName:t,biomeColor:e,phase:i,clock:n}){this._cache.biomeName!==t&&(this._cache.biomeName=t,this.el.biomeName.textContent=t,this.el.biomeDot.style.background=e),this._cache.phase!==i&&(this._cache.phase=i,this.el.phaseName.textContent=i),this._cache.clock!==n&&(this._cache.clock=n,this.el.clockText.textContent=n)}updateDebug({x:t,y:e,z:i,yaw:n,fps:r,chunkX:o,chunkZ:a,chunks:l,mode:c}){let h=(g,x,m)=>{this._cache[g]!==x&&(this._cache[g]=x,m.textContent=x)};h("cx",(t>=0?" ":"")+t.toFixed(1),this.el.coordX),h("cy",(e>=0?" ":"")+e.toFixed(1),this.el.coordY),h("cz",(i>=0?" ":"")+i.toFixed(1),this.el.coordZ);let d=(-n*180/Math.PI%360+360)%360,u=Pg[Math.round(d/45)%8];h("facing",`${u} \xB7 ${Math.round(d)}\xB0`,this.el.facing),h("chunk",`${o}, ${a}`,this.el.chunk),h("fps",`${r} FPS`,this.el.fps),h("chunks",`${l} \u533A\u5757`,this.el.chunks),h("mode",c,this.el.modeChip);let f=this.el.modeChip;f.classList.toggle("fly",c==="\u98DE\u884C"),f.classList.toggle("swim",c==="\u6E38\u6CF3"),f.classList.toggle("sprint",c==="\u75BE\u8DD1")}setProgress(t,e,i=0,n="mine"){let r=t?Math.max(1,Math.min(100,Math.floor(i*100))):0,o=r>0?`${n}|${e}|${r}`:"";if(o!==this.lastProgressKey){if(this.lastProgressKey=o,this.el.miningFill.classList.toggle("bow",n==="bow"),r<=0){this.el.miningWrap.classList.remove("active");return}this.el.miningWrap.classList.add("active"),this.el.miningFill.style.width=`${r}%`,this.el.miningLabel.textContent=`${e} ${r}%`}}setMining(t,e=0){this.setProgress(t,"\u6316\u6398\u4E2D",e,"mine")}setBowCharge(t,e=0){this.setProgress(t,"\u84C4\u529B\u4E2D",e,"bow")}setTargetName(t){t!==this.lastTarget&&(this.lastTarget=t,t?(this.el.targetName.textContent=t,this.el.targetName.classList.add("visible")):this.el.targetName.classList.remove("visible"))}flashLabel(t,e){if(clearTimeout(this._itemTimer),!t){this.el.itemName.classList.remove("show");return}this.el.itemName.innerHTML=`<b>${t}</b><span>${e||""}</span>`,this.el.itemName.classList.add("show"),this._itemTimer=setTimeout(()=>this.el.itemName.classList.remove("show"),1700)}setItemName(t){if(!t){clearTimeout(this._itemTimer),this.el.itemName.classList.remove("show");return}let e=ke(t);this.flashLabel(e.name,e.en)}updateEventChip(t){let e=t?`${t.type}|${t.name}|${t.timed?ed(t.remaining):"live"}|${t.timed}`:"";if(e===this.lastEventKey)return;this.lastEventKey=e;let i=this.el.eventChip;if(!t){i.classList.add("hidden");return}i.classList.remove("hidden","starfall","bloodmoon","boss"),i.classList.add(t.type),this.el.eventChipText.textContent=t.timed?`${t.name} ${ed(t.remaining)}`:t.name}updateTracker(t){let e=JSON.stringify([t.title,t.desc,t.progressText,t.pct,t.hint,t.ready,t.chips]);e!==this.lastTrackerKey&&(this.lastTrackerKey=e,this.el.trackerTitle.textContent=t.title,this.el.trackerProgress.textContent=t.progressText,this.el.trackerDesc.textContent=t.desc,this.el.trackerFill.style.width=`${Math.max(0,Math.min(100,t.pct))}%`,this.el.trackerHint.textContent=t.hint,this.el.trackerHint.classList.toggle("ready",!!t.ready),this.el.trackerChips.innerHTML=(t.chips||[]).map(i=>`<span class="res-chip"><i style="background:${i.color}"></i>${i.name}<b class="mono">${i.value}</b></span>`).join(""))}updateCompass(t){if(!t){this.lastCompassKey!=="hidden"&&(this.lastCompassKey="hidden",this.el.poiCompass.classList.add("hidden"));return}let e=`${t.text}|${Math.round(t.angle*57.3)}|${t.color}`;e!==this.lastCompassKey&&(this.lastCompassKey=e,this.el.poiCompass.classList.remove("hidden"),this.el.poiText.textContent=t.text,this.el.poiArrow.style.transform=`rotate(${t.angle}rad)`,this.el.poiArrow.style.setProperty("--pc",t.color))}setInteractPrompt(t){let e=t?`${t.text}|${t.ready?1:0}`:"";if(e===this.lastPromptKey)return;this.lastPromptKey=e;let i=this.el.interactPrompt;if(!t){i.classList.remove("visible","ready");return}this.el.interactText.textContent=t.text,i.classList.add("visible"),i.classList.toggle("ready",!!t.ready)}updateMobCard(t){let e=t?`${t.key}|${t.name}|${t.role}|${t.hp}|${t.tip}`:"";if(e===this.lastMobKey)return;this.lastMobKey=e;let i=this.el.mobCard;if(!t){i.classList.remove("visible","boss"),this.setCrosshairOnMob(!1);return}i.classList.add("visible"),i.classList.toggle("boss",!!t.boss),this.el.mobName.textContent=t.name,this.el.mobRole.textContent=t.role,this.el.mobHp.textContent=`${Math.max(0,Math.round(t.hp))} / ${Math.round(t.maxHp)}`,this.el.mobFill.style.width=`${Math.max(0,Math.min(100,t.hp/Math.max(1,t.maxHp)*100))}%`,this.el.mobTip.textContent=t.tip||"\u5DE6\u952E\u653B\u51FB \xB7 Q \u5207\u6362\u94C1\u5251 / \u730E\u5F13",this.setCrosshairOnMob(!0)}setCrosshairOnMob(t){t!==this.lastCrosshairMob&&(this.lastCrosshairMob=t,this.el.crosshair.classList.toggle("on-mob",t))}updateTool(t){if(t!==this.lastTool){this.lastTool=t;for(let e of this.el.toolChips)e.classList.toggle("active",e.dataset.tool===t)}}setToast(t,e=1800){clearTimeout(this._toastTimer);let i=this.el.toast;i.textContent=t,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),this._toastTimer=setTimeout(()=>i.classList.remove("show"),e)}flashSaved(){this.setToast("\u8FDB\u5EA6\u5DF2\u4FDD\u5B58",1400)}setEffects({underwater:t=!1,damage:e=0,lowHealth:i=!1,bloodMoon:n=!1}){this.el.underwater.classList.toggle("active",t),this.el.damage.style.opacity=String(Math.max(0,Math.min(1,e))),this.el.vignette.classList.toggle("low-health",i),this.el.blood.classList.toggle("active",n)}};var En=s=>document.getElementById(s),xo=class{constructor(t){this.icons=t,this.el={root:En("inventory-screen"),storage:En("inv-storage"),hotbar:En("inv-hotbar"),heldIcon:En("inv-held-icon"),heldName:En("inv-held-name"),heldCount:En("inv-held-count"),closeBtn:En("btn-close-inv")},this.inv=null,this.callbacks={},this.el.storage.addEventListener("click",e=>{let i=e.target.closest("[data-index]");i&&this.callbacks.onStorageClick?.(Number(i.dataset.index))}),this.el.hotbar.addEventListener("click",e=>{let i=e.target.closest("[data-index]");i&&this.callbacks.onHotbarClick?.(Number(i.dataset.index))}),this.el.closeBtn.addEventListener("click",()=>this.callbacks.onClose?.())}open(t,e){this.inv=t,this.callbacks=e||{},this.render(),this.el.root.classList.remove("hidden")}close(){this.el.root.classList.add("hidden")}_slotHtml(t,e){let{dataIndex:i,selected:n,keyLabel:r,hotbar:o}=e,a=["inv-slot"];n&&a.push("selected"),o&&a.push("is-hotbar"),t||a.push("empty-slot");let l=`<span class="inv-key">${r}</span>`;if(t){let h=ke(t.id);l+=`<img class="inv-icon" src="${this.icons[t.id]||""}" alt="${h.name}" draggable="false"/>`,l+=`<span class="inv-count">${t.count}</span>`}let c=t?`${ke(t.id).name} \xB7 \u6570\u91CF ${t.count}${o?" \xB7 \u70B9\u51FB\u5207\u6362\u5230\u8BE5\u680F\u4F4D":" \xB7 \u70B9\u51FB\u4E0E\u624B\u6301\u680F\u4EA4\u6362"}`:o?"\u7A7A\u5FEB\u6377\u680F\u4F4D":"\u7A7A\u50A8\u7269\u683C";return`<button type="button" class="${a.join(" ")}" data-index="${i}" title="${c}">${l}</button>`}render(){let t=this.inv;if(!t)return;let e="";for(let n=0;n<wn;n++)e+=this._slotHtml(t.storage[n],{dataIndex:n,selected:!1,keyLabel:"",hotbar:!1});this.el.storage.innerHTML=e,e="";for(let n=0;n<yi;n++)e+=this._slotHtml(t.hotbar[n],{dataIndex:n,selected:n===t.selected,keyLabel:String(n+1),hotbar:!0});this.el.hotbar.innerHTML=e;let i=t.getSelected();if(i){let n=ke(i.id);this.el.heldIcon.innerHTML=`<img src="${this.icons[i.id]||""}" alt="${n.name}" draggable="false"/>`,this.el.heldName.textContent=n.name,this.el.heldCount.textContent=`\xD7 ${i.count}`}else this.el.heldIcon.innerHTML='<span class="held-empty">\u7A7A</span>',this.el.heldName.textContent="\u7A7A\u624B",this.el.heldCount.textContent="\u4ECE\u4E0A\u65B9\u70B9\u51FB\u7269\u54C1\u88C5\u5165"}};var je={mossFiber:{name:"\u82D4\u85D3\u7EA4\u7EF4",color:"#8fe667",desc:"\u82D4\u56E2\u602A\u8EAB\u4E0A\u7684\u67D4\u8F6F\u7EA4\u7EF4\uFF0C\u53EF\u7528\u4E8E\u8425\u5730\u5151\u6362\u3002"},rockCore:{name:"\u5CA9\u6838",color:"#c3ccd8",desc:"\u5CA9\u7532\u866B\u80CC\u7532\u6DF1\u5904\u7684\u575A\u786C\u6838\u5FC3\u3002"},shadowCrystal:{name:"\u6697\u5F71\u7ED3\u6676",color:"#b493ff",desc:"\u591C\u884C\u91CE\u602A\u6D88\u6563\u540E\u7559\u4E0B\u7684\u7ED3\u6676\u788E\u7247\u3002"},swiftClaw:{name:"\u8FC5\u5F71\u722A",color:"#7ee0ff",desc:"\u8FC5\u5F71\u72FC\u7684\u950B\u5229\u722A\u5203\uFF0C\u8F7B\u800C\u575A\u97E7\u3002"},emberCore:{name:"\u7130\u82AF",color:"#ffab5c",desc:"\u7130\u82AF\u82B1\u4F53\u5185\u8DF3\u52A8\u7684\u70BD\u70ED\u706B\u79CD\u3002"},glimmerGel:{name:"\u5E7D\u5149\u51DD\u80F6",color:"#69f0e2",desc:"\u6E0A\u5149\u9CD0\u4F53\u8868\u51DD\u7ED3\u7684\u53D1\u5149\u51DD\u80F6\u3002"},starDust:{name:"\u661F\u5C18",color:"#9cd8ff",desc:"\u661F\u9668\u6676\u7C07\u4E2D\u5C01\u5B58\u7684\u661F\u8F89\uFF0C\u8425\u5730\u8865\u7ED9\u7684\u4E3B\u8981\u8D27\u5E01\u3002"},ancientCore:{name:"\u8FDC\u53E4\u6838\u5FC3",color:"#ffd166",desc:"\u8FDC\u53E4\u77F3\u50CF\u505C\u6B62\u8FD0\u8F6C\u540E\u7559\u4E0B\u7684\u6838\u5FC3\uFF0C\u8C61\u5F81\u7740\u5B88\u62A4\u8005\u7684\u8BA4\u53EF\u3002"},potion:{name:"\u6CBB\u7597\u836F\u5242",color:"#ff6b81",desc:"\u6309 H \u996E\u7528\uFF0C\u7ACB\u5373\u6062\u590D 8 \u70B9\u751F\u547D\u503C\u3002"}},yo=Object.keys(je),Tn=[{id:"q_moss",title:"\u6797\u95F4\u7D6E\u8BED",tag:"\u521D\u6765\u4E4D\u5230",desc:"\u767D\u5929\u53BB\u5E73\u539F\u6216\u68EE\u6797\u91CC\u627E\u627E\u82D4\u56E2\u602A\u3002\u5B83\u4EEC\u80C6\u5B50\u5F88\u5C0F\uFF0C\u9760\u8FD1\u540E\u4F1A\u9003\u8DD1\uFF0C\u522B\u8BA9\u5230\u624B\u7684\u82D4\u85D3\u7EA4\u7EF4\u6E9C\u8D70\u3002",objective:{type:"resource",key:"mossFiber",target:4,label:"\u91C7\u96C6\u82D4\u85D3\u7EA4\u7EF4"},hint:"\u767D\u5929\u7684\u5E73\u539F\u4E0E\u68EE\u6797\u91CC\u80FD\u627E\u5230\u82D4\u56E2\u602A\uFF1B\u9760\u8FD1\u540E\u6309\u4F4F\u5DE6\u952E\u653B\u51FB\u3002",reward:{starDust:8,potion:1}},{id:"q_night",title:"\u591C\u5E55\u8BD5\u70BC",tag:"\u591C\u8272\u6E10\u6D53",desc:"\u592A\u9633\u843D\u5C71\u540E\uFF0C\u66AE\u5F71\u884C\u8005\u4E0E\u8FC5\u5F71\u72FC\u4F1A\u5728\u65F7\u91CE\u51FA\u6CA1\u3002\u6309 Q \u5207\u6362\u5230\u94C1\u5251\u6216\u730E\u5F13\uFF0C\u5728\u591C\u8272\u91CC\u8BC1\u660E\u81EA\u5DF1\u3002",objective:{type:"killHostile",target:3,label:"\u51FB\u8D25\u591C\u884C\u91CE\u602A"},hint:"\u5165\u591C\u540E\u51FB\u8D25\u66AE\u5F71\u884C\u8005\u6216\u8FC5\u5F71\u72FC\uFF1B\u6309 Q \u5207\u6362\u88C5\u5907\uFF0C\u5DE6\u952E\u653B\u51FB\u3001\u730E\u5F13\u9700\u6309\u4F4F\u84C4\u529B\u3002",reward:{shadowCrystal:6,starDust:10}},{id:"q_star",title:"\u661F\u9668\u62FE\u8352",tag:"\u5929\u5916\u6765\u5BA2",desc:"\u627E\u5230\u661F\u9668\u796D\u575B\u5E76\u6309 R \u5524\u9192\u661F\u9668\u96E8\u3002\u6676\u7C07\u843D\u5730\u7684\u52A8\u9759\u4F1A\u5F15\u6765\u591C\u884C\u91CE\u602A\uFF0C\u5728\u4E89\u62A2\u4E2D\u51FB\u788E\u81F3\u5C11\u4E09\u7C07\u661F\u9668\u6676\u3002",objective:{type:"starCrystal",target:3,label:"\u51FB\u788E\u661F\u9668\u6676\u7C07"},hint:"\u7559\u610F\u5C4F\u5E55\u53F3\u4E0A\u89D2\u7F57\u76D8\uFF0C\u627E\u5230\u661F\u9668\u796D\u575B\u540E\u6309 R \u4E92\u52A8\uFF0C\u518D\u6316\u53D6\u843D\u4E0B\u7684\u661F\u9668\u6676\u7C07\u3002",reward:{starDust:16,potion:1}},{id:"q_blood",title:"\u8840\u6708\u730E\u624B",tag:"\u8D64\u8272\u4E4B\u591C",desc:"\u5728\u591C\u5E55\u964D\u4E34\u540E\u524D\u5F80\u8840\u6708\u65B9\u5C16\u7891\uFF0C\u5524\u9192\u8840\u6708\u3002\u8D64\u8272\u6708\u5149\u4E0B\u91CE\u602A\u4F1A\u53D8\u5F97\u66F4\u5F3A\uFF0C\u4F46\u6218\u5229\u54C1\u4E5F\u4F1A\u7FFB\u500D\u3002",objective:{type:"bloodMoonKill",target:2,label:"\u8840\u6708\u4E0B\u51FB\u8D25\u91CE\u602A"},hint:"\u591C\u665A\u5728\u8840\u6708\u65B9\u5C16\u7891\u65C1\u6309 R \u5347\u8D77\u8840\u6708\uFF0C\u968F\u540E\u51FB\u8D25\u4EFB\u610F 2 \u53EA\u975E\u9996\u9886\u91CE\u602A\u3002",reward:{shadowCrystal:10,potion:2}},{id:"q_colossus",title:"\u6C89\u7761\u7684\u5B88\u62A4\u8005",tag:"\u8FDC\u53E4\u56DE\u54CD",desc:"\u8FDC\u53E4\u77F3\u50CF\u5C01\u5370\u53F0\u4ECD\u5728\u7B49\u5F85\u6311\u6218\u8005\u3002\u63ED\u5F00\u5C01\u5370\uFF0C\u51FB\u8D25\u8FDC\u53E4\u77F3\u50CF\uFF0C\u8BA9\u8FD9\u7247\u539F\u91CE\u91CD\u65B0\u5F52\u4E8E\u5E73\u9759\u3002",objective:{type:"killType",key:"colossus",target:1,label:"\u51FB\u8D25\u8FDC\u53E4\u77F3\u50CF"},hint:"\u5728\u8FDC\u53E4\u77F3\u50CF\u5C01\u5370\u53F0\u6309 R \u63ED\u5F00\u5C01\u5370\uFF1B\u6CE8\u610F\u8EB2\u907F\u84C4\u529B\u91CD\u51FB\u4E0E\u629B\u63B7\u7684\u5DE8\u77F3\u3002",reward:{starDust:30,ancientCore:1,potion:2}}],bo=[{id:"potion",name:"\u6CBB\u7597\u836F\u5242",kind:"consume",cost:{starDust:6},desc:"\u6309 H \u996E\u7528\uFF0C\u7ACB\u5373\u6062\u590D 8 \u70B9\u751F\u547D\u3002\u53EF\u4EE5\u91CD\u590D\u5151\u6362\u3002"},{id:"swiftCharm",name:"\u75BE\u98CE\u62A4\u7B26",kind:"upgrade",cost:{swiftClaw:2,starDust:8},desc:"\u6C38\u4E45\u63D0\u5347 12% \u79FB\u52A8\u901F\u5EA6\uFF0C\u8D76\u8DEF\u4E0E\u62C9\u626F\u90FD\u66F4\u4ECE\u5BB9\u3002"},{id:"stoneCharm",name:"\u5CA9\u7532\u62A4\u7B26",kind:"upgrade",cost:{rockCore:2,shadowCrystal:6},desc:"\u6C38\u4E45\u51CF\u5C11 20% \u6240\u53D7\u4F24\u5BB3\uFF0C\u5E76\u964D\u4F4E 50% \u88AB\u51FB\u9000\u7684\u8DDD\u79BB\u3002"},{id:"hawkEye",name:"\u9E70\u773C\u5FBD\u8BB0",kind:"upgrade",cost:{emberCore:2,glimmerGel:2,starDust:10},desc:"\u6C38\u4E45\u63D0\u5347 25% \u5F13\u7BAD\u4F24\u5BB3\uFF0C\u84C4\u6EE1\u529B\u7684\u7BAD\u77E2\u66F4\u52A0\u81F4\u547D\u3002"}];function vo(s){return Object.entries(s).map(([t,e])=>`${je[t]?.name||t} \xD7${e}`).join("\u3001")}var _o=class{constructor(t){this.game=t,this.reset()}reset(){this.resources={};for(let t of yo)this.resources[t]=0;this.resources.potion=1,this.questIndex=0,this.progress=0,this.readyNotified=!1,this.upgrades={swiftCharm:!1,stoneCharm:!1,hawkEye:!1},this.stats={kills:{},totalKills:0,hostileKills:0,bloodMoonKills:0,starCrystalMined:0,eventsTriggered:0,deaths:0}}get quests(){return Tn}get currentQuest(){return this.questIndex<Tn.length?Tn[this.questIndex]:null}get currentTarget(){return this.currentQuest?this.currentQuest.objective.target:0}get isClaimable(){let t=this.currentQuest;return!!t&&this.progress>=t.objective.target}get allDone(){return this.questIndex>=Tn.length}get title(){return this.allDone?"\u539F\u91CE\u5B88\u62A4\u8005":"\u539F\u91CE\u65C5\u4EBA"}_advance(t=1){let e=this.currentQuest;!e||this.progress>=e.objective.target||(this.progress=Math.min(e.objective.target,this.progress+t),this.progress>=e.objective.target&&!this.readyNotified&&(this.readyNotified=!0,this.game?.onQuestReady?.(e)))}recordResource(t,e){let i=this.currentQuest;!i||i.objective.type!=="resource"||i.objective.key!==t||this._advance(e)}recordStarCrystal(){this.stats.starCrystalMined=(this.stats.starCrystalMined||0)+1;let t=this.currentQuest;t&&t.objective.type==="starCrystal"&&this._advance(1)}recordKill(t,e,i={}){this.stats.kills[t]=(this.stats.kills[t]||0)+1,this.stats.totalKills=(this.stats.totalKills||0)+1,e&&e.hostile&&(this.stats.hostileKills=(this.stats.hostileKills||0)+1),i.bloodMoon&&t!=="mossling"&&t!=="colossus"&&(this.stats.bloodMoonKills=(this.stats.bloodMoonKills||0)+1);let n=this.currentQuest;if(!n)return;let r=n.objective;r.type==="killHostile"&&(t==="duskwalker"||t==="swiftfang")?this._advance(1):r.type==="bloodMoonKill"&&i.bloodMoon&&t!=="mossling"&&t!=="colossus"?this._advance(1):r.type==="killType"&&t===r.key&&this._advance(1)}addResource(t,e){e<=0||(this.resources[t]=(this.resources[t]||0)+e)}grantResources(t){if(t)for(let[e,i]of Object.entries(t))this.addResource(e,i)}claimCurrent(){let t=this.currentQuest;return!t||!this.isClaimable?null:(this.grantResources(t.reward),this.questIndex+=1,this.progress=0,this.readyNotified=!1,{quest:t,reward:t.reward,allDone:this.allDone})}canAfford(t){return Object.entries(t).every(([e,i])=>(this.resources[e]||0)>=i)}isSupplyOwned(t){let e=bo.find(i=>i.id===t);return e&&e.kind==="upgrade"?!!this.upgrades[t]:!1}buySupply(t){let e=bo.find(i=>i.id===t);if(!e)return{ok:!1,message:"\u672A\u77E5\u7684\u8865\u7ED9"};if(e.kind==="upgrade"&&this.upgrades[t])return{ok:!1,message:"\u5DF2\u7ECF\u62E5\u6709\u8FD9\u4EF6\u62A4\u7B26\u4E86"};if(!this.canAfford(e.cost))return{ok:!1,message:"\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u7EE7\u7EED\u63A2\u7D22\u6216\u5B8C\u6210\u60AC\u8D4F\u5427"};for(let[i,n]of Object.entries(e.cost))this.resources[i]-=n;return e.kind==="consume"?this.addResource("potion",1):(this.upgrades[t]=!0,this.game?.onUpgradeChanged?.()),{ok:!0,supply:e}}toJSON(){return{resources:{...this.resources},quests:{index:this.questIndex,progress:this.progress,readyNotified:this.readyNotified},upgrades:{...this.upgrades},stats:{...this.stats,kills:{...this.stats.kills||{}}}}}load(t){if(this.reset(),!t||typeof t!="object")return;let e=t.resources&&typeof t.resources=="object"?t.resources:{};for(let h of yo){let d=Number(e[h]);Number.isFinite(d)&&d>=0&&(this.resources[h]=Math.floor(d))}let i=t.quests&&typeof t.quests=="object"?t.quests:{},n=Number(i.index);this.questIndex=Number.isFinite(n)?Math.max(0,Math.min(Tn.length,Math.floor(n))):0;let r=this.currentTarget,o=Number(i.progress);this.progress=r&&Number.isFinite(o)?Math.max(0,Math.min(r,Math.floor(o))):0,this.readyNotified=!!r&&this.progress>=r;let a=t.upgrades&&typeof t.upgrades=="object"?t.upgrades:{};for(let h of Object.keys(this.upgrades))this.upgrades[h]=!!a[h];let l=t.stats&&typeof t.stats=="object"?t.stats:{},c=h=>Number.isFinite(Number(h))?Math.max(0,Math.floor(Number(h))):0;this.stats={kills:l.kills&&typeof l.kills=="object"?{...l.kills}:{},totalKills:c(l.totalKills),hostileKills:c(l.hostileKills),bloodMoonKills:c(l.bloodMoonKills),starCrystalMined:c(l.starCrystalMined),eventsTriggered:c(l.eventsTriggered),deaths:c(l.deaths)}}};var id=["mossling","rockback","duskwalker","swiftfang","emberbloom","glimmerray","colossus"],An={mossling:{id:"mossling",name:"\u82D4\u56E2\u602A",en:"Mossling",role:"\u6E29\u987A\u91C7\u96C6\u7269",danger:1,hostile:!1,neutral:!1,boss:!1,aquatic:!1,stationary:!1,hp:14,speed:2.2,damage:0,armor:0,radius:.45,height:.95,attackRange:0,aggroRange:0,attackInterval:0,drops:[{key:"mossFiber",min:1,max:2}],desc:"\u80C6\u5C0F\u6015\u751F\u7684\u8349\u56E2\u751F\u7269\uFF0C\u9760\u8FD1\u6216\u53D7\u4F24\u540E\u4F1A\u8E66\u8DF3\u9003\u8DD1\uFF0C\u4E0D\u4F1A\u53CD\u51FB\u3002",tip:"\u6309\u4F4F\u5DE6\u952E\u8FFD\u51FB\uFF1B\u7528\u94C1\u5251\u53EF\u4EE5\u66F4\u5FEB\u7ED3\u675F\u6218\u6597\u3002",spawnText:"\u767D\u5929\u7684\u5E73\u539F\u4E0E\u68EE\u6797\uFF0C\u901A\u5E38 1\u20132 \u53EA\u7ED3\u4F34\u51FA\u73B0"},rockback:{id:"rockback",name:"\u5CA9\u7532\u866B",en:"Rockback",role:"\u91CD\u7532\u5B88\u536B",danger:2,hostile:!1,neutral:!0,boss:!1,aquatic:!1,stationary:!1,hp:46,speed:1.55,damage:5,armor:.3,radius:.72,height:1.1,attackRange:2.6,aggroRange:0,attackInterval:2.1,slamRadius:3,windup:.75,drops:[{key:"rockCore",min:1,max:1}],desc:"\u5E73\u65F6\u7F13\u6162\u6E38\u8361\uFF0C\u88AB\u653B\u51FB\u540E\u4F1A\u903C\u8FD1\u5E76\u84C4\u529B\u7838\u5730\uFF1B\u5CA9\u77F3\u80CC\u7532\u80FD\u51CF\u514D\u8FD1\u6218\u4F24\u5BB3\u3002",tip:"\u770B\u5230\u811A\u4E0B\u51FA\u73B0\u6A59\u8272\u9884\u8B66\u5708\u65F6\u7ACB\u523B\u540E\u64A4\uFF1B\u8FDC\u7A0B\u653B\u51FB\u66F4\u6709\u6548\u3002",spawnText:"\u767D\u5929\u7684\u5E73\u539F\u3001\u6C99\u6F20\u4E0E\u96EA\u539F\uFF0C\u6570\u91CF\u7A00\u5C11"},duskwalker:{id:"duskwalker",name:"\u66AE\u5F71\u884C\u8005",en:"Duskwalker",role:"\u591C\u884C\u730E\u624B",danger:2,hostile:!0,neutral:!1,boss:!1,aquatic:!1,stationary:!1,hp:24,speed:2.65,damage:4,armor:0,radius:.42,height:1.85,attackRange:1.75,aggroRange:16,attackInterval:1.05,drops:[{key:"shadowCrystal",min:1,max:2}],desc:"\u591C\u5E55\u4E0B\u7684\u57FA\u7840\u8FD1\u6218\u5A01\u80C1\uFF0C\u4F1A\u6301\u7EED\u8FFD\u51FB\u73A9\u5BB6\uFF1B\u9ECE\u660E\u540E\u4F1A\u56E0\u65E5\u5149\u707C\u70E7\u800C\u6D88\u6563\u3002",tip:"\u4FDD\u6301\u79FB\u52A8\u3001\u8FB9\u9000\u8FB9\u6253\uFF1B\u628A\u5B83\u4EEC\u5F15\u5230\u5F00\u9614\u5904\u9010\u4E00\u51FB\u7834\u3002",spawnText:"\u591C\u665A\u6216\u8840\u6708\u671F\u95F4\u7684\u9646\u5730\u7FA4\u7CFB\uFF0C1\u20132 \u53EA\u6210\u7EC4\u51FA\u73B0"},swiftfang:{id:"swiftfang",name:"\u8FC5\u5F71\u72FC",en:"Swiftfang",role:"\u7FA4\u4F53\u7A81\u88AD\u8005",danger:3,hostile:!0,neutral:!1,boss:!1,aquatic:!1,stationary:!1,hp:16,speed:4.3,damage:3,armor:0,radius:.48,height:.95,attackRange:1.35,aggroRange:15,attackInterval:2,drops:[{key:"swiftClaw",min:1,max:1}],desc:"\u4E0D\u4F1A\u76F4\u7EBF\u51B2\u950B\uFF0C\u800C\u662F\u7ED5\u7740\u73A9\u5BB6\u6E38\u8D70\u5BFB\u627E\u7834\u7EFD\uFF0C\u84C4\u529B\u540E\u731B\u7136\u6251\u51FB\uFF0C\u5E38\u5E38\u6210\u7FA4\u51FA\u73B0\u3002",tip:"\u5B83\u84C4\u529B\u4E0B\u8E72\u65F6\u5411\u4FA7\u9762\u79FB\u52A8\u8EB2\u5F00\u6251\u51FB\uFF0C\u518D\u7528\u730E\u5F13\u6216\u94C1\u5251\u53CD\u51FB\u3002",spawnText:"\u9EC4\u660F\u81F3\u591C\u665A\u7684\u5E73\u539F\u3001\u68EE\u6797\u4E0E\u96EA\u539F\uFF0C2\u20133 \u53EA\u6210\u7FA4"},emberbloom:{id:"emberbloom",name:"\u7130\u82AF\u82B1",en:"Emberbloom",role:"\u8FDC\u7A0B\u70AE\u53F0",danger:3,hostile:!0,neutral:!1,boss:!1,aquatic:!1,stationary:!0,hp:20,speed:0,damage:4,armor:0,radius:.5,height:1.35,attackRange:14,aggroRange:14,attackInterval:2.4,drops:[{key:"emberCore",min:1,max:1}],desc:"\u624E\u6839\u5728\u6C99\u5730\u4E0A\u7684\u8FDC\u7A0B\u70AE\u53F0\uFF0C\u84C4\u529B\u540E\u55B7\u51FA\u53EF\u8EB2\u907F\u7684\u706B\u7403\uFF0C\u81EA\u8EAB\u65E0\u6CD5\u79FB\u52A8\u3002",tip:"\u6A2A\u5411\u79FB\u52A8\u8EB2\u5F00\u706B\u7403\uFF0C\u8D34\u8FD1\u540E\u5B83\u51E0\u4E4E\u6CA1\u6709\u8FD8\u624B\u4E4B\u529B\u3002",spawnText:"\u6C99\u6F20\u7FA4\u7CFB\uFF0C\u5168\u5929\u90FD\u53EF\u80FD\u51FA\u73B0"},glimmerray:{id:"glimmerray",name:"\u6E0A\u5149\u9CD0",en:"Glimmer Ray",role:"\u6C34\u57DF\u5B88\u536B",danger:2,hostile:!1,neutral:!0,boss:!1,aquatic:!0,stationary:!1,hp:18,speed:2.7,damage:3,armor:0,radius:.85,height:.7,attackRange:2.1,aggroRange:6.5,attackInterval:1.35,drops:[{key:"glimmerGel",min:1,max:2}],desc:"\u5728\u51FA\u751F\u70B9\u9644\u8FD1\u7684\u6C34\u57DF\u5DE1\u6E38\uFF0C\u5E73\u65F6\u6E29\u548C\uFF1B\u73A9\u5BB6\u6F5C\u5165\u6C34\u4E2D\u9760\u8FD1\u65F6\u4F1A\u653E\u7535\u53CD\u51FB\u3002",tip:"\u5728\u6C34\u4E0B\u88AB\u5B83\u7F20\u4F4F\u4F1A\u975E\u5E38\u5371\u9669\uFF0C\u5C3D\u91CF\u4E0A\u5CB8\u6216\u5FEB\u901F\u7528\u94C1\u5251\u89E3\u51B3\u3002",spawnText:"\u6D77\u6D0B\u4E0E\u6DF1\u6C34\u6C34\u57DF\uFF0C1\u20132 \u53EA\u5DE1\u6E38"},colossus:{id:"colossus",name:"\u8FDC\u53E4\u77F3\u50CF",en:"Ruin Colossus",role:"\u8FDC\u53E4\u9996\u9886",danger:5,hostile:!0,neutral:!1,boss:!0,aquatic:!1,stationary:!1,hp:160,speed:1.7,damage:7,armor:.15,radius:1.15,height:2.9,attackRange:4.2,aggroRange:32,attackInterval:1.15,drops:[{key:"ancientCore",min:1,max:1},{key:"starDust",min:12,max:16},{key:"shadowCrystal",min:4,max:6}],desc:"\u88AB\u5C01\u5370\u5728\u796D\u53F0\u4E2D\u7684\u8FDC\u53E4\u5B88\u536B\uFF0C\u4F1A\u84C4\u529B\u9707\u5730\u5E76\u629B\u63B7\u5DE8\u77F3\uFF1B\u751F\u547D\u4F4E\u4E8E\u4E00\u534A\u540E\u8FDB\u5165\u72C2\u66B4\u72B6\u6001\u3002",tip:"\u8EB2\u5F00\u6A59\u8272\u9884\u8B66\u5708\uFF0C\u5728\u5B83\u6536\u62DB\u7684\u95F4\u9699\u53CD\u51FB\uFF1B\u8FDC\u79BB\u5C01\u5370\u53F0\u4F1A\u4F7F\u5176\u56DE\u4F4D\u91CD\u7F6E\u3002",spawnText:"\u5728\u8FDC\u53E4\u77F3\u50CF\u5C01\u5370\u53F0\u6309 R \u5524\u9192"}};function Mo(s){let{daylight:t,biome:e,bloodMoon:i}=s,n=[],r=t<.33,o=t<.46,a=e!=="ocean";return!i&&t>.5&&(e==="plains"||e==="forest")&&n.push({type:"mossling",cap:5,group:[1,2],weight:1}),!i&&t>.25&&(e==="plains"||e==="desert"||e==="snow")&&n.push({type:"rockback",cap:2,group:[1,1],weight:.55}),(r||i)&&a&&n.push({type:"duskwalker",cap:i?10:6,group:[1,2],weight:1}),(o||i)&&(e==="plains"||e==="forest"||e==="snow")&&n.push({type:"swiftfang",cap:i?6:4,group:[2,3],weight:.85}),e==="desert"&&n.push({type:"emberbloom",cap:i?4:3,group:[1,1],weight:.55}),(e==="ocean"||e==="beach")&&n.push({type:"glimmerray",cap:3,group:[1,2],weight:.7}),n}var cn=192,hi={star_altar:{name:"\u661F\u9668\u796D\u575B",short:"\u661F\u9668\u796D\u575B",color:7332863,css:"#6fe3ff",half:3,interactRadius:6,desc:"\u542F\u52A8\u540E\u964D\u4E0B\u661F\u9668\u96E8\uFF0C\u843D\u4E0B\u7684\u661F\u9668\u6676\u7C07\u53EF\u91C7\u96C6\u661F\u5C18\uFF0C\u4F46\u52A8\u9759\u4F1A\u5F15\u6765\u591C\u884C\u91CE\u602A\u4E89\u62A2\u3002"},blood_obelisk:{name:"\u8840\u6708\u65B9\u5C16\u7891",short:"\u8840\u6708\u65B9\u5C16\u7891",color:16738910,css:"#ff6a5e",half:2,interactRadius:5.4,desc:"\u4EC5\u5728\u591C\u5E55\u964D\u4E34\u540E\u54CD\u5E94\u3002\u5347\u8D77\u8840\u6708\u540E\u91CE\u602A\u5237\u65B0\u66F4\u5FEB\u3001\u4F24\u5BB3\u66F4\u9AD8\uFF0C\u4F46\u6218\u5229\u54C1\u7FFB\u500D\u3002"},colossus_seal:{name:"\u8FDC\u53E4\u77F3\u50CF\u5C01\u5370",short:"\u77F3\u50CF\u5C01\u5370",color:16765286,css:"#ffd166",half:3,interactRadius:6.6,desc:"\u63ED\u5F00\u5C01\u5370\u4F1A\u5524\u9192\u8FDC\u53E4\u9996\u9886\u300C\u8FDC\u53E4\u77F3\u50CF\u300D\u3002\u51FB\u8D25\u5B83\u80FD\u83B7\u5F97\u8FDC\u53E4\u6838\u5FC3\u4E0E\u5927\u91CF\u661F\u5C18\u3002"}},wo=["star_altar","blood_obelisk","colossus_seal"],So=class{constructor(t){this.game=t,this.scene=t.scene,this.world=null,this.terrain=null,this.pois=[],this.claimedRegions=new Set,this.lastRegionKey="",this.beamGeo=new Hr(.1,.42,26,8,1,!0),this.time=0,this.startRegionMarked=!1}setWorld(t){this.clear(),this.world=t,this.terrain=t.terrain,this.time=0,this.lastRegionKey=""}clear(){for(let t of this.pois)this._removeBeam(t);this.pois=[],this.claimedRegions=new Set,this.lastRegionKey=""}fromJSON(t){if(!t||!Array.isArray(t.list)||t.list.length===0)return!1;this.clear();for(let e of t.list){if(!e||!hi[e.type]||![e.x,e.y,e.z].every(r=>Number.isFinite(r)))continue;let i=hi[e.type],n={id:String(e.id||`poi_${e.x}_${e.z}_${e.type}`),type:e.type,x:e.x,y:e.y,z:e.z,core:e.core&&Number.isFinite(e.core.y)?{x:e.x,y:e.core.y,z:e.z}:{x:e.x,y:e.y+3,z:e.z},regionKey:String(e.regionKey||""),status:e.status==="cleared"?"cleared":"idle",cooldownUntil:Number.isFinite(Number(e.cooldownUntil))?Number(e.cooldownUntil):0,beam:null};this.pois.push(n),n.regionKey&&!n.regionKey.startsWith("init")&&this.claimedRegions.add(n.regionKey),this._createBeam(n)}if(Array.isArray(t.claimedRegions))for(let e of t.claimedRegions)typeof e=="string"&&this.claimedRegions.add(e);return this.pois.length!==0}toJSON(){return{list:this.pois.map(t=>({id:t.id,type:t.type,x:t.x,y:t.y,z:t.z,core:{...t.core},regionKey:t.regionKey,status:t.status,cooldownUntil:t.cooldownUntil})),claimedRegions:Array.from(this.claimedRegions)}}_siteScore(t,e,i,n={}){let r=this.terrain,o=r.getHeight(t,e);if(o<=28||o>48)return null;let a=r.getBiome(t,e,o);if(a==="ocean"||a==="beach")return null;let l=o,c=o,h=0;for(let u=-3;u<=3;u+=3)for(let f=-3;f<=3;f+=3){if(u===0&&f===0)continue;let g=r.getHeight(t+u,e+f);l=Math.min(l,g),c=Math.max(c,g),h+=Math.abs(g-o)}if(c-l>5)return null;let d=h*.6+Math.abs(o-33)*.15;if(i==="blood_obelisk"?a==="plains"||a==="forest"?d-=4:(a==="desert"||a==="snow")&&(d+=2):i==="colossus_seal"?a==="plains"||a==="forest"||a==="snow"?d-=3:d+=1.5:(a==="plains"||a==="desert")&&(d-=1.5),n.avoid){for(let u of n.avoid)if(Math.hypot(u.x-t,u.z-e)<(n.minPoiDist||28))return null}return{x:t,z:e,h:o,biome:a,score:d}}_findSiteNear(t,e,i,n,r,o,a=null){let l=null,c=bi((this.terrain.seed^i.length*7919^Math.floor(t*13+e*7))>>>0);for(let h=n;h<=r;h+=7)for(let d=0;d<12;d++){let u=d/12*Math.PI*2+(c()-.5)*.3,f=h+(c()-.5)*4,g=Math.round(t+Math.cos(u)*f),x=Math.round(e+Math.sin(u)*f);if(Math.hypot(g-t,x-e)<n*.92)continue;let p=this._siteScore(g,x,i,{avoid:o,minPoiDist:28});if(!p)continue;let b=p.score+h*.045;a&&(b+=a(p)),(!l||b<l.score)&&(l={...p,score:b})}return l}buildInitial(t=null){if(this.fromJSON(t)){this._markStartRegions();return}this.clear();let e=this.game.player.spawn;for(let i of wo){let n=this._findSiteNear(e.x,e.z,i,26,78,this.pois);if(n||(n=this._findSiteNear(e.x,e.z,i,20,130,this.pois,null)),!n)for(let r=18;r<=90&&!n;r+=6)for(let o=0;o<12&&!n;o++){let a=o/12*Math.PI*2,l=Math.round(e.x+Math.cos(a)*r),c=Math.round(e.z+Math.sin(a)*r),h=this._siteScore(l,c,i,{avoid:this.pois,minPoiDist:20});h&&(n=h)}n&&this.buildPoi(i,n.x,n.h,n.z,`init:${i}`)}this._markStartRegions(),this.world&&this.world.flushDirty(30)}_markStartRegions(){let t=this.game.player.spawn,e=Math.floor(t.x/cn),i=Math.floor(t.z/cn);for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)this.claimedRegions.add(`${e+n},${i+r}`);this.lastRegionKey=`${e},${i}`}ensureAround(t){if(!this.world)return;let e=Math.floor(t.x/cn),i=Math.floor(t.z/cn),n=`${e},${i}`;if(n!==this.lastRegionKey){this.lastRegionKey=n;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=e+r,l=i+o,c=`${a},${l}`;if(this.claimedRegions.has(c))continue;this.claimedRegions.add(c);let h=Ei(a,l,this.terrain.seed^20903)*3|0,d=wo[Math.min(2,h)],u=a*cn+cn/2,f=l*cn+cn/2;for(let g=0;g<8;g++){let x=(Ei(g,a*31+g,this.terrain.seed^119)-.5)*100,m=(Ei(l*17+g,g,this.terrain.seed^153)-.5)*100,p=Math.round(u+x),b=Math.round(f+m);if(Math.hypot(p-t.x,b-t.z)<36)continue;let v=this._siteScore(p,b,d,{avoid:this.pois,minPoiDist:34});if(v){this.buildPoi(d,v.x,v.h,v.z,c),this.world.flushDirty(20);break}}}}}buildPoi(t,e,i,n,r){let o=hi[t],a=this.world,l=(u,f,g,x)=>a.setBlock(u,f,g,x,!0),c=o.half;for(let u=-c;u<=c;u++)for(let f=-c;f<=c;f++){for(let x=i+1;x<=i+10;x++)l(e+u,x,n+f,N.AIR);l(e+u,i-2,n+f,N.COBBLESTONE),l(e+u,i-1,n+f,N.COBBLESTONE);let g;t==="blood_obelisk"?g=u===0||f===0?N.BEDROCK:N.BRICK:t==="colossus_seal"?g=Math.max(Math.abs(u),Math.abs(f))===c?N.BRICK:(u+f+16)%2===0?N.COBBLESTONE:N.STONE:g=Math.abs(u)===c&&Math.abs(f)===c?N.BRICK:(u+f+16)%2===0?N.COBBLESTONE:N.STONE,l(e+u,i,n+f,g)}let h=i+3;if(t==="star_altar"){for(let[u,f]of[[-3,-3],[3,-3],[-3,3],[3,3]])l(e+u,i+1,n+f,N.BRICK),l(e+u,i+2,n+f,N.GLOWSTONE),l(e+u,i+3,n+f,N.RUNE_STAR);for(let[u,f]of[[-2,0],[2,0],[0,-2],[0,2]])l(e+u,i,n+f,N.GLOWSTONE);l(e,i+1,n,N.BRICK),l(e,i+2,n,N.GLOWSTONE),l(e,i+3,n,N.RUNE_STAR),h=i+3}else if(t==="blood_obelisk"){for(let[u,f]of[[-2,-2],[2,-2],[-2,2],[2,2]])l(e+u,i+1,n+f,N.BRICK),l(e+u,i+2,n+f,N.RUNE_BLOOD);l(e,i+1,n,N.BEDROCK),l(e,i+2,n,N.RUNE_BLOOD),l(e,i+3,n,N.BEDROCK),l(e,i+4,n,N.RUNE_BLOOD),h=i+4}else{l(e,i,n,N.BRICK);for(let[u,f]of[[-1,0],[1,0],[0,-1],[0,1]])l(e+u,i,n+f,N.GLOWSTONE);for(let[u,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])l(e+u,i,n+f,N.BRICK);for(let[u,f]of[[-3,-3],[3,-3],[-3,3],[3,3]])l(e+u,i+1,n+f,N.STONE),l(e+u,i+2,n+f,N.RUNE_EARTH);l(e,i+1,n,N.RUNE_EARTH),h=i+1}let d={id:`poi_${e}_${n}_${t}`,type:t,x:e,y:i,z:n,core:{x:e,y:h,z:n},regionKey:r,status:"idle",cooldownUntil:0,beam:null};return this.pois.push(d),this._createBeam(d),d}_createBeam(t){let e=hi[t.type],i=new Qt({color:e.color,transparent:!0,opacity:.16,depthWrite:!1,side:Le,blending:Zn,fog:!1}),n=new Pt(this.beamGeo,i);n.position.set(t.core.x+.5,t.core.y+14,t.core.z+.5),n.renderOrder=3,n.visible=t.status!=="cleared",t.beam=n,this.scene.add(n)}_removeBeam(t){t.beam&&(t.beam.parent&&t.beam.parent.remove(t.beam),t.beam.material.dispose(),t.beam=null)}updateBeams(t){this.time+=t;let e=this.game.events,i=Date.now();for(let n of this.pois){if(!n.beam)continue;if(n.status==="cleared"){n.beam.visible=!1;continue}n.beam.visible=!0;let r=e&&e.activePoiId===n.id,o=n.cooldownUntil>i,a=.12+Math.sin(this.time*1.8+n.x*.13)*.035;r?a=.4+Math.sin(this.time*6)*.1:o&&(a=.045),n.beam.material.opacity=a,n.beam.rotation.y+=t*(r?1.6:.35)}}_distToPoi(t,e){return Math.hypot(e.x-(t.x+.5),e.y-(t.y+1.2),e.z-(t.z+.5))}getNearestInteractable(t){let e=null;for(let i of this.pois){let n=this._distToPoi(i,t);n<=hi[i.type].interactRadius&&(!e||n<e.distance)&&(e={poi:i,distance:n})}return e?e.poi:null}getPoiPrompt(t){let e=hi[t.type],i=this.game.events,n=Date.now();if(t.status==="cleared")return{poi:t,available:!1,name:e.name,text:"\u8FDC\u53E4\u5C01\u5370\u5DF2\u5F52\u4E8E\u5E73\u9759"};if(i&&i.activePoiId===t.id){if(i.activeType==="boss"&&i.bossPhase==="fight")return{poi:t,available:!1,name:e.name,text:"\u5C01\u5370\u5DF2\u89E3\u9664 \xB7 \u51FB\u8D25\u8FDC\u53E4\u77F3\u50CF"};if(i.activeType==="boss")return{poi:t,available:!1,name:e.name,text:"\u8FDC\u53E4\u77F3\u50CF\u6B63\u5728\u82CF\u9192\u2026\u2026"};if(i.activeType==="starfall")return{poi:t,available:!1,name:e.name,text:"\u661F\u9668\u96E8\u6B63\u5728\u503E\u6CFB \xB7 \u4E89\u593A\u661F\u9668\u6676\u7C07"};if(i.activeType==="bloodmoon")return{poi:t,available:!1,name:e.name,text:"\u8840\u6708\u5F53\u7A7A \xB7 \u6218\u5229\u54C1\u7FFB\u500D"}}if(t.cooldownUntil>n)return{poi:t,available:!1,name:e.name,text:`${e.name}\u6C89\u5BC2\u4E2D\uFF08${Math.ceil((t.cooldownUntil-n)/1e3)} \u79D2\u540E\u53EF\u518D\u6B21\u5524\u9192\uFF09`};if(t.type==="blood_obelisk"&&!this.game.isNightTime())return{poi:t,available:!1,name:e.name,text:"\u8840\u6708\u65B9\u5C16\u7891\u5728\u7B49\u5F85\u591C\u5E55\u964D\u4E34\uFF0818:30 \u540E\u53EF\u7528\uFF09"};let r="";return t.type==="star_altar"?r="\u6309 R \u5524\u9192\u661F\u9668\u796D\u575B \xB7 \u661F\u9668\u6676\u7C07\u4F1A\u5F15\u6765\u91CE\u602A\u4E89\u62A2":t.type==="blood_obelisk"?r="\u6309 R \u5347\u8D77\u8840\u6708 \xB7 \u91CE\u602A\u66F4\u5F3A\u4F46\u6218\u5229\u54C1\u7FFB\u500D":r="\u6309 R \u63ED\u5F00\u5C01\u5370 \xB7 \u5524\u9192\u8FDC\u53E4\u77F3\u50CF",{poi:t,available:!0,name:e.name,text:r}}getCompassTarget(t,e=null){let i=this.pois.filter(l=>l.status!=="cleared");if(e){let l=i.filter(c=>c.type===e);l.length&&(i=l)}if(!i.length)return null;let n=null;for(let l of i){let c=Math.hypot(t.x-(l.x+.5),t.z-(l.z+.5));(!n||c<n.distance)&&(n={poi:l,distance:c})}let r=hi[n.poi.type],o=Date.now(),a="";return this.game.events?.activePoiId===n.poi.id?a=" \xB7 \u8FDB\u884C\u4E2D":n.poi.cooldownUntil>o&&(a=" \xB7 \u51B7\u5374\u4E2D"),{poi:n.poi,name:r.name,css:r.css,distance:n.distance,suffix:a,dx:n.poi.x+.5-t.x,dz:n.poi.z+.5-t.z}}};var us=s=>document.getElementById(s),We=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Eo=class{constructor(){this.el={root:us("journal-screen"),resources:us("journal-resources"),tabs:us("journal-tabs"),body:us("journal-body"),msg:us("journal-msg"),closeBtn:us("btn-close-journal")},this.tab="quests",this.campaign=null,this.callbacks={},this._msgTimer=null,this.el.tabs.addEventListener("click",t=>{let e=t.target.closest("[data-tab]");e&&this.setTab(e.dataset.tab)}),this.el.body.addEventListener("click",t=>{let e=t.target.closest("[data-action]");!e||e.disabled||(e.dataset.action==="claim"?this.callbacks.onClaim?.():e.dataset.action==="buy"&&this.callbacks.onBuy?.(e.dataset.id))}),this.el.closeBtn.addEventListener("click",()=>this.callbacks.onClose?.())}setCallbacks(t){this.callbacks=t||{}}open(t){this.campaign=t,this.tab="quests",this.el.msg.className="journal-msg",this.el.msg.textContent="",this.render(),this.el.root.classList.remove("hidden")}close(){this.el.root.classList.add("hidden")}isOpen(){return!this.el.root.classList.contains("hidden")}setTab(t){this.tab=t,this.render()}flash(t,e="ok"){clearTimeout(this._msgTimer),this.el.msg.textContent=t,this.el.msg.className=`journal-msg show ${e}`,this._msgTimer=setTimeout(()=>this.el.msg.classList.remove("show"),2800)}render(){if(!this.campaign)return;let t=this.campaign;this.el.resources.innerHTML=yo.map(e=>{let i=je[e];return`<div class="j-res" title="${We(i.desc)}"><i style="background:${i.color}"></i><span>${i.name}</span><b class="mono">${t.resources[e]||0}</b></div>`}).join("");for(let e of this.el.tabs.querySelectorAll("[data-tab]"))e.classList.toggle("active",e.dataset.tab===this.tab);this.tab==="quests"?this.el.body.innerHTML=this._renderQuests():this.tab==="supplies"?this.el.body.innerHTML=this._renderSupplies():this.el.body.innerHTML=this._renderBestiary()}_renderQuests(){let t=this.campaign,e=Tn.map((r,o)=>{let a="locked";o<t.questIndex?a="done":o===t.questIndex&&(a=t.isClaimable?"ready":"active");let l=Object.entries(r.reward).map(([d,u])=>`<span class="reward-chip" style="--rc:${je[d]?.color||"#fff"}"><i></i>${je[d]?.name||d} \xD7${u}</span>`).join(""),c="";if(a==="locked")c='<p class="quest-desc locked-text">\u5B8C\u6210\u4E0A\u4E00\u6BB5\u5192\u9669\u540E\u89E3\u9501\u3002</p>';else if(a==="done")c=`<p class="quest-desc">${We(r.desc)}</p><div class="quest-status done">\u5DF2\u5B8C\u6210 \xB7 \u5956\u52B1\uFF1A${We(vo(r.reward))}</div>`;else{let d=Math.min(100,Math.round(t.progress/r.objective.target*100));c=`<p class="quest-desc">${We(r.desc)}</p>
          <div class="quest-progress-row"><span>${We(r.objective.label)}</span><b class="mono">${t.progress} / ${r.objective.target}</b></div>
          <div class="quest-bar"><i style="width:${d}%"></i></div>
          <p class="quest-hint">${We(r.hint)}</p>
          <div class="quest-rewards"><span class="reward-title">\u5956\u52B1</span>${l}
            ${a==="ready"?'<button type="button" class="btn btn-primary btn-claim" data-action="claim">\u9886\u53D6\u5956\u52B1</button>':""}
          </div>`}let h=a==="done"?"\u5B8C\u6210":a==="ready"?"\u5F85\u9886\u53D6":a==="active"?"\u8FDB\u884C\u4E2D":"\u672A\u89E3\u9501";return`<article class="quest-card ${a}">
        <div class="quest-index mono">${String(o+1).padStart(2,"0")}</div>
        <div class="quest-main">
          <div class="quest-head"><div><span class="quest-tag">${We(r.tag)}</span><h3>${We(r.title)}</h3></div><span class="quest-badge">${h}</span></div>
          ${c}
        </div>
      </article>`}).join(""),i=t.allDone?`<div class="quest-final"><b>\u4E3B\u7EBF\u5B8C\u6210 \xB7 \u79F0\u53F7\u300C${We(t.title)}\u300D</b><span>\u4F60\u51FB\u8D25\u4E86\u8FDC\u53E4\u77F3\u50CF\uFF0C\u4F46\u539F\u91CE\u4E0A\u7684\u661F\u9668\u796D\u575B\u4E0E\u8840\u6708\u65B9\u5C16\u7891\u4ECD\u4F1A\u5468\u671F\u6027\u5730\u56DE\u5E94\u540E\u6765\u8005\u3002</span></div>`:"",n=wo.map(r=>{let o=hi[r];return`<div class="poi-guide-card" style="--pc:${o.css}"><div class="poc-head"><i></i><b>${o.name}</b></div><p>${We(o.desc)}</p></div>`}).join("");return`${i}
      <div class="quest-list">${e}</div>
      <div class="poi-guide"><h3>\u8D44\u6E90\u70B9\u4E0E\u4E8B\u4EF6\u6307\u5F15</h3><div class="poi-guide-grid">${n}</div>
      <p class="poi-guide-note">\u9760\u8FD1\u8D44\u6E90\u70B9\u540E\u6309 <kbd>R</kbd> \u4E92\u52A8\uFF1B\u5C4F\u5E55\u53F3\u4E0A\u89D2\u7684\u7F57\u76D8\u4F1A\u6307\u5411\u5F53\u524D\u4EFB\u52A1\u6700\u76F8\u5173\u7684\u8D44\u6E90\u70B9\uFF0C\u5149\u67F1\u8D8A\u4EAE\u4EE3\u8868\u4E8B\u4EF6\u6B63\u5728\u8FDB\u884C\u3002</p></div>`}_renderSupplies(){let t=this.campaign;return`<div class="supply-grid">${bo.map(i=>{let n=i.kind==="upgrade"&&t.upgrades[i.id],r=t.canAfford(i.cost),o=Object.entries(i.cost).map(([c,h])=>`<span class="cost-chip ${(t.resources[c]||0)>=h?"ok":"lack"}"><i style="background:${je[c]?.color||"#fff"}"></i>${je[c]?.name||c} ${h}</span>`).join(""),a=i.id==="potion"?`<span class="owned-tag">\u6301\u6709 ${t.resources.potion||0}</span>`:n?'<span class="owned-tag">\u5DF2\u62E5\u6709</span>':"",l=n?"\u5DF2\u62E5\u6709":i.kind==="consume"?"\u5151\u6362\u836F\u5242":"\u5151\u6362\u62A4\u7B26";return`<article class="supply-card ${n?"owned":""}">
        <div class="supply-head"><div><span class="supply-kind">${i.kind==="upgrade"?"\u6C38\u4E45\u5F3A\u5316":"\u6D88\u8017\u54C1"}</span><h3>${i.name}</h3></div>${a}</div>
        <p>${We(i.desc)}</p>
        <div class="supply-foot"><div class="supply-cost">${o}</div>
          <button type="button" class="btn btn-primary btn-buy" data-action="buy" data-id="${i.id}" ${n||!r?"disabled":""}>${l}</button>
        </div>
      </article>`}).join("")}</div>
      <p class="supply-note">\u8D44\u6E90\u6765\u81EA\u91CE\u602A\u6389\u843D\u3001\u661F\u9668\u6676\u7C07\u4E0E\u4EFB\u52A1\u5956\u52B1\u3002\u6CBB\u7597\u836F\u5242\u53EF\u4EE5\u91CD\u590D\u5151\u6362\uFF0C\u6309 <kbd>H</kbd> \u996E\u7528\uFF1B\u62A4\u7B26\u4E0E\u5FBD\u8BB0\u8D2D\u4E70\u540E\u6C38\u4E45\u751F\u6548\u3002</p>`}_renderBestiary(){return`<div class="bestiary-grid">${id.map(e=>{let i=An[e],n=Array.from({length:5},(a,l)=>`<i class="${l<i.danger?"on":""}"></i>`).join(""),r=i.drops.map(a=>`<span class="drop-chip" style="--dc:${je[a.key]?.color||"#fff"}"><i></i>${je[a.key]?.name||a.key}</span>`).join(""),o=i.armor?` \xB7 \u51CF\u4F24 ${Math.round(i.armor*100)}%`:"";return`<article class="mob-card ${i.boss?"boss":""}">
        <div class="mob-card-head">
          <div><span class="mob-en">${We(i.en)}</span><h3>${i.name}</h3><span class="mob-role-tag">${i.role}</span></div>
          <div class="danger-pips" title="\u5371\u9669\u5EA6">${n}</div>
        </div>
        <div class="mob-stats mono">\u751F\u547D ${i.hp}${i.damage?` \xB7 \u4F24\u5BB3 ${i.damage}`:" \xB7 \u65E0\u653B\u51FB"}${o}</div>
        <p class="mob-desc">${We(i.desc)}</p>
        <p class="mob-tip"><b>\u5E94\u5BF9</b>${We(i.tip)}</p>
        <div class="mob-spawn"><b>\u51FA\u6CA1</b>${We(i.spawnText)}</div>
        <div class="mob-drops"><b>\u6389\u843D</b>${r}</div>
      </article>`}).join("")}</div>`}};var ge=s=>document.getElementById(s),nd=["\u6309\u4F4F\u9F20\u6807\u5DE6\u952E\u53EF\u4EE5\u6301\u7EED\u6316\u6398\uFF0C\u65B9\u5757\u8D8A\u786C\u8017\u65F6\u8D8A\u4E45\u3002","\u53CC\u51FB\u7A7A\u683C\u952E\uFF08\u6216\u6309 F\uFF09\u5373\u53EF\u5207\u6362\u98DE\u884C\u6A21\u5F0F\u3002","\u591C\u665A\u6765\u4E34\u524D\uFF0C\u7528\u8424\u77F3\u5728\u5C4B\u524D\u70B9\u4E00\u76CF\u4E0D\u4F1A\u7184\u706D\u7684\u706F\u3002","\u9F20\u6807\u4E2D\u952E\u53EF\u4EE5\u5FEB\u901F\u9009\u53D6\u51C6\u661F\u7784\u51C6\u7684\u65B9\u5757\u3002","\u5728\u6C34\u4E0B\u6309\u4F4F\u7A7A\u683C\u4E0A\u6D6E\uFF1B\u6C27\u6C14\u8017\u5C3D\u540E\u4F1A\u6301\u7EED\u53D7\u4F24\u3002","\u6309 E \u6253\u5F00\u80CC\u5305\uFF0C\u70B9\u51FB\u50A8\u7269\u683C\u5373\u53EF\u4E0E\u624B\u6301\u680F\u4F4D\u4EA4\u6362\u3002","\u4E16\u754C\u4F1A\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u53EF\u4EE5\u56DE\u5230\u6807\u9898\u9875\u7EE7\u7EED\u4E0A\u6B21\u7684\u5192\u9669\u3002"],To=class{constructor(){this.el={loading:ge("loading-screen"),loadingTitle:ge("loading-title"),loadingSub:ge("loading-sub"),loadingFill:ge("loading-fill"),loadingPercent:ge("loading-percent"),loadingTip:ge("loading-tip"),title:ge("title-screen"),seedInput:ge("seed-input"),randomSeedBtn:ge("random-seed-btn"),newWorldBtn:ge("btn-new-world"),continueBtn:ge("btn-continue"),saveSummary:ge("save-summary"),pause:ge("pause-screen"),pauseSub:ge("pause-sub"),resumeBtn:ge("btn-resume"),saveBtn:ge("btn-save"),toTitleBtn:ge("btn-to-title"),sensitivity:ge("sensitivity"),sensitivityVal:ge("sensitivity-val"),soundToggle:ge("sound-toggle"),death:ge("death-screen"),deathCause:ge("death-cause"),deathTime:ge("death-time"),respawnBtn:ge("btn-respawn"),deathTitleBtn:ge("btn-death-title")},this.callbacks={},this._bind()}setCallbacks(t){this.callbacks=t||{}}_bind(){this.el.newWorldBtn.addEventListener("click",()=>{this.callbacks.onNewWorld?.(this.el.seedInput.value.trim())}),this.el.seedInput.addEventListener("keydown",t=>{t.key==="Enter"&&(t.preventDefault(),this.callbacks.onNewWorld?.(this.el.seedInput.value.trim()))}),this.el.continueBtn.addEventListener("click",()=>this.callbacks.onContinue?.()),this.el.randomSeedBtn.addEventListener("click",()=>{let t=this.callbacks.onRandomSeed?.();t&&(this.el.seedInput.value=t,this.el.seedInput.classList.add("pulse"),setTimeout(()=>this.el.seedInput.classList.remove("pulse"),420))}),this.el.resumeBtn.addEventListener("click",()=>this.callbacks.onResume?.()),this.el.saveBtn.addEventListener("click",()=>this.callbacks.onSave?.()),this.el.toTitleBtn.addEventListener("click",()=>this.callbacks.onToTitle?.()),this.el.sensitivity.addEventListener("input",()=>{let t=Number(this.el.sensitivity.value);this.el.sensitivityVal.textContent=`${t.toFixed(2)}\xD7`,this.callbacks.onSensitivity?.(t)}),this.el.soundToggle.addEventListener("click",()=>this.callbacks.onSoundToggle?.()),this.el.respawnBtn.addEventListener("click",()=>this.callbacks.onRespawn?.()),this.el.deathTitleBtn.addEventListener("click",()=>this.callbacks.onDeathTitle?.())}showLoading(t="\u6B63\u5728\u96D5\u7422\u65B9\u5757\u4E16\u754C",e="\u751F\u6210\u5730\u5F62 \xB7 \u642D\u5EFA\u533A\u5757 \xB7 \u70B9\u4EAE\u5929\u7A7A"){this.el.loadingTitle.textContent=t,this.el.loadingSub.textContent=e,this.el.loadingFill.style.width="0%",this.el.loadingPercent.textContent="0%",this.el.loadingTip.textContent=nd[Math.floor(Math.random()*nd.length)],this.el.loading.classList.remove("hidden")}updateLoading(t){let e=Math.max(0,Math.min(100,Math.round(t*100)));this.el.loadingFill.style.width=`${e}%`,this.el.loadingPercent.textContent=`${e}%`}hideLoading(){this.el.loading.classList.add("hidden")}showTitle({hasSave:t=!1,seed:e="",summary:i=""}={}){e&&!this.el.seedInput.value&&(this.el.seedInput.value=e),this.el.continueBtn.classList.toggle("hidden",!t),t&&i?(this.el.saveSummary.innerHTML=`<span class="summary-dot"></span>${i}`,this.el.saveSummary.classList.remove("hidden")):this.el.saveSummary.classList.add("hidden"),this.el.title.classList.remove("hidden")}hideTitle(){this.el.title.classList.add("hidden")}setSeed(t){this.el.seedInput.value=t}getSeedInput(){return this.el.seedInput.value.trim()}showPause({seed:t="",clock:e="",sensitivity:i=1,soundOn:n=!0}={}){this.el.pauseSub.textContent=`\u4E16\u754C\u79CD\u5B50 ${t} \xB7 \u5F53\u524D\u65F6\u95F4 ${e}`,this.el.sensitivity.value=String(i),this.el.sensitivityVal.textContent=`${Number(i).toFixed(2)}\xD7`,this.setSound(n),this.el.pause.classList.remove("hidden")}hidePause(){this.el.pause.classList.add("hidden")}setSound(t){let e=this.el.soundToggle;e.classList.toggle("on",!!t),e.setAttribute("aria-pressed",t?"true":"false"),e.querySelector("span").textContent=t?"\u5F00\u542F":"\u5173\u95ED"}flashPauseSaved(t="\u8FDB\u5EA6\u5DF2\u4FDD\u5B58"){let e=this.el.saveBtn,i=e.querySelector("span");i&&(clearTimeout(this._saveBtnTimer),i.textContent=t,e.classList.add("saved"),this._saveBtnTimer=setTimeout(()=>{i.textContent="\u7ACB\u5373\u4FDD\u5B58\u8FDB\u5EA6",e.classList.remove("saved")},1500))}showDeath({cause:t="\u5192\u9669\u7ED3\u675F\u4E86",time:e="00:00"}={}){this.el.deathCause.textContent=t,this.el.deathTime.textContent=e,this.el.death.classList.remove("hidden")}hideDeath(){this.el.death.classList.add("hidden")}};var Ao=class{constructor(){this.ctx=null,this.master=null,this.noiseBuffer=null,this.enabled=!0}ensure(){if(this.ctx)return!0;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.5:0,this.master.connect(this.ctx.destination);let e=Math.floor(this.ctx.sampleRate*1.2),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return this.noiseBuffer=i,!0}catch{return this.ctx=null,!1}}resume(){this.ensure()&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setEnabled(t){this.enabled=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.02)}_ready(){return!this.enabled||!this.ensure()?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0)}_noise({duration:t=.12,gain:e=.3,filterType:i="bandpass",freq:n=800,q:r=.9,freqEnd:o=null,delay:a=0}){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.noiseBuffer,h.playbackRate.value=.8+Math.random()*.4;let d=l.createBiquadFilter();d.type=i,d.frequency.setValueAtTime(n,c),o&&d.frequency.exponentialRampToValueAtTime(Math.max(40,o),c+t),d.Q.value=r;let u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(e,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(d).connect(u).connect(this.master),h.start(c,Math.random()*.5,t+.05)}_tone({freq:t=180,freqEnd:e=90,duration:i=.12,gain:n=.2,type:r="sine",delay:o=0}){let a=this.ctx,l=a.currentTime+o,c=a.createOscillator();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(30,e),l+i);let h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.03)}_profile(t){switch(t){case"wood":return{freq:380,tone:165,gain:.34,q:1.1};case"grass":return{freq:620,tone:110,gain:.3,q:.6};case"sand":return{freq:1500,tone:90,gain:.22,q:.5};case"glass":return{freq:2200,tone:720,gain:.3,q:1.6};case"water":return{freq:700,tone:180,gain:.25,q:.5};default:return{freq:780,tone:120,gain:.38,q:1}}}breakBlock(t="stone"){if(!this._ready())return;let e=this._profile(t);if(t==="glass"){this._noise({duration:.2,gain:e.gain,filterType:"highpass",freq:e.freq,q:.8}),this._tone({freq:1900,freqEnd:900,duration:.16,gain:.12,type:"triangle"}),this._tone({freq:2600,freqEnd:1400,duration:.12,gain:.08,type:"sine",delay:.03});return}this._noise({duration:.13,gain:e.gain,filterType:t==="sand"?"highpass":"bandpass",freq:e.freq,q:e.q,freqEnd:e.freq*.6}),this._tone({freq:e.tone,freqEnd:e.tone*.55,duration:.11,gain:.16,type:"sine"})}placeBlock(t="stone"){if(!this._ready())return;let e=this._profile(t);this._noise({duration:.08,gain:e.gain*.8,filterType:"bandpass",freq:e.freq*.85,q:e.q,freqEnd:e.freq*.5}),this._tone({freq:e.tone*1.15,freqEnd:e.tone*.7,duration:.08,gain:.15,type:"sine"})}step(t="grass"){if(!this._ready())return;let e=this._profile(t);this._noise({duration:.065,gain:e.gain*.34,filterType:"bandpass",freq:e.freq*(.8+Math.random()*.25),q:e.q})}jump(){this._ready()&&this._noise({duration:.07,gain:.12,filterType:"bandpass",freq:420,q:.7})}hurt(){this._ready()&&(this._tone({freq:240,freqEnd:105,duration:.24,gain:.3,type:"sawtooth"}),this._noise({duration:.16,gain:.2,filterType:"lowpass",freq:520,q:.7}))}splash(){this._ready()&&this._noise({duration:.32,gain:.3,filterType:"lowpass",freq:1600,q:.5,freqEnd:380})}click(){this._ready()&&this._tone({freq:660,freqEnd:880,duration:.05,gain:.09,type:"triangle"})}swordSwing(){this._ready()&&(this._noise({duration:.16,gain:.16,filterType:"bandpass",freq:1500,q:.8,freqEnd:520}),this._tone({freq:420,freqEnd:260,duration:.1,gain:.04,type:"triangle"}))}hitMob(t="melee"){if(this._ready()){if(t==="arrow"){this._noise({duration:.06,gain:.25,filterType:"highpass",freq:1400,q:.8}),this._tone({freq:300,freqEnd:170,duration:.07,gain:.16,type:"square"});return}this._noise({duration:.1,gain:.32,filterType:"bandpass",freq:640,q:.9,freqEnd:360}),this._tone({freq:190,freqEnd:95,duration:.11,gain:.26,type:"triangle"})}}bowRelease(t=1){if(!this._ready())return;let e=Math.min(1,Math.max(.15,t));this._tone({freq:240+e*90,freqEnd:120,duration:.16,gain:.16,type:"triangle"}),this._noise({duration:.13,gain:.12+e*.1,filterType:"bandpass",freq:1700,q:1.1,freqEnd:700})}arrowHit(t="block"){this._ready()&&(this._noise({duration:.06,gain:.16,filterType:"bandpass",freq:t==="block"?1100:800,q:1.2}),t==="block"&&this._tone({freq:220,freqEnd:150,duration:.05,gain:.08,type:"triangle"}))}fireball(){this._ready()&&(this._noise({duration:.34,gain:.22,filterType:"bandpass",freq:420,q:.7,freqEnd:1400}),this._tone({freq:150,freqEnd:260,duration:.22,gain:.1,type:"sawtooth"}))}fireHit(){this._ready()&&(this._noise({duration:.26,gain:.34,filterType:"lowpass",freq:1700,q:.6,freqEnd:320}),this._tone({freq:180,freqEnd:70,duration:.2,gain:.2,type:"sine"}))}rockWindup(){this._ready()&&(this._tone({freq:85,freqEnd:62,duration:.6,gain:.22,type:"sawtooth"}),this._noise({duration:.55,gain:.16,filterType:"lowpass",freq:260,q:.8,freqEnd:420}))}wolfLunge(){this._ready()&&(this._noise({duration:.16,gain:.22,filterType:"bandpass",freq:980,q:1.5,freqEnd:480}),this._tone({freq:520,freqEnd:260,duration:.14,gain:.12,type:"sawtooth"}))}mobDeath(t={}){if(!this._ready())return;let e=!!t.boss,i=e?.75:.24;this._noise({duration:i,gain:e?.42:.28,filterType:"lowpass",freq:e?900:1100,q:.7,freqEnd:e?120:320}),this._tone({freq:e?130:330,freqEnd:e?46:110,duration:i*.9,gain:e?.34:.18,type:"sawtooth"})}bossRoar(){this._ready()&&(this._tone({freq:110,freqEnd:52,duration:.9,gain:.36,type:"sawtooth"}),this._tone({freq:165,freqEnd:78,duration:.8,gain:.2,type:"square",delay:.05}),this._noise({duration:.9,gain:.25,filterType:"lowpass",freq:420,q:.8,freqEnd:160}))}bossWindup(){this._ready()&&this._noise({duration:.5,gain:.2,filterType:"lowpass",freq:180,q:.9,freqEnd:520})}bossSlam(){this._ready()&&(this._noise({duration:.5,gain:.46,filterType:"lowpass",freq:700,q:.6,freqEnd:100}),this._tone({freq:72,freqEnd:36,duration:.5,gain:.42,type:"sine"}))}bossThrow(){this._ready()&&this._noise({duration:.32,gain:.22,filterType:"bandpass",freq:300,q:.7,freqEnd:900})}bossImpact(){this._ready()&&(this._noise({duration:.42,gain:.42,filterType:"lowpass",freq:900,q:.6,freqEnd:140}),this._tone({freq:88,freqEnd:42,duration:.42,gain:.36,type:"sine"}))}potion(){this._ready()&&(this._tone({freq:420,freqEnd:760,duration:.18,gain:.14,type:"sine"}),this._tone({freq:620,freqEnd:980,duration:.2,gain:.11,type:"sine",delay:.12}),this._noise({duration:.22,gain:.08,filterType:"bandpass",freq:900,q:1.6}))}crystal(){this._ready()&&(this._tone({freq:1040,freqEnd:1560,duration:.16,gain:.15,type:"triangle"}),this._tone({freq:1560,freqEnd:2080,duration:.22,gain:.11,type:"sine",delay:.07}))}quest(){if(!this._ready())return;[523,659,784,1047].forEach((e,i)=>this._tone({freq:e,freqEnd:e*1.01,duration:.26,gain:.13,type:"triangle",delay:i*.1}))}purchase(){this._ready()&&(this._tone({freq:880,freqEnd:1175,duration:.12,gain:.12,type:"triangle"}),this._tone({freq:1175,freqEnd:1568,duration:.16,gain:.1,type:"sine",delay:.08}))}deny(){this._ready()&&this._tone({freq:170,freqEnd:120,duration:.16,gain:.12,type:"square"})}bloodMoonStart(){this._ready()&&(this._tone({freq:98,freqEnd:73,duration:1.8,gain:.3,type:"sawtooth"}),this._tone({freq:147,freqEnd:110,duration:1.6,gain:.18,type:"triangle",delay:.18}),this._noise({duration:1.6,gain:.16,filterType:"lowpass",freq:500,q:.8,freqEnd:120}))}meteorImpact(){this._ready()&&(this._tone({freq:1200,freqEnd:260,duration:.35,gain:.12,type:"triangle"}),this._noise({duration:.45,gain:.36,filterType:"lowpass",freq:1600,q:.6,freqEnd:140}),this._tone({freq:84,freqEnd:40,duration:.42,gain:.3,type:"sine"}))}eventEnd(){this._ready()&&(this._tone({freq:392,freqEnd:392,duration:.35,gain:.11,type:"triangle"}),this._tone({freq:523,freqEnd:523,duration:.45,gain:.1,type:"triangle",delay:.16}))}starfallStart(){this._ready()&&(this._tone({freq:660,freqEnd:990,duration:.5,gain:.12,type:"sine"}),this._tone({freq:990,freqEnd:1320,duration:.6,gain:.09,type:"triangle",delay:.14}),this._noise({duration:1.1,gain:.14,filterType:"bandpass",freq:2400,q:1.2,freqEnd:520}))}meteorWhoosh(){this._ready()&&this._noise({duration:.65,gain:.14,filterType:"bandpass",freq:2e3,q:1.1,freqEnd:320})}};var Kl=.001,Ns=class{constructor(t=new R(0,40,0)){this.spawn=t.clone(),this.pos=t.clone(),this.vel=new R,this.yaw=0,this.pitch=0,this.width=Ht.width,this.height=Ht.height,this.eyeHeight=Ht.eyeHeight,this.health=Ht.maxHealth,this.air=Ht.maxAir,this.onGround=!1,this.inWater=!1,this.headInWater=!1,this.flying=!1,this.sprinting=!1,this.fallDistance=0,this.walkDistance=0,this.stepDistance=0,this.horizontalSpeed=0,this.invulnerable=1,this.hurtTime=0,this.lastDamageTime=-100,this.regenTimer=0,this.drownTimer=0,this.playTime=0,this.dead=!1,this.deathCause="",this.healthChanged=!0,this.spawnYaw=0,this.speedMul=1}setSpawn(t,e=this.yaw){this.spawn.copy(t),this.spawnYaw=e}resetAt(t,e=0){this.spawn.copy(t),this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.spawnYaw=e,this.pitch=0,this.health=Ht.maxHealth,this.air=Ht.maxAir,this.onGround=!1,this.inWater=!1,this.headInWater=!1,this.flying=!1,this.sprinting=!1,this.fallDistance=0,this.walkDistance=0,this.stepDistance=0,this.horizontalSpeed=0,this.invulnerable=1.2,this.hurtTime=0,this.lastDamageTime=-100,this.regenTimer=0,this.drownTimer=0,this.dead=!1,this.deathCause="",this.healthChanged=!0}respawn(){this.pos.copy(this.spawn),this.vel.set(0,0,0),this.yaw=this.spawnYaw,this.pitch=0,this.health=Ht.maxHealth,this.air=Ht.maxAir,this.onGround=!1,this.inWater=!1,this.headInWater=!1,this.flying=!1,this.sprinting=!1,this.fallDistance=0,this.invulnerable=1.5,this.hurtTime=0,this.lastDamageTime=-100,this.regenTimer=0,this.drownTimer=0,this.dead=!1,this.deathCause="",this.healthChanged=!0}toggleFly(){return this.dead?!1:(this.flying=!this.flying,this.fallDistance=0,this.flying&&(this.onGround=!1,this.vel.y<0&&(this.vel.y=0)),this.flying)}getEyePosition(t=new R,e=0){return t.set(this.pos.x,this.pos.y+this.eyeHeight+e,this.pos.z)}getForward(t=new R){let e=Math.cos(this.pitch);return t.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e).normalize()}collides(t,e,i,n){let r=this.width/2-Kl,o=Math.floor(t-r),a=Math.floor(t+r),l=Math.floor(e+Kl),c=Math.floor(e+this.height-Kl),h=Math.floor(i-r),d=Math.floor(i+r);for(let u=l;u<=c;u++)if(!(u<0||u>=80)){for(let f=h;f<=d;f++)for(let g=o;g<=a;g++)if(hs(n.getBlock(g,u,f)))return!0}return!1}hurt(t,e,i=null){return this.dead||t<=0||this.invulnerable>0&&e!=="void"?!1:(this.health=Math.max(0,this.health-t),this.healthChanged=!0,this.invulnerable=.55,this.hurtTime=.38,this.lastDamageTime=this.playTime,this.regenTimer=0,i?.onHurt?.(t,e),this.health<=0&&(this.dead=!0,this.deathCause=e,this.vel.set(0,0,0),i?.onDeath?.(e)),!0)}update(t,e,i,n={}){if(this.dead)return;t=Math.min(t,.05),this.playTime+=t,this.invulnerable=Math.max(0,this.invulnerable-t),this.hurtTime=Math.max(0,this.hurtTime-t);let r=(e.down("KeyW")?1:0)-(e.down("KeyS")?1:0),o=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0),a=e.down("Space"),l=e.down("ShiftLeft")||e.down("ShiftRight"),c=r,h=o,d=Math.hypot(c,h);d>1&&(c/=d,h/=d);let u=i.getBlock(Math.floor(this.pos.x),Math.floor(this.pos.y+.15),Math.floor(this.pos.z)),f=i.getBlock(Math.floor(this.pos.x),Math.floor(this.pos.y+.9),Math.floor(this.pos.z)),g=this.inWater;this.inWater=u===N.WATER||f===N.WATER,this.inWater&&!g&&this.vel.y<-4.5&&n.onSplash?.(),this.headInWater=i.getBlock(Math.floor(this.pos.x),Math.floor(this.pos.y+this.eyeHeight-.06),Math.floor(this.pos.z))===N.WATER,this.sprinting=l&&r>0&&!this.flying&&!this.inWater;let x=Math.sin(this.yaw),m=Math.cos(this.yaw),p=-x*c+m*h,b=-m*c-x*h,v;this.flying?v=Ht.flySpeed:this.inWater?v=Ht.waterSpeed*this.speedMul:v=(this.sprinting?Ht.sprintSpeed:Ht.walkSpeed)*this.speedMul,this.flying&&(l||a)&&(c!==0||h!==0)&&(v*=1.25);let _=p*v,P=b*v,T=Math.max(1,Math.min(6,Math.ceil(t/.0125))),A=t/T,I=!1,S=!1;for(let M=0;M<T&&!this.dead;M++){let C=c!==0||h!==0,H;this.flying?H=10:this.inWater?H=7:this.onGround?H=C?16:15:H=3.4;let O=1-Math.exp(-H*A);if(this.vel.x+=(_-this.vel.x)*O,this.vel.z+=(P-this.vel.z)*O,this.flying){let Ct=((a?1:0)-(l?1:0))*8.5;this.vel.y+=(Ct-this.vel.y)*(1-Math.exp(-10*A))}else this.inWater?(a?(this.vel.y+=30*A,this.vel.y>3.6&&(this.vel.y=3.6)):this.vel.y-=9*A,this.vel.y*=Math.exp(-3*A),this.vel.y<-4.5&&(this.vel.y=-4.5)):(this.vel.y-=Ht.gravity*A,this.vel.y<-52&&(this.vel.y=-52),a&&this.onGround&&(this.vel.y=Ht.jumpSpeed,this.onGround=!1,I=!0));let W=!1,$=!1,V=this.pos.x+this.vel.x*A;this.collides(V,this.pos.y,this.pos.z,i)?(W=!0,this.vel.x=0):this.pos.x=V;let Q=this.pos.z+this.vel.z*A;this.collides(this.pos.x,this.pos.y,Q,i)?($=!0,this.vel.z=0):this.pos.z=Q,this.inWater&&a&&(W||$)&&this.vel.y<5.8&&(this.vel.y=6.6);let G=this.vel.y,it=this.pos.y+this.vel.y*A,rt=!1;if(this.collides(this.pos.x,it,this.pos.z,i)?(this.vel.y<0&&(rt=!0,this.onGround=!0),this.vel.y=0):(this.pos.y=it,this.onGround=!1),!this.flying&&!this.inWater){if(G<0&&(this.fallDistance+=-G*A),rt){let ut=this.fallDistance;if(ut>3.7){let Ct=Math.max(1,Math.floor(ut-3));this.hurt(Ct,"fall",n),ut>5&&(S=!0)}else ut>.8&&(S=!0);this.fallDistance=0}}else this.fallDistance=0}if(I&&n.onJump?.(),S&&!this.dead&&n.onLand?.(),this.horizontalSpeed=Math.hypot(this.vel.x,this.vel.z),this.onGround&&!this.flying&&!this.inWater&&this.horizontalSpeed>.6&&(this.stepDistance+=this.horizontalSpeed*t,this.stepDistance>2.25)){this.stepDistance=0;let M=i.getBlock(Math.floor(this.pos.x),Math.floor(this.pos.y-.25),Math.floor(this.pos.z));M!==0&&n.onFootstep?.(ke(M).sound||"grass")}this.dead||(this.headInWater?(this.air=Math.max(0,this.air-t),this.air<=0?(this.drownTimer+=t,this.drownTimer>=1&&(this.drownTimer=0,this.hurt(2,"drown",n))):this.drownTimer=0):(this.air=Math.min(Ht.maxAir,this.air+t*5),this.drownTimer=0),!this.dead&&(this.health<Ht.maxHealth&&this.playTime-this.lastDamageTime>6?(this.regenTimer+=t,this.regenTimer>=2.5&&(this.regenTimer=0,this.health=Math.min(Ht.maxHealth,this.health+1),this.healthChanged=!0)):this.regenTimer=0,this.pos.y<-8&&this.hurt(100,"void",n)))}toJSON(){return{x:this.pos.x,y:this.pos.y,z:this.pos.z,yaw:this.yaw,pitch:this.pitch,health:this.health,air:this.air,flying:this.flying,spawn:{x:this.spawn.x,y:this.spawn.y,z:this.spawn.z},spawnYaw:this.spawnYaw,playTime:this.playTime}}load(t){if(!t||typeof t!="object")return;let e=(a,l)=>typeof a=="number"&&Number.isFinite(a)?a:l,i=t.spawn||{};this.spawn.set(e(i.x,this.spawn.x),e(i.y,this.spawn.y),e(i.z,this.spawn.z)),this.spawnYaw=e(t.spawnYaw,0);let n=e(t.x,this.spawn.x),r=e(t.y,this.spawn.y),o=e(t.z,this.spawn.z);(r<1||r>100)&&(n=this.spawn.x,r=this.spawn.y,o=this.spawn.z),this.pos.set(n,r,o),this.vel.set(0,0,0),this.yaw=e(t.yaw,0),this.pitch=te(e(t.pitch,0),-1.55,1.55),this.health=te(Math.round(e(t.health,Ht.maxHealth)),1,Ht.maxHealth),this.air=te(e(t.air,Ht.maxAir),0,Ht.maxAir),this.flying=!!t.flying,this.playTime=Math.max(0,e(t.playTime,0)),this.lastDamageTime=-100,this.invulnerable=1,this.hurtTime=0,this.dead=!1,this.healthChanged=!0,this.fallDistance=0}};var Pe=(s,t)=>({id:s,count:t});function sd(s){if(!s||typeof s!="object")return null;let t=Number(s.id),e=Math.floor(Number(s.count));if(!Number.isInteger(t)||t<=0||!Number.isFinite(e)||e<=0)return null;let i=ke(t);return!i||!i.collectible?null:{id:t,count:Math.min(cs,e)}}var Us=class{constructor(t=null){this.hotbar=new Array(yi).fill(null),this.storage=new Array(wn).fill(null),this.selected=0,t?this.load(t):this.loadStarter()}loadStarter(){this.hotbar=[Pe(N.GRASS,32),Pe(N.DIRT,32),Pe(N.STONE,32),Pe(N.PLANKS,32),Pe(N.LOG,24),Pe(N.GLASS,24),Pe(N.BRICK,24),Pe(N.SAND,24),Pe(N.GLOWSTONE,12)],this.storage=new Array(wn).fill(null),this.storage[0]=Pe(N.COBBLESTONE,48),this.storage[1]=Pe(N.LEAVES,32),this.storage[2]=Pe(N.SANDSTONE,24),this.storage[3]=Pe(N.SNOW,24),this.storage[4]=Pe(N.CACTUS,12),this.storage[5]=Pe(N.COAL_ORE,16),this.storage[6]=Pe(N.IRON_ORE,16),this.storage[8]=Pe(N.GLOWSTONE,16),this.selected=0}getSelected(){return this.hotbar[this.selected]||null}select(t){return t>=0&&t<yi&&(this.selected=t),this.selected}selectOffset(t){return this.selected=(this.selected+t+yi)%yi,this.selected}add(t,e=1){if(!ke(t).collectible)return e;let i=e;for(let n of[this.hotbar,this.storage])for(let r=0;r<n.length&&i>0;r++){let o=n[r];if(o&&o.id===t&&o.count<cs){let a=Math.min(cs-o.count,i);o.count+=a,i-=a}}for(let n of[this.hotbar,this.storage])for(let r=0;r<n.length&&i>0;r++)if(!n[r]){let o=Math.min(cs,i);n[r]=Pe(t,o),i-=o}return i}consumeSelected(){let t=this.hotbar[this.selected];if(!t)return null;let e=t.id;return t.count-=1,t.count<=0&&(this.hotbar[this.selected]=null),e}swapStorageWithSelected(t){if(t<0||t>=wn)return;let e=this.storage[t],i=this.hotbar[this.selected];if(e&&i&&e.id===i.id){let n=cs-i.count;if(n>0){let r=Math.min(n,e.count);i.count+=r,e.count-=r,e.count<=0&&(this.storage[t]=null);return}}this.storage[t]=i,this.hotbar[this.selected]=e}pickBlock(t){let e=this.hotbar.findIndex(n=>n&&n.id===t);if(e>=0)return this.selected=e,!0;let i=this.storage.findIndex(n=>n&&n.id===t);return i>=0?(this.swapStorageWithSelected(i),!0):!1}countOf(t){let e=0;for(let i of[this.hotbar,this.storage])for(let n of i)n&&n.id===t&&(e+=n.count);return e}isFull(){return this.hotbar.every(t=>t)&&this.storage.every(t=>t)}toJSON(){let t=e=>e.map(i=>i?{id:i.id,count:i.count}:null);return{hotbar:t(this.hotbar),storage:t(this.storage),selected:this.selected}}load(t){let e=Array.isArray(t.hotbar)?t.hotbar:[],i=Array.isArray(t.storage)?t.storage:[];for(let n=0;n<yi;n++)this.hotbar[n]=sd(e[n]);for(let n=0;n<wn;n++)this.storage[n]=sd(i[n]);this.selected=Math.min(yi-1,Math.max(0,Math.floor(Number(t.selected)||0)))}};var Ro=class{constructor(t){this.canvas=t,this.keys=new Set,this.mouse={left:!1,right:!1},this.pointerLocked=!1,this.callbacks={},this._bind()}on(t,e){this.callbacks[t]=e}down(t){return this.keys.has(t)}clear(){this.keys.clear(),this.mouse.left=!1,this.mouse.right=!1}_isTyping(t){if(!t||!t.tagName)return!1;let e=t.tagName.toLowerCase();return e==="input"||e==="textarea"||t.isContentEditable}_bind(){window.addEventListener("keydown",t=>{this._isTyping(t.target)||(this.keys.add(t.code),this.callbacks.keydown?.(t))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.callbacks.keyup?.(t)}),window.addEventListener("blur",()=>{this.clear()}),window.addEventListener("mousedown",t=>{this.mouse.left=t.button===0,this.mouse.right=t.button===2,this.callbacks.mousedown?.(t)}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouse.left=!1),t.button===2&&(this.mouse.right=!1),this.callbacks.mouseup?.(t)}),window.addEventListener("mousemove",t=>{this.callbacks.mousemove?.(t)}),window.addEventListener("wheel",t=>{this.callbacks.wheel?.(t)},{passive:!1}),window.addEventListener("contextmenu",t=>{this.callbacks.contextmenu?this.callbacks.contextmenu(t):t.preventDefault()}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.callbacks.lockchange?.(this.pointerLocked)}),document.addEventListener("pointerlockerror",()=>{this.callbacks.lockerror?.()})}};var Lg=new Ut(1,1,1);function Dg(){let s=[];return{entries:s,make:(e,i=null,n=1,r={})=>{let o=new Ze({color:e,...r});return i!==null&&(o.emissive.set(i),o.emissiveIntensity=n),s.push({mat:o,baseColor:new st(e),baseEmissive:o.emissive.clone(),baseIntensity:o.emissiveIntensity}),o}}}function X(s,t,e,i,n,r,o,a){let l=new Pt(Lg,t);return l.scale.set(e,i,n),l.position.set(r,o,a),s.add(l),l}function rd(s,t){let{make:e}=t,i=e("#69c754"),n=e("#b4ef8c"),r=e("#3f8f37"),o=e("#8fe667"),a=e("#15241a"),l=new Rt;s.add(l),X(l,i,.62,.5,.6,0,.4,0),X(l,n,.42,.28,.05,0,.38,-.305),X(l,a,.085,.11,.045,-.16,.48,-.33),X(l,a,.085,.11,.045,.16,.48,-.33),X(l,e("#ffb3a7"),.08,.05,.04,-.25,.36,-.32),X(l,e("#ffb3a7"),.08,.05,.04,.25,.36,-.32);let c=X(l,r,.08,.22,.08,0,.72,.02);c.rotation.z=.15;let h=new Rt;h.position.set(-.22,.65,.03),l.add(h),X(h,o,.12,.3,.18,0,.12,0),h.rotation.z=.55;let d=new Rt;d.position.set(.22,.65,.03),l.add(d),X(d,o,.12,.3,.18,0,.12,0),d.rotation.z=-.55;let u=X(l,o,.24,.07,.16,.11,.86,.02);u.rotation.z=-.35;let f=X(l,r,.18,.12,.22,-.18,.06,-.04),g=X(l,r,.18,.12,.22,.18,.06,-.04);return{body:l,parts:{body:l,earL:h,earR:d,footL:f,footR:g}}}function kg(s,t){let{make:e}=t,i=e("#7a828c"),n=e("#9aa3ad"),r=e("#575e67"),o=e("#4b525b"),a=e("#ffb45e","#ff9a3d",.85),l=new Rt;s.add(l),X(l,i,1.12,.52,1.28,0,.58,0),X(l,r,1.2,.16,1.34,0,.32,0),X(l,n,.86,.2,.38,0,.93,-.36),X(l,n,.98,.24,.42,0,.95,.06),X(l,n,.78,.18,.38,0,.92,.45),X(l,r,.7,.12,.3,.06,1.1,.06),X(l,a,.12,.12,.12,-.4,.86,-.2),X(l,a,.1,.1,.1,.36,.8,.28),X(l,a,.09,.09,.09,.22,.66,-.66);let c=new Rt;c.position.set(0,.52,-.74),l.add(c),X(c,i,.56,.4,.42,0,0,-.02),X(c,r,.5,.12,.16,0,-.2,-.18),X(c,a,.1,.09,.05,-.15,.06,-.24),X(c,a,.1,.09,.05,.15,.06,-.24);let h=[];for(let[d,u]of[[-.52,-.42],[.52,-.42],[-.52,.42],[.52,.42]])h.push(X(l,o,.24,.34,.28,d,.17,u));return{body:l,parts:{body:l,head:c,legs:h}}}function Ng(s,t){let{make:e}=t,i=e("#2c3a66"),n=e("#1c2648"),r=e("#3c5285"),o=e("#5a6b96"),a=e("#93f4ff","#58d8ff",1.15),l=new Rt;s.add(l);let c=new Rt;c.position.set(-.14,.74,0),l.add(c),X(c,n,.22,.72,.24,0,-.36,0),X(c,i,.24,.18,.26,0,-.06,0);let h=new Rt;h.position.set(.14,.74,0),l.add(h),X(h,n,.22,.72,.24,0,-.36,0),X(h,i,.24,.18,.26,0,-.06,0),X(l,i,.56,.72,.32,0,1.1,0),X(l,r,.6,.22,.36,0,1.38,0),X(l,n,.5,.12,.34,0,.76,0),X(l,a,.12,.16,.04,0,1.12,-.17),X(l,a,.26,.05,.04,0,1.25,-.18);let d=new Rt;d.position.set(-.37,1.38,0),l.add(d),X(d,i,.18,.62,.22,0,-.28,0),X(d,o,.2,.16,.24,0,-.64,-.02),X(d,r,.22,.16,.26,0,-.06,0);let u=new Rt;u.position.set(.37,1.38,0),l.add(u),X(u,i,.18,.62,.22,0,-.28,0),X(u,o,.2,.16,.24,0,-.64,-.02),X(u,r,.22,.16,.26,0,-.06,0);let f=new Rt;return f.position.set(0,1.84,0),l.add(f),X(f,o,.46,.46,.44,0,0,0),X(f,n,.5,.16,.48,0,.22,.01),X(f,n,.14,.28,.46,.2,.06,.02),X(f,a,.1,.07,.05,-.11,.02,-.225),X(f,a,.1,.07,.05,.11,.02,-.225),X(f,n,.16,.04,.04,0,-.13,-.225),{body:l,parts:{body:l,head:f,armL:d,armR:u,legL:c,legR:h}}}function Ug(s,t){let{make:e}=t,i=e("#3d4c69"),n=e("#28344e"),r=e("#5e7598"),o=e("#9ef4ff","#63dcff",1.2),a=new Rt;s.add(a),X(a,i,.46,.42,.95,0,.58,0),X(a,r,.32,.12,.66,0,.81,.02),X(a,n,.4,.3,.18,0,.56,-.46),X(a,r,.3,.2,.12,0,.52,-.5);let l=new Rt;l.position.set(0,.72,-.62),a.add(l),X(l,i,.4,.36,.4,0,0,0),X(l,n,.22,.17,.24,0,-.1,-.28),X(l,e("#10151f"),.1,.07,.06,0,-.04,-.405),X(l,o,.08,.055,.05,-.12,.06,-.205),X(l,o,.08,.055,.05,.12,.06,-.205),X(l,n,.1,.2,.09,-.14,.25,.06),X(l,n,.1,.2,.09,.14,.25,.06);let c=[];for(let[d,u]of[[-.16,-.32],[.16,-.32],[-.16,.32],[.16,.32]]){let f=new Rt;f.position.set(d,.42,u),a.add(f),X(f,i,.14,.4,.16,0,-.19,0),X(f,n,.16,.1,.2,0,-.37,-.02),c.push(f)}let h=new Rt;return h.position.set(0,.7,.45),a.add(h),X(h,n,.13,.13,.46,0,.05,.22),X(h,r,.11,.11,.14,0,.12,.43),h.rotation.x=.45,{body:a,parts:{body:a,head:l,legs:c,tail:h}}}function Bg(s,t){let{make:e}=t,i=e("#3f7f4d"),n=e("#58a865"),r=e("#ff8a4c"),o=e("#ffc15e"),a=e("#ffe08a","#ff9a2e",1.35),l=e("#fff6cf","#ffc44d",1.6),c=new Rt;s.add(c),X(c,i,.15,.58,.15,0,.32,0);let h=X(c,n,.38,.07,.22,-.24,.2,0);h.rotation.z=.35;let d=X(c,n,.38,.07,.22,.24,.2,0);d.rotation.z=-.35,X(c,n,.1,.1,.26,0,.3,.14);let u=new Rt;u.position.set(0,.92,0),c.add(u);let f=[];for(let m=0;m<6;m++){let p=m/6*Math.PI*2,b=X(u,m%2===0?r:o,.2,.16,.28,Math.cos(p)*.27,.02+m%2*.05,Math.sin(p)*.27);b.rotation.y=-p,b.rotation.x=-.25,b.rotation.z=Math.cos(p)*.25,f.push(b)}let g=X(u,a,.34,.34,.34,0,.08,0);g.rotation.y=.6;let x=X(u,l,.16,.16,.16,0,.08,0);return x.rotation.set(.6,.6,0),{body:c,parts:{body:c,head:u,petals:f,coreMesh:g,hotMesh:x}}}function Og(s,t){let{make:e}=t,i=e("#1e5f7d"),n=e("#2a7fa0"),r=e("#3fb1c4"),o=e("#6ff2e6","#39d9d0",.95),a=e("#96fff2","#57f0e4",1.2),l=e("#0b1f2c"),c=new Rt;s.add(c),X(c,i,.72,.16,.86,0,0,0),X(c,n,.5,.1,.62,0,.1,-.02),X(c,o,.5,.05,.56,0,-.1,-.05),X(c,a,.1,.06,.1,-.17,.17,.04),X(c,a,.1,.06,.1,.17,.17,.04),X(c,a,.08,.06,.08,0,.18,.18);let h=new Rt;h.position.set(-.34,0,0),c.add(h),X(h,n,.78,.09,.52,-.38,0,.02),X(h,r,.32,.07,.3,-.76,-.01,.06),h.rotation.z=.12;let d=new Rt;d.position.set(.34,0,0),c.add(d),X(d,n,.78,.09,.52,.38,0,.02),X(d,r,.32,.07,.3,.76,-.01,.06),d.rotation.z=-.12,X(c,l,.07,.06,.05,-.22,.03,-.42),X(c,l,.07,.06,.05,.22,.03,-.42);let u=new Rt;return u.position.set(0,0,.42),c.add(u),X(u,i,.1,.07,.72,0,0,.34),X(u,a,.08,.06,.12,0,.01,.72),{body:c,parts:{body:c,wingL:h,wingR:d,tail:u}}}function Fg(s,t){let{make:e}=t,i=e("#6d7782"),n=e("#4f5862"),r=e("#8a95a0"),o=e("#ffd166","#ffb23d",1.2),a=e("#ffe08a","#ffc24a",1.4),l=new Rt;s.add(l);let c=new Rt;c.position.set(-.42,1.15,0),l.add(c),X(c,n,.52,.72,.58,0,-.34,0),X(c,i,.46,.45,.52,0,-.82,0),X(c,n,.6,.2,.72,0,-1.05,-.06);let h=new Rt;h.position.set(.42,1.15,0),l.add(h),X(h,n,.52,.72,.58,0,-.34,0),X(h,i,.46,.45,.52,0,-.82,0),X(h,n,.6,.2,.72,0,-1.05,-.06),X(l,i,1.46,1.12,.84,0,1.66,0),X(l,n,1.2,.2,.9,0,1.1,0),X(l,r,1.04,.56,.12,0,1.82,-.44),X(l,n,.72,.16,.1,0,2.14,-.46),X(l,n,.36,.14,.1,0,1.44,-.46),X(l,o,.3,.3,.12,0,1.74,-.5);let d=X(l,a,.14,.14,.08,0,1.74,-.555);d.rotation.z=.78,X(l,o,.12,.12,.08,-.4,1.56,-.46),X(l,o,.12,.12,.08,.4,1.56,-.46);let u=new Rt;u.position.set(-1.02,2.08,0),l.add(u),X(u,n,.58,.5,.66,-.04,.02,0),X(u,i,.44,.72,.5,-.04,-.42,0),X(u,n,.56,.62,.62,-.04,-1,-.04),X(u,o,.12,.34,.08,-.04,-.42,-.27),X(u,r,.6,.16,.66,-.04,-1.26,-.05);let f=new Rt;f.position.set(1.02,2.08,0),l.add(f),X(f,n,.58,.5,.66,.04,.02,0),X(f,i,.44,.72,.5,.04,-.42,0),X(f,n,.56,.62,.62,.04,-1,-.04),X(f,o,.12,.34,.08,.04,-.42,-.27),X(f,r,.6,.16,.66,.04,-1.26,-.05);let g=new Rt;g.position.set(0,2.62,0),l.add(g),X(g,i,.62,.52,.58,0,0,0),X(g,r,.66,.14,.62,0,.22,.02),X(g,n,.6,.12,.14,0,.12,-.3),X(g,n,.18,.2,.2,-.26,.34,0),X(g,n,.18,.2,.2,.26,.34,0);let x=X(g,a,.13,.08,.06,-.16,.02,-.3),m=X(g,a,.13,.08,.06,.16,.02,-.3);return X(g,n,.2,.05,.05,0,-.16,-.3),{body:l,parts:{body:l,head:g,armL:u,armR:f,legL:c,legR:h},setPhase:(()=>{let b=t.entries.filter(v=>v.mat===o||v.mat===a);return v=>{for(let _ of b)v===2?(_.baseColor.set("#ff7a52"),_.baseEmissive.set("#ff3b1e"),_.baseIntensity=1.55):(_.baseColor.set(_.mat===a?"#ffe08a":"#ffd166"),_.baseEmissive.set(_.mat===a?"#ffc24a":"#ffb23d"),_.baseIntensity=_.mat===a?1.4:1.2)}})()}}function od(s){let t=Dg(),e=new Rt;e.name=`mob_${s}`;let i=new Rt;e.add(i);let n;switch(s){case"mossling":n=rd(i,t);break;case"rockback":n=kg(i,t);break;case"duskwalker":n=Ng(i,t);break;case"swiftfang":n=Ug(i,t);break;case"emberbloom":n=Bg(i,t);break;case"glimmerray":n=Og(i,t);break;case"colossus":n=Fg(i,t);break;default:n=rd(i,t)}return{group:e,model:i,body:n.body,parts:n.parts,entries:t.entries,setPhase:n.setPhase||null}}function ad(s){for(let t of s.entries)t.mat.dispose()}var Co=.002,ld=new st(16730685),cd=new R;function zg(s,t,e){let i=Math.PI*2,n=((t-s+Math.PI)%i+i)%i-Math.PI;return s+n*e}var Io=class{constructor(t,e,i,n,r,o={}){this.mgr=t,this.game=t.game,this.world=t.world,this.type=e,this.def=An[e],this.opts=o,this.isBoss=!!this.def.boss,this.pos=new R(i,n,r),this.vel=new R,this.home=new R(i,n,r),this.aquaticHome=new R(i,n,r),this.radius=o.radius||this.def.radius,this.height=o.height||this.def.height,this.yaw=o.yaw!==void 0?o.yaw:Math.random()*Math.PI*2,this.aggro=o.aggro!==void 0?!!o.aggro:this.def.hostile,this.eventMinion=!!o.eventMinion,this.poi=o.poi||null,this.maxHp=this.def.hp,this.hp=this.maxHp,this.alive=!0,this.dying=!1,this.deathT=0,this.deathCause="",this.remove=!1,this.onGround=!1,this.burning=!1,this.burnFx=0,this.age=0,this.state="idle",this.stateTime=0,this.hurtFlash=0,this.invuln=0,this.attackAnim=0,this.moveAmt=0,this.walkPhase=Math.random()*6,this.idlePhase=Math.random()*6,this.wanderTimer=.4+Math.random()*2,this.wanderAngle=Math.random()*Math.PI*2,this.fleeTimer=0,this.lostTimer=0,this.orbitDir=Math.random()<.5?1:-1,this.attackCooldown=.5+Math.random()*.8,this.fireCooldown=1+Math.random()*.8,this.slamCooldown=.7+Math.random()*.5,this.boulderCooldown=1.8+Math.random()*1,this.lungeCooldown=.7+Math.random()*.9,this.shockCooldown=.5,this.aggroTimer=0,this.charge=0,this.phase=1,this.lungeDir=new R,this.lungeTimer=0,this.lungeHit=!1,this.swimAngle=Math.random()*Math.PI*2,this.swimRadius=2+Math.random()*4,this.swimTimer=0,this.bobPhase=Math.random()*6,this.beachTimer=0,this.modelInfo=od(e),this.group=this.modelInfo.group,this.model=this.modelInfo.model,this.parts=this.modelInfo.parts,this.group.position.copy(this.pos),this.group.rotation.y=this.yaw,e==="emberbloom"&&(this.group.position.y=this.pos.y),this.game.scene.add(this.group)}getAimPoint(t=cd){return this.def.aquatic?t.copy(this.pos):t.set(this.pos.x,this.pos.y+this.height*.58,this.pos.z)}getHitbox(){return this.def.aquatic?{cy:this.pos.y,halfH:.5,r:this.radius}:{cy:this.pos.y+this.height*.5,halfH:this.height*.5,r:this.radius}}collidesAt(t,e,i){let n=this.world,r=this.radius-Co,o=this.height,a=Math.floor(t-r),l=Math.floor(t+r),c=Math.floor(e+Co),h=Math.floor(e+o-Co),d=Math.floor(i-r),u=Math.floor(i+r);for(let f=c;f<=h;f++)for(let g=d;g<=u;g++)for(let x=a;x<=l;x++)if(hs(n.getBlock(x,f,g)))return!0;return!1}setDesired(t,e,i,n,r=8){let o=1-Math.exp(-r*n);this.vel.x+=(t*i-this.vel.x)*o,this.vel.z+=(e*i-this.vel.z)*o}faceDir(t,e,i,n=9){Math.abs(t)+Math.abs(e)<1e-5||(this.yaw=zg(this.yaw,Math.atan2(-t,-e),1-Math.exp(-n*i)))}faceTarget(t,e,i,n=9){this.faceDir(t,e,i,n)}wander(t,e,i){if(this.wanderTimer-=t,this.wanderTimer<=0&&(this.wanderTimer=2.2+Math.random()*3.2,Math.random()<.35?this.wanderAngle=null:this.wanderAngle=Math.random()*Math.PI*2,this.wanderDuration=.8+Math.random()*1.6),this.wanderAngle===null){this.setDesired(0,0,e,t,9);return}let n=Math.cos(this.wanderAngle),r=Math.sin(this.wanderAngle),o=this.home.x-this.pos.x,a=this.home.z-this.pos.z,l=Math.hypot(o,a);l>i&&(n=o/l,r=a/l,this.wanderAngle=Math.atan2(r,n)),this.setDesired(n,r,e,t,7),this.faceDir(n,r,t,7)}groundMove(t){let e=this.world,i=this.radius-Co,n=this.height,r=(l,c,h)=>this.collidesAt(l,c,h);if(e.getBlock(Math.floor(this.pos.x),Math.floor(this.pos.y+.25),Math.floor(this.pos.z))===N.WATER?(this.vel.y+=28*t,this.vel.y>1.8&&(this.vel.y=1.8),this.vel.y*=Math.exp(-2.4*t),this.vel.x*=Math.exp(-1.8*t),this.vel.z*=Math.exp(-1.8*t)):(this.vel.y-=26*t,this.vel.y<-42&&(this.vel.y=-42)),Math.abs(this.vel.x)>1e-5){let l=this.pos.x+this.vel.x*t;r(l,this.pos.y,this.pos.z)?this.onGround&&!r(l,this.pos.y+1.02,this.pos.z)&&!r(this.pos.x,this.pos.y+1.02,this.pos.z)?(this.pos.x=l,this.pos.y+=1.02):this.vel.x=0:this.pos.x=l}if(Math.abs(this.vel.z)>1e-5){let l=this.pos.z+this.vel.z*t;r(this.pos.x,this.pos.y,l)?this.onGround&&!r(this.pos.x,this.pos.y+1.02,l)&&!r(this.pos.x,this.pos.y+1.02,this.pos.z)?(this.pos.z=l,this.pos.y+=1.02):this.vel.z=0:this.pos.z=l}let a=this.pos.y+this.vel.y*t;r(this.pos.x,a,this.pos.z)?(this.vel.y<0&&(this.onGround=!0),this.vel.y=0):(this.pos.y=a,this.onGround=!1)}takeDamage(t,e={}){if(!this.alive||this.invuln>0)return 0;let i=e.kind||"melee",n=t,r=this.def.armor||0;if(i==="melee"?n*=1-r:i==="ranged"&&(n*=1-r*.45),n=Math.max(1,Math.round(n)),this.hp=Math.max(0,this.hp-n),this.hurtFlash=.2,this.invuln=.07,this.aggro=!0,this.type==="mossling"?(this.state="flee",this.fleeTimer=3+Math.random(),this.orbitDir=Math.random()<.5?1:-1):this.type==="rockback"?this.aggroTimer=24:this.type==="glimmerray"&&(this.aggroTimer=16),e.dir){let o=(e.knockback||0)*(this.isBoss?.12:this.type==="rockback"?.5:this.type==="glimmerray"?.25:1);this.vel.x+=e.dir.x*o,this.vel.z+=e.dir.z*o,!this.def.aquatic&&!this.def.stationary&&this.onGround&&!this.isBoss&&(this.vel.y=Math.max(this.vel.y,2.2))}return this.isBoss&&this.phase===1&&this.hp>0&&this.hp<=this.maxHp*.5&&(this.phase=2,this.modelInfo.setPhase&&this.modelInfo.setPhase(2),this.mgr.spawnShockwave(this.pos,4.4,16734778,.6),this.game.hud.setToast("\u8FDC\u53E4\u77F3\u50CF\u8FDB\u5165\u72C2\u66B4\u72B6\u6001\uFF01",2e3),this.game.sound.bossRoar(),this.slamCooldown=Math.min(this.slamCooldown,.5)),this.hp<=0&&this.die(e.cause||"player"),n}die(t){this.alive&&(this.alive=!1,this.dying=!0,this.deathT=0,this.deathCause=t,this.vel.set(0,0,0),this.hp=0,this.mgr.onMobDeath(this,t))}forceRemove(){this.remove=!0}update(t,e){if(this.dying){this.updateDying(t);return}if(!this.alive)return;if(this.age+=t,this.invuln=Math.max(0,this.invuln-t),this.hurtFlash=Math.max(0,this.hurtFlash-t),this.attackAnim=Math.max(0,this.attackAnim-t),this.attackCooldown=Math.max(0,this.attackCooldown-t),this.fireCooldown=Math.max(0,this.fireCooldown-t),this.slamCooldown=Math.max(0,this.slamCooldown-t),this.boulderCooldown=Math.max(0,this.boulderCooldown-t),this.lungeCooldown=Math.max(0,this.lungeCooldown-t),this.shockCooldown=Math.max(0,this.shockCooldown-t),(this.type==="duskwalker"||this.type==="swiftfang")&&e.daylight>.42&&!e.bloodMoon&&!this.eventMinion){if(this.burning=!0,this.hp-=2.4*t,this.burnFx+=t,this.burnFx>.5&&(this.burnFx=0,this.mgr.spawnPuff(this.getAimPoint(cd),"#ffb066")),this.hp<=0){this.die("burn");return}}else this.burning=!1;let i=e.player,n=i.pos.x-this.pos.x,r=i.pos.z-this.pos.z,o=Math.hypot(n,r),a=i.pos.y+(this.def.aquatic,.9),l=this.pos.y+(this.def.aquatic?0:this.height*.55),c=Math.sqrt(o*o+(a-l)*(a-l));switch(this.type){case"mossling":this.updateMossling(t,e,n,r,o);break;case"rockback":this.updateRockback(t,e,n,r,o);break;case"duskwalker":this.updateDuskwalker(t,e,n,r,o,c);break;case"swiftfang":this.updateSwiftfang(t,e,n,r,o,c);break;case"emberbloom":this.updateEmberbloom(t,e,n,r,o);break;case"glimmerray":this.updateGlimmerray(t,e,n,r,o,c);break;case"colossus":this.updateColossus(t,e,n,r,o,c);break;default:this.wander(t,1.2,3),this.groundMove(t)}this.pos.y<-8&&this.die("void"),this.updateVisual(t)}updateMossling(t,e,i,n,r){let o=e.player;if(this.state==="flee"){this.fleeTimer-=t;let a=r||1,l=-i/a,c=-n/a,h=this.orbitDir*.55,d=l+-c*h,u=c+l*h,f=Math.hypot(d,u)||1;d/=f,u/=f,this.setDesired(d,u,3.65,t,9),this.faceDir(d,u,t,10),this.fleeTimer<=0&&(this.state="wander",this.wanderTimer=.2)}else!o.dead&&r<4.6&&Math.abs(o.pos.y-this.pos.y)<3?(this.state="flee",this.fleeTimer=2.4+Math.random()*1.2,this.orbitDir=Math.random()<.5?1:-1,this.setDesired(0,0,1.6,t,9)):(this.state="wander",this.wander(t,1.55,2.6));this.groundMove(t)}updateRockback(t,e,i,n,r){let o=e.player,a=this.def;if(this.state==="windup")this.stateTime+=t,this.setDesired(0,0,a.speed,t,12),this.faceTarget(i,n,t,6),this.stateTime>=a.windup&&(this.state="recover",this.stateTime=0,this.slamCooldown=a.attackInterval,this.mgr.spawnShockwave(this.pos,a.slamRadius,16757854,.45),!o.dead&&r<=a.slamRadius+.15&&Math.abs(o.pos.y-this.pos.y)<2.6&&this.mgr.damagePlayer(a.damage,this,6.5,"slam"));else if(this.state==="recover")this.stateTime+=t,this.setDesired(0,0,a.speed,t,10),this.stateTime>=.9&&(this.state="idle");else if(this.aggro)if(this.aggroTimer-=t,this.aggroTimer<=0||r>26||o.dead)this.aggro=!1,this.state="idle",this.aggroTimer=0;else if(r<=a.attackRange+.3&&Math.abs(o.pos.y-this.pos.y)<2.6&&this.slamCooldown<=0)this.state="windup",this.stateTime=0,this.mgr.spawnTelegraph(this.pos,a.slamRadius,a.windup,16757854),this.game.sound.rockWindup();else{let l=r||1,c=i/l,h=n/l,d=r>a.attackRange-.2?a.speed:.7;if(this.slamCooldown>0&&r<a.attackRange+.7){let u=-h*this.orbitDir,f=c*this.orbitDir;c=u,h=f,d=1}this.setDesired(c,h,d,t,6),this.slamCooldown>0&&r<a.attackRange+.7?this.faceDir(c,h,t,5):this.faceTarget(i,n,t,6)}else this.state="idle",this.wander(t,1.05,3.2);this.groundMove(t)}updateDuskwalker(t,e,i,n,r,o){let a=e.player,l=this.def;if(!a.dead&&o<l.aggroRange&&Math.abs(a.pos.y-this.pos.y)<8&&(this.aggro=!0,this.lostTimer=0),this.aggro&&(a.dead||o>l.aggroRange+10?(this.lostTimer+=t,this.lostTimer>4&&(this.aggro=!1)):this.lostTimer=0),this.aggro&&!a.dead){let c=r||1;r>1.25&&Math.abs(a.pos.y-this.pos.y)<4?this.setDesired(i/c,n/c,l.speed,t,9):this.setDesired(0,0,l.speed,t,12),this.faceTarget(i,n,t,8),r<=l.attackRange&&Math.abs(a.pos.y-this.pos.y)<2.5&&this.attackCooldown<=0&&(this.attackCooldown=l.attackInterval,this.attackAnim=.3,this.mgr.damagePlayer(l.damage,this,4.4,"mob"))}else this.wander(t,1.2,4);this.groundMove(t)}updateSwiftfang(t,e,i,n,r,o){let a=e.player,l=this.def;if(!a.dead&&o<l.aggroRange&&Math.abs(a.pos.y-this.pos.y)<6.5&&(this.aggro=!0,this.lostTimer=0),this.aggro&&(a.dead||o>l.aggroRange+12?(this.lostTimer+=t,this.lostTimer>4&&(this.aggro=!1,this.state="wander")):this.lostTimer=0),!this.aggro){this.state="wander",this.wander(t,1.6,5),this.groundMove(t);return}let c=r||1,h=i/c,d=n/c,u=!1;if(this.state==="windup")this.stateTime+=t,this.setDesired(0,0,l.speed,t,14),this.faceTarget(i,n,t,12),this.stateTime>=.42&&(this.state="lunge",this.lungeTimer=.4,this.lungeHit=!1,this.lungeDir.set(h,0,d),this.onGround&&(this.vel.y=2.2),this.game.sound.wolfLunge());else if(this.state==="lunge")this.lungeTimer-=t,this.vel.x=this.lungeDir.x*10.2,this.vel.z=this.lungeDir.z*10.2,this.faceDir(this.lungeDir.x,this.lungeDir.z,t,16),this._tryLungeHit(a),this.lungeTimer<=0&&(this.state="recover",this.stateTime=0,this.lungeCooldown=1.9+Math.random()*.9),u=!0;else if(this.state==="recover")this.stateTime+=t,this.setDesired(-h*.7,-d*.7,2.1,t,8),this.faceTarget(i,n,t,8),this.stateTime>=.65&&(this.state="circle");else{this.state="circle";let g=te((r-4.6)*.35,-1,1),x=h*g+-d*this.orbitDir*.95,m=d*g+h*this.orbitDir*.95,p=Math.hypot(x,m)||1;x/=p,m/=p,this.setDesired(x,m,3.85,t,9),this.faceTarget(i,n,t,7),this.lungeCooldown<=0&&r<7.8&&Math.abs(a.pos.y-this.pos.y)<3.6&&(this.state="windup",this.stateTime=0,this.mgr.spawnTelegraph(this.pos,1.6,.42,10417407,this.orbitDir))}this.groundMove(t),u&&!this.lungeHit&&this._tryLungeHit(a)}_tryLungeHit(t){if(this.lungeHit||t.dead)return;let e=t.pos.x-this.pos.x,i=t.pos.z-this.pos.z;Math.hypot(e,i)<1.7&&Math.abs(t.pos.y-this.pos.y)<1.9&&(this.lungeHit=!0,this.mgr.damagePlayer(this.def.damage,this,5.6,"mob"))}updateEmberbloom(t,e,i,n,r){let o=e.player,a=this.def;!o.dead&&r<a.aggroRange&&Math.abs(o.pos.y-this.pos.y)<9?this.aggro=!0:(o.dead||r>19)&&(this.aggro=!1),this.state==="charge"?(this.stateTime+=t,this.charge=te(this.stateTime/.55,0,1),this.stateTime>=.55&&(this.state="idle",this.charge=0,this.attackAnim=.25,this.fireCooldown=a.attackInterval+Math.random()*.4,o.dead||this.mgr.spawnFireball(this,o))):this.aggro&&(this.faceTarget(i,n,t,5),this.fireCooldown<=0&&(this.state="charge",this.stateTime=0))}updateGlimmerray(t,e,i,n,r,o){let a=e.player,l=this.def,c=this.world,h=this.aquaticHome;!a.dead&&(a.inWater||a.headInWater)&&o<l.aggroRange?(this.aggro=!0,this.aggroTimer=2.5):this.aggro&&(this.aggroTimer-=t,this.aggroTimer<=0&&(this.aggro=!1)),this.bobPhase+=t*(this.aggro?3.4:1.5);let u,f,g,x;this.aggro&&!a.dead?(u=a.pos.x,g=a.pos.z,f=Math.max(h.y-2,Math.min(h.y+3,a.pos.y+.9)),x=l.speed,r<1.8&&Math.abs(f-this.pos.y)<1.2&&(x*=.15),this.faceTarget(i,n,t,6),o<=l.attackRange&&this.shockCooldown<=0&&(this.shockCooldown=l.attackInterval,this.attackAnim=.3,this.mgr.spawnShockwave(this.pos,2.2,6942946,.4),this.mgr.damagePlayer(l.damage,this,4.2,"shock"))):(this.swimTimer-=t,this.swimTimer<=0&&(this.swimTimer=2.6+Math.random()*3.2,this.swimAngle=Math.random()*Math.PI*2,this.swimRadius=1.5+Math.random()*4.5),u=h.x+Math.cos(this.swimAngle)*this.swimRadius,g=h.z+Math.sin(this.swimAngle)*this.swimRadius,f=h.y+Math.sin(this.bobPhase*.55)*.8,x=1.45,this.faceDir(Math.cos(this.swimAngle),Math.sin(this.swimAngle),t,4));let m=u-this.pos.x,p=f-this.pos.y,b=g-this.pos.z,v=Math.hypot(m,p,b)||1,_=1-Math.exp(-3.2*t);if(this.vel.x+=(m/v*x-this.vel.x)*_,this.vel.y+=(p/v*x+Math.sin(this.bobPhase)*.5-this.vel.y)*_,this.vel.z+=(b/v*x-this.vel.z)*_,this.mgr.isWaterAt(this.pos.x,this.pos.y,this.pos.z)){let T=this.pos.x+this.vel.x*t,A=this.pos.y+this.vel.y*t,I=this.pos.z+this.vel.z*t;this.mgr.isWaterAt(T,this.pos.y,this.pos.z)?this.pos.x=T:(this.vel.x*=-.4,this.swimTimer=0),this.mgr.isWaterAt(this.pos.x,A,this.pos.z)?this.pos.y=A:this.vel.y=0,this.mgr.isWaterAt(this.pos.x,this.pos.y,I)?this.pos.z=I:(this.vel.z*=-.4,this.swimTimer=0),this.beachTimer=0;let S=this.pos.x-h.x,M=this.pos.z-h.z;Math.hypot(S,M)>11&&(this.pos.x-=S*.5*t,this.pos.z-=M*.5*t,this.swimTimer=0)}else{this.vel.y-=14*t;let T=this.pos.y+this.vel.y*t;this.mgr.isSolidAt(this.pos.x,T-.35,this.pos.z)&&this.vel.y<0?this.vel.y=0:this.pos.y=T;let A=h.x-this.pos.x,I=h.z-this.pos.z,S=Math.hypot(A,I)||1;this.pos.x+=A/S*.9*t,this.pos.z+=I/S*.9*t,this.beachTimer+=t,this.beachTimer>1.2&&(this.hp-=3.5*t,this.hp<=0&&(this.hp=0,this.die("beach")))}}updateColossus(t,e,i,n,r,o){let a=e.player,l=this.def,c=this.phase===2,h=l.speed*(c?1.18:1);if(Math.hypot(this.pos.x-this.home.x,this.pos.z-this.home.z)>27||o>34){this.mgr.onBossLeash(this);return}if(a.dead){this.setDesired(0,0,h,t,10),this.faceTarget(i,n,t,3),this.groundMove(t);return}if(this.state==="windupSlam")this.stateTime+=t,this.setDesired(0,0,h,t,12),this.faceTarget(i,n,t,5),this.stateTime>=(c?.68:.85)&&(this.state="recover",this.stateTime=0,this.slamCooldown=c?1.15:1.5,this.mgr.spawnShockwave(this.pos,4.4,c?16734778:16765286,.55),this.game.sound.bossSlam(),!a.dead&&r<=4.5&&Math.abs(a.pos.y-this.pos.y)<3.2&&this.mgr.damagePlayer(l.damage+(c?1:0),this,8.8,"boss"));else if(this.state==="windupThrow")this.stateTime+=t,this.setDesired(0,0,h,t,12),this.faceTarget(i,n,t,6),this.stateTime>=.55&&(this.state="recover",this.stateTime=0,this.boulderCooldown=c?2.1:2.9,a.dead||this.mgr.spawnBoulder(this,a),this.game.sound.bossThrow());else if(this.state==="recover")this.stateTime+=t,this.setDesired(0,0,h,t,10),this.faceTarget(i,n,t,4),this.stateTime>=(c?.62:.9)&&(this.state="chase");else{this.state="chase";let u=Math.abs(a.pos.y-this.pos.y)<3.4;if(r<=3.8&&u&&this.slamCooldown<=0)this.state="windupSlam",this.stateTime=0,this.mgr.spawnTelegraph(this.pos,4.5,c?.68:.85,c?16734778:16765286),this.game.sound.bossWindup();else if(this.boulderCooldown<=0&&r>=4.4&&r<=17)this.state="windupThrow",this.stateTime=0,this.game.sound.bossWindup();else{let f=r||1,g=r>2.8?h:h*.25;this.setDesired(i/f,n/f,g,t,6),this.faceTarget(i,n,t,5)}}this.groundMove(t)}_applyHurtTint(){let t=this.modelInfo.entries;if(this.hurtFlash>0){let e=te(this.hurtFlash/.2,0,1);for(let i of t)i.mat.color.copy(i.baseColor).lerp(ld,.3+.18*e),i.mat.emissive.copy(i.baseEmissive).lerp(ld,.55+.16*e),i.mat.emissiveIntensity=Math.max(i.baseIntensity,.62)}else for(let e of t)e.mat.color.equals(e.baseColor)||e.mat.color.copy(e.baseColor),e.mat.emissive.equals(e.baseEmissive)||e.mat.emissive.copy(e.baseEmissive),e.mat.emissiveIntensity!==e.baseIntensity&&(e.mat.emissiveIntensity=e.baseIntensity)}updateVisual(t){let e=this.modelInfo;this._applyHurtTint(),this.group.position.copy(this.pos),this.group.rotation.y=this.yaw;let i=Math.hypot(this.vel.x,this.vel.z);this.moveAmt+=(te(i/2.2,0,1)-this.moveAmt)*(1-Math.exp(-8*t)),this.walkPhase+=t*(2.2+i*1.55),this.idlePhase+=t;let n=this.parts,r=this.model;switch(r.rotation.set(0,0,0),r.position.set(0,0,0),r.scale.set(1,1,1),this.type){case"mossling":{let o=Math.abs(Math.sin(this.walkPhase))*.11*(.35+this.moveAmt);n.body.position.y=o+Math.sin(this.idlePhase*2.4)*.015,n.body.rotation.x=Math.sin(this.walkPhase*2)*.05*this.moveAmt;let a=Math.sin(this.idlePhase*3.2)*.08;n.earL.rotation.z=.55+a,n.earR.rotation.z=-.55-a;break}case"rockback":{if(n.legs.forEach((o,a)=>{o.rotation.x=Math.sin(this.walkPhase*1.6+a%2*Math.PI+(a>1?Math.PI:0))*.45*this.moveAmt}),n.head.rotation.x=0,this.state==="windup"){let o=te(this.stateTime/this.def.windup,0,1);n.body.position.y=o*.22,n.body.rotation.x=-o*.2,n.body.position.x=Math.sin(this.age*70)*.018*o,n.head.rotation.x=o*.25}else n.body.position.y=Math.abs(Math.sin(this.walkPhase*1.6))*.025*this.moveAmt;break}case"duskwalker":{let o=Math.sin(this.walkPhase*1.9)*.62*this.moveAmt;n.legL.rotation.x=o,n.legR.rotation.x=-o;let a=this.aggro&&!this.burning,l=a?1.22+Math.sin(this.walkPhase*1.9)*.1:-o*.55,c=a?1.22-Math.sin(this.walkPhase*1.9)*.1:o*.55,h=1-Math.exp(-10*t);if(n.armL.rotation.x+=(l-n.armL.rotation.x)*h,n.armR.rotation.x+=(c-n.armR.rotation.x)*h,this.attackAnim>0){let d=Math.sin(this.attackAnim/.3*Math.PI);n.armL.rotation.x-=d*.65,n.armR.rotation.x-=d*.65,n.body.rotation.x=d*.12}n.body.position.y=Math.abs(Math.sin(this.walkPhase*1.9))*.035*this.moveAmt,n.head.position.y=1.84+Math.sin(this.idlePhase*1.7)*.015;break}case"swiftfang":{n.legs.forEach((c,h)=>{let d=(h===0||h===3?0:Math.PI)+this.walkPhase*2.4;c.rotation.x=Math.sin(d)*.72*this.moveAmt}),n.tail.rotation.x=.45+Math.sin(this.idlePhase*3.5)*.18,n.tail.rotation.y=Math.sin(this.idlePhase*2.1)*.15;let o=1,a=1,l=1;if(this.state==="windup"){let c=te(this.stateTime/.42,0,1);o=1-.18*c,a=1+.06*c,l=1+.04*c,r.position.x=Math.sin(this.age*65)*.012*c,n.head.rotation.x=c*.25}else this.state==="lunge"?(o=1.05,a=1.18,l=.97,n.head.rotation.x=-.2):n.head.rotation.x=0;r.scale.set(l,o,a);break}case"emberbloom":{n.head.rotation.y+=t*.35;let o=1+Math.sin(this.idlePhase*2.6)*.035+this.charge*.32;n.coreMesh.scale.setScalar(.34*o),n.coreMesh.rotation.y+=t*(1.2+this.charge*5),n.hotMesh.scale.setScalar(.16*(1+Math.sin(this.idlePhase*5)*.1+this.charge*.5)),n.hotMesh.rotation.y-=t*(2+this.charge*7),n.hotMesh.rotation.x+=t*1.3,n.head.rotation.x=-this.attackAnim*.9+Math.sin(this.idlePhase*1.7)*.03,n.body.rotation.z=Math.sin(this.idlePhase*2.1)*.03;break}case"glimmerray":{let o=this.aggro?7:4,a=.12+Math.sin(this.idlePhase*o)*(this.aggro?.5:.36);n.wingL.rotation.z=-a,n.wingR.rotation.z=a,n.tail.rotation.y=Math.sin(this.idlePhase*2.4)*.28,r.rotation.z=Math.sin(this.idlePhase*1.4)*.08,r.rotation.x=te(-this.vel.y*.12,-.3,.3),this.attackAnim>0&&r.scale.setScalar(1+Math.sin(this.attackAnim/.3*Math.PI)*.12);break}case"colossus":{let o=Math.sin(this.walkPhase*1.25)*.46*this.moveAmt;n.legL.rotation.x=o,n.legR.rotation.x=-o;let a=-o*.65,l=o*.65;this.state==="windupSlam"?(a=2.25,l=2.25,r.position.x=Math.sin(this.age*58)*.025):this.state==="windupThrow"?(l=2.65,a=.4):this.state==="recover"&&(a=.55,l=.55);let c=1-Math.exp(-14*t);if(n.armL.rotation.x+=(a-n.armL.rotation.x)*c,n.armR.rotation.x+=(l-n.armR.rotation.x)*c,n.body.position.y=Math.abs(Math.sin(this.walkPhase*1.25))*.05*this.moveAmt,n.head.position.y=2.62+Math.sin(this.idlePhase*1.4)*.02,this.phase===2){let h=1+Math.sin(this.idlePhase*6)*.012;r.scale.set(h,h,h)}break}default:break}this.burning&&(r.position.x+=Math.sin(this.age*42)*.015,r.position.y+=Math.abs(Math.sin(this.age*30))*.015)}updateDying(t){this.deathT+=t;let e=this.isBoss?1.5:.75,i=Math.min(1,this.deathT/e);this.group.position.copy(this.pos),this.def.aquatic?(this.model.rotation.z=i*2.4,this.model.rotation.x=i*.7,this.pos.y-=t*.35):this.isBoss?(this.model.rotation.x=-i*.42,this.model.rotation.z=i*.22,this.model.position.y=-i*.45,this.model.scale.setScalar(1-i*.06),this.model.position.x=Math.sin(this.deathT*55)*.03*(1-i)):(this.model.rotation.z=-i*Math.PI*.48,this.model.rotation.x=i*.12,this.model.position.y=Math.sin(i*Math.PI)*.08,this.model.position.x=Math.sin(this.deathT*60)*.02*(1-i)),this.hurtFlash=Math.max(0,this.hurtFlash-t),this._applyHurtTint(),this.deathT>=e&&(this.remove=!0)}dispose(){this.group.parent&&this.group.parent.remove(this.group),ad(this.modelInfo)}};var Jl=new R(0,0,1),Hg=new Set([N.GRASS,N.DIRT,N.SAND,N.SANDSTONE,N.SNOW,N.STONE]),hd={mossling:"#8fe667",rockback:"#b8c1cc",duskwalker:"#8a96ff",swiftfang:"#8fd9ff",emberbloom:"#ffab5c",glimmerray:"#69f0e2",colossus:"#ffd166"};function Vg(s,t,e,i,n,r,o,a,l,c,h,d,u){let f=0,g=u,x=[[s,i,o,c],[t,n,a,h],[e,r,l,d]];for(let[m,p,b,v]of x)if(Math.abs(p)<1e-9){if(m<b-v||m>b+v)return null}else{let _=(b-v-m)/p,P=(b+v-m)/p;if(_>P&&([_,P]=[P,_]),f=Math.max(f,_),g=Math.min(g,P),f>g)return null}return f}var Po=class{constructor(t){this.game=t,this.scene=t.scene,this.world=null,this.mobs=[],this.projectiles=[],this.rings=[],this.floaters=[],this.spawnTimer=1,this.ctx=null,this._mobUid=0,this.hemi=new Yr(14479103,5991242,1),this.dir=new $r(16773584,1.4),this.scene.add(this.hemi),this.scene.add(this.dir),this.scene.add(this.dir.target),this._hemiNight=new st("#5d6ea8"),this._hemiDay=new st("#dceeff"),this._groundNight=new st("#1f2438"),this._groundDay=new st("#5b6b4a"),this._dirNight=new st("#8ea6ff"),this._dirDay=new st("#fff1d0"),this._hemiBlood=new st("#ff6f61"),this._groundBlood=new st("#3a1016"),this._dirBlood=new st("#ff5b4b"),this._tmpV=new R,this._tmpV2=new R,this._ringGeo=new Gr(.78,1,44),this._arrowMats={shaft:new Qt({color:15128240}),head:new Qt({color:14147302}),fletch:new Qt({color:16743019})},this._arrowGeos={shaft:new Ut(.035,.035,.72),head:new Ut(.075,.075,.16),fletchA:new Ut(.11,.02,.15),fletchB:new Ut(.02,.11,.15)},this._fireMats={core:new Qt({color:16769154}),outer:new Qt({color:16742958,transparent:!0,opacity:.55,depthWrite:!1})},this._boulderMats={rock:new Ze({color:"#8d96a1"}),dark:new Ze({color:"#5f6771"}),rune:new Qt({color:16757309})},this.floaterLayer=document.getElementById("floating-layer")}setWorld(t){this.clear(),this.world=t,this.spawnTimer=.35}clear(){for(let t of this.mobs)t.dispose();this.mobs.length=0;for(let t of this.projectiles)t.group.parent&&t.group.parent.remove(t.group);this.projectiles.length=0;for(let t of this.rings)t.mesh.parent&&t.mesh.parent.remove(t.mesh),t.mesh.material.dispose();this.rings.length=0;for(let t of this.floaters)t.el.remove();this.floaters.length=0}updateLighting(t,e,i){let n=t.daylight,r=t.bloodMoon||0;this.hemi.color.copy(this._hemiNight).lerp(this._hemiDay,n),this.hemi.groundColor.copy(this._groundNight).lerp(this._groundDay,n),this.hemi.intensity=ks(.55,1.05,n),this.dir.color.copy(this._dirNight).lerp(this._dirDay,n),this.dir.intensity=ks(.4,1.45,n),r>.001&&(this.hemi.color.lerp(this._hemiBlood,r*.85),this.hemi.groundColor.lerp(this._groundBlood,r*.85),this.hemi.intensity=ks(this.hemi.intensity,.88,r),this.dir.color.lerp(this._dirBlood,r*.9),this.dir.intensity=ks(this.dir.intensity,1.15,r));let o=t.sunDir;this.dir.position.set(e.position.x+o.x*42,e.position.y+Math.max(.35,o.y)*42+12,e.position.z+o.z*42+10),this.dir.target.position.copy(e.position),this.dir.target.updateMatrixWorld()}_findSurfaceTop(t,e,i){for(let n=Math.min(78,i);n>=1;n--){let r=this.world.getBlock(t,n,e);if(r!==N.AIR&&r!==N.WATER)return{y:n,id:r}}return null}_findLandSpot(t,e,i){if(!this.world)return null;let n=this.world.terrain.getHeight(t,e);if(n<26)return null;let r=this._findSurfaceTop(t,e,n+8);if(!r||!Hg.has(r.id))return null;let o=Math.ceil(An[i]?.height||1.8)+1;for(let a=1;a<=o;a++)if(this.world.getBlock(t,r.y+a,e)!==N.AIR)return null;return{x:t+.5,y:r.y+1.001,z:e+.5}}isWaterAt(t,e,i){return e<0||e>=80?!1:this.world.getBlock(Math.floor(t),Math.floor(e),Math.floor(i))===N.WATER}isSolidAt(t,e,i){return e<0||e>=80?!1:hs(this.world.getBlock(Math.floor(t),Math.floor(e),Math.floor(i)))}spawnAt(t,e,i,n,r={}){if(!An[t]||!this.world)return null;let o=new Io(this,t,e,i,n,r);return o.uid=++this._mobUid,this.mobs.push(o),o}removeMob(t){t&&t.forceRemove()}_naturalSpawnSpotNear(t,e,i,n){for(let r=0;r<12;r++){let o=Math.random()*Math.PI*2,a=15+Math.random()*20,l=Math.floor(t.pos.x+Math.cos(o)*a),c=Math.floor(t.pos.z+Math.sin(o)*a);if(Math.hypot(l+.5-t.pos.x,c+.5-t.pos.z)<11)continue;let h=this.world.terrain.getHeight(l,c);if(h<27)continue;let d=this.world.terrain.getBiome(l,c,h);if(d==="ocean"||d==="beach"||!Mo({daylight:n.daylight,biome:d,bloodMoon:n.bloodMoon}).some(x=>x.type===e))continue;let f=this._findLandSpot(l,c,e);if(!f)continue;let g=!1;for(let x of this.mobs)if(x.alive&&Math.hypot(x.pos.x-f.x,x.pos.z-f.z)<1.6){g=!0;break}if(!g)return{...f,rule:i}}return null}_spawnWaterGroup(t,e,i){let n=e.group,r=0;for(let o=0;o<20&&r===0;o++){let a=Math.random()*Math.PI*2,l=12+Math.random()*22,c=Math.floor(t.pos.x+Math.cos(a)*l),h=Math.floor(t.pos.z+Math.sin(a)*l),d=this.world.terrain.getHeight(c,h);if(26-d<3||this.world.getBlock(c,26,h)!==N.WATER)continue;let u=(d+1+26)/2+.1;if(!this.isWaterAt(c+.5,u,h+.5))continue;let f=this.world.terrain.getBiome(c,h,d);if(!Mo({daylight:i.daylight,biome:f,bloodMoon:i.bloodMoon}).some(x=>x.type==="glimmerray"))continue;let g=Math.min(e.cap,n[0]+Math.floor(Math.random()*(n[1]-n[0]+1)));for(let x=0;x<g;x++){let m=(Math.random()-.5)*2.4,p=(Math.random()-.5)*2.4;if(!this.isWaterAt(c+.5+m,u,h+.5+p))continue;let b=this.spawnAt("glimmerray",c+.5+m,u,h+.5+p,{aggro:!1});b&&(b.aquaticHome.set(c+.5,u,h+.5),b.home.copy(b.aquaticHome),r++)}}return r}spawnTick(t){if(!this.world||!t.player||t.player.dead)return;let e={},i=0;for(let c of this.mobs)c.alive&&(c.isBoss||(e[c.type]=(e[c.type]||0)+1,i++));let n=t.bloodMoon?22:14;if(i>=n)return;let r=t.player,o=this.world.terrain.getBiomeInfo(Math.floor(r.pos.x),Math.floor(r.pos.z)),a=Mo({daylight:t.daylight,biome:o.key,bloodMoon:t.bloodMoon});if(a=a.filter(c=>(e[c.type]||0)<c.cap),!a.length)return;let l=0;for(let c=0;c<3&&l<2&&i+l<n;c++){let h=a.reduce((b,v)=>b+v.weight,0),d=Math.random()*h,u=a[0];for(let b of a)if(d-=b.weight,d<=0){u=b;break}if((e[u.type]||0)>=u.cap)continue;if(u.type==="glimmerray"){let b=this._spawnWaterGroup(r,u,t);b>0&&(l+=b,e[u.type]=(e[u.type]||0)+b);continue}let f=this._naturalSpawnSpotNear(r,u.type,u,t);if(!f)continue;let g=u.cap-(e[u.type]||0),x=u.group[0]+Math.floor(Math.random()*(u.group[1]-u.group[0]+1)),m=Math.min(g,x,3),p=0;for(let b=0;b<m;b++){let v=f.x,_=f.y,P=f.z;if(b>0){let A=Math.random()*Math.PI*2,I=1.6+Math.random()*2.2,S=this._findLandSpot(Math.floor(f.x+Math.cos(A)*I),Math.floor(f.z+Math.sin(A)*I),u.type);if(S)v=S.x,_=S.y,P=S.z;else continue}if(b>0&&this.mobs.some(I=>I.alive&&Math.hypot(I.pos.x-v,I.pos.z-P)<1.2))continue;this.spawnAt(u.type,v,_,P,{aggro:u.type==="emberbloom"})&&p++}if(p>0&&(l+=p,e[u.type]=(e[u.type]||0)+p),l>0&&Math.random()<.5)break}}spawnWaveAround(t,e,i={}){let n=[];if(!this.world)return n;for(let r=0;r<e.length;r++){let o=e[r],a=r*2.05+Math.random()*.6,l=null;for(let c=0;c<10&&!l;c++){let h=5.5+Math.random()*4.5,d=Math.floor(t.x+Math.cos(a)*h),u=Math.floor(t.z+Math.sin(a)*h),f=this._findLandSpot(d,u,o);f&&(Math.hypot(f.x-t.x,f.z-t.z)<3.2||(l=this.spawnAt(o,f.x,f.y,f.z,{aggro:!0,eventMinion:i.eventMinion!==!1,yaw:Math.atan2(-(t.x-f.x),-(t.z-f.z))})))}l&&n.push(l)}return n}endEventMinions(){for(let t of this.mobs)t.alive&&(t.eventMinion=!1)}aliveCount(t){return this.mobs.filter(e=>e.alive&&(!t||e.type===t)).length}raycastMob(t,e,i){let n=null;for(let r of this.mobs){if(!r.alive)continue;let o=r.getHitbox(),a=o.r+.14,l=o.halfH+.1,c=Vg(t.x,t.y,t.z,e.x,e.y,e.z,r.pos.x,o.cy,r.pos.z,a,l,a,i);c!==null&&(!n||c<n.distance)&&(n={mob:r,distance:c})}return n}damageMob(t,e,i={}){if(!t||!t.alive)return 0;let n=t.takeDamage(e,i);if(n>0){let r=t.getAimPoint(new R);r.x+=(Math.random()-.5)*.35,r.y+=.3+Math.random()*.25,r.z+=(Math.random()-.5)*.35,this.spawnFloater(r,`-${n}`,i.crit?"crit":"dmg"),this.game.sound.hitMob(i.kind==="ranged"?"arrow":"melee")}return n}damagePlayer(t,e,i=0,n="mob"){let r=this.game,o=r.player;if(!o||o.dead)return!1;let a=r.campaign,l=t;a?.upgrades?.stoneCharm&&(l*=.8),r.events?.isBloodMoon?.()&&(l*=1.2),l=Math.max(1,Math.round(l));let c=o.hurt(l,n,r.playerCallbacks);if(c){let h=o.pos.x-e.pos.x,d=o.pos.z-e.pos.z,u=Math.hypot(h,d)||1;h/=u,d/=u;let f=i*(a?.upgrades?.stoneCharm?.5:1);o.vel.x+=h*f,o.vel.z+=d*f,o.onGround&&!o.flying&&(o.vel.y=Math.max(o.vel.y,Math.min(4.4,1.3+f*.32)))}return c}onMobDeath(t,e){let i=this.game,n=t.def,r=t.pos.clone();if(e==="burn"||e==="beach"||e==="void"||e==="despawn"){this.spawnPuff(r.clone().setY(r.y+(n.aquatic?0:n.height*.5)),hd[t.type]||"#ffffff");return}let a=!!i.events?.isBloodMoon?.(),l={};if(n.drops)for(let d of n.drops){let u=d.min+Math.floor(Math.random()*(d.max-d.min+1));a&&n.hostile&&!n.boss&&(u*=2),l[d.key]=(l[d.key]||0)+u}let c=new R(r.x,r.y+(n.aquatic?.4:n.height*.8),r.z);Object.keys(l).length&&i.grantResources(l,{pos:c,source:"mob"}),i.campaign&&(i.campaign.recordKill(t.type,n,{bloodMoon:a}),i.onCampaignChanged?.());let h=hd[t.type]||"#ffffff";if(t.isBoss){for(let d=0;d<18;d++){let u=new R(r.x+(Math.random()-.5)*2.6,r.y+.6+Math.random()*2.4,r.z+(Math.random()-.5)*2.6);this.spawnPuff(u,d%3===0?"#ff7a52":h)}this.spawnShockwave(r,6,16765286,.9),i.events?.onBossDefeated?.(t)}else{for(let d=0;d<6;d++){let u=new R(r.x+(Math.random()-.5)*.8,r.y+.4+Math.random()*.8,r.z+(Math.random()-.5)*.8);this.spawnPuff(u,h)}this.spawnShockwave(r,1.3,h,.4)}i.effects.spawnBreak(Math.floor(r.x),Math.floor(r.y+.2),Math.floor(r.z),N.STONE,6),i.sound.mobDeath(n)}onBossLeash(t){this.game.events?.onBossReset?.(t,"leash"),t.forceRemove()}_createArrowMesh(){let t=new Rt,e=this._arrowGeos,i=new Pt(e.shaft,this._arrowMats.shaft),n=new Pt(e.head,this._arrowMats.head);n.position.z=.38;let r=new Pt(e.fletchA,this._arrowMats.fletch);r.position.z=-.31;let o=new Pt(e.fletchB,this._arrowMats.fletch);return o.position.z=-.31,t.add(i,n,r,o),t}fireArrow(t,e,i,n,r=!1){if(!this.world)return;let o=this.projectiles.filter(d=>d.type==="arrow");o.length>=8&&this._removeProjectile(o[0]);let a=this._createArrowMesh(),l=16+17*te(i,.12,1),c=e.clone().multiplyScalar(l),h=t.clone().addScaledVector(e,.5);a.position.copy(h),a.quaternion.setFromUnitVectors(Jl,e),this.scene.add(a),this.projectiles.push({type:"arrow",owner:"player",group:a,pos:h,vel:c,gravity:10.5,life:5.5,damage:n,radius:.12,crit:r,hit:!1}),this.game.sound.bowRelease(i)}spawnFireball(t,e){let i=new Rt,n=new Pt(new Ut(.3,.3,.3),this._fireMats.core),r=new Pt(new Ut(.52,.52,.52),this._fireMats.outer);i.add(n,r);let o=new R(t.pos.x,t.pos.y+.95,t.pos.z),l=new R(e.pos.x,e.pos.y+1.15,e.pos.z).sub(o).normalize();o.addScaledVector(l,.55),i.position.copy(o),i.rotation.set(.5,.7,.2),i.quaternion.setFromUnitVectors(Jl,l),this.scene.add(i),this.projectiles.push({type:"fireball",owner:"mob",sourceMob:t,group:i,pos:o,vel:l.multiplyScalar(10.5),gravity:1.6,life:4.2,damage:t.def.damage,radius:.32,knockback:3.6,cause:"fire",hit:!1,trail:0,spin:3.2}),this.game.sound.fireball()}spawnBoulder(t,e){let i=new Rt,n=new Pt(new Ut(.7,.7,.7),this._boulderMats.rock),r=new Pt(new Ut(.42,.42,.42),this._boulderMats.dark);r.position.set(.18,.16,-.12);let o=new Pt(new Ut(.2,.2,.72),this._boulderMats.rune);i.add(n,r,o);let a=-Math.sin(t.yaw),l=-Math.cos(t.yaw),c=new R(t.pos.x+a*.9,t.pos.y+2.25,t.pos.z+l*.9),h=new R(e.pos.x+e.vel.x*.35,e.pos.y+.95,e.pos.z+e.vel.z*.35),d=te(c.distanceTo(h)/14,.7,1.25),u=16,f=h.clone().sub(c).multiplyScalar(1/d);f.y+=.5*u*d,i.position.copy(c),this.scene.add(i),this.projectiles.push({type:"boulder",owner:"mob",sourceMob:t,group:i,pos:c,vel:f,gravity:u,life:4.5,damage:5,radius:.46,knockback:5.5,cause:"boss",hit:!1,spin:5}),this.spawnShockwave(new R(t.pos.x,t.pos.y+.1,t.pos.z),1.6,16765286,.35)}_removeProjectile(t){t.hit=!0,t.group.parent&&t.group.parent.remove(t.group);let e=this.projectiles.indexOf(t);e>=0&&this.projectiles.splice(e,1)}_pointHitsMob(t,e,i,n,r){if(!n.alive)return!1;let o=n.getHitbox();return Math.abs(t-n.pos.x)<=o.r+r&&Math.abs(e-o.cy)<=o.halfH+r&&Math.abs(i-n.pos.z)<=o.r+r}_updateProjectiles(t){let e=this.world,i=this.game.player;for(let n=this.projectiles.length-1;n>=0;n--){let r=this.projectiles[n];if(r.life-=t,r.life<=0){this._removeProjectile(r);continue}let o=r.vel.length(),a=Math.max(1,Math.min(10,Math.ceil(o*t/.3))),l=t/a,c=!1;for(let h=0;h<a&&!c;h++){r.vel.y-=r.gravity*l,r.pos.addScaledVector(r.vel,l);let d=Math.floor(r.pos.x),u=Math.floor(r.pos.y),f=Math.floor(r.pos.z);if(u<0||u>=80){this._projectileImpact(r,null),c=!0;break}let g=e.getBlock(d,u,f);if(g!==N.AIR&&g!==N.WATER){this._projectileImpact(r,g),c=!0;break}if(r.owner==="player")for(let x of this.mobs){if(!this._pointHitsMob(r.pos.x,r.pos.y,r.pos.z,x,r.radius))continue;let m=r.vel.clone();m.y=0,m.lengthSq()<1e-4&&m.set(1,0,0),m.normalize(),this.damageMob(x,r.damage,{kind:"ranged",dir:m,knockback:r.type==="arrow"?2.2:0,crit:!!r.crit,source:"player"}),this._projectileImpact(r,null,x.getAimPoint(new R)),c=!0;break}else i&&!i.dead&&Math.abs(r.pos.x-i.pos.x)<Ht.width/2+r.radius&&Math.abs(r.pos.z-i.pos.z)<Ht.width/2+r.radius&&r.pos.y>i.pos.y-r.radius&&r.pos.y<i.pos.y+Ht.height+r.radius&&(this.damagePlayer(r.damage,r.sourceMob||{pos:r.pos},r.knockback||0,r.cause||"mob"),this._projectileImpact(r,null),c=!0)}if(!c)if(r.group.position.copy(r.pos),r.type==="arrow"){if(r.vel.lengthSq()>.01){let h=this._tmpV.copy(r.vel).normalize();r.group.quaternion.setFromUnitVectors(Jl,h)}}else r.type==="fireball"?(r.group.rotation.x+=t*5,r.group.rotation.y+=t*7,r.trail+=t,r.trail>.09&&(r.trail=0,this.spawnPuff(r.pos.clone(),"#ffb066",.55))):r.type==="boulder"&&(r.group.rotation.x+=t*r.spin,r.group.rotation.z+=t*r.spin*.6)}}_projectileImpact(t,e,i=null){let n=this.game,r=i||t.pos.clone();if(t.type==="arrow")e&&(n.effects.spawnDust(Math.floor(r.x),Math.floor(r.y)-.1,Math.floor(r.z),e),n.sound.arrowHit("block"));else if(t.type==="fireball"){this.spawnShockwave(r.clone().setY(r.y-.2),1.7,16747069,.4);for(let o=0;o<6;o++)this.spawnPuff(new R(r.x+(Math.random()-.5)*.7,r.y+(Math.random()-.5)*.7,r.z+(Math.random()-.5)*.7),o%2?"#ffcf6b":"#ff7a2e");n.sound.fireHit()}else if(t.type==="boulder"){let o=new R(r.x,r.y-.3,r.z);this.spawnShockwave(o,2.1,16765286,.45);for(let a=0;a<8;a++)this.spawnPuff(new R(r.x+(Math.random()-.5)*1.2,Math.max(o.y,r.y)+Math.random()*.5,r.z+(Math.random()-.5)*1.2),"#b8c1cc");this.game.player&&Math.hypot(this.game.player.pos.x-r.x,this.game.player.pos.z-r.z)<12&&(this.game.cameraShake=Math.max(this.game.cameraShake||0,.35)),n.sound.bossImpact()}this._removeProjectile(t)}_addRing(t,e,i,n,r){let o=new Qt({color:n,transparent:!0,opacity:r==="wave"?.85:.7,depthWrite:!1,side:Le,fog:!1}),a=new Pt(this._ringGeo,o);a.rotation.x=-Math.PI/2,a.position.set(t.x,t.y+.07,t.z),a.scale.setScalar(.2),a.renderOrder=3,this.scene.add(a),this.rings.push({mesh:a,mat:o,radius:e,duration:i,age:0,mode:r})}spawnTelegraph(t,e,i,n){this._addRing(t,e,i,n,"fill")}spawnShockwave(t,e,i,n=.45){this._addRing(t,e,n,i,"wave")}_updateRings(t){for(let e=this.rings.length-1;e>=0;e--){let i=this.rings[e];i.age+=t;let n=Math.min(1,i.age/i.duration);if(i.age>=i.duration){i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.mat.dispose(),this.rings.splice(e,1);continue}i.mode==="fill"?(i.mesh.scale.setScalar(i.radius*(.22+.78*n)),i.mat.opacity=.35+.5*(.5+.5*Math.sin(i.age*22))):(i.mesh.scale.setScalar(i.radius*(.25+.75*Math.sqrt(n))),i.mat.opacity=(1-n)*.85)}}spawnFloater(t,e,i="dmg",n=null){if(!this.floaterLayer)return;this.floaters.length>28&&this.floaters.shift().el.remove();let r=document.createElement("div");r.className=`floater floater-${i}`,r.textContent=e,n&&(r.style.color=n),this.floaterLayer.appendChild(r),this.floaters.push({el:r,pos:t.clone(),life:.9,maxLife:.9,scale:i==="crit"?1.22:1,kind:i})}spawnPuff(t,e="#ffffff",i=1){if(!this.floaterLayer||this.floaters.length>36)return;let n=document.createElement("div");n.className="floater floater-puff",n.style.background=e,n.style.setProperty("--puff-size",`${(.5+Math.random()*.5)*i}rem`),this.floaterLayer.appendChild(n),this.floaters.push({el:n,pos:t.clone(),life:.55+Math.random()*.25,maxLife:.75,scale:1,kind:"puff",driftX:(Math.random()-.5)*.8,driftY:.8+Math.random()*.9})}updateFloaters(t,e){if(!e)return;let i=window.innerWidth,n=window.innerHeight;for(let r=this.floaters.length-1;r>=0;r--){let o=this.floaters[r];if(o.life-=t,o.life<=0){o.el.remove(),this.floaters.splice(r,1);continue}let a=this._tmpV2.copy(o.pos),l=o.maxLife-o.life;if(o.kind==="puff"?(a.x+=(o.driftX||0)*l,a.y+=(o.driftY||.8)*l,a.z+=(o.driftZ||0)*l):a.y+=l*1.15,a.project(e),a.z>1||a.z<-1){o.el.style.opacity="0";continue}let c=(a.x*.5+.5)*i,h=(-a.y*.5+.5)*n,d=o.kind==="dmg"||o.kind==="crit"?1+Math.max(0,.25-l)*1.6:1;o.el.style.transform=`translate(-50%, -50%) translate(${c.toFixed(1)}px, ${h.toFixed(1)}px) scale(${(o.scale*d).toFixed(2)})`,o.el.style.opacity=String(te(o.life/o.maxLife*2.2,0,1))}}update(t,e){if(this.world){this.ctx=e,this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=e.bloodMoon?.8+Math.random()*.4:1.15+Math.random()*.75,this.spawnTick(e));for(let i=this.mobs.length-1;i>=0;i--){let n=this.mobs[i];if(n.update(t,e),n.remove){n.dispose(),this.mobs.splice(i,1);continue}if(!n.isBoss&&n.alive){let r=Math.hypot(n.pos.x-e.player.pos.x,n.pos.z-e.player.pos.z);(r>68||n.def.aquatic&&r>56)&&n.forceRemove()}}this._updateProjectiles(t),this._updateRings(t)}}};var Gg=new R(0,0,1),Wg=new Set([N.GRASS,N.DIRT,N.SAND,N.SANDSTONE,N.SNOW,N.STONE]),Lo=class{constructor(t){this.game=t,this.scene=t.scene,this.world=null,this.activeType=null,this.activePoi=null,this.activePoiId=null,this.remaining=0,this.total=0,this.bossPhase=null,this.summonTimer=0,this.bossMob=null,this.bossPoi=null,this.starfall=null,this.meteors=[],this.cameraEventTimer=0,this.meteorHeadGeo=new Ut(.34,.34,.34),this.meteorTailGeo=new Ut(.12,.12,2.4),this.meteorCrossGeo=new Ut(.34,.1,1.3),this.meteorHeadMat=new Qt({color:15269631,fog:!1}),this.meteorTailMat=new Qt({color:7332863,transparent:!0,opacity:.68,depthWrite:!1,blending:Zn,fog:!1})}setWorld(t){this.clear(),this.world=t}clear(){this._removeAllMeteors(),this.game.sky&&this.game.sky.setBloodMoon(!1),this.activeType=null,this.activePoi=null,this.activePoiId=null,this.remaining=0,this.total=0,this.bossPhase=null,this.summonTimer=0,this.bossMob=null,this.bossPoi=null,this.starfall=null,this.cameraEventTimer=0}isBloodMoon(){return this.activeType==="bloodmoon"}isStarfall(){return this.activeType==="starfall"}getEventInfo(){let t={starfall:"\u661F\u9668\u96E8",bloodmoon:"\u8840\u6708",boss:this.bossPhase==="summon"?"\u5C01\u5370\u677E\u52A8":"\u9996\u9886\u6218"},e={starfall:"#6fe3ff",bloodmoon:"#ff6a5e",boss:"#ffd166"};return this.activeType?{type:this.activeType,name:t[this.activeType],color:e[this.activeType],remaining:Math.max(0,this.remaining),total:this.total,timed:this.activeType!=="boss"}:null}trigger(t){let e=this.game,i=Date.now();return t?t.status==="cleared"?{ok:!1,message:"\u8FDC\u53E4\u5C01\u5370\u5DF2\u7ECF\u6C89\u5BC2\uFF0C\u8FD9\u91CC\u4E0D\u4F1A\u518D\u56DE\u5E94\u4E86\u3002",sound:"deny"}:this.activeType?{ok:!1,message:"\u53E6\u4E00\u573A\u5F02\u52A8\u6B63\u5728\u8FD9\u7247\u539F\u91CE\u4E0A\u8513\u5EF6\uFF0C\u7B49\u5B83\u5E73\u606F\u540E\u518D\u6765\u5427\u3002",sound:"deny"}:t.cooldownUntil>i?{ok:!1,message:`${hi[t.type].name}\u6B63\u5728\u79EF\u84C4\u529B\u91CF\uFF0C\u8FD8\u9700 ${Math.ceil((t.cooldownUntil-i)/1e3)} \u79D2\u3002`,sound:"deny"}:t.type==="star_altar"?this.startStarfall(t):t.type==="blood_obelisk"?e.isNightTime()?this.startBloodMoon(t):{ok:!1,message:"\u8840\u6708\u65B9\u5C16\u7891\u5728\u7B49\u5F85\u591C\u5E55\u964D\u4E34\uFF0818:30 \u4E4B\u540E\u518D\u6765\uFF09\u3002",sound:"deny"}:t.type==="colossus_seal"?this.startBoss(t):{ok:!1,message:"\u4EC0\u4E48\u90FD\u6CA1\u6709\u53D1\u751F\u3002",sound:"deny"}:{ok:!1,message:"\u8FD9\u91CC\u6CA1\u6709\u53EF\u4E92\u52A8\u7684\u4E1C\u897F\u3002"}}_pickStarfallSpots(t,e){let i=this.world,n=i.terrain,r=[],o=hi.star_altar.half+1.7;for(let a=0;a<260&&r.length<e;a++){let l=Math.random()*Math.PI*2,c=o+.7+Math.random()*8.5,h=Math.round(t.x+Math.cos(l)*c),d=Math.round(t.z+Math.sin(l)*c);if(Math.hypot(h-t.x,d-t.z)<o)continue;let u=n.getHeight(h,d);if(u<26)continue;let f=null;for(let g=Math.min(76,u+6);g>=1;g--){let x=i.getBlock(h,g,d);if(x!==N.AIR&&x!==N.WATER){f={y:g,id:x};break}}!f||!Wg.has(f.id)||i.getBlock(h,f.y+1,d)===N.AIR&&i.getBlock(h,f.y+2,d)===N.AIR&&i.getBlock(h,f.y-1,d)!==N.WATER&&(r.some(g=>Math.hypot(g.x-h,g.z-d)<1.8)||r.push({x:h,z:d,y:f.y+1,done:!1}))}if(r.length<e)for(let a=0;a<10&&r.length<e;a++){let l=a/10*Math.PI*2+.4,c=Math.round(t.x+Math.cos(l)*(o+.6)),h=Math.round(t.z+Math.sin(l)*(o+.6)),d=n.getHeight(c,h);if(d<26)continue;let u=d;for(let f=d+4;f>=Math.max(1,d-3);f--)if(i.getBlock(c,f,h)===N.AIR&&i.getBlock(c,f-1,h)!==N.AIR&&i.getBlock(c,f-1,h)!==N.WATER){u=f;break}i.getBlock(c,u,h)===N.AIR&&(r.some(f=>Math.hypot(f.x-c,f.z-h)<1.4)||r.push({x:c,z:h,y:u,done:!1}))}return r}startStarfall(t){let e=this.game;this.activeType="starfall",this.activePoi=t,this.activePoiId=t.id,this.total=22,this.remaining=22,t.cooldownUntil=Date.now()+110*1e3;let i=this._pickStarfallSpots(t,6),n=[],r=1.2;for(let a of i)n.push({spot:a,impactTime:r,spawned:!1,impacted:!1}),r+=1.7+Math.random()*1.1;this.starfall={schedule:n,impacts:0,crystals:[],elapsed:0},e.campaign.stats.eventsTriggered=(e.campaign.stats.eventsTriggered||0)+1,e.sound.starfallStart?.(),e.hud.setToast("\u661F\u9668\u96E8\u964D\u4E34\uFF01\u51FB\u788E\u843D\u4E0B\u7684\u661F\u9668\u6676\u7C07\u6536\u96C6\u661F\u5C18\uFF0C\u4F46\u5C0F\u5FC3\u88AB\u661F\u5149\u5F15\u6765\u7684\u591C\u884C\u91CE\u602A\u3002",3600),e.cameraShake=Math.max(e.cameraShake||0,.2);let o=new R(t.x+.5,t.y+1,t.z+.5);return e.mobs.spawnWaveAround(o,["duskwalker","swiftfang","duskwalker"],{eventMinion:!0}),e.onCampaignChanged?.(),{ok:!0,message:"\u661F\u9668\u96E8\u964D\u4E34"}}_spawnMeteor(t){let e=new Rt,i=new Pt(this.meteorHeadGeo,this.meteorHeadMat),n=new Pt(this.meteorTailGeo,this.meteorTailMat);n.position.z=-1.35;let r=new Pt(this.meteorCrossGeo,this.meteorTailMat);r.position.z=-.8;let o=new Pt(this.meteorCrossGeo,this.meteorTailMat);o.position.z=-.8,o.rotation.z=Math.PI/2,e.add(i,n,r,o);let a=new R(t.x+.5+7+Math.random()*3,t.y+27,t.z+.5+5+Math.random()*3),l=new R(t.x+.5,t.y+.45,t.z+.5),c=l.clone().sub(a).normalize();e.quaternion.setFromUnitVectors(Gg,c),e.position.copy(a),this.scene.add(e),this.meteors.push({group:e,from:a,to:l,dir:c,t:0,dur:.72,spot:t,trail:0})}_impactSpot(t){if(t.done)return;t.done=!0;let e=this.game,i=this.world;if(!i)return;let{x:n,y:r,z:o}=t;if(i.getBlock(n,r,o)!==N.AIR)if(i.getBlock(n,r+1,o)===N.AIR)r+=1;else{e.mobs.spawnShockwave(new R(n+.5,r-.5,o+.5),2,7332863,.5);return}i.setBlock(n,r,o,N.STAR_CRYSTAL,!0),i.flushDirty(9),e.effects.spawnBreak(n,r,o,N.STAR_CRYSTAL,18),e.mobs.spawnShockwave(new R(n+.5,r,o+.5),2.3,7332863,.5);for(let l=0;l<5;l++)e.mobs.spawnPuff(new R(n+.5+(Math.random()-.5)*1.2,r+.5+Math.random()*1.4,o+.5+(Math.random()-.5)*1.2),l%2?"#bff7ff":"#8f9cff");e.sound.meteorImpact();let a=e.player;a&&Math.hypot(a.pos.x-n,a.pos.z-o)<18&&(e.cameraShake=Math.max(e.cameraShake||0,.32)),this.starfall&&(this.starfall.impacts+=1,this.starfall.crystals.push({x:n,y:r,z:o}),this.starfall.impacts===1&&e.hud.setToast("\u661F\u9668\u6676\u7C07\u843D\u5730\u4E86\uFF01\u9760\u8FD1\u5E76\u6309\u4F4F\u5DE6\u952E\u91C7\u96C6\uFF0C\u4F46\u8981\u5C0F\u5FC3\u4E89\u62A2\u7684\u91CE\u602A\u3002",3e3))}_updateStarfall(t){if(!this.starfall)return;let e=this.starfall;e.elapsed+=t;for(let i of e.schedule)!i.spawned&&e.elapsed>=i.impactTime-.72&&(i.spawned=!0,this._spawnMeteor(i.spot),this.game.sound.meteorWhoosh?.())}_updateMeteors(t){for(let e=this.meteors.length-1;e>=0;e--){let i=this.meteors[e];i.t+=t/i.dur;let n=Math.min(1,i.t),r=n*n;i.group.position.lerpVectors(i.from,i.to,r),i.trail+=t,i.trail>.07&&(i.trail=0,this.game.mobs.spawnPuff(i.group.position.clone(),"#9cd8ff",.85)),i.t>=1&&(i.group.parent&&i.group.parent.remove(i.group),this.meteors.splice(e,1),this._impactSpot(i.spot))}}_removeAllMeteors(){for(let t of this.meteors)t.group.parent&&t.group.parent.remove(t.group);this.meteors.length=0}startBloodMoon(t){let e=this.game;this.activeType="bloodmoon",this.activePoi=t,this.activePoiId=t.id,this.total=75,this.remaining=75,t.cooldownUntil=Date.now()+135*1e3,e.campaign.stats.eventsTriggered=(e.campaign.stats.eventsTriggered||0)+1,e.sky.setBloodMoon(!0),e.sound.bloodMoonStart(),e.hud.setToast("\u8840\u6708\u5347\u8D77\uFF01\u91CE\u602A\u5237\u65B0\u52A0\u5FEB\u3001\u4F24\u5BB3\u63D0\u5347\uFF0C\u4F46\u6218\u5229\u54C1\u7FFB\u500D\u3002",3400),e.cameraShake=Math.max(e.cameraShake||0,.25);let i=new R(t.x+.5,t.y+1,t.z+.5);return e.mobs.spawnWaveAround(i,["duskwalker","swiftfang","duskwalker"],{eventMinion:!0}),e.onCampaignChanged?.(),{ok:!0,message:"\u8840\u6708\u5347\u8D77"}}startBoss(t){let e=this.game;return this.activeType="boss",this.activePoi=t,this.activePoiId=t.id,this.bossPoi=t,this.bossPhase="summon",this.summonTimer=1.9,this.bossMob=null,this.total=0,this.remaining=0,t.cooldownUntil=0,e.campaign.stats.eventsTriggered=(e.campaign.stats.eventsTriggered||0)+1,e.sound.bossRoar(),e.hud.setToast("\u5927\u5730\u5F00\u59CB\u9707\u98A4\uFF0C\u8FDC\u53E4\u77F3\u50CF\u6B63\u5728\u82CF\u9192\u2026\u2026",2800),e.cameraShake=Math.max(e.cameraShake||0,.35),e.onCampaignChanged?.(),{ok:!0,message:"\u5C01\u5370\u6B63\u5728\u89E3\u9664"}}_spawnBossNow(){let t=this.game,e=this.bossPoi;if(!e){this._clearActive();return}let i=t.player,n=e.x+.5,r=e.y+1.001,o=e.z+2.3,a=Math.atan2(-(i.pos.x-n),-(i.pos.z-o)),l=t.mobs.spawnAt("colossus",n,r,o,{aggro:!0,poi:e,yaw:a});if(!l){this._clearActive();return}this.bossMob=l,this.bossPhase="fight",t.mobs.spawnShockwave(new R(n,r,o),5,16765286,.7),t.cameraShake=Math.max(t.cameraShake||0,.45),t.sound.bossRoar(),t.hud.setToast("\u8FDC\u53E4\u77F3\u50CF\u82CF\u9192\u4E86\uFF01\u8EB2\u5F00\u6A59\u8272\u9884\u8B66\u5708\uFF0C\u51FB\u8D25\u5B83\uFF01",3200)}onBossDefeated(t){let e=t?.poi||this.bossPoi||this.activePoi;e&&(e.status="cleared",e.cooldownUntil=0,e.beam&&(e.beam.visible=!1));let i=this.game;this.activeType==="boss"&&this._clearActive(!0),i.hud.setToast("\u8FDC\u53E4\u77F3\u50CF\u5DF2\u88AB\u51FB\u8D25\uFF0C\u5C01\u5370\u5F52\u4E8E\u5E73\u9759\u3002\u539F\u91CE\u91CD\u65B0\u6062\u590D\u4E86\u5B89\u5B81\u3002",3800),i.sound.quest(),i.onCampaignChanged?.()}onBossReset(t,e="leash"){if(this.activeType!=="boss"){t&&t.forceRemove();return}let i=this.bossPoi||this.activePoi,n=t||this.bossMob;n&&n.alive&&(this.game.mobs.spawnShockwave(n.pos.clone(),3.4,16765286,.55),n.forceRemove()),i&&(i.cooldownUntil=Date.now()+20*1e3),this._clearActive(),this.game.sound.eventEnd(),this.game.hud.setToast(e==="death"?"\u4F60\u5012\u4E0B\u4E86\uFF0C\u8FDC\u53E4\u77F3\u50CF\u56DE\u5230\u5C01\u5370\u4E2D\u4F11\u6574\u3002":"\u79BB\u5F00\u4E86\u5C01\u5370\u53F0\u7684\u8303\u56F4\uFF0C\u8FDC\u53E4\u77F3\u50CF\u56DE\u5230\u5C01\u5370\u4E2D\u4F11\u6574\u3002",2800)}onPlayerDeath(){this.activeType==="boss"&&this.onBossReset(this.bossMob,"death")}_clearActive(t=!1){this.activeType==="bloodmoon"&&this.game.sky&&this.game.sky.setBloodMoon(!1),this.activeType=null,this.activePoi=null,this.activePoiId=null,this.remaining=0,this.total=0,this.bossPhase=null,this.summonTimer=0,this.bossMob=null,this.bossPoi=null,this.starfall=null}_endTimedEvent(t){let e=this.activeType;e==="bloodmoon"&&this.game.sky&&this.game.sky.setBloodMoon(!1),(e==="starfall"||e==="bloodmoon")&&this.game.mobs.endEventMinions(),this._clearActive(),t&&(this.game.hud.setToast(t,3200),this.game.sound.eventEnd()),this.game.onCampaignChanged?.()}cancelActive(){this.activeType==="boss"&&(this.bossMob&&this.bossMob.alive&&this.bossMob.forceRemove(),this.bossPoi&&(this.bossPoi.cooldownUntil=Date.now()+15*1e3)),this.activeType==="bloodmoon"&&this.game.sky&&this.game.sky.setBloodMoon(!1),(this.activeType==="starfall"||this.activeType==="bloodmoon")&&this.game.mobs.endEventMinions(),this._removeAllMeteors(),this._clearActive()}update(t){this._updateMeteors(t);let e=this.activeType;e&&(e==="starfall"?(this.remaining-=t,this._updateStarfall(t),this.remaining<=0&&this._endTimedEvent("\u661F\u9668\u96E8\u5E73\u606F\u4E86\uFF0C\u661F\u9668\u6676\u7C07\u4ECD\u7559\u5728\u539F\u5730\uFF0C\u5C3D\u5FEB\u91C7\u96C6\uFF01")):e==="bloodmoon"?(this.remaining-=t,this.remaining<=0&&this._endTimedEvent("\u8840\u6708\u892A\u53BB\uFF0C\u539F\u91CE\u6062\u590D\u5E73\u9759\u3002")):e==="boss"&&this.bossPhase==="summon"&&(this.summonTimer-=t,this.cameraEventTimer-=t,this.cameraEventTimer<=0&&(this.cameraEventTimer=.32,this.game.cameraShake=Math.max(this.game.cameraShake||0,.18),this.bossPoi&&this.game.mobs.spawnShockwave(new R(this.bossPoi.x+.5,this.bossPoi.y+1.05,this.bossPoi.z+.5),3.2,16765286,.55)),this.summonTimer<=0&&this._spawnBossNow()))}};var qg=new R(0,1,0),Do=class{constructor(t){this.camera=t,this.tool="build",this.swingT=0,this.kick=0,this.aimT=0,this.hasBowArrowMat=null,this.root=new Rt,this.root.name="viewmodel",t.add(this.root);let e=new Ze({color:"#d5dee8",emissive:"#2b3644",emissiveIntensity:.55}),i=new Ze({color:"#8f9aa6",emissive:"#1b222c",emissiveIntensity:.5}),n=new Ze({color:"#e5ad4b",emissive:"#6e4a12",emissiveIntensity:.45}),r=new Ze({color:"#6b4a2d",emissive:"#24160b",emissiveIntensity:.45}),o=new Ze({color:"#9a6c3e",emissive:"#33200f",emissiveIntensity:.5}),a=new Ze({color:"#6d4a29",emissive:"#22150a",emissiveIntensity:.5}),l=new Qt({color:15331831}),c=(m,p,b,v,_,P,T=0,A=0,I=0)=>{let S=new Pt(p,b);return S.position.set(v,_,P),S.rotation.set(T,A,I),m.add(S),S};this.sword=new Rt,this.swordBase={pos:new R(.36,-.36,-.64),rot:new He(-.78,-.16,.42)},c(this.sword,new Ut(.055,.22,.06),r,0,-.02,0),c(this.sword,new Ut(.075,.055,.08),n,0,-.15,0),c(this.sword,new Ut(.25,.045,.085),n,0,.11,0),c(this.sword,new Ut(.07,.62,.055),e,0,.44,0),c(this.sword,new Ut(.02,.5,.06),i,0,.42,.002),c(this.sword,new Ut(.048,.11,.05),e,0,.795,0,0,0,.78),c(this.sword,new Ut(.048,.11,.05),e,0,.795,0,0,0,-.78),this.sword.visible=!1,this.root.add(this.sword),this.bow=new Rt,this.bowBase={pos:new R(.43,-.35,-.82),rot:new He(.12,.62,-.26),scale:.58},this.bowAim={pos:new R(.25,-.27,-.66),rot:new He(.04,.24,-.1),scale:.64},c(this.bow,new Ut(.07,.22,.075),r,0,0,0),c(this.bow,new Ut(.05,.34,.06),o,0,.28,.045,.28,0,0),c(this.bow,new Ut(.045,.3,.055),a,0,.57,.155,.62,0,0),c(this.bow,new Ut(.05,.34,.06),o,0,-.28,.045,-.28,0,0),c(this.bow,new Ut(.045,.3,.055),a,0,-.57,.155,-.62,0,0),c(this.bow,new Ut(.04,.13,.05),n,0,.16,.03,.12,0,0),c(this.bow,new Ut(.04,.13,.05),n,0,-.16,.03,-.12,0,0);let h=new Ut(.012,1,.012);this.stringTop=new Pt(h,l),this.stringBottom=new Pt(h,l),this.bow.add(this.stringTop,this.stringBottom),this.nocked=new Rt;let d=new Qt({color:15326400}),u=new Qt({color:14410988});this.bow.add(this.nocked);let f=new Pt(new Ut(.024,.024,.8),d);this.nockedShaft=f,this.nocked.add(f);let g=new Pt(new Ut(.06,.06,.13),u);g.position.z=-.44,this.nocked.add(g);let x=new Pt(new Ut(.09,.018,.13),new Qt({color:9430631}));x.position.z=.32,this.nocked.add(x),this.bow.visible=!1,this.root.add(this.bow)}setTool(t){this.tool=t,this.swingT=0,this.kick=0,this.aimT=0,this.sword.visible=t==="sword",this.bow.visible=t==="bow"}triggerSwing(){this.swingT=1}triggerRelease(){this.kick=1}_placeString(t,e,i){let n=i.x-e.x,r=i.y-e.y,o=i.z-e.z,a=Math.hypot(n,r,o)||.001;t.position.set((e.x+i.x)/2,(e.y+i.y)/2,(e.z+i.z)/2),t.scale.set(1,a,1),t.quaternion.setFromUnitVectors(qg,new R(n/a,r/a,o/a))}update(t,e={}){let{bobPhase:i=0,bobAmp:n=0,drawCharge:r=0,drawing:o=!1}=e,a=performance.now()*.001,l=Math.cos(i)*.016*n,c=Math.abs(Math.sin(i*2))*.018*n;if(this.tool==="sword"){this.swingT=Math.max(0,this.swingT-t/.3);let h=1-this.swingT,d=this.swingT>0?Math.sin(h*Math.PI):0,u=Math.sin(a*1.6)*.012;this.sword.position.set(this.swordBase.pos.x+l-d*.36,this.swordBase.pos.y+c+u-d*.05,this.swordBase.pos.z-d*.2),this.sword.rotation.set(this.swordBase.rot.x-d*.55+Math.sin(a*1.2)*.015,this.swordBase.rot.y+d*.25,this.swordBase.rot.z-d*1.05)}if(this.tool==="bow"){let h=o?1:0;this.aimT+=(h-this.aimT)*(1-Math.exp(-12*t)),this.kick=Math.max(0,this.kick-t/.28);let d=this.aimT,u=Math.sin(a*1.5)*.01;this.bow.position.set(this.bowBase.pos.x+(this.bowAim.pos.x-this.bowBase.pos.x)*d+l,this.bowBase.pos.y+(this.bowAim.pos.y-this.bowBase.pos.y)*d+c+u,this.bowBase.pos.z+(this.bowAim.pos.z-this.bowBase.pos.z)*d-this.kick*.09),this.bow.rotation.set(this.bowBase.rot.x+(this.bowAim.rot.x-this.bowBase.rot.x)*d-this.kick*.16,this.bowBase.rot.y+(this.bowAim.rot.y-this.bowBase.rot.y)*d,this.bowBase.rot.z+(this.bowAim.rot.z-this.bowBase.rot.z)*d),this.bow.scale.setScalar(this.bowBase.scale+(this.bowAim.scale-this.bowBase.scale)*d);let f=o?r:0,g={x:0,y:.7,z:.24},x={x:0,y:-.7,z:.24},m={x:0,y:0,z:.24+f*.34};this._placeString(this.stringTop,g,m),this._placeString(this.stringBottom,m,x),this.nocked.visible=o&&r>.01,this.nocked.position.set(0,0,m.z)}}};var fs=()=>new Promise(s=>requestAnimationFrame(()=>s())),_i=s=>String(s).padStart(2,"0"),ud=s=>{let t=Math.PI*2;return((s+Math.PI)%t+t)%t-Math.PI},Yg=new st("#1c69a8"),$g=new st("#061a38"),fd=["mossy","amber","cloud","cedar","ember","frost","lucky","north","pebble","sunny","velvet","willow"],Zg={fall:"\u4ECE\u9AD8\u5904\u6454\u843D \u2014\u2014 \u4E0B\u6B21\u8BB0\u5F97\u6162\u6162\u4E0B\u5C71",drown:"\u5728\u6DF1\u6C34\u4E2D\u6EBA\u6C34 \u2014\u2014 \u7559\u610F\u5934\u9876\u7684\u6C27\u6C14\u6CE1\u6CE1",void:"\u5760\u5165\u4E86\u4E16\u754C\u8FB9\u754C\u4E4B\u5916",mob:"\u88AB\u91CE\u602A\u51FB\u5012 \u2014\u2014 \u6309 Q \u5207\u6362\u94C1\u5251\u6216\u730E\u5F13\uFF0C\u63D0\u5347\u88C5\u5907\u540E\u518D\u6765\u6311\u6218",slam:"\u88AB\u5CA9\u7532\u866B\u7684\u91CD\u51FB\u7838\u5012 \u2014\u2014 \u770B\u5230\u6A59\u8272\u9884\u8B66\u5708\u65F6\u8981\u7ACB\u523B\u540E\u64A4",shock:"\u5728\u6C34\u4E0B\u88AB\u6E0A\u5149\u9CD0\u7535\u5012 \u2014\u2014 \u6C34\u4E0B\u4F5C\u6218\u8BB0\u5F97\u53CA\u65F6\u4E0A\u6D6E\u6362\u6C14",fire:"\u88AB\u7130\u82AF\u82B1\u7684\u706B\u7403\u51FB\u4E2D\u5012\u4E0B \u2014\u2014 \u6A2A\u5411\u79FB\u52A8\u53EF\u4EE5\u8EB2\u5F00\u706B\u7403",boss:"\u5012\u5728\u4E86\u8FDC\u53E4\u77F3\u50CF\u7684\u6012\u51FB\u4E4B\u4E0B \u2014\u2014 \u8EB2\u5F00\u9884\u8B66\u5708\uFF0C\u5728\u5B83\u6536\u62DB\u65F6\u53CD\u51FB"},ko=["build","sword","bow"],Kg={build:{name:"\u5EFA\u9020\u6A21\u5F0F",sub:"\u5DE6\u952E\u6316\u6398 / \u653B\u51FB \xB7 \u53F3\u952E\u653E\u7F6E"},sword:{name:"\u94C1\u5251",sub:"\u8FD1\u6218\u6B66\u5668 \xB7 \u5DE6\u952E\u6325\u780D\uFF0C\u4F24\u5BB3 8"},bow:{name:"\u730E\u5F13",sub:"\u8FDC\u7A0B\u6B66\u5668 \xB7 \u6309\u4F4F\u5DE6\u952E\u84C4\u529B\uFF0C\u677E\u5F00\u5C04\u7BAD"}},No=class{constructor(t){this.canvas=t,this.renderer=new Lr({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=_e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(9357557,1),this.scene=new kr,this.camera=new Ge(Ht.baseFov,window.innerWidth/Math.max(1,window.innerHeight),.08,700),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.atlasInfo=zh(),this.icons=Qh(this.atlasInfo),this.materials=$h(this.atlasInfo.canvas),this.sky=new fo(this.scene,this.camera,6),this.effects=new po(this.scene,this.atlasInfo),this.sound=new Ao,this.hud=new go(this.icons),this.inventoryUI=new xo(this.icons),this.journalUI=new Eo,this.menus=new To,this.input=new Ro(this.canvas),this.viewModel=new Do(this.camera),this.campaign=new _o(this),this.mobs=new Po(this),this.events=new Lo(this),this.pois=new So(this),this.state="boot",this.world=null,this.terrain=null,this.player=null,this.inventory=null,this.dayTime=.3,this.elapsed=0,this.lastTime=0,this._raf=0,this._busy=!1,this.target=null,this.mining={active:!1,x:null,y:null,z:null,progress:0},this.unbreakableWarned=!1,this.pendingPlace=!1,this.placeAccum=.22,this.placeWarned=!1,this.tool="build",this.bowDrawing=!1,this.bowCharge=0,this.swingCooldown=0,this.mobTarget=null,this.mobHitDistance=1/0,this.cameraShake=0,this.currentPoiPrompt=null,this._tmpVec=new R,this.sensitivity=1,this.soundOn=!0,this.locked=!1,this.wasLocked=!1,this.expectUnlock=!1,this.dragLook=!1,this.lockFailed=!1,this.lastSpaceTap=0,this.fps=60,this.fpsAccum=0,this.fpsFrames=0,this.hudAccum=1,this.autosaveAccum=0,this.hurtFlash=0,this.bobPhase=0,this.bobAmp=0,this.fovCurrent=Ht.baseFov,this.deathRoll=0,this.cineCenter=new R,this.cineAngle=0,this.cineY=null,this.hasSave=!1,this._tmpDir=new R,this._landTimer=0,this.loadSettings(),this.bindInput(),this.bindMenus(),this.journalUI.setCallbacks({onClaim:()=>this.claimQuest(),onBuy:e=>this.buySupply(e),onClose:()=>this.closeJournal()}),this.playerCallbacks={onHurt:(e,i)=>this.handlePlayerHurt(e,i),onDeath:e=>this.handlePlayerDeath(e),onFootstep:e=>this.sound.step(e),onJump:()=>this.sound.jump(),onSplash:()=>this.sound.splash(),onLand:()=>this.sound.step("stone")},window.addEventListener("resize",()=>this.handleResize()),window.addEventListener("pagehide",()=>this.handlePageHide()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.handlePageHide()})}async boot(){this.menus.showLoading(),this.menus.updateLoading(.02),await fs();let t=this.readSave(),i=(new URLSearchParams(window.location.search).get("seed")||"").trim().slice(0,24);if(t){this.hasSave=!0;try{await this.loadWorld(String(t.seed),t.edits||[],t)}catch(n){console.error("[VoxelCraft] \u8BFB\u53D6\u5B58\u6863\u5931\u8D25\uFF0C\u6539\u4E3A\u751F\u6210\u65B0\u4E16\u754C",n),this.clearSave(),this.hasSave=!1,await this.loadWorld(i||ql(),[],null)}}else this.hasSave=!1,await this.loadWorld(i||"amber-5678",[],null);this.state="menu",this.menus.hideLoading(),this.menus.showTitle({hasSave:this.hasSave,seed:this.terrain.seedStr,summary:this.hasSave?this.makeSummary():""}),this.lastTime=performance.now(),this.startLoop()}readSave(){try{let t=localStorage.getItem(jr);if(!t)return null;let e=JSON.parse(t);return!e||e.version!==2||typeof e.seed!="string"||!e.player?null:e}catch{return null}}clearSave(){try{localStorage.removeItem(jr)}catch{}}loadSettings(){let t={sensitivity:1,soundOn:!0};try{let e=localStorage.getItem(Wl);if(e){let i=JSON.parse(e);typeof i.sensitivity=="number"&&Number.isFinite(i.sensitivity)&&(t.sensitivity=te(i.sensitivity,.4,3)),typeof i.soundOn=="boolean"&&(t.soundOn=i.soundOn)}}catch{}this.sensitivity=t.sensitivity,this.soundOn=t.soundOn,this.sound.setEnabled(this.soundOn)}saveSettings(){try{localStorage.setItem(Wl,JSON.stringify({sensitivity:this.sensitivity,soundOn:this.soundOn}))}catch{}}saveGame({silent:t=!0,announce:e=!1}={}){if(!this.world||!this.player||!this.inventory||this.player.dead)return!1;let i={version:2,seed:this.terrain.seedStr,savedAt:Date.now(),dayTime:this.dayTime,edits:this.world.exportEdits(),player:this.player.toJSON(),inventory:this.inventory.toJSON(),campaign:{...this.campaign.toJSON(),pois:this.pois.toJSON()}};try{return localStorage.setItem(jr,JSON.stringify(i)),this.hasSave=!0,e&&this.hud.flashSaved(),!0}catch{return t||this.hud.setToast("\u4FDD\u5B58\u5931\u8D25\uFF1A\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u4E0D\u53EF\u7528\u6216\u5DF2\u6EE1",2400),!1}}makeSummary(t=null){if(!this.player||!this.inventory)return"";let e=t?.player||this.player.toJSON(),i=t?.inventory||this.inventory.toJSON(),n=new Date(t?.savedAt||Date.now()),r=`${_i(n.getMonth()+1)}-${_i(n.getDate())} ${_i(n.getHours())}:${_i(n.getMinutes())}`,o=0;for(let a of[...i.hotbar||[],...i.storage||[]])a&&(o+=a.count);return`\u4E0A\u6B21\u5192\u9669 \xB7 ${r} \xB7 \u5750\u6807 ${Math.round(e.x)}, ${Math.round(e.y)}, ${Math.round(e.z)} \xB7 \u751F\u547D ${Math.round(e.health??20)}/20 \xB7 \u7269\u8D44 ${o} \u4EF6`}handlePageHide(){this.world&&this.player&&!this.player.dead&&["playing","paused","inventory","journal"].includes(this.state)&&this.saveGame({silent:!0})}isNightTime(){let t=(this.dayTime*24%24+24)%24;return t>=18.5||t<5.2}applyUpgrades(){this.player&&(this.player.speedMul=this.campaign.upgrades.swiftCharm?1.12:1)}onUpgradeChanged(){this.applyUpgrades()}grantResources(t,e={}){let i=this.player,n=e.pos||new R(i.pos.x,i.pos.y+1.6,i.pos.z),r=!1;for(let[o,a]of Object.entries(t||{})){if(!(a>0))continue;r=!0,this.campaign.addResource(o,a),(e.source==="mob"||e.source==="block")&&this.campaign.recordResource(o,a);let l=je[o];if(l&&e.pos){let c=new R(n.x+(Math.random()-.5)*.6,n.y+Math.random()*.3,n.z+(Math.random()-.5)*.6);this.mobs.spawnFloater(c,`+${a} ${l.name}`,"loot",l.color)}}r&&this.onCampaignChanged()}onCampaignChanged(){if(!this.world||!this.player)return;let t=this.buildTrackerData();this.hud.updateTracker(t),this.state==="journal"&&this.journalUI.render()}onQuestReady(t){this.hud.setToast(`\u4EFB\u52A1\u76EE\u6807\u8FBE\u6210\uFF1A${t.title} \xB7 \u6309 J \u6253\u5F00\u5192\u9669\u624B\u518C\u9886\u53D6\u5956\u52B1`,2800),this.sound.quest(),this.onCampaignChanged()}buildTrackerData(){let t=this.campaign,e=t.currentQuest,i,n,r="",o=0,a="",l=null;e?(i=e.title,n=e.objective.label,r=`${t.progress} / ${e.objective.target}`,o=Math.round(t.progress/e.objective.target*100),t.isClaimable?a="\u76EE\u6807\u5DF2\u8FBE\u6210 \xB7 \u6309 J \u6253\u5F00\u5192\u9669\u624B\u518C\u9886\u53D6\u5956\u52B1":a="\u6309 J \u67E5\u770B\u624B\u518C\u4E0E\u56FE\u9274 \xB7 \u8DDF\u968F\u53F3\u4E0A\u89D2\u7F57\u76D8\u63A2\u7D22\u8D44\u6E90\u70B9",e.objective.type==="starCrystal"?l="star_altar":e.objective.type==="bloodMoonKill"?l="blood_obelisk":e.objective.type==="killType"&&(l="colossus_seal")):(i="\u539F\u91CE\u5B88\u62A4\u8005",n="\u4E94\u6BB5\u4E3B\u7EBF\u5192\u9669\u5DF2\u5168\u90E8\u5B8C\u6210",r="\u5B8C\u6210",o=100,a="\u6309 J \u56DE\u987E\u5192\u9669\u6863\u6848\u3001\u8865\u7ED9\u4E0E\u91CE\u602A\u56FE\u9274");let c=[],h=u=>{u&&!c.includes(u)&&c.push(u)};e&&e.objective.type==="resource"&&h(e.objective.key),h("starDust"),h("shadowCrystal"),h("potion"),c.length<4&&h("swiftClaw"),c.length<4&&h("rockCore");let d=c.slice(0,4).map(u=>({name:je[u].name,color:je[u].color,value:t.resources[u]||0}));return{title:i,desc:n,progressText:r,pct:o,hint:a,ready:t.isClaimable,chips:d,preferredPoi:l}}updateCompassFromTracker(t){let e=this.pois.getCompassTarget(this.player.pos,t.preferredPoi);if(!e){this.hud.updateCompass(null);return}let i=this.player.yaw,n=-Math.sin(i),r=-Math.cos(i),o=Math.cos(i),a=-Math.sin(i),l=e.dx*n+e.dz*r,c=e.dx*o+e.dz*a,h=Math.atan2(c,l);this.hud.updateCompass({text:`${e.name} \xB7 ${Math.round(e.distance)}m${e.suffix||""}`,angle:h,color:e.css})}updatePoiPrompt(){if(!this.player)return;let t=this.pois.getNearestInteractable(this.player.pos);if(!t){this.currentPoiPrompt=null,this.hud.setInteractPrompt(null);return}let e=this.pois.getPoiPrompt(t);this.currentPoiPrompt=e,this.hud.setInteractPrompt({text:e.text,ready:e.available})}tryInteractPoi(){if(this.state!=="playing"||!this.player)return;let t=this.pois.getNearestInteractable(this.player.pos);if(!t)return;let e=this.pois.getPoiPrompt(t);if(!e.available){(e.text.includes("\u6C89\u5BC2\u4E2D")||e.text.includes("\u7B49\u5F85"))&&this.sound.deny(),this.hud.setToast(e.text,2300);return}let i=this.events.trigger(t);if(!i.ok){this.sound.deny(),this.hud.setToast(i.message||"\u6B64\u523B\u65E0\u6CD5\u4E92\u52A8",2400);return}this.hud.setInteractPrompt(null),this.currentPoiPrompt=null,this.sound.click()}claimQuest(){let t=this.campaign.claimCurrent();return t?(this.journalUI.flash(`\u5DF2\u9886\u53D6\u300C${t.quest.title}\u300D\u5956\u52B1\uFF1A${vo(t.reward)}`,"ok"),this.sound.quest(),this.onCampaignChanged(),this.journalUI.render(),t):null}buySupply(t){let e=this.campaign.buySupply(t);return e.ok?(this.journalUI.flash(`\u5DF2\u5151\u6362\u300C${e.supply.name}\u300D`,"ok"),this.sound.purchase(),this.onCampaignChanged(),this.journalUI.render()):(this.journalUI.flash(e.message||"\u5151\u6362\u5931\u8D25","warn"),this.sound.deny()),e}usePotion(){if(this.state!=="playing"||!this.player||this.player.dead)return;let t=this.player;if(t.health>=Ht.maxHealth){this.hud.setToast("\u751F\u547D\u503C\u5DF2\u6EE1\uFF0C\u4E0D\u9700\u8981\u996E\u7528\u6CBB\u7597\u836F\u5242",1500);return}if((this.campaign.resources.potion||0)<=0){this.hud.setToast("\u6CA1\u6709\u6CBB\u7597\u836F\u5242\u4E86 \xB7 \u53EF\u5728\u5192\u9669\u624B\u518C\uFF08J\uFF09\u91CC\u7528\u661F\u5C18\u5151\u6362",2200),this.sound.deny();return}this.campaign.resources.potion-=1;let e=Math.min(Ht.maxHealth-t.health,8);t.health+=e,t.healthChanged=!0,this.sound.potion(),this.hud.updateHearts(t.health),this.hud.flashLabel("\u6CBB\u7597\u836F\u5242",`\u6062\u590D ${e} \u70B9\u751F\u547D`),this.hud.setEffects({underwater:!!t.headInWater,damage:te(this.hurtFlash,0,1),lowHealth:t.health<=6,bloodMoon:this.events.isBloodMoon()});let i=new R(t.pos.x,t.pos.y+1.9,t.pos.z);this.mobs.spawnFloater(i,`+${e}`,"heal","#8ff0a4"),this.onCampaignChanged()}openJournal(){this.state==="playing"&&(this.cancelBowDraw(),this.clearMining(),this.effects.setMining(null,0),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.state="journal",this.input.clear(),this.dragLook=!1,this.releaseLock(),this.journalUI.open(this.campaign))}closeJournal(){this.state==="journal"&&(this.journalUI.close(),this.enterPlaying())}async loadWorld(t,e,i){this.state="loading",this.input.clear(),this.target=null,this.mobTarget=null,this.clearMining(),this.pendingPlace=!1,this.hurtFlash=0,this.deathRoll=0,this.cameraShake=0,this.bowDrawing=!1,this.bowCharge=0,this.swingCooldown=0,this.tool="build",this.currentPoiPrompt=null,this.dragLook=!1,this.releaseLock(),this.events.clear(),this.mobs.clear(),this.pois.clear(),this.inventoryUI.close(),this.journalUI.close(),this.viewModel.setTool("build"),this.hud.updateMobCard(null),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.setInteractPrompt(null),this.world&&(this.world.dispose(),this.world=null),this.effects.reset(),this.hud.setEffects({underwater:!1,damage:0,lowHealth:!1,bloodMoon:!1}),this.menus.showLoading("\u6B63\u5728\u96D5\u7422\u65B9\u5757\u4E16\u754C","\u751F\u6210\u5730\u5F62 \xB7 \u642D\u5EFA\u533A\u5757 \xB7 \u70B9\u4EAE\u5929\u7A7A"),this.menus.updateLoading(.03),await fs();let n=new ro(t),r=new co(this.scene,n,this.materials,6);r.loadEdits(e||[]),this.terrain=n,this.world=r,this.mobs.setWorld(r),this.events.setWorld(r),this.pois.setWorld(r);let o,a=!!(i&&i.player&&Number.isFinite(i.player.x)&&Number.isFinite(i.player.z));if(a){let d=i.player,u=d.spawn||{},f=(g,x)=>typeof g=="number"&&Number.isFinite(g)?g:x;o=new R(f(u.x,d.x),f(u.y,40),f(u.z,d.z))}else{let d=n.findSpawnColumn();this.menus.updateLoading(.07),await fs(),r.prime(Math.floor(d.x/16),Math.floor(d.z/16),1,(f,g)=>{this.menus.updateLoading(.07+.22*(f/g))});let u=r.findSafeSpawn(d);o=new R(u.x,u.y,u.z)}let l=a?i.player.x:o.x,c=a?i.player.z:o.z;if(this.menus.updateLoading(.31),await fs(),r.prime(Math.floor(l/16),Math.floor(c/16),2,(d,u)=>{this.menus.updateLoading(.31+.62*(d/u))}),r.flushDirty(30),this.menus.updateLoading(.97),await fs(),a)this.player=new Ns(o),this.player.load(i.player),this.inventory=new Us(i.inventory||null),this.dayTime=typeof i.dayTime=="number"&&Number.isFinite(i.dayTime)?(i.dayTime%1+1)%1:.3;else{let d=this.pickSpawnYaw(o);this.player=new Ns(o),this.player.resetAt(o,d),this.inventory=new Us,this.dayTime=.3}this.campaign.load(a&&i.campaign||null),this.applyUpgrades();let h=a&&i.campaign?i.campaign.pois:null;this.pois.buildInitial(h),this.autosaveAccum=0,this.target=null,this.mobTarget=null,this.clearMining(),this.hud.renderHotbar(this.inventory),this.hud.updateTool("build"),this.effects.setTarget(null),this.effects.setMining(null,0),this.cineCenter.copy(this.player.pos),this.cineAngle=Math.PI/2-this.player.yaw,this.cineY=null,this.updateCineCamera(0,!0),r.flushDirty(30),this.menus.updateLoading(1),await fs()}pickSpawnYaw(t){let e=new R(t.x,t.y+Ht.eyeHeight,t.z),i=new R,n=0,r=-1/0;for(let o=0;o<16;o++){let a=o/16*Math.PI*2,l=Math.sin(a),c=Math.cos(a);i.set(l,-.07,c).normalize();let h=uo(this.world,e,i,24,so),d=h?h.distance:26,u=this.terrain.getHeight(Math.floor(t.x+l*14),Math.floor(t.z+c*14));d+=te((t.y-u)*.25,-2,2.5),this.terrain.getBiome(Math.floor(t.x+l*18),Math.floor(t.z+c*18),u)==="ocean"&&(d+=2),d>r&&(r=d,n=a+Math.PI)}return ud(n)}bindInput(){this.input.on("keydown",t=>this.handleKeyDown(t)),this.input.on("keyup",t=>{this.state==="playing"&&t.code==="Space"&&t.preventDefault()}),this.input.on("mousedown",t=>this.handleMouseDown(t)),this.input.on("mouseup",t=>this.handleMouseUp(t)),this.input.on("mousemove",t=>this.handleMouseMove(t)),this.input.on("wheel",t=>this.handleWheel(t)),this.input.on("lockchange",t=>this.handleLockChange(t)),this.input.on("lockerror",()=>this.handleLockError()),this.input.on("contextmenu",t=>t.preventDefault())}bindMenus(){this.menus.setCallbacks({onNewWorld:t=>this.startNewWorld(t),onContinue:()=>this.continueGame(),onRandomSeed:()=>`${fd[Math.floor(Math.random()*fd.length)]}-${Math.floor(Math.random()*9e3+1e3)}`,onResume:()=>this.resume(),onSave:()=>{this.saveGame({silent:!1,announce:!0})?this.menus.flashPauseSaved?.("\u8FDB\u5EA6\u5DF2\u4FDD\u5B58"):this.menus.flashPauseSaved?.("\u4FDD\u5B58\u5931\u8D25")},onToTitle:()=>this.returnToTitle(),onSensitivity:t=>{this.sensitivity=te(Number(t)||1,.4,3),this.saveSettings()},onSoundToggle:()=>{this.soundOn=!this.soundOn,this.sound.setEnabled(this.soundOn),this.menus.setSound(this.soundOn),this.saveSettings(),this.soundOn&&(this.sound.resume(),this.sound.click())},onRespawn:()=>this.respawn(),onDeathTitle:()=>this.returnToTitle()})}async startNewWorld(t){if(this.state!=="menu"||this._busy)return;this._busy=!0,this.sound.resume();let e=String(t||"").trim().slice(0,24)||ql();try{this.menus.hideTitle(),this.hud.hide(),await this.loadWorld(e,[],null),this.hasSave=!0,this.saveGame({silent:!0}),this.enterPlaying(),this.hud.setToast(`\u6B22\u8FCE\u6765\u5230\u300C${e}\u300D\u7684\u4E16\u754C \xB7 \u6309 J \u67E5\u770B\u5192\u9669\u624B\u518C\uFF0C\u8DDF\u968F\u7F57\u76D8\u63A2\u7D22\u8D44\u6E90\u70B9`,3600)}catch(i){console.error("[VoxelCraft] \u751F\u6210\u65B0\u4E16\u754C\u5931\u8D25",i),this.state="menu",this.menus.hideLoading(),this.hud.setToast("\u751F\u6210\u4E16\u754C\u65F6\u51FA\u4E86\u70B9\u95EE\u9898\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21",2600)}finally{this._busy=!1}}continueGame(){this.state!=="menu"||this._busy||!this.world||!this.player||(this.sound.resume(),this.enterPlaying())}enterPlaying(){let t=this.state;this.state="playing",this.menus.hideLoading(),this.menus.hideTitle(),this.menus.hidePause(),this.menus.hideDeath(),this.inventoryUI.close(),this.journalUI.close(),(t==="menu"||t==="dead"||t==="loading")&&this.flashFade(),this.input.clear(),this.dragLook=!1,this.pendingPlace=!1,this.placeAccum=.22,this.target=null,this.mobTarget=null,this.mobHitDistance=1/0,this.swingCooldown=0,this.bowDrawing=!1,this.bowCharge=0,this.mining={active:!1,x:null,y:null,z:null,progress:0},this.effects.setTarget(null),this.effects.setMining(null,0),this.hurtFlash=0,this.deathRoll=0,this.hud.invalidate(),this.hud.show(),this.hud.renderHotbar(this.inventory),this.hud.updateHearts(this.player.health),this.hud.updateBubbles(this.player.air,Ht.maxAir,this.player.headInWater),this.hud.setEffects({underwater:!!this.player.headInWater&&!this.player.dead,damage:0,lowHealth:this.player.health>0&&this.player.health<=6,bloodMoon:this.events.isBloodMoon()}),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.setTargetName(""),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.hud.updateTool(this.tool),this.hud.updateEventChip(this.currentEventChip()),this.viewModel.setTool(this.tool),this.hudAccum=1,this.updatePoiPrompt(),this.updateCompassFromTracker(this.buildTrackerData()),this.hud.updateTracker(this.buildTrackerData()),this.bobAmp=0,this.fovCurrent=Ht.baseFov,this.camera.fov=Ht.baseFov,this.camera.updateProjectionMatrix(),document.activeElement&&typeof document.activeElement.blur=="function"&&document.activeElement.blur(),this.requestLock()}currentEventChip(){let t=this.events.getEventInfo();return t?{type:t.type,name:t.name,remaining:t.remaining,timed:t.timed}:null}flashFade(){let t=document.getElementById("fade-overlay");t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}pause(){this.state==="playing"&&(this.state="paused",this.input.clear(),this.dragLook=!1,this.releaseLock(),this.clearMining(),this.cancelBowDraw(),this.mobTarget=null,this.effects.setTarget(null),this.effects.setMining(null,0),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.setTargetName(""),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.saveGame({silent:!0}),this.menus.showPause({seed:this.terrain.seedStr,clock:this.formatClock(this.dayTime),sensitivity:this.sensitivity,soundOn:this.soundOn}))}resume(){this.state==="paused"&&(this.sound.resume(),this.enterPlaying())}openInventory(){this.state==="playing"&&(this.state="inventory",this.input.clear(),this.dragLook=!1,this.releaseLock(),this.clearMining(),this.cancelBowDraw(),this.mobTarget=null,this.effects.setTarget(null),this.effects.setMining(null,0),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.inventoryUI.open(this.inventory,{onStorageClick:t=>{this.inventory.swapStorageWithSelected(t),this.afterInventoryChange(),this.sound.click()},onHotbarClick:t=>{this.inventory.select(t),this.tool!=="build"&&this.setTool("build",!1),this.hud.renderHotbar(this.inventory),this.inventoryUI.render(),this.sound.click()},onClose:()=>this.closeInventory()}))}closeInventory(){if(this.state!=="inventory")return;this.inventoryUI.close(),this.enterPlaying();let t=this.inventory.getSelected();this.hud.setItemName(t?t.id:null)}afterInventoryChange(){this.hud.renderHotbar(this.inventory),this.inventoryUI.render()}respawn(){this.state==="dead"&&(this.sound.resume(),this.player.respawn(),this.target=null,this.mobTarget=null,this.hurtFlash=0,this.deathRoll=0,this.bobAmp=0,this.cameraShake=0,this.bowDrawing=!1,this.bowCharge=0,this.swingCooldown=0,this.events.onPlayerRespawn?.(),this.setTool("build",!1),this.world.prime(Math.floor(this.player.spawn.x/16),Math.floor(this.player.spawn.z/16),1),this.world.update(this.player.pos.x,this.player.pos.z,8),this.enterPlaying(),this.saveGame({silent:!0}),this.hud.setToast("\u5DF2\u5728\u4E16\u754C\u51FA\u751F\u70B9\u91CD\u751F \xB7 \u751F\u547D\u4E0E\u6C27\u6C14\u5DF2\u6062\u590D",2400))}returnToTitle(){this.state!=="paused"&&this.state!=="dead"||(this.player.dead&&(this.player.respawn(),this.world.prime(Math.floor(this.player.spawn.x/16),Math.floor(this.player.spawn.z/16),1)),this.saveGame({silent:!0}),this.releaseLock(),this.input.clear(),this.dragLook=!1,this.cancelBowDraw(),this.events.cancelActive(),this.mobs.clear(),this.inventoryUI.close(),this.journalUI.close(),this.menus.hidePause(),this.menus.hideDeath(),this.hud.hide(),this.hud.setEffects({underwater:!1,damage:0,lowHealth:!1,bloodMoon:!1}),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.updateEventChip(null),this.hud.updateCompass(null),this.hud.updateTool("build"),this.effects.setTarget(null),this.clearMining(),this.target=null,this.mobTarget=null,this.hurtFlash=0,this.cameraShake=0,this.tool="build",this.viewModel.setTool("build"),this.state="menu",this.cineCenter.copy(this.player.pos),this.cineAngle=Math.PI/2-this.player.yaw,this.cineY=null,this.menus.showTitle({hasSave:this.hasSave,seed:this.terrain.seedStr,summary:this.hasSave?this.makeSummary():""}))}setSelectedSlot(t,e=!0){if(!(!this.inventory||t<0||t>=9)&&(this.tool!=="build"&&this.setTool("build",!1),this.inventory.select(t),this.hud.renderHotbar(this.inventory),this.state==="inventory"&&this.inventoryUI.render(),e)){let i=this.inventory.getSelected();this.hud.setItemName(i?i.id:null),this.sound.click()}}cycleSlot(t){if(!this.inventory)return;this.tool!=="build"&&this.setTool("build",!1),this.inventory.selectOffset(t),this.hud.renderHotbar(this.inventory);let e=this.inventory.getSelected();this.hud.setItemName(e?e.id:null),this.sound.click()}toggleFly(){if(this.state!=="playing"||!this.player||this.player.dead)return;let t=this.player.toggleFly();this.hud.setToast(t?"\u98DE\u884C\u6A21\u5F0F\u5DF2\u5F00\u542F \xB7 \u7A7A\u683C\u4E0A\u5347 / Shift \u4E0B\u964D":"\u98DE\u884C\u6A21\u5F0F\u5DF2\u5173\u95ED",1700),this.sound.click()}cycleTool(){if(this.state!=="playing")return;let t=ko.indexOf(this.tool);this.setTool(ko[(t+1)%ko.length],!0)}setTool(t,e=!0){if(ko.includes(t)&&(this.bowDrawing&&(this.bowDrawing=!1,this.bowCharge=0,this.hud.setBowCharge(!1,0)),this.tool!==t&&(this.clearMining(),this.effects.setMining(null,0),this.effects.setTarget(null),this.swingCooldown=0,this.target=null,this.mobTarget=null,this.mobHitDistance=1/0),this.tool=t,this.viewModel.setTool(t),this.hud.updateTool(t),e)){let i=Kg[t];this.hud.flashLabel(i.name,i.sub),this.sound.click()}}cancelBowDraw(){this.bowDrawing=!1,this.bowCharge=0,this.hud?.setBowCharge(!1,0)}releaseBowShot(){if(this.state!=="playing"||this.tool!=="bow")return;let t=te(this.bowCharge,.12,1),e=this.campaign.upgrades.hawkEye?1.25:1,i=(3+9*t)*e,n=this.player.getForward(new R),r=this.camera.position;this.mobs.fireArrow(r,n,t,i,t>=.95),this.bowCharge=0,this.swingCooldown=.42,this.viewModel.triggerRelease(),this.hud.setBowCharge(!1,0)}performMelee(t){let e=t?4.3:3.25;this.swingCooldown=t?.48:.44,t&&(this.viewModel.triggerSwing(),this.sound.swordSwing());let i=this.mobTarget;if(i&&i.alive&&this.mobHitDistance<=e+.15){let n=this.player.getForward(this._tmpVec),r=Math.hypot(n.x,n.z)||1,o=new R(n.x/r,0,n.z/r);this.mobs.damageMob(i,t?8:3,{kind:"melee",dir:o,knockback:t?5.4:2.8,source:"player"}),this.swingCooldown=t?.48:.44}}handleKeyDown(t){let e=t.code;if(this.state==="playing"){if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),t.repeat)return;if(e.startsWith("Digit")){let i=Number(e.slice(5));i>=1&&i<=9&&this.setSelectedSlot(i-1)}else if(e==="KeyE")t.preventDefault(),this.openInventory();else if(e==="KeyJ")t.preventDefault(),this.openJournal();else if(e==="KeyQ")this.cycleTool();else if(e==="KeyR")this.tryInteractPoi();else if(e==="KeyH")this.usePotion();else if(e==="Escape")this.pause();else if(e==="KeyF")this.toggleFly();else if(e==="Space"){let i=performance.now();i-this.lastSpaceTap<300?(this.lastSpaceTap=0,this.toggleFly()):this.lastSpaceTap=i}}else if(this.state==="inventory"){if(e==="KeyE"||e==="Escape")t.preventDefault(),this.closeInventory();else if(e.startsWith("Digit")){let i=Number(e.slice(5));i>=1&&i<=9&&this.setSelectedSlot(i-1,!1)}}else this.state==="journal"?(e==="KeyJ"||e==="Escape")&&(t.preventDefault(),this.closeJournal()):this.state==="paused"?e==="Escape"&&(t.preventDefault(),this.resume()):this.state==="dead"&&e==="Enter"&&!t.repeat&&(t.preventDefault(),this.respawn())}handleMouseDown(t){if(!(this.state!=="playing"||!this.player))if(this.lockFailed&&!this.locked&&(this.lockFailed=!1,this.requestLock()),t.button===0)this.mining.progress=0,this.tool==="bow"&&this.swingCooldown<=0&&(this.bowDrawing=!0,this.bowCharge=0);else if(t.button===2){if(this.tool==="bow"){this.locked||(this.dragLook=!0);return}this.pendingPlace=!0,this.placeAccum=0,this.placeWarned=!1,this.locked||(this.dragLook=!0)}else t.button===1&&(t.preventDefault(),this.pickTargetBlock())}handleMouseUp(t){t.button===0&&this.state==="playing"&&this.bowDrawing&&(this.bowDrawing=!1,this.releaseBowShot()),t.button===2&&(this.dragLook=!1)}handleMouseMove(t){if(this.state!=="playing"||!this.player||!this.locked&&!this.dragLook)return;let e=t.movementX||0,i=t.movementY||0,n=.0022*this.sensitivity;this.player.yaw=ud(this.player.yaw-e*n),this.player.pitch=te(this.player.pitch-i*n,-Math.PI/2+.015,Math.PI/2-.015)}handleWheel(t){this.state==="playing"&&(t.preventDefault(),!(Math.abs(t.deltaY)<1)&&this.cycleSlot(t.deltaY>0?1:-1))}requestLock(){try{if(!this.canvas.requestPointerLock){this.handleLockError();return}let t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>this.handleLockError())}catch{this.handleLockError()}}releaseLock(){if(document.pointerLockElement===this.canvas){this.expectUnlock=!0;try{document.exitPointerLock()}catch{this.expectUnlock=!1}}}handleLockChange(t){if(this.locked=t,t)this.wasLocked=!0,this.expectUnlock=!1,this.dragLook=!1,this.lockFailed=!1;else{let e=this.wasLocked,i=this.expectUnlock;this.expectUnlock=!1,this.wasLocked=!1,this.dragLook=!1,e&&!i&&this.state==="playing"&&this.pause()}}handleLockError(){this.lockFailed=!0,this.state==="playing"&&this.hud.setToast("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u9501\u5B9A\u9F20\u6807\uFF1A\u6309\u4F4F\u53F3\u952E\u62D6\u52A8\u53EF\u8F6C\u52A8\u89C6\u89D2\uFF0C\u70B9\u51FB\u753B\u9762\u53EF\u91CD\u8BD5",3200)}updateCamera(t){let e=this.player,i=this.camera,r=e.onGround&&!e.flying&&!e.inWater&&e.horizontalSpeed>.5?te(e.horizontalSpeed/Ht.walkSpeed,0,1.35):0;this.bobAmp+=(r-this.bobAmp)*(1-Math.exp(-10*t)),this.bobPhase+=t*9*(.65+this.bobAmp*.45);let o=Math.sin(this.bobPhase*2)*.034*this.bobAmp,a=Math.cos(this.bobPhase)*.024*this.bobAmp,l=Math.sin(this.bobPhase)*.006*this.bobAmp;if(e.dead)this.deathRoll+=(-.32-this.deathRoll)*(1-Math.exp(-3*t)),l=this.deathRoll,o=-.62*Math.min(1,Math.abs(this.deathRoll)/.32);else if(e.hurtTime>0){let d=e.hurtTime/.38;o+=Math.sin(this.elapsed*58)*.028*d,l+=Math.sin(this.elapsed*47)*.016*d}let c=Math.sin(e.yaw),h=Math.cos(e.yaw);if(i.position.set(e.pos.x+h*a,e.pos.y+e.eyeHeight+o,e.pos.z-c*a),i.rotation.set(e.pitch,e.yaw,l,"YXZ"),!e.dead){let d=Ht.baseFov;e.sprinting&&(d+=5.5),e.flying&&e.horizontalSpeed>7&&(d+=4),e.headInWater&&(d-=4),this.fovCurrent+=(d-this.fovCurrent)*(1-Math.exp(-7*t)),Math.abs(i.fov-this.fovCurrent)>.01&&(i.fov=this.fovCurrent,i.updateProjectionMatrix())}}updateCineCamera(t,e=!1){let i=this.cineCenter;this.cineAngle+=t*.05;let n=21,r=i.x+Math.cos(this.cineAngle)*n,o=i.z+Math.sin(this.cineAngle)*n,a=this.terrain?this.terrain.getHeight(Math.floor(r),Math.floor(o)):i.y,l=Math.max(i.y+13.5,a+9,37);e||this.cineY==null?this.cineY=l:this.cineY+=(l-this.cineY)*(1-Math.exp(-1.6*t));let c=this.camera;c.position.set(r,this.cineY,o),c.lookAt(i.x,i.y+2,i.z),Math.abs(c.fov-64)>.05&&(c.fov=64,c.updateProjectionMatrix())}computeTarget(){let t=this.player.getForward(this._tmpDir);return uo(this.world,this.camera.position,t,6,so)}updateTargetOnly(){this.target=this.state==="playing"&&this.tool==="build"&&!this.mobTarget?this.computeTarget():null}clearMining(){this.mining.active=!1,this.mining.progress=0}applyCameraShake(t){if(this.cameraShake>.001){let e=Math.min(1,this.cameraShake),i=this.elapsed;this.camera.position.x+=Math.sin(i*73)*.055*e,this.camera.position.y+=Math.sin(i*91+1.3)*.045*e,this.camera.rotation.z+=Math.sin(i*67+.4)*.022*e,this.cameraShake=Math.max(0,this.cameraShake-t*(1+this.cameraShake*1.4))}}updateInteraction(t){this.swingCooldown=Math.max(0,this.swingCooldown-t);let e=this.player,i=this.camera.position,n=e.getForward(this._tmpDir),r=uo(this.world,i,n,32,so),o=r&&r.distance<=6?r:null,a=this.tool==="bow",l=a?26:this.tool==="sword"?4.45:3.25,c=a||this.tool==="sword"||this.tool==="build"?this.mobs.raycastMob(i,n,l):null,h=c&&(!r||c.distance<r.distance-.02)?c:null;if(this.mobTarget=h?h.mob:null,this.mobHitDistance=h?h.distance:1/0,this.target=this.tool==="build"&&!h?o:null,a){this.mining.active=!1,this.mining.progress=0,this.pendingPlace=!1,this.placeAccum=.22,this.bowDrawing&&(this.input.mouse.left?this.bowCharge=Math.min(1,this.bowCharge+t/.85):this.cancelBowDraw());return}if(this.bowDrawing&&this.cancelBowDraw(),this.tool==="sword"){this.mining.active=!1,this.mining.progress=0,this.mining.x=null,this.mining.y=null,this.mining.z=null,this.pendingPlace=!1,this.placeAccum=.22,this.input.mouse.left&&this.swingCooldown<=0&&this.performMelee(!0);return}if(h){this.mining.active=!1,this.mining.progress=0,this.pendingPlace=!1,this.placeAccum=.22,this.input.mouse.left&&this.swingCooldown<=0&&this.performMelee(!1);return}let d=o;if(!d){this.target=null,this.mining.active=!1,this.mining.progress=0,this.mining.x=null,this.mining.y=null,this.mining.z=null,this.pendingPlace=!1,this.placeAccum=.22;return}this.target=d,(this.mining.x!==d.x||this.mining.y!==d.y||this.mining.z!==d.z)&&(this.mining.x=d.x,this.mining.y=d.y,this.mining.z=d.z,this.mining.progress=0,this.mining.active=!1,this.unbreakableWarned=!1);let u=ke(d.id);this.input.mouse.left?u.hardness===1/0?(this.mining.active=!1,this.mining.progress=0,this.unbreakableWarned||(this.unbreakableWarned=!0,this.hud.setToast(`${u.name}\u65E0\u6CD5\u88AB\u7834\u574F`,1500))):(this.mining.active=!0,this.mining.progress+=t/Math.max(.12,u.hardness),this.mining.progress>=1&&(this.breakTarget(this.target),this.mining.active=!1,this.mining.progress=0,this.mining.x=null,this.mining.y=null,this.mining.z=null)):(this.mining.active=!1,this.mining.progress=0),this.input.mouse.right?(this.placeAccum+=t,(this.pendingPlace||this.placeAccum>=.22)&&(this.pendingPlace=!1,this.placeAccum=0,this.tryPlace())):(this.placeAccum=.22,this.pendingPlace&&(this.pendingPlace=!1,this.tryPlace()))}breakTarget(t){let e=ke(t.id);if(this.world.setBlock(t.x,t.y,t.z,N.AIR,!0)){if(this.effects.spawnBreak(t.x,t.y,t.z,t.id,e.sound==="glass"?18:14),this.sound.breakBlock(e.sound),e.drop&&this.inventory.add(e.drop,1)>0&&this.hud.setToast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7684\u65B9\u5757\u6D88\u5931\u4E86",1900),e.resourceDrop){let n=new R(t.x+.5,t.y+.8,t.z+.5);this.grantResources({[e.resourceDrop.key]:e.resourceDrop.amount},{pos:n,source:"block"})}e.key==="star_crystal"&&(this.campaign.recordStarCrystal(),this.sound.crystal(),this.onCampaignChanged()),this.hud.renderHotbar(this.inventory),this.world.flushDirty(9),this.updateTargetOnly()}}blockIntersectsPlayer(t,e,i){let n=this.player,r=n.width/2,o=n.pos.x-r,a=n.pos.x+r,l=n.pos.y,c=n.pos.y+n.height,h=n.pos.z-r,d=n.pos.z+r,u=.002;return t+1>o+u&&t<a-u&&e+1>l+u&&e<c-u&&i+1>h+u&&i<d-u}tryPlace(){if(this.state!=="playing"||!this.target)return;let t=this.target;if(t.nx===0&&t.ny===0&&t.nz===0)return;let e=t.px,i=t.py,n=t.pz;if(i<1||i>=80)return;let r=this.world.getBlock(e,i,n);if(!Wh(r))return;let o=this.inventory.getSelected();if(!o){this.placeWarned||(this.placeWarned=!0,this.hud.setToast("\u5F53\u524D\u624B\u6301\u680F\u4F4D\u4E3A\u7A7A \xB7 \u6309 E \u6253\u5F00\u80CC\u5305",1700));return}let a=ke(o.id);a.solid&&this.blockIntersectsPlayer(e,i,n)||!this.world.setBlock(e,i,n,o.id,!0)||(this.inventory.consumeSelected(),this.hud.renderHotbar(this.inventory),this.effects.spawnDust(e,i,n,o.id),this.sound.placeBlock(a.sound),this.world.flushDirty(9),this.updateTargetOnly())}pickTargetBlock(){if(!this.target)return;let t=ke(this.target.id);if(!t.collectible){this.hud.setToast(`${t.name}\u65E0\u6CD5\u6536\u5165\u80CC\u5305`,1500);return}this.inventory.pickBlock(this.target.id)?(this.tool!=="build"&&this.setTool("build",!1),this.hud.renderHotbar(this.inventory),this.hud.setItemName(this.target.id),this.sound.click()):this.hud.setToast(`\u80CC\u5305\u91CC\u8FD8\u6CA1\u6709${t.name} \xB7 \u5148\u53BB\u6316\u6398\u4E00\u4E9B\u5427`,1700)}handlePlayerHurt(t,e){this.hurtFlash=Math.min(1,.42+t*.075),this.sound.hurt(),this.hud.updateHearts(this.player.health)}handlePlayerDeath(t){this.state==="playing"&&(this.events.onPlayerDeath(),this.campaign&&(this.campaign.stats.deaths=(this.campaign.stats.deaths||0)+1),this.state="dead",this.input.clear(),this.dragLook=!1,this.releaseLock(),this.clearMining(),this.cancelBowDraw(),this.target=null,this.mobTarget=null,this.cameraShake=0,this.effects.setTarget(null),this.effects.setMining(null,0),this.hurtFlash=.75,this.hud.setMining(!1,0),this.hud.setBowCharge(!1,0),this.hud.setTargetName(""),this.hud.updateMobCard(null),this.hud.setInteractPrompt(null),this.hud.setEffects({underwater:!1,damage:0,lowHealth:!1,bloodMoon:!1}),this.hud.hide(),this.deathRoll=0,this.viewModel.setTool("build"),this.menus.showDeath({cause:Zg[t]||"\u88AB\u91CE\u602A\u51FB\u5012 \u2014\u2014 \u63D0\u5347\u88C5\u5907\u540E\u518D\u6765\u6311\u6218",time:this.formatDuration(this.player.playTime)}))}updateHudLive(t){let e=this.player;this.hurtFlash=Math.max(0,this.hurtFlash-t*2.1),this.hud.updateHearts(e.health),this.hud.updateBubbles(e.air,Ht.maxAir,e.headInWater);let i=this.events.isBloodMoon();this.hud.setEffects({underwater:!!e.headInWater,damage:te(this.hurtFlash,0,1),lowHealth:e.health>0&&e.health<=6,bloodMoon:i}),this.tool==="bow"?(this.hud.setMining(!1,0),this.hud.setBowCharge(this.bowDrawing&&this.bowCharge>.01,this.bowCharge)):(this.hud.setBowCharge(!1,0),this.hud.setMining(this.tool==="build"&&this.mining.active,this.mining.progress));let n=this.tool==="build"&&this.target&&!this.mobTarget;this.effects.setTarget(n?this.target:null),this.effects.setMining(n?this.target:null,n&&this.mining.active?this.mining.progress:0),this.hud.setTargetName(n?ke(this.target.id).name:"");let r=this.mobTarget;if(r&&r.alive){let o=this.tool==="bow"?"\u6309\u4F4F\u5DE6\u952E\u84C4\u529B \xB7 \u677E\u5F00\u5C04\u7BAD":this.tool==="sword"?"\u5DE6\u952E\u6325\u780D \xB7 \u94C1\u5251\u4F24\u5BB3 8":"\u5DE6\u952E\u6325\u62F3 \xB7 \u6309 Q \u5207\u6362\u94C1\u5251 / \u730E\u5F13";this.hud.updateMobCard({key:r.uid||r.type,name:r.def.name,role:r.def.role,hp:r.hp,maxHp:r.maxHp,boss:!!r.def.boss,tip:o})}else this.hud.updateMobCard(null);if(this.hudAccum+=t,this.hudAccum>=.09){this.hudAccum=0;let o=this.terrain.getBiomeInfo(Math.floor(e.pos.x),Math.floor(e.pos.z)),a=e.flying?"\u98DE\u884C":e.inWater?"\u6E38\u6CF3":e.sprinting?"\u75BE\u8DD1":"\u6B65\u884C";this.hud.updateLocation({biomeName:o.name,biomeColor:o.color,phase:this.phaseName(this.dayTime),clock:this.formatClock(this.dayTime)}),this.hud.updateDebug({x:e.pos.x,y:e.pos.y,z:e.pos.z,yaw:e.yaw,fps:this.fps,chunkX:Math.floor(e.pos.x/16),chunkZ:Math.floor(e.pos.z/16),chunks:this.world.stats.chunks,mode:a});let l=this.buildTrackerData();this.hud.updateTracker(l),this.updateCompassFromTracker(l),this.hud.updateEventChip(this.currentEventChip()),this.updatePoiPrompt()}}formatClock(t){let e=Math.floor((t*24*60%1440+1440)%1440);return`${_i(Math.floor(e/60))}:${_i(e%60)}`}phaseName(t){let e=(t*24%24+24)%24;return e>=5&&e<8?"\u6E05\u6668":e>=8&&e<17?"\u767D\u663C":e>=17&&e<19.5?"\u9EC4\u660F":"\u591C\u665A"}formatDuration(t){let e=Math.max(0,Math.floor(t)),i=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return i>0?`${_i(i)}:${_i(n)}:${_i(r)}`:`${_i(n)}:${_i(r)}`}applyUnderwaterFog(t){t&&(this.scene.fog.color.copy($g).lerp(Yg,this.sky.daylight),this.scene.fog.near=.25,this.scene.fog.far=21)}handleResize(){let t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}startLoop(){if(this._raf)return;let t=e=>{this._raf=requestAnimationFrame(t);let i=(e-this.lastTime)/1e3;this.lastTime=e,(!Number.isFinite(i)||i<0)&&(i=.016);let n=Math.min(Math.max(i,1e-4),.05);this.frame(n,i)};this._raf=requestAnimationFrame(t)}frame(t,e){this.elapsed+=t,this.fpsAccum+=e,this.fpsFrames++,this.fpsAccum>=.5&&(this.fps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0);let i=this.state;if(i==="loading"||i==="boot"||!this.world||!this.player){this.sky.update(t,this.dayTime,this.materials,this.camera),this.renderer.render(this.scene,this.camera);return}if(i==="playing"){if(this.dayTime=(this.dayTime+t/600)%1,this.player.update(t,this.input,this.world,this.playerCallbacks),this.state!=="playing"){this.updateCamera(t),this.mobs.updateFloaters(t,this.camera),this.renderWorld(t,!1);return}this.pois.ensureAround(this.player.pos);let n={player:this.player,daylight:this.sky.daylight,bloodMoon:this.events.isBloodMoon(),time:this.elapsed};if(this.events.update(t),this.mobs.update(t,n),this.state!=="playing"){this.updateCamera(t),this.mobs.updateFloaters(t,this.camera),this.renderWorld(t,!1);return}this.world.update(this.player.pos.x,this.player.pos.z,6.5),this.updateCamera(t),this.applyCameraShake(t),this.updateInteraction(t),this.viewModel.update(t,{bobPhase:this.bobPhase,bobAmp:this.bobAmp,drawCharge:this.bowCharge,drawing:this.bowDrawing&&this.tool==="bow"}),this.updateHudLive(t),this.mobs.updateFloaters(t,this.camera),this.autosaveAccum+=t,this.autosaveAccum>=15&&(this.autosaveAccum=0,this.saveGame({silent:!0,announce:!0})),this.renderWorld(t,!1)}else i==="menu"?(this.updateCineCamera(t,!1),this.world.update(this.cineCenter.x,this.cineCenter.z,7),this.effects.setTarget(null),this.effects.setMining(null,0),this.renderWorld(t,!1)):i==="paused"||i==="inventory"||i==="journal"?(this.world.update(this.player.pos.x,this.player.pos.z,3),this.effects.setMining(null,0),this.renderWorld(t,!0)):i==="dead"&&(this.world.update(this.player.pos.x,this.player.pos.z,3),this.effects.setMining(null,0),this.updateCamera(t),this.applyCameraShake(t),this.hurtFlash=Math.max(0,this.hurtFlash-t*1.8),this.viewModel.setTool("build"),this.hud.setEffects({underwater:!!this.player.headInWater,damage:0,lowHealth:!1,bloodMoon:!1}),this.mobs.updateFloaters(t,this.camera),this.renderWorld(t,!1))}renderWorld(t,e){this.sky.update(t,this.dayTime,this.materials,this.camera),this.mobs.updateLighting(this.sky,this.camera,this.events.isBloodMoon()),this.pois.updateBeams(t);let i=!!(this.player&&this.player.headInWater&&(this.state==="playing"||this.state==="dead"||e));this.applyUnderwaterFog(i),this.effects.update(t),this.renderer.render(this.scene,this.camera)}};function Ql(s){let t=document.getElementById("loading-title"),e=document.getElementById("loading-sub"),i=document.getElementById("loading-fill"),n=document.getElementById("loading-percent"),r=document.getElementById("loading-screen");r&&r.classList.remove("hidden"),t&&(t.textContent="\u65E0\u6CD5\u542F\u52A8\u65B9\u5757\u539F\u91CE"),e&&(e.textContent=s),i&&(i.style.width="100%"),n&&(n.textContent="!")}function pd(){let s=document.getElementById("game");if(!s){Ql("\u7F3A\u5C11\u6E38\u620F\u753B\u5E03\u5143\u7D20\u3002");return}let t;try{t=new No(s)}catch(e){console.error("[VoxelCraft] \u521D\u59CB\u5316\u5931\u8D25",e),Ql("\u5F53\u524D\u6D4F\u89C8\u5668\u53EF\u80FD\u672A\u542F\u7528 WebGL2\u3002\u8BF7\u4F7F\u7528\u6700\u65B0\u7248 Chrome / Edge / Firefox\uFF0C\u5E76\u786E\u8BA4\u786C\u4EF6\u52A0\u901F\u5DF2\u5F00\u542F\u3002");return}window.__game=t,t.boot().catch(e=>{console.error("[VoxelCraft] \u542F\u52A8\u5931\u8D25",e),Ql("\u52A0\u8F7D\u4E16\u754C\u65F6\u53D1\u751F\u9519\u8BEF\uFF1A"+(e&&e.message?e.message:String(e)))})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pd):pd();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
