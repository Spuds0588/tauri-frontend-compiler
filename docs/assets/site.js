var ZA=Object.create;var ki=Object.defineProperty;var XA=Object.getOwnPropertyDescriptor;var ec=Object.getOwnPropertyNames;var tc=Object.getPrototypeOf,nc=Object.prototype.hasOwnProperty;var Kt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var rc=(e,t,r,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ec(t))!nc.call(e,i)&&i!==r&&ki(e,i,{get:()=>t[i],enumerable:!(s=XA(t,i))||s.enumerable});return e};var On=(e,t,r)=>(r=e!=null?ZA(tc(e)):{},rc(t||!e||!e.__esModule?ki(r,"default",{value:e,enumerable:!0}):r,e));var Ia=Kt((fo,ho)=>{(function(e,t){typeof fo=="object"&&typeof ho<"u"?ho.exports=t():typeof define=="function"&&define.amd?define(t):(e=typeof globalThis<"u"?globalThis:e||self,e.resolveURI=t())})(fo,(function(){"use strict";let e=/^[\w+.-]+:\/\//,t=/^([\w+.-]+:)\/\/([^@/#?]*@)?(\[[^\]]+\]|[^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/,r=/^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;function s(I){return e.test(I)}function i(I){return I.startsWith("//")}function a(I){return I.startsWith("/")}function A(I){return I.startsWith("file:")}function u(I){return/^[.?#]/.test(I)}function g(I){let y=t.exec(I);return f(y[1],y[2]||"",y[3],y[4]||"",y[5]||"/",y[6]||"",y[7]||"")}function h(I){let y=r.exec(I),v=y[2];return f("file:","",y[1]||"","",a(v)?v:"/"+v,y[3]||"",y[4]||"")}function f(I,y,v,F,L,_,$){return{scheme:I,user:y,host:v,port:F,path:L,query:_,hash:$,type:7}}function Q(I){if(i(I)){let v=g("http:"+I);return v.scheme="",v.type=6,v}if(a(I)){let v=g("http://foo.com"+I);return v.scheme="",v.host="",v.type=5,v}if(A(I))return h(I);if(s(I))return g(I);let y=g("http://foo.com/"+I);return y.scheme="",y.host="",y.type=I?I.startsWith("?")?3:I.startsWith("#")?2:4:1,y}function C(I){if(I.endsWith("/.."))return I;let y=I.lastIndexOf("/");return I.slice(0,y+1)}function w(I,y){x(y,y.type),I.path==="/"?I.path=y.path:I.path=C(y.path)+I.path}function x(I,y){let v=y<=4,F=I.path.split("/"),L=1,_=0,$=!1;for(let b=1;b<F.length;b++){let te=F[b];if(!te){$=!0;continue}if($=!1,te!=="."){if(te===".."){_?($=!0,_--,L--):v&&(F[L++]=te);continue}F[L++]=te,_++}}let H="";for(let b=1;b<L;b++)H+="/"+F[b];(!H||$&&!H.endsWith("/.."))&&(H+="/"),I.path=H}function D(I,y){if(!I&&!y)return"";let v=Q(I),F=v.type;if(y&&F!==7){let _=Q(y),$=_.type;switch(F){case 1:v.hash=_.hash;case 2:v.query=_.query;case 3:case 4:w(v,_);case 5:v.user=_.user,v.host=_.host,v.port=_.port;case 6:v.scheme=_.scheme}$>F&&(F=$)}x(v,F);let L=v.query+v.hash;switch(F){case 2:case 3:return L;case 4:{let _=v.path.slice(1);return _?u(y||I)&&!u(_)?"./"+_+L:_+L:L||"."}case 5:return v.path+L;default:return v.scheme+"//"+v.user+v.host+v.port+v.path+L}}return D}))});var rr=Kt(Xe=>{"use strict";var $l=Xe&&Xe.__extends||(function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(s,i){s.__proto__=i}||function(s,i){for(var a in i)i.hasOwnProperty(a)&&(s[a]=i[a])},e(t,r)};return function(t,r){e(t,r);function s(){this.constructor=t}t.prototype=r===null?Object.create(r):(s.prototype=r.prototype,new s)}})();Object.defineProperty(Xe,"__esModule",{value:!0});Xe.DetailContext=Xe.NoopContext=Xe.VError=void 0;var va=(function(e){$l(t,e);function t(r,s){var i=e.call(this,s)||this;return i.path=r,Object.setPrototypeOf(i,t.prototype),i}return t})(Error);Xe.VError=va;var Kl=(function(){function e(){}return e.prototype.fail=function(t,r,s){return!1},e.prototype.unionResolver=function(){return this},e.prototype.createContext=function(){return this},e.prototype.resolveUnion=function(t){},e})();Xe.NoopContext=Kl;var Da=(function(){function e(){this._propNames=[""],this._messages=[null],this._score=0}return e.prototype.fail=function(t,r,s){return this._propNames.push(t),this._messages.push(r),this._score+=s,!1},e.prototype.unionResolver=function(){return new Wl},e.prototype.resolveUnion=function(t){for(var r,s,i=t,a=null,A=0,u=i.contexts;A<u.length;A++){var g=u[A];(!a||g._score>=a._score)&&(a=g)}a&&a._score>0&&((r=this._propNames).push.apply(r,a._propNames),(s=this._messages).push.apply(s,a._messages))},e.prototype.getError=function(t){for(var r=[],s=this._propNames.length-1;s>=0;s--){var i=this._propNames[s];t+=typeof i=="number"?"["+i+"]":i?"."+i:"";var a=this._messages[s];a&&r.push(t+" "+a)}return new va(t,r.join("; "))},e.prototype.getErrorDetail=function(t){for(var r=[],s=this._propNames.length-1;s>=0;s--){var i=this._propNames[s];t+=typeof i=="number"?"["+i+"]":i?"."+i:"";var a=this._messages[s];a&&r.push({path:t,message:a})}for(var A=null,s=r.length-1;s>=0;s--)A&&(r[s].nested=[A]),A=r[s];return A},e})();Xe.DetailContext=Da;var Wl=(function(){function e(){this.contexts=[]}return e.prototype.createContext=function(){var t=new Da;return this.contexts.push(t),t},e})()});var yo=Kt(M=>{"use strict";var Je=M&&M.__extends||(function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(s,i){s.__proto__=i}||function(s,i){for(var a in i)i.hasOwnProperty(a)&&(s[a]=i[a])},e(t,r)};return function(t,r){e(t,r);function s(){this.constructor=t}t.prototype=r===null?Object.create(r):(s.prototype=r.prototype,new s)}})();Object.defineProperty(M,"__esModule",{value:!0});M.basicTypes=M.BasicType=M.TParamList=M.TParam=M.param=M.TFunc=M.func=M.TProp=M.TOptional=M.opt=M.TIface=M.iface=M.TEnumLiteral=M.enumlit=M.TEnumType=M.enumtype=M.TIntersection=M.intersection=M.TUnion=M.union=M.TTuple=M.tuple=M.TArray=M.array=M.TLiteral=M.lit=M.TName=M.name=M.TType=void 0;var Sa=rr(),Pe=(function(){function e(){}return e})();M.TType=Pe;function dt(e){return typeof e=="string"?Ta(e):e}function Qo(e,t){var r=e[t];if(!r)throw new Error("Unknown type "+t);return r}function Ta(e){return new Co(e)}M.name=Ta;var Co=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.name=r,s._failMsg="is not a "+r,s}return t.prototype.getChecker=function(r,s,i){var a=this,A=Qo(r,this.name),u=A.getChecker(r,s,i);return A instanceof Te||A instanceof t?u:function(g,h){return u(g,h)?!0:h.fail(null,a._failMsg,0)}},t})(Pe);M.TName=Co;function zl(e){return new wo(e)}M.lit=zl;var wo=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.value=r,s.name=JSON.stringify(r),s._failMsg="is not "+s.name,s}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return a===i.value?!0:A.fail(null,i._failMsg,-1)}},t})(Pe);M.TLiteral=wo;function Vl(e){return new Na(dt(e))}M.array=Vl;var Na=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.ttype=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttype.getChecker(r,s);return function(a,A){if(!Array.isArray(a))return A.fail(null,"is not an array",0);for(var u=0;u<a.length;u++){var g=i(a[u],A);if(!g)return A.fail(u,null,1)}return!0}},t})(Pe);M.TArray=Na;function Zl(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new Ra(e.map(function(r){return dt(r)}))}M.tuple=Zl;var Ra=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.ttypes=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttypes.map(function(A){return A.getChecker(r,s)}),a=function(A,u){if(!Array.isArray(A))return u.fail(null,"is not an array",0);for(var g=0;g<i.length;g++){var h=i[g](A[g],u);if(!h)return u.fail(g,null,1)}return!0};return s?function(A,u){return a(A,u)?A.length<=i.length?!0:u.fail(i.length,"is extraneous",2):!1}:a},t})(Pe);M.TTuple=Ra;function Xl(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new La(e.map(function(r){return dt(r)}))}M.union=Xl;var La=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;s.ttypes=r;var i=r.map(function(A){return A instanceof Co||A instanceof wo?A.name:null}).filter(function(A){return A}),a=r.length-i.length;return i.length?(a>0&&i.push(a+" more"),s._failMsg="is none of "+i.join(", ")):s._failMsg="is none of "+a+" types",s}return t.prototype.getChecker=function(r,s){var i=this,a=this.ttypes.map(function(A){return A.getChecker(r,s)});return function(A,u){for(var g=u.unionResolver(),h=0;h<a.length;h++){var f=a[h](A,g.createContext());if(f)return!0}return u.resolveUnion(g),u.fail(null,i._failMsg,0)}},t})(Pe);M.TUnion=La;function eu(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new Ma(e.map(function(r){return dt(r)}))}M.intersection=eu;var Ma=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.ttypes=r,s}return t.prototype.getChecker=function(r,s){var i=new Set,a=this.ttypes.map(function(A){return A.getChecker(r,s,i)});return function(A,u){var g=a.every(function(h){return h(A,u)});return g?!0:u.fail(null,null,0)}},t})(Pe);M.TIntersection=Ma;function tu(e){return new ko(e)}M.enumtype=tu;var ko=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.members=r,s.validValues=new Set,s._failMsg="is not a valid enum value",s.validValues=new Set(Object.keys(r).map(function(i){return r[i]})),s}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return i.validValues.has(a)?!0:A.fail(null,i._failMsg,0)}},t})(Pe);M.TEnumType=ko;function nu(e,t){return new Fa(e,t)}M.enumlit=nu;var Fa=(function(e){Je(t,e);function t(r,s){var i=e.call(this)||this;return i.enumName=r,i.prop=s,i._failMsg="is not "+r+"."+s,i}return t.prototype.getChecker=function(r,s){var i=this,a=Qo(r,this.enumName);if(!(a instanceof ko))throw new Error("Type "+this.enumName+" used in enumlit is not an enum type");var A=a.members[this.prop];if(!a.members.hasOwnProperty(this.prop))throw new Error("Unknown value "+this.enumName+"."+this.prop+" used in enumlit");return function(u,g){return u===A?!0:g.fail(null,i._failMsg,-1)}},t})(Pe);M.TEnumLiteral=Fa;function ru(e){return Object.keys(e).map(function(t){return su(t,e[t])})}function su(e,t){return t instanceof xo?new Io(e,t.ttype,!0):new Io(e,dt(t),!1)}function ou(e,t){return new Pa(e,ru(t))}M.iface=ou;var Pa=(function(e){Je(t,e);function t(r,s){var i=e.call(this)||this;return i.bases=r,i.props=s,i.propSet=new Set(s.map(function(a){return a.name})),i}return t.prototype.getChecker=function(r,s,i){var a=this,A=this.bases.map(function(C){return Qo(r,C).getChecker(r,s)}),u=this.props.map(function(C){return C.ttype.getChecker(r,s)}),g=new Sa.NoopContext,h=this.props.map(function(C,w){return!C.isOpt&&!u[w](void 0,g)}),f=function(C,w){if(typeof C!="object"||C===null)return w.fail(null,"is not an object",0);for(var x=0;x<A.length;x++)if(!A[x](C,w))return!1;for(var x=0;x<u.length;x++){var D=a.props[x].name,I=C[D];if(I===void 0){if(h[x])return w.fail(D,"is missing",1)}else{var y=u[x](I,w);if(!y)return w.fail(D,null,1)}}return!0};if(!s)return f;var Q=this.propSet;return i&&(this.propSet.forEach(function(C){return i.add(C)}),Q=i),function(C,w){if(!f(C,w))return!1;for(var x in C)if(!Q.has(x))return w.fail(x,"is extraneous",2);return!0}},t})(Pe);M.TIface=Pa;function iu(e){return new xo(dt(e))}M.opt=iu;var xo=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.ttype=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttype.getChecker(r,s);return function(a,A){return a===void 0||i(a,A)}},t})(Pe);M.TOptional=xo;var Io=(function(){function e(t,r,s){this.name=t,this.ttype=r,this.isOpt=s}return e})();M.TProp=Io;function au(e){for(var t=[],r=1;r<arguments.length;r++)t[r-1]=arguments[r];return new Ha(new Ga(t),dt(e))}M.func=au;var Ha=(function(e){Je(t,e);function t(r,s){var i=e.call(this)||this;return i.paramList=r,i.result=s,i}return t.prototype.getChecker=function(r,s){return function(i,a){return typeof i=="function"?!0:a.fail(null,"is not a function",0)}},t})(Pe);M.TFunc=Ha;function Au(e,t,r){return new Ua(e,dt(t),!!r)}M.param=Au;var Ua=(function(){function e(t,r,s){this.name=t,this.ttype=r,this.isOpt=s}return e})();M.TParam=Ua;var Ga=(function(e){Je(t,e);function t(r){var s=e.call(this)||this;return s.params=r,s}return t.prototype.getChecker=function(r,s){var i=this,a=this.params.map(function(h){return h.ttype.getChecker(r,s)}),A=new Sa.NoopContext,u=this.params.map(function(h,f){return!h.isOpt&&!a[f](void 0,A)}),g=function(h,f){if(!Array.isArray(h))return f.fail(null,"is not an array",0);for(var Q=0;Q<a.length;Q++){var C=i.params[Q];if(h[Q]===void 0){if(u[Q])return f.fail(C.name,"is missing",1)}else{var w=a[Q](h[Q],f);if(!w)return f.fail(C.name,null,1)}}return!0};return s?function(h,f){return g(h,f)?h.length<=a.length?!0:f.fail(a.length,"is extraneous",2):!1}:g},t})(Pe);M.TParamList=Ga;var Te=(function(e){Je(t,e);function t(r,s){var i=e.call(this)||this;return i.validator=r,i.message=s,i}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return i.validator(a)?!0:A.fail(null,i.message,0)}},t})(Pe);M.BasicType=Te;M.basicTypes={any:new Te(function(e){return!0},"is invalid"),number:new Te(function(e){return typeof e=="number"},"is not a number"),object:new Te(function(e){return typeof e=="object"&&e},"is not an object"),boolean:new Te(function(e){return typeof e=="boolean"},"is not a boolean"),string:new Te(function(e){return typeof e=="string"},"is not a string"),symbol:new Te(function(e){return typeof e=="symbol"},"is not a symbol"),void:new Te(function(e){return e==null},"is not void"),undefined:new Te(function(e){return e===void 0},"is not undefined"),null:new Te(function(e){return e===null},"is not null"),never:new Te(function(e){return!1},"is unexpected"),Date:new Te(_a("[object Date]"),"is not a Date"),RegExp:new Te(_a("[object RegExp]"),"is not a RegExp")};var cu=Object.prototype.toString;function _a(e){return function(t){return typeof t=="object"&&t&&cu.call(t)===e}}typeof Buffer<"u"&&(M.basicTypes.Buffer=new Te(function(e){return Buffer.isBuffer(e)},"is not a Buffer"));var lu=function(e){M.basicTypes[e.name]=new Te(function(t){return t instanceof e},"is not a "+e.name)};for(sr=0,Bo=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,ArrayBuffer];sr<Bo.length;sr++)ba=Bo[sr],lu(ba);var ba,sr,Bo});var vo=Kt(X=>{"use strict";var uu=X&&X.__spreadArrays||function(){for(var e=0,t=0,r=arguments.length;t<r;t++)e+=arguments[t].length;for(var s=Array(e),i=0,t=0;t<r;t++)for(var a=arguments[t],A=0,u=a.length;A<u;A++,i++)s[i]=a[A];return s};Object.defineProperty(X,"__esModule",{value:!0});X.Checker=X.createCheckers=void 0;var ln=yo(),Ft=rr(),ae=yo();Object.defineProperty(X,"TArray",{enumerable:!0,get:function(){return ae.TArray}});Object.defineProperty(X,"TEnumType",{enumerable:!0,get:function(){return ae.TEnumType}});Object.defineProperty(X,"TEnumLiteral",{enumerable:!0,get:function(){return ae.TEnumLiteral}});Object.defineProperty(X,"TFunc",{enumerable:!0,get:function(){return ae.TFunc}});Object.defineProperty(X,"TIface",{enumerable:!0,get:function(){return ae.TIface}});Object.defineProperty(X,"TLiteral",{enumerable:!0,get:function(){return ae.TLiteral}});Object.defineProperty(X,"TName",{enumerable:!0,get:function(){return ae.TName}});Object.defineProperty(X,"TOptional",{enumerable:!0,get:function(){return ae.TOptional}});Object.defineProperty(X,"TParam",{enumerable:!0,get:function(){return ae.TParam}});Object.defineProperty(X,"TParamList",{enumerable:!0,get:function(){return ae.TParamList}});Object.defineProperty(X,"TProp",{enumerable:!0,get:function(){return ae.TProp}});Object.defineProperty(X,"TTuple",{enumerable:!0,get:function(){return ae.TTuple}});Object.defineProperty(X,"TType",{enumerable:!0,get:function(){return ae.TType}});Object.defineProperty(X,"TUnion",{enumerable:!0,get:function(){return ae.TUnion}});Object.defineProperty(X,"TIntersection",{enumerable:!0,get:function(){return ae.TIntersection}});Object.defineProperty(X,"array",{enumerable:!0,get:function(){return ae.array}});Object.defineProperty(X,"enumlit",{enumerable:!0,get:function(){return ae.enumlit}});Object.defineProperty(X,"enumtype",{enumerable:!0,get:function(){return ae.enumtype}});Object.defineProperty(X,"func",{enumerable:!0,get:function(){return ae.func}});Object.defineProperty(X,"iface",{enumerable:!0,get:function(){return ae.iface}});Object.defineProperty(X,"lit",{enumerable:!0,get:function(){return ae.lit}});Object.defineProperty(X,"name",{enumerable:!0,get:function(){return ae.name}});Object.defineProperty(X,"opt",{enumerable:!0,get:function(){return ae.opt}});Object.defineProperty(X,"param",{enumerable:!0,get:function(){return ae.param}});Object.defineProperty(X,"tuple",{enumerable:!0,get:function(){return ae.tuple}});Object.defineProperty(X,"union",{enumerable:!0,get:function(){return ae.union}});Object.defineProperty(X,"intersection",{enumerable:!0,get:function(){return ae.intersection}});Object.defineProperty(X,"BasicType",{enumerable:!0,get:function(){return ae.BasicType}});var pu=rr();Object.defineProperty(X,"VError",{enumerable:!0,get:function(){return pu.VError}});function fu(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];for(var r=Object.assign.apply(Object,uu([{},ln.basicTypes],e)),s={},i=0,a=e;i<a.length;i++)for(var A=a[i],u=0,g=Object.keys(A);u<g.length;u++){var h=g[u];s[h]=new Oa(r,A[h])}return s}X.createCheckers=fu;var Oa=(function(){function e(t,r,s){if(s===void 0&&(s="value"),this.suite=t,this.ttype=r,this._path=s,this.props=new Map,r instanceof ln.TIface)for(var i=0,a=r.props;i<a.length;i++){var A=a[i];this.props.set(A.name,A.ttype)}this.checkerPlain=this.ttype.getChecker(t,!1),this.checkerStrict=this.ttype.getChecker(t,!0)}return e.prototype.setReportedPath=function(t){this._path=t},e.prototype.check=function(t){return this._doCheck(this.checkerPlain,t)},e.prototype.test=function(t){return this.checkerPlain(t,new Ft.NoopContext)},e.prototype.validate=function(t){return this._doValidate(this.checkerPlain,t)},e.prototype.strictCheck=function(t){return this._doCheck(this.checkerStrict,t)},e.prototype.strictTest=function(t){return this.checkerStrict(t,new Ft.NoopContext)},e.prototype.strictValidate=function(t){return this._doValidate(this.checkerStrict,t)},e.prototype.getProp=function(t){var r=this.props.get(t);if(!r)throw new Error("Type has no property "+t);return new e(this.suite,r,this._path+"."+t)},e.prototype.methodArgs=function(t){var r=this._getMethod(t);return new e(this.suite,r.paramList)},e.prototype.methodResult=function(t){var r=this._getMethod(t);return new e(this.suite,r.result)},e.prototype.getArgs=function(){if(!(this.ttype instanceof ln.TFunc))throw new Error("getArgs() applied to non-function");return new e(this.suite,this.ttype.paramList)},e.prototype.getResult=function(){if(!(this.ttype instanceof ln.TFunc))throw new Error("getResult() applied to non-function");return new e(this.suite,this.ttype.result)},e.prototype.getType=function(){return this.ttype},e.prototype._doCheck=function(t,r){var s=new Ft.NoopContext;if(!t(r,s)){var i=new Ft.DetailContext;throw t(r,i),i.getError(this._path)}},e.prototype._doValidate=function(t,r){var s=new Ft.NoopContext;if(t(r,s))return null;var i=new Ft.DetailContext;return t(r,i),i.getErrorDetail(this._path)},e.prototype._getMethod=function(t){var r=this.props.get(t);if(!r)throw new Error("Type has no property "+t);if(!(r instanceof ln.TFunc))throw new Error("Property "+t+" is not a method");return r},e})();X.Checker=Oa});var yA=Kt(Hn=>{"use strict";Hn.__esModule=!0;Hn.LinesAndColumns=void 0;var _r=`
`,kA="\r",xA=(function(){function e(t){this.string=t;for(var r=[0],s=0;s<t.length;)switch(t[s]){case _r:s+=_r.length,r.push(s);break;case kA:s+=kA.length,t[s]===_r&&(s+=_r.length),r.push(s);break;default:s++;break}this.offsets=r}return e.prototype.locationForIndex=function(t){if(t<0||t>this.string.length)return null;for(var r=0,s=this.offsets;s[r+1]<=t;)r++;var i=t-s[r];return{line:r,column:i}},e.prototype.indexForLocation=function(t){var r=t.line,s=t.column;return r<0||r>=this.offsets.length||s<0||s>this.lengthOfLine(r)?null:this.offsets[r]+s},e.prototype.lengthOfLine=function(t){var r=this.offsets[t],s=t===this.offsets.length-1?this.string.length:this.offsets[t+1];return s-r},e})();Hn.LinesAndColumns=xA;Hn.default=xA});var sc=new TextEncoder,oc=new TextDecoder;function nt(e){return typeof e=="string"?sc.encode(e):e}function Ue(e){return typeof e=="string"?e:oc.decode(e)}function ht(e){let t=[];for(let r of e.replace(/\\/g,"/").split("/"))if(!(r===""||r==="."))if(r===".."){if(t.length===0)throw new Error(`Path escapes the project root: ${e}`);t.pop()}else t.push(r);return t.join("/")}function It(e){return typeof e=="object"&&e!==null&&"files"in e&&e.files instanceof Map}function Qt(e){let t=new Map;if(It(e)){for(let[s,i]of e.files)t.set(ht(s),i);return t}let r=e instanceof Map?e.entries():Object.entries(e);for(let[s,i]of r)t.set(ht(s),i);return t}function Wt(...e){return ht(e.filter(Boolean).join("/"))}function ic(e){let t=ht(e),r=t.lastIndexOf("/");return r===-1?"":t.slice(0,r)}function zt(e,t){let r=t.split(/[?#]/)[0]??t,i=[...r.startsWith("/")?[]:ic(e).split("/").filter(Boolean),...r.split("/")],a=[];for(let A of i){if(A===""||A==="."||A===".."){if(A===".."){if(a.length===0)return null;a.pop()}continue}a.push(A)}return a.join("/")}function ac(e){let t="";for(let s=0;s<e.length;s+=32768){let i=e.subarray(s,s+32768);t+=String.fromCharCode(...i)}return btoa(t)}var Ac={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",ico:"image/x-icon",bmp:"image/bmp",avif:"image/avif",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",mp4:"video/mp4",webm:"video/webm",json:"application/json",txt:"text/plain",html:"text/html",css:"text/css",js:"text/javascript",wasm:"application/wasm"};function Ct(e){let t=e.split(".").pop()?.toLowerCase()??"";return Ac[t]??"application/octet-stream"}function wt(e,t){return`data:${t};base64,${ac(e)}`}var ve=Uint8Array,Ge=Uint16Array,Ps=Int32Array,Hs=new ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Us=new ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xi=new ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ti=function(e,t){for(var r=new Ge(31),s=0;s<31;++s)r[s]=t+=1<<e[s-1];for(var i=new Ps(r[30]),s=1;s<30;++s)for(var a=r[s];a<r[s+1];++a)i[a]=a-r[s]<<5|s;return{b:r,r:i}},Ni=Ti(Hs,2),cc=Ni.b,Rs=Ni.r;cc[28]=258,Rs[258]=28;var Ri=Ti(Us,0),Qh=Ri.b,yi=Ri.r,Ls=new Ge(32768);for(se=0;se<32768;++se)rt=(se&43690)>>1|(se&21845)<<1,rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,Ls[se]=((rt&65280)>>8|(rt&255)<<8)>>1;var rt,se,Xt=(function(e,t,r){for(var s=e.length,i=0,a=new Ge(t);i<s;++i)e[i]&&++a[e[i]-1];var A=new Ge(t);for(i=1;i<t;++i)A[i]=A[i-1]+a[i-1]<<1;var u;if(r){u=new Ge(1<<t);var g=15-t;for(i=0;i<s;++i)if(e[i])for(var h=i<<4|e[i],f=t-e[i],Q=A[e[i]-1]++<<f,C=Q|(1<<f)-1;Q<=C;++Q)u[Ls[Q]>>g]=h}else for(u=new Ge(s),i=0;i<s;++i)e[i]&&(u[i]=Ls[A[e[i]-1]++]>>15-e[i]);return u}),kt=new ve(288);for(se=0;se<144;++se)kt[se]=8;var se;for(se=144;se<256;++se)kt[se]=9;var se;for(se=256;se<280;++se)kt[se]=7;var se;for(se=280;se<288;++se)kt[se]=8;var se,Jn=new ve(32);for(se=0;se<32;++se)Jn[se]=5;var se,lc=Xt(kt,9,0);var uc=Xt(Jn,5,0);var Li=function(e){return(e+7)/8|0},Mi=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new ve(e.subarray(t,r))};var pc=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Nt=function(e,t,r){var s=new Error(t||pc[e]);if(s.code=e,Error.captureStackTrace&&Error.captureStackTrace(s,Nt),!r)throw s;return s};var st=function(e,t,r){r<<=t&7;var s=t/8|0;e[s]|=r,e[s+1]|=r>>8},Vt=function(e,t,r){r<<=t&7;var s=t/8|0;e[s]|=r,e[s+1]|=r>>8,e[s+2]|=r>>16},Ns=function(e,t){for(var r=[],s=0;s<e.length;++s)e[s]&&r.push({s,f:e[s]});var i=r.length,a=r.slice();if(i<=1){var A=i&&r[0].s,u=new ve(A+1);return u[A]=1,{t:u,l:1}}r.sort(function($,H){return $.f-H.f}),r.push({s:-1,f:25001});var g=r[0],h=r[1],f=0,Q=1,C=2;for(r[0]={s:-1,f:g.f+h.f,l:g,r:h};Q!=i-1;)g=r[r[f].f<r[C].f?f++:C++],h=r[f!=Q&&r[f].f<r[C].f?f++:C++],r[Q++]={s:-1,f:g.f+h.f,l:g,r:h};for(var w=a[0].s,s=1;s<i;++s)a[s].s>w&&(w=a[s].s);var x=new Ge(w+1),D=Ms(r[Q-1],x,0);if(D>t){var s=0,I=0,y=D-t,v=1<<y;for(a.sort(function(H,b){return x[b.s]-x[H.s]||H.f-b.f});s<i;++s){var F=a[s].s;if(x[F]>t)I+=v-(1<<D-x[F]),x[F]=t;else break}for(I>>=y;I>0;){var L=a[s].s;x[L]<t?I-=1<<t-x[L]++-1:++s}for(;s>=0&&I;--s){var _=a[s].s;x[_]==t&&(--x[_],++I)}D=t}return{t:new ve(x),l:D}},Ms=function(e,t,r){return e.s==-1?Math.max(Ms(e.l,t,r+1),Ms(e.r,t,r+1)):t[e.s]=r},vi=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ge(++t),s=0,i=e[0],a=1,A=function(g){r[s++]=g},u=1;u<=t;++u)if(e[u]==i&&u!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)A(32754);a>2&&(A(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(A(i),--a;a>6;a-=6)A(8304);a>2&&(A(a-3<<5|8208),a=0)}for(;a--;)A(i);a=1,i=e[u]}return{c:r.subarray(0,s),n:t}},Zt=function(e,t){for(var r=0,s=0;s<t.length;++s)r+=e[s]*t[s];return r},Fi=function(e,t,r){var s=r.length,i=Li(t+2);e[i]=s,e[i+1]=s>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<s;++a)e[i+a+4]=r[a];return(i+4+s)*8},Di=function(e,t,r,s,i,a,A,u,g,h,f){st(t,f++,r),++i[256];for(var Q=Ns(i,15),C=Q.t,w=Q.l,x=Ns(a,15),D=x.t,I=x.l,y=vi(C),v=y.c,F=y.n,L=vi(D),_=L.c,$=L.n,H=new Ge(19),b=0;b<v.length;++b)++H[v[b]&31];for(var b=0;b<_.length;++b)++H[_[b]&31];for(var te=Ns(H,7),J=te.t,fe=te.l,W=19;W>4&&!J[xi[W-1]];--W);var _e=h+5<<3,de=Zt(i,kt)+Zt(a,Jn)+A,we=Zt(i,C)+Zt(a,D)+A+14+3*W+Zt(H,J)+2*H[16]+3*H[17]+7*H[18];if(g>=0&&_e<=de&&_e<=we)return Fi(t,f,e.subarray(g,g+h));var ge,Ae,ke,ye;if(st(t,f,1+(we<de)),f+=2,we<de){ge=Xt(C,w,0),Ae=C,ke=Xt(D,I,0),ye=D;var Le=Xt(J,fe,0);st(t,f,F-257),st(t,f+5,$-1),st(t,f+10,W-4),f+=14;for(var b=0;b<W;++b)st(t,f+3*b,J[xi[b]]);f+=3*W;for(var m=[v,_],S=0;S<2;++S)for(var U=m[S],b=0;b<U.length;++b){var T=U[b]&31;st(t,f,Le[T]),f+=J[T],T>15&&(st(t,f,U[b]>>5&127),f+=U[b]>>12)}}else ge=lc,Ae=kt,ke=uc,ye=Jn;for(var b=0;b<u;++b){var G=s[b];if(G>255){var T=G>>18&31;Vt(t,f,ge[T+257]),f+=Ae[T+257],T>7&&(st(t,f,G>>23&31),f+=Hs[T]);var j=G&31;Vt(t,f,ke[j]),f+=ye[j],j>3&&(Vt(t,f,G>>5&8191),f+=Us[j])}else Vt(t,f,ge[G]),f+=Ae[G]}return Vt(t,f,ge[256]),f+Ae[256]},fc=new Ps([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),hc=new ve(0),gc=function(e,t,r,s,i,a){var A=a.z==null?e.length:a.z,u=new ve(s+A+5*(1+Math.ceil(A/7e3))+i),g=u.subarray(s,u.length-i),h=a.l,f=(a.r||0)&7,Q=a.w||0;if(t){f&&(g[0]=a.r>>3);for(var C=fc[t-1],w=C>>13,x=C&8191,D=(1<<r)-1,I=a.p||new Ge(32768),y=a.h||new Ge(D+1),v=Math.ceil(r/3),F=2*v,L=function(tt){return(e[tt]^e[tt+1]<<v^e[tt+2]<<F)&D},_=new Ps(25e3),$=new Ge(288),H=new Ge(32),b=0,te=0,J=a.i||0,fe=0,W=Q;J+2<A;++J){var _e=L(J),de=J&32767,we=y[_e];if(I[de]=we,y[_e]=de,Q<=J){var ge=A-J;if((b>7e3||fe>24576)&&(ge>423||!h)){f=Di(e,g,0,_,$,H,te,fe,W,J-W,f),fe=b=te=0,W=J;for(var Ae=0;Ae<286;++Ae)$[Ae]=0;for(var Ae=0;Ae<30;++Ae)H[Ae]=0}var ke=2,ye=0,Le=x,m=de-we&32767;if(ge>2&&_e==L(J-m))for(var S=Math.min(w,ge)-1,U=Math.min(32767,J),T=Math.min(258,ge);m<=U&&--Le&&de!=we;){if(e[J+ke]==e[J+ke-m]){for(var G=0;G<T&&e[J+G]==e[J+G-m];++G);if(G>ke){if(ke=G,ye=m,G>S)break;for(var j=Math.min(m,G-2),ee=0,Ae=0;Ae<j;++Ae){var ce=J-m+Ae&32767,Qe=I[ce],me=ce-Qe&32767;me>ee&&(ee=me,we=ce)}}}de=we,we=I[de],m+=de-we&32767}if(ye){_[fe++]=268435456|Rs[ke]<<18|yi[ye];var Ee=Rs[ke]&31,be=yi[ye]&31;te+=Hs[Ee]+Us[be],++$[257+Ee],++H[be],Q=J+ke,++b}else _[fe++]=e[J],++$[e[J]]}}for(J=Math.max(J,Q);J<A;++J)_[fe++]=e[J],++$[e[J]];f=Di(e,g,h,_,$,H,te,fe,W,J-W,f),h||(a.r=f&7|g[f/8|0]<<3,f-=7,a.h=y,a.p=I,a.i=J)}else{for(var Se=Math.max(A,Q+h),J=Q;J<Se;J+=65535){var Me=J+65535;Me>=A&&(g[f/8|0]=h,Me=A),f=Fi(g,f+1,e.subarray(J,Me))}a.i=A}return Mi(u,0,s+Li(f)+i)},dc=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,s=9;--s;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),mc=function(){var e=-1;return{p:function(t){for(var r=e,s=0;s<t.length;++s)r=dc[r&255^t[s]]^r>>>8;e=r},d:function(){return~e}}},Pi=function(){var e=1,t=0;return{p:function(r){for(var s=e,i=t,a=r.length|0,A=0;A!=a;){for(var u=Math.min(A+2655,a);A<u;++A)i+=s+=r[A];s=(s&65535)+15*(s>>16),i=(i&65535)+15*(i>>16)}e=s,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},Hi=function(e,t,r,s,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),A=new ve(a.length+e.length);A.set(a),A.set(e,a.length),e=A,i.w=a.length}return gc(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,s,i)},Gs=function(e,t){var r={};for(var s in e)r[s]=e[s];for(var s in t)r[s]=t[s];return r};var Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},gt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};var Ec=function(e,t){var r=t.level,s=r==0?0:r<6?1:r==9?3:2;if(e[0]=120,e[1]=s<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=Pi();i.p(t.dictionary),Ce(e,2,i.d())}};function Bc(e,t){return Hi(e,t||{},0,0)}function Ui(e,t){t||(t={});var r=Pi();r.p(e);var s=Hi(e,t,t.dictionary?6:2,4);return Ec(s,t),Ce(s,s.length-4,r.d()),s}var Gi=function(e,t,r,s){for(var i in e){var a=e[i],A=t+i,u=s;Array.isArray(a)&&(u=Gs(s,a[1]),a=a[0]),ArrayBuffer.isView(a)?r[A]=[a,u]:(r[A+="/"]=[new ve(0),u],Gi(a,A,r,s))}},_i=typeof TextEncoder<"u"&&new TextEncoder,Ic=typeof TextDecoder<"u"&&new TextDecoder,Qc=0;try{Ic.decode(hc,{stream:!0}),Qc=1}catch{}function bi(e,t){if(t){for(var r=new ve(e.length),s=0;s<e.length;++s)r[s]=e.charCodeAt(s);return r}if(_i)return _i.encode(e);for(var i=e.length,a=new ve(e.length+(e.length>>1)),A=0,u=function(f){a[A++]=f},s=0;s<i;++s){if(A+5>a.length){var g=new ve(A+8+(i-s<<1));g.set(a),a=g}var h=e.charCodeAt(s);h<128||t?u(h):h<2048?(u(192|h>>6),u(128|h&63)):h>55295&&h<57344?(h=65536+((h&1023)<<10)|e.charCodeAt(++s)&1023,u(240|h>>18),u(128|h>>12&63),u(128|h>>6&63),u(128|h&63)):(u(224|h>>12),u(128|h>>6&63),u(128|h&63))}return Mi(a,0,A)}var Oi=function(e){var t=0;if(e)for(var r in e){var s=e[r].length;t+=s+4}return t>65535&&Nt(9),t},Fs=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Si=function(e,t,r,s,i,a,A,u){var g=s.length,h=u&&u.length,f=r.extra,Q=r.size;f&&f[1]&&Nt(9),Ce(e,t,A>=0?33639248:67324752),t+=4,A>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var C=new Date(r.mtime==null?Date.now():r.mtime),w=C.getFullYear()-1980;if((w<0||w>119)&&Nt(10),Ce(e,t,w<<25|C.getMonth()+1<<21|C.getDate()<<16|C.getHours()<<11|C.getMinutes()<<5|C.getSeconds()>>1),t+=4,a>=0){var x=Fs(Q,a,A);if(x){var D=new ve(x-4);f=Gs(f||{},{1:D}),gt(D,0,Q),gt(D,8,a),A>=0&&(gt(D,16,A),A=4294967295),Q=a=4294967295}Ce(e,t,r.crc),Ce(e,t+4,a),Ce(e,t+8,Q)}Ce(e,t+12,g),Ce(e,t+14,Oi(f)),t+=16,A>=0&&(Ce(e,t,h),Ce(e,t+6,r.attrs),Ce(e,t+10,A),t+=14),e.set(s,t),t+=g;for(var I in f){var y=f[I],v=y.length;Ce(e,t,+I),Ce(e,t+2,v),e.set(y,t+4),t+=4+v}return h&&(e.set(u,t),t+=h),t},Cc=function(e,t){return e>65535||t>4294967295?98:22},wc=function(e,t,r,s,i,a){(s>65535||a>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,gt(e,t+24,s),gt(e,t+32,s),gt(e,t+40,i),gt(e,t+48,a),Ce(e,t+56,117853008),gt(e,t+64,t+r),e[t+72]=1,s=65535,i=a=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,s),Ce(e,t+10,s),Ce(e,t+12,i),Ce(e,t+16,a)};function Ji(e,t){t||(t={});var r=Object.create(null),s=[];Gi(e,"",r,t);var i=0,a=0;for(var A in r){var u=r[A],g=u[0],h=u[1],f=h.level==0?0:8,Q=bi(A),C=Q.length,w=h.comment,x=w&&bi(w),D=x?x.length:0,I=Oi(h.extra);C>65535&&Nt(11),D>65535&&Nt(15);var y=f?Bc(g,h):g,v=y.length,F=mc();F.p(g),s.push(Gs(h,{size:g.length,crc:F.d(),c:y,f:Q,m:x,u:C!=A.length||x&&w.length!=D,o:i,compression:f}));var L=30+C+I+Fs(g.length,v,-1)+v;a+=L+46+C+I+Fs(g.length,v,i)+D,i+=L}for(var _=new ve(a+Cc(s.length,i)),$=i,H=a-i,b=0;b<s.length;++b){var Q=s[b];_.set(Q.c,Si(_,Q.o,Q,Q.f,Q.u,Q.c.length,-1)),i=Si(_,i,Q,Q.f,Q.u,Q.c.length,Q.o,Q.m)}return wc(_,i,0,s.length,H,$),_}var kc=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let r=t;for(let s=0;s<8;s+=1)r=r&1?3988292384^r>>>1:r>>>1;e[t]=r>>>0}return e})();function xc(e){let t=4294967295;for(let r=0;r<e.length;r+=1)t=kc[(t^e[r])&255]^t>>>8;return(t^4294967295)>>>0}function ot(e){let t=0;for(let i of e)t+=i.length;let r=new Uint8Array(t),s=0;for(let i of e)r.set(i,s),s+=i.length;return r}function Rt(e){return new Uint8Array([e>>>24&255,e>>>16&255,e>>>8&255,e&255])}function ji(e){return new Uint8Array([e&255,e>>>8&255,e>>>16&255,e>>>24&255])}function en(e){return new Uint8Array([e&255,e>>>8&255])}function Os(e,t){let r=new TextEncoder().encode(e),s=ot([r,t]);return ot([Rt(t.length),s,Rt(xc(s))])}function yc(e,t,r){let s=e*4,i=new Uint8Array((s+1)*t);for(let g=0;g<t;g+=1){let h=g*(s+1);i[h]=0,i.set(r.subarray(g*s,(g+1)*s),h+1)}let a=new Uint8Array(13);a.set(Rt(e),0),a.set(Rt(t),4),a[8]=8,a[9]=6,a[10]=0,a[11]=0,a[12]=0;let A=new Uint8Array([137,80,78,71,13,10,26,10]),u=Ui(i,{level:9});return ot([A,Os("IHDR",a),Os("IDAT",u),Os("IEND",new Uint8Array(0))])}function qi(e){let t=e.trim().replace(/^#/,"");if(/^[0-9a-fA-F]{3}$/.test(t))return[parseInt(t[0]+t[0],16),parseInt(t[1]+t[1],16),parseInt(t[2]+t[2],16)];if(/^[0-9a-fA-F]{6}$/.test(t))return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)];throw new Error(`Invalid icon color: ${e}. Use a hex color such as #2563eb.`)}function jn(e){return e<0?0:e>1?1:e}function vc(e,t={}){let r=qi(t.color??"#2563eb"),s=qi(t.accent??"#7c3aed"),i=new Uint8Array(e*e*4),a=e/2,A=e*.22,u=e*.24,g=e*.045,h=e*.065;for(let f=0;f<e;f+=1)for(let Q=0;Q<e;Q+=1){let C=Q+.5-a,w=f+.5-a,x=Math.abs(C)-(a-A),D=Math.abs(w)-(a-A),I=Math.hypot(Math.max(x,0),Math.max(D,0)),y=Math.min(Math.max(x,D),0),v=I+y-A,F=jn(.5-v),L=jn((Q+f)/(2*e)),_=r[0]+(s[0]-r[0])*L,$=r[1]+(s[1]-r[1])*L,H=r[2]+(s[2]-r[2])*L,b=Math.hypot(C,w),te=jn(.5-(Math.abs(b-u)-g)),J=jn(.5-(b-h)),fe=Math.max(te,J);_=_+(255-_)*fe,$=$+(255-$)*fe,H=H+(255-H)*fe;let W=(f*e+Q)*4;i[W]=Math.round(_),i[W+1]=Math.round($),i[W+2]=Math.round(H),i[W+3]=Math.round(F*255)}return i}function Dc(e){let t=ot([en(0),en(1),en(e.length)]),r=[],s=6+e.length*16;for(let i of e){let a=i.size>=256?0:i.size;r.push(ot([new Uint8Array([a,a,0,0]),en(1),en(32),ji(i.png.length),ji(s)])),s+=i.png.length}return ot([t,...r,...e.map(i=>i.png)])}function _c(e){let t=e.map(s=>ot([new TextEncoder().encode(s.type),Rt(s.png.length+8),s.png])),r=ot(t);return ot([new TextEncoder().encode("icns"),Rt(r.length+8),r])}function Yi(e={}){let t=new Map,r=a=>{let A=t.get(a);return A||(A=yc(a,a,vc(a,e)),t.set(a,A)),A},s=Dc([16,32,48,64,128,256].map(a=>({size:a,png:r(a)}))),i=_c([{type:"ic11",png:r(32)},{type:"ic12",png:r(64)},{type:"ic07",png:r(128)},{type:"ic08",png:r(256)},{type:"ic09",png:r(512)},{type:"ic10",png:r(1024)}]);return{"src-tauri/icons/32x32.png":r(32),"src-tauri/icons/128x128.png":r(128),"src-tauri/icons/128x128@2x.png":r(256),"src-tauri/icons/icon.png":r(512),"src-tauri/icons/icon.ico":s,"src-tauri/icons/icon.icns":i,"src-tauri/icons/app-icon.png":r(1024)}}var Js=`:root {
  color-scheme: light dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color: #0f172a;
  background-color: #f8fafc;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
}

#app,
#root {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.shell {
  width: min(100%, 440px);
}

.eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6366f1;
}

h1 {
  margin: 0 0 8px;
  font-size: 32px;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.lede {
  margin: 0 0 20px;
  color: #475569;
}

.card {
  display: grid;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}

label {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.row {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  font: inherit;
  color: inherit;
  background: #f8fafc;
}

input:focus {
  outline: 2px solid #6366f1;
  outline-offset: 1px;
}

button {
  padding: 10px 16px;
  border: 0;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  cursor: pointer;
}

button:hover {
  filter: brightness(1.08);
}

.output {
  min-height: 24px;
  font-size: 14px;
  color: #334155;
  overflow-wrap: anywhere;
}

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
  background: #eef2ff;
  border-radius: 6px;
  padding: 1px 5px;
}

@media (prefers-color-scheme: dark) {
  :root {
    color: #e2e8f0;
    background-color: #0f172a;
  }

  .lede {
    color: #94a3b8;
  }

  .card {
    background: #1e293b;
    border-color: #334155;
    box-shadow: none;
  }

  label {
    color: #cbd5e1;
  }

  input {
    background: #0f172a;
    border-color: #475569;
    color: #e2e8f0;
  }

  .output {
    color: #cbd5e1;
  }

  code {
    background: #312e81;
  }
}
`;function bc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Sc(e,t){return`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${t}</title>
  </head>
  <body>
    <div id="${e==="vanilla"?"app":"root"}"></div>
    <script type="module" src="${e==="vanilla"?"/src/main.ts":"/src/main.tsx"}"><\/script>
  </body>
</html>
`}var Tc={compilerOptions:{target:"ES2020",useDefineForClassFields:!0,module:"ESNext",lib:["ES2020","DOM","DOM.Iterable"],skipLibCheck:!0,moduleResolution:"bundler",allowImportingTsExtensions:!0,resolveJsonModule:!0,isolatedModules:!0,noEmit:!0,strict:!0,noUnusedLocals:!0,noUnusedParameters:!0,noFallthroughCasesInSwitch:!0},include:["src"]};function Nc(e){let t=JSON.parse(JSON.stringify(Tc));return e==="react"?t.compilerOptions.jsx="react-jsx":e==="preact"&&(t.compilerOptions.jsx="react-jsx",t.compilerOptions.jsxImportSource="preact"),JSON.stringify(t,null,2)+`
`}function Rc(e){let t=`  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    watch: {
      ignored: ["**/src-tauri/**"],
    },
  },`;return e==="react"?`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
${t}
});
`:e==="preact"?`import { defineConfig } from "vite";

export default defineConfig({
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "preact",
  },
${t}
});
`:`import { defineConfig } from "vite";

export default defineConfig({
${t}
});
`}function Lc(e){let{name:t,version:r,framework:s}=e,i={"@tauri-apps/api":"^2"},a={"@tauri-apps/cli":"^2",typescript:"~5.9.3",vite:"^7.3.8"};return s==="react"?(i.react="^18.3.1",i["react-dom"]="^18.3.1",a["@types/react"]="^18.3.12",a["@types/react-dom"]="^18.3.1",a["@vitejs/plugin-react"]="^5.2.0"):s==="preact"&&(i.preact="^10.29.8"),JSON.stringify({name:t,private:!0,version:r,type:"module",scripts:{dev:"vite",build:"tsc && vite build",preview:"vite preview",tauri:"tauri","android:init":"tauri android init --ci","android:build":"tauri android build --debug --apk --target aarch64"},dependencies:i,devDependencies:a},null,2)+`
`}var Mc=`import { invoke } from "@tauri-apps/api/core";
import "./styles.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Missing #app element");

app.innerHTML = \`
  <main class="shell">
    <p class="eyebrow">Tauri + Vite</p>
    <h1>__APP_TITLE__</h1>
    <p class="lede">Call the Rust <code>greet</code> command from this frontend.</p>
    <form id="greet-form" class="card">
      <label for="name">Your name</label>
      <div class="row">
        <input id="name" name="name" value="World" autocomplete="off" />
        <button type="submit">Greet</button>
      </div>
      <output id="output" class="output" aria-live="polite"></output>
    </form>
  </main>
\`;

const form = document.querySelector<HTMLFormElement>("#greet-form");
const output = document.querySelector<HTMLOutputElement>("#output");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!output) return;
  const name = String(new FormData(form).get("name") ?? "");
  output.textContent = "Calling greet...";
  try {
    output.textContent = await invoke<string>("greet", { name });
  } catch (error) {
    output.textContent = error instanceof Error ? error.message : String(error);
  }
});
`,Fc=`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`,Pc=`import { useState, type FormEvent } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function App() {
  const [name, setName] = useState("World");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Calling greet...");
    try {
      setMessage(await invoke<string>("greet", { name }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">Tauri + React</p>
      <h1>__APP_TITLE__</h1>
      <p className="lede">
        Call the Rust <code>greet</code> command from this frontend.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <div className="row">
          <input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.currentTarget.value)}
            autoComplete="off"
          />
          <button type="submit">Greet</button>
        </div>
        <output className="output" aria-live="polite">
          {message}
        </output>
      </form>
    </main>
  );
}
`,Hc=`import { render } from "preact";
import App from "./App";
import "./App.css";

render(<App />, document.getElementById("root") as HTMLElement);
`,Uc=`import { useState } from "preact/hooks";
import { invoke } from "@tauri-apps/api/core";

export default function App() {
  const [name, setName] = useState("World");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: Event) {
    event.preventDefault();
    setMessage("Calling greet...");
    try {
      setMessage(await invoke<string>("greet", { name }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">Tauri + Preact</p>
      <h1>__APP_TITLE__</h1>
      <p className="lede">
        Call the Rust <code>greet</code> command from this frontend.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <div className="row">
          <input
            id="name"
            name="name"
            value={name}
            onInput={(event) => setName(event.currentTarget.value)}
            autoComplete="off"
          />
          <button type="submit">Greet</button>
        </div>
        <output className="output" aria-live="polite">
          {message}
        </output>
      </form>
    </main>
  );
}
`;function $i(e,t){let r=bc(t.title),s={"package.json":Lc({name:t.name,version:t.version,framework:e}),"index.html":Sc(e,r),"tsconfig.json":Nc(e),"vite.config.ts":Rc(e),"src/vite-env.d.ts":`/// <reference types="vite/client" />
`};return e==="vanilla"?(s["src/main.ts"]=Mc.replace("__APP_TITLE__",r),s["src/styles.css"]=Js):e==="react"?(s["src/main.tsx"]=Fc,s["src/App.tsx"]=Pc.replace("__APP_TITLE__",r),s["src/App.css"]=Js):(s["src/main.tsx"]=Hc,s["src/App.tsx"]=Uc.replace("__APP_TITLE__",r),s["src/App.css"]=Js),s}var Gc=["libwebkit2gtk-4.1-dev","libappindicator3-dev","librsvg2-dev","patchelf","xdg-utils"].join(" ");function Ki(e={}){let t=e.android??!0,r=(e.productName??"App").replace(/'/g,"''"),s=e.nodeVersion??"lts/*",i=`  desktop:
    permissions:
      contents: write
    strategy:
      fail-fast: false
      matrix:
        include:
          - platform: 'macos-latest' # Apple Silicon
            args: '--target aarch64-apple-darwin'
          - platform: 'macos-latest' # Intel
            args: '--target x86_64-apple-darwin'
          - platform: 'ubuntu-22.04'
            args: ''
          - platform: 'windows-latest'
            args: ''
    runs-on: \${{ matrix.platform }}
    steps:
      - uses: actions/checkout@v7

      - name: Setup Node.js
        uses: actions/setup-node@v6
        with:
          node-version: '${s}'

      - name: Install Rust stable
        uses: dtolnay/rust-toolchain@stable
        with:
          targets: \${{ matrix.platform == 'macos-latest' && 'aarch64-apple-darwin,x86_64-apple-darwin' || '' }}

      - name: Cache Rust build
        uses: swatinem/rust-cache@v2
        with:
          workspaces: './src-tauri -> target'

      - name: Install Linux dependencies
        if: matrix.platform == 'ubuntu-22.04'
        run: |
          sudo apt-get update
          sudo apt-get install -y ${Gc}

      - name: Install frontend dependencies
        run: npm install

      - name: Build app and publish installers
        uses: tauri-apps/tauri-action@v1
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
        with:
          tagName: app-v__VERSION__
          releaseName: '${r} v__VERSION__'
          releaseBody: 'Download the installer for your platform below.'
          releaseDraft: true
          prerelease: false
          args: \${{ matrix.args }}`,a=`  android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - name: Setup Node.js
        uses: actions/setup-node@v6
        with:
          node-version: '${s}'

      - name: Install Rust stable with Android targets
        uses: dtolnay/rust-toolchain@stable
        with:
          targets: aarch64-linux-android,armv7-linux-androideabi,i686-linux-android,x86_64-linux-android

      - name: Cache Rust build
        uses: swatinem/rust-cache@v2
        with:
          workspaces: './src-tauri -> target'

      - name: Setup Java
        uses: actions/setup-java@v5
        with:
          distribution: temurin
          java-version: 21

      - name: Setup Android SDK
        uses: android-actions/setup-android@v4

      - name: Setup Android NDK
        id: setup-ndk
        uses: nttld/setup-ndk@v1
        with:
          ndk-version: r27d
          link-to-sdk: true

      - name: Install frontend dependencies
        run: npm install

      - name: Initialize Android project
        env:
          NDK_HOME: \${{ steps.setup-ndk.outputs.ndk-path }}
        run: npm run tauri android init -- --ci --skip-targets-install

      - name: Generate app icons
        env:
          NDK_HOME: \${{ steps.setup-ndk.outputs.ndk-path }}
        run: npm run tauri icon src-tauri/icons/app-icon.png

      - name: Build Android APK
        env:
          NDK_HOME: \${{ steps.setup-ndk.outputs.ndk-path }}
        run: npm run tauri android build -- --debug --apk --target aarch64

      - name: Upload Android APK
        uses: actions/upload-artifact@v7
        with:
          name: android-apk
          path: src-tauri/gen/android/app/build/outputs/apk/**/*.apk
          if-no-files-found: error`;return`name: Build Tauri app

on:
  workflow_dispatch:
  push:
    branches:
      - release
    tags:
      - 'v*'

jobs:
${t?`${i}

${a}`:i}
`}var Oc=/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/,Jc=/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;function Wi(e){let t=e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").replace(/-{2,}/g,"-");return t||(t="tauri-app"),/^[0-9]/.test(t)&&(t=`app-${t}`),t}function zi(e){return e.trim().split(/[-_\s]+/).filter(Boolean).map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")||"Tauri App"}function jc(e){if(!e)throw new Error("productName must not be empty.");if(/[\\/:*?"<>|]/.test(e))throw new Error(`Invalid productName "${e}". It must not contain \\ / : * ? " < > |.`)}function qc(e){let{productName:t,framework:r,android:s}=e;return`# ${t}

A desktop and Android app built with [Tauri v2](https://v2.tauri.app/) and a ${r} frontend.

## Project layout

- \`src/\` - frontend source. The UI calls the Rust command \`greet\`.
- \`src-tauri/\` - Rust backend, Tauri configuration and app icons.
- \`src-tauri/src/lib.rs\` - Rust commands and app setup. Add commands here and register them in \`invoke_handler\`.
- \`.github/workflows/build.yml\` - cloud builds for desktop installers and Android.

## Local development

Install [Node.js](https://nodejs.org/) 20.19+ and [Rust](https://rustup.rs/), then run:

~~~bash
npm install
npm run tauri dev
~~~

Build the desktop app for your current platform:

~~~bash
npm run tauri build
~~~

The installers are written to \`src-tauri/target/release/bundle/\`.
On Linux, install the Tauri system dependencies first (\`libwebkit2gtk-4.1-dev\`,
\`libappindicator3-dev\`, \`librsvg2-dev\`, \`patchelf\`).
${s?`
## Android

Android builds need Java 17+, the Android SDK, the Android NDK and the Rust Android targets.
They are preinstalled on GitHub Actions runners, except for the setup steps in the workflow.

~~~bash
npm install
npm run android:init
npm run tauri icon src-tauri/icons/app-icon.png
npm run tauri android build -- --debug --apk --target aarch64
~~~

The APK is written to \`src-tauri/gen/android/app/build/outputs/apk/\`.
A debug APK is signed with the debug key, so you can install it on a device.
For the Play Store, configure a release signing key and build with \`--apk\` or \`--aab\` without \`--debug\`.

## GitHub Actions builds

The workflow in \`.github/workflows/build.yml\` runs on manual dispatch, on pushes to
the \`release\` branch, and on \`v*\` tags.

- Desktop job: builds Windows, macOS (Apple Silicon and Intel) and Linux installers,
  then creates a draft GitHub release with the bundles.
- Android job${s?"":" (not included in this project)"}: builds an Android debug APK and uploads it as the \`android-apk\` workflow artifact.

To publish the project, push it to a GitHub repository, open the **Actions** tab,
select **Build Tauri app**, and run the workflow. Set the workflow permissions to
**Read and write** under **Settings > Actions > General** so the desktop job can create a release.
`:""}`}function Yc(e){let{productName:t,version:r,identifier:s,window:i}=e,a={label:"main",title:i.title,width:i.width,height:i.height,resizable:i.resizable};return i.minWidth!==void 0&&(a.minWidth=i.minWidth),i.minHeight!==void 0&&(a.minHeight=i.minHeight),{$schema:"https://schema.tauri.app/config/2",productName:t,version:r,identifier:s,build:{beforeDevCommand:"npm run dev",devUrl:"http://localhost:1420",beforeBuildCommand:"npm run build",frontendDist:"../dist"},app:{windows:[a],security:{csp:null}},bundle:{active:!0,targets:"all",icon:["icons/32x32.png","icons/128x128.png","icons/128x128@2x.png","icons/icon.icns","icons/icon.ico"]}}}function $c(e){let t=`${e.name.replace(/-/g,"_")}_lib`,r=["[package]",`name = ${JSON.stringify(e.name)}`,`version = ${JSON.stringify(e.version)}`,`description = ${JSON.stringify(e.description)}`];return e.author&&r.push(`authors = [${JSON.stringify(e.author)}]`),r.push('edition = "2021"',"","[lib]",`name = ${JSON.stringify(t)}`,'crate-type = ["staticlib", "cdylib", "rlib"]',"","[build-dependencies]",'tauri-build = { version = "2", features = [] }',"","[dependencies]",'tauri = { version = "2", features = [] }','tauri-plugin-opener = "2"','serde = { version = "1", features = ["derive"] }','serde_json = "1"',""),r.join(`
`)}var Kc=`// Prevents an extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    app_lib::run();
}
`,Wc=`#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {name}! You've been greeted from Rust!")
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
`;function zc(e){return Kc.replace("app_lib::run()",`${e}::run()`)}var Vc=`node_modules
dist
dist-ssr
*.local
.DS_Store

# Tauri
src-tauri/target
src-tauri/gen/schemas
`;function js(e){if(!e||typeof e.name!="string"||e.name.trim()==="")throw new Error("createTauriProject requires a non-empty name.");let t=e.framework??"vanilla";if(t!=="vanilla"&&t!=="react"&&t!=="preact")throw new Error(`Unknown framework "${String(t)}". Use "vanilla", "react" or "preact".`);let r=Wi(e.name),s=(e.productName??zi(e.name)).trim();jc(s);let i=e.identifier??`com.example.${r.replace(/-/g,"")}`;if(!Oc.test(i))throw new Error(`Invalid identifier "${i}". Use a reverse-DNS identifier such as "com.example.myapp" with letters, digits and underscores.`);let a=e.version??"0.1.0";if(!Jc.test(a))throw new Error(`Invalid version "${a}". Use a semantic version such as "1.0.0".`);let A={title:s,width:800,height:600,resizable:!0,...e.window},u=e.android??!0,g=e.includeWorkflow??!0,h=e.description??`${s} is a Tauri app.`,f=new Map;for(let[C,w]of Object.entries($i(t,{title:s,name:r,version:a})))f.set(C,w);let Q=`${r.replace(/-/g,"_")}_lib`;if(f.set("src-tauri/Cargo.toml",$c({name:r,version:a,description:h,author:e.author})),f.set("src-tauri/build.rs",`fn main() {
    tauri_build::build()
}
`),f.set("src-tauri/src/main.rs",zc(Q)),f.set("src-tauri/src/lib.rs",Wc),f.set("src-tauri/tauri.conf.json",JSON.stringify(Yc({productName:s,version:a,identifier:i,window:A}),null,2)+`
`),f.set("src-tauri/capabilities/default.json",JSON.stringify({$schema:"../gen/schemas/desktop-schema.json",identifier:"default",description:"Capabilities for the main window",windows:["main"],permissions:["core:default","opener:default"]},null,2)+`
`),e.icon!==!1)for(let[C,w]of Object.entries(Yi(e.icon??{})))f.set(C,w);if(f.set(".gitignore",Vc),f.set("README.md",qc({name:r,productName:s,framework:t,android:u})),g&&f.set(".github/workflows/build.yml",Ki({android:u,productName:s})),e.files)for(let[C,w]of Qt(e.files))f.set(C,w);return{name:r,productName:s,identifier:i,version:a,framework:t,files:f}}function qs(e){let r=(It(e)?e.files:Qt(e)).get("src-tauri/tauri.conf.json");if(r!==void 0)try{return JSON.parse(Ue(r))}catch{return}}function Ys(e){let t=e.get("tsconfig.json");if(t!==void 0)try{let s=JSON.parse(Ue(t));if(typeof s.compilerOptions?.jsxImportSource=="string")return s.compilerOptions.jsxImportSource}catch{}let r=e.get("package.json");if(r!==void 0)try{let s=JSON.parse(Ue(r)),i={...s.dependencies,...s.devDependencies};if(i.preact&&!i.react)return"preact"}catch{}return"react"}function Vi(e,t={}){let r=Qt(e),s=t.compressLevel??6,i={};for(let a of[...r.keys()].sort())i[a]=[nt(r.get(a)),{level:s}];return Ji(i)}function $s(e,t){if(typeof document>"u"||typeof URL>"u")throw new Error("downloadProjectZip needs a browser environment. Use exportProjectZip instead.");let r=t??(It(e)?`${e.name}.zip`:"tauri-project.zip"),s=Vi(e),i=new Blob([s],{type:"application/zip"}),a=URL.createObjectURL(i),A=document.createElement("a");A.href=a,A.download=r.endsWith(".zip")?r:`${r}.zip`,A.style.display="none",document.body.appendChild(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}var Zc=new Uint8Array(new Uint16Array([1]).buffer)[0]===1,Xc=typeof Buffer<"u",qn=/\r\n?/g;function Ks(e,t,r){if(r<1||t+r>e.length)throw new SyntaxError;let s=0,i=t+r;for(let a=t;a<i;a++){let A=e.charCodeAt(a),u=32|A,g=A>=48&&A<=57?A-48:u>=97&&u<=102?u-87:-1;if(g===-1)throw new SyntaxError;s=16*s+g}return s}function Xi(e,t="@"){z||nl();let r=e.length+1,s=(z.__heap_base.value||z.__heap_base)+4*r+16-z.memory.buffer.byteLength;s>0&&z.memory.grow(Math.ceil(s/65536));let i=z.sa(r-1);if(e.length>=64&&Xc)Buffer.from(z.memory.buffer,i,2*(r-1)).write(e,"utf16le");else{let C=z.memory.buffer;Yn?.buffer!==C&&(Yn=new Uint16Array(C,i)),(Zc?tl:el)(e,Yn)}if(!z.parse())throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,z.e()).split(`
`).length}:${z.e()-e.lastIndexOf(`
`,z.e()-1)}`),{idx:z.e()});let a=[],A=[];for(;z.ri();){let C=z.is(),w=z.ie(),x=z.it(),D=15&x,I=z.ai(),y=z.id(),v=z.ss(),F=z.se(),L=z.ip(),_,$=!1;if(1&L?_=h(y===-1?C:C+1,y===-1?w:w-1,C,!!(2&L)):y!==-1&&e[C]==="`"&&(_=Q(C,w),$=_!==void 0),D===3)a.push({type:"import-meta",specifier:null,typeOnly:!1,start:C,end:w,importStart:v,importEnd:F});else if(y!==-1){let H=D===5?"source":D===7?"defer":null;a.push({type:"dynamic",specifier:_,glob:$,phase:H,start:C,end:w,importStart:v,importEnd:F,dynamicStart:y,attributes:null,attributesStart:I,probablyTypeOnly:!!(16&x)})}else{let H=null;if(I!==-1){for(H=[],z.rsa();z.ra();){let te=z.aks(),J=z.ake(),fe=z.avs(),W=z.ave();H.push([f(te,J),f(fe,W)])}H.length===0&&(H=null)}let b=D===4?"source":D===6?"defer":null;a.push({type:D===8?"reexport-star":"static",specifier:_,phase:b,start:C,end:w,importStart:v,importEnd:F,attributes:H,attributesStart:I,typeOnly:!!(16&x)})}}let u=z.re(),g=u===0?void 0:new DataView(z.memory.buffer);for(;u!==0;){let C=g.getUint32(u,!0)-i>>>1,w=g.getUint32(u+4,!0)-i>>>1,x=g.getUint32(u+8,!0),D=x===0?-1:x-i>>>1,I=g.getUint32(u+12,!0),y=I===0?-1:I-i>>>1,v=g.getUint32(u+16,!0)-i>>>1,F=g.getUint32(u+20,!0),L=g.getUint8(u+24),_=g.getUint8(u+25),$=!!(4&_);if(L===3)A.push({type:"reexport-all",from:a[F].specifier,importIndex:F,start:C,end:w,exportStart:v,typeOnly:$});else{let H=f(C,w);if(L===1){let b=D<0?void 0:f(D,y);A.push({type:"direct",name:H,localName:b,start:C,end:w,localStart:D,localEnd:y,exportStart:v,typeOnly:$})}else{let b=3&_,te=b===0?f(D,y):b===1?"default":null;A.push({type:"reexport",name:H,importName:te,importNameStart:b===0?D:-1,importNameEnd:b===0?y:-1,from:a[F].specifier,importIndex:F,start:C,end:w,exportStart:v,typeOnly:$})}}u=z.re()}function h(C,w,x,D=!1){try{return(function(I,y){let v=I.indexOf("\\");if(v===-1)return y?I.replace(qn,`
`):I;let F=I.slice(0,v),L=y?F.replace(qn,`
`):F;for(;;){let _=v+1;if(_>=I.length)throw new SyntaxError;let $=I.charCodeAt(_++);switch($){case 13:I.charCodeAt(_)===10&&_++;break;case 10:case 8232:case 8233:break;case 114:L+="\r";break;case 110:L+=`
`;break;case 116:L+="	";break;case 98:L+="\b";break;case 102:L+="\f";break;case 118:L+="\v";break;case 120:L+=String.fromCharCode(Ks(I,_,2)),_+=2;break;case 117:{let b;if(I.charCodeAt(_)===123){let te=I.indexOf("}",++_);if(te===-1)throw new SyntaxError;b=Ks(I,_,te-_),_=te+1}else b=Ks(I,_,4),_+=4;if(b>1114111)throw new SyntaxError;b<=65535?L+=String.fromCharCode(b):(b-=65536,L+=String.fromCharCode(55296+(b>>10),56320+(1023&b)));break}case 48:{let b=I.charCodeAt(_);if(b>=48&&b<=57)throw new SyntaxError;L+="\0";break}default:if($>=49&&$<=57)throw new SyntaxError;L+=String.fromCharCode($)}let H=I.indexOf("\\",_);if(H===-1)return F=I.slice(_),L+(y?F.replace(qn,`
`):F);F=I.slice(_,H),L+=y?F.replace(qn,`
`):F,v=H}})(e.slice(C,w),D)}catch{throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,x).split(`
`).length}:${x-e.lastIndexOf(`
`,x-1)}`),{idx:x})}}function f(C,w){let x=e.charCodeAt(C);return x===34||x===39?h(C+1,w-1,C):e.slice(C,w)}function Q(C,w){if(z.rts(),!z.rt())return;let x="",D=C+1,I=C+1,y=z.te();for(;I<w;){let v=e.charCodeAt(I);if(v===96)break;v!==92?v!==42?v===36&&e.charCodeAt(I+1)===123&&I+2<=y?(x+=e.slice(D,I)+"*",I=D=y,y=z.rt()?z.te():-1):I++:(x+=e.slice(D,I)+"\\*",D=++I):I+=2}return x+e.slice(D,I)}return[a,A,!!z.f(),!!z.ms()]}function el(e,t){let r=e.length,s=0;for(;s<r;){let i=e.charCodeAt(s);t[s++]=(255&i)<<8|i>>>8}}function tl(e,t){let r=e.length,s=0;for(;s<r;)t[s]=e.charCodeAt(s++)}var Yn,z,ea=()=>{return e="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CyACC8ABAQJ/QdwMKAIAIQFBASECIABBAEEBECwiAEEsRhtFBEACfwJAAkACQAJAAkAgAEE6aw4GAQQEAgQBAAsgAEEmRiAAQfwARnINACAAQeUARg0CIABBLkcNAwtB3AwoAgBBAmohAUEBDAMLQdwMKAIAIgAvAQJBPkcNASAAQQRqIQFBAQwCC0HcDCgCACIAQQJqQfoKQQwQHg0AIAAvAQ4QJkUNACAAQQ5qIQFBAQwBC0EACyECQdwMIAE2AgALIAILKQEBfyAAQaABRiAAQQlrIgJBF01BAEEBIAJ0IAFxG3JFBEBBAA8LQQELC90DAQBBgAgL1QN4AHAAbwByAHQAcABvAHIAdABsAGEAcwBzAHIAbwBtAGUAdABhAHYAbwB5AGkAZQBkAGUAbABlAGkAbgBzAHQAYQBuAHQAeQByAGUAdAB1AHIAZABlAGIAdQBnAGcAZQBhAHcAYQBpAHQAaAByAHcAaABpAGwAZQBmAG8AcgBpAGYAYwBhAHQAYwBmAGkAbgBhAGwAbABlAGwAcwBiAHIAZQBhAGMAbwBuAHQAaQBuAHMAeQBuAGMAdQBuAGMAdABpAG8AbgBvAHUAcgBjAGUAZQBmAGUAcgA7AHkAcABlAG4AdABlAHIAZgBhAGMAZQBuAGUAdwBrAGUAeQBvAGYAaQBuAGYAZQByAHQAeQBwAGUAbwBmAHUAbgBpAHEAdQBlAGkAbQBwAG8AcgB0AHIAZQBhAGQAbwBuAGwAeQBhAGIAcwB0AHIAYQBjAHQAdABoAGUAbgBjAGEAdABjAGgAZgBpAG4AYQBsAGwAeQBlAGMAbABhAHIAZQB4AHQAZQBuAGQAcwBuAHUAbQBhAG0AZQBzAHAAYQBjAGUAbwBuAHMAdABvAGQAdQBsAGUAZQBxAHUAaQByAGUAbABvAGIAYQBsAHMAYQB0AGkAcwBmAGkAZQBz",typeof Buffer<"u"?Buffer.from(e,"base64"):Uint8Array.from(atob(e),t=>t.charCodeAt(0));var e},Zi,ta=()=>Zi||(Zi=z?Promise.resolve():WebAssembly.compile(ea()).then(WebAssembly.instantiate).then(({exports:e})=>{z||(z=e)})),nl=()=>{if(z)return;let e=new WebAssembly.Module(ea());z=new WebAssembly.Instance(e).exports};var l;(function(e){e[e.NONE=0]="NONE";let r=1;e[e._abstract=r]="_abstract";let s=r+1;e[e._accessor=s]="_accessor";let i=s+1;e[e._as=i]="_as";let a=i+1;e[e._assert=a]="_assert";let A=a+1;e[e._asserts=A]="_asserts";let u=A+1;e[e._async=u]="_async";let g=u+1;e[e._await=g]="_await";let h=g+1;e[e._checks=h]="_checks";let f=h+1;e[e._constructor=f]="_constructor";let Q=f+1;e[e._declare=Q]="_declare";let C=Q+1;e[e._enum=C]="_enum";let w=C+1;e[e._exports=w]="_exports";let x=w+1;e[e._from=x]="_from";let D=x+1;e[e._get=D]="_get";let I=D+1;e[e._global=I]="_global";let y=I+1;e[e._implements=y]="_implements";let v=y+1;e[e._infer=v]="_infer";let F=v+1;e[e._interface=F]="_interface";let L=F+1;e[e._is=L]="_is";let _=L+1;e[e._keyof=_]="_keyof";let $=_+1;e[e._mixins=$]="_mixins";let H=$+1;e[e._module=H]="_module";let b=H+1;e[e._namespace=b]="_namespace";let te=b+1;e[e._of=te]="_of";let J=te+1;e[e._opaque=J]="_opaque";let fe=J+1;e[e._out=fe]="_out";let W=fe+1;e[e._override=W]="_override";let _e=W+1;e[e._private=_e]="_private";let de=_e+1;e[e._protected=de]="_protected";let we=de+1;e[e._proto=we]="_proto";let ge=we+1;e[e._public=ge]="_public";let Ae=ge+1;e[e._readonly=Ae]="_readonly";let ke=Ae+1;e[e._require=ke]="_require";let ye=ke+1;e[e._satisfies=ye]="_satisfies";let Le=ye+1;e[e._set=Le]="_set";let m=Le+1;e[e._static=m]="_static";let S=m+1;e[e._symbol=S]="_symbol";let U=S+1;e[e._type=U]="_type";let T=U+1;e[e._unique=T]="_unique";let G=T+1;e[e._using=G]="_using"})(l||(l={}));var n;(function(e){e[e.PRECEDENCE_MASK=15]="PRECEDENCE_MASK";let r=16;e[e.IS_KEYWORD=r]="IS_KEYWORD";let s=32;e[e.IS_ASSIGN=s]="IS_ASSIGN";let i=64;e[e.IS_RIGHT_ASSOCIATIVE=i]="IS_RIGHT_ASSOCIATIVE";let a=128;e[e.IS_PREFIX=a]="IS_PREFIX";let A=256;e[e.IS_POSTFIX=A]="IS_POSTFIX";let u=512;e[e.IS_EXPRESSION_START=u]="IS_EXPRESSION_START";let g=512;e[e.num=g]="num";let h=1536;e[e.bigint=h]="bigint";let f=2560;e[e.decimal=f]="decimal";let Q=3584;e[e.regexp=Q]="regexp";let C=4608;e[e.string=C]="string";let w=5632;e[e.name=w]="name";let x=6144;e[e.eof=x]="eof";let D=7680;e[e.bracketL=D]="bracketL";let I=8192;e[e.bracketR=I]="bracketR";let y=9728;e[e.braceL=y]="braceL";let v=10752;e[e.braceBarL=v]="braceBarL";let F=11264;e[e.braceR=F]="braceR";let L=12288;e[e.braceBarR=L]="braceBarR";let _=13824;e[e.parenL=_]="parenL";let $=14336;e[e.parenR=$]="parenR";let H=15360;e[e.comma=H]="comma";let b=16384;e[e.semi=b]="semi";let te=17408;e[e.colon=te]="colon";let J=18432;e[e.doubleColon=J]="doubleColon";let fe=19456;e[e.dot=fe]="dot";let W=20480;e[e.question=W]="question";let _e=21504;e[e.questionDot=_e]="questionDot";let de=22528;e[e.arrow=de]="arrow";let we=23552;e[e.template=we]="template";let ge=24576;e[e.ellipsis=ge]="ellipsis";let Ae=25600;e[e.backQuote=Ae]="backQuote";let ke=27136;e[e.dollarBraceL=ke]="dollarBraceL";let ye=27648;e[e.at=ye]="at";let Le=29184;e[e.hash=Le]="hash";let m=29728;e[e.eq=m]="eq";let S=30752;e[e.assign=S]="assign";let U=32640;e[e.preIncDec=U]="preIncDec";let T=33664;e[e.postIncDec=T]="postIncDec";let G=34432;e[e.bang=G]="bang";let j=35456;e[e.tilde=j]="tilde";let ee=35841;e[e.pipeline=ee]="pipeline";let ce=36866;e[e.nullishCoalescing=ce]="nullishCoalescing";let Qe=37890;e[e.logicalOR=Qe]="logicalOR";let me=38915;e[e.logicalAND=me]="logicalAND";let Ee=39940;e[e.bitwiseOR=Ee]="bitwiseOR";let be=40965;e[e.bitwiseXOR=be]="bitwiseXOR";let Se=41990;e[e.bitwiseAND=Se]="bitwiseAND";let Me=43015;e[e.equality=Me]="equality";let tt=44040;e[e.lessThan=tt]="lessThan";let Rr=45064;e[e.greaterThan=Rr]="greaterThan";let Lr=46088;e[e.relationalOrEqual=Lr]="relationalOrEqual";let Mr=47113;e[e.bitShiftL=Mr]="bitShiftL";let Fr=48137;e[e.bitShiftR=Fr]="bitShiftR";let Pr=49802;e[e.plus=Pr]="plus";let Hr=50826;e[e.minus=Hr]="minus";let Ur=51723;e[e.modulo=Ur]="modulo";let Gr=52235;e[e.star=Gr]="star";let Or=53259;e[e.slash=Or]="slash";let Jr=54348;e[e.exponent=Jr]="exponent";let jr=55296;e[e.jsxName=jr]="jsxName";let qr=56320;e[e.jsxText=qr]="jsxText";let Yr=57344;e[e.jsxEmptyText=Yr]="jsxEmptyText";let $r=58880;e[e.jsxTagStart=$r]="jsxTagStart";let Kr=59392;e[e.jsxTagEnd=Kr]="jsxTagEnd";let Wr=60928;e[e.typeParameterStart=Wr]="typeParameterStart";let zr=61440;e[e.nonNullAssertion=zr]="nonNullAssertion";let Vr=62480;e[e._break=Vr]="_break";let Zr=63504;e[e._case=Zr]="_case";let Xr=64528;e[e._catch=Xr]="_catch";let es=65552;e[e._continue=es]="_continue";let ts=66576;e[e._debugger=ts]="_debugger";let ns=67600;e[e._default=ns]="_default";let rs=68624;e[e._do=rs]="_do";let ss=69648;e[e._else=ss]="_else";let os=70672;e[e._finally=os]="_finally";let is=71696;e[e._for=is]="_for";let as=73232;e[e._function=as]="_function";let As=73744;e[e._if=As]="_if";let cs=74768;e[e._return=cs]="_return";let ls=75792;e[e._switch=ls]="_switch";let us=77456;e[e._throw=us]="_throw";let ps=77840;e[e._try=ps]="_try";let fs=78864;e[e._var=fs]="_var";let hs=79888;e[e._let=hs]="_let";let gs=80912;e[e._const=gs]="_const";let ds=81936;e[e._while=ds]="_while";let ms=82960;e[e._with=ms]="_with";let Es=84496;e[e._new=Es]="_new";let Bs=85520;e[e._this=Bs]="_this";let Is=86544;e[e._super=Is]="_super";let Qs=87568;e[e._class=Qs]="_class";let Cs=88080;e[e._extends=Cs]="_extends";let ws=89104;e[e._export=ws]="_export";let ks=90640;e[e._import=ks]="_import";let xs=91664;e[e._yield=xs]="_yield";let ys=92688;e[e._null=ys]="_null";let vs=93712;e[e._true=vs]="_true";let Ds=94736;e[e._false=Ds]="_false";let _s=95256;e[e._in=_s]="_in";let bs=96280;e[e._instanceof=bs]="_instanceof";let Ss=97936;e[e._typeof=Ss]="_typeof";let Ts=98960;e[e._void=Ts]="_void";let MA=99984;e[e._delete=MA]="_delete";let FA=100880;e[e._async=FA]="_async";let PA=101904;e[e._get=PA]="_get";let HA=102928;e[e._set=HA]="_set";let UA=103952;e[e._declare=UA]="_declare";let GA=104976;e[e._readonly=GA]="_readonly";let OA=106e3;e[e._abstract=OA]="_abstract";let JA=107024;e[e._static=JA]="_static";let jA=107536;e[e._public=jA]="_public";let qA=108560;e[e._private=qA]="_private";let YA=109584;e[e._protected=YA]="_protected";let $A=110608;e[e._override=$A]="_override";let KA=112144;e[e._as=KA]="_as";let WA=113168;e[e._enum=WA]="_enum";let zA=114192;e[e._type=zA]="_type";let VA=115216;e[e._implements=VA]="_implements"})(n||(n={}));function Ws(e){switch(e){case n.num:return"num";case n.bigint:return"bigint";case n.decimal:return"decimal";case n.regexp:return"regexp";case n.string:return"string";case n.name:return"name";case n.eof:return"eof";case n.bracketL:return"[";case n.bracketR:return"]";case n.braceL:return"{";case n.braceBarL:return"{|";case n.braceR:return"}";case n.braceBarR:return"|}";case n.parenL:return"(";case n.parenR:return")";case n.comma:return",";case n.semi:return";";case n.colon:return":";case n.doubleColon:return"::";case n.dot:return".";case n.question:return"?";case n.questionDot:return"?.";case n.arrow:return"=>";case n.template:return"template";case n.ellipsis:return"...";case n.backQuote:return"`";case n.dollarBraceL:return"${";case n.at:return"@";case n.hash:return"#";case n.eq:return"=";case n.assign:return"_=";case n.preIncDec:return"++/--";case n.postIncDec:return"++/--";case n.bang:return"!";case n.tilde:return"~";case n.pipeline:return"|>";case n.nullishCoalescing:return"??";case n.logicalOR:return"||";case n.logicalAND:return"&&";case n.bitwiseOR:return"|";case n.bitwiseXOR:return"^";case n.bitwiseAND:return"&";case n.equality:return"==/!=";case n.lessThan:return"<";case n.greaterThan:return">";case n.relationalOrEqual:return"<=/>=";case n.bitShiftL:return"<<";case n.bitShiftR:return">>/>>>";case n.plus:return"+";case n.minus:return"-";case n.modulo:return"%";case n.star:return"*";case n.slash:return"/";case n.exponent:return"**";case n.jsxName:return"jsxName";case n.jsxText:return"jsxText";case n.jsxEmptyText:return"jsxEmptyText";case n.jsxTagStart:return"jsxTagStart";case n.jsxTagEnd:return"jsxTagEnd";case n.typeParameterStart:return"typeParameterStart";case n.nonNullAssertion:return"nonNullAssertion";case n._break:return"break";case n._case:return"case";case n._catch:return"catch";case n._continue:return"continue";case n._debugger:return"debugger";case n._default:return"default";case n._do:return"do";case n._else:return"else";case n._finally:return"finally";case n._for:return"for";case n._function:return"function";case n._if:return"if";case n._return:return"return";case n._switch:return"switch";case n._throw:return"throw";case n._try:return"try";case n._var:return"var";case n._let:return"let";case n._const:return"const";case n._while:return"while";case n._with:return"with";case n._new:return"new";case n._this:return"this";case n._super:return"super";case n._class:return"class";case n._extends:return"extends";case n._export:return"export";case n._import:return"import";case n._yield:return"yield";case n._null:return"null";case n._true:return"true";case n._false:return"false";case n._in:return"in";case n._instanceof:return"instanceof";case n._typeof:return"typeof";case n._void:return"void";case n._delete:return"delete";case n._async:return"async";case n._get:return"get";case n._set:return"set";case n._declare:return"declare";case n._readonly:return"readonly";case n._abstract:return"abstract";case n._static:return"static";case n._public:return"public";case n._private:return"private";case n._protected:return"protected";case n._override:return"override";case n._as:return"as";case n._enum:return"enum";case n._type:return"type";case n._implements:return"implements";default:return""}}var Fe=class{constructor(t,r,s){this.startTokenIndex=t,this.endTokenIndex=r,this.isFunctionScope=s}},zs=class{constructor(t,r,s,i,a,A,u,g,h,f,Q,C,w){this.potentialArrowAt=t,this.noAnonFunctionType=r,this.inDisallowConditionalTypesContext=s,this.tokensLength=i,this.scopesLength=a,this.pos=A,this.type=u,this.contextualKeyword=g,this.start=h,this.end=f,this.isType=Q,this.scopeDepth=C,this.error=w}},tn=class e{constructor(){e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this),e.prototype.__init6.call(this),e.prototype.__init7.call(this),e.prototype.__init8.call(this),e.prototype.__init9.call(this),e.prototype.__init10.call(this),e.prototype.__init11.call(this),e.prototype.__init12.call(this),e.prototype.__init13.call(this)}__init(){this.potentialArrowAt=-1}__init2(){this.noAnonFunctionType=!1}__init3(){this.inDisallowConditionalTypesContext=!1}__init4(){this.tokens=[]}__init5(){this.scopes=[]}__init6(){this.pos=0}__init7(){this.type=n.eof}__init8(){this.contextualKeyword=l.NONE}__init9(){this.start=0}__init10(){this.end=0}__init11(){this.isType=!1}__init12(){this.scopeDepth=0}__init13(){this.error=null}snapshot(){return new zs(this.potentialArrowAt,this.noAnonFunctionType,this.inDisallowConditionalTypesContext,this.tokens.length,this.scopes.length,this.pos,this.type,this.contextualKeyword,this.start,this.end,this.isType,this.scopeDepth,this.error)}restoreFromSnapshot(t){this.potentialArrowAt=t.potentialArrowAt,this.noAnonFunctionType=t.noAnonFunctionType,this.inDisallowConditionalTypesContext=t.inDisallowConditionalTypesContext,this.tokens.length=t.tokensLength,this.scopes.length=t.scopesLength,this.pos=t.pos,this.type=t.type,this.contextualKeyword=t.contextualKeyword,this.start=t.start,this.end=t.end,this.isType=t.isType,this.scopeDepth=t.scopeDepth,this.error=t.error}};var p;(function(e){e[e.backSpace=8]="backSpace";let r=10;e[e.lineFeed=r]="lineFeed";let s=9;e[e.tab=s]="tab";let i=13;e[e.carriageReturn=i]="carriageReturn";let a=14;e[e.shiftOut=a]="shiftOut";let A=32;e[e.space=A]="space";let u=33;e[e.exclamationMark=u]="exclamationMark";let g=34;e[e.quotationMark=g]="quotationMark";let h=35;e[e.numberSign=h]="numberSign";let f=36;e[e.dollarSign=f]="dollarSign";let Q=37;e[e.percentSign=Q]="percentSign";let C=38;e[e.ampersand=C]="ampersand";let w=39;e[e.apostrophe=w]="apostrophe";let x=40;e[e.leftParenthesis=x]="leftParenthesis";let D=41;e[e.rightParenthesis=D]="rightParenthesis";let I=42;e[e.asterisk=I]="asterisk";let y=43;e[e.plusSign=y]="plusSign";let v=44;e[e.comma=v]="comma";let F=45;e[e.dash=F]="dash";let L=46;e[e.dot=L]="dot";let _=47;e[e.slash=_]="slash";let $=48;e[e.digit0=$]="digit0";let H=49;e[e.digit1=H]="digit1";let b=50;e[e.digit2=b]="digit2";let te=51;e[e.digit3=te]="digit3";let J=52;e[e.digit4=J]="digit4";let fe=53;e[e.digit5=fe]="digit5";let W=54;e[e.digit6=W]="digit6";let _e=55;e[e.digit7=_e]="digit7";let de=56;e[e.digit8=de]="digit8";let we=57;e[e.digit9=we]="digit9";let ge=58;e[e.colon=ge]="colon";let Ae=59;e[e.semicolon=Ae]="semicolon";let ke=60;e[e.lessThan=ke]="lessThan";let ye=61;e[e.equalsTo=ye]="equalsTo";let Le=62;e[e.greaterThan=Le]="greaterThan";let m=63;e[e.questionMark=m]="questionMark";let S=64;e[e.atSign=S]="atSign";let U=65;e[e.uppercaseA=U]="uppercaseA";let T=66;e[e.uppercaseB=T]="uppercaseB";let G=67;e[e.uppercaseC=G]="uppercaseC";let j=68;e[e.uppercaseD=j]="uppercaseD";let ee=69;e[e.uppercaseE=ee]="uppercaseE";let ce=70;e[e.uppercaseF=ce]="uppercaseF";let Qe=71;e[e.uppercaseG=Qe]="uppercaseG";let me=72;e[e.uppercaseH=me]="uppercaseH";let Ee=73;e[e.uppercaseI=Ee]="uppercaseI";let be=74;e[e.uppercaseJ=be]="uppercaseJ";let Se=75;e[e.uppercaseK=Se]="uppercaseK";let Me=76;e[e.uppercaseL=Me]="uppercaseL";let tt=77;e[e.uppercaseM=tt]="uppercaseM";let Rr=78;e[e.uppercaseN=Rr]="uppercaseN";let Lr=79;e[e.uppercaseO=Lr]="uppercaseO";let Mr=80;e[e.uppercaseP=Mr]="uppercaseP";let Fr=81;e[e.uppercaseQ=Fr]="uppercaseQ";let Pr=82;e[e.uppercaseR=Pr]="uppercaseR";let Hr=83;e[e.uppercaseS=Hr]="uppercaseS";let Ur=84;e[e.uppercaseT=Ur]="uppercaseT";let Gr=85;e[e.uppercaseU=Gr]="uppercaseU";let Or=86;e[e.uppercaseV=Or]="uppercaseV";let Jr=87;e[e.uppercaseW=Jr]="uppercaseW";let jr=88;e[e.uppercaseX=jr]="uppercaseX";let qr=89;e[e.uppercaseY=qr]="uppercaseY";let Yr=90;e[e.uppercaseZ=Yr]="uppercaseZ";let $r=91;e[e.leftSquareBracket=$r]="leftSquareBracket";let Kr=92;e[e.backslash=Kr]="backslash";let Wr=93;e[e.rightSquareBracket=Wr]="rightSquareBracket";let zr=94;e[e.caret=zr]="caret";let Vr=95;e[e.underscore=Vr]="underscore";let Zr=96;e[e.graveAccent=Zr]="graveAccent";let Xr=97;e[e.lowercaseA=Xr]="lowercaseA";let es=98;e[e.lowercaseB=es]="lowercaseB";let ts=99;e[e.lowercaseC=ts]="lowercaseC";let ns=100;e[e.lowercaseD=ns]="lowercaseD";let rs=101;e[e.lowercaseE=rs]="lowercaseE";let ss=102;e[e.lowercaseF=ss]="lowercaseF";let os=103;e[e.lowercaseG=os]="lowercaseG";let is=104;e[e.lowercaseH=is]="lowercaseH";let as=105;e[e.lowercaseI=as]="lowercaseI";let As=106;e[e.lowercaseJ=As]="lowercaseJ";let cs=107;e[e.lowercaseK=cs]="lowercaseK";let ls=108;e[e.lowercaseL=ls]="lowercaseL";let us=109;e[e.lowercaseM=us]="lowercaseM";let ps=110;e[e.lowercaseN=ps]="lowercaseN";let fs=111;e[e.lowercaseO=fs]="lowercaseO";let hs=112;e[e.lowercaseP=hs]="lowercaseP";let gs=113;e[e.lowercaseQ=gs]="lowercaseQ";let ds=114;e[e.lowercaseR=ds]="lowercaseR";let ms=115;e[e.lowercaseS=ms]="lowercaseS";let Es=116;e[e.lowercaseT=Es]="lowercaseT";let Bs=117;e[e.lowercaseU=Bs]="lowercaseU";let Is=118;e[e.lowercaseV=Is]="lowercaseV";let Qs=119;e[e.lowercaseW=Qs]="lowercaseW";let Cs=120;e[e.lowercaseX=Cs]="lowercaseX";let ws=121;e[e.lowercaseY=ws]="lowercaseY";let ks=122;e[e.lowercaseZ=ks]="lowercaseZ";let xs=123;e[e.leftCurlyBrace=xs]="leftCurlyBrace";let ys=124;e[e.verticalBar=ys]="verticalBar";let vs=125;e[e.rightCurlyBrace=vs]="rightCurlyBrace";let Ds=126;e[e.tilde=Ds]="tilde";let _s=160;e[e.nonBreakingSpace=_s]="nonBreakingSpace";let bs=5760;e[e.oghamSpaceMark=bs]="oghamSpaceMark";let Ss=8232;e[e.lineSeparator=Ss]="lineSeparator";let Ts=8233;e[e.paragraphSeparator=Ts]="paragraphSeparator"})(p||(p={}));var Lt,V,Z,o,k,na;function xt(){return na++}function ra(e){if("pos"in e){let t=rl(e.pos);e.message+=` (${t.line}:${t.column})`,e.loc=t}return e}var Vs=class{constructor(t,r){this.line=t,this.column=r}};function rl(e){let t=1,r=1;for(let s=0;s<e;s++)k.charCodeAt(s)===p.lineFeed?(t++,r=1):r++;return new Vs(t,r)}function sa(e,t,r,s){k=e,o=new tn,na=1,Lt=t,V=r,Z=s}function N(e){return o.contextualKeyword===e}function Mt(e){let t=it();return t.type===n.name&&t.contextualKeyword===e}function he(e){return o.contextualKeyword===e&&d(n.name)}function le(e){he(e)||O()}function De(){return c(n.eof)||c(n.braceR)||xe()}function xe(){let e=o.tokens[o.tokens.length-1],t=e?e.end:0;for(let r=t;r<o.start;r++){let s=k.charCodeAt(r);if(s===p.lineFeed||s===p.carriageReturn||s===8232||s===8233)return!0}return!1}function $n(){let e=nn();for(let t=o.end;t<e;t++){let r=k.charCodeAt(t);if(r===p.lineFeed||r===p.carriageReturn||r===8232||r===8233)return!0}return!1}function qe(){return d(n.semi)||De()}function oe(){qe()||O('Unexpected token, expected ";"')}function E(e){d(e)||O(`Unexpected token, expected "${Ws(e)}"`)}function O(e="Unexpected token",t=o.start){if(o.error)return;let r=new SyntaxError(e);r.pos=t,o.error=r,o.pos=k.length,q(n.eof)}var Zs=[9,11,12,p.space,p.nonBreakingSpace,p.oghamSpaceMark,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279],Xs=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,eo=new Uint8Array(65536);for(let e of Zs)eo[e]=1;function sl(e){if(e<48)return e===36;if(e<58)return!0;if(e<65)return!1;if(e<91)return!0;if(e<97)return e===95;if(e<123)return!0;if(e<128)return!1;throw new Error("Should not be called with non-ASCII char code.")}var Ne=new Uint8Array(65536);for(let e=0;e<128;e++)Ne[e]=sl(e)?1:0;for(let e=128;e<65536;e++)Ne[e]=1;for(let e of Zs)Ne[e]=0;Ne[8232]=0;Ne[8233]=0;var at=Ne.slice();for(let e=p.digit0;e<=p.digit9;e++)at[e]=0;var to=new Int32Array([-1,27,783,918,1755,2376,2862,3483,-1,3699,-1,4617,4752,4833,5130,5508,5940,-1,6480,6939,7749,8181,8451,8613,-1,8829,-1,-1,-1,54,243,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,432,-1,-1,-1,675,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,81,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,108,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,135,-1,-1,-1,-1,-1,-1,-1,-1,-1,162,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,189,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,216,-1,-1,-1,-1,-1,-1,l._abstract<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,270,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,297,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,324,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,351,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,378,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,405,-1,-1,-1,-1,-1,-1,-1,-1,l._accessor<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._as<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,459,-1,-1,-1,-1,-1,594,-1,-1,-1,-1,-1,-1,486,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,513,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,540,-1,-1,-1,-1,-1,-1,l._assert<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,567,-1,-1,-1,-1,-1,-1,-1,l._asserts<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,621,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,648,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._async<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,702,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,729,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,756,-1,-1,-1,-1,-1,-1,l._await<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,810,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,837,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,864,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,891,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._break<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,945,-1,-1,-1,-1,-1,-1,1107,-1,-1,-1,1242,-1,-1,1350,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,972,1026,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,999,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._case<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1053,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1080,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._catch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1134,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1161,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1188,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1215,-1,-1,-1,-1,-1,-1,-1,l._checks<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1269,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1296,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1323,-1,-1,-1,-1,-1,-1,-1,(n._class<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1377,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1404,1620,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1431,-1,-1,-1,-1,-1,-1,(n._const<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1458,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1485,-1,-1,-1,-1,-1,-1,-1,-1,1512,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1539,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1566,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1593,-1,-1,-1,-1,-1,-1,-1,-1,l._constructor<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1647,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1674,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1701,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1728,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._continue<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1782,-1,-1,-1,-1,-1,-1,-1,-1,-1,2349,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1809,1971,-1,-1,2106,-1,-1,-1,-1,-1,2241,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1836,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1863,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1890,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1917,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1944,-1,-1,-1,-1,-1,-1,-1,-1,(n._debugger<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1998,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2025,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2052,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2079,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._declare<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2133,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2160,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2187,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2214,-1,-1,-1,-1,-1,-1,(n._default<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2268,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2295,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2322,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._delete<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._do<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2403,-1,2484,-1,-1,-1,-1,-1,-1,-1,-1,-1,2565,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2430,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2457,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._else<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2511,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2538,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._enum<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2592,-1,-1,-1,2727,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2619,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2646,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2673,-1,-1,-1,-1,-1,-1,(n._export<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2700,-1,-1,-1,-1,-1,-1,-1,l._exports<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2754,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2781,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2808,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2835,-1,-1,-1,-1,-1,-1,-1,(n._extends<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2889,-1,-1,-1,-1,-1,-1,-1,2997,-1,-1,-1,-1,-1,3159,-1,-1,3213,-1,-1,3294,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2916,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2943,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2970,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._false<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3024,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3051,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3078,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3105,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3132,-1,(n._finally<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3186,-1,-1,-1,-1,-1,-1,-1,-1,(n._for<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3240,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3267,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._from<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3321,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3348,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3375,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3402,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3429,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3456,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._function<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3510,-1,-1,-1,-1,-1,-1,3564,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3537,-1,-1,-1,-1,-1,-1,l._get<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3591,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3618,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3645,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3672,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._global<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3726,-1,-1,-1,-1,-1,-1,3753,4077,-1,-1,-1,-1,4590,-1,-1,-1,-1,-1,-1,-1,(n._if<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3780,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3807,-1,-1,3996,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3834,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3861,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3888,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3915,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3942,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3969,-1,-1,-1,-1,-1,-1,-1,l._implements<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4023,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4050,-1,-1,-1,-1,-1,-1,(n._import<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._in<<1)+1,-1,-1,-1,-1,-1,4104,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4185,4401,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4131,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4158,-1,-1,-1,-1,-1,-1,-1,-1,l._infer<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4212,-1,-1,-1,-1,-1,-1,-1,4239,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4266,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4293,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4320,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4347,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4374,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._instanceof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4428,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4455,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4482,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4509,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4536,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4563,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._interface<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._is<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4644,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4671,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4698,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4725,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._keyof<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4779,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4806,-1,-1,-1,-1,-1,-1,(n._let<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4860,-1,-1,-1,-1,-1,4995,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4887,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4914,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4941,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4968,-1,-1,-1,-1,-1,-1,-1,l._mixins<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5022,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5049,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5076,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5103,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._module<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5157,-1,-1,-1,5373,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5427,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5184,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5211,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5238,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5265,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5292,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5319,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5346,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._namespace<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5400,-1,-1,-1,(n._new<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5454,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5481,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._null<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5535,-1,-1,-1,-1,-1,-1,-1,-1,-1,5562,-1,-1,-1,-1,5697,5751,-1,-1,-1,-1,l._of<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5589,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5616,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5643,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5670,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._opaque<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5724,-1,-1,-1,-1,-1,-1,l._out<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5778,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5805,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5832,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5859,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5886,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5913,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._override<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5967,-1,-1,6345,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5994,-1,-1,-1,-1,-1,6129,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6021,-1,-1,-1,-1,-1,6048,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6075,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6102,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._private<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6156,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6183,-1,-1,-1,-1,-1,-1,-1,-1,-1,6318,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6210,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6237,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6264,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6291,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._protected<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._proto<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6372,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6399,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6426,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6453,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._public<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6507,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6534,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6696,-1,-1,6831,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6561,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6588,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6615,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6642,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6669,-1,l._readonly<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6723,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6750,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6777,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6804,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._require<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6858,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6885,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6912,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._return<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6966,-1,-1,-1,7182,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7236,7371,-1,7479,-1,7614,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6993,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7020,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7047,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7074,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7101,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7128,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7155,-1,-1,-1,-1,-1,-1,-1,l._satisfies<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7209,-1,-1,-1,-1,-1,-1,l._set<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7263,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7290,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7317,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7344,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._static<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7398,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7425,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7452,-1,-1,-1,-1,-1,-1,-1,-1,(n._super<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7506,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7533,-1,-1,-1,-1,-1,-1,-1,-1,-1,7560,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7587,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._switch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7641,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7668,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7695,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7722,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._symbol<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7776,-1,-1,-1,-1,-1,-1,-1,-1,-1,7938,-1,-1,-1,-1,-1,-1,8046,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7803,-1,-1,-1,-1,-1,-1,-1,-1,7857,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7830,-1,-1,-1,-1,-1,-1,-1,(n._this<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7884,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7911,-1,-1,-1,(n._throw<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7965,-1,-1,-1,8019,-1,-1,-1,-1,-1,-1,7992,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._true<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._try<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8073,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8100,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._type<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8127,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8154,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._typeof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8208,-1,-1,-1,-1,8343,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8235,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8262,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8289,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8316,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._unique<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8370,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8397,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8424,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._using<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8478,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8532,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8505,-1,-1,-1,-1,-1,-1,-1,-1,(n._var<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8559,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8586,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._void<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8640,8748,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8667,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8694,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8721,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._while<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8775,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8802,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._with<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8856,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8883,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8910,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8937,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._yield<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);function no(){let e=0,t=0,r=o.pos;for(;r<k.length&&(t=k.charCodeAt(r),!(t<p.lowercaseA||t>p.lowercaseZ));){let i=to[e+(t-p.lowercaseA)+1];if(i===-1)break;e=i,r++}let s=to[e];if(s>-1&&!Ne[t]){o.pos=r,s&1?q(s>>>1):q(n.name,s>>>1);return}for(;r<k.length;){let i=k.charCodeAt(r);if(Ne[i])r++;else if(i===p.backslash){if(r+=2,k.charCodeAt(r)===p.leftCurlyBrace){for(;r<k.length&&k.charCodeAt(r)!==p.rightCurlyBrace;)r++;r++}}else if(i===p.atSign&&k.charCodeAt(r+1)===p.atSign)r+=2;else break}o.pos=r,q(n.name)}var R;(function(e){e[e.Access=0]="Access";let r=1;e[e.ExportAccess=r]="ExportAccess";let s=r+1;e[e.TopLevelDeclaration=s]="TopLevelDeclaration";let i=s+1;e[e.FunctionScopedDeclaration=i]="FunctionScopedDeclaration";let a=i+1;e[e.BlockScopedDeclaration=a]="BlockScopedDeclaration";let A=a+1;e[e.ObjectShorthandTopLevelDeclaration=A]="ObjectShorthandTopLevelDeclaration";let u=A+1;e[e.ObjectShorthandFunctionScopedDeclaration=u]="ObjectShorthandFunctionScopedDeclaration";let g=u+1;e[e.ObjectShorthandBlockScopedDeclaration=g]="ObjectShorthandBlockScopedDeclaration";let h=g+1;e[e.ObjectShorthand=h]="ObjectShorthand";let f=h+1;e[e.ImportDeclaration=f]="ImportDeclaration";let Q=f+1;e[e.ObjectKey=Q]="ObjectKey";let C=Q+1;e[e.ImportAccess=C]="ImportAccess"})(R||(R={}));var Oe;(function(e){e[e.NoChildren=0]="NoChildren";let r=1;e[e.OneChild=r]="OneChild";let s=r+1;e[e.StaticChildren=s]="StaticChildren";let i=s+1;e[e.KeyAfterPropSpread=i]="KeyAfterPropSpread"})(Oe||(Oe={}));function Kn(e){let t=e.identifierRole;return t===R.TopLevelDeclaration||t===R.FunctionScopedDeclaration||t===R.BlockScopedDeclaration||t===R.ObjectShorthandTopLevelDeclaration||t===R.ObjectShorthandFunctionScopedDeclaration||t===R.ObjectShorthandBlockScopedDeclaration}function oa(e){let t=e.identifierRole;return t===R.FunctionScopedDeclaration||t===R.BlockScopedDeclaration||t===R.ObjectShorthandFunctionScopedDeclaration||t===R.ObjectShorthandBlockScopedDeclaration}function Wn(e){let t=e.identifierRole;return t===R.TopLevelDeclaration||t===R.ObjectShorthandTopLevelDeclaration||t===R.ImportDeclaration}function ia(e){let t=e.identifierRole;return t===R.TopLevelDeclaration||t===R.BlockScopedDeclaration||t===R.ObjectShorthandTopLevelDeclaration||t===R.ObjectShorthandBlockScopedDeclaration}function aa(e){let t=e.identifierRole;return t===R.FunctionScopedDeclaration||t===R.ObjectShorthandFunctionScopedDeclaration}function Aa(e){return e.identifierRole===R.ObjectShorthandTopLevelDeclaration||e.identifierRole===R.ObjectShorthandBlockScopedDeclaration||e.identifierRole===R.ObjectShorthandFunctionScopedDeclaration}var yt=class{constructor(){this.type=o.type,this.contextualKeyword=o.contextualKeyword,this.start=o.start,this.end=o.end,this.scopeDepth=o.scopeDepth,this.isType=o.isType,this.identifierRole=null,this.jsxRole=null,this.shadowsGlobal=!1,this.isAsyncOperation=!1,this.contextId=null,this.rhsEndIndex=null,this.isExpression=!1,this.numNullishCoalesceStarts=0,this.numNullishCoalesceEnds=0,this.isOptionalChainStart=!1,this.isOptionalChainEnd=!1,this.subscriptStartIndex=null,this.nullishStartIndex=null}};function B(){o.tokens.push(new yt),ao()}function Ve(){o.tokens.push(new yt),o.start=o.pos,Bl()}function ca(){o.type===n.assign&&--o.pos,dl()}function K(e){for(let r=o.tokens.length-e;r<o.tokens.length;r++)o.tokens[r].isType=!0;let t=o.isType;return o.isType=!0,t}function Y(e){o.isType=e}function d(e){return c(e)?(B(),!0):!1}function zn(e){let t=o.isType;o.isType=!0,d(e),o.isType=t}function c(e){return o.type===e}function ie(){let e=o.snapshot();B();let t=o.type;return o.restoreFromSnapshot(e),t}var so=class{constructor(t,r){this.type=t,this.contextualKeyword=r}};function it(){let e=o.snapshot();B();let t=o.type,r=o.contextualKeyword;return o.restoreFromSnapshot(e),new so(t,r)}function nn(){return oo(o.pos)}function oo(e){Xs.lastIndex=e;let t=Xs.exec(k);return e+t[0].length}function io(){return k.charCodeAt(nn())}function ao(){if(co(),o.start=o.pos,o.pos>=k.length){let e=o.tokens;e.length>=2&&e[e.length-1].start>=k.length&&e[e.length-2].start>=k.length&&O("Unexpectedly reached the end of input."),q(n.eof);return}ol(k.charCodeAt(o.pos))}function ol(e){at[e]||e===p.backslash||e===p.atSign&&k.charCodeAt(o.pos+1)===p.atSign?no():lo(e)}function il(){for(;k.charCodeAt(o.pos)!==p.asterisk||k.charCodeAt(o.pos+1)!==p.slash;)if(o.pos++,o.pos>k.length){O("Unterminated comment",o.pos-2);return}o.pos+=2}function Ao(e){let t=k.charCodeAt(o.pos+=e);if(o.pos<k.length)for(;t!==p.lineFeed&&t!==p.carriageReturn&&t!==p.lineSeparator&&t!==p.paragraphSeparator&&++o.pos<k.length;)t=k.charCodeAt(o.pos)}function co(){for(;o.pos<k.length;){let e=k.charCodeAt(o.pos);switch(e){case p.carriageReturn:k.charCodeAt(o.pos+1)===p.lineFeed&&++o.pos;case p.lineFeed:case p.lineSeparator:case p.paragraphSeparator:++o.pos;break;case p.slash:switch(k.charCodeAt(o.pos+1)){case p.asterisk:o.pos+=2,il();break;case p.slash:Ao(2);break;default:return}break;default:if(eo[e])++o.pos;else return}}}function q(e,t=l.NONE){o.end=o.pos,o.type=e,o.contextualKeyword=t}function al(){let e=k.charCodeAt(o.pos+1);if(e>=p.digit0&&e<=p.digit9){ua(!0);return}e===p.dot&&k.charCodeAt(o.pos+2)===p.dot?(o.pos+=3,q(n.ellipsis)):(++o.pos,q(n.dot))}function Al(){k.charCodeAt(o.pos+1)===p.equalsTo?ne(n.assign,2):ne(n.slash,1)}function cl(e){let t=e===p.asterisk?n.star:n.modulo,r=1,s=k.charCodeAt(o.pos+1);e===p.asterisk&&s===p.asterisk&&(r++,s=k.charCodeAt(o.pos+2),t=n.exponent),s===p.equalsTo&&k.charCodeAt(o.pos+2)!==p.greaterThan&&(r++,t=n.assign),ne(t,r)}function ll(e){let t=k.charCodeAt(o.pos+1);if(t===e){k.charCodeAt(o.pos+2)===p.equalsTo?ne(n.assign,3):ne(e===p.verticalBar?n.logicalOR:n.logicalAND,2);return}if(e===p.verticalBar){if(t===p.greaterThan){ne(n.pipeline,2);return}else if(t===p.rightCurlyBrace&&Z){ne(n.braceBarR,2);return}}if(t===p.equalsTo){ne(n.assign,2);return}ne(e===p.verticalBar?n.bitwiseOR:n.bitwiseAND,1)}function ul(){k.charCodeAt(o.pos+1)===p.equalsTo?ne(n.assign,2):ne(n.bitwiseXOR,1)}function pl(e){let t=k.charCodeAt(o.pos+1);if(t===e){ne(n.preIncDec,2);return}t===p.equalsTo?ne(n.assign,2):e===p.plusSign?ne(n.plus,1):ne(n.minus,1)}function fl(){let e=k.charCodeAt(o.pos+1);if(e===p.lessThan){if(k.charCodeAt(o.pos+2)===p.equalsTo){ne(n.assign,3);return}o.isType?ne(n.lessThan,1):ne(n.bitShiftL,2);return}e===p.equalsTo?ne(n.relationalOrEqual,2):ne(n.lessThan,1)}function la(){if(o.isType){ne(n.greaterThan,1);return}let e=k.charCodeAt(o.pos+1);if(e===p.greaterThan){let t=k.charCodeAt(o.pos+2)===p.greaterThan?3:2;if(k.charCodeAt(o.pos+t)===p.equalsTo){ne(n.assign,t+1);return}ne(n.bitShiftR,t);return}e===p.equalsTo?ne(n.relationalOrEqual,2):ne(n.greaterThan,1)}function Vn(){o.type===n.greaterThan&&(o.pos-=1,la())}function hl(e){let t=k.charCodeAt(o.pos+1);if(t===p.equalsTo){ne(n.equality,k.charCodeAt(o.pos+2)===p.equalsTo?3:2);return}if(e===p.equalsTo&&t===p.greaterThan){o.pos+=2,q(n.arrow);return}ne(e===p.equalsTo?n.eq:n.bang,1)}function gl(){let e=k.charCodeAt(o.pos+1),t=k.charCodeAt(o.pos+2);e===p.questionMark&&!(Z&&o.isType)?t===p.equalsTo?ne(n.assign,3):ne(n.nullishCoalescing,2):e===p.dot&&!(t>=p.digit0&&t<=p.digit9)?(o.pos+=2,q(n.questionDot)):(++o.pos,q(n.question))}function lo(e){switch(e){case p.numberSign:++o.pos,q(n.hash);return;case p.dot:al();return;case p.leftParenthesis:++o.pos,q(n.parenL);return;case p.rightParenthesis:++o.pos,q(n.parenR);return;case p.semicolon:++o.pos,q(n.semi);return;case p.comma:++o.pos,q(n.comma);return;case p.leftSquareBracket:++o.pos,q(n.bracketL);return;case p.rightSquareBracket:++o.pos,q(n.bracketR);return;case p.leftCurlyBrace:Z&&k.charCodeAt(o.pos+1)===p.verticalBar?ne(n.braceBarL,2):(++o.pos,q(n.braceL));return;case p.rightCurlyBrace:++o.pos,q(n.braceR);return;case p.colon:k.charCodeAt(o.pos+1)===p.colon?ne(n.doubleColon,2):(++o.pos,q(n.colon));return;case p.questionMark:gl();return;case p.atSign:++o.pos,q(n.at);return;case p.graveAccent:++o.pos,q(n.backQuote);return;case p.digit0:{let t=k.charCodeAt(o.pos+1);if(t===p.lowercaseX||t===p.uppercaseX||t===p.lowercaseO||t===p.uppercaseO||t===p.lowercaseB||t===p.uppercaseB){ml();return}}case p.digit1:case p.digit2:case p.digit3:case p.digit4:case p.digit5:case p.digit6:case p.digit7:case p.digit8:case p.digit9:ua(!1);return;case p.quotationMark:case p.apostrophe:El(e);return;case p.slash:Al();return;case p.percentSign:case p.asterisk:cl(e);return;case p.verticalBar:case p.ampersand:ll(e);return;case p.caret:ul();return;case p.plusSign:case p.dash:pl(e);return;case p.lessThan:fl();return;case p.greaterThan:la();return;case p.equalsTo:case p.exclamationMark:hl(e);return;case p.tilde:ne(n.tilde,1);return;default:break}O(`Unexpected character '${String.fromCharCode(e)}'`,o.pos)}function ne(e,t){o.pos+=t,q(e)}function dl(){let e=o.pos,t=!1,r=!1;for(;;){if(o.pos>=k.length){O("Unterminated regular expression",e);return}let s=k.charCodeAt(o.pos);if(t)t=!1;else{if(s===p.leftSquareBracket)r=!0;else if(s===p.rightSquareBracket&&r)r=!1;else if(s===p.slash&&!r)break;t=s===p.backslash}++o.pos}++o.pos,Il(),q(n.regexp)}function ro(){for(;;){let e=k.charCodeAt(o.pos);if(e>=p.digit0&&e<=p.digit9||e===p.underscore)o.pos++;else break}}function ml(){for(o.pos+=2;;){let t=k.charCodeAt(o.pos);if(t>=p.digit0&&t<=p.digit9||t>=p.lowercaseA&&t<=p.lowercaseF||t>=p.uppercaseA&&t<=p.uppercaseF||t===p.underscore)o.pos++;else break}k.charCodeAt(o.pos)===p.lowercaseN?(++o.pos,q(n.bigint)):q(n.num)}function ua(e){let t=!1,r=!1;e||ro();let s=k.charCodeAt(o.pos);if(s===p.dot&&(++o.pos,ro(),s=k.charCodeAt(o.pos)),(s===p.uppercaseE||s===p.lowercaseE)&&(s=k.charCodeAt(++o.pos),(s===p.plusSign||s===p.dash)&&++o.pos,ro(),s=k.charCodeAt(o.pos)),s===p.lowercaseN?(++o.pos,t=!0):s===p.lowercaseM&&(++o.pos,r=!0),t){q(n.bigint);return}if(r){q(n.decimal);return}q(n.num)}function El(e){for(o.pos++;;){if(o.pos>=k.length){O("Unterminated string constant");return}let t=k.charCodeAt(o.pos);if(t===p.backslash)o.pos++;else if(t===e)break;o.pos++}o.pos++,q(n.string)}function Bl(){for(;;){if(o.pos>=k.length){O("Unterminated template");return}let e=k.charCodeAt(o.pos);if(e===p.graveAccent||e===p.dollarSign&&k.charCodeAt(o.pos+1)===p.leftCurlyBrace){if(o.pos===o.start&&c(n.template))if(e===p.dollarSign){o.pos+=2,q(n.dollarBraceL);return}else{++o.pos,q(n.backQuote);return}q(n.template);return}e===p.backslash&&o.pos++,o.pos++}}function Il(){for(;o.pos<k.length;){let e=k.charCodeAt(o.pos);if(Ne[e])o.pos++;else if(e===p.backslash){if(o.pos+=2,k.charCodeAt(o.pos)===p.leftCurlyBrace){for(;o.pos<k.length&&k.charCodeAt(o.pos)!==p.rightCurlyBrace;)o.pos++;o.pos++}}else break}}function Ze(e,t=e.currentIndex()){let r=t+1;if(Zn(e,r)){let s=e.identifierNameAtIndex(t);return{isType:!1,leftName:s,rightName:s,endIndex:r}}if(r++,Zn(e,r))return{isType:!0,leftName:null,rightName:null,endIndex:r};if(r++,Zn(e,r))return{isType:!1,leftName:e.identifierNameAtIndex(t),rightName:e.identifierNameAtIndex(t+2),endIndex:r};if(r++,Zn(e,r))return{isType:!0,leftName:null,rightName:null,endIndex:r};throw new Error(`Unexpected import/export specifier at ${t}`)}function Zn(e,t){let r=e.tokens[t];return r.type===n.braceR||r.type===n.comma}var pa=new Map([["quot",'"'],["amp","&"],["apos","'"],["lt","<"],["gt",">"],["nbsp","\xA0"],["iexcl","\xA1"],["cent","\xA2"],["pound","\xA3"],["curren","\xA4"],["yen","\xA5"],["brvbar","\xA6"],["sect","\xA7"],["uml","\xA8"],["copy","\xA9"],["ordf","\xAA"],["laquo","\xAB"],["not","\xAC"],["shy","\xAD"],["reg","\xAE"],["macr","\xAF"],["deg","\xB0"],["plusmn","\xB1"],["sup2","\xB2"],["sup3","\xB3"],["acute","\xB4"],["micro","\xB5"],["para","\xB6"],["middot","\xB7"],["cedil","\xB8"],["sup1","\xB9"],["ordm","\xBA"],["raquo","\xBB"],["frac14","\xBC"],["frac12","\xBD"],["frac34","\xBE"],["iquest","\xBF"],["Agrave","\xC0"],["Aacute","\xC1"],["Acirc","\xC2"],["Atilde","\xC3"],["Auml","\xC4"],["Aring","\xC5"],["AElig","\xC6"],["Ccedil","\xC7"],["Egrave","\xC8"],["Eacute","\xC9"],["Ecirc","\xCA"],["Euml","\xCB"],["Igrave","\xCC"],["Iacute","\xCD"],["Icirc","\xCE"],["Iuml","\xCF"],["ETH","\xD0"],["Ntilde","\xD1"],["Ograve","\xD2"],["Oacute","\xD3"],["Ocirc","\xD4"],["Otilde","\xD5"],["Ouml","\xD6"],["times","\xD7"],["Oslash","\xD8"],["Ugrave","\xD9"],["Uacute","\xDA"],["Ucirc","\xDB"],["Uuml","\xDC"],["Yacute","\xDD"],["THORN","\xDE"],["szlig","\xDF"],["agrave","\xE0"],["aacute","\xE1"],["acirc","\xE2"],["atilde","\xE3"],["auml","\xE4"],["aring","\xE5"],["aelig","\xE6"],["ccedil","\xE7"],["egrave","\xE8"],["eacute","\xE9"],["ecirc","\xEA"],["euml","\xEB"],["igrave","\xEC"],["iacute","\xED"],["icirc","\xEE"],["iuml","\xEF"],["eth","\xF0"],["ntilde","\xF1"],["ograve","\xF2"],["oacute","\xF3"],["ocirc","\xF4"],["otilde","\xF5"],["ouml","\xF6"],["divide","\xF7"],["oslash","\xF8"],["ugrave","\xF9"],["uacute","\xFA"],["ucirc","\xFB"],["uuml","\xFC"],["yacute","\xFD"],["thorn","\xFE"],["yuml","\xFF"],["OElig","\u0152"],["oelig","\u0153"],["Scaron","\u0160"],["scaron","\u0161"],["Yuml","\u0178"],["fnof","\u0192"],["circ","\u02C6"],["tilde","\u02DC"],["Alpha","\u0391"],["Beta","\u0392"],["Gamma","\u0393"],["Delta","\u0394"],["Epsilon","\u0395"],["Zeta","\u0396"],["Eta","\u0397"],["Theta","\u0398"],["Iota","\u0399"],["Kappa","\u039A"],["Lambda","\u039B"],["Mu","\u039C"],["Nu","\u039D"],["Xi","\u039E"],["Omicron","\u039F"],["Pi","\u03A0"],["Rho","\u03A1"],["Sigma","\u03A3"],["Tau","\u03A4"],["Upsilon","\u03A5"],["Phi","\u03A6"],["Chi","\u03A7"],["Psi","\u03A8"],["Omega","\u03A9"],["alpha","\u03B1"],["beta","\u03B2"],["gamma","\u03B3"],["delta","\u03B4"],["epsilon","\u03B5"],["zeta","\u03B6"],["eta","\u03B7"],["theta","\u03B8"],["iota","\u03B9"],["kappa","\u03BA"],["lambda","\u03BB"],["mu","\u03BC"],["nu","\u03BD"],["xi","\u03BE"],["omicron","\u03BF"],["pi","\u03C0"],["rho","\u03C1"],["sigmaf","\u03C2"],["sigma","\u03C3"],["tau","\u03C4"],["upsilon","\u03C5"],["phi","\u03C6"],["chi","\u03C7"],["psi","\u03C8"],["omega","\u03C9"],["thetasym","\u03D1"],["upsih","\u03D2"],["piv","\u03D6"],["ensp","\u2002"],["emsp","\u2003"],["thinsp","\u2009"],["zwnj","\u200C"],["zwj","\u200D"],["lrm","\u200E"],["rlm","\u200F"],["ndash","\u2013"],["mdash","\u2014"],["lsquo","\u2018"],["rsquo","\u2019"],["sbquo","\u201A"],["ldquo","\u201C"],["rdquo","\u201D"],["bdquo","\u201E"],["dagger","\u2020"],["Dagger","\u2021"],["bull","\u2022"],["hellip","\u2026"],["permil","\u2030"],["prime","\u2032"],["Prime","\u2033"],["lsaquo","\u2039"],["rsaquo","\u203A"],["oline","\u203E"],["frasl","\u2044"],["euro","\u20AC"],["image","\u2111"],["weierp","\u2118"],["real","\u211C"],["trade","\u2122"],["alefsym","\u2135"],["larr","\u2190"],["uarr","\u2191"],["rarr","\u2192"],["darr","\u2193"],["harr","\u2194"],["crarr","\u21B5"],["lArr","\u21D0"],["uArr","\u21D1"],["rArr","\u21D2"],["dArr","\u21D3"],["hArr","\u21D4"],["forall","\u2200"],["part","\u2202"],["exist","\u2203"],["empty","\u2205"],["nabla","\u2207"],["isin","\u2208"],["notin","\u2209"],["ni","\u220B"],["prod","\u220F"],["sum","\u2211"],["minus","\u2212"],["lowast","\u2217"],["radic","\u221A"],["prop","\u221D"],["infin","\u221E"],["ang","\u2220"],["and","\u2227"],["or","\u2228"],["cap","\u2229"],["cup","\u222A"],["int","\u222B"],["there4","\u2234"],["sim","\u223C"],["cong","\u2245"],["asymp","\u2248"],["ne","\u2260"],["equiv","\u2261"],["le","\u2264"],["ge","\u2265"],["sub","\u2282"],["sup","\u2283"],["nsub","\u2284"],["sube","\u2286"],["supe","\u2287"],["oplus","\u2295"],["otimes","\u2297"],["perp","\u22A5"],["sdot","\u22C5"],["lceil","\u2308"],["rceil","\u2309"],["lfloor","\u230A"],["rfloor","\u230B"],["lang","\u2329"],["rang","\u232A"],["loz","\u25CA"],["spades","\u2660"],["clubs","\u2663"],["hearts","\u2665"],["diams","\u2666"]]);function rn(e){let[t,r]=fa(e.jsxPragma||"React.createElement"),[s,i]=fa(e.jsxFragmentPragma||"React.Fragment");return{base:t,suffix:r,fragmentBase:s,fragmentSuffix:i}}function fa(e){let t=e.indexOf(".");return t===-1&&(t=e.length),[e.slice(0,t),e.slice(t)]}var ue=class{getPrefixCode(){return""}getHoistedCode(){return""}getSuffixCode(){return""}};var sn=class e extends ue{__init(){this.lastLineNumber=1}__init2(){this.lastIndex=0}__init3(){this.filenameVarName=null}__init4(){this.esmAutomaticImportNameResolutions={}}__init5(){this.cjsAutomaticModuleNameResolutions={}}constructor(t,r,s,i,a){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.nameManager=i,this.options=a,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this),this.jsxPragmaInfo=rn(a),this.isAutomaticRuntime=a.jsxRuntime==="automatic",this.jsxImportSource=a.jsxImportSource||"react"}process(){return this.tokens.matches1(n.jsxTagStart)?(this.processJSXTag(),!0):!1}getPrefixCode(){let t="";if(this.filenameVarName&&(t+=`const ${this.filenameVarName} = ${JSON.stringify(this.options.filePath||"")};`),this.isAutomaticRuntime)if(this.importProcessor)for(let[r,s]of Object.entries(this.cjsAutomaticModuleNameResolutions))t+=`var ${s} = require("${r}");`;else{let{createElement:r,...s}=this.esmAutomaticImportNameResolutions;r&&(t+=`import {createElement as ${r}} from "${this.jsxImportSource}";`);let i=Object.entries(s).map(([a,A])=>`${a} as ${A}`).join(", ");if(i){let a=this.jsxImportSource+(this.options.production?"/jsx-runtime":"/jsx-dev-runtime");t+=`import {${i}} from "${a}";`}}return t}processJSXTag(){let{jsxRole:t,start:r}=this.tokens.currentToken(),s=this.options.production?null:this.getElementLocationCode(r);this.isAutomaticRuntime&&t!==Oe.KeyAfterPropSpread?this.transformTagToJSXFunc(s,t):this.transformTagToCreateElement(s)}getElementLocationCode(t){return`lineNumber: ${this.getLineNumberForIndex(t)}`}getLineNumberForIndex(t){let r=this.tokens.code;for(;this.lastIndex<t&&this.lastIndex<r.length;)r[this.lastIndex]===`
`&&this.lastLineNumber++,this.lastIndex++;return this.lastLineNumber}transformTagToJSXFunc(t,r){let s=r===Oe.StaticChildren;this.tokens.replaceToken(this.getJSXFuncInvocationCode(s));let i=null;if(this.tokens.matches1(n.jsxTagEnd))this.tokens.replaceToken(`${this.getFragmentCode()}, {`),this.processAutomaticChildrenAndEndProps(r);else{if(this.processTagIntro(),this.tokens.appendCode(", {"),i=this.processProps(!0),this.tokens.matches2(n.slash,n.jsxTagEnd))this.tokens.appendCode("}");else if(this.tokens.matches1(n.jsxTagEnd))this.tokens.removeToken(),this.processAutomaticChildrenAndEndProps(r);else throw new Error("Expected either /> or > at the end of the tag.");i&&this.tokens.appendCode(`, ${i}`)}for(this.options.production||(i===null&&this.tokens.appendCode(", void 0"),this.tokens.appendCode(`, ${s}, ${this.getDevSource(t)}, this`)),this.tokens.removeInitialToken();!this.tokens.matches1(n.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(")")}transformTagToCreateElement(t){if(this.tokens.replaceToken(this.getCreateElementInvocationCode()),this.tokens.matches1(n.jsxTagEnd))this.tokens.replaceToken(`${this.getFragmentCode()}, null`),this.processChildren(!0);else if(this.processTagIntro(),this.processPropsObjectWithDevInfo(t),!this.tokens.matches2(n.slash,n.jsxTagEnd))if(this.tokens.matches1(n.jsxTagEnd))this.tokens.removeToken(),this.processChildren(!0);else throw new Error("Expected either /> or > at the end of the tag.");for(this.tokens.removeInitialToken();!this.tokens.matches1(n.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(")")}getJSXFuncInvocationCode(t){return this.options.production?t?this.claimAutoImportedFuncInvocation("jsxs","/jsx-runtime"):this.claimAutoImportedFuncInvocation("jsx","/jsx-runtime"):this.claimAutoImportedFuncInvocation("jsxDEV","/jsx-dev-runtime")}getCreateElementInvocationCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedFuncInvocation("createElement","");{let{jsxPragmaInfo:t}=this;return`${this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.base)||t.base}${t.suffix}(`}}getFragmentCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedName("Fragment",this.options.production?"/jsx-runtime":"/jsx-dev-runtime");{let{jsxPragmaInfo:t}=this;return(this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.fragmentBase)||t.fragmentBase)+t.fragmentSuffix}}claimAutoImportedFuncInvocation(t,r){let s=this.claimAutoImportedName(t,r);return this.importProcessor?`${s}.call(void 0, `:`${s}(`}claimAutoImportedName(t,r){if(this.importProcessor){let s=this.jsxImportSource+r;return this.cjsAutomaticModuleNameResolutions[s]||(this.cjsAutomaticModuleNameResolutions[s]=this.importProcessor.getFreeIdentifierForPath(s)),`${this.cjsAutomaticModuleNameResolutions[s]}.${t}`}else return this.esmAutomaticImportNameResolutions[t]||(this.esmAutomaticImportNameResolutions[t]=this.nameManager.claimFreeName(`_${t}`)),this.esmAutomaticImportNameResolutions[t]}processTagIntro(){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].isType||!this.tokens.matches2AtIndex(t-1,n.jsxName,n.jsxName)&&!this.tokens.matches2AtIndex(t-1,n.greaterThan,n.jsxName)&&!this.tokens.matches1AtIndex(t,n.braceL)&&!this.tokens.matches1AtIndex(t,n.jsxTagEnd)&&!this.tokens.matches2AtIndex(t,n.slash,n.jsxTagEnd);)t++;if(t===this.tokens.currentIndex()+1){let r=this.tokens.identifierName();uo(r)&&this.tokens.replaceToken(`'${r}'`)}for(;this.tokens.currentIndex()<t;)this.rootTransformer.processToken()}processPropsObjectWithDevInfo(t){let r=this.options.production?"":`__self: this, __source: ${this.getDevSource(t)}`;if(!this.tokens.matches1(n.jsxName)&&!this.tokens.matches1(n.braceL)){r?this.tokens.appendCode(`, {${r}}`):this.tokens.appendCode(", null");return}this.tokens.appendCode(", {"),this.processProps(!1),r?this.tokens.appendCode(` ${r}}`):this.tokens.appendCode("}")}processProps(t){let r=null;for(;;){if(this.tokens.matches2(n.jsxName,n.eq)){let s=this.tokens.identifierName();if(t&&s==="key"){r!==null&&this.tokens.appendCode(r.replace(/[^\n]/g,"")),this.tokens.removeToken(),this.tokens.removeToken();let i=this.tokens.snapshot();this.processPropValue(),r=this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(i);continue}else this.processPropName(s),this.tokens.replaceToken(": "),this.processPropValue()}else if(this.tokens.matches1(n.jsxName)){let s=this.tokens.identifierName();this.processPropName(s),this.tokens.appendCode(": true")}else if(this.tokens.matches1(n.braceL))this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("");else break;this.tokens.appendCode(",")}return r}processPropName(t){t.includes("-")?this.tokens.replaceToken(`'${t}'`):this.tokens.copyToken()}processPropValue(){this.tokens.matches1(n.braceL)?(this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("")):this.tokens.matches1(n.jsxTagStart)?this.processJSXTag():this.processStringPropValue()}processStringPropValue(){let t=this.tokens.currentToken(),r=this.tokens.code.slice(t.start+1,t.end-1),s=ha(r),i=Cl(r);this.tokens.replaceToken(i+s)}processAutomaticChildrenAndEndProps(t){t===Oe.StaticChildren?(this.tokens.appendCode(" children: ["),this.processChildren(!1),this.tokens.appendCode("]}")):(t===Oe.OneChild&&this.tokens.appendCode(" children: "),this.processChildren(!1),this.tokens.appendCode("}"))}processChildren(t){let r=t;for(;;){if(this.tokens.matches2(n.jsxTagStart,n.slash))return;let s=!1;if(this.tokens.matches1(n.braceL))this.tokens.matches2(n.braceL,n.braceR)?(this.tokens.replaceToken(""),this.tokens.replaceToken("")):(this.tokens.replaceToken(r?", ":""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken(""),s=!0);else if(this.tokens.matches1(n.jsxTagStart))this.tokens.appendCode(r?", ":""),this.processJSXTag(),s=!0;else if(this.tokens.matches1(n.jsxText)||this.tokens.matches1(n.jsxEmptyText))s=this.processChildTextElement(r);else throw new Error("Unexpected token when processing JSX children.");s&&(r=!0)}}processChildTextElement(t){let r=this.tokens.currentToken(),s=this.tokens.code.slice(r.start,r.end),i=ha(s),a=Ql(s);return a==='""'?(this.tokens.replaceToken(i),!1):(this.tokens.replaceToken(`${t?", ":""}${a}${i}`),!0)}getDevSource(t){return`{fileName: ${this.getFilenameVarName()}, ${t}}`}getFilenameVarName(){return this.filenameVarName||(this.filenameVarName=this.nameManager.claimFreeName("_jsxFileName")),this.filenameVarName}};function uo(e){let t=e.charCodeAt(0);return t>=p.lowercaseA&&t<=p.lowercaseZ}function Ql(e){let t="",r="",s=!1,i=!1;for(let a=0;a<e.length;a++){let A=e[a];if(A===" "||A==="	"||A==="\r")s||(r+=A);else if(A===`
`)r="",s=!0;else{if(i&&s&&(t+=" "),t+=r,r="",A==="&"){let{entity:u,newI:g}=ga(e,a+1);a=g-1,t+=u}else t+=A;i=!0,s=!1}}return s||(t+=r),JSON.stringify(t)}function ha(e){let t=0,r=0;for(let s of e)s===`
`?(t++,r=0):s===" "&&r++;return`
`.repeat(t)+" ".repeat(r)}function Cl(e){let t="";for(let r=0;r<e.length;r++){let s=e[r];if(s===`
`)if(/\s/.test(e[r+1]))for(t+=" ";r<e.length&&/\s/.test(e[r+1]);)r++;else t+=`
`;else if(s==="&"){let{entity:i,newI:a}=ga(e,r+1);t+=i,r=a-1}else t+=s}return JSON.stringify(t)}function ga(e,t){let r="",s=0,i,a=t;if(e[a]==="#"){let A=10;a++;let u;if(e[a]==="x")for(A=16,a++,u=a;a<e.length&&kl(e.charCodeAt(a));)a++;else for(u=a;a<e.length&&wl(e.charCodeAt(a));)a++;if(e[a]===";"){let g=e.slice(u,a);g&&(a++,i=String.fromCodePoint(parseInt(g,A)))}}else for(;a<e.length&&s++<10;){let A=e[a];if(a++,A===";"){i=pa.get(r);break}r+=A}return i?{entity:i,newI:a}:{entity:"&",newI:t}}function wl(e){return e>=p.digit0&&e<=p.digit9}function kl(e){return e>=p.digit0&&e<=p.digit9||e>=p.lowercaseA&&e<=p.lowercaseF||e>=p.uppercaseA&&e<=p.uppercaseF}function Xn(e,t){let r=rn(t),s=new Set;for(let i=0;i<e.tokens.length;i++){let a=e.tokens[i];if(a.type===n.name&&!a.isType&&(a.identifierRole===R.Access||a.identifierRole===R.ObjectShorthand||a.identifierRole===R.ExportAccess)&&!a.shadowsGlobal&&s.add(e.identifierNameForToken(a)),a.type===n.jsxTagStart&&s.add(r.base),a.type===n.jsxTagStart&&i+1<e.tokens.length&&e.tokens[i+1].type===n.jsxTagEnd&&(s.add(r.base),s.add(r.fragmentBase)),a.type===n.jsxName&&a.identifierRole===R.Access){let A=e.identifierNameForToken(a);(!uo(A)||e.tokens[i+1].type===n.dot)&&s.add(e.identifierNameForToken(a))}}return s}var on=class e{__init(){this.nonTypeIdentifiers=new Set}__init2(){this.importInfoByPath=new Map}__init3(){this.importsToReplace=new Map}__init4(){this.identifierReplacements=new Map}__init5(){this.exportBindingsByLocalName=new Map}constructor(t,r,s,i,a,A,u){this.nameManager=t,this.tokens=r,this.enableLegacyTypeScriptModuleInterop=s,this.options=i,this.isTypeScriptTransformEnabled=a,this.keepUnusedImports=A,this.helperManager=u,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this)}preprocessTokens(){for(let t=0;t<this.tokens.tokens.length;t++)this.tokens.matches1AtIndex(t,n._import)&&!this.tokens.matches3AtIndex(t,n._import,n.name,n.eq)&&this.preprocessImportAtIndex(t),this.tokens.matches1AtIndex(t,n._export)&&!this.tokens.matches2AtIndex(t,n._export,n.eq)&&this.preprocessExportAtIndex(t);this.generateImportReplacements()}pruneTypeOnlyImports(){this.nonTypeIdentifiers=Xn(this.tokens,this.options);for(let[t,r]of this.importInfoByPath.entries()){if(r.hasBareImport||r.hasStarExport||r.exportStarNames.length>0||r.namedExports.length>0)continue;[...r.defaultNames,...r.wildcardNames,...r.namedImports.map(({localName:i})=>i)].every(i=>this.shouldAutomaticallyElideImportedName(i))&&this.importsToReplace.set(t,"")}}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}generateImportReplacements(){for(let[t,r]of this.importInfoByPath.entries()){let{defaultNames:s,wildcardNames:i,namedImports:a,namedExports:A,exportStarNames:u,hasStarExport:g}=r;if(s.length===0&&i.length===0&&a.length===0&&A.length===0&&u.length===0&&!g){this.importsToReplace.set(t,`require('${t}');`);continue}let h=this.getFreeIdentifierForPath(t),f;this.enableLegacyTypeScriptModuleInterop?f=h:f=i.length>0?i[0]:this.getFreeIdentifierForPath(t);let Q=`var ${h} = require('${t}');`;if(i.length>0)for(let C of i){let w=this.enableLegacyTypeScriptModuleInterop?h:`${this.helperManager.getHelperName("interopRequireWildcard")}(${h})`;Q+=` var ${C} = ${w};`}else u.length>0&&f!==h?Q+=` var ${f} = ${this.helperManager.getHelperName("interopRequireWildcard")}(${h});`:s.length>0&&f!==h&&(Q+=` var ${f} = ${this.helperManager.getHelperName("interopRequireDefault")}(${h});`);for(let{importedName:C,localName:w}of A)Q+=` ${this.helperManager.getHelperName("createNamedExportFrom")}(${h}, '${w}', '${C}');`;for(let C of u)Q+=` exports.${C} = ${f};`;g&&(Q+=` ${this.helperManager.getHelperName("createStarExport")}(${h});`),this.importsToReplace.set(t,Q);for(let C of s)this.identifierReplacements.set(C,`${f}.default`);for(let{importedName:C,localName:w}of a)this.identifierReplacements.set(w,`${h}.${C}`)}}getFreeIdentifierForPath(t){let r=t.split("/"),i=r[r.length-1].replace(/\W/g,"");return this.nameManager.claimFreeName(`_${i}`)}preprocessImportAtIndex(t){let r=[],s=[],i=[];if(t++,(this.tokens.matchesContextualAtIndex(t,l._type)||this.tokens.matches1AtIndex(t,n._typeof))&&!this.tokens.matches1AtIndex(t+1,n.comma)&&!this.tokens.matchesContextualAtIndex(t+1,l._from)||this.tokens.matches1AtIndex(t,n.parenL))return;if(this.tokens.matches1AtIndex(t,n.name)&&(r.push(this.tokens.identifierNameAtIndex(t)),t++,this.tokens.matches1AtIndex(t,n.comma)&&t++),this.tokens.matches1AtIndex(t,n.star)&&(t+=2,s.push(this.tokens.identifierNameAtIndex(t)),t++),this.tokens.matches1AtIndex(t,n.braceL)){let u=this.getNamedImports(t+1);t=u.newIndex;for(let g of u.namedImports)g.importedName==="default"?r.push(g.localName):i.push(g)}if(this.tokens.matchesContextualAtIndex(t,l._from)&&t++,!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of import statement.");let a=this.tokens.stringValueAtIndex(t),A=this.getImportInfo(a);A.defaultNames.push(...r),A.wildcardNames.push(...s),A.namedImports.push(...i),r.length===0&&s.length===0&&i.length===0&&(A.hasBareImport=!0)}preprocessExportAtIndex(t){if(this.tokens.matches2AtIndex(t,n._export,n._var)||this.tokens.matches2AtIndex(t,n._export,n._let)||this.tokens.matches2AtIndex(t,n._export,n._const))this.preprocessVarExportAtIndex(t);else if(this.tokens.matches2AtIndex(t,n._export,n._function)||this.tokens.matches2AtIndex(t,n._export,n._class)){let r=this.tokens.identifierNameAtIndex(t+2);this.addExportBinding(r,r)}else if(this.tokens.matches3AtIndex(t,n._export,n.name,n._function)){let r=this.tokens.identifierNameAtIndex(t+3);this.addExportBinding(r,r)}else this.tokens.matches2AtIndex(t,n._export,n.braceL)?this.preprocessNamedExportAtIndex(t):this.tokens.matches2AtIndex(t,n._export,n.star)&&this.preprocessExportStarAtIndex(t)}preprocessVarExportAtIndex(t){let r=0;for(let s=t+2;;s++)if(this.tokens.matches1AtIndex(s,n.braceL)||this.tokens.matches1AtIndex(s,n.dollarBraceL)||this.tokens.matches1AtIndex(s,n.bracketL))r++;else if(this.tokens.matches1AtIndex(s,n.braceR)||this.tokens.matches1AtIndex(s,n.bracketR))r--;else{if(r===0&&!this.tokens.matches1AtIndex(s,n.name))break;if(this.tokens.matches1AtIndex(1,n.eq)){let i=this.tokens.currentToken().rhsEndIndex;if(i==null)throw new Error("Expected = token with an end index.");s=i-1}else{let i=this.tokens.tokens[s];if(Kn(i)){let a=this.tokens.identifierNameAtIndex(s);this.identifierReplacements.set(a,`exports.${a}`)}}}}preprocessNamedExportAtIndex(t){t+=2;let{newIndex:r,namedImports:s}=this.getNamedImports(t);if(t=r,this.tokens.matchesContextualAtIndex(t,l._from))t++;else{for(let{importedName:A,localName:u}of s)this.addExportBinding(A,u);return}if(!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of import statement.");let i=this.tokens.stringValueAtIndex(t);this.getImportInfo(i).namedExports.push(...s)}preprocessExportStarAtIndex(t){let r=null;if(this.tokens.matches3AtIndex(t,n._export,n.star,n._as)?(t+=3,r=this.tokens.identifierNameAtIndex(t),t+=2):t+=3,!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of star export statement.");let s=this.tokens.stringValueAtIndex(t),i=this.getImportInfo(s);r!==null?i.exportStarNames.push(r):i.hasStarExport=!0}getNamedImports(t){let r=[];for(;;){if(this.tokens.matches1AtIndex(t,n.braceR)){t++;break}let s=Ze(this.tokens,t);if(t=s.endIndex,s.isType||r.push({importedName:s.leftName,localName:s.rightName}),this.tokens.matches2AtIndex(t,n.comma,n.braceR)){t+=2;break}else if(this.tokens.matches1AtIndex(t,n.braceR)){t++;break}else if(this.tokens.matches1AtIndex(t,n.comma))t++;else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.tokens[t])}`)}return{newIndex:t,namedImports:r}}getImportInfo(t){let r=this.importInfoByPath.get(t);if(r)return r;let s={defaultNames:[],wildcardNames:[],namedImports:[],namedExports:[],hasBareImport:!1,exportStarNames:[],hasStarExport:!1};return this.importInfoByPath.set(t,s),s}addExportBinding(t,r){this.exportBindingsByLocalName.has(t)||this.exportBindingsByLocalName.set(t,[]),this.exportBindingsByLocalName.get(t).push(r)}claimImportCode(t){let r=this.importsToReplace.get(t);return this.importsToReplace.set(t,""),r||""}getIdentifierReplacement(t){return this.identifierReplacements.get(t)||null}resolveExportBinding(t){let r=this.exportBindingsByLocalName.get(t);return!r||r.length===0?null:r.map(s=>`exports.${s}`).join(" = ")}getGlobalNames(){return new Set([...this.identifierReplacements.keys(),...this.exportBindingsByLocalName.keys()])}};var xl=44,yl=59,da="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ba=new Uint8Array(64),vl=new Uint8Array(128);for(let e=0;e<da.length;e++){let t=da.charCodeAt(e);Ba[e]=t,vl[t]=e}function an(e,t){do{let r=t&31;t>>>=5,t>0&&(r|=32),e.write(Ba[r])}while(t>0)}function An(e){return e<0?-e<<1|1:e<<1}var ma=1024*16,Ea=typeof TextDecoder<"u"?new TextDecoder:typeof Buffer<"u"?{decode(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString()}}:{decode(e){let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t}},Dl=class{constructor(){this.pos=0,this.out="",this.buffer=new Uint8Array(ma)}write(e){let{buffer:t}=this;t[this.pos++]=e,this.pos===ma&&(this.out+=Ea.decode(t),this.pos=0)}flush(){let{buffer:e,out:t,pos:r}=this;return r>0?t+Ea.decode(e.subarray(0,r)):t}};function po(e){let t=new Dl,r=0,s=0,i=0,a=0;for(let A=0;A<e.length;A++){let u=e[A];if(A>0&&t.write(yl),u.length===0)continue;let g=0;for(let h=0;h<u.length;h++){let f=u[h];h>0&&t.write(xl),an(t,An(f[0]-g)),g=f[0],f.length!==1&&(an(t,An(f[1]-r)),an(t,An(f[2]-s)),an(t,An(f[3]-i)),r=f[1],s=f[2],i=f[3],f.length!==4&&(an(t,An(f[4]-a)),a=f[4]))}}return t.flush()}var _l=On(Ia(),1);var go=class{constructor(){this._indexes={__proto__:null},this.array=[]}};function bl(e,t){return e._indexes[t]}function Qa(e,t){let r=bl(e,t);if(r!==void 0)return r;let{array:s,_indexes:i}=e,a=s.push(t);return i[t]=a-1}var Sl=0,Tl=1,Nl=2,Rl=3,Ll=4,wa=-1,ka=class{constructor({file:e,sourceRoot:t}={}){this._names=new go,this._sources=new go,this._sourcesContent=[],this._mappings=[],this.file=e,this.sourceRoot=t,this._ignoreList=new go}};var er=(e,t,r,s,i,a,A,u)=>Fl(!0,e,t,r,s,i,a,A,u);function Ml(e){let{_mappings:t,_sources:r,_sourcesContent:s,_names:i,_ignoreList:a}=e;return Ul(t),{version:3,file:e.file||void 0,names:i.array,sourceRoot:e.sourceRoot||void 0,sources:r.array,sourcesContent:s,mappings:t,ignoreList:a.array}}function xa(e){let t=Ml(e);return Object.assign({},t,{mappings:po(t.mappings)})}function Fl(e,t,r,s,i,a,A,u,g){let{_mappings:h,_sources:f,_sourcesContent:Q,_names:C}=t,w=Pl(h,r),x=Hl(w,s);if(!i)return e&&Gl(w,x)?void 0:Ca(w,x,[s]);let D=Qa(f,i),I=u?Qa(C,u):wa;if(D===Q.length&&(Q[D]=g??null),!(e&&Ol(w,x,D,a,A,I)))return Ca(w,x,u?[s,D,a,A,I]:[s,D,a,A])}function Pl(e,t){for(let r=e.length;r<=t;r++)e[r]=[];return e[t]}function Hl(e,t){let r=e.length;for(let s=r-1;s>=0;r=s--){let i=e[s];if(t>=i[Sl])break}return r}function Ca(e,t,r){for(let s=e.length;s>t;s--)e[s]=e[s-1];e[t]=r}function Ul(e){let{length:t}=e,r=t;for(let s=r-1;s>=0&&!(e[s].length>0);r=s,s--);r<t&&(e.length=r)}function Gl(e,t){return t===0?!0:e[t-1].length===1}function Ol(e,t,r,s,i,a){if(t===0)return!1;let A=e[t-1];return A.length===1?!1:r===A[Tl]&&s===A[Nl]&&i===A[Rl]&&a===(A.length===5?A[Ll]:wa)}function mo({code:e,mappings:t},r,s,i,a){let A=Jl(i,a),u=new ka({file:s.compiledFilename}),g=0,h=t[0];for(;h===void 0&&g<t.length-1;)g++,h=t[g];let f=0,Q=0;h!==Q&&er(u,f,0,r,f,0);for(let D=0;D<e.length;D++){if(D===h){let I=h-Q,y=A[g];for(er(u,f,I,r,f,y);(h===D||h===void 0)&&g<t.length-1;)g++,h=t[g]}e.charCodeAt(D)===p.lineFeed&&(f++,Q=D+1,h!==Q&&er(u,f,0,r,f,0))}let{sourceRoot:C,sourcesContent:w,...x}=xa(u);return x}function Jl(e,t){let r=new Array(t.length),s=0,i=t[s].start,a=0;for(let A=0;A<e.length;A++)A===i&&(r[s]=i-a,s++,i=t[s].start),e.charCodeAt(A)===p.lineFeed&&(a=A+1);return r}var jl={require:`
    import {createRequire as CREATE_REQUIRE_NAME} from "module";
    const require = CREATE_REQUIRE_NAME(import.meta.url);
  `,interopRequireWildcard:`
    function interopRequireWildcard(obj) {
      if (obj && obj.__esModule) {
        return obj;
      } else {
        var newObj = {};
        if (obj != null) {
          for (var key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
              newObj[key] = obj[key];
            }
          }
        }
        newObj.default = obj;
        return newObj;
      }
    }
  `,interopRequireDefault:`
    function interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
  `,createNamedExportFrom:`
    function createNamedExportFrom(obj, localName, importedName) {
      Object.defineProperty(exports, localName, {enumerable: true, configurable: true, get: () => obj[importedName]});
    }
  `,createStarExport:`
    function createStarExport(obj) {
      Object.keys(obj)
        .filter((key) => key !== "default" && key !== "__esModule")
        .forEach((key) => {
          if (exports.hasOwnProperty(key)) {
            return;
          }
          Object.defineProperty(exports, key, {enumerable: true, configurable: true, get: () => obj[key]});
        });
    }
  `,nullishCoalesce:`
    function nullishCoalesce(lhs, rhsFn) {
      if (lhs != null) {
        return lhs;
      } else {
        return rhsFn();
      }
    }
  `,asyncNullishCoalesce:`
    async function asyncNullishCoalesce(lhs, rhsFn) {
      if (lhs != null) {
        return lhs;
      } else {
        return await rhsFn();
      }
    }
  `,optionalChain:`
    function optionalChain(ops) {
      let lastAccessLHS = undefined;
      let value = ops[0];
      let i = 1;
      while (i < ops.length) {
        const op = ops[i];
        const fn = ops[i + 1];
        i += 2;
        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {
          return undefined;
        }
        if (op === 'access' || op === 'optionalAccess') {
          lastAccessLHS = value;
          value = fn(value);
        } else if (op === 'call' || op === 'optionalCall') {
          value = fn((...args) => value.call(lastAccessLHS, ...args));
          lastAccessLHS = undefined;
        }
      }
      return value;
    }
  `,asyncOptionalChain:`
    async function asyncOptionalChain(ops) {
      let lastAccessLHS = undefined;
      let value = ops[0];
      let i = 1;
      while (i < ops.length) {
        const op = ops[i];
        const fn = ops[i + 1];
        i += 2;
        if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) {
          return undefined;
        }
        if (op === 'access' || op === 'optionalAccess') {
          lastAccessLHS = value;
          value = await fn(value);
        } else if (op === 'call' || op === 'optionalCall') {
          value = await fn((...args) => value.call(lastAccessLHS, ...args));
          lastAccessLHS = undefined;
        }
      }
      return value;
    }
  `,optionalChainDelete:`
    function optionalChainDelete(ops) {
      const result = OPTIONAL_CHAIN_NAME(ops);
      return result == null ? true : result;
    }
  `,asyncOptionalChainDelete:`
    async function asyncOptionalChainDelete(ops) {
      const result = await ASYNC_OPTIONAL_CHAIN_NAME(ops);
      return result == null ? true : result;
    }
  `},tr=class e{__init(){this.helperNames={}}__init2(){this.createRequireName=null}constructor(t){this.nameManager=t,e.prototype.__init.call(this),e.prototype.__init2.call(this)}getHelperName(t){let r=this.helperNames[t];return r||(r=this.nameManager.claimFreeName(`_${t}`),this.helperNames[t]=r,r)}emitHelpers(){let t="";this.helperNames.optionalChainDelete&&this.getHelperName("optionalChain"),this.helperNames.asyncOptionalChainDelete&&this.getHelperName("asyncOptionalChain");for(let[r,s]of Object.entries(jl)){let i=this.helperNames[r],a=s;r==="optionalChainDelete"?a=a.replace("OPTIONAL_CHAIN_NAME",this.helperNames.optionalChain):r==="asyncOptionalChainDelete"?a=a.replace("ASYNC_OPTIONAL_CHAIN_NAME",this.helperNames.asyncOptionalChain):r==="require"&&(this.createRequireName===null&&(this.createRequireName=this.nameManager.claimFreeName("_createRequire")),a=a.replace(/CREATE_REQUIRE_NAME/g,this.createRequireName)),i&&(t+=" ",t+=a.replace(r,i).replace(/\s+/g," ").trim())}return t}};function nr(e,t,r){ql(e,r)&&Yl(e,t,r)}function ql(e,t){for(let r of e.tokens)if(r.type===n.name&&!r.isType&&oa(r)&&t.has(e.identifierNameForToken(r)))return!0;return!1}function Yl(e,t,r){let s=[],i=t.length-1;for(let a=e.tokens.length-1;;a--){for(;s.length>0&&s[s.length-1].startTokenIndex===a+1;)s.pop();for(;i>=0&&t[i].endTokenIndex===a+1;)s.push(t[i]),i--;if(a<0)break;let A=e.tokens[a],u=e.identifierNameForToken(A);if(s.length>1&&!A.isType&&A.type===n.name&&r.has(u)){if(ia(A))ya(s[s.length-1],e,u);else if(aa(A)){let g=s.length-1;for(;g>0&&!s[g].isFunctionScope;)g--;if(g<0)throw new Error("Did not find parent function scope.");ya(s[g],e,u)}}}if(s.length>0)throw new Error("Expected empty scope stack after processing file.")}function ya(e,t,r){for(let s=e.startTokenIndex;s<e.endTokenIndex;s++){let i=t.tokens[s];(i.type===n.name||i.type===n.jsxName)&&t.identifierNameForToken(i)===r&&(i.shadowsGlobal=!0)}}function Eo(e,t){let r=[];for(let s of t)s.type===n.name&&r.push(e.slice(s.start,s.end));return r}var cn=class e{__init(){this.usedNames=new Set}constructor(t,r){e.prototype.__init.call(this),this.usedNames=new Set(Eo(t,r))}claimFreeName(t){let r=this.findFreeName(t);return this.usedNames.add(r),r}findFreeName(t){if(!this.usedNames.has(t))return t;let r=2;for(;this.usedNames.has(t+String(r));)r++;return t+String(r)}};var ja=On(vo());var re=On(vo()),hu=re.union(re.lit("jsx"),re.lit("typescript"),re.lit("flow"),re.lit("imports"),re.lit("react-hot-loader"),re.lit("jest")),gu=re.iface([],{compiledFilename:"string"}),du=re.iface([],{transforms:re.array("Transform"),disableESTransforms:re.opt("boolean"),jsxRuntime:re.opt(re.union(re.lit("classic"),re.lit("automatic"),re.lit("preserve"))),production:re.opt("boolean"),jsxImportSource:re.opt("string"),jsxPragma:re.opt("string"),jsxFragmentPragma:re.opt("string"),keepUnusedImports:re.opt("boolean"),preserveDynamicImport:re.opt("boolean"),injectCreateRequireForImportRequire:re.opt("boolean"),enableLegacyTypeScriptModuleInterop:re.opt("boolean"),enableLegacyBabel5ModuleInterop:re.opt("boolean"),sourceMapOptions:re.opt("SourceMapOptions"),filePath:re.opt("string")}),mu={Transform:hu,SourceMapOptions:gu,Options:du},Ja=mu;var{Options:Eu}=(0,ja.createCheckers)(Ja);function qa(e){Eu.strictCheck(e)}function Do(){B(),Be(!1)}function _o(e){B(),pn(e)}function We(e){P(),or(e)}function Pt(){P(),o.tokens[o.tokens.length-1].identifierRole=R.ImportDeclaration}function or(e){let t;o.scopeDepth===0?t=R.TopLevelDeclaration:e?t=R.BlockScopedDeclaration:t=R.FunctionScopedDeclaration,o.tokens[o.tokens.length-1].identifierRole=t}function pn(e){switch(o.type){case n._this:{let t=K(0);B(),Y(t);return}case n._yield:case n.name:{o.type=n.name,We(e);return}case n.bracketL:{B(),fn(n.bracketR,e,!0);return}case n.braceL:gn(!0,e);return;default:O()}}function fn(e,t,r=!1,s=!1,i=0){let a=!0,A=!1,u=o.tokens.length;for(;!d(e)&&!o.error;)if(a?a=!1:(E(n.comma),o.tokens[o.tokens.length-1].contextId=i,!A&&o.tokens[u].isType&&(o.tokens[o.tokens.length-1].isType=!0,A=!0)),!(r&&c(n.comma))){if(d(e))break;if(c(n.ellipsis)){_o(t),Ya(),d(n.comma),E(e);break}else Bu(s,t)}}function Bu(e,t){e&&hn([l._public,l._protected,l._private,l._readonly,l._override]),un(t),Ya(),un(t,!0)}function Ya(){Z?Ka():V&&$a()}function un(e,t=!1){if(t||pn(e),!d(n.eq))return;let r=o.tokens.length-1;Be(),o.tokens[r].rhsEndIndex=o.tokens.length}function So(){return c(n.name)}function Iu(){return c(n.name)||!!(o.type&n.IS_KEYWORD)||c(n.string)||c(n.num)||c(n.bigint)||c(n.decimal)}function e1(){let e=o.snapshot();return B(),(c(n.bracketL)||c(n.braceL)||c(n.star)||c(n.ellipsis)||c(n.hash)||Iu())&&!xe()?!0:(o.restoreFromSnapshot(e),!1)}function hn(e){for(;t1(e)!==null;);}function t1(e){if(!c(n.name))return null;let t=o.contextualKeyword;if(e.indexOf(t)!==-1&&e1()){switch(t){case l._readonly:o.tokens[o.tokens.length-1].type=n._readonly;break;case l._abstract:o.tokens[o.tokens.length-1].type=n._abstract;break;case l._static:o.tokens[o.tokens.length-1].type=n._static;break;case l._public:o.tokens[o.tokens.length-1].type=n._public;break;case l._private:o.tokens[o.tokens.length-1].type=n._private;break;case l._protected:o.tokens[o.tokens.length-1].type=n._protected;break;case l._override:o.tokens[o.tokens.length-1].type=n._override;break;case l._declare:o.tokens[o.tokens.length-1].type=n._declare;break;default:break}return t}return null}function mn(){for(P();d(n.dot);)P()}function Qu(){mn(),!xe()&&c(n.lessThan)&&Gt()}function Cu(){B(),Ut()}function wu(){B()}function ku(){E(n._typeof),c(n._import)?n1():mn(),!xe()&&c(n.lessThan)&&Gt()}function n1(){E(n._import),E(n.parenL),E(n.string),E(n.parenR),d(n.dot)&&mn(),c(n.lessThan)&&Gt()}function xu(){d(n._const);let e=d(n._in),t=he(l._out);d(n._const),(e||t)&&!c(n.name)?o.tokens[o.tokens.length-1].type=n.name:P(),d(n._extends)&&pe(),d(n.eq)&&pe()}function Bt(){c(n.lessThan)&&ar()}function ar(){let e=K(0);for(c(n.lessThan)||c(n.typeParameterStart)?B():O();!d(n.greaterThan)&&!o.error;)xu(),d(n.comma);Y(e)}function Ro(e){let t=e===n.arrow;Bt(),E(n.parenL),o.scopeDepth++,yu(!1),o.scopeDepth--,(t||c(e))&&dn(e)}function yu(e){fn(n.parenR,e)}function ir(){d(n.comma)||oe()}function Wa(){Ro(n.colon),ir()}function vu(){let e=o.snapshot();B();let t=d(n.name)&&c(n.colon);return o.restoreFromSnapshot(e),t}function r1(){if(!(c(n.bracketL)&&vu()))return!1;let e=K(0);return E(n.bracketL),P(),Ut(),E(n.bracketR),vt(),ir(),Y(e),!0}function za(e){d(n.question),!e&&(c(n.parenL)||c(n.lessThan))?(Ro(n.colon),ir()):(vt(),ir())}function Du(){if(c(n.parenL)||c(n.lessThan)){Wa();return}if(c(n._new)){B(),c(n.parenL)||c(n.lessThan)?Wa():za(!1);return}let e=!!t1([l._readonly]);r1()||((N(l._get)||N(l._set))&&e1(),Dt(-1),za(e))}function _u(){s1()}function s1(){for(E(n.braceL);!d(n.braceR)&&!o.error;)Du()}function bu(){let e=o.snapshot(),t=Su();return o.restoreFromSnapshot(e),t}function Su(){return B(),d(n.plus)||d(n.minus)?N(l._readonly):(N(l._readonly)&&B(),!c(n.bracketL)||(B(),!So())?!1:(B(),c(n._in)))}function Tu(){P(),E(n._in),pe()}function Nu(){E(n.braceL),c(n.plus)||c(n.minus)?(B(),le(l._readonly)):he(l._readonly),E(n.bracketL),Tu(),he(l._as)&&pe(),E(n.bracketR),c(n.plus)||c(n.minus)?(B(),E(n.question)):d(n.question),$u(),oe(),E(n.braceR)}function Ru(){for(E(n.bracketL);!d(n.bracketR)&&!o.error;)Lu(),d(n.comma)}function Lu(){d(n.ellipsis)?pe():(pe(),d(n.question)),d(n.colon)&&pe()}function Mu(){E(n.parenL),pe(),E(n.parenR)}function Fu(){for(Ve(),Ve();!c(n.backQuote)&&!o.error;)E(n.dollarBraceL),pe(),Ve(),Ve();B()}var mt;(function(e){e[e.TSFunctionType=0]="TSFunctionType";let r=1;e[e.TSConstructorType=r]="TSConstructorType";let s=r+1;e[e.TSAbstractConstructorType=s]="TSAbstractConstructorType"})(mt||(mt={}));function bo(e){e===mt.TSAbstractConstructorType&&le(l._abstract),(e===mt.TSConstructorType||e===mt.TSAbstractConstructorType)&&E(n._new);let t=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!1,Ro(n.arrow),o.inDisallowConditionalTypesContext=t}function Pu(){switch(o.type){case n.name:Qu();return;case n._void:case n._null:B();return;case n.string:case n.num:case n.bigint:case n.decimal:case n._true:case n._false:Et();return;case n.minus:B(),Et();return;case n._this:{wu(),N(l._is)&&!xe()&&Cu();return}case n._typeof:ku();return;case n._import:n1();return;case n.braceL:bu()?Nu():_u();return;case n.bracketL:Ru();return;case n.parenL:Mu();return;case n.backQuote:Fu();return;default:if(o.type&n.IS_KEYWORD){B(),o.tokens[o.tokens.length-1].type=n.name;return}break}O()}function Hu(){for(Pu();!xe()&&d(n.bracketL);)d(n.bracketR)||(pe(),E(n.bracketR))}function Uu(){if(le(l._infer),P(),c(n._extends)){let e=o.snapshot();E(n._extends);let t=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!0,pe(),o.inDisallowConditionalTypesContext=t,(o.error||!o.inDisallowConditionalTypesContext&&c(n.question))&&o.restoreFromSnapshot(e)}}function To(){if(N(l._keyof)||N(l._unique)||N(l._readonly))B(),To();else if(N(l._infer))Uu();else{let e=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!1,Hu(),o.inDisallowConditionalTypesContext=e}}function Va(){if(d(n.bitwiseAND),To(),c(n.bitwiseAND))for(;d(n.bitwiseAND);)To()}function Gu(){if(d(n.bitwiseOR),Va(),c(n.bitwiseOR))for(;d(n.bitwiseOR);)Va()}function Ou(){return c(n.lessThan)?!0:c(n.parenL)&&ju()}function Ju(){if(c(n.name)||c(n._this))return B(),!0;if(c(n.braceL)||c(n.bracketL)){let e=1;for(B();e>0&&!o.error;)c(n.braceL)||c(n.bracketL)?e++:(c(n.braceR)||c(n.bracketR))&&e--,B();return!0}return!1}function ju(){let e=o.snapshot(),t=qu();return o.restoreFromSnapshot(e),t}function qu(){return B(),!!(c(n.parenR)||c(n.ellipsis)||Ju()&&(c(n.colon)||c(n.comma)||c(n.question)||c(n.eq)||c(n.parenR)&&(B(),c(n.arrow))))}function dn(e){let t=K(0);E(e),Ku()||pe(),Y(t)}function Yu(){c(n.colon)&&dn(n.colon)}function vt(){c(n.colon)&&Ut()}function $u(){d(n.colon)&&pe()}function Ku(){let e=o.snapshot();return N(l._asserts)?(B(),he(l._is)?(pe(),!0):So()||c(n._this)?(B(),he(l._is)&&pe(),!0):(o.restoreFromSnapshot(e),!1)):So()||c(n._this)?(B(),N(l._is)&&!xe()?(B(),pe(),!0):(o.restoreFromSnapshot(e),!1)):!1}function Ut(){let e=K(0);E(n.colon),pe(),Y(e)}function pe(){if(Za(),o.inDisallowConditionalTypesContext||xe()||!d(n._extends))return;let e=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!0,Za(),o.inDisallowConditionalTypesContext=e,E(n.question),pe(),E(n.colon),pe()}function Wu(){return N(l._abstract)&&ie()===n._new}function Za(){if(Ou()){bo(mt.TSFunctionType);return}if(c(n._new)){bo(mt.TSConstructorType);return}else if(Wu()){bo(mt.TSAbstractConstructorType);return}Gu()}function o1(){let e=K(1);pe(),E(n.greaterThan),Y(e),Ot()}function i1(){if(d(n.jsxTagStart)){o.tokens[o.tokens.length-1].type=n.typeParameterStart;let e=K(1);for(;!c(n.greaterThan)&&!o.error;)pe(),d(n.comma);je(),Y(e)}}function a1(){for(;!c(n.braceL)&&!o.error;)zu(),d(n.comma)}function zu(){mn(),c(n.lessThan)&&Gt()}function Vu(){We(!1),Bt(),d(n._extends)&&a1(),s1()}function Zu(){We(!1),Bt(),E(n.eq),pe(),oe()}function Xu(){if(c(n.string)?Et():P(),d(n.eq)){let e=o.tokens.length-1;Be(),o.tokens[e].rhsEndIndex=o.tokens.length}}function Lo(){for(We(!1),E(n.braceL);!d(n.braceR)&&!o.error;)Xu(),d(n.comma)}function Mo(){E(n.braceL),Jt(n.braceR)}function No(){We(!1),d(n.dot)?No():Mo()}function A1(){N(l._global)?P():c(n.string)?$e():O(),c(n.braceL)?Mo():oe()}function Ar(){Pt(),E(n.eq),tp(),oe()}function ep(){return N(l._require)&&ie()===n.parenL}function tp(){ep()?np():mn()}function np(){le(l._require),E(n.parenL),c(n.string)||O(),Et(),E(n.parenR)}function rp(){if(qe())return!1;switch(o.type){case n._function:{let e=K(1);B();let t=o.start;return At(t,!0),Y(e),!0}case n._class:{let e=K(1);return lt(!0,!1),Y(e),!0}case n._const:if(c(n._const)&&Mt(l._enum)){let e=K(1);return E(n._const),le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,Lo(),Y(e),!0}case n._var:case n._let:{let e=K(1);return Bn(o.type!==n._var),Y(e),!0}case n.name:{let e=K(1),t=o.contextualKeyword,r=!1;return t===l._global?(A1(),r=!0):r=cr(t,!0),Y(e),r}default:return!1}}function Xa(){return cr(o.contextualKeyword,!0)}function sp(e){switch(e){case l._declare:{let t=o.tokens.length-1;if(rp())return o.tokens[t].type=n._declare,!0;break}case l._global:if(c(n.braceL))return Mo(),!0;break;default:return cr(e,!1)}return!1}function cr(e,t){switch(e){case l._abstract:if(Ht(t)&&c(n._class))return o.tokens[o.tokens.length-1].type=n._abstract,lt(!0,!1),!0;break;case l._enum:if(Ht(t)&&c(n.name))return o.tokens[o.tokens.length-1].type=n._enum,Lo(),!0;break;case l._interface:if(Ht(t)&&c(n.name)){let r=K(t?2:1);return Vu(),Y(r),!0}break;case l._module:if(Ht(t)){if(c(n.string)){let r=K(t?2:1);return A1(),Y(r),!0}else if(c(n.name)){let r=K(t?2:1);return No(),Y(r),!0}}break;case l._namespace:if(Ht(t)&&c(n.name)){let r=K(t?2:1);return No(),Y(r),!0}break;case l._type:if(Ht(t)&&c(n.name)){let r=K(t?2:1);return Zu(),Y(r),!0}break;default:break}return!1}function Ht(e){return e?(B(),!0):!qe()}function op(){let e=o.snapshot();return ar(),ct(),Yu(),E(n.arrow),o.error?(o.restoreFromSnapshot(e),!1):(_t(!0),!0)}function Fo(){o.type===n.bitShiftL&&(o.pos-=1,q(n.lessThan)),Gt()}function Gt(){let e=K(0);for(E(n.lessThan);!c(n.greaterThan)&&!o.error;)pe(),d(n.comma);e?(E(n.greaterThan),Y(e)):(Y(e),Vn(),E(n.greaterThan),o.tokens[o.tokens.length-1].isType=!0)}function Po(){if(c(n.name))switch(o.contextualKeyword){case l._abstract:case l._declare:case l._enum:case l._interface:case l._module:case l._namespace:case l._type:return!0;default:break}return!1}function c1(e,t){if(c(n.colon)&&dn(n.colon),!c(n.braceL)&&qe()){let r=o.tokens.length-1;for(;r>=0&&(o.tokens[r].start>=e||o.tokens[r].type===n._default||o.tokens[r].type===n._export);)o.tokens[r].isType=!0,r--;return}_t(!1,t)}function l1(e,t,r){if(!xe()&&d(n.bang)){o.tokens[o.tokens.length-1].type=n.nonNullAssertion;return}if(c(n.lessThan)||c(n.bitShiftL)){let s=o.snapshot();if(!t&&Ho()&&op())return;if(Fo(),!t&&d(n.parenL)?(o.tokens[o.tokens.length-1].subscriptStartIndex=e,ze()):c(n.backQuote)?lr():(o.type===n.greaterThan||o.type!==n.parenL&&o.type&n.IS_EXPRESSION_START&&!xe())&&O(),o.error)o.restoreFromSnapshot(s);else return}else!t&&c(n.questionDot)&&ie()===n.lessThan&&(B(),o.tokens[e].isOptionalChainStart=!0,o.tokens[o.tokens.length-1].subscriptStartIndex=e,Gt(),E(n.parenL),ze());En(e,t,r)}function u1(){if(d(n._import))return N(l._type)&&ie()!==n.eq&&le(l._type),Ar(),!0;if(d(n.eq))return Ie(),oe(),!0;if(he(l._as))return le(l._namespace),P(),oe(),!0;if(N(l._type)){let e=ie();(e===n.braceL||e===n.star)&&B()}return!1}function p1(){if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=R.ImportDeclaration;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=R.ImportDeclaration,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-3].identifierRole=R.ImportAccess,o.tokens[o.tokens.length-1].identifierRole=R.ImportDeclaration;return}P(),o.tokens[o.tokens.length-3].identifierRole=R.ImportAccess,o.tokens[o.tokens.length-1].identifierRole=R.ImportDeclaration,o.tokens[o.tokens.length-4].isType=!0,o.tokens[o.tokens.length-3].isType=!0,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0}function f1(){if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=R.ExportAccess;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=R.ExportAccess,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-3].identifierRole=R.ExportAccess;return}P(),o.tokens[o.tokens.length-3].identifierRole=R.ExportAccess,o.tokens[o.tokens.length-4].isType=!0,o.tokens[o.tokens.length-3].isType=!0,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0}function h1(){if(N(l._abstract)&&ie()===n._class)return o.type=n._abstract,B(),lt(!0,!0),!0;if(N(l._interface)){let e=K(2);return cr(l._interface,!0),Y(e),!0}return!1}function g1(){if(o.type===n._const){let e=it();if(e.type===n.name&&e.contextualKeyword===l._enum)return E(n._const),le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,Lo(),!0}return!1}function d1(e){let t=o.tokens.length;hn([l._abstract,l._readonly,l._declare,l._static,l._override]);let r=o.tokens.length;if(r1()){let i=e?t-1:t;for(let a=i;a<r;a++)o.tokens[a].isType=!0;return!0}return!1}function m1(e){sp(e)||oe()}function E1(){let e=he(l._declare);e&&(o.tokens[o.tokens.length-1].type=n._declare);let t=!1;if(c(n.name))if(e){let r=K(2);t=Xa(),Y(r)}else t=Xa();if(!t)if(e){let r=K(2);Re(!0),Y(r)}else Re(!0)}function B1(e){if(e&&(c(n.lessThan)||c(n.bitShiftL))&&Fo(),he(l._implements)){o.tokens[o.tokens.length-1].type=n._implements;let t=K(1);a1(),Y(t)}}function I1(){Bt()}function Q1(){Bt()}function C1(){let e=K(0);xe()||d(n.bang),vt(),Y(e)}function w1(){c(n.colon)&&Ut()}function k1(e,t){return Lt?ip(e,t):ap(e,t)}function ip(e,t){if(!c(n.lessThan))return Ye(e,t);let r=o.snapshot(),s=Ye(e,t);if(o.error)o.restoreFromSnapshot(r);else return s;return o.type=n.typeParameterStart,ar(),s=Ye(e,t),s||O(),s}function ap(e,t){if(!c(n.lessThan))return Ye(e,t);let r=o.snapshot();ar();let s=Ye(e,t);if(s||O(),o.error)o.restoreFromSnapshot(r);else return s;return Ye(e,t)}function x1(){if(c(n.colon)){let e=o.snapshot();dn(n.colon),De()&&O(),c(n.arrow)||O(),o.error&&o.restoreFromSnapshot(e)}return d(n.arrow)}function $a(){let e=K(0);d(n.question),vt(),Y(e)}function y1(){(c(n.lessThan)||c(n.bitShiftL))&&Fo(),Uo()}function Ap(){let e=!1,t=!1;for(;;){if(o.pos>=k.length){O("Unterminated JSX contents");return}let r=k.charCodeAt(o.pos);if(r===p.lessThan||r===p.leftCurlyBrace){if(o.pos===o.start){if(r===p.lessThan){o.pos++,q(n.jsxTagStart);return}lo(r);return}e&&!t?q(n.jsxEmptyText):q(n.jsxText);return}r===p.lineFeed?e=!0:r!==p.space&&r!==p.carriageReturn&&r!==p.tab&&(t=!0),o.pos++}}function cp(e){for(o.pos++;;){if(o.pos>=k.length){O("Unterminated string constant");return}if(k.charCodeAt(o.pos)===e){o.pos++;break}o.pos++}q(n.string)}function lp(){let e;do{if(o.pos>k.length){O("Unexpectedly reached the end of input.");return}e=k.charCodeAt(++o.pos)}while(Ne[e]||e===p.dash);q(n.jsxName)}function Go(){je()}function v1(e){if(Go(),!d(n.colon)){o.tokens[o.tokens.length-1].identifierRole=e;return}Go()}function D1(){let e=o.tokens.length;v1(R.Access);let t=!1;for(;c(n.dot);)t=!0,je(),Go();if(!t){let r=o.tokens[e],s=k.charCodeAt(r.start);s>=p.lowercaseA&&s<=p.lowercaseZ&&(r.identifierRole=null)}}function up(){switch(o.type){case n.braceL:B(),Ie(),je();return;case n.jsxTagStart:Oo(),je();return;case n.string:je();return;default:O("JSX value should be either an expression or a quoted JSX text")}}function pp(){E(n.ellipsis),Ie()}function fp(e){if(c(n.jsxTagEnd))return!1;D1(),V&&i1();let t=!1;for(;!c(n.slash)&&!c(n.jsxTagEnd)&&!o.error;){if(d(n.braceL)){t=!0,E(n.ellipsis),Be(),je();continue}t&&o.end-o.start===3&&k.charCodeAt(o.start)===p.lowercaseK&&k.charCodeAt(o.start+1)===p.lowercaseE&&k.charCodeAt(o.start+2)===p.lowercaseY&&(o.tokens[e].jsxRole=Oe.KeyAfterPropSpread),v1(R.ObjectKey),c(n.eq)&&(je(),up())}let r=c(n.slash);return r&&je(),r}function hp(){c(n.jsxTagEnd)||D1()}function _1(){let e=o.tokens.length-1;o.tokens[e].jsxRole=Oe.NoChildren;let t=0;if(!fp(e))for(jt();;)switch(o.type){case n.jsxTagStart:if(je(),c(n.slash)){je(),hp(),o.tokens[e].jsxRole!==Oe.KeyAfterPropSpread&&(t===1?o.tokens[e].jsxRole=Oe.OneChild:t>1&&(o.tokens[e].jsxRole=Oe.StaticChildren));return}t++,_1(),jt();break;case n.jsxText:t++,jt();break;case n.jsxEmptyText:jt();break;case n.braceL:B(),c(n.ellipsis)?(pp(),jt(),t+=2):(c(n.braceR)||(t++,Ie()),jt());break;default:O();return}}function Oo(){je(),_1()}function je(){o.tokens.push(new yt),co(),o.start=o.pos;let e=k.charCodeAt(o.pos);if(at[e])lp();else if(e===p.quotationMark||e===p.apostrophe)cp(e);else switch(++o.pos,e){case p.greaterThan:q(n.jsxTagEnd);break;case p.lessThan:q(n.jsxTagStart);break;case p.slash:q(n.slash);break;case p.equalsTo:q(n.eq);break;case p.leftCurlyBrace:q(n.braceL);break;case p.dot:q(n.dot);break;case p.colon:q(n.colon);break;default:O()}}function jt(){o.tokens.push(new yt),o.start=o.pos,Ap()}function b1(e){if(c(n.question)){let t=ie();if(t===n.colon||t===n.comma||t===n.parenR)return}Jo(e)}function S1(){zn(n.question),c(n.colon)&&(V?Ut():Z&&ut())}var jo=class{constructor(t){this.stop=t}};function Ie(e=!1){if(Be(e),c(n.comma))for(;d(n.comma);)Be(e)}function Be(e=!1,t=!1){return V?k1(e,t):Z?U1(e,t):Ye(e,t)}function Ye(e,t){if(c(n._yield))return bp(),!1;(c(n.parenL)||c(n.name)||c(n._yield))&&(o.potentialArrowAt=o.start);let r=gp(e);return t&&Wo(),o.type&n.IS_ASSIGN?(B(),Be(e),!1):r}function gp(e){return mp(e)?!0:(dp(e),!1)}function dp(e){V||Z?b1(e):Jo(e)}function Jo(e){d(n.question)&&(Be(),E(n.colon),Be(e))}function mp(e){let t=o.tokens.length;return Ot()?!0:(ur(t,-1,e),!1)}function ur(e,t,r){if(V&&(n._in&n.PRECEDENCE_MASK)>t&&!xe()&&(he(l._as)||he(l._satisfies))){let i=K(1);pe(),Y(i),Vn(),ur(e,t,r);return}let s=o.type&n.PRECEDENCE_MASK;if(s>0&&(!r||!c(n._in))&&s>t){let i=o.type;B(),i===n.nullishCoalescing&&(o.tokens[o.tokens.length-1].nullishStartIndex=e);let a=o.tokens.length;Ot(),ur(a,i&n.IS_RIGHT_ASSOCIATIVE?s-1:s,r),i===n.nullishCoalescing&&(o.tokens[e].numNullishCoalesceStarts++,o.tokens[o.tokens.length-1].numNullishCoalesceEnds++),ur(e,t,r)}}function Ot(){if(V&&!Lt&&d(n.lessThan))return o1(),!1;if(N(l._module)&&io()===p.leftCurlyBrace&&!$n())return Sp(),!1;if(o.type&n.IS_PREFIX)return B(),Ot(),!1;if(qo())return!0;for(;o.type&n.IS_POSTFIX&&!De();)o.type===n.preIncDec&&(o.type=n.postIncDec),B();return!1}function qo(){let e=o.tokens.length;return $e()?!0:(Yo(e),o.tokens.length>e&&o.tokens[e].isOptionalChainStart&&(o.tokens[o.tokens.length-1].isOptionalChainEnd=!0),!1)}function Yo(e,t=!1){Z?O1(e,t):$o(e,t)}function $o(e,t=!1){let r=new jo(!1);do Ep(e,t,r);while(!r.stop&&!o.error)}function Ep(e,t,r){V?l1(e,t,r):Z?M1(e,t,r):En(e,t,r)}function En(e,t,r){if(!t&&d(n.doubleColon))Ko(),r.stop=!0,Yo(e,t);else if(c(n.questionDot)){if(o.tokens[e].isOptionalChainStart=!0,t&&ie()===n.parenL){r.stop=!0;return}B(),o.tokens[o.tokens.length-1].subscriptStartIndex=e,d(n.bracketL)?(Ie(),E(n.bracketR)):d(n.parenL)?ze():pr()}else if(d(n.dot))o.tokens[o.tokens.length-1].subscriptStartIndex=e,pr();else if(d(n.bracketL))o.tokens[o.tokens.length-1].subscriptStartIndex=e,Ie(),E(n.bracketR);else if(!t&&c(n.parenL))if(Ho()){let s=o.snapshot(),i=o.tokens.length;B(),o.tokens[o.tokens.length-1].subscriptStartIndex=e;let a=xt();o.tokens[o.tokens.length-1].contextId=a,ze(),o.tokens[o.tokens.length-1].contextId=a,Bp()&&(o.restoreFromSnapshot(s),r.stop=!0,o.scopeDepth++,ct(),Ip(i))}else{B(),o.tokens[o.tokens.length-1].subscriptStartIndex=e;let s=xt();o.tokens[o.tokens.length-1].contextId=s,ze(),o.tokens[o.tokens.length-1].contextId=s}else c(n.backQuote)?lr():r.stop=!0}function Ho(){return o.tokens[o.tokens.length-1].contextualKeyword===l._async&&!De()}function ze(){let e=!0;for(;!d(n.parenR)&&!o.error;){if(e)e=!1;else if(E(n.comma),d(n.parenR))break;R1(!1)}}function Bp(){return c(n.colon)||c(n.arrow)}function Ip(e){V?w1():Z&&H1(),E(n.arrow),qt(e)}function Ko(){let e=o.tokens.length;$e(),Yo(e,!0)}function $e(){if(d(n.modulo))return P(),!1;if(c(n.jsxText)||c(n.jsxEmptyText))return Et(),!1;if(c(n.lessThan)&&Lt)return o.type=n.jsxTagStart,Oo(),B(),!1;let e=o.potentialArrowAt===o.start;switch(o.type){case n.slash:case n.assign:ca();case n._super:case n._this:case n.regexp:case n.num:case n.bigint:case n.decimal:case n.string:case n._null:case n._true:case n._false:return B(),!1;case n._import:return B(),c(n.dot)&&(o.tokens[o.tokens.length-1].type=n.name,B(),P()),!1;case n.name:{let t=o.tokens.length,r=o.start,s=o.contextualKeyword;return P(),s===l._await?(_p(),!1):s===l._async&&c(n._function)&&!De()?(B(),At(r,!1),!1):e&&s===l._async&&!De()&&c(n.name)?(o.scopeDepth++,We(!1),E(n.arrow),qt(t),!0):c(n._do)&&!De()?(B(),pt(),!1):e&&!De()&&c(n.arrow)?(o.scopeDepth++,or(!1),E(n.arrow),qt(t),!0):(o.tokens[o.tokens.length-1].identifierRole=R.Access,!1)}case n._do:return B(),pt(),!1;case n.parenL:return T1(e);case n.bracketL:return B(),N1(n.bracketR,!0),!1;case n.braceL:return gn(!1,!1),!1;case n._function:return Qp(),!1;case n.at:dr();case n._class:return lt(!1),!1;case n._new:return wp(),!1;case n.backQuote:return lr(),!1;case n.doubleColon:return B(),Ko(),!1;case n.hash:{let t=io();return at[t]||t===p.backslash?pr():B(),!1}default:return O(),!1}}function pr(){d(n.hash),P()}function Qp(){let e=o.start;P(),d(n.dot)&&P(),At(e,!1)}function Et(){B()}function In(){E(n.parenL),Ie(),E(n.parenR)}function T1(e){let t=o.snapshot(),r=o.tokens.length;E(n.parenL);let s=!0;for(;!c(n.parenR)&&!o.error;){if(s)s=!1;else if(E(n.comma),c(n.parenR))break;if(c(n.ellipsis)){_o(!1),Wo();break}else Be(!1,!0)}return E(n.parenR),e&&Cp()&&fr()?(o.restoreFromSnapshot(t),o.scopeDepth++,ct(),fr(),qt(r),o.error?(o.restoreFromSnapshot(t),T1(!1),!1):!0):!1}function Cp(){return c(n.colon)||!De()}function fr(){return V?x1():Z?G1():d(n.arrow)}function Wo(){(V||Z)&&S1()}function wp(){if(E(n._new),d(n.dot)){P();return}kp(),Z&&F1(),d(n.parenL)&&N1(n.parenR)}function kp(){Ko(),d(n.questionDot)}function lr(){for(Ve(),Ve();!c(n.backQuote)&&!o.error;)E(n.dollarBraceL),Ie(),Ve(),Ve();B()}function gn(e,t){let r=xt(),s=!0;for(B(),o.tokens[o.tokens.length-1].contextId=r;!d(n.braceR)&&!o.error;){if(s)s=!1;else if(E(n.comma),d(n.braceR))break;let i=!1;if(c(n.ellipsis)){let a=o.tokens.length;if(Do(),e&&(o.tokens.length===a+2&&or(t),d(n.braceR)))break;continue}e||(i=d(n.star)),!e&&N(l._async)?(i&&O(),P(),c(n.colon)||c(n.parenL)||c(n.braceR)||c(n.eq)||c(n.comma)||(c(n.star)&&(B(),i=!0),Dt(r))):Dt(r),Dp(e,t,r)}o.tokens[o.tokens.length-1].contextId=r}function xp(e){return!e&&(c(n.string)||c(n.num)||c(n.bracketL)||c(n.name)||!!(o.type&n.IS_KEYWORD))}function yp(e,t){let r=o.start;return c(n.parenL)?(e&&O(),hr(r,!1),!0):xp(e)?(Dt(t),hr(r,!1),!0):!1}function vp(e,t){if(d(n.colon)){e?un(t):Be(!1);return}let r;e?o.scopeDepth===0?r=R.ObjectShorthandTopLevelDeclaration:t?r=R.ObjectShorthandBlockScopedDeclaration:r=R.ObjectShorthandFunctionScopedDeclaration:r=R.ObjectShorthand,o.tokens[o.tokens.length-1].identifierRole=r,un(t,!0)}function Dp(e,t,r){V?I1():Z&&P1(),yp(e,r)||vp(e,t)}function Dt(e){Z&&gr(),d(n.bracketL)?(o.tokens[o.tokens.length-1].contextId=e,Be(),E(n.bracketR),o.tokens[o.tokens.length-1].contextId=e):(c(n.num)||c(n.string)||c(n.bigint)||c(n.decimal)?$e():pr(),o.tokens[o.tokens.length-1].identifierRole=R.ObjectKey,o.tokens[o.tokens.length-1].contextId=e)}function hr(e,t){let r=xt();o.scopeDepth++;let s=o.tokens.length;ct(t,r),zo(e,r);let a=o.tokens.length;o.scopes.push(new Fe(s,a,!0)),o.scopeDepth--}function qt(e){_t(!0);let t=o.tokens.length;o.scopes.push(new Fe(e,t,!0)),o.scopeDepth--}function zo(e,t=0){V?c1(e,t):Z?L1(t):_t(!1,t)}function _t(e,t=0){e&&!c(n.braceL)?Be():pt(!0,t)}function N1(e,t=!1){let r=!0;for(;!d(e)&&!o.error;){if(r)r=!1;else if(E(n.comma),d(e))break;R1(t)}}function R1(e){e&&c(n.comma)||(c(n.ellipsis)?(Do(),Wo()):c(n.question)?B():Be(!1,!0))}function P(){B(),o.tokens[o.tokens.length-1].type=n.name}function _p(){Ot()}function bp(){B(),!c(n.semi)&&!De()&&(d(n.star),Be())}function Sp(){le(l._module),E(n.braceL),Jt(n.braceR)}function Tp(e){return(e.type===n.name||!!(e.type&n.IS_KEYWORD))&&e.contextualKeyword!==l._from}function et(e){let t=K(0);E(e||n.colon),He(),Y(t)}function J1(){E(n.modulo),le(l._checks),d(n.parenL)&&(Ie(),E(n.parenR))}function Xo(){let e=K(0);E(n.colon),c(n.modulo)?J1():(He(),c(n.modulo)&&J1()),Y(e)}function Np(){B(),ei(!0)}function Rp(){B(),P(),c(n.lessThan)&&Ke(),E(n.parenL),Zo(),E(n.parenR),Xo(),oe()}function Vo(){c(n._class)?Np():c(n._function)?Rp():c(n._var)?Lp():he(l._module)?d(n.dot)?Pp():Mp():N(l._type)?Hp():N(l._opaque)?Up():N(l._interface)?Gp():c(n._export)?Fp():O()}function Lp(){B(),W1(),oe()}function Mp(){for(c(n.string)?$e():P(),E(n.braceL);!c(n.braceR)&&!o.error;)c(n._import)?(B(),ai()):O();E(n.braceR)}function Fp(){E(n._export),d(n._default)?c(n._function)||c(n._class)?Vo():(He(),oe()):c(n._var)||c(n._function)||c(n._class)||N(l._opaque)?Vo():c(n.star)||c(n.braceL)||N(l._interface)||N(l._type)||N(l._opaque)?ii():O()}function Pp(){le(l._exports),ut(),oe()}function Hp(){B(),ni()}function Up(){B(),ri(!0)}function Gp(){B(),ei()}function ei(e=!1){if(Qr(),c(n.lessThan)&&Ke(),d(n._extends))do mr();while(!e&&d(n.comma));if(N(l._mixins)){B();do mr();while(d(n.comma))}if(N(l._implements)){B();do mr();while(d(n.comma))}Er(e,!1,e)}function mr(){Y1(!1),c(n.lessThan)&&bt()}function ti(){ei()}function Qr(){P()}function ni(){Qr(),c(n.lessThan)&&Ke(),et(n.eq),oe()}function ri(e){le(l._type),Qr(),c(n.lessThan)&&Ke(),c(n.colon)&&et(n.colon),e||et(n.eq),oe()}function Op(){gr(),W1(),d(n.eq)&&He()}function Ke(){let e=K(0);c(n.lessThan)||c(n.typeParameterStart)?B():O();do Op(),c(n.greaterThan)||E(n.comma);while(!c(n.greaterThan)&&!o.error);E(n.greaterThan),Y(e)}function bt(){let e=K(0);for(E(n.lessThan);!c(n.greaterThan)&&!o.error;)He(),c(n.greaterThan)||E(n.comma);E(n.greaterThan),Y(e)}function Jp(){if(le(l._interface),d(n._extends))do mr();while(d(n.comma));Er(!1,!1,!1)}function si(){c(n.num)||c(n.string)?$e():P()}function jp(){ie()===n.colon?(si(),et()):He(),E(n.bracketR),et()}function qp(){si(),E(n.bracketR),E(n.bracketR),c(n.lessThan)||c(n.parenL)?oi():(d(n.question),et())}function oi(){for(c(n.lessThan)&&Ke(),E(n.parenL);!c(n.parenR)&&!c(n.ellipsis)&&!o.error;)Br(),c(n.parenR)||E(n.comma);d(n.ellipsis)&&Br(),E(n.parenR),et()}function Yp(){oi()}function Er(e,t,r){let s;for(t&&c(n.braceBarL)?(E(n.braceBarL),s=n.braceBarR):(E(n.braceL),s=n.braceR);!c(s)&&!o.error;){if(r&&N(l._proto)){let i=ie();i!==n.colon&&i!==n.question&&(B(),e=!1)}if(e&&N(l._static)){let i=ie();i!==n.colon&&i!==n.question&&B()}if(gr(),d(n.bracketL))d(n.bracketL)?qp():jp();else if(c(n.parenL)||c(n.lessThan))Yp();else{if(N(l._get)||N(l._set)){let i=ie();(i===n.name||i===n.string||i===n.num)&&B()}$p()}Kp()}E(s)}function $p(){if(c(n.ellipsis)){if(E(n.ellipsis),d(n.comma)||d(n.semi),c(n.braceR))return;He()}else si(),c(n.lessThan)||c(n.parenL)?oi():(d(n.question),et())}function Kp(){!d(n.semi)&&!d(n.comma)&&!c(n.braceR)&&!c(n.braceBarR)&&O()}function Y1(e){for(e||P();d(n.dot);)P()}function Wp(){Y1(!0),c(n.lessThan)&&bt()}function zp(){E(n._typeof),$1()}function Vp(){for(E(n.bracketL);o.pos<k.length&&!c(n.bracketR)&&(He(),!c(n.bracketR));)E(n.comma);E(n.bracketR)}function Br(){let e=ie();e===n.colon||e===n.question?(P(),d(n.question),et()):He()}function Zo(){for(;!c(n.parenR)&&!c(n.ellipsis)&&!o.error;)Br(),c(n.parenR)||E(n.comma);d(n.ellipsis)&&Br()}function $1(){let e=!1,t=o.noAnonFunctionType;switch(o.type){case n.name:{if(N(l._interface)){Jp();return}P(),Wp();return}case n.braceL:Er(!1,!1,!1);return;case n.braceBarL:Er(!1,!0,!1);return;case n.bracketL:Vp();return;case n.lessThan:Ke(),E(n.parenL),Zo(),E(n.parenR),E(n.arrow),He();return;case n.parenL:if(B(),!c(n.parenR)&&!c(n.ellipsis))if(c(n.name)){let r=ie();e=r!==n.question&&r!==n.colon}else e=!0;if(e)if(o.noAnonFunctionType=!1,He(),o.noAnonFunctionType=t,o.noAnonFunctionType||!(c(n.comma)||c(n.parenR)&&ie()===n.arrow)){E(n.parenR);return}else d(n.comma);Zo(),E(n.parenR),E(n.arrow),He();return;case n.minus:B(),Et();return;case n.string:case n.num:case n._true:case n._false:case n._null:case n._this:case n._void:case n.star:B();return;default:if(o.type===n._typeof){zp();return}else if(o.type&n.IS_KEYWORD){B(),o.tokens[o.tokens.length-1].type=n.name;return}}O()}function Zp(){for($1();!De()&&(c(n.bracketL)||c(n.questionDot));)d(n.questionDot),E(n.bracketL),d(n.bracketR)||(He(),E(n.bracketR))}function K1(){d(n.question)?K1():Zp()}function j1(){K1(),!o.noAnonFunctionType&&d(n.arrow)&&He()}function q1(){for(d(n.bitwiseAND),j1();d(n.bitwiseAND);)j1()}function Xp(){for(d(n.bitwiseOR),q1();d(n.bitwiseOR);)q1()}function He(){Xp()}function ut(){et()}function W1(){P(),c(n.colon)&&ut()}function gr(){(c(n.plus)||c(n.minus))&&(B(),o.tokens[o.tokens.length-1].isType=!0)}function L1(e){c(n.colon)&&Xo(),_t(!1,e)}function M1(e,t,r){if(c(n.questionDot)&&ie()===n.lessThan){if(t){r.stop=!0;return}B(),bt(),E(n.parenL),ze();return}else if(!t&&c(n.lessThan)){let s=o.snapshot();if(bt(),E(n.parenL),ze(),o.error)o.restoreFromSnapshot(s);else return}En(e,t,r)}function F1(){if(c(n.lessThan)){let e=o.snapshot();bt(),o.error&&o.restoreFromSnapshot(e)}}function z1(){if(c(n.name)&&o.contextualKeyword===l._interface){let e=K(0);return B(),ti(),Y(e),!0}else if(N(l._enum))return cA(),!0;return!1}function V1(){return N(l._enum)?(cA(),!0):!1}function Z1(e){if(e===l._declare){if(c(n._class)||c(n.name)||c(n._function)||c(n._var)||c(n._export)){let t=K(1);Vo(),Y(t)}}else if(c(n.name)){if(e===l._interface){let t=K(1);ti(),Y(t)}else if(e===l._type){let t=K(1);ni(),Y(t)}else if(e===l._opaque){let t=K(1);ri(!1),Y(t)}}oe()}function X1(){return N(l._type)||N(l._interface)||N(l._opaque)||N(l._enum)}function eA(){return c(n.name)&&(o.contextualKeyword===l._type||o.contextualKeyword===l._interface||o.contextualKeyword===l._opaque||o.contextualKeyword===l._enum)}function tA(){if(N(l._type)){let e=K(1);B(),c(n.braceL)?(Cr(),Yt()):ni(),Y(e)}else if(N(l._opaque)){let e=K(1);B(),ri(!1),Y(e)}else if(N(l._interface)){let e=K(1);B(),ti(),Y(e)}else Re(!0)}function nA(){return c(n.star)||N(l._type)&&ie()===n.star}function rA(){if(he(l._type)){let e=K(2);Ir(),Y(e)}else Ir()}function sA(e){if(e&&c(n.lessThan)&&bt(),N(l._implements)){let t=K(0);B(),o.tokens[o.tokens.length-1].type=n._implements;do Qr(),c(n.lessThan)&&bt();while(d(n.comma));Y(t)}}function P1(){c(n.lessThan)&&(Ke(),c(n.parenL)||O())}function Ka(){let e=K(0);d(n.question),c(n.colon)&&ut(),Y(e)}function oA(){if(c(n._typeof)||N(l._type)){let e=it();(Tp(e)||e.type===n.braceL||e.type===n.star)&&B()}}function iA(){let e=o.contextualKeyword===l._type||o.type===n._typeof;e?B():P(),N(l._as)&&!Mt(l._as)?(P(),e&&!c(n.name)&&!(o.type&n.IS_KEYWORD)||P()):(e&&(c(n.name)||o.type&n.IS_KEYWORD)&&P(),he(l._as)&&P())}function aA(){if(c(n.lessThan)){let e=K(0);Ke(),Y(e)}}function AA(){c(n.colon)&&ut()}function H1(){if(c(n.colon)){let e=o.noAnonFunctionType;o.noAnonFunctionType=!0,ut(),o.noAnonFunctionType=e}}function U1(e,t){if(c(n.lessThan)){let r=o.snapshot(),s=Ye(e,t);if(o.error)o.restoreFromSnapshot(r),o.type=n.typeParameterStart;else return s;let i=K(0);if(Ke(),Y(i),s=Ye(e,t),s)return!0;O()}return Ye(e,t)}function G1(){if(c(n.colon)){let e=K(0),t=o.snapshot(),r=o.noAnonFunctionType;o.noAnonFunctionType=!0,Xo(),o.noAnonFunctionType=r,De()&&O(),c(n.arrow)||O(),o.error&&o.restoreFromSnapshot(t),Y(e)}return d(n.arrow)}function O1(e,t=!1){if(o.tokens[o.tokens.length-1].contextualKeyword===l._async&&c(n.lessThan)){let r=o.snapshot();if(ef()&&!o.error)return;o.restoreFromSnapshot(r)}$o(e,t)}function ef(){o.scopeDepth++;let e=o.tokens.length;return ct(),fr()?(qt(e),!0):!1}function cA(){le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,P(),tf()}function tf(){he(l._of)&&B(),E(n.braceL),nf(),E(n.braceR)}function nf(){for(;!c(n.braceR)&&!o.error&&!d(n.ellipsis);)rf(),c(n.braceR)||E(n.comma)}function rf(){P(),d(n.eq)&&B()}function fA(){if(Jt(n.eof),o.scopes.push(new Fe(0,o.tokens.length,!0)),o.scopeDepth!==0)throw new Error(`Invalid scope depth at end of file: ${o.scopeDepth}`);return new kr(o.tokens,o.scopes)}function Re(e){Z&&z1()||(c(n.at)&&dr(),sf(e))}function sf(e){if(V&&g1())return;let t=o.type;switch(t){case n._break:case n._continue:af();return;case n._debugger:Af();return;case n._do:cf();return;case n._for:lf();return;case n._function:if(ie()===n.dot)break;e||O(),ff();return;case n._class:e||O(),lt(!0);return;case n._if:hf();return;case n._return:gf();return;case n._switch:df();return;case n._throw:mf();return;case n._try:Bf();return;case n._let:case n._const:e||O();case n._var:Bn(t!==n._var);return;case n._while:If();return;case n.braceL:pt();return;case n.semi:Qf();return;case n._export:case n._import:{let i=ie();if(i===n.parenL||i===n.dot)break;B(),t===n._import?ai():ii();return}case n.name:if(o.contextualKeyword===l._async){let i=o.start,a=o.snapshot();if(B(),c(n._function)&&!De()){E(n._function),At(i,!0);return}else o.restoreFromSnapshot(a)}else if(o.contextualKeyword===l._using&&!$n()&&ie()===n.name){Bn(!0);return}else if(hA()){le(l._await),Bn(!0);return}default:break}let r=o.tokens.length;Ie();let s=null;if(o.tokens.length===r+1){let i=o.tokens[o.tokens.length-1];i.type===n.name&&(s=i.contextualKeyword)}if(s==null){oe();return}d(n.colon)?Cf():wf(s)}function hA(){if(!N(l._await))return!1;let e=o.snapshot();return B(),!N(l._using)||xe()?(o.restoreFromSnapshot(e),!1):(B(),!c(n.name)||xe()?(o.restoreFromSnapshot(e),!1):(o.restoreFromSnapshot(e),!0))}function dr(){for(;c(n.at);)gA()}function gA(){if(B(),d(n.parenL))Ie(),E(n.parenR);else{for(P();d(n.dot);)P();of()}}function of(){V?y1():Uo()}function Uo(){d(n.parenL)&&ze()}function af(){B(),qe()||(P(),oe())}function Af(){B(),oe()}function cf(){B(),Re(!1),E(n._while),In(),d(n.semi)}function lf(){o.scopeDepth++;let e=o.tokens.length;pf();let t=o.tokens.length;o.scopes.push(new Fe(e,t,!1)),o.scopeDepth--}function uf(){return!(!N(l._using)||Mt(l._of))}function pf(){B();let e=!1;if(N(l._await)&&(e=!0,B()),E(n.parenL),c(n.semi)){e&&O(),Ai();return}let t=hA();if(t||c(n._var)||c(n._let)||c(n._const)||uf()){if(t&&le(l._await),B(),dA(!0,o.type!==n._var),c(n._in)||N(l._of)){lA(e);return}Ai();return}if(Ie(!0),c(n._in)||N(l._of)){lA(e);return}e&&O(),Ai()}function ff(){let e=o.start;B(),At(e,!0)}function hf(){B(),In(),Re(!1),d(n._else)&&Re(!1)}function gf(){B(),qe()||(Ie(),oe())}function df(){B(),In(),o.scopeDepth++;let e=o.tokens.length;for(E(n.braceL);!c(n.braceR)&&!o.error;)if(c(n._case)||c(n._default)){let r=c(n._case);B(),r&&Ie(),E(n.colon)}else Re(!0);B();let t=o.tokens.length;o.scopes.push(new Fe(e,t,!1)),o.scopeDepth--}function mf(){B(),Ie(),oe()}function Ef(){pn(!0),V&&vt()}function Bf(){if(B(),pt(),c(n._catch)){B();let e=null;if(c(n.parenL)&&(o.scopeDepth++,e=o.tokens.length,E(n.parenL),Ef(),E(n.parenR)),pt(),e!=null){let t=o.tokens.length;o.scopes.push(new Fe(e,t,!1)),o.scopeDepth--}}d(n._finally)&&pt()}function Bn(e){B(),dA(!1,e),oe()}function If(){B(),In(),Re(!1)}function Qf(){B()}function Cf(){Re(!0)}function wf(e){V?m1(e):Z?Z1(e):oe()}function pt(e=!1,t=0){let r=o.tokens.length;o.scopeDepth++,E(n.braceL),t&&(o.tokens[o.tokens.length-1].contextId=t),Jt(n.braceR),t&&(o.tokens[o.tokens.length-1].contextId=t);let s=o.tokens.length;o.scopes.push(new Fe(r,s,e)),o.scopeDepth--}function Jt(e){for(;!d(e)&&!o.error;)Re(!0)}function Ai(){E(n.semi),c(n.semi)||Ie(),E(n.semi),c(n.parenR)||Ie(),E(n.parenR),Re(!1)}function lA(e){e?he(l._of):B(),Ie(),E(n.parenR),Re(!1)}function dA(e,t){for(;;){if(kf(t),d(n.eq)){let r=o.tokens.length-1;Be(e),o.tokens[r].rhsEndIndex=o.tokens.length}if(!d(n.comma))break}}function kf(e){pn(e),V?C1():Z&&AA()}function At(e,t,r=!1){c(n.star)&&B(),t&&!r&&!c(n.name)&&!c(n._yield)&&O();let s=null;c(n.name)&&(t||(s=o.tokens.length,o.scopeDepth++),We(!1));let i=o.tokens.length;o.scopeDepth++,ct(),zo(e);let a=o.tokens.length;o.scopes.push(new Fe(i,a,!0)),o.scopeDepth--,s!==null&&(o.scopes.push(new Fe(s,a,!0)),o.scopeDepth--)}function ct(e=!1,t=0){V?Q1():Z&&aA(),E(n.parenL),t&&(o.tokens[o.tokens.length-1].contextId=t),fn(n.parenR,!1,!1,e,t),t&&(o.tokens[o.tokens.length-1].contextId=t)}function lt(e,t=!1){let r=xt();B(),o.tokens[o.tokens.length-1].contextId=r,o.tokens[o.tokens.length-1].isExpression=!e;let s=null;e||(s=o.tokens.length,o.scopeDepth++),Df(e,t),_f();let i=o.tokens.length;if(xf(r),!o.error&&(o.tokens[i].contextId=r,o.tokens[o.tokens.length-1].contextId=r,s!==null)){let a=o.tokens.length;o.scopes.push(new Fe(s,a,!1)),o.scopeDepth--}}function mA(){return c(n.eq)||c(n.semi)||c(n.braceR)||c(n.bang)||c(n.colon)}function EA(){return c(n.parenL)||c(n.lessThan)}function xf(e){for(E(n.braceL);!d(n.braceR)&&!o.error;){if(d(n.semi))continue;if(c(n.at)){gA();continue}let t=o.start;yf(t,e)}}function yf(e,t){V&&hn([l._declare,l._public,l._protected,l._private,l._override]);let r=!1;if(c(n.name)&&o.contextualKeyword===l._static){if(P(),EA()){Cn(e,!1);return}else if(mA()){wr();return}if(o.tokens[o.tokens.length-1].type=n._static,r=!0,c(n.braceL)){o.tokens[o.tokens.length-1].contextId=t,pt();return}}vf(e,r,t)}function vf(e,t,r){if(V&&d1(t))return;if(d(n.star)){Qn(r),Cn(e,!1);return}Qn(r);let s=!1,i=o.tokens[o.tokens.length-1];i.contextualKeyword===l._constructor&&(s=!0),uA(),EA()?Cn(e,s):mA()?wr():i.contextualKeyword===l._async&&!qe()?(o.tokens[o.tokens.length-1].type=n._async,c(n.star)&&B(),Qn(r),uA(),Cn(e,!1)):(i.contextualKeyword===l._get||i.contextualKeyword===l._set)&&!(qe()&&c(n.star))?(i.contextualKeyword===l._get?o.tokens[o.tokens.length-1].type=n._get:o.tokens[o.tokens.length-1].type=n._set,Qn(r),Cn(e,!1)):i.contextualKeyword===l._accessor&&!qe()?(Qn(r),wr()):qe()?wr():O()}function Cn(e,t){V?Bt():Z&&c(n.lessThan)&&Ke(),hr(e,t)}function Qn(e){Dt(e)}function uA(){if(V){let e=K(0);d(n.question),Y(e)}}function wr(){if(V?(zn(n.bang),vt()):Z&&c(n.colon)&&ut(),c(n.eq)){let e=o.tokens.length;B(),Be(),o.tokens[e].rhsEndIndex=o.tokens.length}oe()}function Df(e,t=!1){V&&(!e||t)&&N(l._implements)||(c(n.name)&&We(!0),V?Bt():Z&&c(n.lessThan)&&Ke())}function _f(){let e=!1;d(n._extends)?(qo(),e=!0):e=!1,V?B1(e):Z&&sA(e)}function ii(){let e=o.tokens.length-1;V&&u1()||(Nf()?Rf():Tf()?(P(),c(n.comma)&&ie()===n.star?(E(n.comma),E(n.star),le(l._as),P()):BA(),Yt()):d(n._default)?bf():Mf()?Sf():(Cr(),Yt()),o.tokens[e].rhsEndIndex=o.tokens.length)}function bf(){if(V&&h1()||Z&&V1())return;let e=o.start;d(n._function)?At(e,!0,!0):N(l._async)&&ie()===n._function?(he(l._async),d(n._function),At(e,!0,!0)):c(n._class)?lt(!0,!0):c(n.at)?(dr(),lt(!0,!0)):(Be(),oe())}function Sf(){V?E1():Z?tA():Re(!0)}function Tf(){if(V&&Po())return!1;if(Z&&eA())return!1;if(c(n.name))return o.contextualKeyword!==l._async;if(!c(n._default))return!1;let e=nn(),t=it(),r=t.type===n.name&&t.contextualKeyword===l._from;if(t.type===n.comma)return!0;if(r){let s=k.charCodeAt(oo(e+4));return s===p.quotationMark||s===p.apostrophe}return!1}function BA(){d(n.comma)&&Cr()}function Yt(){he(l._from)&&($e(),IA()),oe()}function Nf(){return Z?nA():c(n.star)}function Rf(){Z?rA():Ir()}function Ir(){E(n.star),N(l._as)?Lf():Yt()}function Lf(){B(),o.tokens[o.tokens.length-1].type=n._as,P(),BA(),Yt()}function Mf(){return V&&Po()||Z&&X1()||o.type===n._var||o.type===n._const||o.type===n._let||o.type===n._function||o.type===n._class||N(l._async)||c(n.at)}function Cr(){let e=!0;for(E(n.braceL);!d(n.braceR)&&!o.error;){if(e)e=!1;else if(E(n.comma),d(n.braceR))break;Ff()}}function Ff(){if(V){f1();return}P(),o.tokens[o.tokens.length-1].identifierRole=R.ExportAccess,he(l._as)&&P()}function Pf(){let e=o.snapshot();return le(l._module),he(l._from)?N(l._from)?(o.restoreFromSnapshot(e),!0):(o.restoreFromSnapshot(e),!1):c(n.comma)?(o.restoreFromSnapshot(e),!1):(o.restoreFromSnapshot(e),!0)}function Hf(){N(l._module)&&Pf()&&B()}function ai(){if(V&&c(n.name)&&ie()===n.eq){Ar();return}if(V&&N(l._type)){let e=it();if(e.type===n.name&&e.contextualKeyword!==l._from){if(le(l._type),ie()===n.eq){Ar();return}}else(e.type===n.star||e.type===n.braceL)&&le(l._type)}c(n.string)?$e():(Hf(),Gf(),le(l._from),$e()),IA(),oe()}function Uf(){return c(n.name)}function pA(){Pt()}function Gf(){Z&&oA();let e=!0;if(!(Uf()&&(pA(),!d(n.comma)))){if(c(n.star)){B(),le(l._as),pA();return}for(E(n.braceL);!d(n.braceR)&&!o.error;){if(e)e=!1;else if(d(n.colon)&&O("ES2015 named imports do not destructure. Use another statement for destructuring after the import."),E(n.comma),d(n.braceR))break;Of()}}}function Of(){if(V){p1();return}if(Z){iA();return}Pt(),N(l._as)&&(o.tokens[o.tokens.length-1].identifierRole=R.ImportAccess,B(),Pt())}function IA(){(c(n._with)||N(l._assert)&&!xe())&&(B(),gn(!1,!1))}function QA(){return o.pos===0&&k.charCodeAt(0)===p.numberSign&&k.charCodeAt(1)===p.exclamationMark&&Ao(2),ao(),fA()}var kr=class{constructor(t,r){this.tokens=t,this.scopes=r}};function CA(e,t,r,s){if(s&&r)throw new Error("Cannot combine flow and typescript plugins.");sa(e,t,r,s);let i=QA();if(o.error)throw ra(o.error);return i}function ci(e){let t=e.currentIndex(),r=0,s=e.currentToken();do{let i=e.tokens[t];if(i.isOptionalChainStart&&r++,i.isOptionalChainEnd&&r--,r+=i.numNullishCoalesceStarts,r-=i.numNullishCoalesceEnds,i.contextualKeyword===l._await&&i.identifierRole==null&&i.scopeDepth===s.scopeDepth)return!0;t+=1}while(r>0&&t<e.tokens.length);return!1}var wn=class e{__init(){this.resultCode=""}__init2(){this.resultMappings=new Array(this.tokens.length)}__init3(){this.tokenIndex=0}constructor(t,r,s,i,a){this.code=t,this.tokens=r,this.isFlowEnabled=s,this.disableESTransforms=i,this.helperManager=a,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this)}snapshot(){return{resultCode:this.resultCode,tokenIndex:this.tokenIndex}}restoreToSnapshot(t){this.resultCode=t.resultCode,this.tokenIndex=t.tokenIndex}dangerouslyGetAndRemoveCodeSinceSnapshot(t){let r=this.resultCode.slice(t.resultCode.length);return this.resultCode=t.resultCode,r}reset(){this.resultCode="",this.resultMappings=new Array(this.tokens.length),this.tokenIndex=0}matchesContextualAtIndex(t,r){return this.matches1AtIndex(t,n.name)&&this.tokens[t].contextualKeyword===r}identifierNameAtIndex(t){return this.identifierNameForToken(this.tokens[t])}identifierNameAtRelativeIndex(t){return this.identifierNameForToken(this.tokenAtRelativeIndex(t))}identifierName(){return this.identifierNameForToken(this.currentToken())}identifierNameForToken(t){return this.code.slice(t.start,t.end)}rawCodeForToken(t){return this.code.slice(t.start,t.end)}stringValueAtIndex(t){return this.stringValueForToken(this.tokens[t])}stringValue(){return this.stringValueForToken(this.currentToken())}stringValueForToken(t){return this.code.slice(t.start+1,t.end-1)}matches1AtIndex(t,r){return this.tokens[t].type===r}matches2AtIndex(t,r,s){return this.tokens[t].type===r&&this.tokens[t+1].type===s}matches3AtIndex(t,r,s,i){return this.tokens[t].type===r&&this.tokens[t+1].type===s&&this.tokens[t+2].type===i}matches1(t){return this.tokens[this.tokenIndex].type===t}matches2(t,r){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r}matches3(t,r,s){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s}matches4(t,r,s,i){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s&&this.tokens[this.tokenIndex+3].type===i}matches5(t,r,s,i,a){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s&&this.tokens[this.tokenIndex+3].type===i&&this.tokens[this.tokenIndex+4].type===a}matchesContextual(t){return this.matchesContextualAtIndex(this.tokenIndex,t)}matchesContextIdAndLabel(t,r){return this.matches1(t)&&this.currentToken().contextId===r}previousWhitespaceAndComments(){let t=this.code.slice(this.tokenIndex>0?this.tokens[this.tokenIndex-1].end:0,this.tokenIndex<this.tokens.length?this.tokens[this.tokenIndex].start:this.code.length);return this.isFlowEnabled&&(t=t.replace(/@flow/g,"")),t}replaceToken(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}replaceTokenTrimmingLeftWhitespace(t){this.resultCode+=this.previousWhitespaceAndComments().replace(/[^\r\n]/g,""),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}removeInitialToken(){this.replaceToken("")}removeToken(){this.replaceTokenTrimmingLeftWhitespace("")}removeBalancedCode(){let t=0;for(;!this.isAtEnd();){if(this.matches1(n.braceL))t++;else if(this.matches1(n.braceR)){if(t===0)return;t--}this.removeToken()}}copyExpectedToken(t){if(this.tokens[this.tokenIndex].type!==t)throw new Error(`Expected token ${t}`);this.copyToken()}copyToken(){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}copyTokenWithPrefix(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultCode+=t,this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}appendTokenPrefix(){let t=this.currentToken();if((t.numNullishCoalesceStarts||t.isOptionalChainStart)&&(t.isAsyncOperation=ci(this)),!this.disableESTransforms){if(t.numNullishCoalesceStarts)for(let r=0;r<t.numNullishCoalesceStarts;r++)t.isAsyncOperation?(this.resultCode+="await ",this.resultCode+=this.helperManager.getHelperName("asyncNullishCoalesce")):this.resultCode+=this.helperManager.getHelperName("nullishCoalesce"),this.resultCode+="(";t.isOptionalChainStart&&(t.isAsyncOperation&&(this.resultCode+="await "),this.tokenIndex>0&&this.tokenAtRelativeIndex(-1).type===n._delete?t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChainDelete"):this.resultCode+=this.helperManager.getHelperName("optionalChainDelete"):t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChain"):this.resultCode+=this.helperManager.getHelperName("optionalChain"),this.resultCode+="([")}}appendTokenSuffix(){let t=this.currentToken();if(t.isOptionalChainEnd&&!this.disableESTransforms&&(this.resultCode+="])"),t.numNullishCoalesceEnds&&!this.disableESTransforms)for(let r=0;r<t.numNullishCoalesceEnds;r++)this.resultCode+="))"}appendCode(t){this.resultCode+=t}currentToken(){return this.tokens[this.tokenIndex]}currentTokenCode(){let t=this.currentToken();return this.code.slice(t.start,t.end)}tokenAtRelativeIndex(t){return this.tokens[this.tokenIndex+t]}currentIndex(){return this.tokenIndex}nextToken(){if(this.tokenIndex===this.tokens.length)throw new Error("Unexpectedly reached end of input.");this.tokenIndex++}previousToken(){this.tokenIndex--}finish(){if(this.tokenIndex!==this.tokens.length)throw new Error("Tried to finish processing tokens before reaching the end.");return this.resultCode+=this.previousWhitespaceAndComments(),{code:this.resultCode,mappings:this.resultMappings}}isAtEnd(){return this.tokenIndex===this.tokens.length}};function ui(e,t,r,s){let i=t.snapshot(),a=Jf(t),A=[],u=[],g=[],h=null,f=[],Q=[],C=t.currentToken().contextId;if(C==null)throw new Error("Expected non-null class context ID on class open-brace.");for(t.nextToken();!t.matchesContextIdAndLabel(n.braceR,C);)if(t.matchesContextual(l._constructor)&&!t.currentToken().isType)({constructorInitializerStatements:A,constructorInsertPos:h}=wA(t));else if(t.matches1(n.semi))s||Q.push({start:t.currentIndex(),end:t.currentIndex()+1}),t.nextToken();else if(t.currentToken().isType)t.nextToken();else{let w=t.currentIndex(),x=!1,D=!1,I=!1;for(;xr(t.currentToken());)t.matches1(n._static)&&(x=!0),t.matches1(n.hash)&&(D=!0),(t.matches1(n._declare)||t.matches1(n._abstract))&&(I=!0),t.nextToken();if(x&&t.matches1(n.braceL)){li(t,C);continue}if(D){li(t,C);continue}if(t.matchesContextual(l._constructor)&&!t.currentToken().isType){({constructorInitializerStatements:A,constructorInsertPos:h}=wA(t));continue}let y=t.currentIndex();if(jf(t),t.matches1(n.lessThan)||t.matches1(n.parenL)){li(t,C);continue}for(;t.currentToken().isType;)t.nextToken();if(t.matches1(n.eq)){let v=t.currentIndex(),F=t.currentToken().rhsEndIndex;if(F==null)throw new Error("Expected rhsEndIndex on class field assignment.");for(t.nextToken();t.currentIndex()<F;)e.processToken();let L;x?(L=r.claimFreeName("__initStatic"),g.push(L)):(L=r.claimFreeName("__init"),u.push(L)),f.push({initializerName:L,equalsIndex:v,start:y,end:t.currentIndex()})}else(!s||I)&&Q.push({start:w,end:t.currentIndex()})}return t.restoreToSnapshot(i),s?{headerInfo:a,constructorInitializerStatements:A,instanceInitializerNames:[],staticInitializerNames:[],constructorInsertPos:h,fields:[],rangesToRemove:Q}:{headerInfo:a,constructorInitializerStatements:A,instanceInitializerNames:u,staticInitializerNames:g,constructorInsertPos:h,fields:f,rangesToRemove:Q}}function li(e,t){for(e.nextToken();e.currentToken().contextId!==t;)e.nextToken();for(;xr(e.tokenAtRelativeIndex(-1));)e.previousToken()}function Jf(e){let t=e.currentToken(),r=t.contextId;if(r==null)throw new Error("Expected context ID on class token.");let s=t.isExpression;if(s==null)throw new Error("Expected isExpression on class token.");let i=null,a=!1;for(e.nextToken(),e.matches1(n.name)&&(i=e.identifierName());!e.matchesContextIdAndLabel(n.braceL,r);)e.matches1(n._extends)&&!e.currentToken().isType&&(a=!0),e.nextToken();return{isExpression:s,className:i,hasSuperclass:a}}function wA(e){let t=[];e.nextToken();let r=e.currentToken().contextId;if(r==null)throw new Error("Expected context ID on open-paren starting constructor params.");for(;!e.matchesContextIdAndLabel(n.parenR,r);)if(e.currentToken().contextId===r){if(e.nextToken(),xr(e.currentToken())){for(e.nextToken();xr(e.currentToken());)e.nextToken();let a=e.currentToken();if(a.type!==n.name)throw new Error("Expected identifier after access modifiers in constructor arg.");let A=e.identifierNameForToken(a);t.push(`this.${A} = ${A}`)}}else e.nextToken();for(e.nextToken();e.currentToken().isType;)e.nextToken();let s=e.currentIndex(),i=!1;for(;!e.matchesContextIdAndLabel(n.braceR,r);){if(!i&&e.matches2(n._super,n.parenL)){e.nextToken();let a=e.currentToken().contextId;if(a==null)throw new Error("Expected a context ID on the super call");for(;!e.matchesContextIdAndLabel(n.parenR,a);)e.nextToken();s=e.currentIndex(),i=!0}e.nextToken()}return e.nextToken(),{constructorInitializerStatements:t,constructorInsertPos:s}}function xr(e){return[n._async,n._get,n._set,n.plus,n.minus,n._readonly,n._static,n._public,n._private,n._protected,n._override,n._abstract,n.star,n._declare,n.hash].includes(e.type)}function jf(e){if(e.matches1(n.bracketL)){let r=e.currentToken().contextId;if(r==null)throw new Error("Expected class context ID on computed name open bracket.");for(;!e.matchesContextIdAndLabel(n.bracketR,r);)e.nextToken();e.nextToken()}else e.nextToken()}function kn(e){if(e.removeInitialToken(),e.removeToken(),e.removeToken(),e.removeToken(),e.matches1(n.parenL))e.removeToken(),e.removeToken(),e.removeToken();else for(;e.matches1(n.dot);)e.removeToken(),e.removeToken()}var yr={typeDeclarations:new Set,valueDeclarations:new Set};function xn(e){let t=new Set,r=new Set;for(let s=0;s<e.tokens.length;s++){let i=e.tokens[s];i.type===n.name&&Wn(i)&&(i.isType?t.add(e.identifierNameForToken(i)):r.add(e.identifierNameForToken(i)))}return{typeDeclarations:t,valueDeclarations:r}}function yn(e){let t=e.currentIndex();for(;!e.matches1AtIndex(t,n.braceR);)t++;return e.matchesContextualAtIndex(t+1,l._from)&&e.matches1AtIndex(t+2,n.string)}function ft(e){(e.matches2(n._with,n.braceL)||e.matches2(n.name,n.braceL)&&e.matchesContextual(l._assert))&&(e.removeToken(),e.removeToken(),e.removeBalancedCode(),e.removeToken())}function vn(e,t,r,s){if(!e||t)return!1;let i=r.currentToken();if(i.rhsEndIndex==null)throw new Error("Expected non-null rhsEndIndex on export token.");let a=i.rhsEndIndex-r.currentIndex();if(a!==3&&!(a===4&&r.matches1AtIndex(i.rhsEndIndex-1,n.semi)))return!1;let A=r.tokenAtRelativeIndex(2);if(A.type!==n.name)return!1;let u=r.identifierNameForToken(A);return s.typeDeclarations.has(u)&&!s.valueDeclarations.has(u)}var Dn=class e extends ue{__init(){this.hadExport=!1}__init2(){this.hadNamedExport=!1}__init3(){this.hadDefaultExport=!1}constructor(t,r,s,i,a,A,u,g,h,f,Q,C){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.nameManager=i,this.helperManager=a,this.reactHotLoaderTransformer=A,this.enableLegacyBabel5ModuleInterop=u,this.enableLegacyTypeScriptModuleInterop=g,this.isTypeScriptTransformEnabled=h,this.isFlowTransformEnabled=f,this.preserveDynamicImport=Q,this.keepUnusedImports=C,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),this.declarationInfo=h?xn(r):yr}getPrefixCode(){let t="";return this.hadExport&&(t+='Object.defineProperty(exports, "__esModule", {value: true});'),t}getSuffixCode(){return this.enableLegacyBabel5ModuleInterop&&this.hadDefaultExport&&!this.hadNamedExport?`
module.exports = exports.default;
`:""}process(){return this.tokens.matches3(n._import,n.name,n.eq)?this.processImportEquals():this.tokens.matches1(n._import)?(this.processImport(),!0):this.tokens.matches2(n._export,n.eq)?(this.tokens.replaceToken("module.exports"),!0):this.tokens.matches1(n._export)&&!this.tokens.currentToken().isType?(this.hadExport=!0,this.processExport()):this.tokens.matches2(n.name,n.postIncDec)&&this.processPostIncDec()?!0:this.tokens.matches1(n.name)||this.tokens.matches1(n.jsxName)?this.processIdentifier():this.tokens.matches1(n.eq)?this.processAssignment():this.tokens.matches1(n.assign)?this.processComplexAssignment():this.tokens.matches1(n.preIncDec)?this.processPreIncDec():!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.importProcessor.shouldAutomaticallyElideImportedName(t)?kn(this.tokens):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(n._import,n.parenL)){if(this.preserveDynamicImport){this.tokens.copyToken();return}let r=this.enableLegacyTypeScriptModuleInterop?"":`${this.helperManager.getHelperName("interopRequireWildcard")}(`;this.tokens.replaceToken(`Promise.resolve().then(() => ${r}require`);let s=this.tokens.currentToken().contextId;if(s==null)throw new Error("Expected context ID on dynamic import invocation.");for(this.tokens.copyToken();!this.tokens.matchesContextIdAndLabel(n.parenR,s);)this.rootTransformer.processToken();this.tokens.replaceToken(r?")))":"))");return}if(this.removeImportAndDetectIfShouldElide())this.tokens.removeToken();else{let r=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(r)),this.tokens.appendCode(this.importProcessor.claimImportCode(r))}ft(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}removeImportAndDetectIfShouldElide(){if(this.tokens.removeInitialToken(),this.tokens.matchesContextual(l._type)&&!this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._from))return this.removeRemainingImport(),!0;if(this.tokens.matches1(n.name)||this.tokens.matches1(n.star))return this.removeRemainingImport(),!1;if(this.tokens.matches1(n.string))return!1;let t=!1,r=!1;for(;!this.tokens.matches1(n.string);)(!t&&this.tokens.matches1(n.braceL)||this.tokens.matches1(n.comma))&&(this.tokens.removeToken(),this.tokens.matches1(n.braceR)||(r=!0),(this.tokens.matches2(n.name,n.comma)||this.tokens.matches2(n.name,n.braceR)||this.tokens.matches4(n.name,n.name,n.name,n.comma)||this.tokens.matches4(n.name,n.name,n.name,n.braceR))&&(t=!0)),this.tokens.removeToken();return this.keepUnusedImports?!1:this.isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?r&&!t:!1}removeRemainingImport(){for(;!this.tokens.matches1(n.string);)this.tokens.removeToken()}processIdentifier(){let t=this.tokens.currentToken();if(t.shadowsGlobal)return!1;if(t.identifierRole===R.ObjectShorthand)return this.processObjectShorthand();if(t.identifierRole!==R.Access)return!1;let r=this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(t));if(!r)return!1;let s=this.tokens.currentIndex()+1;for(;s<this.tokens.tokens.length&&this.tokens.tokens[s].type===n.parenR;)s++;return this.tokens.tokens[s].type===n.parenL?this.tokens.tokenAtRelativeIndex(1).type===n.parenL&&this.tokens.tokenAtRelativeIndex(-1).type!==n._new?(this.tokens.replaceToken(`${r}.call(void 0, `),this.tokens.removeToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR)):this.tokens.replaceToken(`(0, ${r})`):this.tokens.replaceToken(r),!0}processObjectShorthand(){let t=this.tokens.identifierName(),r=this.importProcessor.getIdentifierReplacement(t);return r?(this.tokens.replaceToken(`${t}: ${r}`),!0):!1}processExport(){if(this.tokens.matches2(n._export,n._enum)||this.tokens.matches3(n._export,n._const,n._enum))return this.hadNamedExport=!0,!1;if(this.tokens.matches2(n._export,n._default))return this.tokens.matches3(n._export,n._default,n._enum)?(this.hadDefaultExport=!0,!1):(this.processExportDefault(),!0);if(this.tokens.matches2(n._export,n.braceL))return this.processExportBindings(),!0;if(this.tokens.matches2(n._export,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(n.braceL)){for(;!this.tokens.matches1(n.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(n._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(l._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),ft(this.tokens)),!0}if(this.hadNamedExport=!0,this.tokens.matches2(n._export,n._var)||this.tokens.matches2(n._export,n._let)||this.tokens.matches2(n._export,n._const))return this.processExportVar(),!0;if(this.tokens.matches2(n._export,n._function)||this.tokens.matches3(n._export,n.name,n._function))return this.processExportFunction(),!0;if(this.tokens.matches2(n._export,n._class)||this.tokens.matches3(n._export,n._abstract,n._class)||this.tokens.matches2(n._export,n.at))return this.processExportClass(),!0;if(this.tokens.matches2(n._export,n.star))return this.processExportStar(),!0;throw new Error("Unrecognized export syntax.")}processAssignment(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t-1];if(r.isType||r.type!==n.name||r.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,n.dot)||t>=2&&[n._var,n._let,n._const].includes(this.tokens.tokens[t-2].type))return!1;let s=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(r));return s?(this.tokens.copyToken(),this.tokens.appendCode(` ${s} =`),!0):!1}processComplexAssignment(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t-1];if(r.type!==n.name||r.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,n.dot))return!1;let s=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(r));return s?(this.tokens.appendCode(` = ${s}`),this.tokens.copyToken(),!0):!1}processPreIncDec(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t+1];if(r.type!==n.name||r.shadowsGlobal||t+2<this.tokens.tokens.length&&(this.tokens.matches1AtIndex(t+2,n.dot)||this.tokens.matches1AtIndex(t+2,n.bracketL)||this.tokens.matches1AtIndex(t+2,n.parenL)))return!1;let s=this.tokens.identifierNameForToken(r),i=this.importProcessor.resolveExportBinding(s);return i?(this.tokens.appendCode(`${i} = `),this.tokens.copyToken(),!0):!1}processPostIncDec(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t],s=this.tokens.tokens[t+1];if(r.type!==n.name||r.shadowsGlobal||t>=1&&this.tokens.matches1AtIndex(t-1,n.dot))return!1;let i=this.tokens.identifierNameForToken(r),a=this.importProcessor.resolveExportBinding(i);if(!a)return!1;let A=this.tokens.rawCodeForToken(s),u=this.importProcessor.getIdentifierReplacement(i)||i;if(A==="++")this.tokens.replaceToken(`(${u} = ${a} = ${u} + 1, ${u} - 1)`);else if(A==="--")this.tokens.replaceToken(`(${u} = ${a} = ${u} - 1, ${u} + 1)`);else throw new Error(`Unexpected operator: ${A}`);return this.tokens.removeToken(),!0}processExportDefault(){let t=!0;if(this.tokens.matches4(n._export,n._default,n._function,n.name)||this.tokens.matches5(n._export,n._default,n.name,n._function,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._async)){this.tokens.removeInitialToken(),this.tokens.removeToken();let r=this.processNamedFunction();this.tokens.appendCode(` exports.default = ${r};`)}else if(this.tokens.matches4(n._export,n._default,n._class,n.name)||this.tokens.matches5(n._export,n._default,n._abstract,n._class,n.name)||this.tokens.matches3(n._export,n._default,n.at)){this.tokens.removeInitialToken(),this.tokens.removeToken(),this.copyDecorators(),this.tokens.matches1(n._abstract)&&this.tokens.removeToken();let r=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.default = ${r};`)}else if(vn(this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))t=!1,this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.removeToken();else if(this.reactHotLoaderTransformer){let r=this.nameManager.claimFreeName("_default");this.tokens.replaceToken(`let ${r}; exports.`),this.tokens.copyToken(),this.tokens.appendCode(` = ${r} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(r)}else this.tokens.replaceToken("exports."),this.tokens.copyToken(),this.tokens.appendCode(" =");t&&(this.hadDefaultExport=!0)}copyDecorators(){for(;this.tokens.matches1(n.at);)if(this.tokens.copyToken(),this.tokens.matches1(n.parenL))this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR);else{for(this.tokens.copyExpectedToken(n.name);this.tokens.matches1(n.dot);)this.tokens.copyExpectedToken(n.dot),this.tokens.copyExpectedToken(n.name);this.tokens.matches1(n.parenL)&&(this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR))}}processExportVar(){this.isSimpleExportVar()?this.processSimpleExportVar():this.processComplexExportVar()}isSimpleExportVar(){let t=this.tokens.currentIndex();if(t++,t++,!this.tokens.matches1AtIndex(t,n.name))return!1;for(t++;t<this.tokens.tokens.length&&this.tokens.tokens[t].isType;)t++;return!!this.tokens.matches1AtIndex(t,n.eq)}processSimpleExportVar(){this.tokens.removeInitialToken(),this.tokens.copyToken();let t=this.tokens.identifierName();for(;!this.tokens.matches1(n.eq);)this.rootTransformer.processToken();let r=this.tokens.currentToken().rhsEndIndex;if(r==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<r;)this.rootTransformer.processToken();this.tokens.appendCode(`; exports.${t} = ${t}`)}processComplexExportVar(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.matches1(n.braceL);t&&this.tokens.appendCode("(");let r=0;for(;;)if(this.tokens.matches1(n.braceL)||this.tokens.matches1(n.dollarBraceL)||this.tokens.matches1(n.bracketL))r++,this.tokens.copyToken();else if(this.tokens.matches1(n.braceR)||this.tokens.matches1(n.bracketR))r--,this.tokens.copyToken();else{if(r===0&&!this.tokens.matches1(n.name)&&!this.tokens.currentToken().isType)break;if(this.tokens.matches1(n.eq)){let s=this.tokens.currentToken().rhsEndIndex;if(s==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<s;)this.rootTransformer.processToken()}else{let s=this.tokens.currentToken();if(Kn(s)){let i=this.tokens.identifierName(),a=this.importProcessor.getIdentifierReplacement(i);if(a===null)throw new Error(`Expected a replacement for ${i} in \`export var\` syntax.`);Aa(s)&&(a=`${i}: ${a}`),this.tokens.replaceToken(a)}else this.rootTransformer.processToken()}}if(t){let s=this.tokens.currentToken().rhsEndIndex;if(s==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<s;)this.rootTransformer.processToken();this.tokens.appendCode(")")}}processExportFunction(){this.tokens.replaceToken("");let t=this.processNamedFunction();this.tokens.appendCode(` exports.${t} = ${t};`)}processNamedFunction(){if(this.tokens.matches1(n._function))this.tokens.copyToken();else if(this.tokens.matches2(n.name,n._function)){if(!this.tokens.matchesContextual(l._async))throw new Error("Expected async keyword in function export.");this.tokens.copyToken(),this.tokens.copyToken()}if(this.tokens.matches1(n.star)&&this.tokens.copyToken(),!this.tokens.matches1(n.name))throw new Error("Expected identifier for exported function name.");let t=this.tokens.identifierName();if(this.tokens.copyToken(),this.tokens.currentToken().isType)for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),this.rootTransformer.processPossibleTypeRange(),this.tokens.copyExpectedToken(n.braceL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.braceR),t}processExportClass(){this.tokens.removeInitialToken(),this.copyDecorators(),this.tokens.matches1(n._abstract)&&this.tokens.removeToken();let t=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.${t} = ${t};`)}processExportBindings(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=yn(this.tokens),r=[];for(;;){if(this.tokens.matches1(n.braceR)){this.tokens.removeToken();break}let s=Ze(this.tokens);for(;this.tokens.currentIndex()<s.endIndex;)this.tokens.removeToken();if(!(s.isType||!t&&this.shouldElideExportedIdentifier(s.leftName))){let a=s.rightName;a==="default"?this.hadDefaultExport=!0:this.hadNamedExport=!0;let A=s.leftName,u=this.importProcessor.getIdentifierReplacement(A);r.push(`exports.${a} = ${u||A};`)}if(this.tokens.matches1(n.braceR)){this.tokens.removeToken();break}if(this.tokens.matches2(n.comma,n.braceR)){this.tokens.removeToken(),this.tokens.removeToken();break}else if(this.tokens.matches1(n.comma))this.tokens.removeToken();else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`)}if(this.tokens.matchesContextual(l._from)){this.tokens.removeToken();let s=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(s)),ft(this.tokens)}else this.tokens.appendCode(r.join(" "));this.tokens.matches1(n.semi)&&this.tokens.removeToken()}processExportStar(){for(this.tokens.removeInitialToken();!this.tokens.matches1(n.string);)this.tokens.removeToken();let t=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(t)),ft(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}shouldElideExportedIdentifier(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.declarationInfo.valueDeclarations.has(t)}};var _n=class extends ue{constructor(t,r,s,i,a,A,u,g){super(),this.tokens=t,this.nameManager=r,this.helperManager=s,this.reactHotLoaderTransformer=i,this.isTypeScriptTransformEnabled=a,this.isFlowTransformEnabled=A,this.keepUnusedImports=u,this.nonTypeIdentifiers=a&&!u?Xn(t,g):new Set,this.declarationInfo=a&&!u?xn(t):yr,this.injectCreateRequireForImportRequire=!!g.injectCreateRequireForImportRequire}process(){if(this.tokens.matches3(n._import,n.name,n.eq))return this.processImportEquals();if(this.tokens.matches4(n._import,n.name,n.name,n.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){this.tokens.removeInitialToken();for(let t=0;t<7;t++)this.tokens.removeToken();return!0}if(this.tokens.matches2(n._export,n.eq))return this.tokens.replaceToken("module.exports"),!0;if(this.tokens.matches5(n._export,n._import,n.name,n.name,n.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._type)){this.tokens.removeInitialToken();for(let t=0;t<8;t++)this.tokens.removeToken();return!0}if(this.tokens.matches1(n._import))return this.processImport();if(this.tokens.matches2(n._export,n._default))return this.processExportDefault();if(this.tokens.matches2(n._export,n.braceL))return this.processNamedExports();if(this.tokens.matches2(n._export,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(n.braceL)){for(;!this.tokens.matches1(n.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(n._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(l._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),ft(this.tokens)),!0}return!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.shouldAutomaticallyElideImportedName(t)?kn(this.tokens):this.injectCreateRequireForImportRequire?(this.tokens.replaceToken("const"),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.replaceToken(this.helperManager.getHelperName("require"))):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(n._import,n.parenL))return!1;let t=this.tokens.snapshot();if(this.removeImportTypeBindings()){for(this.tokens.restoreToSnapshot(t);!this.tokens.matches1(n.string);)this.tokens.removeToken();this.tokens.removeToken(),ft(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}return!0}removeImportTypeBindings(){if(this.tokens.copyExpectedToken(n._import),this.tokens.matchesContextual(l._type)&&!this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._from))return!0;if(this.tokens.matches1(n.string))return this.tokens.copyToken(),!1;this.tokens.matchesContextual(l._module)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._from)&&this.tokens.copyToken();let t=!1,r=!1,s=!1;if(this.tokens.matches1(n.name)&&(this.shouldAutomaticallyElideImportedName(this.tokens.identifierName())?(this.tokens.removeToken(),this.tokens.matches1(n.comma)&&this.tokens.removeToken()):(t=!0,this.tokens.copyToken(),this.tokens.matches1(n.comma)&&(s=!0,this.tokens.removeToken()))),this.tokens.matches1(n.star))this.shouldAutomaticallyElideImportedName(this.tokens.identifierNameAtRelativeIndex(2))?(this.tokens.removeToken(),this.tokens.removeToken(),this.tokens.removeToken()):(s&&this.tokens.appendCode(","),t=!0,this.tokens.copyExpectedToken(n.star),this.tokens.copyExpectedToken(n.name),this.tokens.copyExpectedToken(n.name));else if(this.tokens.matches1(n.braceL)){for(s&&this.tokens.appendCode(","),this.tokens.copyToken();!this.tokens.matches1(n.braceR);){r=!0;let i=Ze(this.tokens);if(i.isType||this.shouldAutomaticallyElideImportedName(i.rightName)){for(;this.tokens.currentIndex()<i.endIndex;)this.tokens.removeToken();this.tokens.matches1(n.comma)&&this.tokens.removeToken()}else{for(t=!0;this.tokens.currentIndex()<i.endIndex;)this.tokens.copyToken();this.tokens.matches1(n.comma)&&this.tokens.copyToken()}}this.tokens.copyExpectedToken(n.braceR)}return this.keepUnusedImports?!1:this.isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?r&&!t:!1}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}processExportDefault(){if(vn(this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))return this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.removeToken(),!0;if(!(this.tokens.matches4(n._export,n._default,n._function,n.name)||this.tokens.matches5(n._export,n._default,n.name,n._function,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._async)||this.tokens.matches4(n._export,n._default,n._class,n.name)||this.tokens.matches5(n._export,n._default,n._abstract,n._class,n.name))&&this.reactHotLoaderTransformer){let r=this.nameManager.claimFreeName("_default");return this.tokens.replaceToken(`let ${r}; export`),this.tokens.copyToken(),this.tokens.appendCode(` ${r} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(r),!0}return!1}processNamedExports(){if(!this.isTypeScriptTransformEnabled)return!1;this.tokens.copyExpectedToken(n._export),this.tokens.copyExpectedToken(n.braceL);let t=yn(this.tokens),r=!1;for(;!this.tokens.matches1(n.braceR);){let s=Ze(this.tokens);if(s.isType||!t&&this.shouldElideExportedName(s.leftName)){for(;this.tokens.currentIndex()<s.endIndex;)this.tokens.removeToken();this.tokens.matches1(n.comma)&&this.tokens.removeToken()}else{for(r=!0;this.tokens.currentIndex()<s.endIndex;)this.tokens.copyToken();this.tokens.matches1(n.comma)&&this.tokens.copyToken()}}return this.tokens.copyExpectedToken(n.braceR),!this.keepUnusedImports&&t&&!r&&(this.tokens.removeToken(),this.tokens.removeToken(),ft(this.tokens)),!0}shouldElideExportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&this.declarationInfo.typeDeclarations.has(t)&&!this.declarationInfo.valueDeclarations.has(t)}};var bn=class extends ue{constructor(t,r,s){super(),this.rootTransformer=t,this.tokens=r,this.isImportsTransformEnabled=s}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(n._enum)?(this.processEnum(),!0):this.tokens.matches2(n._export,n._enum)?(this.processNamedExportEnum(),!0):this.tokens.matches3(n._export,n._default,n._enum)?(this.processDefaultExportEnum(),!0):!1}processNamedExportEnum(){if(this.isImportsTransformEnabled){this.tokens.removeInitialToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.tokens.appendCode(` exports.${t} = ${t};`)}else this.tokens.copyToken(),this.processEnum()}processDefaultExportEnum(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.isImportsTransformEnabled?this.tokens.appendCode(` exports.default = ${t};`):this.tokens.appendCode(` export default ${t};`)}processEnum(){this.tokens.replaceToken("const"),this.tokens.copyExpectedToken(n.name);let t=!1;this.tokens.matchesContextual(l._of)&&(this.tokens.removeToken(),t=this.tokens.matchesContextual(l._symbol),this.tokens.removeToken());let r=this.tokens.matches3(n.braceL,n.name,n.eq);this.tokens.appendCode(' = require("flow-enums-runtime")');let s=!t&&!r;for(this.tokens.replaceTokenTrimmingLeftWhitespace(s?".Mirrored([":"({");!this.tokens.matches1(n.braceR);){if(this.tokens.matches1(n.ellipsis)){this.tokens.removeToken();break}this.processEnumElement(t,r),this.tokens.matches1(n.comma)&&this.tokens.copyToken()}this.tokens.replaceToken(s?"]);":"});")}processEnumElement(t,r){if(t){let s=this.tokens.identifierName();this.tokens.copyToken(),this.tokens.appendCode(`: Symbol("${s}")`)}else r?(this.tokens.copyToken(),this.tokens.replaceTokenTrimmingLeftWhitespace(":"),this.tokens.copyToken()):this.tokens.replaceToken(`"${this.tokens.identifierName()}"`)}};function qf(e){let t,r=e[0],s=1;for(;s<e.length;){let i=e[s],a=e[s+1];if(s+=2,(i==="optionalAccess"||i==="optionalCall")&&r==null)return;i==="access"||i==="optionalAccess"?(t=r,r=a(r)):(i==="call"||i==="optionalCall")&&(r=a((...A)=>r.call(t,...A)),t=void 0)}return r}var vr="jest",Yf=["mock","unmock","enableAutomock","disableAutomock"],Sn=class e extends ue{__init(){this.hoistedFunctionNames=[]}constructor(t,r,s,i){super(),this.rootTransformer=t,this.tokens=r,this.nameManager=s,this.importProcessor=i,e.prototype.__init.call(this)}process(){return this.tokens.currentToken().scopeDepth===0&&this.tokens.matches4(n.name,n.dot,n.name,n.parenL)&&this.tokens.identifierName()===vr?qf([this,"access",t=>t.importProcessor,"optionalAccess",t=>t.getGlobalNames,"call",t=>t(),"optionalAccess",t=>t.has,"call",t=>t(vr)])?!1:this.extractHoistedCalls():!1}getHoistedCode(){return this.hoistedFunctionNames.length>0?this.hoistedFunctionNames.map(t=>`${t}();`).join(""):""}extractHoistedCalls(){this.tokens.removeToken();let t=!1;for(;this.tokens.matches3(n.dot,n.name,n.parenL);){let r=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);if(Yf.includes(r)){let i=this.nameManager.claimFreeName("__jestHoist");this.hoistedFunctionNames.push(i),this.tokens.replaceToken(`function ${i}(){${vr}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),this.tokens.appendCode(";}"),t=!1}else t?this.tokens.copyToken():this.tokens.replaceToken(`${vr}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),t=!0}return!0}};var Tn=class extends ue{constructor(t){super(),this.tokens=t}process(){if(this.tokens.matches1(n.num)){let t=this.tokens.currentTokenCode();if(t.includes("_"))return this.tokens.replaceToken(t.replace(/_/g,"")),!0}return!1}};var Nn=class extends ue{constructor(t,r){super(),this.tokens=t,this.nameManager=r}process(){return this.tokens.matches2(n._catch,n.braceL)?(this.tokens.copyToken(),this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`),!0):!1}};var Rn=class extends ue{constructor(t,r){super(),this.tokens=t,this.nameManager=r}process(){if(this.tokens.matches1(n.nullishCoalescing)){let s=this.tokens.currentToken();return this.tokens.tokens[s.nullishStartIndex].isAsyncOperation?this.tokens.replaceTokenTrimmingLeftWhitespace(", async () => ("):this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("),!0}if(this.tokens.matches1(n._delete)&&this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart)return this.tokens.removeInitialToken(),!0;let r=this.tokens.currentToken().subscriptStartIndex;if(r!=null&&this.tokens.tokens[r].isOptionalChainStart&&this.tokens.tokenAtRelativeIndex(-1).type!==n._super){let s=this.nameManager.claimFreeName("_"),i;if(r>0&&this.tokens.matches1AtIndex(r-1,n._delete)&&this.isLastSubscriptInChain()?i=`${s} => delete ${s}`:i=`${s} => ${s}`,this.tokens.tokens[r].isAsyncOperation&&(i=`async ${i}`),this.tokens.matches2(n.questionDot,n.parenL)||this.tokens.matches2(n.questionDot,n.lessThan))this.justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${i}`);else if(this.tokens.matches2(n.questionDot,n.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${i}`);else if(this.tokens.matches1(n.questionDot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${i}.`);else if(this.tokens.matches1(n.dot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${i}.`);else if(this.tokens.matches1(n.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${i}[`);else if(this.tokens.matches1(n.parenL))this.justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'call', ${i}(`);else throw new Error("Unexpected subscript operator in optional chain.");return!0}return!1}isLastSubscriptInChain(){let t=0;for(let r=this.tokens.currentIndex()+1;;r++){if(r>=this.tokens.tokens.length)throw new Error("Reached the end of the code while finding the end of the access chain.");if(this.tokens.tokens[r].isOptionalChainStart?t++:this.tokens.tokens[r].isOptionalChainEnd&&t--,t<0)return!0;if(t===0&&this.tokens.tokens[r].subscriptStartIndex!=null)return!1}}justSkippedSuper(){let t=0,r=this.tokens.currentIndex()-1;for(;;){if(r<0)throw new Error("Reached the start of the code while finding the start of the access chain.");if(this.tokens.tokens[r].isOptionalChainStart?t--:this.tokens.tokens[r].isOptionalChainEnd&&t++,t<0)return!1;if(t===0&&this.tokens.tokens[r].subscriptStartIndex!=null)return this.tokens.tokens[r-1].type===n._super;r--}}};var Ln=class extends ue{constructor(t,r,s,i){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.options=i}process(){let t=this.tokens.currentIndex();if(this.tokens.identifierName()==="createReactClass"){let r=this.importProcessor&&this.importProcessor.getIdentifierReplacement("createReactClass");return r?this.tokens.replaceToken(`(0, ${r})`):this.tokens.copyToken(),this.tryProcessCreateClassCall(t),!0}if(this.tokens.matches3(n.name,n.dot,n.name)&&this.tokens.identifierName()==="React"&&this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+2)==="createClass"){let r=this.importProcessor&&this.importProcessor.getIdentifierReplacement("React")||"React";return r?(this.tokens.replaceToken(r),this.tokens.copyToken(),this.tokens.copyToken()):(this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.copyToken()),this.tryProcessCreateClassCall(t),!0}return!1}tryProcessCreateClassCall(t){let r=this.findDisplayName(t);r&&this.classNeedsDisplayName()&&(this.tokens.copyExpectedToken(n.parenL),this.tokens.copyExpectedToken(n.braceL),this.tokens.appendCode(`displayName: '${r}',`),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.braceR),this.tokens.copyExpectedToken(n.parenR))}findDisplayName(t){return t<2?null:this.tokens.matches2AtIndex(t-2,n.name,n.eq)?this.tokens.identifierNameAtIndex(t-2):t>=2&&this.tokens.tokens[t-2].identifierRole===R.ObjectKey?this.tokens.identifierNameAtIndex(t-2):this.tokens.matches2AtIndex(t-2,n._export,n._default)?this.getDisplayNameFromFilename():null}getDisplayNameFromFilename(){let r=(this.options.filePath||"unknown").split("/"),s=r[r.length-1],i=s.lastIndexOf("."),a=i===-1?s:s.slice(0,i);return a==="index"&&r[r.length-2]?r[r.length-2]:a}classNeedsDisplayName(){let t=this.tokens.currentIndex();if(!this.tokens.matches2(n.parenL,n.braceL))return!1;let r=t+1,s=this.tokens.tokens[r].contextId;if(s==null)throw new Error("Expected non-null context ID on object open-brace.");for(;t<this.tokens.tokens.length;t++){let i=this.tokens.tokens[t];if(i.type===n.braceR&&i.contextId===s){t++;break}if(this.tokens.identifierNameAtIndex(t)==="displayName"&&this.tokens.tokens[t].identifierRole===R.ObjectKey&&i.contextId===s)return!1}if(t===this.tokens.tokens.length)throw new Error("Unexpected end of input when processing React class.");return this.tokens.matches1AtIndex(t,n.parenR)||this.tokens.matches2AtIndex(t,n.comma,n.parenR)}};var Mn=class e extends ue{__init(){this.extractedDefaultExportName=null}constructor(t,r){super(),this.tokens=t,this.filePath=r,e.prototype.__init.call(this)}setExtractedDefaultExportName(t){this.extractedDefaultExportName=t}getPrefixCode(){return`
      (function () {
        var enterModule = require('react-hot-loader').enterModule;
        enterModule && enterModule(module);
      })();`.replace(/\s+/g," ").trim()}getSuffixCode(){let t=new Set;for(let s of this.tokens.tokens)!s.isType&&Wn(s)&&s.identifierRole!==R.ImportDeclaration&&t.add(this.tokens.identifierNameForToken(s));let r=Array.from(t).map(s=>({variableName:s,uniqueLocalName:s}));return this.extractedDefaultExportName&&r.push({variableName:this.extractedDefaultExportName,uniqueLocalName:"default"}),`
;(function () {
  var reactHotLoader = require('react-hot-loader').default;
  var leaveModule = require('react-hot-loader').leaveModule;
  if (!reactHotLoader) {
    return;
  }
${r.map(({variableName:s,uniqueLocalName:i})=>`  reactHotLoader.register(${s}, "${i}", ${JSON.stringify(this.filePath||"")});`).join(`
`)}
  leaveModule(module);
})();`}process(){return!1}};var $f=new Set(["break","case","catch","class","const","continue","debugger","default","delete","do","else","export","extends","finally","for","function","if","import","in","instanceof","new","return","super","switch","this","throw","try","typeof","var","void","while","with","yield","enum","implements","interface","let","package","private","protected","public","static","await","false","null","true"]);function Dr(e){if(e.length===0||!at[e.charCodeAt(0)])return!1;for(let t=1;t<e.length;t++)if(!Ne[e.charCodeAt(t)])return!1;return!$f.has(e)}var Fn=class extends ue{constructor(t,r,s){super(),this.rootTransformer=t,this.tokens=r,this.isImportsTransformEnabled=s}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(n._public)||this.tokens.matches1(n._protected)||this.tokens.matches1(n._private)||this.tokens.matches1(n._abstract)||this.tokens.matches1(n._readonly)||this.tokens.matches1(n._override)||this.tokens.matches1(n.nonNullAssertion)?(this.tokens.removeInitialToken(),!0):this.tokens.matches1(n._enum)||this.tokens.matches2(n._const,n._enum)?(this.processEnum(),!0):this.tokens.matches2(n._export,n._enum)||this.tokens.matches3(n._export,n._const,n._enum)?(this.processEnum(!0),!0):!1}processEnum(t=!1){for(this.tokens.removeInitialToken();this.tokens.matches1(n._const)||this.tokens.matches1(n._enum);)this.tokens.removeToken();let r=this.tokens.identifierName();this.tokens.removeToken(),t&&!this.isImportsTransformEnabled&&this.tokens.appendCode("export "),this.tokens.appendCode(`var ${r}; (function (${r})`),this.tokens.copyExpectedToken(n.braceL),this.processEnumBody(r),this.tokens.copyExpectedToken(n.braceR),t&&this.isImportsTransformEnabled?this.tokens.appendCode(`)(${r} || (exports.${r} = ${r} = {}));`):this.tokens.appendCode(`)(${r} || (${r} = {}));`)}processEnumBody(t){let r=null;for(;!this.tokens.matches1(n.braceR);){let{nameStringCode:s,variableName:i}=this.extractEnumKeyInfo(this.tokens.currentToken());this.tokens.removeInitialToken(),this.tokens.matches3(n.eq,n.string,n.comma)||this.tokens.matches3(n.eq,n.string,n.braceR)?this.processStringLiteralEnumMember(t,s,i):this.tokens.matches1(n.eq)?this.processExplicitValueEnumMember(t,s,i):this.processImplicitValueEnumMember(t,s,i,r),this.tokens.matches1(n.comma)&&this.tokens.removeToken(),i!=null?r=i:r=`${t}[${s}]`}}extractEnumKeyInfo(t){if(t.type===n.name){let r=this.tokens.identifierNameForToken(t);return{nameStringCode:`"${r}"`,variableName:Dr(r)?r:null}}else if(t.type===n.string){let r=this.tokens.stringValueForToken(t);return{nameStringCode:this.tokens.code.slice(t.start,t.end),variableName:Dr(r)?r:null}}else throw new Error("Expected name or string at beginning of enum element.")}processStringLiteralEnumMember(t,r,s){s!=null?(this.tokens.appendCode(`const ${s}`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(`; ${t}[${r}] = ${s};`)):(this.tokens.appendCode(`${t}[${r}]`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(";"))}processExplicitValueEnumMember(t,r,s){let i=this.tokens.currentToken().rhsEndIndex;if(i==null)throw new Error("Expected rhsEndIndex on enum assign.");if(s!=null){for(this.tokens.appendCode(`const ${s}`),this.tokens.copyToken();this.tokens.currentIndex()<i;)this.rootTransformer.processToken();this.tokens.appendCode(`; ${t}[${t}[${r}] = ${s}] = ${r};`)}else{for(this.tokens.appendCode(`${t}[${t}[${r}]`),this.tokens.copyToken();this.tokens.currentIndex()<i;)this.rootTransformer.processToken();this.tokens.appendCode(`] = ${r};`)}}processImplicitValueEnumMember(t,r,s,i){let a=i!=null?`${i} + 1`:"0";s!=null&&(this.tokens.appendCode(`const ${s} = ${a}; `),a=s),this.tokens.appendCode(`${t}[${t}[${r}] = ${a}] = ${r};`)}};var Pn=class e{__init(){this.transformers=[]}__init2(){this.generatedVariables=[]}constructor(t,r,s,i){e.prototype.__init.call(this),e.prototype.__init2.call(this),this.nameManager=t.nameManager,this.helperManager=t.helperManager;let{tokenProcessor:a,importProcessor:A}=t;this.tokens=a,this.isImportsTransformEnabled=r.includes("imports"),this.isReactHotLoaderTransformEnabled=r.includes("react-hot-loader"),this.disableESTransforms=!!i.disableESTransforms,i.disableESTransforms||(this.transformers.push(new Rn(a,this.nameManager)),this.transformers.push(new Tn(a)),this.transformers.push(new Nn(a,this.nameManager))),r.includes("jsx")&&(i.jsxRuntime!=="preserve"&&this.transformers.push(new sn(this,a,A,this.nameManager,i)),this.transformers.push(new Ln(this,a,A,i)));let u=null;if(r.includes("react-hot-loader")){if(!i.filePath)throw new Error("filePath is required when using the react-hot-loader transform.");u=new Mn(a,i.filePath),this.transformers.push(u)}if(r.includes("imports")){if(A===null)throw new Error("Expected non-null importProcessor with imports transform enabled.");this.transformers.push(new Dn(this,a,A,this.nameManager,this.helperManager,u,s,!!i.enableLegacyTypeScriptModuleInterop,r.includes("typescript"),r.includes("flow"),!!i.preserveDynamicImport,!!i.keepUnusedImports))}else this.transformers.push(new _n(a,this.nameManager,this.helperManager,u,r.includes("typescript"),r.includes("flow"),!!i.keepUnusedImports,i));r.includes("flow")&&this.transformers.push(new bn(this,a,r.includes("imports"))),r.includes("typescript")&&this.transformers.push(new Fn(this,a,r.includes("imports"))),r.includes("jest")&&this.transformers.push(new Sn(this,a,this.nameManager,A))}transform(){this.tokens.reset(),this.processBalancedCode();let r=this.isImportsTransformEnabled?'"use strict";':"";for(let A of this.transformers)r+=A.getPrefixCode();r+=this.helperManager.emitHelpers(),r+=this.generatedVariables.map(A=>` var ${A};`).join("");for(let A of this.transformers)r+=A.getHoistedCode();let s="";for(let A of this.transformers)s+=A.getSuffixCode();let i=this.tokens.finish(),{code:a}=i;if(a.startsWith("#!")){let A=a.indexOf(`
`);return A===-1&&(A=a.length,a+=`
`),{code:a.slice(0,A+1)+r+a.slice(A+1)+s,mappings:this.shiftMappings(i.mappings,r.length)}}else return{code:r+a+s,mappings:this.shiftMappings(i.mappings,r.length)}}processBalancedCode(){let t=0,r=0;for(;!this.tokens.isAtEnd();){if(this.tokens.matches1(n.braceL)||this.tokens.matches1(n.dollarBraceL))t++;else if(this.tokens.matches1(n.braceR)){if(t===0)return;t--}if(this.tokens.matches1(n.parenL))r++;else if(this.tokens.matches1(n.parenR)){if(r===0)return;r--}this.processToken()}}processToken(){if(this.tokens.matches1(n._class)){this.processClass();return}for(let t of this.transformers)if(t.process())return;this.tokens.copyToken()}processNamedClass(){if(!this.tokens.matches2(n._class,n.name))throw new Error("Expected identifier for exported class name.");let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.processClass(),t}processClass(){let t=ui(this,this.tokens,this.nameManager,this.disableESTransforms),r=(t.headerInfo.isExpression||!t.headerInfo.className)&&t.staticInitializerNames.length+t.instanceInitializerNames.length>0,s=t.headerInfo.className;r&&(s=this.nameManager.claimFreeName("_class"),this.generatedVariables.push(s),this.tokens.appendCode(` (${s} =`));let a=this.tokens.currentToken().contextId;if(a==null)throw new Error("Expected class to have a context ID.");for(this.tokens.copyExpectedToken(n._class);!this.tokens.matchesContextIdAndLabel(n.braceL,a);)this.processToken();this.processClassBody(t,s);let A=t.staticInitializerNames.map(u=>`${s}.${u}()`);r?this.tokens.appendCode(`, ${A.map(u=>`${u}, `).join("")}${s})`):t.staticInitializerNames.length>0&&this.tokens.appendCode(` ${A.map(u=>`${u};`).join(" ")}`)}processClassBody(t,r){let{headerInfo:s,constructorInsertPos:i,constructorInitializerStatements:a,fields:A,instanceInitializerNames:u,rangesToRemove:g}=t,h=0,f=0,Q=this.tokens.currentToken().contextId;if(Q==null)throw new Error("Expected non-null context ID on class.");this.tokens.copyExpectedToken(n.braceL),this.isReactHotLoaderTransformEnabled&&this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");let C=a.length+u.length>0;if(i===null&&C){let w=this.makeConstructorInitCode(a,u,r);if(s.hasSuperclass){let x=this.nameManager.claimFreeName("args");this.tokens.appendCode(`constructor(...${x}) { super(...${x}); ${w}; }`)}else this.tokens.appendCode(`constructor() { ${w}; }`)}for(;!this.tokens.matchesContextIdAndLabel(n.braceR,Q);)if(h<A.length&&this.tokens.currentIndex()===A[h].start){let w=!1;for(this.tokens.matches1(n.bracketL)?this.tokens.copyTokenWithPrefix(`${A[h].initializerName}() {this`):this.tokens.matches1(n.string)||this.tokens.matches1(n.num)?(this.tokens.copyTokenWithPrefix(`${A[h].initializerName}() {this[`),w=!0):this.tokens.copyTokenWithPrefix(`${A[h].initializerName}() {this.`);this.tokens.currentIndex()<A[h].end;)w&&this.tokens.currentIndex()===A[h].equalsIndex&&this.tokens.appendCode("]"),this.processToken();this.tokens.appendCode("}"),h++}else if(f<g.length&&this.tokens.currentIndex()>=g[f].start){for(this.tokens.currentIndex()<g[f].end&&this.tokens.removeInitialToken();this.tokens.currentIndex()<g[f].end;)this.tokens.removeToken();f++}else this.tokens.currentIndex()===i?(this.tokens.copyToken(),C&&this.tokens.appendCode(`;${this.makeConstructorInitCode(a,u,r)};`),this.processToken()):this.processToken();this.tokens.copyExpectedToken(n.braceR)}makeConstructorInitCode(t,r,s){return[...t,...r.map(i=>`${s}.prototype.${i}.call(this)`)].join(";")}processPossibleArrowParamEnd(){if(this.tokens.matches2(n.parenR,n.colon)&&this.tokens.tokenAtRelativeIndex(1).isType){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].isType;)t++;if(this.tokens.matches1AtIndex(t,n.arrow)){for(this.tokens.removeInitialToken();this.tokens.currentIndex()<t;)this.tokens.removeToken();return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"),!0}}return!1}processPossibleAsyncArrowWithTypeParams(){if(!this.tokens.matchesContextual(l._async)&&!this.tokens.matches1(n._async))return!1;let t=this.tokens.tokenAtRelativeIndex(1);if(t.type!==n.lessThan||!t.isType)return!1;let r=this.tokens.currentIndex()+1;for(;this.tokens.tokens[r].isType;)r++;if(this.tokens.matches1AtIndex(r,n.parenL)){for(this.tokens.replaceToken("async ("),this.tokens.removeInitialToken();this.tokens.currentIndex()<r;)this.tokens.removeToken();return this.tokens.removeToken(),this.processBalancedCode(),this.processToken(),!0}return!1}processPossibleTypeRange(){if(this.tokens.currentToken().isType){for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return!0}return!1}shiftMappings(t,r){for(let s=0;s<t.length;s++){let i=t[s];i!==void 0&&(t[s]=i+r)}return t}};var Kf=On(yA());function pi(e){let t=new Set;for(let r=0;r<e.tokens.length;r++)e.matches1AtIndex(r,n._import)&&!e.matches3AtIndex(r,n._import,n.name,n.eq)&&Wf(e,r,t);return t}function Wf(e,t,r){t++,!e.matches1AtIndex(t,n.parenL)&&(e.matches1AtIndex(t,n.name)&&(r.add(e.identifierNameAtIndex(t)),t++,e.matches1AtIndex(t,n.comma)&&t++),e.matches1AtIndex(t,n.star)&&(t+=2,r.add(e.identifierNameAtIndex(t)),t++),e.matches1AtIndex(t,n.braceL)&&(t++,zf(e,t,r)))}function zf(e,t,r){for(;;){if(e.matches1AtIndex(t,n.braceR))return;let s=Ze(e,t);if(t=s.endIndex,s.isType||r.add(s.rightName),e.matches2AtIndex(t,n.comma,n.braceR))return;if(e.matches1AtIndex(t,n.braceR))return;if(e.matches1AtIndex(t,n.comma))t++;else throw new Error(`Unexpected token: ${JSON.stringify(e.tokens[t])}`)}}function vA(e,t){qa(t);try{let r=Vf(e,t),i=new Pn(r,t.transforms,!!t.enableLegacyBabel5ModuleInterop,t).transform(),a={code:i.code};if(t.sourceMapOptions){if(!t.filePath)throw new Error("filePath must be specified when generating a source map.");a={...a,sourceMap:mo(i,t.filePath,t.sourceMapOptions,e,r.tokenProcessor.tokens)}}return a}catch(r){throw t.filePath&&(r.message=`Error transforming ${t.filePath}: ${r.message}`),r}}function Vf(e,t){let r=t.transforms.includes("jsx"),s=t.transforms.includes("typescript"),i=t.transforms.includes("flow"),a=t.disableESTransforms===!0,A=CA(e,r,s,i),u=A.tokens,g=A.scopes,h=new cn(e,u),f=new tr(h),Q=new wn(e,u,i,a,f),C=!!t.enableLegacyTypeScriptModuleInterop,w=null;return t.transforms.includes("imports")?(w=new on(h,Q,C,t,t.transforms.includes("typescript"),!!t.keepUnusedImports,f),w.preprocessTokens(),nr(Q,g,w.getGlobalNames()),t.transforms.includes("typescript")&&!t.keepUnusedImports&&w.pruneTypeOnlyImports()):t.transforms.includes("typescript")&&!t.keepUnusedImports&&nr(Q,g,pi(Q)),{tokenProcessor:Q,scopes:g,nameManager:h,importProcessor:w,helperManager:f}}var Zf=`(function () {
  'use strict';

  var mockFs = __MOCK_FS_JSON__;
  var PREVIEW_PREFIX = '[tauri preview] ';
  var BASE_DIRS = {
    1: '/app/audio',
    2: '/app/cache',
    3: '/app/config',
    4: '/app/data',
    5: '/app/local-data',
    6: '/home/user/Documents',
    7: '/home/user/Downloads',
    8: '/home/user/Pictures',
    9: '/app/public',
    10: '/home/user/Videos',
    11: '/app/resources',
    12: '/tmp',
    13: '/app/config',
    14: '/app/data',
    15: '/app/local-data',
    16: '/app/cache',
    17: '/app/logs',
    18: '/home/user/Desktop',
    19: '/app/bin',
    20: '/app/fonts'
  };

  var callbacks = new Map();
  var nextCallbackId = 1;
  var eventListeners = new Map();
  var nextEventId = 1;
  var clipboardText = '';
  var clipboardHtml = '';

  function normalizeFsPath(path) {
    var parts = String(path).replace(/\\\\/g, '/').split('/');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part || part === '.') continue;
      if (part === '..') {
        if (out.length) out.pop();
        continue;
      }
      out.push(part);
    }
    return '/' + out.join('/');
  }

  function fsPath(path, options) {
    var raw = String(path);
    if (options && options.baseDir && BASE_DIRS[options.baseDir]) {
      raw = BASE_DIRS[options.baseDir] + '/' + raw.replace(/^\\/+/, '');
    }
    return normalizeFsPath(raw);
  }

  function parentPath(path) {
    if (path === '/') return '/';
    var index = path.lastIndexOf('/');
    return index <= 0 ? '/' : path.slice(0, index);
  }

  function fsInit() {
    var files = new Map();
    var dirs = new Set(['/']);
    var keys = Object.keys(mockFs || {});
    for (var i = 0; i < keys.length; i++) {
      var path = normalizeFsPath(keys[i]);
      files.set(path, new TextEncoder().encode(String(mockFs[keys[i]])));
      var parent = parentPath(path);
      while (parent && parent !== '/') {
        dirs.add(parent);
        parent = parentPath(parent);
      }
    }
    return { files: files, dirs: dirs };
  }

  var fsState = fsInit();

  function fsEnsureParentDirs(path) {
    var parent = parentPath(path);
    while (parent && parent !== '/') {
      fsState.dirs.add(parent);
      parent = parentPath(parent);
    }
  }

  function toBytes(input) {
    if (typeof input === 'string') return new TextEncoder().encode(input);
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    if (Array.isArray(input)) return Uint8Array.from(input);
    return new TextEncoder().encode(String(input));
  }

  function fsRequireFile(path) {
    var bytes = fsState.files.get(path);
    if (!bytes) throw new Error('No such file or directory: ' + path);
    return bytes;
  }

  function fsWriteFile(path, data, options) {
    fsEnsureParentDirs(path);
    fsState.dirs.add(parentPath(path));
    var bytes = toBytes(data);
    if (options && options.append && fsState.files.has(path)) {
      var previous = fsState.files.get(path);
      var merged = new Uint8Array(previous.length + bytes.length);
      merged.set(previous, 0);
      merged.set(bytes, previous.length);
      fsState.files.set(path, merged);
    } else {
      fsState.files.set(path, new Uint8Array(bytes));
    }
  }

  function fsIsDirEmpty(path) {
    var prefix = path === '/' ? '/' : path + '/';
    var files = fsState.files.keys();
    for (var step = files.next(); !step.done; step = files.next()) {
      if (step.value.indexOf(prefix) === 0) return false;
    }
    var dirs = fsState.dirs.values();
    for (var dstep = dirs.next(); !dstep.done; dstep = dirs.next()) {
      var dir = dstep.value;
      if (dir !== path && dir.indexOf(prefix) === 0) return false;
    }
    return true;
  }

  function fsReadDir(path) {
    if (!fsState.dirs.has(path)) throw new Error('No such directory: ' + path);
    var prefix = path === '/' ? '/' : path + '/';
    var entries = new Map();
    fsState.dirs.forEach(function (dir) {
      if (dir === path || dir.indexOf(prefix) !== 0) return;
      var rest = dir.slice(prefix.length);
      if (!rest || rest.indexOf('/') !== -1) return;
      entries.set(rest, { name: rest, isDirectory: true, isFile: false, isSymlink: false });
    });
    fsState.files.forEach(function (_bytes, file) {
      if (file.indexOf(prefix) !== 0) return;
      var rest = file.slice(prefix.length);
      if (!rest || rest.indexOf('/') !== -1) return;
      entries.set(rest, { name: rest, isDirectory: false, isFile: true, isSymlink: false });
    });
    return Array.from(entries.values()).sort(function (a, b) {
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    });
  }

  function fsRemove(path, options) {
    if (fsState.files.has(path)) {
      fsState.files.delete(path);
      return;
    }
    if (fsState.dirs.has(path)) {
      if (path === '/') throw new Error('Cannot remove the root directory.');
      if (!options || !options.recursive) {
        if (!fsIsDirEmpty(path)) throw new Error('Directory is not empty: ' + path);
        fsState.dirs.delete(path);
        return;
      }
      var prefix = path + '/';
      Array.from(fsState.files.keys()).forEach(function (file) {
        if (file.indexOf(prefix) === 0) fsState.files.delete(file);
      });
      Array.from(fsState.dirs).forEach(function (dir) {
        if (dir === path || dir.indexOf(prefix) === 0) fsState.dirs.delete(dir);
      });
      return;
    }
    throw new Error('No such file or directory: ' + path);
  }

  function fsMkdir(path, options) {
    if (fsState.files.has(path)) throw new Error('File exists: ' + path);
    var recursive = !!(options && options.recursive);
    var parent = parentPath(path);
    if (fsState.dirs.has(path)) {
      if (recursive) return;
      throw new Error('Directory already exists: ' + path);
    }
    if (!recursive && !fsState.dirs.has(parent)) {
      throw new Error('No such directory: ' + parent);
    }
    if (recursive) {
      fsEnsureParentDirs(path);
    }
    fsState.dirs.add(path);
  }

  function fsStat(path, isDirectory) {
    if (fsState.files.has(path)) {
      var bytes = fsState.files.get(path);
      var now = new Date();
      return {
        isFile: true,
        isDirectory: false,
        isSymlink: false,
        size: bytes.length,
        mtime: now,
        atime: now,
        birthtime: now,
        readonly: false
      };
    }
    if (fsState.dirs.has(path)) {
      var time = new Date();
      return {
        isFile: false,
        isDirectory: true,
        isSymlink: false,
        size: 0,
        mtime: time,
        atime: time,
        birthtime: time,
        readonly: false
      };
    }
    throw new Error('No such file or directory: ' + path);
  }

  function fsMove(from, to) {
    fsEnsureParentDirs(to);
    if (fsState.files.has(from)) {
      fsState.files.set(to, fsState.files.get(from));
      fsState.files.delete(from);
      return;
    }
    if (fsState.dirs.has(from)) {
      var prefix = from + '/';
      Array.from(fsState.files.keys()).forEach(function (file) {
        if (file === from || file.indexOf(prefix) === 0) {
          fsState.files.set(to + file.slice(from.length), fsState.files.get(file));
          fsState.files.delete(file);
        }
      });
      Array.from(fsState.dirs).forEach(function (dir) {
        if (dir === from || dir.indexOf(prefix) === 0) {
          fsState.dirs.add(to + dir.slice(from.length));
          fsState.dirs.delete(dir);
        }
      });
      return;
    }
    throw new Error('No such file or directory: ' + from);
  }

  function transformCallback(callback, once) {
    var id = nextCallbackId++;
    callbacks.set(id, { callback: typeof callback === 'function' ? callback : null, once: !!once });
    return id;
  }

  function unregisterCallback(id) {
    callbacks.delete(id);
  }

  function deliverEvent(event, payload) {
    var listeners = eventListeners.get(event);
    if (!listeners) return;
    Array.from(listeners).forEach(function (listener) {
      var entry = callbacks.get(listener.handlerId);
      if (!entry) return;
      if (entry.once) callbacks.delete(listener.handlerId);
      if (!entry.callback) return;
      try {
        entry.callback({ event: event, id: listener.eventId, payload: payload });
      } catch (error) {
        console.error(PREVIEW_PREFIX + 'event handler failed', error);
      }
    });
  }

  async function builtin(cmd, args) {
    args = args || {};
    switch (cmd) {
      // Events
      case 'plugin:event|listen': {
        var eventId = nextEventId++;
        var list = eventListeners.get(args.event);
        if (!list) {
          list = [];
          eventListeners.set(args.event, list);
        }
        list.push({ eventId: eventId, handlerId: args.handler, target: args.target });
        return eventId;
      }
      case 'plugin:event|unlisten': {
        var existing = eventListeners.get(args.event);
        if (existing) {
          eventListeners.set(args.event, existing.filter(function (item) {
            return item.eventId !== args.eventId;
          }));
        }
        return null;
      }
      case 'plugin:event|emit':
      case 'plugin:event|emit_to': {
        deliverEvent(args.event, args.payload);
        return null;
      }

      // Dialog plugin
      case 'plugin:dialog|message': {
        if (typeof window.alert === 'function') window.alert(String(args.message == null ? '' : args.message));
        if (args.buttons === 'YesNo') return 'Yes';
        if (args.buttons && typeof args.buttons === 'object' && args.buttons.ok) return String(args.buttons.ok);
        return 'Ok';
      }
      case 'plugin:dialog|open':
      case 'plugin:dialog|save': {
        console.info(PREVIEW_PREFIX + cmd.split('|')[1] + ' dialog is mocked and returns null.');
        return null;
      }

      // Opener plugin
      case 'plugin:opener|open_url': {
        try {
          window.open(String(args.url), '_blank', 'noopener,noreferrer');
        } catch (error) {
          console.info(PREVIEW_PREFIX + 'could not open url', args.url);
        }
        return null;
      }
      case 'plugin:opener|open_path':
      case 'plugin:opener|reveal_item_in_dir': {
        console.info(PREVIEW_PREFIX + cmd.split('|')[1] + ' is mocked for path', args.path);
        return null;
      }

      // Clipboard plugin
      case 'plugin:clipboard-manager|write_text':
      case 'plugin:clipboard-manager|write_secret': {
        clipboardText = String(args.text == null ? '' : args.text);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(clipboardText);
          }
        } catch (error) { /* permission denied, keep in-memory copy */ }
        return null;
      }
      case 'plugin:clipboard-manager|read_text': {
        return clipboardText;
      }
      case 'plugin:clipboard-manager|write_html': {
        clipboardHtml = String(args.html == null ? '' : args.html);
        if (args.altText != null) clipboardText = String(args.altText);
        return null;
      }
      case 'plugin:clipboard-manager|clear': {
        clipboardText = '';
        clipboardHtml = '';
        return null;
      }
      case 'plugin:clipboard-manager|write_image':
      case 'plugin:clipboard-manager|read_image': {
        throw new Error(PREVIEW_PREFIX + 'image clipboard is not supported.');
      }

      // Filesystem plugin (in-memory only)
      case 'plugin:fs|read_text_file': {
        return fsRequireFile(fsPath(args.path, args.options));
      }
      case 'plugin:fs|read_file': {
        return fsRequireFile(fsPath(args.path, args.options));
      }
      case 'plugin:fs|write_text_file':
      case 'plugin:fs|write_file': {
        if (args.path === undefined || args.path === null) {
          throw new Error(PREVIEW_PREFIX + 'write commands need a path.');
        }
        fsWriteFile(fsPath(args.path, args.options), args.data, args.options);
        return null;
      }
      case 'plugin:fs|exists': {
        var existsPath = fsPath(args.path, args.options);
        return fsState.files.has(existsPath) || fsState.dirs.has(existsPath);
      }
      case 'plugin:fs|mkdir': {
        fsMkdir(fsPath(args.path, args.options), args.options);
        return null;
      }
      case 'plugin:fs|read_dir': {
        return fsReadDir(fsPath(args.path, args.options));
      }
      case 'plugin:fs|remove': {
        fsRemove(fsPath(args.path, args.options), args.options);
        return null;
      }
      case 'plugin:fs|rename': {
        fsMove(fsPath(args.oldPath, args.options), fsPath(args.newPath, args.options));
        return null;
      }
      case 'plugin:fs|copy_file': {
        var from = fsRequireFile(fsPath(args.fromPath, args.options));
        fsWriteFile(fsPath(args.toPath, args.options), from, null);
        return null;
      }
      case 'plugin:fs|stat':
      case 'plugin:fs|lstat': {
        return fsStat(fsPath(args.path, args.options));
      }
      case 'plugin:fs|size': {
        return fsRequireFile(fsPath(args.path, args.options)).length;
      }
      case 'plugin:fs|truncate': {
        var target = fsPath(args.path, args.options);
        var file = fsRequireFile(target);
        fsState.files.set(target, file.slice(0, Math.max(0, Number(args.len) || 0)));
        return null;
      }
      default: {
        var error = new Error(
          'No preview handler for command "' + cmd + '". Add a mock in preview options.commands.'
        );
        error.code = 'TAURI_PREVIEW_MISSING_COMMAND';
        throw error;
      }
    }
  }

  function findHost() {
    var candidates = [];
    try {
      candidates.push(window);
    } catch (error) { /* ignore */ }
    try {
      var current = window.parent;
      for (var depth = 0; depth < 3 && current && current !== window; depth++) {
        candidates.push(current);
        if (!current.parent || current.parent === current) break;
        current = current.parent;
      }
    } catch (error) { /* cross-origin parent */ }
    try {
      if (window.opener && window.opener !== window) candidates.push(window.opener);
    } catch (error) { /* cross-origin opener */ }
    for (var i = 0; i < candidates.length; i++) {
      try {
        var host = candidates[i].__TAURI_PREVIEW_HOST__;
        if (host && typeof host.invoke === 'function') return host;
      } catch (error) { /* inaccessible frame */ }
    }
    return null;
  }

  function invoke(cmd, args) {
    args = args || {};
    return Promise.resolve().then(function () {
      var host = findHost();
      if (!host) return builtin(cmd, args);
      return Promise.resolve()
        .then(function () {
          return host.invoke(cmd, args);
        })
        .catch(function (error) {
          if (error && error.code === 'TAURI_PREVIEW_UNHANDLED') {
            return builtin(cmd, args);
          }
          throw error;
        });
    });
  }

  var internals = {
    metadata: {
      currentWindow: { label: 'main' },
      currentWebview: { label: 'main', windowLabel: 'main' },
      windows: ['main']
    },
    plugins: {},
    convertFileSrc: function (filePath, protocol) {
      return (protocol || 'asset') + '://localhost/' + encodeURIComponent(String(filePath));
    },
    transformCallback: transformCallback,
    unregisterCallback: unregisterCallback,
    invoke: invoke
  };

  try {
    window.__TAURI_INTERNALS__ = internals;
    window.__TAURI_EVENT_PLUGIN_INTERNALS__ = {
      unregisterListener: function (event, eventId) {
        var existing = eventListeners.get(event);
        if (existing) {
          eventListeners.set(event, existing.filter(function (item) {
            return item.eventId !== eventId;
          }));
        }
      }
    };
    window.isTauri = true;
    window.__TAURI_PREVIEW__ = { builtin: builtin };
  } catch (error) {
    console.error(PREVIEW_PREFIX + 'could not install the Tauri shim', error);
  }
})();
`;function DA(e={}){let t=JSON.stringify(e.mockFs??{}).replace(/</g,"\\u003c");return Zf.replace("__MOCK_FS_JSON__",t)+`
//# sourceURL=tauri-preview-shim.js
`}var fi={"@tauri-apps/api/core":`const internals = window.__TAURI_INTERNALS__;
export const SERIALIZE_TO_IPC_FN = '__TAURI_TO_IPC_KEY__';
export function transformCallback(callback, once = false) {
  return internals.transformCallback(callback, once);
}
export function invoke(cmd, args = {}, options) {
  return internals.invoke(cmd, args, options);
}
export function convertFileSrc(filePath, protocol = 'asset') {
  return internals.convertFileSrc(filePath, protocol);
}
export function isTauri() {
  return true;
}
export class Channel {
  constructor(onmessage) {
    this._handler = typeof onmessage === 'function' ? onmessage : () => {};
    this.id = transformCallback((message) => this._handler(message), false);
  }
  set onmessage(handler) {
    this._handler = typeof handler === 'function' ? handler : () => {};
  }
  get onmessage() {
    return this._handler;
  }
  [SERIALIZE_TO_IPC_FN]() {
    return this.id;
  }
  toJSON() {
    return this.id;
  }
}
export class PluginListener {
  constructor(plugin, event, channelId) {
    this.plugin = plugin;
    this.event = event;
    this.channelId = channelId;
  }
  async unregister() {
    await invoke('plugin:' + this.plugin + '|unregister_listener', {
      event: this.event,
      channelId: this.channelId,
    });
  }
}
export class Resource {
  constructor(rid) {
    this.rid = rid;
  }
  async close() {
    return invoke('plugin:resources|close', { rid: this.rid });
  }
}
export async function addPluginListener(plugin, event, cb) {
  const channelId = await invoke('plugin:' + plugin + '|register_listener', {
    event,
    handler: transformCallback(cb, false),
  });
  return new PluginListener(plugin, event, channelId);
}
export async function checkPermissions(plugin) {
  return invoke('plugin:' + plugin + '|check_permissions');
}
export async function requestPermissions(plugin) {
  return invoke('plugin:' + plugin + '|request_permissions');
}
`,"@tauri-apps/api/event":`const listeners = new Map();
let nextId = 1;

export const TauriEvent = {
  WINDOW_RESIZED: 'tauri://resize',
  WINDOW_MOVED: 'tauri://move',
  WINDOW_CLOSE_REQUESTED: 'tauri://close-requested',
  WINDOW_DESTROYED: 'tauri://destroyed',
  WINDOW_FOCUS: 'tauri://focus',
  WINDOW_BLUR: 'tauri://blur',
  WINDOW_SCALE_FACTOR_CHANGED: 'tauri://scale-change',
  WINDOW_THEME_CHANGED: 'tauri://theme-changed',
  WINDOW_CREATED: 'tauri://window-created',
  WINDOW_SUSPENDED: 'tauri://suspended',
  WINDOW_RESUMED: 'tauri://resumed',
  WEBVIEW_CREATED: 'tauri://webview-created',
  DRAG_ENTER: 'tauri://drag-enter',
  DRAG_OVER: 'tauri://drag-over',
  DRAG_DROP: 'tauri://drag-drop',
  DRAG_LEAVE: 'tauri://drag-leave',
};

export async function listen(event, handler) {
  const id = nextId++;
  const entry = { id, handler };
  const set = listeners.get(event) || new Set();
  set.add(entry);
  listeners.set(event, set);
  return () => {
    set.delete(entry);
    if (set.size === 0) listeners.delete(event);
  };
}

export async function once(event, handler) {
  const unlisten = await listen(event, (payload) => {
    unlisten();
    handler(payload);
  });
  return unlisten;
}

export async function emit(event, payload) {
  const set = listeners.get(event);
  if (!set) return;
  for (const entry of Array.from(set)) {
    entry.handler({ event, id: entry.id, payload });
  }
}

export async function emitTo(_target, event, payload) {
  return emit(event, payload);
}
`,"@tauri-apps/api/path":`export const sep = '/';
export const delimiter = ':';

export const BaseDirectory = (() => {
  const values = {
    Audio: 1,
    Cache: 2,
    Config: 3,
    Data: 4,
    LocalData: 5,
    Document: 6,
    Download: 7,
    Picture: 8,
    Public: 9,
    Video: 10,
    Resource: 11,
    Temp: 12,
    AppConfig: 13,
    AppData: 14,
    AppLocalData: 15,
    AppCache: 16,
    AppLog: 17,
    Desktop: 18,
    Executable: 19,
    Font: 20,
  };
  const result = {};
  for (const [key, value] of Object.entries(values)) {
    result[key] = value;
    result[value] = key;
  }
  return result;
})();

function normalizePosix(path) {
  const absolute = String(path).startsWith('/');
  const parts = [];
  for (const part of String(path).replace(/\\\\/g, '/').split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (parts.length && parts[parts.length - 1] !== '..') parts.pop();
      else if (!absolute) parts.push('..');
    } else {
      parts.push(part);
    }
  }
  const joined = parts.join('/');
  if (absolute) return '/' + joined;
  return joined || '.';
}

export async function normalize(path) {
  return normalizePosix(path);
}

export async function join(...parts) {
  return normalizePosix(parts.filter((part) => part !== '').join('/'));
}

export async function resolve(...parts) {
  let resolved = '';
  for (const part of parts) {
    const value = String(part);
    resolved = value.startsWith('/') ? value : resolved ? resolved + '/' + value : value;
  }
  return normalizePosix(resolved || '/');
}

export async function basename(path, ext) {
  let base = normalizePosix(path).split('/').pop() || '';
  if (ext && base.endsWith(ext)) base = base.slice(0, -ext.length);
  return base;
}

export async function dirname(path) {
  const value = normalizePosix(path);
  const index = value.lastIndexOf('/');
  if (index < 0) return '.';
  if (index === 0) return '/';
  return value.slice(0, index);
}

export async function extname(path) {
  const base = normalizePosix(path).split('/').pop() || '';
  const index = base.lastIndexOf('.');
  return index > 0 ? base.slice(index) : '';
}

export async function isAbsolute(path) {
  return String(path).startsWith('/');
}

export async function resolveResource(resourcePath) {
  return '/app/resources/' + String(resourcePath).replace(/^\\/+/, '');
}

export async function resolveExternalBin(bin) {
  return '/app/bin/' + String(bin).replace(/^\\/+/, '');
}

export async function appConfigDir() { return '/app/config'; }
export async function appDataDir() { return '/app/data'; }
export async function appLocalDataDir() { return '/app/local-data'; }
export async function appCacheDir() { return '/app/cache'; }
export async function appLogDir() { return '/app/logs'; }
export async function audioDir() { return '/app/audio'; }
export async function cacheDir() { return '/app/cache'; }
export async function configDir() { return '/app/config'; }
export async function dataDir() { return '/app/data'; }
export async function localDataDir() { return '/app/local-data'; }
export async function documentDir() { return '/home/user/Documents'; }
export async function downloadDir() { return '/home/user/Downloads'; }
export async function pictureDir() { return '/home/user/Pictures'; }
export async function publicDir() { return '/app/public'; }
export async function videoDir() { return '/home/user/Videos'; }
export async function desktopDir() { return '/home/user/Desktop'; }
export async function fontDir() { return '/app/fonts'; }
export async function homeDir() { return '/home/user'; }
export async function tempDir() { return '/tmp'; }
export async function runtimeDir() { return '/app/runtime'; }
export async function resourceDir() { return '/app/resources'; }
export async function templateDir() { return '/app/templates'; }
export async function executableDir() { return '/app/bin'; }
`,"@tauri-apps/plugin-opener":`function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function openUrl(url, openWith) {
  await invoke('plugin:opener|open_url', { url, with: openWith });
}
export async function openPath(path, openWith) {
  await invoke('plugin:opener|open_path', { path, with: openWith });
}
export async function revealItemInDir(path) {
  await invoke('plugin:opener|reveal_item_in_dir', { path });
}
`,"@tauri-apps/plugin-dialog":`function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function open(options = {}) {
  return invoke('plugin:dialog|open', { options });
}
export async function save(options = {}) {
  return invoke('plugin:dialog|save', { options });
}
export async function message(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  return invoke('plugin:dialog|message', {
    message,
    title: opts.title,
    kind: opts.kind,
    buttons: opts.buttons,
  });
}
export async function ask(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  const okLabel = opts.okLabel || 'Yes';
  const custom = opts.okLabel || opts.cancelLabel;
  const buttons = custom ? { ok: okLabel, cancel: opts.cancelLabel || 'No' } : 'YesNo';
  return (
    (await invoke('plugin:dialog|message', {
      message,
      title: opts.title,
      kind: opts.kind,
      buttons,
    })) === okLabel
  );
}
export async function confirm(message, options) {
  const opts = typeof options === 'string' ? { title: options } : options || {};
  const okLabel = opts.okLabel || 'Ok';
  const custom = opts.okLabel || opts.cancelLabel;
  const buttons = custom ? { ok: okLabel, cancel: opts.cancelLabel || 'Cancel' } : 'OkCancel';
  return (
    (await invoke('plugin:dialog|message', {
      message,
      title: opts.title,
      kind: opts.kind,
      buttons,
    })) === okLabel
  );
}
`,"@tauri-apps/plugin-clipboard-manager":`function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
export async function writeText(text) {
  await invoke('plugin:clipboard-manager|write_text', { text });
}
export async function readText() {
  return invoke('plugin:clipboard-manager|read_text', {});
}
export async function writeHtml(html, altText) {
  await invoke('plugin:clipboard-manager|write_html', { html, altText });
}
export async function writeSecret(text) {
  await invoke('plugin:clipboard-manager|write_secret', { text });
}
export async function clear() {
  await invoke('plugin:clipboard-manager|clear', {});
}
export async function writeImage(image) {
  await invoke('plugin:clipboard-manager|write_image', { image });
}
export async function readImage() {
  return invoke('plugin:clipboard-manager|read_image', {});
}
`,"@tauri-apps/plugin-fs":`function invoke(cmd, args) {
  return window.__TAURI_INTERNALS__.invoke(cmd, args);
}
function asPath(path) {
  return path instanceof URL ? path.href : String(path);
}

export const BaseDirectory = (() => {
  const values = {
    Audio: 1,
    Cache: 2,
    Config: 3,
    Data: 4,
    LocalData: 5,
    Document: 6,
    Download: 7,
    Picture: 8,
    Public: 9,
    Video: 10,
    Resource: 11,
    Temp: 12,
    AppConfig: 13,
    AppData: 14,
    AppLocalData: 15,
    AppCache: 16,
    AppLog: 17,
    Desktop: 18,
    Executable: 19,
    Font: 20,
  };
  const result = {};
  for (const [key, value] of Object.entries(values)) {
    result[key] = value;
    result[value] = key;
  }
  return result;
})();

export const SeekMode = { Start: 0, Current: 1, End: 2 };

export class FileHandle {
  constructor(rid) {
    this.rid = rid;
  }
  async close() {
    throw new Error('FileHandle is not supported by the browser preview filesystem.');
  }
}

export async function readFile(path, options) {
  const result = await invoke('plugin:fs|read_file', { path: asPath(path), options });
  if (result instanceof Uint8Array) return result;
  if (result instanceof ArrayBuffer) return new Uint8Array(result);
  return Uint8Array.from(result);
}

export async function readTextFile(path, options) {
  const bytes = await readFile(path, options);
  return new TextDecoder((options && options.encoding) || 'utf-8').decode(bytes);
}

export async function* readTextFileLines(path, options) {
  const text = await readTextFile(path, options);
  for (const line of text.split(/\\r?\\n/)) yield line;
}

export async function writeFile(path, data, options) {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  await invoke('plugin:fs|write_file', { path: asPath(path), data: bytes, options });
}

export async function writeTextFile(path, data, options) {
  await invoke('plugin:fs|write_text_file', {
    path: asPath(path),
    data: String(data),
    options,
  });
}

export async function exists(path, options) {
  return invoke('plugin:fs|exists', { path: asPath(path), options });
}

export async function mkdir(path, options) {
  await invoke('plugin:fs|mkdir', { path: asPath(path), options });
}

export async function readDir(path, options) {
  return invoke('plugin:fs|read_dir', { path: asPath(path), options });
}

export async function remove(path, options) {
  await invoke('plugin:fs|remove', { path: asPath(path), options });
}

export async function rename(oldPath, newPath, options) {
  await invoke('plugin:fs|rename', {
    oldPath: asPath(oldPath),
    newPath: asPath(newPath),
    options,
  });
}

export async function copyFile(fromPath, toPath, options) {
  await invoke('plugin:fs|copy_file', {
    fromPath: asPath(fromPath),
    toPath: asPath(toPath),
    options,
  });
}

export async function stat(path, options) {
  return invoke('plugin:fs|stat', { path: asPath(path), options });
}

export async function lstat(path, options) {
  return invoke('plugin:fs|lstat', { path: asPath(path), options });
}

export async function size(path) {
  return invoke('plugin:fs|size', { path: asPath(path) });
}

export async function truncate(path, len, options) {
  await invoke('plugin:fs|truncate', { path: asPath(path), len, options });
}

export async function open() {
  throw new Error('open() is not supported by the browser preview filesystem.');
}

export async function create() {
  throw new Error('create() is not supported by the browser preview filesystem.');
}

export async function watch() {
  throw new Error('watch() is not supported by the browser preview filesystem.');
}

export async function watchImmediate() {
  throw new Error('watchImmediate() is not supported by the browser preview filesystem.');
}

export async function startAccessingSecurityScopedResource() {}
export async function stopAccessingSecurityScopedResource() {}
`};var Xf="https://esm.sh",_A="__tauri_preview__/",hi="__tauri_preview_shim__/";function eh(e){let t=e.get("package.json");if(t===void 0)return{};try{let r=JSON.parse(Ue(t));return{...r.peerDependencies??{},...r.devDependencies??{},...r.dependencies??{}}}catch{return{}}}function gi(e){if(!e)return;let r=e.trim().replace(/^(?:[~^]|>=|>|=|v)+\s*/,"").match(/^(\d+)(?:\.(\d+|x))?(?:\.(\d+|x))?/i);if(!r)return;let s=r[1],i=r[2],a=r[3];return a&&a.toLowerCase()!=="x"?`${s}.${i??"0"}.${a}`:i&&i.toLowerCase()!=="x"?`${s}.${i}`:s}function th(e){let t=eh(e),r=gi(t.react)??"18.3.1",s=gi(t["react-dom"])??r,i=gi(t.preact)??"10.29.8";return{react:`react@${r}`,"react/jsx-runtime":`react@${r}/jsx-runtime`,"react/jsx-dev-runtime":`react@${r}/jsx-dev-runtime`,"react-dom":`react-dom@${s}`,"react-dom/client":`react-dom@${s}/client?deps=react@${r}`,preact:`preact@${i}`,"preact/hooks":`preact@${i}/hooks`,"preact/jsx-runtime":`preact@${i}/jsx-runtime`,"preact/jsx-dev-runtime":`preact@${i}/jsx-dev-runtime`,"preact/compat":`preact@${i}/compat`}}var nh=[".ts",".tsx",".js",".jsx",".mjs",".cjs",".json",".css"],rh=["index.ts","index.tsx","index.js","index.jsx","index.mjs","index.json","index.css"],sh=new Set([".ts",".tsx",".mts",".cts",".js",".jsx",".mjs",".cjs"]);function bA(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function TA(e){let t=e.slice(e.lastIndexOf("/")+1),r=t.lastIndexOf(".");return r<=0?"":t.slice(r).toLowerCase()}function br(e,t){let r=new RegExp(`(?:^|\\s)${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,"i"),s=e.match(r);return s?s[1]??s[2]??s[3]??"":null}function oh(e,t){let r=new RegExp(`\\s${t}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+)`,"i");return e.replace(r,"")}function Tt(e){return/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(e)||/^(?:data|blob|mailto|tel|javascript):/i.test(e)}function ih(e){return e.replace(/<\/script/gi,"<\\/script")}function ah(e,t){if(t){let A=ht(t);if(!e.has(A))throw new Error(`Preview entry not found: ${A}`);return{entry:A,entryDir:A.includes("/")?A.slice(0,A.lastIndexOf("/")):""}}let r=[];r.push("index.html","src/index.html");let i=qs(e)?.build?.frontendDist;if(typeof i=="string"&&!Tt(i)){let A=zt("src-tauri/tauri.conf.json",i);A!==null&&r.push(Wt(A,"index.html"))}r.push("dist/index.html");for(let A of r)if(e.has(A)){let u=A.lastIndexOf("/");return{entry:A,entryDir:u===-1?"":A.slice(0,u)}}let a=[...e.keys()].filter(A=>A.toLowerCase().endsWith(".html"));throw new Error(a.length?`Could not find index.html. Pass options.entry with one of: ${a.join(", ")}`:"Could not find an HTML entry file in this project.")}function Un(e,t,r,s){let i=e.split(/[?#]/)[0]??e;if(!i||Tt(i))return null;let a=[];if(i.startsWith("/")){try{let A=ht(i);a.push(A),a.push(Wt("public",A))}catch{}if(r)try{a.push(Wt(r,i))}catch{}}else{let A=zt(t,i);A&&a.push(A)}for(let A of a)if(A&&s.has(A))return A;return null}function di(e,t,r,s=""){return e.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g,(i,a,A)=>{let u=A.trim();if(!u||Tt(u)||u.startsWith("#"))return i;let g=Un(u,t,s,r);return g?`url("${wt(nt(r.get(g)),Ct(g))}")`:i})}function Ah(e,t){return`const css = ${JSON.stringify(t)};
const style = document.createElement("style");
style.dataset.tauriPreview = ${JSON.stringify(e)};
style.textContent = css;
document.head.appendChild(style);
export default css;
`}function Sr(e){return e instanceof Error?e.message:String(e)}function ch(e){let t=TA(e);return t===".ts"||t===".mts"||t===".cts"?["typescript"]:t===".tsx"?["typescript","jsx"]:t===".jsx"?["jsx"]:null}function St(e){return`throw new Error(${JSON.stringify(e)});
`}async function mi(e,t={}){let r=Qt(e),s=[],i=(t.cdn??Xf).replace(/\/+$/,""),a=t.jsxImportSource??(It(e)&&e.framework==="preact"?"preact":Ys(r)),{entry:A,entryDir:u}=ah(r,t.entry),g=th(r),h=new Map,f=new Map;await ta;let Q=m=>`${_A}${m}`,C=m=>`${hi}${m}`,w=(m,S)=>(h.has(m)||h.set(m,{path:m,code:S}),Q(m)),x=m=>{let S=C(m);return h.has(S)||h.set(S,{path:S,code:fi[m]}),S},D=(m,S)=>{if(m.startsWith("node:"))return s.push(`Cannot import "${m}" from "${S}" in the browser preview.`),w(`__missing__/${m}`,St(`Cannot import Node.js module "${m}" in the browser preview.`));if(fi[m])return x(m);if(t.importMap&&Object.prototype.hasOwnProperty.call(t.importMap,m))return m;if(t.resolveBare){let T=t.resolveBare(m,S);if(typeof T=="string")return f.set(m,T),m}let U=g[m];return U?(f.set(m,`${i}/${U}`),m):(f.set(m,`${i}/${m}`),m)},I=m=>{if(!m)return null;if(r.has(m))return m;for(let S of nh){let U=m+S;if(r.has(U))return U}if(m)for(let S of rh){let U=`${m}/${S}`;if(r.has(U))return U}return null},y=async(m,S)=>{let U=m.indexOf("#"),T=U===-1?m:m.slice(0,U),G=T.indexOf("?"),j=G===-1?T:T.slice(0,G),ee=G===-1?"":T.slice(G+1);if(Tt(m))return m;let ce=j.startsWith("./")||j.startsWith("../")||j==="."||j==="..",Qe=j.startsWith("/");if(ce||Qe){let me;if(Qe){if(me=ht(j),!I(me)&&u){let be=zt(Wt(u,"__entry__.html"),j);be&&I(be)&&(me=be)}}else me=zt(S,j);if(me===null)return s.push(`Import "${m}" in "${S}" escapes the project root.`),w(`__missing__/${m}`,St(`Cannot resolve "${m}" from "${S}".`));let Ee=I(me);if(!Ee)return s.push(`Cannot resolve "${m}" from "${S}".`),w(`__missing__/${me||m}`,St(`Cannot resolve "${m}" from "${S}".`));if(ee){let be=ee.split("&");if(be.includes("raw")){let Se=r.get(Ee);return w(`${Ee}?raw`,`export default ${JSON.stringify(Ue(Se))};
`)}if(be.includes("url")){let Se=r.get(Ee),Me=wt(nt(Se),Ct(Ee));return w(`${Ee}?url`,`export default ${JSON.stringify(Me)};
`)}s.push(`Unsupported import query "?${ee}" in "${m}" from "${S}".`)}return await _(Ee),Q(Ee)}return D(m,S)},v=/(['"`])((?:\.{1,2}\/|\/)[^'"`\\\s)]+\.(?:png|jpe?g|gif|webp|svg|ico|avif|bmp|woff2?|ttf|otf|eot|mp3|wav|ogg|mp4|webm))(?:\?[^'"`\\\s)]*)?\1/gi,F=(m,S)=>m.replace(v,(U,T,G)=>{let j=Un(G,S,u,r);return j?JSON.stringify(wt(nt(r.get(j)),Ct(j))):U}),L=async(m,S,U)=>{let T;try{[T]=Xi(m)}catch(ee){return s.push(`Could not parse imports in "${U}": ${Sr(ee)}`),St(`Could not parse imports in "${U}": ${Sr(ee)}`)}let G=[];for(let ee of T){if(ee.type==="import-meta"||ee.type==="static"&&ee.typeOnly)continue;let ce=ee.specifier;if(typeof ce!="string"||!ce)continue;let Qe=await y(ce,S);if(Qe===ce)continue;let me=m.slice(ee.start,ee.end),Ee=me.startsWith('"')||me.startsWith("'")||me.startsWith("`");G.push({start:ee.start,end:ee.end,text:Ee?JSON.stringify(Qe):JSON.stringify(Qe).slice(1,-1)})}let j=m;for(let ee of G.sort((ce,Qe)=>Qe.start-ce.start))j=j.slice(0,ee.start)+ee.text+j.slice(ee.end);return F(j,S)},_=async m=>{if(h.has(m))return;h.set(m,{path:m,code:""});let S=r.get(m);if(S===void 0){let T=`File not found: "${m}".`;s.push(T),h.set(m,{path:m,code:St(T)});return}let U=TA(m);try{if(U===".css"){let j=di(Ue(S),m,r,u);h.set(m,{path:m,code:Ah(m,j)});return}if(U===".json"){let j=Ue(S).trim()||"null";h.set(m,{path:m,code:`export default ${j};
`});return}if(!sh.has(U)){let j=wt(nt(S),Ct(m));h.set(m,{path:m,code:`export default ${JSON.stringify(j)};
`});return}let T=Ue(S),G=ch(m);G&&(T=vA(T,{transforms:G,jsxRuntime:SA(G)?"automatic":void 0,jsxImportSource:SA(G)?a:void 0,production:!0,disableESTransforms:!0,filePath:m}).code),T=await L(T,m,m),h.set(m,{path:m,code:T})}catch(T){let G=`Failed to compile "${m}": ${Sr(T)}`;s.push(G),h.set(m,{path:m,code:St(G)})}},$=0,H=async m=>{let S=`__inline__/script-${$}.js`;$+=1;try{let U=await L(m,A,S);return w(S,U)}catch(U){let T=`Failed to compile inline module in "${A}": ${Sr(U)}`;return s.push(T),w(S,St(T))}},b=(m,S,U)=>{let T=new RegExp(`(\\s${S}\\s*=\\s*)(["'])([^"']*)\\2`,"gi");return m.replace(T,(G,j,ee,ce)=>{if(!ce||Tt(ce))return G;let Qe=Un(ce,U,u,r);if(!Qe)return G;let me=wt(nt(r.get(Qe)),Ct(Qe));return`${j}${ee}${me}${ee}`})},te=m=>m.replace(/<style(\s[^>]*)?>([\s\S]*?)<\/style\s*>/gi,(S,U,T)=>{let G=di(T,A,r,u);return`<style${U??""}>${G}</style>`}),J=m=>m.replace(/<link\b([^>]*?)\/?>/gi,(S,U)=>{let T=(br(U,"rel")??"").toLowerCase(),G=br(U,"href");if(T.split(/\s+/).includes("modulepreload"))return"";if(!G||Tt(G))return S;let j=Un(G,A,u,r);if(!j)return S;if(T.split(/\s+/).includes("stylesheet")){let ce=di(Ue(r.get(j)),j,r,u);return`<style data-tauri-preview="${bA(j)}">${ce}</style>`}let ee=wt(nt(r.get(j)),Ct(j));return`<link${lh(U,"href",ee)}>`}),fe=async m=>{let S=/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,U=[...m.matchAll(S)],T="",G=0;for(let j of U){let ee=j.index??0;T+=m.slice(G,ee),G=ee+j[0].length;let ce=j[1]??"",Qe=j[2]??"",me=(br(ce,"type")??"").trim().toLowerCase(),Ee=br(ce,"src"),be=me==="module";if(Ee){if(Tt(Ee)){T+=j[0];continue}let Se=Un(Ee,A,u,r);if(!Se){let Me=`Cannot resolve script "${Ee}" from "${A}".`;s.push(Me),T+=`<script>console.error(${JSON.stringify(Me)});<\/script>`;continue}if(be)await _(Se),T+=`<script type="module">import ${JSON.stringify(Q(Se))};<\/script>`;else{let Me=ih(Ue(r.get(Se))),tt=oh(ce,"src");T+=`<script${tt}>${Me}<\/script>`}continue}if(be){if(!Qe.trim()){T+="";continue}let Se=await H(Qe);T+=`<script type="module">import ${JSON.stringify(Se)};<\/script>`;continue}T+=j[0]}return T+=m.slice(G),T},W=Ue(r.get(A));W=te(W),W=J(W),W=await fe(W),W=W.replace(/<(img|source|video|audio|input|track|embed)\b([^>]*)>/gi,(m,S,U)=>{let T=b(U,"src",A);return T=b(T,"poster",A),`<${S}${T}>`});let _e="";if(t.title!==void 0){let m=bA(t.title);/<title\b[^>]*>[\s\S]*?<\/title\s*>/i.test(W)?W=W.replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/i,`<title>${m}</title>`):_e=`<title>${m}</title>
`}let de=[],we=m=>{let S=URL.createObjectURL(new Blob([m],{type:"text/javascript"}));return de.push(S),S},ge={};for(let[m,S]of f)ge[m]=S;if(t.importMap)for(let[m,S]of Object.entries(t.importMap))ge[m]=S;let Ae=[];for(let m of h.values()){let S=we(m.code);m.blobUrl=S;let U=m.path.startsWith(hi),T=U?m.path:_A+m.path;ge[T]=S,Ae.push({path:U?m.path.slice(hi.length):m.path,specifier:T,code:m.code,blobUrl:S})}let ke=DA({mockFs:t.mockFs}).replace(/<\/script/gi,"<\\/script"),ye=JSON.stringify({imports:ge}).replace(/</g,"\\u003c"),Le=`${_e}<script>${ke}<\/script>
<script type="importmap">${ye}<\/script>
`;return/<head\b[^>]*>/i.test(W)?W=W.replace(/<head\b[^>]*>/i,m=>`${m}
${Le}`):/<html\b[^>]*>/i.test(W)?W=W.replace(/<html\b[^>]*>/i,m=>`${m}
<head>
${Le}</head>`):W=Le+W,{html:W,entry:A,modules:Ae,importMap:ge,warnings:s,revoke(){for(let m of de)try{URL.revokeObjectURL(m)}catch{}de.length=0}}}function SA(e){return e.includes("jsx")}function lh(e,t,r){let s=new RegExp(`(\\s${t}\\s*=\\s*)(["'])([^"']*)\\2`,"i");return s.test(e)?e.replace(s,(i,a)=>`${a}"${r}"`):`${e} ${t}="${r}"`}var uh="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads";function ph(e){return{async invoke(t,r){let s=e()[t];if(typeof s!="function"){let i=new Error(`No preview handler for command "${t}".`);throw i.code="TAURI_PREVIEW_UNHANDLED",i}return s(r??{})}}}function fh(e,t){let r=e.__TAURI_PREVIEW_HOST__;return e.__TAURI_PREVIEW_HOST__=t,()=>{e.__TAURI_PREVIEW_HOST__===t&&(r?e.__TAURI_PREVIEW_HOST__=r:delete e.__TAURI_PREVIEW_HOST__)}}function hh(e){return typeof e=="object"&&e!==null&&"tagName"in e&&String(e.tagName).toUpperCase()==="IFRAME"}async function Ei(e,t,r={}){if(typeof document>"u")throw new Error("mountPreview needs a browser environment. Use compilePreview in other environments.");let s=t,i={...r},a={...r.commands??{}},A=await mi(s,i),u=e.ownerDocument?.defaultView??window,g=ph(()=>a),h=fh(u,g),f=!1,Q;hh(e)?Q=e:(Q=document.createElement("iframe"),f=!0,Q.style.width="100%",Q.style.height="100%",Q.style.border="0",e.appendChild(Q)),Q.title=r.iframeTitle??"Tauri app preview";let C=r.sandbox===void 0?uh:r.sandbox;C===!1?Q.removeAttribute("sandbox"):Q.setAttribute("sandbox",C),Q.srcdoc=A.html;let w=!1;return{iframe:Q,get build(){return A},async reload(x,D){if(w)throw new Error("This preview has been destroyed.");let I={...i,...D,commands:{...a,...D?.commands??{}}},y=await mi(x??s,I);s=x??s,i=I,a=I.commands??{},A.revoke(),A=y,Q.srcdoc=A.html},setCommands(x){a={...x}},destroy(){w||(w=!0,A.revoke(),h(),Q.removeAttribute("srcdoc"),f&&Q.remove())}}}var Qi={vanilla:"Vanilla",react:"React",preact:"Preact"},$t=Array.from(document.querySelectorAll("[data-framework]")),NA=document.getElementById("demo-mount"),gh=document.getElementById("demo-status"),dh=document.getElementById("demo-reload"),mh=document.getElementById("demo-download"),Tr=document.getElementById("demo-error"),Nr="vanilla",Ci=null,Gn=null,Bi=0;function Ii(e){gh.textContent=e}function RA(e){Tr.hidden=!1,Tr.textContent=String(e&&e.message?e.message:e)}function Eh(){Tr.hidden=!0,Tr.textContent=""}function LA(e){return js({name:`preview-demo-${e}`,productName:`Preview Demo (${Qi[e]})`,identifier:`com.example.previewdemo${e}`,framework:e,android:!0,includeWorkflow:!0})}async function wi(e){let t=++Bi;Nr=e,Eh();for(let r of $t){let s=r.dataset.framework===e;r.setAttribute("aria-selected",String(s)),r.tabIndex=s?0:-1}Ii(`Preparing ${Qi[e]} project...`),Gn&&(Gn.destroy(),Gn=null),NA.replaceChildren();try{Ci=LA(e);let r=await Ei(NA,Ci,{commands:{greet:({name:s})=>`Hello, ${String(s)}! (host command)`}});if(t!==Bi){r.destroy();return}Gn=r,r.build.warnings.length>0&&RA(r.build.warnings.join(`
`)),Ii(`Live ${Qi[e]} preview. Type a name and press Greet. The Rust command is a host mock.`)}catch(r){t===Bi&&(Ii("The preview could not start."),RA(r))}}for(let e of $t)e.addEventListener("click",()=>{(e.dataset.framework!==Nr||!Gn)&&wi(e.dataset.framework)}),e.addEventListener("keydown",t=>{if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft")return;t.preventDefault();let r=$t.indexOf(e),s=$t[(r+(t.key==="ArrowRight"?1:$t.length-1))%$t.length];s.focus(),s.click()});dh.addEventListener("click",()=>{wi(Nr)});mh.addEventListener("click",()=>{let e=Nr,t=Ci||LA(e);$s(t,`tauri-${e}-demo.zip`)});wi("vanilla");
