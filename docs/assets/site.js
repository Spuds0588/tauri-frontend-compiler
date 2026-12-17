var ic=Object.create;var Di=Object.defineProperty;var ac=Object.getOwnPropertyDescriptor;var Ac=Object.getOwnPropertyNames;var cc=Object.getPrototypeOf,lc=Object.prototype.hasOwnProperty;var Vt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var uc=(e,t,r,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ac(t))!lc.call(e,i)&&i!==r&&Di(e,i,{get:()=>t[i],enumerable:!(s=ac(t,i))||s.enumerable});return e};var qn=(e,t,r)=>(r=e!=null?ic(cc(e)):{},uc(t||!e||!e.__esModule?Di(r,"default",{value:e,enumerable:!0}):r,e));var ya=Vt((ho,go)=>{(function(e,t){typeof ho=="object"&&typeof go<"u"?go.exports=t():typeof define=="function"&&define.amd?define(t):(e=typeof globalThis<"u"?globalThis:e||self,e.resolveURI=t())})(ho,(function(){"use strict";let e=/^[\w+.-]+:\/\//,t=/^([\w+.-]+:)\/\/([^@/#?]*@)?(\[[^\]]+\]|[^:/#?]*)(:\d+)?(\/[^#?]*)?(\?[^#]*)?(#.*)?/,r=/^file:(?:\/\/((?![a-z]:)[^/#?]*)?)?(\/?[^#?]*)(\?[^#]*)?(#.*)?/i;function s(C){return e.test(C)}function i(C){return C.startsWith("//")}function a(C){return C.startsWith("/")}function A(C){return C.startsWith("file:")}function u(C){return/^[.?#]/.test(C)}function h(C){let y=t.exec(C);return f(y[1],y[2]||"",y[3],y[4]||"",y[5]||"/",y[6]||"",y[7]||"")}function g(C){let y=r.exec(C),D=y[2];return f("file:","",y[1]||"","",a(D)?D:"/"+D,y[3]||"",y[4]||"")}function f(C,y,D,M,R,b,q){return{scheme:C,user:y,host:D,port:M,path:R,query:b,hash:q,type:7}}function m(C){if(i(C)){let D=h("http:"+C);return D.scheme="",D.type=6,D}if(a(C)){let D=h("http://foo.com"+C);return D.scheme="",D.host="",D.type=5,D}if(A(C))return g(C);if(s(C))return h(C);let y=h("http://foo.com/"+C);return y.scheme="",y.host="",y.type=C?C.startsWith("?")?3:C.startsWith("#")?2:4:1,y}function Q(C){if(C.endsWith("/.."))return C;let y=C.lastIndexOf("/");return C.slice(0,y+1)}function w(C,y){v(y,y.type),C.path==="/"?C.path=y.path:C.path=Q(y.path)+C.path}function v(C,y){let D=y<=4,M=C.path.split("/"),R=1,b=0,q=!1;for(let S=1;S<M.length;S++){let te=M[S];if(!te){q=!0;continue}if(q=!1,te!=="."){if(te===".."){b?(q=!0,b--,R--):D&&(M[R++]=te);continue}M[R++]=te,b++}}let U="";for(let S=1;S<R;S++)U+="/"+M[S];(!U||q&&!U.endsWith("/.."))&&(U+="/"),C.path=U}function x(C,y){if(!C&&!y)return"";let D=m(C),M=D.type;if(y&&M!==7){let b=m(y),q=b.type;switch(M){case 1:D.hash=b.hash;case 2:D.query=b.query;case 3:case 4:w(D,b);case 5:D.user=b.user,D.host=b.host,D.port=b.port;case 6:D.scheme=b.scheme}q>M&&(M=q)}v(D,M);let R=D.query+D.hash;switch(M){case 2:case 3:return R;case 4:{let b=D.path.slice(1);return b?u(y||C)&&!u(b)?"./"+b+R:b+R:R||"."}case 5:return D.path+R;default:return D.scheme+"//"+D.user+D.host+D.port+D.path+R}}return x}))});var ir=Vt(nt=>{"use strict";var Xl=nt&&nt.__extends||(function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(s,i){s.__proto__=i}||function(s,i){for(var a in i)i.hasOwnProperty(a)&&(s[a]=i[a])},e(t,r)};return function(t,r){e(t,r);function s(){this.constructor=t}t.prototype=r===null?Object.create(r):(s.prototype=r.prototype,new s)}})();Object.defineProperty(nt,"__esModule",{value:!0});nt.DetailContext=nt.NoopContext=nt.VError=void 0;var Na=(function(e){Xl(t,e);function t(r,s){var i=e.call(this,s)||this;return i.path=r,Object.setPrototypeOf(i,t.prototype),i}return t})(Error);nt.VError=Na;var eu=(function(){function e(){}return e.prototype.fail=function(t,r,s){return!1},e.prototype.unionResolver=function(){return this},e.prototype.createContext=function(){return this},e.prototype.resolveUnion=function(t){},e})();nt.NoopContext=eu;var Ra=(function(){function e(){this._propNames=[""],this._messages=[null],this._score=0}return e.prototype.fail=function(t,r,s){return this._propNames.push(t),this._messages.push(r),this._score+=s,!1},e.prototype.unionResolver=function(){return new tu},e.prototype.resolveUnion=function(t){for(var r,s,i=t,a=null,A=0,u=i.contexts;A<u.length;A++){var h=u[A];(!a||h._score>=a._score)&&(a=h)}a&&a._score>0&&((r=this._propNames).push.apply(r,a._propNames),(s=this._messages).push.apply(s,a._messages))},e.prototype.getError=function(t){for(var r=[],s=this._propNames.length-1;s>=0;s--){var i=this._propNames[s];t+=typeof i=="number"?"["+i+"]":i?"."+i:"";var a=this._messages[s];a&&r.push(t+" "+a)}return new Na(t,r.join("; "))},e.prototype.getErrorDetail=function(t){for(var r=[],s=this._propNames.length-1;s>=0;s--){var i=this._propNames[s];t+=typeof i=="number"?"["+i+"]":i?"."+i:"";var a=this._messages[s];a&&r.push({path:t,message:a})}for(var A=null,s=r.length-1;s>=0;s--)A&&(r[s].nested=[A]),A=r[s];return A},e})();nt.DetailContext=Ra;var tu=(function(){function e(){this.contexts=[]}return e.prototype.createContext=function(){var t=new Ra;return this.contexts.push(t),t},e})()});var vo=Vt(L=>{"use strict";var qe=L&&L.__extends||(function(){var e=function(t,r){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(s,i){s.__proto__=i}||function(s,i){for(var a in i)i.hasOwnProperty(a)&&(s[a]=i[a])},e(t,r)};return function(t,r){e(t,r);function s(){this.constructor=t}t.prototype=r===null?Object.create(r):(s.prototype=r.prototype,new s)}})();Object.defineProperty(L,"__esModule",{value:!0});L.basicTypes=L.BasicType=L.TParamList=L.TParam=L.param=L.TFunc=L.func=L.TProp=L.TOptional=L.opt=L.TIface=L.iface=L.TEnumLiteral=L.enumlit=L.TEnumType=L.enumtype=L.TIntersection=L.intersection=L.TUnion=L.union=L.TTuple=L.tuple=L.TArray=L.array=L.TLiteral=L.lit=L.TName=L.name=L.TType=void 0;var Fa=ir(),Ue=(function(){function e(){}return e})();L.TType=Ue;function Et(e){return typeof e=="string"?Pa(e):e}function Co(e,t){var r=e[t];if(!r)throw new Error("Unknown type "+t);return r}function Pa(e){return new wo(e)}L.name=Pa;var wo=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.name=r,s._failMsg="is not a "+r,s}return t.prototype.getChecker=function(r,s,i){var a=this,A=Co(r,this.name),u=A.getChecker(r,s,i);return A instanceof Te||A instanceof t?u:function(h,g){return u(h,g)?!0:g.fail(null,a._failMsg,0)}},t})(Ue);L.TName=wo;function nu(e){return new ko(e)}L.lit=nu;var ko=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.value=r,s.name=JSON.stringify(r),s._failMsg="is not "+s.name,s}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return a===i.value?!0:A.fail(null,i._failMsg,-1)}},t})(Ue);L.TLiteral=ko;function ru(e){return new Ua(Et(e))}L.array=ru;var Ua=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.ttype=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttype.getChecker(r,s);return function(a,A){if(!Array.isArray(a))return A.fail(null,"is not an array",0);for(var u=0;u<a.length;u++){var h=i(a[u],A);if(!h)return A.fail(u,null,1)}return!0}},t})(Ue);L.TArray=Ua;function su(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new Ha(e.map(function(r){return Et(r)}))}L.tuple=su;var Ha=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.ttypes=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttypes.map(function(A){return A.getChecker(r,s)}),a=function(A,u){if(!Array.isArray(A))return u.fail(null,"is not an array",0);for(var h=0;h<i.length;h++){var g=i[h](A[h],u);if(!g)return u.fail(h,null,1)}return!0};return s?function(A,u){return a(A,u)?A.length<=i.length?!0:u.fail(i.length,"is extraneous",2):!1}:a},t})(Ue);L.TTuple=Ha;function ou(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new Oa(e.map(function(r){return Et(r)}))}L.union=ou;var Oa=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;s.ttypes=r;var i=r.map(function(A){return A instanceof wo||A instanceof ko?A.name:null}).filter(function(A){return A}),a=r.length-i.length;return i.length?(a>0&&i.push(a+" more"),s._failMsg="is none of "+i.join(", ")):s._failMsg="is none of "+a+" types",s}return t.prototype.getChecker=function(r,s){var i=this,a=this.ttypes.map(function(A){return A.getChecker(r,s)});return function(A,u){for(var h=u.unionResolver(),g=0;g<a.length;g++){var f=a[g](A,h.createContext());if(f)return!0}return u.resolveUnion(h),u.fail(null,i._failMsg,0)}},t})(Ue);L.TUnion=Oa;function iu(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return new Ga(e.map(function(r){return Et(r)}))}L.intersection=iu;var Ga=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.ttypes=r,s}return t.prototype.getChecker=function(r,s){var i=new Set,a=this.ttypes.map(function(A){return A.getChecker(r,s,i)});return function(A,u){var h=a.every(function(g){return g(A,u)});return h?!0:u.fail(null,null,0)}},t})(Ue);L.TIntersection=Ga;function au(e){return new xo(e)}L.enumtype=au;var xo=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.members=r,s.validValues=new Set,s._failMsg="is not a valid enum value",s.validValues=new Set(Object.keys(r).map(function(i){return r[i]})),s}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return i.validValues.has(a)?!0:A.fail(null,i._failMsg,0)}},t})(Ue);L.TEnumType=xo;function Au(e,t){return new Ja(e,t)}L.enumlit=Au;var Ja=(function(e){qe(t,e);function t(r,s){var i=e.call(this)||this;return i.enumName=r,i.prop=s,i._failMsg="is not "+r+"."+s,i}return t.prototype.getChecker=function(r,s){var i=this,a=Co(r,this.enumName);if(!(a instanceof xo))throw new Error("Type "+this.enumName+" used in enumlit is not an enum type");var A=a.members[this.prop];if(!a.members.hasOwnProperty(this.prop))throw new Error("Unknown value "+this.enumName+"."+this.prop+" used in enumlit");return function(u,h){return u===A?!0:h.fail(null,i._failMsg,-1)}},t})(Ue);L.TEnumLiteral=Ja;function cu(e){return Object.keys(e).map(function(t){return lu(t,e[t])})}function lu(e,t){return t instanceof yo?new Qo(e,t.ttype,!0):new Qo(e,Et(t),!1)}function uu(e,t){return new ja(e,cu(t))}L.iface=uu;var ja=(function(e){qe(t,e);function t(r,s){var i=e.call(this)||this;return i.bases=r,i.props=s,i.propSet=new Set(s.map(function(a){return a.name})),i}return t.prototype.getChecker=function(r,s,i){var a=this,A=this.bases.map(function(Q){return Co(r,Q).getChecker(r,s)}),u=this.props.map(function(Q){return Q.ttype.getChecker(r,s)}),h=new Fa.NoopContext,g=this.props.map(function(Q,w){return!Q.isOpt&&!u[w](void 0,h)}),f=function(Q,w){if(typeof Q!="object"||Q===null)return w.fail(null,"is not an object",0);for(var v=0;v<A.length;v++)if(!A[v](Q,w))return!1;for(var v=0;v<u.length;v++){var x=a.props[v].name,C=Q[x];if(C===void 0){if(g[v])return w.fail(x,"is missing",1)}else{var y=u[v](C,w);if(!y)return w.fail(x,null,1)}}return!0};if(!s)return f;var m=this.propSet;return i&&(this.propSet.forEach(function(Q){return i.add(Q)}),m=i),function(Q,w){if(!f(Q,w))return!1;for(var v in Q)if(!m.has(v))return w.fail(v,"is extraneous",2);return!0}},t})(Ue);L.TIface=ja;function pu(e){return new yo(Et(e))}L.opt=pu;var yo=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.ttype=r,s}return t.prototype.getChecker=function(r,s){var i=this.ttype.getChecker(r,s);return function(a,A){return a===void 0||i(a,A)}},t})(Ue);L.TOptional=yo;var Qo=(function(){function e(t,r,s){this.name=t,this.ttype=r,this.isOpt=s}return e})();L.TProp=Qo;function fu(e){for(var t=[],r=1;r<arguments.length;r++)t[r-1]=arguments[r];return new qa(new $a(t),Et(e))}L.func=fu;var qa=(function(e){qe(t,e);function t(r,s){var i=e.call(this)||this;return i.paramList=r,i.result=s,i}return t.prototype.getChecker=function(r,s){return function(i,a){return typeof i=="function"?!0:a.fail(null,"is not a function",0)}},t})(Ue);L.TFunc=qa;function hu(e,t,r){return new Ya(e,Et(t),!!r)}L.param=hu;var Ya=(function(){function e(t,r,s){this.name=t,this.ttype=r,this.isOpt=s}return e})();L.TParam=Ya;var $a=(function(e){qe(t,e);function t(r){var s=e.call(this)||this;return s.params=r,s}return t.prototype.getChecker=function(r,s){var i=this,a=this.params.map(function(g){return g.ttype.getChecker(r,s)}),A=new Fa.NoopContext,u=this.params.map(function(g,f){return!g.isOpt&&!a[f](void 0,A)}),h=function(g,f){if(!Array.isArray(g))return f.fail(null,"is not an array",0);for(var m=0;m<a.length;m++){var Q=i.params[m];if(g[m]===void 0){if(u[m])return f.fail(Q.name,"is missing",1)}else{var w=a[m](g[m],f);if(!w)return f.fail(Q.name,null,1)}}return!0};return s?function(g,f){return h(g,f)?g.length<=a.length?!0:f.fail(a.length,"is extraneous",2):!1}:h},t})(Ue);L.TParamList=$a;var Te=(function(e){qe(t,e);function t(r,s){var i=e.call(this)||this;return i.validator=r,i.message=s,i}return t.prototype.getChecker=function(r,s){var i=this;return function(a,A){return i.validator(a)?!0:A.fail(null,i.message,0)}},t})(Ue);L.BasicType=Te;L.basicTypes={any:new Te(function(e){return!0},"is invalid"),number:new Te(function(e){return typeof e=="number"},"is not a number"),object:new Te(function(e){return typeof e=="object"&&e},"is not an object"),boolean:new Te(function(e){return typeof e=="boolean"},"is not a boolean"),string:new Te(function(e){return typeof e=="string"},"is not a string"),symbol:new Te(function(e){return typeof e=="symbol"},"is not a symbol"),void:new Te(function(e){return e==null},"is not void"),undefined:new Te(function(e){return e===void 0},"is not undefined"),null:new Te(function(e){return e===null},"is not null"),never:new Te(function(e){return!1},"is unexpected"),Date:new Te(La("[object Date]"),"is not a Date"),RegExp:new Te(La("[object RegExp]"),"is not a RegExp")};var gu=Object.prototype.toString;function La(e){return function(t){return typeof t=="object"&&t&&gu.call(t)===e}}typeof Buffer<"u"&&(L.basicTypes.Buffer=new Te(function(e){return Buffer.isBuffer(e)},"is not a Buffer"));var du=function(e){L.basicTypes[e.name]=new Te(function(t){return t instanceof e},"is not a "+e.name)};for(ar=0,Io=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,ArrayBuffer];ar<Io.length;ar++)Ma=Io[ar],du(Ma);var Ma,ar,Io});var Do=Vt(X=>{"use strict";var mu=X&&X.__spreadArrays||function(){for(var e=0,t=0,r=arguments.length;t<r;t++)e+=arguments[t].length;for(var s=Array(e),i=0,t=0;t<r;t++)for(var a=arguments[t],A=0,u=a.length;A<u;A++,i++)s[i]=a[A];return s};Object.defineProperty(X,"__esModule",{value:!0});X.Checker=X.createCheckers=void 0;var fn=vo(),Ut=ir(),Ae=vo();Object.defineProperty(X,"TArray",{enumerable:!0,get:function(){return Ae.TArray}});Object.defineProperty(X,"TEnumType",{enumerable:!0,get:function(){return Ae.TEnumType}});Object.defineProperty(X,"TEnumLiteral",{enumerable:!0,get:function(){return Ae.TEnumLiteral}});Object.defineProperty(X,"TFunc",{enumerable:!0,get:function(){return Ae.TFunc}});Object.defineProperty(X,"TIface",{enumerable:!0,get:function(){return Ae.TIface}});Object.defineProperty(X,"TLiteral",{enumerable:!0,get:function(){return Ae.TLiteral}});Object.defineProperty(X,"TName",{enumerable:!0,get:function(){return Ae.TName}});Object.defineProperty(X,"TOptional",{enumerable:!0,get:function(){return Ae.TOptional}});Object.defineProperty(X,"TParam",{enumerable:!0,get:function(){return Ae.TParam}});Object.defineProperty(X,"TParamList",{enumerable:!0,get:function(){return Ae.TParamList}});Object.defineProperty(X,"TProp",{enumerable:!0,get:function(){return Ae.TProp}});Object.defineProperty(X,"TTuple",{enumerable:!0,get:function(){return Ae.TTuple}});Object.defineProperty(X,"TType",{enumerable:!0,get:function(){return Ae.TType}});Object.defineProperty(X,"TUnion",{enumerable:!0,get:function(){return Ae.TUnion}});Object.defineProperty(X,"TIntersection",{enumerable:!0,get:function(){return Ae.TIntersection}});Object.defineProperty(X,"array",{enumerable:!0,get:function(){return Ae.array}});Object.defineProperty(X,"enumlit",{enumerable:!0,get:function(){return Ae.enumlit}});Object.defineProperty(X,"enumtype",{enumerable:!0,get:function(){return Ae.enumtype}});Object.defineProperty(X,"func",{enumerable:!0,get:function(){return Ae.func}});Object.defineProperty(X,"iface",{enumerable:!0,get:function(){return Ae.iface}});Object.defineProperty(X,"lit",{enumerable:!0,get:function(){return Ae.lit}});Object.defineProperty(X,"name",{enumerable:!0,get:function(){return Ae.name}});Object.defineProperty(X,"opt",{enumerable:!0,get:function(){return Ae.opt}});Object.defineProperty(X,"param",{enumerable:!0,get:function(){return Ae.param}});Object.defineProperty(X,"tuple",{enumerable:!0,get:function(){return Ae.tuple}});Object.defineProperty(X,"union",{enumerable:!0,get:function(){return Ae.union}});Object.defineProperty(X,"intersection",{enumerable:!0,get:function(){return Ae.intersection}});Object.defineProperty(X,"BasicType",{enumerable:!0,get:function(){return Ae.BasicType}});var Eu=ir();Object.defineProperty(X,"VError",{enumerable:!0,get:function(){return Eu.VError}});function Bu(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];for(var r=Object.assign.apply(Object,mu([{},fn.basicTypes],e)),s={},i=0,a=e;i<a.length;i++)for(var A=a[i],u=0,h=Object.keys(A);u<h.length;u++){var g=h[u];s[g]=new Ka(r,A[g])}return s}X.createCheckers=Bu;var Ka=(function(){function e(t,r,s){if(s===void 0&&(s="value"),this.suite=t,this.ttype=r,this._path=s,this.props=new Map,r instanceof fn.TIface)for(var i=0,a=r.props;i<a.length;i++){var A=a[i];this.props.set(A.name,A.ttype)}this.checkerPlain=this.ttype.getChecker(t,!1),this.checkerStrict=this.ttype.getChecker(t,!0)}return e.prototype.setReportedPath=function(t){this._path=t},e.prototype.check=function(t){return this._doCheck(this.checkerPlain,t)},e.prototype.test=function(t){return this.checkerPlain(t,new Ut.NoopContext)},e.prototype.validate=function(t){return this._doValidate(this.checkerPlain,t)},e.prototype.strictCheck=function(t){return this._doCheck(this.checkerStrict,t)},e.prototype.strictTest=function(t){return this.checkerStrict(t,new Ut.NoopContext)},e.prototype.strictValidate=function(t){return this._doValidate(this.checkerStrict,t)},e.prototype.getProp=function(t){var r=this.props.get(t);if(!r)throw new Error("Type has no property "+t);return new e(this.suite,r,this._path+"."+t)},e.prototype.methodArgs=function(t){var r=this._getMethod(t);return new e(this.suite,r.paramList)},e.prototype.methodResult=function(t){var r=this._getMethod(t);return new e(this.suite,r.result)},e.prototype.getArgs=function(){if(!(this.ttype instanceof fn.TFunc))throw new Error("getArgs() applied to non-function");return new e(this.suite,this.ttype.paramList)},e.prototype.getResult=function(){if(!(this.ttype instanceof fn.TFunc))throw new Error("getResult() applied to non-function");return new e(this.suite,this.ttype.result)},e.prototype.getType=function(){return this.ttype},e.prototype._doCheck=function(t,r){var s=new Ut.NoopContext;if(!t(r,s)){var i=new Ut.DetailContext;throw t(r,i),i.getError(this._path)}},e.prototype._doValidate=function(t,r){var s=new Ut.NoopContext;if(t(r,s))return null;var i=new Ut.DetailContext;return t(r,i),i.getErrorDetail(this._path)},e.prototype._getMethod=function(t){var r=this.props.get(t);if(!r)throw new Error("Type has no property "+t);if(!(r instanceof fn.TFunc))throw new Error("Property "+t+" is not a method");return r},e})();X.Checker=Ka});var TA=Vt(Gn=>{"use strict";Gn.__esModule=!0;Gn.LinesAndColumns=void 0;var Tr=`
`,bA="\r",SA=(function(){function e(t){this.string=t;for(var r=[0],s=0;s<t.length;)switch(t[s]){case Tr:s+=Tr.length,r.push(s);break;case bA:s+=bA.length,t[s]===Tr&&(s+=Tr.length),r.push(s);break;default:s++;break}this.offsets=r}return e.prototype.locationForIndex=function(t){if(t<0||t>this.string.length)return null;for(var r=0,s=this.offsets;s[r+1]<=t;)r++;var i=t-s[r];return{line:r,column:i}},e.prototype.indexForLocation=function(t){var r=t.line,s=t.column;return r<0||r>=this.offsets.length||s<0||s>this.lengthOfLine(r)?null:this.offsets[r]+s},e.prototype.lengthOfLine=function(t){var r=this.offsets[t],s=t===this.offsets.length-1?this.string.length:this.offsets[t+1];return s-r},e})();Gn.LinesAndColumns=SA;Gn.default=SA});var _i=new TextEncoder,pc=new TextDecoder;function bi(e){return _i.encode(e)}function st(e){return typeof e=="string"?_i.encode(e):e}function Ge(e){return typeof e=="string"?e:pc.decode(e)}function dt(e){let t=[];for(let r of e.replace(/\\/g,"/").split("/"))if(!(r===""||r==="."))if(r===".."){if(t.length===0)throw new Error(`Path escapes the project root: ${e}`);t.pop()}else t.push(r);return t.join("/")}function Ct(e){return typeof e=="object"&&e!==null&&"files"in e&&e.files instanceof Map}function wt(e){let t=new Map;if(Ct(e)){for(let[s,i]of e.files)t.set(dt(s),i);return t}let r=e instanceof Map?e.entries():Object.entries(e);for(let[s,i]of r)t.set(dt(s),i);return t}function Zt(...e){return dt(e.filter(Boolean).join("/"))}function fc(e){let t=dt(e),r=t.lastIndexOf("/");return r===-1?"":t.slice(0,r)}function Xt(e,t){let r=t.split(/[?#]/)[0]??t,i=[...r.startsWith("/")?[]:fc(e).split("/").filter(Boolean),...r.split("/")],a=[];for(let A of i){if(A===""||A==="."||A===".."){if(A===".."){if(a.length===0)return null;a.pop()}continue}a.push(A)}return a.join("/")}function Ns(e){let t="";for(let s=0;s<e.length;s+=32768){let i=e.subarray(s,s+32768);t+=String.fromCharCode(...i)}return btoa(t)}var hc={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",ico:"image/x-icon",bmp:"image/bmp",avif:"image/avif",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",mp3:"audio/mpeg",wav:"audio/wav",ogg:"audio/ogg",mp4:"video/mp4",webm:"video/webm",json:"application/json",txt:"text/plain",html:"text/html",css:"text/css",js:"text/javascript",wasm:"application/wasm"};function kt(e){let t=e.split(".").pop()?.toLowerCase()??"";return hc[t]??"application/octet-stream"}function xt(e,t){return`data:${t};base64,${Ns(e)}`}var be=Uint8Array,Je=Uint16Array,Us=Int32Array,Hs=new be([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Os=new be([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Si=new be([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pi=function(e,t){for(var r=new Je(31),s=0;s<31;++s)r[s]=t+=1<<e[s-1];for(var i=new Us(r[30]),s=1;s<30;++s)for(var a=r[s];a<r[s+1];++a)i[a]=a-r[s]<<5|s;return{b:r,r:i}},Ui=Pi(Hs,2),gc=Ui.b,Ls=Ui.r;gc[28]=258,Ls[258]=28;var Hi=Pi(Os,0),Dh=Hi.b,Ti=Hi.r,Ms=new Je(32768);for(se=0;se<32768;++se)ot=(se&43690)>>1|(se&21845)<<1,ot=(ot&52428)>>2|(ot&13107)<<2,ot=(ot&61680)>>4|(ot&3855)<<4,Ms[se]=((ot&65280)>>8|(ot&255)<<8)>>1;var ot,se,nn=(function(e,t,r){for(var s=e.length,i=0,a=new Je(t);i<s;++i)e[i]&&++a[e[i]-1];var A=new Je(t);for(i=1;i<t;++i)A[i]=A[i-1]+a[i-1]<<1;var u;if(r){u=new Je(1<<t);var h=15-t;for(i=0;i<s;++i)if(e[i])for(var g=i<<4|e[i],f=t-e[i],m=A[e[i]-1]++<<f,Q=m|(1<<f)-1;m<=Q;++m)u[Ms[m]>>h]=g}else for(u=new Je(s),i=0;i<s;++i)e[i]&&(u[i]=Ms[A[e[i]-1]++]>>15-e[i]);return u}),yt=new be(288);for(se=0;se<144;++se)yt[se]=8;var se;for(se=144;se<256;++se)yt[se]=9;var se;for(se=256;se<280;++se)yt[se]=7;var se;for(se=280;se<288;++se)yt[se]=8;var se,Yn=new be(32);for(se=0;se<32;++se)Yn[se]=5;var se,dc=nn(yt,9,0);var mc=nn(Yn,5,0);var Oi=function(e){return(e+7)/8|0},Gi=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new be(e.subarray(t,r))};var Ec=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Lt=function(e,t,r){var s=new Error(t||Ec[e]);if(s.code=e,Error.captureStackTrace&&Error.captureStackTrace(s,Lt),!r)throw s;return s};var it=function(e,t,r){r<<=t&7;var s=t/8|0;e[s]|=r,e[s+1]|=r>>8},en=function(e,t,r){r<<=t&7;var s=t/8|0;e[s]|=r,e[s+1]|=r>>8,e[s+2]|=r>>16},Rs=function(e,t){for(var r=[],s=0;s<e.length;++s)e[s]&&r.push({s,f:e[s]});var i=r.length,a=r.slice();if(i<=1){var A=i&&r[0].s,u=new be(A+1);return u[A]=1,{t:u,l:1}}r.sort(function(q,U){return q.f-U.f}),r.push({s:-1,f:25001});var h=r[0],g=r[1],f=0,m=1,Q=2;for(r[0]={s:-1,f:h.f+g.f,l:h,r:g};m!=i-1;)h=r[r[f].f<r[Q].f?f++:Q++],g=r[f!=m&&r[f].f<r[Q].f?f++:Q++],r[m++]={s:-1,f:h.f+g.f,l:h,r:g};for(var w=a[0].s,s=1;s<i;++s)a[s].s>w&&(w=a[s].s);var v=new Je(w+1),x=Fs(r[m-1],v,0);if(x>t){var s=0,C=0,y=x-t,D=1<<y;for(a.sort(function(U,S){return v[S.s]-v[U.s]||U.f-S.f});s<i;++s){var M=a[s].s;if(v[M]>t)C+=D-(1<<x-v[M]),v[M]=t;else break}for(C>>=y;C>0;){var R=a[s].s;v[R]<t?C-=1<<t-v[R]++-1:++s}for(;s>=0&&C;--s){var b=a[s].s;v[b]==t&&(--v[b],++C)}x=t}return{t:new be(v),l:x}},Fs=function(e,t,r){return e.s==-1?Math.max(Fs(e.l,t,r+1),Fs(e.r,t,r+1)):t[e.s]=r},Ni=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Je(++t),s=0,i=e[0],a=1,A=function(h){r[s++]=h},u=1;u<=t;++u)if(e[u]==i&&u!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)A(32754);a>2&&(A(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(A(i),--a;a>6;a-=6)A(8304);a>2&&(A(a-3<<5|8208),a=0)}for(;a--;)A(i);a=1,i=e[u]}return{c:r.subarray(0,s),n:t}},tn=function(e,t){for(var r=0,s=0;s<t.length;++s)r+=e[s]*t[s];return r},Ji=function(e,t,r){var s=r.length,i=Oi(t+2);e[i]=s,e[i+1]=s>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<s;++a)e[i+a+4]=r[a];return(i+4+s)*8},Ri=function(e,t,r,s,i,a,A,u,h,g,f){it(t,f++,r),++i[256];for(var m=Rs(i,15),Q=m.t,w=m.l,v=Rs(a,15),x=v.t,C=v.l,y=Ni(Q),D=y.c,M=y.n,R=Ni(x),b=R.c,q=R.n,U=new Je(19),S=0;S<D.length;++S)++U[D[S]&31];for(var S=0;S<b.length;++S)++U[b[S]&31];for(var te=Rs(U,7),O=te.t,he=te.l,oe=19;oe>4&&!O[Si[oe-1]];--oe);var Ne=g+5<<3,z=tn(i,yt)+tn(a,Yn)+A,Ie=tn(i,Q)+tn(a,x)+A+14+3*oe+tn(U,O)+2*U[16]+3*U[17]+7*U[18];if(h>=0&&Ne<=z&&Ne<=Ie)return Ji(t,f,e.subarray(h,h+g));var Qe,ce,xe,Ce;if(it(t,f,1+(Ie<z)),f+=2,Ie<z){Qe=nn(Q,w,0),ce=Q,xe=nn(x,C,0),Ce=x;var Oe=nn(O,he,0);it(t,f,M-257),it(t,f+5,q-1),it(t,f+10,oe-4),f+=14;for(var S=0;S<oe;++S)it(t,f+3*S,O[Si[S]]);f+=3*oe;for(var ye=[D,b],Me=0;Me<2;++Me)for(var De=ye[Me],S=0;S<De.length;++S){var E=De[S]&31;it(t,f,Oe[E]),f+=O[E],E>15&&(it(t,f,De[S]>>5&127),f+=De[S]>>12)}}else Qe=dc,ce=yt,xe=mc,Ce=Yn;for(var S=0;S<u;++S){var _=s[S];if(_>255){var E=_>>18&31;en(t,f,Qe[E+257]),f+=ce[E+257],E>7&&(it(t,f,_>>23&31),f+=Hs[E]);var G=_&31;en(t,f,xe[G]),f+=Ce[G],G>3&&(en(t,f,_>>5&8191),f+=Os[G])}else en(t,f,Qe[_]),f+=ce[_]}return en(t,f,Qe[256]),f+ce[256]},Bc=new Us([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ic=new be(0),Qc=function(e,t,r,s,i,a){var A=a.z==null?e.length:a.z,u=new be(s+A+5*(1+Math.ceil(A/7e3))+i),h=u.subarray(s,u.length-i),g=a.l,f=(a.r||0)&7,m=a.w||0;if(t){f&&(h[0]=a.r>>3);for(var Q=Bc[t-1],w=Q>>13,v=Q&8191,x=(1<<r)-1,C=a.p||new Je(32768),y=a.h||new Je(x+1),D=Math.ceil(r/3),M=2*D,R=function(_e){return(e[_e]^e[_e+1]<<D^e[_e+2]<<M)&x},b=new Us(25e3),q=new Je(288),U=new Je(32),S=0,te=0,O=a.i||0,he=0,oe=m;O+2<A;++O){var Ne=R(O),z=O&32767,Ie=y[Ne];if(C[z]=Ie,y[Ne]=z,m<=O){var Qe=A-O;if((S>7e3||he>24576)&&(Qe>423||!g)){f=Ri(e,h,0,b,q,U,te,he,oe,O-oe,f),he=S=te=0,oe=O;for(var ce=0;ce<286;++ce)q[ce]=0;for(var ce=0;ce<30;++ce)U[ce]=0}var xe=2,Ce=0,Oe=v,ye=z-Ie&32767;if(Qe>2&&Ne==R(O-ye))for(var Me=Math.min(w,Qe)-1,De=Math.min(32767,O),E=Math.min(258,Qe);ye<=De&&--Oe&&z!=Ie;){if(e[O+xe]==e[O+xe-ye]){for(var _=0;_<E&&e[O+_]==e[O+_-ye];++_);if(_>xe){if(xe=_,Ce=ye,_>Me)break;for(var G=Math.min(ye,_-2),F=0,ce=0;ce<G;++ce){var V=O-ye+ce&32767,$=C[V],ee=V-$&32767;ee>F&&(F=ee,Ie=V)}}}z=Ie,Ie=C[z],ye+=z-Ie&32767}if(Ce){b[he++]=268435456|Ls[xe]<<18|Ti[Ce];var ue=Ls[xe]&31,me=Ti[Ce]&31;te+=Hs[ue]+Os[me],++q[257+ue],++U[me],m=O+xe,++S}else b[he++]=e[O],++q[e[O]]}}for(O=Math.max(O,m);O<A;++O)b[he++]=e[O],++q[e[O]];f=Ri(e,h,g,b,q,U,te,he,oe,O-oe,f),g||(a.r=f&7|h[f/8|0]<<3,f-=7,a.h=y,a.p=C,a.i=O)}else{for(var we=Math.max(A,m+g),O=m;O<we;O+=65535){var de=O+65535;de>=A&&(h[f/8|0]=g,de=A),f=Ji(h,f+1,e.subarray(O,de))}a.i=A}return Gi(u,0,s+Oi(f)+i)},Cc=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,s=9;--s;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),wc=function(){var e=-1;return{p:function(t){for(var r=e,s=0;s<t.length;++s)r=Cc[r&255^t[s]]^r>>>8;e=r},d:function(){return~e}}},ji=function(){var e=1,t=0;return{p:function(r){for(var s=e,i=t,a=r.length|0,A=0;A!=a;){for(var u=Math.min(A+2655,a);A<u;++A)i+=s+=r[A];s=(s&65535)+15*(s>>16),i=(i&65535)+15*(i>>16)}e=s,t=i},d:function(){return e%=65521,t%=65521,(e&255)<<24|(e&65280)<<8|(t&255)<<8|t>>8}}},qi=function(e,t,r,s,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),A=new be(a.length+e.length);A.set(a),A.set(e,a.length),e=A,i.w=a.length}return Qc(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,s,i)},Gs=function(e,t){var r={};for(var s in e)r[s]=e[s];for(var s in t)r[s]=t[s];return r};var ke=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},mt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};var kc=function(e,t){var r=t.level,s=r==0?0:r<6?1:r==9?3:2;if(e[0]=120,e[1]=s<<6|(t.dictionary&&32),e[1]|=31-(e[0]<<8|e[1])%31,t.dictionary){var i=ji();i.p(t.dictionary),ke(e,2,i.d())}};function xc(e,t){return qi(e,t||{},0,0)}function Yi(e,t){t||(t={});var r=ji();r.p(e);var s=qi(e,t,t.dictionary?6:2,4);return kc(s,t),ke(s,s.length-4,r.d()),s}var $i=function(e,t,r,s){for(var i in e){var a=e[i],A=t+i,u=s;Array.isArray(a)&&(u=Gs(s,a[1]),a=a[0]),ArrayBuffer.isView(a)?r[A]=[a,u]:(r[A+="/"]=[new be(0),u],$i(a,A,r,s))}},Li=typeof TextEncoder<"u"&&new TextEncoder,yc=typeof TextDecoder<"u"&&new TextDecoder,vc=0;try{yc.decode(Ic,{stream:!0}),vc=1}catch{}function Mi(e,t){if(t){for(var r=new be(e.length),s=0;s<e.length;++s)r[s]=e.charCodeAt(s);return r}if(Li)return Li.encode(e);for(var i=e.length,a=new be(e.length+(e.length>>1)),A=0,u=function(f){a[A++]=f},s=0;s<i;++s){if(A+5>a.length){var h=new be(A+8+(i-s<<1));h.set(a),a=h}var g=e.charCodeAt(s);g<128||t?u(g):g<2048?(u(192|g>>6),u(128|g&63)):g>55295&&g<57344?(g=65536+((g&1023)<<10)|e.charCodeAt(++s)&1023,u(240|g>>18),u(128|g>>12&63),u(128|g>>6&63),u(128|g&63)):(u(224|g>>12),u(128|g>>6&63),u(128|g&63))}return Gi(a,0,A)}var Ki=function(e){var t=0;if(e)for(var r in e){var s=e[r].length;t+=s+4}return t>65535&&Lt(9),t},Ps=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Fi=function(e,t,r,s,i,a,A,u){var h=s.length,g=u&&u.length,f=r.extra,m=r.size;f&&f[1]&&Lt(9),ke(e,t,A>=0?33639248:67324752),t+=4,A>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var Q=new Date(r.mtime==null?Date.now():r.mtime),w=Q.getFullYear()-1980;if((w<0||w>119)&&Lt(10),ke(e,t,w<<25|Q.getMonth()+1<<21|Q.getDate()<<16|Q.getHours()<<11|Q.getMinutes()<<5|Q.getSeconds()>>1),t+=4,a>=0){var v=Ps(m,a,A);if(v){var x=new be(v-4);f=Gs(f||{},{1:x}),mt(x,0,m),mt(x,8,a),A>=0&&(mt(x,16,A),A=4294967295),m=a=4294967295}ke(e,t,r.crc),ke(e,t+4,a),ke(e,t+8,m)}ke(e,t+12,h),ke(e,t+14,Ki(f)),t+=16,A>=0&&(ke(e,t,g),ke(e,t+6,r.attrs),ke(e,t+10,A),t+=14),e.set(s,t),t+=h;for(var C in f){var y=f[C],D=y.length;ke(e,t,+C),ke(e,t+2,D),e.set(y,t+4),t+=4+D}return g&&(e.set(u,t),t+=g),t},Dc=function(e,t){return e>65535||t>4294967295?98:22},_c=function(e,t,r,s,i,a){(s>65535||a>4294967295)&&(ke(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,mt(e,t+24,s),mt(e,t+32,s),mt(e,t+40,i),mt(e,t+48,a),ke(e,t+56,117853008),mt(e,t+64,t+r),e[t+72]=1,s=65535,i=a=4294967295,t+=76),ke(e,t,101010256),ke(e,t+8,s),ke(e,t+10,s),ke(e,t+12,i),ke(e,t+16,a)};function Wi(e,t){t||(t={});var r=Object.create(null),s=[];$i(e,"",r,t);var i=0,a=0;for(var A in r){var u=r[A],h=u[0],g=u[1],f=g.level==0?0:8,m=Mi(A),Q=m.length,w=g.comment,v=w&&Mi(w),x=v?v.length:0,C=Ki(g.extra);Q>65535&&Lt(11),x>65535&&Lt(15);var y=f?xc(h,g):h,D=y.length,M=wc();M.p(h),s.push(Gs(g,{size:h.length,crc:M.d(),c:y,f:m,m:v,u:Q!=A.length||v&&w.length!=x,o:i,compression:f}));var R=30+Q+C+Ps(h.length,D,-1)+D;a+=R+46+Q+C+Ps(h.length,D,i)+x,i+=R}for(var b=new be(a+Dc(s.length,i)),q=i,U=a-i,S=0;S<s.length;++S){var m=s[S];b.set(m.c,Fi(b,m.o,m,m.f,m.u,m.c.length,-1)),i=Fi(b,i,m,m.f,m.u,m.c.length,m.o,m.m)}return _c(b,i,0,s.length,U,q),b}var bc=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let r=t;for(let s=0;s<8;s+=1)r=r&1?3988292384^r>>>1:r>>>1;e[t]=r>>>0}return e})();function Sc(e){let t=4294967295;for(let r=0;r<e.length;r+=1)t=bc[(t^e[r])&255]^t>>>8;return(t^4294967295)>>>0}function at(e){let t=0;for(let i of e)t+=i.length;let r=new Uint8Array(t),s=0;for(let i of e)r.set(i,s),s+=i.length;return r}function Mt(e){return new Uint8Array([e>>>24&255,e>>>16&255,e>>>8&255,e&255])}function zi(e){return new Uint8Array([e&255,e>>>8&255,e>>>16&255,e>>>24&255])}function rn(e){return new Uint8Array([e&255,e>>>8&255])}function Js(e,t){let r=new TextEncoder().encode(e),s=at([r,t]);return at([Mt(t.length),s,Mt(Sc(s))])}function Tc(e,t,r){let s=e*4,i=new Uint8Array((s+1)*t);for(let h=0;h<t;h+=1){let g=h*(s+1);i[g]=0,i.set(r.subarray(h*s,(h+1)*s),g+1)}let a=new Uint8Array(13);a.set(Mt(e),0),a.set(Mt(t),4),a[8]=8,a[9]=6,a[10]=0,a[11]=0,a[12]=0;let A=new Uint8Array([137,80,78,71,13,10,26,10]),u=Yi(i,{level:9});return at([A,Js("IHDR",a),Js("IDAT",u),Js("IEND",new Uint8Array(0))])}function Vi(e){let t=e.trim().replace(/^#/,"");if(/^[0-9a-fA-F]{3}$/.test(t))return[parseInt(t[0]+t[0],16),parseInt(t[1]+t[1],16),parseInt(t[2]+t[2],16)];if(/^[0-9a-fA-F]{6}$/.test(t))return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)];throw new Error(`Invalid icon color: ${e}. Use a hex color such as #2563eb.`)}function $n(e){return e<0?0:e>1?1:e}function Nc(e,t={}){let r=Vi(t.color??"#2563eb"),s=Vi(t.accent??"#7c3aed"),i=new Uint8Array(e*e*4),a=e/2,A=e*.22,u=e*.24,h=e*.045,g=e*.065;for(let f=0;f<e;f+=1)for(let m=0;m<e;m+=1){let Q=m+.5-a,w=f+.5-a,v=Math.abs(Q)-(a-A),x=Math.abs(w)-(a-A),C=Math.hypot(Math.max(v,0),Math.max(x,0)),y=Math.min(Math.max(v,x),0),D=C+y-A,M=$n(.5-D),R=$n((m+f)/(2*e)),b=r[0]+(s[0]-r[0])*R,q=r[1]+(s[1]-r[1])*R,U=r[2]+(s[2]-r[2])*R,S=Math.hypot(Q,w),te=$n(.5-(Math.abs(S-u)-h)),O=$n(.5-(S-g)),he=Math.max(te,O);b=b+(255-b)*he,q=q+(255-q)*he,U=U+(255-U)*he;let oe=(f*e+m)*4;i[oe]=Math.round(b),i[oe+1]=Math.round(q),i[oe+2]=Math.round(U),i[oe+3]=Math.round(M*255)}return i}function Rc(e){let t=at([rn(0),rn(1),rn(e.length)]),r=[],s=6+e.length*16;for(let i of e){let a=i.size>=256?0:i.size;r.push(at([new Uint8Array([a,a,0,0]),rn(1),rn(32),zi(i.png.length),zi(s)])),s+=i.png.length}return at([t,...r,...e.map(i=>i.png)])}function Lc(e){let t=e.map(s=>at([new TextEncoder().encode(s.type),Mt(s.png.length+8),s.png])),r=at(t);return at([new TextEncoder().encode("icns"),Mt(r.length+8),r])}function Zi(e={}){let t=new Map,r=a=>{let A=t.get(a);return A||(A=Tc(a,a,Nc(a,e)),t.set(a,A)),A},s=Rc([16,32,48,64,128,256].map(a=>({size:a,png:r(a)}))),i=Lc([{type:"ic11",png:r(32)},{type:"ic12",png:r(64)},{type:"ic07",png:r(128)},{type:"ic08",png:r(256)},{type:"ic09",png:r(512)},{type:"ic10",png:r(1024)}]);return{"src-tauri/icons/32x32.png":r(32),"src-tauri/icons/128x128.png":r(128),"src-tauri/icons/128x128@2x.png":r(256),"src-tauri/icons/icon.png":r(512),"src-tauri/icons/icon.ico":s,"src-tauri/icons/icon.icns":i,"src-tauri/icons/app-icon.png":r(1024)}}var js=`:root {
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
`;function Mc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fc(e,t){return`<!doctype html>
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
`}var Pc={compilerOptions:{target:"ES2020",useDefineForClassFields:!0,module:"ESNext",lib:["ES2020","DOM","DOM.Iterable"],skipLibCheck:!0,moduleResolution:"bundler",allowImportingTsExtensions:!0,resolveJsonModule:!0,isolatedModules:!0,noEmit:!0,strict:!0,noUnusedLocals:!0,noUnusedParameters:!0,noFallthroughCasesInSwitch:!0},include:["src"]};function Uc(e){let t=JSON.parse(JSON.stringify(Pc));return e==="react"?t.compilerOptions.jsx="react-jsx":e==="preact"&&(t.compilerOptions.jsx="react-jsx",t.compilerOptions.jsxImportSource="preact"),JSON.stringify(t,null,2)+`
`}function Hc(e){let t=`  clearScreen: false,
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
`}function Oc(e){let{name:t,version:r,framework:s}=e,i={"@tauri-apps/api":"^2"},a={"@tauri-apps/cli":"^2",typescript:"~5.9.3",vite:"^7.3.8"};return s==="react"?(i.react="^18.3.1",i["react-dom"]="^18.3.1",a["@types/react"]="^18.3.12",a["@types/react-dom"]="^18.3.1",a["@vitejs/plugin-react"]="^5.2.0"):s==="preact"&&(i.preact="^10.29.8"),JSON.stringify({name:t,private:!0,version:r,type:"module",scripts:{dev:"vite",build:"tsc && vite build",preview:"vite preview",tauri:"tauri","android:init":"tauri android init --ci","android:build":"tauri android build --debug --apk --target aarch64"},dependencies:i,devDependencies:a},null,2)+`
`}var Gc=`import { invoke } from "@tauri-apps/api/core";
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
`,Jc=`import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`,jc=`import { useState, type FormEvent } from "react";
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
`,qc=`import { render } from "preact";
import App from "./App";
import "./App.css";

render(<App />, document.getElementById("root") as HTMLElement);
`,Yc=`import { useState } from "preact/hooks";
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
`;function Xi(e,t){let r=Mc(t.title),s={"package.json":Oc({name:t.name,version:t.version,framework:e}),"index.html":Fc(e,r),"tsconfig.json":Uc(e),"vite.config.ts":Hc(e),"src/vite-env.d.ts":`/// <reference types="vite/client" />
`};return e==="vanilla"?(s["src/main.ts"]=Gc.replace("__APP_TITLE__",r),s["src/styles.css"]=js):e==="react"?(s["src/main.tsx"]=Jc,s["src/App.tsx"]=jc.replace("__APP_TITLE__",r),s["src/App.css"]=js):(s["src/main.tsx"]=qc,s["src/App.tsx"]=Yc.replace("__APP_TITLE__",r),s["src/App.css"]=js),s}var $c=["libwebkit2gtk-4.1-dev","libappindicator3-dev","librsvg2-dev","patchelf","xdg-utils"].join(" ");function ea(e={}){let t=e.android??!0,r=(e.productName??"App").replace(/'/g,"''"),s=e.nodeVersion??"lts/*",i=`  desktop:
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
          sudo apt-get install -y ${$c}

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
`}var Kc=/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/,Wc=/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;function ta(e){let t=e.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").replace(/-{2,}/g,"-");return t||(t="tauri-app"),/^[0-9]/.test(t)&&(t=`app-${t}`),t}function na(e){return e.trim().split(/[-_\s]+/).filter(Boolean).map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")||"Tauri App"}function zc(e){if(!e)throw new Error("productName must not be empty.");if(/[\\/:*?"<>|]/.test(e))throw new Error(`Invalid productName "${e}". It must not contain \\ / : * ? " < > |.`)}function Vc(e){let{productName:t,framework:r,android:s}=e;return`# ${t}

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
`:""}`}function Zc(e){let{productName:t,version:r,identifier:s,window:i}=e,a={label:"main",title:i.title,width:i.width,height:i.height,resizable:i.resizable};return i.minWidth!==void 0&&(a.minWidth=i.minWidth),i.minHeight!==void 0&&(a.minHeight=i.minHeight),{$schema:"https://schema.tauri.app/config/2",productName:t,version:r,identifier:s,build:{beforeDevCommand:"npm run dev",devUrl:"http://localhost:1420",beforeBuildCommand:"npm run build",frontendDist:"../dist"},app:{windows:[a],security:{csp:null}},bundle:{active:!0,targets:"all",icon:["icons/32x32.png","icons/128x128.png","icons/128x128@2x.png","icons/icon.icns","icons/icon.ico"]}}}function Xc(e){let t=`${e.name.replace(/-/g,"_")}_lib`,r=["[package]",`name = ${JSON.stringify(e.name)}`,`version = ${JSON.stringify(e.version)}`,`description = ${JSON.stringify(e.description)}`];return e.author&&r.push(`authors = [${JSON.stringify(e.author)}]`),r.push('edition = "2021"',"","[lib]",`name = ${JSON.stringify(t)}`,'crate-type = ["staticlib", "cdylib", "rlib"]',"","[build-dependencies]",'tauri-build = { version = "2", features = [] }',"","[dependencies]",'tauri = { version = "2", features = [] }','tauri-plugin-opener = "2"','serde = { version = "1", features = ["derive"] }','serde_json = "1"',""),r.join(`
`)}var el=`// Prevents an extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    app_lib::run();
}
`,tl=`#[tauri::command]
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
`;function nl(e){return el.replace("app_lib::run()",`${e}::run()`)}var rl=`node_modules
dist
dist-ssr
*.local
.DS_Store

# Tauri
src-tauri/target
src-tauri/gen/schemas
`;function qs(e){if(!e||typeof e.name!="string"||e.name.trim()==="")throw new Error("createTauriProject requires a non-empty name.");let t=e.framework??"vanilla";if(t!=="vanilla"&&t!=="react"&&t!=="preact")throw new Error(`Unknown framework "${String(t)}". Use "vanilla", "react" or "preact".`);let r=ta(e.name),s=(e.productName??na(e.name)).trim();zc(s);let i=e.identifier??`com.example.${r.replace(/-/g,"")}`;if(!Kc.test(i))throw new Error(`Invalid identifier "${i}". Use a reverse-DNS identifier such as "com.example.myapp" with letters, digits and underscores.`);let a=e.version??"0.1.0";if(!Wc.test(a))throw new Error(`Invalid version "${a}". Use a semantic version such as "1.0.0".`);let A={title:s,width:800,height:600,resizable:!0,...e.window},u=e.android??!0,h=e.includeWorkflow??!0,g=e.description??`${s} is a Tauri app.`,f=new Map;for(let[Q,w]of Object.entries(Xi(t,{title:s,name:r,version:a})))f.set(Q,w);let m=`${r.replace(/-/g,"_")}_lib`;if(f.set("src-tauri/Cargo.toml",Xc({name:r,version:a,description:g,author:e.author})),f.set("src-tauri/build.rs",`fn main() {
    tauri_build::build()
}
`),f.set("src-tauri/src/main.rs",nl(m)),f.set("src-tauri/src/lib.rs",tl),f.set("src-tauri/tauri.conf.json",JSON.stringify(Zc({productName:s,version:a,identifier:i,window:A}),null,2)+`
`),f.set("src-tauri/capabilities/default.json",JSON.stringify({$schema:"../gen/schemas/desktop-schema.json",identifier:"default",description:"Capabilities for the main window",windows:["main"],permissions:["core:default","opener:default"]},null,2)+`
`),e.icon!==!1)for(let[Q,w]of Object.entries(Zi(e.icon??{})))f.set(Q,w);if(f.set(".gitignore",rl),f.set("README.md",Vc({name:r,productName:s,framework:t,android:u})),h&&f.set(".github/workflows/build.yml",ea({android:u,productName:s})),e.files)for(let[Q,w]of wt(e.files))f.set(Q,w);return{name:r,productName:s,identifier:i,version:a,framework:t,files:f}}function Ys(e){let r=(Ct(e)?e.files:wt(e)).get("src-tauri/tauri.conf.json");if(r!==void 0)try{return JSON.parse(Ge(r))}catch{return}}function $s(e){let t=e.get("tsconfig.json");if(t!==void 0)try{let s=JSON.parse(Ge(t));if(typeof s.compilerOptions?.jsxImportSource=="string")return s.compilerOptions.jsxImportSource}catch{}let r=e.get("package.json");if(r!==void 0)try{let s=JSON.parse(Ge(r)),i={...s.dependencies,...s.devDependencies};if(i.preact&&!i.react)return"preact"}catch{}return"react"}function ra(e,t={}){let r=wt(e),s=t.compressLevel??6,i={};for(let a of[...r.keys()].sort())i[a]=[st(r.get(a)),{level:s}];return Wi(i)}function Ks(e,t){if(typeof document>"u"||typeof URL>"u")throw new Error("downloadProjectZip needs a browser environment. Use exportProjectZip instead.");let r=t??(Ct(e)?`${e.name}.zip`:"tauri-project.zip"),s=ra(e),i=new Blob([s],{type:"application/zip"}),a=URL.createObjectURL(i),A=document.createElement("a");A.href=a,A.download=r.endsWith(".zip")?r:`${r}.zip`,A.style.display="none",document.body.appendChild(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}var sl=new Uint8Array(new Uint16Array([1]).buffer)[0]===1,ol=typeof Buffer<"u",Kn=/\r\n?/g;function Ws(e,t,r){if(r<1||t+r>e.length)throw new SyntaxError;let s=0,i=t+r;for(let a=t;a<i;a++){let A=e.charCodeAt(a),u=32|A,h=A>=48&&A<=57?A-48:u>=97&&u<=102?u-87:-1;if(h===-1)throw new SyntaxError;s=16*s+h}return s}function oa(e,t="@"){K||Al();let r=e.length+1,s=(K.__heap_base.value||K.__heap_base)+4*r+16-K.memory.buffer.byteLength;s>0&&K.memory.grow(Math.ceil(s/65536));let i=K.sa(r-1);if(e.length>=64&&ol)Buffer.from(K.memory.buffer,i,2*(r-1)).write(e,"utf16le");else{let Q=K.memory.buffer;Wn?.buffer!==Q&&(Wn=new Uint16Array(Q,i)),(sl?al:il)(e,Wn)}if(!K.parse())throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,K.e()).split(`
`).length}:${K.e()-e.lastIndexOf(`
`,K.e()-1)}`),{idx:K.e()});let a=[],A=[];for(;K.ri();){let Q=K.is(),w=K.ie(),v=K.it(),x=15&v,C=K.ai(),y=K.id(),D=K.ss(),M=K.se(),R=K.ip(),b,q=!1;if(1&R?b=g(y===-1?Q:Q+1,y===-1?w:w-1,Q,!!(2&R)):y!==-1&&e[Q]==="`"&&(b=m(Q,w),q=b!==void 0),x===3)a.push({type:"import-meta",specifier:null,typeOnly:!1,start:Q,end:w,importStart:D,importEnd:M});else if(y!==-1){let U=x===5?"source":x===7?"defer":null;a.push({type:"dynamic",specifier:b,glob:q,phase:U,start:Q,end:w,importStart:D,importEnd:M,dynamicStart:y,attributes:null,attributesStart:C,probablyTypeOnly:!!(16&v)})}else{let U=null;if(C!==-1){for(U=[],K.rsa();K.ra();){let te=K.aks(),O=K.ake(),he=K.avs(),oe=K.ave();U.push([f(te,O),f(he,oe)])}U.length===0&&(U=null)}let S=x===4?"source":x===6?"defer":null;a.push({type:x===8?"reexport-star":"static",specifier:b,phase:S,start:Q,end:w,importStart:D,importEnd:M,attributes:U,attributesStart:C,typeOnly:!!(16&v)})}}let u=K.re(),h=u===0?void 0:new DataView(K.memory.buffer);for(;u!==0;){let Q=h.getUint32(u,!0)-i>>>1,w=h.getUint32(u+4,!0)-i>>>1,v=h.getUint32(u+8,!0),x=v===0?-1:v-i>>>1,C=h.getUint32(u+12,!0),y=C===0?-1:C-i>>>1,D=h.getUint32(u+16,!0)-i>>>1,M=h.getUint32(u+20,!0),R=h.getUint8(u+24),b=h.getUint8(u+25),q=!!(4&b);if(R===3)A.push({type:"reexport-all",from:a[M].specifier,importIndex:M,start:Q,end:w,exportStart:D,typeOnly:q});else{let U=f(Q,w);if(R===1){let S=x<0?void 0:f(x,y);A.push({type:"direct",name:U,localName:S,start:Q,end:w,localStart:x,localEnd:y,exportStart:D,typeOnly:q})}else{let S=3&b,te=S===0?f(x,y):S===1?"default":null;A.push({type:"reexport",name:U,importName:te,importNameStart:S===0?x:-1,importNameEnd:S===0?y:-1,from:a[M].specifier,importIndex:M,start:Q,end:w,exportStart:D,typeOnly:q})}}u=K.re()}function g(Q,w,v,x=!1){try{return(function(C,y){let D=C.indexOf("\\");if(D===-1)return y?C.replace(Kn,`
`):C;let M=C.slice(0,D),R=y?M.replace(Kn,`
`):M;for(;;){let b=D+1;if(b>=C.length)throw new SyntaxError;let q=C.charCodeAt(b++);switch(q){case 13:C.charCodeAt(b)===10&&b++;break;case 10:case 8232:case 8233:break;case 114:R+="\r";break;case 110:R+=`
`;break;case 116:R+="	";break;case 98:R+="\b";break;case 102:R+="\f";break;case 118:R+="\v";break;case 120:R+=String.fromCharCode(Ws(C,b,2)),b+=2;break;case 117:{let S;if(C.charCodeAt(b)===123){let te=C.indexOf("}",++b);if(te===-1)throw new SyntaxError;S=Ws(C,b,te-b),b=te+1}else S=Ws(C,b,4),b+=4;if(S>1114111)throw new SyntaxError;S<=65535?R+=String.fromCharCode(S):(S-=65536,R+=String.fromCharCode(55296+(S>>10),56320+(1023&S)));break}case 48:{let S=C.charCodeAt(b);if(S>=48&&S<=57)throw new SyntaxError;R+="\0";break}default:if(q>=49&&q<=57)throw new SyntaxError;R+=String.fromCharCode(q)}let U=C.indexOf("\\",b);if(U===-1)return M=C.slice(b),R+(y?M.replace(Kn,`
`):M);M=C.slice(b,U),R+=y?M.replace(Kn,`
`):M,D=U}})(e.slice(Q,w),x)}catch{throw Object.assign(new Error(`Parse error ${t}:${e.slice(0,v).split(`
`).length}:${v-e.lastIndexOf(`
`,v-1)}`),{idx:v})}}function f(Q,w){let v=e.charCodeAt(Q);return v===34||v===39?g(Q+1,w-1,Q):e.slice(Q,w)}function m(Q,w){if(K.rts(),!K.rt())return;let v="",x=Q+1,C=Q+1,y=K.te();for(;C<w;){let D=e.charCodeAt(C);if(D===96)break;D!==92?D!==42?D===36&&e.charCodeAt(C+1)===123&&C+2<=y?(v+=e.slice(x,C)+"*",C=x=y,y=K.rt()?K.te():-1):C++:(v+=e.slice(x,C)+"\\*",x=++C):C+=2}return v+e.slice(x,C)}return[a,A,!!K.f(),!!K.ms()]}function il(e,t){let r=e.length,s=0;for(;s<r;){let i=e.charCodeAt(s);t[s++]=(255&i)<<8|i>>>8}}function al(e,t){let r=e.length,s=0;for(;s<r;)t[s]=e.charCodeAt(s++)}var Wn,K,ia=()=>{return e="AGFzbQEAAAABOgpgAAF/YAF/AX9gAABgAX8AYAJ/fwF/YAR/f39/AGADf39/AX9gAn9/AGADf39/AGAHf39/f39/fwADV1YCAgEFAwUAAAAAAAAAAAAAAAIAAAAAAAAAAAACAAEGAAIBAgMDAQEAAAABAQEBAgMDAAICBAUHAgAAAAMBAQMEAQMBBwEBCAEGBAQBAAQAAwQJAQQBBAQFAXABAgIFBwEBggKAgAIGDwJ/AUHwjQQLfwBB8I0ECwfBARwGbWVtb3J5AgACc2EAAgFlAAYCaXMABwJpZQAIAnNzAAkCc2UACgJpdAALAmFpAAwCaWQADQJpcAAOAnJ0AA8CdGUAEANydHMAEQJyaQASAnJlABMBZgAUAm1zABUCcmEAFgNha3MAFwNha2UAGANhdnMAGQNhdmUAGgNyc2EAGwVwYXJzZQAcC19faGVhcF9iYXNlAwELX2luaXRpYWxpemUAARlfX2luZGlyZWN0X2Z1bmN0aW9uX3RhYmxlAQAJBwEAQQELAQAMAQEK4uYBVigAQawNQYDAADYCAEGkDUHwjQQ2AgBBjA1BKjYCAEGoDUGAgAQ2AgALBAAQAAt/AEGEDCAANgIAIABBAXQiAEEAOwHwjQRBiAwgAEECckHyjQRqNgIAQYwMPwBBEHQ2AgBB2AtBADYCAEHoC0EANgIAQeALQQA2AgBB3AtBADYCAEHwC0EANgIAQeQLQQA2AgBB+AtBADYCAEH8C0EANgIAQYAMQQA6AABB8I0EC/EBAQJ/QTgQBEGIDEGIDCgCACIEQThqNgIAAkBB6AsoAgAiBUUEQEHYCyAENgIADAELIAUgBDYCNAtB6AsgBDYCAEHsCyAFNgIAIAQgADYCCCAEQQA2AjQgBEEAOwAZIAQgA0EBRiIAOgAYIAQgAzYCFCAEQQA2AhAgBCACNgIEIAQgATYCACAE/QwAAAAAAAAAAAAAAAAAAAAA/QsCICAEQQA7ATAgBEEDQQFBAiAAGyADQQJGIgEbNgIcIAQgAiACQQJqQQAgABsgARs2AgxB+AtB+AsoAgBBAWo2AgAgA0EBa0EBTQRAQZAMQQE6AAALC0cBAX8gAEGIDCgCAGoiAEGMDCgCAEsEQCAAQYwMKAIAIgBrQf//A2oiAUEQdkAAQX9GBEAAC0GMDCAAIAFBgIB8cWo2AgALC4kBAQJ/QSQQBEGIDEGIDCgCACIEQSRqNgIAAkBB8AsoAgAiBUUEQEHcCyAENgIADAELIAUgBDYCIAtB8AsgBDYCACAEIAM2AgwgBCACNgIIIAQgATYCBCAEIAA2AgBB9AsoAgAhACAEQQA2AiAgBEEBOwEYIARBfzYCFCAEIAA2AhBBkAxBAToAAAsIAEGUDCgCAAsTAEHgCygCACgCAEHwjQRrQQF1CxwBAX9B4AsoAgAoAgQiAEHwjQRrQQF1QX8gABsLEwBB4AsoAgAoAghB8I0Ea0EBdQscAQF/QeALKAIAKAIMIgBB8I0Ea0EBdUF/IAAbCxsBAX9B4AsoAgAiACgCHCAALQAZQQR0QRBxcgscAQF/QeALKAIAKAIQIgBB8I0Ea0EBdUF/IAAbCzUBAn9BfyEAAkACQAJAQeALKAIAKAIUIgFBAWsOAgIBAAsgAUHwjQRrQQF1DwtBfiEACyAACwsAQeALKAIALQAYC0sBAn8CQEGcDAJ/QZgMLQAARQRAQZgMQQE6AABB4AsoAgBBJGoMAQtBnAwoAgAiAUUNASABQQRqCygCACIANgIAIABBAEchAAsgAAsTAEGcDCgCACgCAEHwjQRrQQF1CxIAQZgMQQA6AABBnAxBADYCAAslAQF/QeALQeALKAIAIgBBNGpB2AsgABsoAgAiADYCACAAQQBHCyIBAX9B5AtB5AsoAgAiAEEgakHcCyAAGygCACIANgIAIAALCABBoAwtAAALCABBkAwtAAALKwEBf0GkDEGkDCgCACIAQRBqQeALKAIAQSBqIAAbKAIAIgA2AgAgAEEARwsTAEGkDCgCACgCAEHwjQRrQQF1CxMAQaQMKAIAKAIEQfCNBGtBAXULEwBBpAwoAgAoAghB8I0Ea0EBdQsTAEGkDCgCACgCDEHwjQRrQQF1CwoAQaQMQQA2AgALnh4BCH8jAEGQ0ABrIgQkAEGgDEEBOgAAQawMQdgJNgIAQZAMQQA6AABBqAxBADsBAEGqDEEAOwEAQbAMQQA6AABBtAxBADYCAEG4DEEANgIAQbwMQQA2AgBBwAxBADYCAEHEDEEAOgAAQcgMQQA2AgBBlAxBADYCAEGBDEEAOgAAQcwMIARBkBBqNgIAIARBADYCDEHQDCAEQRBqNgIAQdQMQQA6AABB2AxBADYCAEHgDEHujQQiAEGEDCgCAEEBdGoiAjYCAAJAAkADQAJAQdwMIABBAmoiATYCAAJAAkAgACACSQRAIAEvAQAiAkEJa0EFSQ0CAkACQAJAAkAgAkHlAGsOBQEHBwcCAAsgAkEgRg0FIAJBL0YNAiACQTtGDQQMBgtBqgwvAQANAyABEB1FDQMgAEEEakGACEEKEB4NAxAfBEBBrAxB2Ak2AgAMBQtB3AwoAgAhAUGgDC0AAA0DQawMIAE2AgAgASEADAcLAkAgAC8BBEHtAEcNACABEB1FDQAgACkABkLwgLyDoI6AOlINABAgQdwMKAIAIQEMAwsgARAdRQ0CIABBBGpB4AlBEBAeDQIgAC8BFCICECFFIAJBL0dxDQJBoAxBADoAAAwGCyAALwEEIgFBKkcEQCABQS9HDQQQIgwDC0EBECMMAgtBACECIAEhAEGBDC0AAA0FDAQLQawMIAE2AgALQeAMKAIAIQJB3AwoAgAhAAwBCwtBoAxBADoAAAsDQEHcDCAAQQJqIgE2AgACQAJAAkACQAJAAkACQAJAQeAMKAIAIABLBEACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABLwEAIgJB2wBrDhoJFQ4aGhcaGgMGAQQaGgIaGhoaGgcaGhoaBQALAkACQCACQSBrDhABCxUbGxsbFQkSGxsQGxsXAAsgAkEJa0EFSQ0AAkAgAkE7aw4EEQwODQALIAJB+wBrDgMSGhMaCyACQQ1HIAJBCkdxDSNBuAwoAgBFDSMgARAkQbgMKAIADSMgBEEANgIMDCMLQaoMLwEADRkgARAdRQ0ZIABBBGpBgAhBChAeDRkQH0UNIAwhCwJAAkAgAC8BBEHtAGsOAgABGgsgARAdRQ0ZIAApAAZC8IC8g6COgDpSDRkQIAwgCyABEB1FDRhBARAlDSAMGAsgAC8BBEHsAEcNFwJAIAEQHUUNACAAQQZqQZQIQQYQHg0AIAAvAQwQJkUNAEHIDCAAQQxqNgIACyABEB1FDRcgAEEGakGUCEEGEB4NFyAALwEMECFFDRdB1AxBAToAAAwXCyAALwEEQfUARw0WIAEQHUUNFiAAQQZqQboJQQwQHg0WIAAvARIQJkUNFkHIDCAAQRJqNgIADBYLIAAvAQRB+QBHDRUgARAdRQ0VQQEQJQ0dDBULIAAvAQRB5QBHDRQgARAdRQ0UECcNHAwUCyAALwEEQeYARw0TIAAvAQYiAUEwa0H//wNxQQpJIAFBIHJB4QBrQf//A3FBGklyDRMCQAJAIAFB3ABrDgQVAQEVAAsgAUEkRg0UCyABQaABRyABQYABT3ENExAoRQ0TECkNE0GsDCgCABAqDRNBtAwgAEEEajYCAAwTC0GqDC8BACIBQYAIRg0PQawMKAIAIQBBzAwoAgAgAUEDdGoiAkEBNgIAQaoMIAFBAWo7AQAgAiAANgIEDBkLQaoMLwEAIgFBgAhGDQ5BrAwoAgAhAEHMDCgCACABQQN0aiICQQg2AgBBqgwgAUEBajsBACACIAA2AgQMGAsCQCAALwEEQT1GDQBBxAwQKSIAQQFzOgAAIAANGEGsDCgCACEAA0AgACABTw0ZAkAgAUECayIBLwEAIgJBCmsOBAIBAQIACyACQajAAGtBAk8NAAsLQcQMQQA6AAAMFwtBuAwoAgAiAkEBa0F9TQRAQbgMIAJBAWo2AgAMFwsgAkF/Rw0WIAAvAQBBPEYEQCAEIAE2AgwMFwsCfwJAAkACQEGsDCgCACIBLwEAIgBBK2sOAwABAAELIAFBAmsvAQAgAEcNAEEBIQEgABArRQ0BDBYLQcQMLQAAIABBIUZxIQEgAEEvRgRAQbAMLQAARQwCCyAAECsNFQsCQAJAIABBJ2sOAxYBFgALIABBIkYgAEHdAEZyIABB/QBGcg0VCyAAQeAARgsgAXINEwwUC0G4DCgCACIBQQJrQXxLDRUgAC8BAEE9Rg0VQbgMIAFBAWs2AgAMFQtBuAwoAgBBAUcNFEGqDC8BAA0UIAAvAQRBPkYNFEHADCABNgIAQbgMQX82AgAMFAtBqgwvAQAiAUUNCUGqDCABQQFrOwEADBMLQagMLwEAIgJFQaoMLwEAIgFFckUEQEHMDCgCACABQQN0akEIaygCAEEFRw0TQdAMKAIAIAJBAnRqQQRrKAIAIgEoAgQNEyABQawMKAIAIgJBAmo2AgQgASgCLCACRwRAIAFBADYCJAtB3AwgAEEEajYCAEEBECwaIAFB3AwoAgAiATYCEEHcDCABQQJrNgIADBMLIAENEgJAAkBBuAwoAgBBAWoOAwAUARQLIARBDGoQLUUNEwsQLgwSC0G4DCgCAEUNEUGqDC8BAA0RIARBADYCDEG4DEEANgIADBELQaoMLwEAIgFFDQZBqgwgAUEBayIBOwEAQagMLwEAIgJFDRBBzAwoAgAgAUH//wNxQQN0aigCAEEFRw0QAkBB0AwoAgAgAkECdGpBBGsoAgAiASgCBA0AIAFBrAwoAgAiA0ECajYCBCADIAEoAixGDQAgAUEANgIkCyABIABBBGo2AgwgARAvQagMIAJBAWs7AQAMEAsCQEGsDCgCACIBLwEAQSlHDQBB6AsoAgAiAEUNACAAKAIMIAFBAmpHDQBB6AtB7AsoAgAiADYCAAJAIAAEQCAAQQA2AjQMAQtB2AtBADYCAAtB+AtB+AsoAgBBAWs2AgALQaoMLwEAIgBBgAhGDQVBzAwoAgAgAEEDdGoiAkEGQQJB1AwtAAAbNgIAQaoMIABBAWo7AQAgAiABNgIEQdQMQQA6AAAMDwtBqgwvAQAiAUUNBEGqDCABQQFrIgE7AQBBzAwoAgAgAUH//wNxIgFBA3RqKAIAQQRHDQ5BqAwvAQAiAEUNCkHQDCgCACAAQQJ0akEEaygCACIALwEwIAFHDQpBCBAEQYgMQYgMKAIAIgFBCGo2AgBB3AwoAgAhAiABQQA2AgQgASACQQJqNgIAAkAgACgCKCICRQRAIAAgATYCJAwBCyACIAE2AgQLIAAgATYCKAwKCyACEDAMDQsQMSIARQ0FIABBAEgNAkGsDCABNgIADA4LAn8CQCAALwEEIgBBKkcEQCAAQS9HDQEQIkEBDAILQQEQI0EBDAELQQEhAEGwDBApBH8QMkEABUEBCzoAAEEACyICRQ0GQbgMKAIARQ0GQaoMLwEADQZB3AwoAgAhAANAIAAgAUkNBwJAAkAgAS8BAEEKaw4EAAEBAAELIABBAkEAIAAvAQAiAUEKRxtBACABQQ1HG2oQJEG4DCgCAA0IIARBADYCDAwICyABQQJqIQEMAAsACwJAAkBBqAwvAQAiAEUNAEHQDCgCACAAQQJ0akEEaygCACIAKAIEDQAgACgCACABRw0AIABBqgwvAQAiAEEBajsBMAwBC0GqDC8BACEACyAAQf//A3EiAUGACEcNAQsQM0EAIQIMDQtBrAwoAgAhAkHMDCgCACABQQN0aiIBQQM2AgBBqgwgAEEBajsBACABIAI2AgQMBAsgAkEwa0H//wNxQQpJIAJBIHJB4QBrQf//A3FBGklyDQACQAJAIAJB3ABrDgQCAQECAAsgAkEkRg0BCyACQaABRiACQYABSXINBwtB3AwoAgAhAANAIAAvAQIiAUEgckHhAGshAgJAIAFBMGtB//8DcUEKSSACQf//A3FBGklyDQACQAJAIAFB3ABrDgQCAQECAAsgAUEkRg0BCyABQaABRiABQYABSXINCAtB3AwgAEECaiIANgIADAALAAtBACECQaoMLwEADQlBgQwtAABBAXENCUGoDC8BAA0JAkBB/AsoAgAiAUUNAEGADC0AAEUEQEHcCyEAA0AgACgCACIBRQ0CIAEtABhBBEYEQCABQX82AhQgAUEBOgAYCyABQSBqIQAMAAsACyABQQF0IQJBBCEBA0AgASIAQQF0IQEgACACSQ0AC0EAIQJB8AwgADYCAEHsDCAAQQFrNgIAIABBAnQiARAEQYEMLQAADQpB6AxBiAwoAgAiAjYCAEGIDCABIAJqNgIAQfAMKAIAIQVBACEAA0AgACAFRgRAAkBB7AwoAgAhA0HcCyEAA0ACQCAAKAIAIgFFBEBB3AwoAgAhBkHYCyEAQQAhAQwBCyABLQAYQQRGBEAgASABKAIIIAEoAgwQNCIANgIUIAEgAiAAIANxQQJ0aiIAKAIANgIcIAAgATYCAAsgAUEgaiEADAELCwJAA0AgACgCACIARQ0BAkAgACgCFEEBRw0AIAAoAggiAy8BAEHpAEcNAEHcDCADQQxqNgIAQQEQLCEDIAAtABkiB0EBRgRAQdwMQdwMKAIAQQhqNgIAQQEQLCEDCwJAAkACQCAAKAIcQQRrDgMAAgECC0HcDEHcDCgCAEEMajYCAEEBECxBASABQQAQNQwCC0HcDEHcDCgCAEEKajYCAEEBECwaQYAMQQE6AAAgAUEAEDYMAQsgA0EiRiADQSdGcg0AIANBACABIAcQNQtB/AsoAgAEQCABQQFqIQEgAEE0aiEADAELC0HcDCAGNgIADAELQQAhAUHcDCAGNgIAQfwLKAIARQ0AA0AgASAFRg0BIAIgAUECdGohAANAIAAoAgAiAEUEQCABQQFqIQEMAgsgAC0AGEEERgRAIABBfzYCFCAAQQE6ABgLIABBHGohAAwACwALAAsFIAIgAEECdGpBADYCACAAQQFqIQAMAQsLQQAhAkHoDEEANgIAQYEMLQAADQoLQQEhAgwJCyACDQYMBAsQNwwDCxA4DQBBASEAEDkNARA6DQEMAgtBACEACyAAEDsLQawMQdwMKAIANgIADAELQawMQdgJNgIAC0HcDCgCACEADAALAAsgBEGQ0ABqJAAgAgsWACAAQfCNBEYEQEEBDwsgAEECaxA8C0MBA38CQCACRQ0AA0AgAC0AACIEIAEtAAAiBUYEQCABQQFqIQEgAEEBaiEAIAJBAWsiAg0BDAILCyAEIAVrIQMLIAMLkxsBDX9B3AxB3AwoAgAiC0EMaiIBNgIAQfALKAIAIQdBARAsIQICQAJAIAFB3AwoAgAiAEYEQCACED1FDQELQfQLIAs2AgACQAJAAn8CQAJAAkACQAJAAkACQAJAAkACQAJAIAJB6QBHBEAgAkH0AEcEQCACIQQMAwsgAC8BAEH0AEcNASAAQQJqQdoJQQYQHg0BIAAvAQgiARAhIAFBKkZyIAFB+wBGckUgAUEvR3ENAUHcDCAAQQhqNgIAQQEhBkEBECwiBEEqRiAEQfsARnINAkHcDCAANgIAQQAQJUUNAQwOC0EAECUNDQtBoAxBADoAAAwBCyAEQSpGDQggBEH7AEYEQEHcDEHcDCgCAEECajYCAEEBECwhAiAHIQECQANAAkACQAJAIAYEQEEAIQMMAQtBASEDIAJB//8DcUH0AEcNAEH0ACECAkBB3AwoAgAiCC8BAEH0AEcNACAIQQJqQdoJQQYQHg0AIAgvAQgiABAhIABBKkZyIABB+wBGckUgAEEvR3ENAEEAIQNB3AwgCEEIajYCAEEBIQRB9AAhCQJAAkBBARAsIgJBLEYgAkH9AEZyDQAgAkHhAEcNA0HhACECQdwMKAIAIgUvAQJB8wBHDQQgBS8BBBAmRQ0EQdwMIAVBBGo2AgACQEEBECwiCkHhAEYEQEHcDCgCACIALwECQfMARw0CIAAvAQQQJkUNAkHcDCAAQQRqNgIAAn9BAUEBECwiA0HcAEYiDA0AGkEBIANBMGtB//8DcUEKSQ0AGkEAIQRB4QAhCSADQd//A3FBwQBrQf//A3FBGkkNAiAFIQACQAJAIANB3ABrDgQGAQEGAAsgA0EkRg0DCyADQYABSQshCkEAIQNB3AwgBTYCACAMDQYgCCEAQfQAIQlBASEEIAoNAwwGC0HcDCAFNgIAIApBLEYNBSAIIQAgCkH9AEYNBQwCCyAFIQAMAQsgCCEAC0HcDCAANgIAIAAhBSAEIQMgCSECDAILIAghBQwBC0HcDCgCACEFIAJB//8DcSIAQSJHIABBJ0dxDQAgABAwQdwMQdwMKAIAQQJqIgI2AgAMAQsgAkH//wNxED5B3AwoAgAhAgtBARAsGiAFIAIQPyECIANB8AsoAgAiAEVyIAAgAUZyRQRAIAAgAC0AGUEEcjoAGQsgAkEsRgRAQdwMQdwMKAIAQQJqNgIAQQEQLCECCyACQf0ARg0BIAVB3AwoAgAiA0cEQCAAIQEgA0HgDCgCAE0NAQsLEDMMDgtBASEFQQAhAUGQDEEBOgAAQdwMQdwMKAIAQQJqNgIAQQEQLCEEQQAMCgtBoAxBADoAAAJAAkAgBCICQeEAaw4EAQICAAILQdwMKAIAIgJBAmpB7gpBDBAeDQIgAi8BDiIAECFFIABBL0dxDQJBACEHQdwMIAJBDmo2AgBBASEEQQEQLCECQQAQJQ0LQQAhAANAAkACQAJAIARBAXEEQEEAIQQCQAJAAkACQAJAAkACQAJAAkACQCACQf//A3EiAUHhAGsODgEOAg4ACA4ODg4OAwkABAsgARBABEBB8AsoAgAiACAALQAZQQRyOgAZQdwMQdwMKAIAIgBBAmo2AgAgAC8BAhBBQdwMKAIAIQEMCwsgAUHsAGsOAgIIBgtB4QAhAkHcDCgCACIBQb4KQRAQHg0MIAFBEGohBSABLwEQIgkQIQRAIAchAwwECyAHIQMgCCEGIAAhASAJQS9HDQwMCwtB3AwoAgAiBikAAkLsgISDsI7AOVEEQCAGQQpqIQVBASEBQQAhAyAGLwEKIgIQISACQS9Gcg0KC0HjACECIAYpAAJC74C4g7COgDpSDQsgBkEKaiEFQQEhAyAGLwEKIgkQIQ0CIAghBiAAIQEgCUEvRw0LDAoLQewAIQJB3AwoAgAiAS8BAkHlAEcNCiABLwEEQfQARw0KIAFBBmohBUEBIQMgAS8BBiIJECENASAIIQYgACEBIAlBL0cNCgwJCyABQfYARw0JQfYAIQJB3AwoAgAiAS8BAkHhAEcNCSABLwEEQfIARw0JIAFBBmohBUEBIQMgAS8BBiIJECFFDQELIAghBiAAIQEMBwsgCCEGIAAhASAJQS9HDQcMBgsgAUHmAEcNBgtB5gAhAkHcDCgCACIBQQJqQbgJQQ4QHg0FIAFBEGohBUEBIQYgAS8BECIJECEEQCAHIQMgACEBDAULIAchAyAAIQEgCUEvRw0FDAQLQe0AIQJB3AwoAgAiA0ECakGkC0EKEB4NBCADQQxqIQVBASEBIAMvAQwiCRAhBEAgByEDDAMLIAchAyAIIQYgCUEvRw0EDAMLAkAgB0EBcQRAA0BB3AwoAgAiAUHgDCgCAEsNA0HwCygCACEAIAJB//8DcRBCIQRB3AwoAgAiBSABRg0CIABBIGpB3AsgABshAgJAA0AgAigCACIABEAgACAALQAZQQRyOgAZIABBIGohAgwBBQJAIARBOmsOBAADAwADCwsLQdwMIAVBAmo2AgBBAUEBEENB3AwoAgAiBS8BACEECyAEQf//A3FBLEcNAkHcDCAFQQJqNgIAQQEQLCECDAALAAsCQCACQf//A3EiAUHcAEYgAkEwa0H//wNxQQpJcg0AAkAgAkHf/wNxQcEAa0H//wNxQRpJDQACQAJAIAFB3ABrDgQCAQECAAsgAUEkRg0BCyACQf//A3FBgAFJDQELQdwMKAIAIQEgAkH//wNxEEQaIAFB3AwoAgAiAyABIAMQBUHwCygCACIBIAEtABlBBHI6ABlB3AwoAgAvAQAhAgsCQCAAQQFxBEAgAkH//wNxEEEMAQsgCEEBcUEAEEMLQdwMKAIAIQEMAQsgBSEBC0HcDCABQQJrNgIADA8LIAghBgtB3AwgBTYCAEEBIQRBARAsIQIgAyEHIAYhCCABIQAMAAsAC0HcDCgCACICQb4KQRAQHg0DIAIvARAiABAhRSAAQS9HcQ0DQdwMIAJBEGo2AgBBARAsIQILQQAhBAJAAkACQCACQeEAaw4OBAwHAgEGDAwMDAwIDAEACyACQfYARg0HDAsLIAIQQA0KIAJB5gBGDQQgAkHsAEYNBgwKC0HcDCgCACECC0HcDCACQQ5qIgA2AgACQAJAAkACQAJAQQEQLEHhAGsOCQEKAwoKAgoKAAoLQfALKAIAIQNBABAlRQ0JIANB8AsoAgAiAUcEQCABIAA2AgQgASACNgIADA4LIAIgAEEAQQAQBUHwCygCACIAIAAtABlBBHI6ABkMDQtB3AwoAgAiASkAAkLzgOSD4I3AMVINCCABLwEKEEVFDQhB3AwgAUEKajYCAEEAECwaC0HcDCgCACIBQQJqQbgJQQ4QHg0HAkAgAS8BECIDECENACADQShrDgMACAAIC0HcDCABQRBqNgIAQQEQLCIFQSpGBEBB3AxB3AwoAgBBAmo2AgBBARAsIQULIAVBKEcNAQwHC0HcDCgCACIBKQACQuyAhIOwjsA5Ug0GIAEvAQoiAxAhRSADQfsAR3ENBkHcDCABQQpqNgIAQQEQLCIFQfsARg0GC0HcDCgCACEBIAUQRBpB3AwoAgAiAyABTQ0FIAIgACABIAMQBUHcDEHcDCgCAEECazYCAAwKC0HcDCgCACECC0HcDCACQQpqNgIAQQAQLBoLQdwMQdwMKAIAQRBqNgIAQQEQLCIEQSpGBEBB3AxB3AwoAgBBAmo2AgBBARAsIQQLQdwMKAIAIQAgBBBEGgwICwJAQdwMKAIAIgApAAJC7ICEg7COwDlSDQAgAC8BChAmRQ0AQdwMIABBCmo2AgBBARAsIQFB3AwoAgAhACABEEQaDAgLQdwMIABBBGo2AgALQdwMQdwMKAIAQQZqNgIAQaAMQQA6AABBARAsIgBB7gBHIABB5QBHcUUEQCAAEEANBAtB3AxB3AwoAgBBAms2AgAQLkEADwsgAiAAQQBBABAFQdwMIAJBDGo2AgBBAA8LQdwMQdwMKAIAIgFBAmo2AgBBARAsGkHcDCgCACIAIAAQPxpBARAsIQRB8AsoAgAgB0YLIQMCQCAGRQ0AIAdBIGpB3AsgBxshAgNAIAIoAgAiAEUNASAAIAAtABlBBHI6ABkgAEEgaiECDAALAAsCQCAEQeYARw0AQQAhBEHcDCgCACIAQQJqQZoIQQYQHg0AQdwMIABBCGo2AgAgC0EBECxBABBGQYEMLQAADQECQCADBEBB6AsoAgBBCDYCHCABIAFBAmpBAEEAEAVB8AsoAgAiAEEDOgAYIAZFDQEgACAALQAZQQRyOgAZCyAGQegLKAIAIgBBAEdxRQ0AIABBAToAGQsgB0EgakHcCyAHGyECQfgLKAIAQQFrIQEDQCACKAIAIgBFDQIgACABNgIUIAAtABhBA0cEQCAAQQI6ABggACAALQAZQQRxQQBBAiAAKAIIG3I6ABkLIABBIGohAgwACwALAkAgBUUNACAHQSBqQdwLIAcbIQJB/AsoAgAhBANAIAIoAgAiAEUNASAAQQQ6ABhB/AsgBEEBaiIENgIAIABBIGohAgwACwALQQAhBEHcDEHcDCgCAEECazYCAAsgBA8LQQEPC0EADwsgAEHcDCgCACIBIAAgARAFQdwMQdwMKAIAQQJrNgIAQQAL3BUCDH8Be0HcDEHcDCgCACIHQQxqIgs2AgBBASEEQQEQLCEFQdwMKAIAIQECQAJAAkACQAJAAkACQAJAAkACfwJAAn8CQAJAAkACfwJAAkACQAJAAkACfyAFQfQARwRAIAUhAyABDAELIAEvAQBB9ABHDQ8gAUECakHaCUEGEB4NDyABLwEIIgAQISAAQSpGciAAQfsARnJFIABBL0dxDQ9B3AwgAUEIajYCAEEBECwiA0EsRiADQT1Gcg0CQeYAIQIgA0HmAEYNAUHcDCgCAAshACAFQfQARiEGIANBLkcNBEHcDCAAQQJqNgIAQQEQLCIAQeQARg0DIABB8wBGDQIgAEHtAEcNEkHcDCgCACIAQQJqQaAIQQYQHg0SQawMKAIAIgEQR0UEQCABLwEAQS5GDRMLIAcgByAAQQhqQQIQAw8LQdwMKAIAIgBBAmpBmghBBhAeDQwgAC8BCCIDECFFBEAgA0EiayIDQQ1LQQEgA3RBocAAcUVyDQ0LQdwMIABBCGo2AgBBARAsIQNB3AwgADYCACADQSdGDQBBASEGIANBIkcNDgtB3AwgATYCACABIQBB9AAhAkEAIQYMDQtB3AwoAgAiAEECakHGCUEKEB4ND0GsDCgCACIBEEdFBEAgAS8BAEEuRg0QC0EAIQRB3AwgAEEMajYCAEEFIQhBARAsIQJBAQwCC0HcDCgCACIAKQACQuWAmIPQjIA5Ug0OQQAhBEGsDCgCACIBEEdFBEAgAS8BAEEuRg0PC0HcDCAAQQpqNgIAQQchCEEBIQpBARAsIQJBASEAQQIMBwsgACALTQ0DQfMAIQIgA0HzAEcNAyAAQQJqQcYJQQoQHg0KQdwMIABBDGoiAzYCAEEBECwhAiADQdwMKAIAIgFGIAJBLEZyDQIgAkHmAEYNAUEFIQhBACEEQQELIQBBAQwFC0EBIQkgAUECakGaCEEGEB4NBSABLwEIECZFDQULQdwMIAA2AgBBByEIIAAvAQAMAQtBByEIIAAgB0EKak0NAUHkACECIANB5ABHDQEgACkAAkLlgJiD0IyAOVINBkEAIQRB3AwgAEEKajYCAEEqIQJBASEKQQIhCUEBECxBKkYNB0EAIQpB3AwgADYCAEEBIQQgAC8BAAshAkEAIQBBAAwBC0EAIQAgAyECQQALIQkCQAJAAkACQAJAAkAgAkH//wNxIgFBKEYEQEGqDC8BACIBQYAIRg0MQdwMKAIAIQNBzAwoAgAgAUEDdGoiAkEFNgIAQaoMIAFBAWo7AQAgAiADNgIEQawMKAIALwEAQS5GDQ1BACEBQagMLwEAQYAERg0MQdwMIANBAmo2AgBBARAsIQUgB0HcDCgCAEEAIAMQA0GsDCgCACIDLwEAIgRB9ABGBEAgA0ECa0HgCEEEEEghAQtB6AsoAgAiAiABOgAaAkAgBEHmAEcNACADQYoKQQYQSEUNACACQQE6ABkLIAAEQCACIAg2AhwLQagMQagMLwEAIgdBAWo7AQBB0AwoAgAgB0ECdGogAjYCAAJAIAVBIkcEQCAFQSdGDQMgBUHgAEYNAUHcDCgCACEEDAgLQSIQMAwGC0HkDEEAOgAAQdgMKAIAIgBBD0sNAkHYDCAAQQFqNgIAQeAMKAIAIQZBACEDQdwMKAIAIgQhAQNAIAEiACAGTw0HAkACQCAAQQJqIgEvAQAiBUHcAGsOBQECAgIGAAsgBUEkRwRAIAVBDUcNAkEBIQNB5AxBAToAAAwCCyAALwEEQfsARg0IDAELIABBBGohAQwACwALIARBAXMgAUH7AEdyRQRAQdwMKAIAIQFBqgwvAQANDkHcDCABQQJqNgIAQfgLKAIAQQAQSUH9AEcNDEHcDEHcDCgCAEECajYCAEEBECwhAUHcDCgCACEAIAFB5gBGBEAgAEECakGaCEEGEB4NDQtB3AwgAEEIajYCAEEBECwiAEEiRyAAQSdHcQ0MIAcgAEEAEEYgBUH0AEcNDUHoCygCACIARQ0NIABBAToAGQ8LAkACQCACQf//A3EiAEEnaw4EDAEBDAALIABBIkYNCwtB3AwoAgAhAAwJC0EnEDAMAwtB4AwoAgAhBUEAIQNB3AwoAgAiBCEAA0ACQCAAQQJqIQECQAJAAkAgAC8BAiIGQdwAaw4FAgEBAQUACyAGQQ1GDQELIAAvAQRB4ABGDQELA0AgASIAQRBqIQEgAP0AAAAiDP0MJAAkACQAJAAkACQAJAAkAP0tIAz9DGAAYABgAGAAYABgAGAAYAD9Lf1QIAz9DFwAXABcAFwAXABcAFwAXAD9LSAM/QwOAA4ADgAOAA4ADgAOAA4A/TD9UP1Q/WQiBkUNAAsCQAJAAkACQCAAIAZoQT5xaiIBLwEAIgBB3ABrDgUBAwMDBgALIABBJEYNASAAQQ1HDQJBASEDQeQMQQE6AAAgASEADAQLIAFBAmoiACAFSw0HDAMLIAEiAC8BAkH7AEYNBgwCCyAFIAEiAE8NAQwFCwtB3AwgAEEEajYCACADQQFxDQEMAgtB3AwgATYCACADQQFxRQ0BCyACIAItABhBAnI6ABgLQdwMQdwMKAIAQQJqIgA2AgACQAJAAkBBARAsQSlrDgQBAgIAAgtB3AxB3AwoAgBBAmo2AgBBARAsGiACIAA2AgQgAkHcDCgCACIBNgIQIAIgAi0AGEEBcjoAGAwKC0GqDEGqDC8BAEEBazsBACACIAA2AgRB3AwoAgAhACACIAItABhBAXI6ABggAiAAQQJqNgIMIAIQL0GoDCAHOwEADwsMCQtB3AwgBEECazYCAA8LIAEhAEHmACECQQAhBAwCC0EBIQYMAQsgASEAQfQAIQILIAAgC0cNAEHcDCAAQQJrNgIADwsCQCACQf//A3FBKkcgCnFFBEBBqgwvAQBFDQELDAQLAkAgBEUgAkH//wNxIgBB3ABGciACQTBrQf//A3FBCklyDQACQCACQd//A3FBwQBrQf//A3FBGkkNAAJAAkAgAEHcAGsOBAIBAQIACyAAQSRGDQELIAJB//8DcUGAAUkNAQtB3AwoAgAhACACQf//A3EQPiAAQdwMKAIARg0AAkBBARAsQT1HDQBB3AwoAgAiAS8BAkE9Rg0AQdwMIAFBAmo2AgACQEEBECxB8gBHDQBB3AwoAgAiAUECakGuC0EMEB4NACABLwEOIgBBMGtB//8DcUEKSSAAQd//A3FBwQBrQf//A3FBGklyDQACQAJAIABB3ABrDgQCAQECAAsgAEEkRg0BCyAAQf8ASw0AQdwMIAFBDmo2AgACQEEBECxBKEcNAEHcDEHcDCgCAEECajYCAEEBECwiAEEnRyAAQSJHcQ0AIAcgAEEAEEZBgQwtAAANBUHoCygCACIAQQBHIAZxBEAgAEEBOgAZC0HcDEHcDCgCAEECajYCAEEBECxBKUYNBQwHC0HcDCABNgIAC0EBQQAQQwwFC0HcDCAANgIAIAAvAQAhAgsgAkH//wNxIgBBIkYgAEEnRnJFBEAgACAJQfgLKAIAQQAQNQtB3AwoAgAhAUHgDCgCACEDA0AgASADTw0BIAEvAQAiAEEnRyAAQSJHcQRAQdwMIAFBAmoiATYCAAwBBSAHIAAgCRBGIAZB6AsoAgAiAEEAR3FFDQMgAEEBOgAZDwsACwALEDMLDwtB3AwgAUECazYCAA8LQdwMQdwMKAIAQQJrNgIACwsAIABBn4CABBBVC7IDAgN/AXsCQEHcDCgCACIAQQRqIgFB4AwoAgAiAksNAAJAIAAvAQRBCmsOBAEAAAEACyAAQQZqIgEgAksNAAJAIAAvAQZBCmsOBAEAAAEACyAAQQhqIgEgAksNAAJAIAAvAQhBCmsOBAEAAAEACyAAQQpqIgEgAksNAAJAIAAvAQpBCmsOBAEAAAEACyAAQQxqIgEgAksNAAJAIAAvAQxBCmsOBAEAAAEACyAAQQ5qIgEgAksNAAJAIAAvAQ5BCmsOBAEAAAEACyAAQRBqIgEgAksNAAJAIAAvARBBCmsOBAEAAAEACyAAQRJqIgEgAksNAAJAIAAvARJBCmsOBAEAAAEACyAAQRRqIgEgAksNAAJAIAAvARRBCmsOBAEAAAEACyAAQRZqIQEDQCAB/QAAACID/QwAAAAAAAAAAAAAAAAAAAAA/S0gA/0MCgAKAAoACgAKAAoACgAKAP0tIAP9DA0ADQANAA0ADQANAA0ADQD9Lf1Q/VD9hAEiAARAIAEgAGhBAXRqIgEgAksNAiABLwEADQIgAUECaiEBBSABQRBqIQELDAALAAtB3AwgATYCAAuUAQEDf0HcDCgCAEECaiEBQeAMKAIAIQICQCAABEADQCABIgBBAmohASAAIAJPDQIgAS8BAEEqRw0AIAAvAQRBL0cNAAsgAEEEaiEBDAELA0AgASIAQQJqIQEgACACTw0BIAEvAQAiA0EqRwRAIANBCmsOBAIBAQIBCyAALwEEQS9HDQALIABBBGohAQtB3AwgATYCAAvVBgEGf0GqDC8BAEUEQEHcDCgCACEFQdwMIAA2AgBBARAsIQECQAJAAkACQAJAAkACQAJAQbgMKAIAIgJBf0YEQCAAQbwMKAIAIgJJDQgCQAJAAkACQAJAQawMKAIAIgMvAQAiAEEvRwRAAkAgABArDQACQCAAQSdrDgMBEAEACwJAIABB3QBrDgQBEBABAAsgAEEiRg0AIABBPkYNAiAAQf0ARw0PCyABQSFrIgBBHk0NAwwLC0GwDC0AAA0NIAFBLEcNAQwNCyABQSxGIAIgA0dyDQwLIAFBIWsiAEEeTQ0BDAcLQQEgAHQiAkGw1YHQB3ENCiACQYAocQ0DIAANBwwBC0EBIAB0IgJBsMWB0AdxDQkgAkGAKHENAiAADQULQdwMKAIALwECQT1HDQcMCAsgAkEBSw0HQawMKAIAIgMvAQAiAEE6ayICQQVLDQFBASACdEEtcQ0HIAJBBEcNASADQQJrLwEAQT1HDQIMBwtB3AwoAgAvAQIgAUcNBgwFCwJAIABBLGsOAwYBBgALIABBJkYgAEH8AEZyDQULAkACQCAAQTBrQf//A3FBCkkgAEEgckHhAGtB//8DcUEaSXINAAJAAkAgAEHcAGsOBAIBAQIACyAAQSRGDQELIABBoAFGIABBgAFJcg0BCyADIQADQAJAIAAiAkHwjQRNDQAgAEECayIALwEAIgRBIHJB4QBrIQYgBEEwa0H//wNxQQpJIAZB//8DcUEaSXINAQJAAkAgBEHcAGsOBAMBAQMACyAEQSRGDQILIARBgAFJDQAgBEGgAUcNAQsLIAIgA0ECahBKDQUgAyACa0EMRw0AIAIvAQBB5QBHDQAgAkECakH6CkEMEB5FDQULIAEQS0UNAwwECyABQdsARiABQd4ARnIgAUHgAEZyDQMgAUHpAEYNASABQfwARw0CDAMLIAFB2wBGIAFB3gBGciABQeAARnINAiABQekARg0AIAFB/ABHDQEMAgtB3AwoAgAiAC8BAkHuAEYEQCAALwEEECYNAgsgAEG4CEEMEB4NACAALwEMQeMARw0AIAAvAQ5B5QBHDQAgAC8BEEHvAEcNACAALwESQeYARw0AIAAvARQQJg0BC0G4DEEANgIAC0HcDCAFNgIACwuJBAEHfwJAAkACQEHcDCgCACIDLwEAIgVB6QBGBEAgA0ECakHgCUEQEB4NAkEJIQQgAy8BEiICECEgAkEvRnINAQwCCyAFQfQARw0BIANBAmpB2glBBhAeDQFBBCEEIAMvAQgiAhAhIAJBKkZyIAJB+wBGcg0AIAJBL0cNAQtBACECQdwMIAMgBEEBdGo2AgACQCAAQQFzIgcQLCIBQdwARiIEIAFBMGtB//8DcUEKSXJFBEBBASECIAFB3/8DcUHBAGtB//8DcUEaSQ0BAkACQCABQdwAaw4EAwEBAwALIAFBJEYNAgsgAUH/AEshAgsgBA0AIAJFDQILQdwMKAIAIQQgARBEGkHcDCgCACEGAkBBARAsIgFBPEYEQBBMRQRAEDMMAgtBARAsIQELIABFIAVB6QBGckUgAUE9R3ENAiACIAdxBEAgBCAGIAQgBhAFQfALKAIAIgAgAC0AGUEEcjoAGQsCQCAFQekARwRAQeAMKAIAIQMCQANAIANB3AwoAgAiAEsEQAJAAkAgAUH//wNxIgFBCmsOBAYBAQYACyABQTtrDgMFAAMAC0HcDCAAQQJqNgIAQQAQLCEBDAELCyABQf//A3FBPUcNAgtB3AwgAEECajYCAEEBQQAQQwwBCyABEEELQdwMQdwMKAIAQQJrNgIAC0EBIQELIAEPC0HcDCADNgIAQQALNAEBfyAAQaABRiAAQQlrIgFBF01BAEEBIAF0QZ+AgARxG3JFBEAgABA9IABBLkdxDwtBAQvEBwEFfwJAQdwMKAIAIgRBAmpB7gpBDBAeDQAgBC8BDiIAECFFIABBL0dxDQBB3AwgBEEOajYCAAJAAkACQAJAAkACfwJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkBBABAsIgFB4QBrDhYAEwETAgMEEwUTEwYHCBMTExMTCRMLEwtB3AwoAgAiAUG+CkEQEB4NEkHhACEAIAEvARAiARAhIAFBL0ZyDRAMEgtB3AwoAgAiAykAAkLsgISDsI7AOVIEQCADKQACQu+AuIOwjoA6Ug0SCyADLwEKIgAQIUUgAEEvR3ENEUHjACEAIAMvAQJB7wBGDQsMDwtB3AwoAgAiAUECakGGC0EGEB4NEEHlACEAIAEvAQgiARAhIAFBL0ZyDQ4MEAtB3AwoAgAiA0ECakG4CUEOEB4ND0EIIAMvARAiARAhIAFBL0ZyDQoaDA8LQdwMKAIAIgFBAmpBugtBChAeDQ5B5wAhACABLwEMIgEQISABQS9Gcg0MDA4LQdwMKAIAIgAvAQBB6QBHDQ0gAEECakHgCUEQEB4NDSAALwESIgAQISAAQS9Gcg0EDA0LQdwMKAIAIgMvAQJB5QBHDQwgAy8BBEH0AEcNDCADLwEGIgAQISAAQS9Gcg0GDAwLQdwMKAIAIgBBAmpBpAtBChAeDQsgAC8BDCIBECEgAUEvRnINCAwLC0HcDCgCACIBQQJqQYwLQRAQHg0KQe4AIQAgAS8BEiIBECEgAUEvRnINCAwKC0HcDCgCACIALwEAQfQARw0JIABBAmpB2glBBhAeDQkgAC8BCCIAECEgAEEqRnIgAEEvRnINACAAQfsARw0JC0EBIQJBARAlDQkgASIAQewAaw4CAQQGC0HcDCgCACIDLwECQeEARw0HIAMvAQRB8gBHDQcgAy8BBiIAECEgAEEvRnINAQwHC0HcDCgCACEDC0EFQQMgAUHjAEYbCyEAQQEhBEHcDCADIABBAXRqNgIAAkBBARAsIgBB5QBHDQBB3AwoAgAiAUECakGGC0EGEB4NACABLwEIIgEQIUUgAUEvR3ENAEHlABBBDAQLAkAgAEHcAEYgAEEwa0H//wNxQQpJcg0AAkAgAEHf/wNxQcEAa0H//wNxQRpJDQACQAJAIABB3ABrDgQCAQECAAsgAEEkRg0BCyAAQYABSQ0BCyAAEEQaQQAhBAsgBEEAEEMMAwtB3AwoAgAhAAtB3AwgAEEMajYCAEEBECwhAAsgABBBC0HcDCgCAEECayEEQQEhAgtB3AwgBDYCAAsgAguGAQEBfwJ/QQBBqgwvAQAiAEUNABpBAEHMDCgCACAAQQN0aiIAQQhrKAIAQQFHDQAaAkAgAEEEaygCACIALwEAQfQARw0AIABBAmtB4AhBBBBIRQ0AIABBCmshAANAIABB8I0ETQ0BIAAvAQAQIUUNASAAQQJrIQAMAAsACyAAQfgIQQMQSAsL+QgBBn8CQAJAAkACQAJAAkBBrAwoAgAiAC8BACICQSFrIgFBBU0EQEEBIQNBASABdEExcQ0BCwJAIAJBKUcgAkEoa0H//wNxQQdJcQ0AIAJBOmsiA0H//wNxQSRNQr+AgICgAiADrYinQQFxcQ0AIAJB/QBGIAJB+wBrQf//A3FBA0tyDQILQQEhAwJAAkAgAkEraw4EAAcBBAcLIABBAmsvAQBBK0YNBAwGCyAAQQJrLwEAQS1GDQMMBQsgAkEhRw0EQcQMLQAAQQFxDQIMBAsgAkEpRw0BQQEhA0HMDCgCAEGqDC8BAEEDdGooAgQiAUHuCEEFEEgNAyABQfgIQQMQSA0DIAFB/ghBAhBIDQMgAEG0DCgCAEcNAgwDCyAAQQJrLwEAQTBrQf//A3FBCk8NAgtBASEDIABBtAwoAgBGDQECQAJAAkACQAJAAkACQAJAAkACQCACQeQAaw4UAQIDCgoKCgQKCgUGCgoHCggKCgkACyACQf0ARw0JAkACQAJAQcwMKAIAQaoMLwEAQQN0aiIFKAIEIgEvAQAiBEE7aw4EDQICAQALAkACQAJAIARB5QBrDgQCBAQBAAsgBEEpRg0OIARB+QBHDQMgAUECa0GKCUEGEEhFDQMMDgsgAUECa0GCCUEEEEhFDQIMDQsgAUECa0GWCUEDEEhFDQEMDAsgAUECay8BAEE9Rg0LCyAFKAIAQQZHDQkMCgsCQAJAIABBAmsvAQBB6QBrDgQACgoBCgsgAEEEa0GmCEECEEhFDQkMCgsgAEEEa0GqCEEDEEhFDQgMCQsCQAJAAkAgAEECay8BAEHzAGsOAwABAgoLIABBBGsvAQAiAUHhAEcEQCABQewARw0KIABBBmtB5QAQTUUNCgwLCyAAQQZrQeMAEE1FDQkMCgsgAEEEa0GwCEEEEEhFDQgMCQsgAEEEa0GkCUEGEEhFDQcMCAsgAEECay8BAEHvAEcNBiAAQQRrLwEAQeUARw0GIABBBmsvAQAiAUHwAEcEQCABQeMARw0HIABBCGtBuAhBBhBIRQ0HDAgLIABBCGtBxAhBAhBIRQ0GDAcLIABBAmtBnAlBBBBIRQ0FDAYLIABBAmsiAUHpABBNDQUgAUHICEEFEEhFDQQMBQsgAEECa0HkABBNRQ0DDAQLIABBAmtB0ghBBxBIRQ0CDAMLIABBAmtB4AhBBBBIRQ0BDAILIABBAmsvAQAiAUHvAEcEQCABQeUARw0BIABBBGtB7gAQTUUNAQwCCyAAQQRrQegIQQMQSA0BC0GwDC0AACACQS9GcSACQQBHRg0AAkBB8AsoAgAiAUUNACAAIAEoAgBJDQAgACABKAIETQ0BCwNAIABB8I0ESwRAIABBAmsiAC8BACICECZFDQELC0EAIQMgAhBFRQ0AA0AgAEHwjQRLBEAgAEECayIALwEAIgIQRQ0BCwsgAkHlAEcEQCACQesARw0BIABBAmtBnAlBBBBIDwsgAEECay8BAEH1AEcNACAAQQRrQaQJQQYQSCEDCyADC4oCAQJ/AkACQAJAAkACQCAALwEAIgFB8gBrDgMBBAIACyABQecARw0DIABBAmsvAQBB7gBHDQMgAEEEay8BAEHpAEcNAyAAQQZrLwEAQfMARw0DIABBCGtB9QAQTUUNAyAAQQprIQADQCAALwEAIQEgAEHwjQRNDQMgARAhRQ0DIABBAmshAAwACwALIABBAmsvAQBB4QBHDQIgAEEEa0H2ABBNDwsgAEECay8BACIBQfMARwRAIAFB5QBHDQIgAEEEa0HsABBNDwsgAEEEay8BAEHuAEcNASAAQQZrLwEAQe8ARw0BIABBCGtB4wAQTQ8LIAFB9ABHDQAgAEECa0HgCEEEEEghAgsgAgs9AQF/QQEhASAAQTBrQf//A3FBCkkgAEHf/wNxQcEAa0H//wNxQRpJciAAQSRGIABB3wBGcnIgAEH/AEtyC30BBH9B4AwoAgAhA0HcDCgCACEBA0ACQAJAAkAgAS8BACICQS9GBEAgAS8BAiIBQSpHBEAgAUEvRg0CQS8PCyAAECMMAgsgAARAIAIQIQ0CDAMLIAIQRQ0BDAILECILQdwMQdwMKAIAIgRBAmoiATYCACADIARLDQELCyACC+4GAQx/IAAoAgAiAQRAIAEQTyAAQQA2AgALQbwMKAIAIgRBACAEQdwMKAIAIgdLG0UEQEHgDCgCACEFQZQMKAIAIQlBgQwtAAAhCkEBIQgCQAJAA0BB3AxB3AwoAgAiAEECajYCACAAIAVPDQECQEEBECwiAEHf/wNxQdsARgRAEExFDQNBACEDQdwMKAIAIQEMAQtB3AwoAgAhAyAAEEQaIANB3AwoAgAiAUYNAgtBARAsIgBBLEYNAAsCQAJAAkACQAJAIABBOmsOBAYGAgABC0HcDCgCAC8BAkE/a0H//wNxQf7/A08NBAwFCyAAQSFGDQELQdwMKAIAIgIgBUsNAyAAQdsARg0BIAAQSyAAQT5Gcg0CDAELQdwMKAIAIgIvAQJBOkYgAiAFS3INAgsgASEAA0AgACACTw0BAkACQCAALwEAQQprDgQBAAABAAsgAEECaiEADAELC0EAIQACQCADRQ0AIAMgARBKRQ0AQZQMKAIAIQRBgQwtAAAhBUHcDCgCACELAkAgAy8BAEHhAEYEQCACQfAJQQYQHg0BIAIvAQYiARAhIAFBL0ZyIAFBPEZyRSABQShHcQ0BQdwMIAJBBmo2AgBBARAsIgFBPEYEfxBMRQ0CQQEQLAUgAQtBKEcNARBMRQ0BQQEQLEE9Rw0BQdwMKAIALwECQT5HDQELQeAMKAIAIQxBwAwoAgAhAUEAIQJBACEDA0BB3AwgATYCAAJAAkADQEEAIQAgASAMSw0EIANBAEcgASAHSXIiBiACckUNBCADIAIgBhshAwJAIAEvAQAiAEEoRiAAQdsARnIgAEH7AEZyRQRAAkACQCAAQTxrDgMAAwEDCyACQQFqIQIMBQtBPiEAIAJFIAFBAmsvAQBBPUZyDQMgAkEBayICIANPDQRBASEAIAFBvAwoAgBNDQZBvAwgATYCAAwGC0EAIQAQTCEGQdwMKAIAIQEgBg0BDAULCyAAQSJrQf//A3FBPksNAQsgAEEAEFMaQdwMKAIAIQELIAFBAmohAQwACwALQZQMIAQ2AgBB3AwgCzYCAEGBDCAFQQFxOgAACyAARQ0BQbwMKAIAIQQLQQAhCCAEQQBB3AwoAgAiACAETRsNAEG8DCAANgIAC0GUDCAJNgIAQdwMIAc2AgBBgQwgCkEBcToAAAsgCAuZAQEDf0G4DEEANgIAQdwMKAIAIQACQAJAA0BB3AwgAEECajYCACAAQeAMKAIATw0BQQEQLCEAQdwMKAIAIQIgABBCIQEgAkHcDCgCACIARg0CIAFBLEYNAAsCQAJAIAFBOmsOBAADAwEDC0G4DEEBNgIADwtBuAxBfzYCAEHADCAANgIADwsgAEECaiEAC0HcDCAAQQJrNgIAC+kEAQZ/AkAgAC0AGQ0AIAAtABoNAEHcDEHcDCgCACIGQQJqNgIAAkBBARAsIgJBLkcEQCACQdsARw0BQdwMQdwMKAIAQQJqNgIAQQEQLCIFQSdHIAVBIkdxDQFB4AwoAgAhA0HcDCgCAEECaiIEIQIDQAJAIAIvAQAhASACIANLDQACQCABQTBrQf//A3FBCkkgAUHf/wNxQcEAa0H//wNxQRpJcg0AAkACQCABQdwAaw4EAgEBAgALIAFBJEYNAQsgAUGAAUkNAQsgARAhIAFB3ABGcg0AIAJBAmohAgwBCwtBACEDIAEgBUcNAUHcDCACQQJqNgIAQQEQLEHdAEcNAUEAIQECQAJAAkACQCACIARrQQF1QQRrDgQAAQMCAwsgBCkAAEL0gKCD0IyAN1EhAQwCCyAEQdYKQQoQHkUhAQwBCyAEQeAKQQ4QHkUhAQsgAUUhAwwBC0HcDEHcDCgCAEECajYCAEEBECwaQeAMKAIAIQNB3AwoAgAiBCECA0ACQCACIANLDQACQCACLwEAIgFBMGtB//8DcUEKSSABQd//A3FBwQBrQf//A3FBGklyDQACQAJAIAFB3ABrDgQCAQECAAsgAUEkRg0BCyABQYABSQ0BCyABECEgAUHcAEZyDQAgAkECaiECDAELC0EAIQMgAiAERg0AIAIvAQBB3ABGDQBBACEBAkACQAJAAkAgAiAEa0EBdUEEaw4EAAEDAgMLIAQpAABC9ICgg9CMgDdRIQEMAgsgBEHWCkEKEB5FIQEMAQsgBEHgCkEOEB5FIQELIAFFIQMLQdwMIAY2AgAgACADOgAZCwuGAQEEf0HcDCgCACEBQeAMKAIAIQQCQANAAkAgASICQQJqIQEgAiAETw0AIAEvAQAiAyAARg0CIANB3ABHBEAgA0EKaw4EAQICAQILIAJBBGohASACLwEEQQ1HDQEgAkEGaiABIAIvAQZBCkYbIQEMAQsLQdwMIAE2AgAQMw8LQdwMIAE2AgALcAEDfwJAQeAMKAIAIgJB3AwoAgAiAEEEakkNACAALwECQfUARw0AIAAvAQRB+wBHDQAgAEEGaiEAA0ACQCAAIAJLBH9BfwUgAC8BAEH9AEcNAUEBCyEBQdwMIAA2AgAMAgsgAEECaiEADAALAAsgAQvbAQEEf0HcDCgCACEAQeAMKAIAIQMDQCAAQQJqIQECQAJAIAAgA08NAAJAAkACQCABLwEAIgJB2wBrDgIBAgALIAEhACACQQprDgQCBAQCAwsCQANAAkAgAUECaiEAIAEgA08NAAJAAkAgAC8BACICQdwAaw4CAAQBCyABQQRqIQEMAgsgACEBIAJBCmsOBAABAQABCwtB3AwgADYCABAzQdwMKAIAIQAMBAtB3AwgADYCAAwDCyAAQQRqIQAMAgtB3AwgATYCABAzDwsgAkEvRw0AC0HcDCAANgIACzMBAX9BgQxBAToAAEHcDCgCACEAQdwMQeAMKAIAQQJqNgIAQZQMIABB8I0Ea0EBdTYCAAvBAQEEfyMAQRBrIgQkACAAIQICfwJAA0AgASACTQ0BAkAgAi8BACIFQdwARyAFQYD4A3FBgLADR3FFBEAgBCAANgIMQQAhAgNAIAAgAU8NAiAEQQxqIAEQUCACakGBCGwiAEEGdiAAcyECIAQoAgwhAAwACwALIAMgBWpBgQhsIgNBBnYgA3MhAyACQQJqIQIMAQsLIAJBCWwiAEELdiAAcwwBCyADQQlsIgBBC3YgAHMLIQIgBEEQaiQAIAJBgYACbAvDAQBBgAxBAToAAAJAAkACQCABQQFrDgIAAQILQdwMKAIAIQEgABA+IAFB3AwoAgBBAEEAQQMgAkEAEFEPCyACQQAQNg8LAkAgAEEqRiAAQfsARnJFBEBB3AwoAgAhASAAED4gAUHcDCgCAEEAQQBBASACIAMQUUEBECxBLEcNAUHcDEHcDCgCAEECajYCAEEBECwhAAsgAEEqRwRAIABB+wBHDQFB3AxB3AwoAgBBAmo2AgAgAiADEEkaDwsgAiADEDYLC00BAn9B3AxB3AwoAgBBAmo2AgBBARAsGkHcDEHcDCgCAEEEajYCAEEBECwhAkHcDCgCACEDIAIQPiADQdwMKAIAQQBBAEECIAAgARBRC/QFAgR/AXsCQAJAAkACQEHYDCgCACIAQQ9NBEBB2AwgAEEBajYCAEHcDCgCACEAQeAMKAIAIQIDQAJAIAAiAUECaiEAIAEgAk8NAAJAAkACQCAALwEAIgNB3ABrDgUCBAQEAQALIANBJEcNAyABLwEEQfsARw0DQdwMIAFBBGoiATYCAEGqDC8BACIAQYAIRg0FDAcLQdwMIAA2AgBBqgxBqgwvAQBBAWsiADsBAEHMDCgCACAAQf//A3EiAUEDdGooAgBBA0cEQBAzC0GoDC8BACIARQ0FQdAMKAIAIABBAnRqQQRrKAIAIgAvATAgAUEBakcNBQwHCyABQQRqIQAMAQsLQdwMIAA2AgAMAQtB4AwoAgAhAkHcDCgCACEBA0AgAUECaiEAAkACQAJAAkACQAJAIAEvAQJB3ABrDgUBAAAAAwALIAEvAQRB4ABGDQELA0AgACIBQRBqIQAgAf0AAAAiBP0MJAAkACQAJAAkACQAJAAkAP0tIAT9DGAAYABgAGAAYABgAGAAYAD9Lf1QIAT9DFwAXABcAFwAXABcAFwAXAD9LSAE/QwAAAAAAAAAAAAAAAAAAAAA/S39UP1Q/WQiA0UNAAsCQCABIANoQT5xaiIALwEAIgFB3ABrDgUDBAQEAgALIAFBJEcNAyAAIgEvAQJB+wBHDQRB3AwgAEECaiIBNgIAQaoMLwEAIgBBgAhGDQUMBwsgAUEEaiEAC0HcDCAANgIAQaoMQaoMLwEAQQFrIgA7AQBBzAwoAgAgAEH//wNxIgFBA3RqKAIAQQNHBEAQMwtBqAwvAQAiAEUNBEHQDCgCACAAQQJ0akEEaygCACIALwEwIAFBAWpHDQQMBgsgAEECaiIBIAJNDQFB3AwgAEEEajYCAAwCCyACIAAiAU8NAAtB3AwgADYCAAsQMwsPC0HMDCgCACAAQQN0aiICQQQ2AgBBqgwgAEEBajsBACACIAE2AgQPC0HcDCgCACEBIABBADsBMCAAIAE2AiwLlwEBA38CQEHIDCgCACIBRQ0AIAFB3AwoAgAiAksNAEHcDCABNgIAQcgMQQA2AgBBARAsIgBBKkYEQEHcDEHcDCgCAEECajYCAEEBECwhAAsCQCACQdwMKAIAIgFHBEAgABBEGkEAIQBB3AwoAgAgAUYNAUEBECxBPEcNAUHcDCgCACACRw0BC0EBIQALQdwMIAI2AgALIAALRQEDfwJAQawMKAIAIgEvAQBB4wBHDQAgAUEIayICQfCNBEkNACABQQZrKQAAQvOA5IPgjcAxUg0AIAJB4QAQTSEACyAAC0sBAn8CQAJAAkBBrAwoAgAiAS8BAEHzAGsOBQECAgIAAgsgAUHwCUEDEEgPC0EBIQAgAUECa0HhABBNDQAgAUHEC0EJEEghAAsgAAt1AQR/QZQMKAIAIQFBgQwtAAAhAkHcDCgCACEDAkACQCAARRBMIgBFckUEQBBODQEMAgsgAEUNAQtBvAwoAgAiBEEAIARB3AwoAgAiAE8bDQBBvAwgADYCAAtBlAwgATYCAEHcDCADNgIAQYEMIAJBAXE6AAALPQEBfwJ/QQEgAC8BACIBQQlrQf//A3FBBUkgAUGAAXJBoAFGcg0AGkEAIAEQPUUNABogABBHIAFBLkdyCwteAQF/AkAgAEH4/wNxQShGIABBIWsiAUEFTUEAQQEgAXRBMXEbckUEQCAAQTprIgFB//8DcUElT0K/gICAoAMgAa2Ip0EBcUVyDQELQQEPCyAAQfsAa0H//wNxQQRJC44BAQF/A0ACQAJAIABBMGtB//8DcUEKSSAAQV9xQcEAa0H//wNxQRpJcg0AAkACQCAAQf//A3EiAUHcAGsOBAIBAQIACyABQSRGDQELIAFBgAFJDQELIABB//8DcSIAECENACAAQdwARgRAEDFBAEgNAQtB3AxB3AwoAgAiAEECajYCACAALwECIQAMAQsLC6QBAQR/AkBB3AwoAgAiAy8BACIFQeEARwRAIAEhAiAAIQQMAQtB3AwgA0EEajYCAEEBECwhAkHcDCgCACEEAkAgAkEiRiACQSdGckUEQCACED5B3AwoAgAhAgwBCyACEDBB3AxB3AwoAgBBAmoiAjYCAAtBARAsIQVB3AwoAgAhAwsgAyAERwRAIAQgAkEAIAAgACABRiIAG0EAIAEgABsQBQsgBQuUAgEDfwJAAkAgAEHuAEcEQCAAQeUARw0CQdwMKAIAIgBBAmpBhgtBBhAeDQJBBCEBIAAvAQgiAxAhIANBL0ZyDQEMAgtB3AwoAgAiAEECakGMC0EQEB4NAUEJIQEgAC8BEiIDECENACADQS9HDQELQdwMIAAgAUEBdGo2AgACf0EBECwiAUHcAEYgAUEwa0H//wNxQQpJckUEQAJAIAFB3/8DcUHBAGtB//8DcUEaSQ0AAkACQCABQdwAaw4EAgEBAgALIAFBJEYNAQtBACABQYABSQ0CGgtB3AwoAgAhACABEEQaIABB3AwoAgAiAiAAIAIQBUHcDCgCAEECayEAQQEMAQtBAAshAkHcDCAANgIACyACC9gBAQJ/AkACQCAAQSJGIABBJ0ZyRQRAQeAMKAIAIQIDQCAAQb//A3FBO0ZB3AwoAgAiASACT3JFBEACQAJAAkACQAJAIABB//8DcSIAQSJrDgcCAwMDAwIBAAsgAEEvRg0BIABBPEYNACAAQeAARg0BIABB2wBHDQILEEwNAgwHCyAAQQAQUxpB3AwoAgAhAQtB3AwgAUECajYCAAtBARAsIQAMAQsLIABB//8DcUH7AEcNAgwBCyAAEDBB3AxB3AwoAgBBAmo2AgBBARAsQfsARw0BCxBMGgsL0wQBBn9B3AwoAgAhAQJAIABB3/8DcUHbAEYEQCABLwEAIQVB3AwgAUECajYCAEH9AEHdACAFQfsARhshBkEBECwhAwNAAkBB3AwoAgAhASADQf//A3EiAiAGRg0AIAFB4AwoAgBLDQACQCACQS5HDQAgAS8BAkEuRw0AIAEvAQRBLkcNAEHcDCABQQZqNgIAQQEQLBBCIQMMAgsCQAJ/AkAgBUH7AEYEQAJAIAJBIkYgAkEnRnJFBEAgAkHbAEcNAUH9ABBSGkHcDEHcDCgCAEECajYCACABDAQLIAIQMEHcDEHcDCgCAEECajYCACABDAMLIAEhACADQTBrQf//A3FBCUsNAQNAIAAiAkECaiEAIAIvAQIiA0Ewa0H//wNxQQpJDQAgA0HBAGsiBEEeTUEAQQEgBHRBv4CBhARxGw0AIANB4QBrIgRBF01BAEEBIAR0Qb/AgQRxGw0AAkACQCADQStrDgQAAQACAQsgAi8BAEEgckHlAEYNAQsLQdwMIAA2AgAgAQwCCyACQSxGBEBB3AwgAUECajYCAEEBECwhAwwFCyACEEIhAgwCCyACEEQaQdwMKAIACyEAQQEQLCICQTpGBEBB3AxB3AwoAgBBAmo2AgBBARAsEEIhAgwBCyAAIAFNDQAgASAAIAEgABAFCyACQT1GBEAgBhBSIQILQdwMKAIAIQEgAkEsRw0AQdwMIAFBAmo2AgBBARAsIQMMAQsLQdwMIAFBAmo2AgAMAQsgABBEGkHcDCgCACIAIAFNDQAgASAAIAEgABAFC0EBECwLgQQBBX9B4AwoAgAhBEGqDC8BACEFA0ACQEHcDCgCACIDIARLDQAgAy8BACICQTtGIAEgAkEsRnFyDQACQAJAIAJBCmsOBAABAQABCyAAQQFxRQRAQQEhACABEFQNAwwCC0HcDCADQQJqNgIAQQEhAAwCCyACEEUEQEHcDCADQQJqNgIADAILIAJB/QBGQQAgBRsNAAJAAkACQAJAAkAgAkEoRg0AIAJBL0YNAiACQTxGIAJB+wBGcg0AIAJB2wBHDQELQQAhABBMDQUMBAsgAkEia0H//wNxQT5LDQEgAkEBEFNFDQFBACEAQdwMQdwMKAIAQQJqNgIADAQLIAMvAQIhBkEvQQEQUw0BCwJAAkAgAkHcAEYgAkEwayIAQf//A3FBCklyRQRAIAJB3/8DcUHBAGtB//8DcUEaSQ0BAkACQCACQdwAaw4EAwEBAwALIAJBJEYNAgsgAkH/AEsNAQwCCyAAQf//A3FBCUsNAQtB3AwoAgAhACACEEQaIABB3AwoAgAQSiEADAMLQdwMQdwMKAIAQQJqNgIAQQEhAAwCC0HcDEHcDCgCACICLwEAIgNBDUYgA0EKRnIiA0UgBkEqR3IEfyACBUHcDCACQQJrNgIAQQEhA0EBECNB3AwoAgALQQJqNgIAIANBf3MgAHJBAXENAUEBIQAgARBUDQELCwuBAQEDfwNAAkACQCAAQf//A3EiAkHcAEYEQBAxIgNBAEgNAiADRQ0BQdwMQdwMKAIAIgBBAmo2AgAgAC8BAiEADAMLIAIQIUUNACAAIQEMAQsgACEBIAIQPQ0AQQAhAUHcDEHcDCgCACIAQQJqNgIAIAAvAQIiAA0BCwsgAUH//wNxCwsAIABBjYCABBBVC74EAQV/IAFBIkYgAUEnRnJFBEAQMw8LQdwMKAIAIQMgARAwIAAgA0ECakHcDCgCAEEBEAMgAgRAQegLKAIAQQRBBiACQQFGGzYCHAtB3AxB3AwoAgBBAmo2AgBBARAsIQBB3AwoAgAhAwJAAkAgAEH3AEcNACADLwECQekARw0AIAMvAQRB9ABHDQAgAy8BBkHoAEYNAQtB3AwgA0ECazYCAA8LQdwMIANBCGo2AgACQEEBECxB+wBHBEAMAQtB3AwoAgAiBiEEQQAhAAJAA0ACQEHcDCAEQQJqNgIAAkACQEEBECwiAUEiRiABQSdGckUEQCABQf0ARg0DQdwMKAIAIQQgARBEIQFB3AwoAgAiBSECIAFBOkcNAQwCC0HcDCgCACEEIAEQMEHcDEHcDCgCAEECaiIFNgIAC0EBECxBOkcNA0HcDCgCACECC0HcDCACQQJqNgIAQQEQLCIBQSJGIAFBJ0ZyRQRADAQLQdwMKAIAIQIgARAwQdwMKAIAIQdBFBAEQYgMQYgMKAIAIgFBFGo2AgAgAUEANgIQIAEgB0ECajYCDCABIAI2AgggASAFNgIEIAEgBDYCAAJAIABFBEBB6AsoAgAgATYCIAwBCyAAIAE2AhALQdwMQdwMKAIAQQJqNgIAQQEQLCIAQSxHBEAgAEH9AEYNAQwEBUHcDCgCACEEIAEhAAwCCwALC0HoCygCACIAIAY2AhAgAEHcDCgCAEECajYCDA8LQdwMIAM2AgAPC0HcDCADNgIACy0BAX8CQCAALwEAQS5HDQAgAEECay8BAEEuRw0AIABBBGsvAQBBLkYhAQsgAQs+AQJ/AkAgACACQQF0IgJrIgRBAmoiAEHwjQRJDQAgACABIAIQHg0AIABB8I0ERgRAQQEPCyAEEDwhAwsgAwvbBwEKf0GADEEBOgAAAkBB6AwoAgAEQEHgDCgCACEKA0BBARAsIQMCQANAIANB//8DcSIEQf0ARg0EQdwMKAIAIgIgCksNBEEBIQgCQAJAAkACQAJAAkACfyACIAENABogBEH0AEcEQEEAIQggAgwBC0H0ACEDIAIvAQBB9ABHDQQgAkECakHaCUEGEB4NBCACLwEIIgQQISAEQSpGciAEQfsARnJFIARBL0dxDQRBACEHQdwMIAJBCGo2AgBB9AAhCUEBECwiA0EsRg0CIANB4QBGDQEgAiEFIANB/QBGDQNB3AwoAgALIQQgA0H//wNxIgJBJ0cgAkEiR3ENBCACEDBB3AxB3AwoAgBBAmoiAzYCAAwFC0HhACEDQdwMKAIAIgQvAQJB8wBHDQMgBC8BBBAmRQ0DQdwMIARBBGo2AgACQEEBECwiBkHhAEYEQEHcDCgCACIFLwECQfMARw0CIAUvAQQQJkUNAkHcDCAFQQRqNgIAAn9BAUEBECwiBkHcAEYiCw0AGkEBIAZBMGtB//8DcUEKSQ0AGkHhACEJQQEhByAGQd//A3FBwQBrQf//A3FBGkkNAiAEIQUCQAJAIAZB3ABrDgQGAQEGAAsgBkEkRg0DCyAGQYABSQshBkEAIQdB3AwgBDYCACALDQUgAiEFQfQAIQkgBg0DDAULQdwMIAQ2AgAgBkEsRg0EIAIhBSAGQf0ARg0EDAILIAQhBQwBCyACIQULQdwMIAU2AgAgBSEEIAchCCAJIQMMAQsgAiEEQQAhCAsgA0H//wNxED5B3AwoAgAiAyAERg0CCyAEIQICfyADQQEQLEHhAEcNABogA0HcDCgCACIHLwECQfMARw0AGgJAAkAgBy8BBCIFQTBrQf//A3FBCkkgBUHf/wNxQcEAa0H//wNxQRpJcg0AAkACQCAFQdwAaw4EAgEBAgALIAVBJEYNAQsgBUGAAUkNAQsgBCECIAMgBRAhRQ0BGgtB3AwgB0EEajYCAEEBECwhBUHcDCgCACECIAUQPkHcDCgCAAshCSACIAkgBCADQQAgACAIEFFBARAsIgNBLEcNAAtB3AwoAgAhAwtB3AwgA0ECajYCAAwACwALQeAMKAIAIQFB3AwoAgAhAgNAIAEgAkkNAQJAIAIvAQAiAEEiRiAAQSdGckUEQAJAIABBL0cEQCAAQdwARg0BIABB/QBHDQNB/QAhAwwFCyACLwECIgBBKkcEQCAAQS9HDQMQIgwDC0EBECMMAgsQMUEATg0BEDMMAwsgABAwC0HcDEHcDCgCAEECaiICNgIADAALAAsgA0H//wNxC5YBAQF/AkACQAJAAkACQCABIABrQQF1QQNrDgYABAECBAMECyAAQfAJQQYQHkUPC0EBIQIgAEH2CUEKEB5FDQIgAEGACkEKEB5FDwsgAEGKCkEMEB5FBEBBAQ8LQQEhAiAAQZYKQQwQHkUNASAAQaIKQQwQHkUPC0EBIQIgAEGuCkEQEB5FDQAgAEG+CkEQEB5FIQILIAILegECf0EBIQICQCAAQTxrIgFBH01BAEEBIAF0QYuAgIB4cRsNAEEAIQECQAJAIABBLGsOAwIBAgALIABBJkYgAEE6RnIgAEH8AEZyDQEgAEHlAEcNAEHcDCgCACIAQQJqQfoKQQwQHg0AIAAvAQ4QJiEBCyABIQILIAILhwMBBX8CQAJAAn9BKUHcDCgCACIALwEAIgFBKEYNABoCQCABQdsARwRAIAFBPEcNAUHgDCgCACEEA0AgACAESwRAQQAPCwJAAkAgAC8BACIBQShGIAFB2wBGciABQfsARnJFBEACQAJAIAFBPGsOAwADAQMLIAJBAWohAgwDCyAAQQJrLwEAQT1GDQIgAkEBayICDQIgAEECaiEADAgLEEwhAUHcDCgCACEAIAENAgwGCyABQSJrQf//A3FBPksNACABQQAQUxpB3AwoAgAhAAtB3AwgAEECaiIANgIADAALAAtB3QAMAQtB/QALIQJB4AwoAgAhBANAQdwMIABBAmoiATYCACABIARLDQEgAS8BACIDIAJGBEAgAEEEaiEADAMLIANBKEYgA0H7AEZyRSADQdsAR3FFBEAQTEUNAkHcDEHcDCgCAEECayIANgIADAELIAEhACADQSJrQf//A3FBPksNACADQQAQUxpB3AwoAgAhAAwACwALQQAPC0HcDCAANgIAQQELNQEBfwJAIABB8I0ESQ0AIAAvAQAgAUcNACAAQfCNBEYEQEEBDwsgAEECay8BABAmIQILIAILgQIBBn9B3AwoAgAhBAJAQQEQLEEoRw0AEExFDQBBARAsIQBB3AwoAgAhAQJAAkAgAEE6RwRAIAEhAAwBC0HgDCgCACEFA0BB3AwgAUECaiIANgIAIAAgBUsNAQJAAkACQAJAAkAgAC8BACICQTxrDgIBAwALIAJBKEYgAkHbAEZyDQAgAkH7AEcNAQsQTCEBQdwMKAIAIQAgAUUNBEHcDCAAQQJrIgE2AgAMAwsgACEBIAJBImtB//8DcUE+Sw0CDAELIAEvAQRBPkYNAwsgAkEAEFMaQdwMKAIAIQEMAAsACyAALwEAQT1HDQELIAAvAQJBPkYhAwtB3AwgBDYCACADC3IBBH9B3AwoAgAiASAASwRAQdwMIAA2AgBBlAwoAgAhAkGBDC0AACEDAkAQTEUNABBORQ0AQbwMKAIAIgRBACAEQdwMKAIAIgBPGw0AQbwMIAA2AgALQZQMIAI2AgBB3AwgATYCAEGBDCADQQFxOgAACwunBAEFfyAAKAIAIgJBAmohBEHcACEDAkAgAi8BACIFQdwARgRAIAEgBE0NASACLwECQfUARw0BAkAgAkEEaiIFIAFPDQAgBS8BAEH7AEcNACACQQZqIQNBACECA0ACQCABIANNDQAgAy8BACIFQf0ARg0AIAVBBnZBCWwgBUEPcSACQQR0cmohAiADQQJqIQMMAQsLIAQgA0ECaiABIANGIgEbIQRB3AAgAiABGyEDDAILIAEgBWtBCEgNASACLwEEIgVBBnZBCWwgBUEPcWohAyACQQZqIQZBASEEA0AgBEEERgRAIAJBDGohBCADQYB4cUGAsANHDQMgAkEYaiIFIAFLDQMgBC8BAEHcAEcNAyACLwEOQfUARw0DIAIvARAiAUH7AEYNAyABQQZ2QQlsIAFBD3FqIQJBAyEGA0AgBkEGRgRAIANBCnQgAmpBgLj/GmsgAyACQYB4cUGAuANGIgEbIQMgBSAEIAEbIQQMBQUgBCAGQQF0ai8BACIBQQ9xIAJBBHRyIAFBBnZBCWxqIQIgBkEBaiEGDAELAAsABSAGLwEAIgVBD3EgA0EEdHIgBUEGdkEJbGohAyAEQQFqIQQgBkECaiEGDAELAAsACyAFQYD4A3FBgLADRyABIARNckUEQCACQQRqIAQgAi8BAiIDQYD4A3FBgLgDRiIBGyEEIAVBCnQgA2pBgLj/GmsgBSABGyEDDAELIAUhAwsgACAENgIAIAMLsgIBCH8jAEEQayIIJAACQEHoDCgCACIHRQ0AIAEgAGshCyAHIAAgARA0Ig1B7AwoAgBxQQJ0aiEHQfwLKAIAIQwDQCAHKAIAIgdFDQECQCAHLQAYQQRHDQAgBygCFCANRw0AIAYEQCAHLQAZQQRxRQ0BCyAHKAIMIQkgCCAHKAIIIgo2AgwgCCAANgIIAkAgCyAJIAprRgRAIAogACALEB5FDQELA0AgCCgCDCIKIAlPIAgoAggiDiABT3JFBEAgCEEMaiAJEFAgCEEIaiABEFBGDQEMAwsLIAkgCkcgASAOR3INAQsgByAFNgIUIAcgAzYCDCAHIAI2AgggB0ECOgAYIAcgBy0AGUEEcSAEcjoAGUH8CyAMQQFrIgw2AgALIAdBHGohBwwACwALIAhBEGokAAuwGQELfyMAQRBrIgYkAEGsDEHcDCgCACIBNgIAQaoMLwEAIQsgBkEANgIMA0ACQEHcDCABQQJqIgI2AgBB4AwoAgAgAU0EQEEAIQUMAQsCQCACLwEAIgUQRQ0AAkACQAJAAkBBqgwvAQAgC0cNAAJAAkAgBUEpaw4EBwICAQALIAVBO0YgBUHdAEZyIAVB/QBGcg0GDAELIAYoAgwiAQRAIAEQTyAGQQA2AgxB3AwoAgAhAgtBvAwoAgAiB0UgAiAHT3JFBEBBrAwoAgAhBAwCC0GUDCgCACEJQYEMLQAAIQogAiEBA0BB3AwgAUECajYCAAJAAkBBARAsIgEgAEYNACAAQd0ARiABQSxGcQ0BAkACQEHcDAJ/AkAgAUEuRw0AQdwMKAIAIgMvAQJBLkcNACADLwEEQS5HDQAgA0EGagwBCyAAQf0ARw0BAn8CQAJAIAFBIkYgAUEnRnJFBEAgAUHbAEYEQBBMRQ0HQQAMBAtB3AwoAgAhBCABQTBrQf//A3FBCUsNAgNAIAQiA0ECaiEEIAMvAQIiAUEwa0H//wNxQQpJDQAgAUHBAGsiCEEeTUEAQQEgCHRBv4CBhARxGw0AIAFB4QBrIghBF01BAEEBIAh0Qb/AgQRxGw0AAkAgAUEraw4EAAMAAQMLIAMvAQBBIHJB5QBGDQALDAELIAEQMEHcDCgCAEECaiEEC0HcDCAENgIAQQAMAQsgARBEGkHcDCgCACAERg0DQQELIQFBARAsIgNBOkcEQCABIANBLEZxDQUgASADQb//A3FBPUZxRQ0DDAQLQdwMKAIAQQJqCzYCAEEBECwhAQsCQCABQd//A3FB2wBGBEAQTA0BDAILQdwMKAIAIQMgARBEGiADQdwMKAIARg0BC0EBECwiAUEsRg0CIAFBPUYgACABRnINAQsgB0EAQdwMKAIAIgEgB00bRQRAQbwMIAE2AgALQZQMIAk2AgBB3AwgAjYCAEGBDCAKQQFxOgAADAMLQZQMIAk2AgBB3AwgAjYCAEGBDCAKQQFxOgAAQSwhBQwHC0HcDCgCACEBDAALAAsCQCAFQQprDgQEAAAEAAtBrAwoAgAhBAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCAFQdsAaw4aCRQOGRkWGRkDBgEEGRkCGRkZGRkHGRkZGQUACwJAIAVBIWsODwoTGRkZGRMIEBkZIRkZFQALAkAgBUE7aw4EDwsNDAALIAVB+wBrDgMQGBEYC0GqDC8BAA0YIAIQHUUNGCACQQJqQYAIQQoQHg0YEB9FDSAMHgsCQAJAIAIvAQJB7QBrDgIAARkLIAIQHUUNGCACKQAEQvCAvIOgjoA6Ug0YECAMIAsgAhAdRQ0XQQEQJQ0dDBcLIAIvAQJB7ABHDRYCQCACEB1FDQAgAkEEakGUCEEGEB4NACACLwEKECZFDQBByAwgAkEKajYCAAsgAhAdRQ0WIAJBBGpBlAhBBhAeDRYgAi8BChAhRQ0WQdQMQQE6AAAMFgsgAi8BAkH1AEcNFSACEB1FDRUgAkEEakG6CUEMEB4NFSACLwEQECZFDRVByAwgAkEQajYCAAwVCyACLwECQfkARw0UIAIQHUUNFEEBECUNGgwUCyACLwECQeUARw0TIAIQHUUNExAnDRkMEwsgAi8BAkHmAEcNEiACLwEEIgFBMGtB//8DcUEKSSABQSByQeEAa0H//wNxQRpJcg0SAkACQCABQdwAaw4EFAEBFAALIAFBJEYNEwsgAUGgAUcgAUGAAU9xDRIQKEUNEhApDRIgBBAqDRJBtAwgAkECajYCAAwSC0GqDC8BACIDQYAIRg0OQcwMKAIAIANBA3RqIgFBATYCAEGqDCADQQFqOwEAIAEgBDYCBAwZC0GqDC8BACIDQYAIRg0NQcwMKAIAIANBA3RqIgFBCDYCAEGqDCADQQFqOwEAIAEgBDYCBAwYCwJAIAIvAQJBPUYNAEHEDBApIgFBAXM6AAAgAQ0YA0AgAiAETQ0ZAkAgAkECayICLwEAIgFBCmsOBAIBAQIACyABQajAAGtBAk8NAAsLQcQMQQA6AAAMFwtBuAwoAgAiAUEBa0F9TQRAQbgMIAFBAWo2AgAMFwsgAkECay8BAEE8RgRAIAYgAjYCDAwXCwJ/AkACQAJAIAQvAQAiAUEraw4DAAEAAQsgBEECay8BACABRw0AQQEhBCABECtFDQEMFAtBxAwtAAAgAUEhRnEhBCABQS9GBEBBsAwtAABFDAILIAEQKw0TCwJAAkAgAUEnaw4DFAEUAAsgAUEiRiABQd0ARnIgAUH9AEZyDRMLIAFB4ABGCyAEcg0RDBILQbgMKAIAIgFBAmtBfEsNFSACQQJrLwEAQT1GDRVBuAwgAUEBazYCAAwVC0G4DCgCAEEBRw0UQaoMLwEADRQgAi8BAkE+Rg0UQcAMIAI2AgBBuAxBfzYCAAwUC0GqDC8BACIBRQ0IQaoMIAFBAWs7AQAMEwtBuAwoAgBFDRJBqgwvAQANEiAGQQA2AgxBuAxBADYCAAwSC0GqDC8BACIBRQ0GQaoMIAFBAWsiATsBAEGoDC8BACIDRQ0RQcwMKAIAIAFB//8DcUEDdGooAgBBBUcNEQJAQdAMKAIAIANBAnRqQQRrKAIAIgEoAgQNACABIARBAmo2AgQgASgCLCAERg0AIAFBADYCJAsgASACQQJqNgIMIAEQL0GoDCADQQFrOwEADBELAkAgBC8BAEEpRw0AQegLKAIAIgFFDQAgASgCDCAEQQJqRw0AQegLQewLKAIAIgE2AgACQCABBEAgAUEANgI0DAELQdgLQQA2AgALQfgLQfgLKAIAQQFrNgIAC0GqDC8BACIDQYAIRg0FQcwMKAIAIANBA3RqIgFBBkECQdQMLQAAGzYCAEGqDCADQQFqOwEAIAEgBDYCBEHUDEEAOgAADBALQaoMLwEAIgFFDQRBqgwgAUEBayIBOwEAQcwMKAIAIAFB//8DcSIDQQN0aigCAEEERw0PQagMLwEAIgFFDQkgA0HQDCgCACABQQJ0akEEaygCACIDLwEwRw0JQQgQBEGIDEGIDCgCACIEQQhqNgIAQdwMKAIAIQEgBEEANgIEIAQgAUECajYCAAJAIAMoAigiAUUEQCADIAQ2AiQMAQsgASAENgIECyADIAQ2AigMCQsgBRAwDA4LEDEiAUUNBSABQQBIDQJBrAwgAjYCAAwOCwJ/AkAgAi8BAiIBQSpHBEAgAUEvRw0BECJBAQwCC0EBECNBAQwBC0EBIQFBsAwQKQR/EDJBAAVBAQs6AABBAAsiBEUNBUG4DCgCAEUNBUGqDC8BAA0FQdwMKAIAIQMDQCACIANLDQYCQAJAIAIvAQBBCmsOBAABAQABCyADQQJBACADLwEAIgFBCkcbQQAgAUENRxtqECRBuAwoAgANByAGQQA2AgwMBwsgAkECaiECDAALAAsCQAJAQagMLwEAIgFFDQBB0AwoAgAgAUECdGpBBGsoAgAiASgCBA0AIAEoAgAgAkcNACABQaoMLwEAIgFBAWo7ATAMAQtBqgwvAQAhAQsgAUH//wNxIgNBgAhHDQELEDMMCwtBzAwoAgAgA0EDdGoiA0EDNgIAQaoMIAFBAWo7AQAgAyAENgIEDAMLIAVBMGtB//8DcUEKSSAFQSByQeEAa0H//wNxQRpJcg0AAkACQCAFQdwAaw4EAgEBAgALIAVBJEYNAQsgBUGgAUYgBUGAAUlyDQgLQdwMKAIAIQEDQCABLwECIgRBIHJB4QBrIQMCQCAEQTBrQf//A3FBCkkgA0H//wNxQRpJcg0AAkACQCAEQdwAaw4EAgEBAgALIARBJEYNAQsgBEGgAUYgBEGAAUlyDQkLQdwMIAFBAmoiATYCAAwACwALIAQNBwwGCxA3DAULEDgNAEEBIQEQOQ0BEDoNAQwEC0EAIQELIAEQOwwCC0GsDEHYCTYCAAwCC0GoDC8BACIBRUGqDC8BACIDRXJFBEBBzAwoAgAgA0EDdGpBCGsoAgBBBUcNAUHQDCgCACABQQJ0akEEaygCACIBKAIEDQEgASAEQQJqNgIEIAQgASgCLEcEQCABQQA2AiQLQdwMIAJBAmo2AgBBARAsGiABQdwMKAIAIgE2AhBB3AwgAUECazYCAAwBCyADDQACQAJAQbgMKAIAQQFqDgMAAgECCyAGQQxqEC1FDQELEC4LQawMQdwMKAIANgIAC0EAIQVBgQwtAAANAQtB3AwoAgAhAQwBCwsgBkEQaiQAIAUL4AEBAn8CQAJAAkAgAEEiRiAAQSdGckUEQCAAQS9GDQEgAEHgAEcNA0HgDCgCACECQdwMKAIAIQADQAJAIAAiAUECaiIAIAJLDQACQAJAIAAvAQAiA0HcAGsOBQADAwMCAQsgAUEEaiEADAILIANBJEcNASABLwEEQfsARw0BQdwMIAFBBGo2AgAQTBpB3AxB3AwoAgBBAmsiADYCAAwBCwtB3AwgADYCAAwCCyAAEDAMAQtB3AwoAgAvAQIiAEEqRwRAIABBL0cNAhAiDAELIAFBAXMQI0EBDwtBASECCyACC8ABAQJ/QdwMKAIAIQFBASECIABBAEEBECwiAEEsRhtFBEACfwJAAkACQAJAAkAgAEE6aw4GAQQEAgQBAAsgAEEmRiAAQfwARnINACAAQeUARg0CIABBLkcNAwtB3AwoAgBBAmohAUEBDAMLQdwMKAIAIgAvAQJBPkcNASAAQQRqIQFBAQwCC0HcDCgCACIAQQJqQfoKQQwQHg0AIAAvAQ4QJkUNACAAQQ5qIQFBAQwBC0EACyECQdwMIAE2AgALIAILKQEBfyAAQaABRiAAQQlrIgJBF01BAEEBIAJ0IAFxG3JFBEBBAA8LQQELC90DAQBBgAgL1QN4AHAAbwByAHQAcABvAHIAdABsAGEAcwBzAHIAbwBtAGUAdABhAHYAbwB5AGkAZQBkAGUAbABlAGkAbgBzAHQAYQBuAHQAeQByAGUAdAB1AHIAZABlAGIAdQBnAGcAZQBhAHcAYQBpAHQAaAByAHcAaABpAGwAZQBmAG8AcgBpAGYAYwBhAHQAYwBmAGkAbgBhAGwAbABlAGwAcwBiAHIAZQBhAGMAbwBuAHQAaQBuAHMAeQBuAGMAdQBuAGMAdABpAG8AbgBvAHUAcgBjAGUAZQBmAGUAcgA7AHkAcABlAG4AdABlAHIAZgBhAGMAZQBuAGUAdwBrAGUAeQBvAGYAaQBuAGYAZQByAHQAeQBwAGUAbwBmAHUAbgBpAHEAdQBlAGkAbQBwAG8AcgB0AHIAZQBhAGQAbwBuAGwAeQBhAGIAcwB0AHIAYQBjAHQAdABoAGUAbgBjAGEAdABjAGgAZgBpAG4AYQBsAGwAeQBlAGMAbABhAHIAZQB4AHQAZQBuAGQAcwBuAHUAbQBhAG0AZQBzAHAAYQBjAGUAbwBuAHMAdABvAGQAdQBsAGUAZQBxAHUAaQByAGUAbABvAGIAYQBsAHMAYQB0AGkAcwBmAGkAZQBz",typeof Buffer<"u"?Buffer.from(e,"base64"):Uint8Array.from(atob(e),t=>t.charCodeAt(0));var e},sa,aa=()=>sa||(sa=K?Promise.resolve():WebAssembly.compile(ia()).then(WebAssembly.instantiate).then(({exports:e})=>{K||(K=e)})),Al=()=>{if(K)return;let e=new WebAssembly.Module(ia());K=new WebAssembly.Instance(e).exports};var l;(function(e){e[e.NONE=0]="NONE";let r=1;e[e._abstract=r]="_abstract";let s=r+1;e[e._accessor=s]="_accessor";let i=s+1;e[e._as=i]="_as";let a=i+1;e[e._assert=a]="_assert";let A=a+1;e[e._asserts=A]="_asserts";let u=A+1;e[e._async=u]="_async";let h=u+1;e[e._await=h]="_await";let g=h+1;e[e._checks=g]="_checks";let f=g+1;e[e._constructor=f]="_constructor";let m=f+1;e[e._declare=m]="_declare";let Q=m+1;e[e._enum=Q]="_enum";let w=Q+1;e[e._exports=w]="_exports";let v=w+1;e[e._from=v]="_from";let x=v+1;e[e._get=x]="_get";let C=x+1;e[e._global=C]="_global";let y=C+1;e[e._implements=y]="_implements";let D=y+1;e[e._infer=D]="_infer";let M=D+1;e[e._interface=M]="_interface";let R=M+1;e[e._is=R]="_is";let b=R+1;e[e._keyof=b]="_keyof";let q=b+1;e[e._mixins=q]="_mixins";let U=q+1;e[e._module=U]="_module";let S=U+1;e[e._namespace=S]="_namespace";let te=S+1;e[e._of=te]="_of";let O=te+1;e[e._opaque=O]="_opaque";let he=O+1;e[e._out=he]="_out";let oe=he+1;e[e._override=oe]="_override";let Ne=oe+1;e[e._private=Ne]="_private";let z=Ne+1;e[e._protected=z]="_protected";let Ie=z+1;e[e._proto=Ie]="_proto";let Qe=Ie+1;e[e._public=Qe]="_public";let ce=Qe+1;e[e._readonly=ce]="_readonly";let xe=ce+1;e[e._require=xe]="_require";let Ce=xe+1;e[e._satisfies=Ce]="_satisfies";let Oe=Ce+1;e[e._set=Oe]="_set";let ye=Oe+1;e[e._static=ye]="_static";let Me=ye+1;e[e._symbol=Me]="_symbol";let De=Me+1;e[e._type=De]="_type";let E=De+1;e[e._unique=E]="_unique";let _=E+1;e[e._using=_]="_using"})(l||(l={}));var n;(function(e){e[e.PRECEDENCE_MASK=15]="PRECEDENCE_MASK";let r=16;e[e.IS_KEYWORD=r]="IS_KEYWORD";let s=32;e[e.IS_ASSIGN=s]="IS_ASSIGN";let i=64;e[e.IS_RIGHT_ASSOCIATIVE=i]="IS_RIGHT_ASSOCIATIVE";let a=128;e[e.IS_PREFIX=a]="IS_PREFIX";let A=256;e[e.IS_POSTFIX=A]="IS_POSTFIX";let u=512;e[e.IS_EXPRESSION_START=u]="IS_EXPRESSION_START";let h=512;e[e.num=h]="num";let g=1536;e[e.bigint=g]="bigint";let f=2560;e[e.decimal=f]="decimal";let m=3584;e[e.regexp=m]="regexp";let Q=4608;e[e.string=Q]="string";let w=5632;e[e.name=w]="name";let v=6144;e[e.eof=v]="eof";let x=7680;e[e.bracketL=x]="bracketL";let C=8192;e[e.bracketR=C]="bracketR";let y=9728;e[e.braceL=y]="braceL";let D=10752;e[e.braceBarL=D]="braceBarL";let M=11264;e[e.braceR=M]="braceR";let R=12288;e[e.braceBarR=R]="braceBarR";let b=13824;e[e.parenL=b]="parenL";let q=14336;e[e.parenR=q]="parenR";let U=15360;e[e.comma=U]="comma";let S=16384;e[e.semi=S]="semi";let te=17408;e[e.colon=te]="colon";let O=18432;e[e.doubleColon=O]="doubleColon";let he=19456;e[e.dot=he]="dot";let oe=20480;e[e.question=oe]="question";let Ne=21504;e[e.questionDot=Ne]="questionDot";let z=22528;e[e.arrow=z]="arrow";let Ie=23552;e[e.template=Ie]="template";let Qe=24576;e[e.ellipsis=Qe]="ellipsis";let ce=25600;e[e.backQuote=ce]="backQuote";let xe=27136;e[e.dollarBraceL=xe]="dollarBraceL";let Ce=27648;e[e.at=Ce]="at";let Oe=29184;e[e.hash=Oe]="hash";let ye=29728;e[e.eq=ye]="eq";let Me=30752;e[e.assign=Me]="assign";let De=32640;e[e.preIncDec=De]="preIncDec";let E=33664;e[e.postIncDec=E]="postIncDec";let _=34432;e[e.bang=_]="bang";let G=35456;e[e.tilde=G]="tilde";let F=35841;e[e.pipeline=F]="pipeline";let V=36866;e[e.nullishCoalescing=V]="nullishCoalescing";let $=37890;e[e.logicalOR=$]="logicalOR";let ee=38915;e[e.logicalAND=ee]="logicalAND";let ue=39940;e[e.bitwiseOR=ue]="bitwiseOR";let me=40965;e[e.bitwiseXOR=me]="bitwiseXOR";let we=41990;e[e.bitwiseAND=we]="bitwiseAND";let de=43015;e[e.equality=de]="equality";let _e=44040;e[e.lessThan=_e]="lessThan";let Fe=45064;e[e.greaterThan=Fe]="greaterThan";let Xe=46088;e[e.relationalOrEqual=Xe]="relationalOrEqual";let zt=47113;e[e.bitShiftL=zt]="bitShiftL";let Fr=48137;e[e.bitShiftR=Fr]="bitShiftR";let Pr=49802;e[e.plus=Pr]="plus";let Ur=50826;e[e.minus=Ur]="minus";let Hr=51723;e[e.modulo=Hr]="modulo";let Or=52235;e[e.star=Or]="star";let Gr=53259;e[e.slash=Gr]="slash";let Jr=54348;e[e.exponent=Jr]="exponent";let jr=55296;e[e.jsxName=jr]="jsxName";let qr=56320;e[e.jsxText=qr]="jsxText";let Yr=57344;e[e.jsxEmptyText=Yr]="jsxEmptyText";let $r=58880;e[e.jsxTagStart=$r]="jsxTagStart";let Kr=59392;e[e.jsxTagEnd=Kr]="jsxTagEnd";let Wr=60928;e[e.typeParameterStart=Wr]="typeParameterStart";let zr=61440;e[e.nonNullAssertion=zr]="nonNullAssertion";let Vr=62480;e[e._break=Vr]="_break";let Zr=63504;e[e._case=Zr]="_case";let Xr=64528;e[e._catch=Xr]="_catch";let es=65552;e[e._continue=es]="_continue";let ts=66576;e[e._debugger=ts]="_debugger";let ns=67600;e[e._default=ns]="_default";let rs=68624;e[e._do=rs]="_do";let ss=69648;e[e._else=ss]="_else";let os=70672;e[e._finally=os]="_finally";let is=71696;e[e._for=is]="_for";let as=73232;e[e._function=as]="_function";let As=73744;e[e._if=As]="_if";let cs=74768;e[e._return=cs]="_return";let ls=75792;e[e._switch=ls]="_switch";let us=77456;e[e._throw=us]="_throw";let ps=77840;e[e._try=ps]="_try";let fs=78864;e[e._var=fs]="_var";let hs=79888;e[e._let=hs]="_let";let gs=80912;e[e._const=gs]="_const";let ds=81936;e[e._while=ds]="_while";let ms=82960;e[e._with=ms]="_with";let Es=84496;e[e._new=Es]="_new";let Bs=85520;e[e._this=Bs]="_this";let Is=86544;e[e._super=Is]="_super";let Qs=87568;e[e._class=Qs]="_class";let Cs=88080;e[e._extends=Cs]="_extends";let ws=89104;e[e._export=ws]="_export";let ks=90640;e[e._import=ks]="_import";let xs=91664;e[e._yield=xs]="_yield";let ys=92688;e[e._null=ys]="_null";let vs=93712;e[e._true=vs]="_true";let Ds=94736;e[e._false=Ds]="_false";let _s=95256;e[e._in=_s]="_in";let bs=96280;e[e._instanceof=bs]="_instanceof";let Ss=97936;e[e._typeof=Ss]="_typeof";let Ts=98960;e[e._void=Ts]="_void";let jA=99984;e[e._delete=jA]="_delete";let qA=100880;e[e._async=qA]="_async";let YA=101904;e[e._get=YA]="_get";let $A=102928;e[e._set=$A]="_set";let KA=103952;e[e._declare=KA]="_declare";let WA=104976;e[e._readonly=WA]="_readonly";let zA=106e3;e[e._abstract=zA]="_abstract";let VA=107024;e[e._static=VA]="_static";let ZA=107536;e[e._public=ZA]="_public";let XA=108560;e[e._private=XA]="_private";let ec=109584;e[e._protected=ec]="_protected";let tc=110608;e[e._override=tc]="_override";let nc=112144;e[e._as=nc]="_as";let rc=113168;e[e._enum=rc]="_enum";let sc=114192;e[e._type=sc]="_type";let oc=115216;e[e._implements=oc]="_implements"})(n||(n={}));function zs(e){switch(e){case n.num:return"num";case n.bigint:return"bigint";case n.decimal:return"decimal";case n.regexp:return"regexp";case n.string:return"string";case n.name:return"name";case n.eof:return"eof";case n.bracketL:return"[";case n.bracketR:return"]";case n.braceL:return"{";case n.braceBarL:return"{|";case n.braceR:return"}";case n.braceBarR:return"|}";case n.parenL:return"(";case n.parenR:return")";case n.comma:return",";case n.semi:return";";case n.colon:return":";case n.doubleColon:return"::";case n.dot:return".";case n.question:return"?";case n.questionDot:return"?.";case n.arrow:return"=>";case n.template:return"template";case n.ellipsis:return"...";case n.backQuote:return"`";case n.dollarBraceL:return"${";case n.at:return"@";case n.hash:return"#";case n.eq:return"=";case n.assign:return"_=";case n.preIncDec:return"++/--";case n.postIncDec:return"++/--";case n.bang:return"!";case n.tilde:return"~";case n.pipeline:return"|>";case n.nullishCoalescing:return"??";case n.logicalOR:return"||";case n.logicalAND:return"&&";case n.bitwiseOR:return"|";case n.bitwiseXOR:return"^";case n.bitwiseAND:return"&";case n.equality:return"==/!=";case n.lessThan:return"<";case n.greaterThan:return">";case n.relationalOrEqual:return"<=/>=";case n.bitShiftL:return"<<";case n.bitShiftR:return">>/>>>";case n.plus:return"+";case n.minus:return"-";case n.modulo:return"%";case n.star:return"*";case n.slash:return"/";case n.exponent:return"**";case n.jsxName:return"jsxName";case n.jsxText:return"jsxText";case n.jsxEmptyText:return"jsxEmptyText";case n.jsxTagStart:return"jsxTagStart";case n.jsxTagEnd:return"jsxTagEnd";case n.typeParameterStart:return"typeParameterStart";case n.nonNullAssertion:return"nonNullAssertion";case n._break:return"break";case n._case:return"case";case n._catch:return"catch";case n._continue:return"continue";case n._debugger:return"debugger";case n._default:return"default";case n._do:return"do";case n._else:return"else";case n._finally:return"finally";case n._for:return"for";case n._function:return"function";case n._if:return"if";case n._return:return"return";case n._switch:return"switch";case n._throw:return"throw";case n._try:return"try";case n._var:return"var";case n._let:return"let";case n._const:return"const";case n._while:return"while";case n._with:return"with";case n._new:return"new";case n._this:return"this";case n._super:return"super";case n._class:return"class";case n._extends:return"extends";case n._export:return"export";case n._import:return"import";case n._yield:return"yield";case n._null:return"null";case n._true:return"true";case n._false:return"false";case n._in:return"in";case n._instanceof:return"instanceof";case n._typeof:return"typeof";case n._void:return"void";case n._delete:return"delete";case n._async:return"async";case n._get:return"get";case n._set:return"set";case n._declare:return"declare";case n._readonly:return"readonly";case n._abstract:return"abstract";case n._static:return"static";case n._public:return"public";case n._private:return"private";case n._protected:return"protected";case n._override:return"override";case n._as:return"as";case n._enum:return"enum";case n._type:return"type";case n._implements:return"implements";default:return""}}var Pe=class{constructor(t,r,s){this.startTokenIndex=t,this.endTokenIndex=r,this.isFunctionScope=s}},Vs=class{constructor(t,r,s,i,a,A,u,h,g,f,m,Q,w){this.potentialArrowAt=t,this.noAnonFunctionType=r,this.inDisallowConditionalTypesContext=s,this.tokensLength=i,this.scopesLength=a,this.pos=A,this.type=u,this.contextualKeyword=h,this.start=g,this.end=f,this.isType=m,this.scopeDepth=Q,this.error=w}},sn=class e{constructor(){e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this),e.prototype.__init6.call(this),e.prototype.__init7.call(this),e.prototype.__init8.call(this),e.prototype.__init9.call(this),e.prototype.__init10.call(this),e.prototype.__init11.call(this),e.prototype.__init12.call(this),e.prototype.__init13.call(this)}__init(){this.potentialArrowAt=-1}__init2(){this.noAnonFunctionType=!1}__init3(){this.inDisallowConditionalTypesContext=!1}__init4(){this.tokens=[]}__init5(){this.scopes=[]}__init6(){this.pos=0}__init7(){this.type=n.eof}__init8(){this.contextualKeyword=l.NONE}__init9(){this.start=0}__init10(){this.end=0}__init11(){this.isType=!1}__init12(){this.scopeDepth=0}__init13(){this.error=null}snapshot(){return new Vs(this.potentialArrowAt,this.noAnonFunctionType,this.inDisallowConditionalTypesContext,this.tokens.length,this.scopes.length,this.pos,this.type,this.contextualKeyword,this.start,this.end,this.isType,this.scopeDepth,this.error)}restoreFromSnapshot(t){this.potentialArrowAt=t.potentialArrowAt,this.noAnonFunctionType=t.noAnonFunctionType,this.inDisallowConditionalTypesContext=t.inDisallowConditionalTypesContext,this.tokens.length=t.tokensLength,this.scopes.length=t.scopesLength,this.pos=t.pos,this.type=t.type,this.contextualKeyword=t.contextualKeyword,this.start=t.start,this.end=t.end,this.isType=t.isType,this.scopeDepth=t.scopeDepth,this.error=t.error}};var p;(function(e){e[e.backSpace=8]="backSpace";let r=10;e[e.lineFeed=r]="lineFeed";let s=9;e[e.tab=s]="tab";let i=13;e[e.carriageReturn=i]="carriageReturn";let a=14;e[e.shiftOut=a]="shiftOut";let A=32;e[e.space=A]="space";let u=33;e[e.exclamationMark=u]="exclamationMark";let h=34;e[e.quotationMark=h]="quotationMark";let g=35;e[e.numberSign=g]="numberSign";let f=36;e[e.dollarSign=f]="dollarSign";let m=37;e[e.percentSign=m]="percentSign";let Q=38;e[e.ampersand=Q]="ampersand";let w=39;e[e.apostrophe=w]="apostrophe";let v=40;e[e.leftParenthesis=v]="leftParenthesis";let x=41;e[e.rightParenthesis=x]="rightParenthesis";let C=42;e[e.asterisk=C]="asterisk";let y=43;e[e.plusSign=y]="plusSign";let D=44;e[e.comma=D]="comma";let M=45;e[e.dash=M]="dash";let R=46;e[e.dot=R]="dot";let b=47;e[e.slash=b]="slash";let q=48;e[e.digit0=q]="digit0";let U=49;e[e.digit1=U]="digit1";let S=50;e[e.digit2=S]="digit2";let te=51;e[e.digit3=te]="digit3";let O=52;e[e.digit4=O]="digit4";let he=53;e[e.digit5=he]="digit5";let oe=54;e[e.digit6=oe]="digit6";let Ne=55;e[e.digit7=Ne]="digit7";let z=56;e[e.digit8=z]="digit8";let Ie=57;e[e.digit9=Ie]="digit9";let Qe=58;e[e.colon=Qe]="colon";let ce=59;e[e.semicolon=ce]="semicolon";let xe=60;e[e.lessThan=xe]="lessThan";let Ce=61;e[e.equalsTo=Ce]="equalsTo";let Oe=62;e[e.greaterThan=Oe]="greaterThan";let ye=63;e[e.questionMark=ye]="questionMark";let Me=64;e[e.atSign=Me]="atSign";let De=65;e[e.uppercaseA=De]="uppercaseA";let E=66;e[e.uppercaseB=E]="uppercaseB";let _=67;e[e.uppercaseC=_]="uppercaseC";let G=68;e[e.uppercaseD=G]="uppercaseD";let F=69;e[e.uppercaseE=F]="uppercaseE";let V=70;e[e.uppercaseF=V]="uppercaseF";let $=71;e[e.uppercaseG=$]="uppercaseG";let ee=72;e[e.uppercaseH=ee]="uppercaseH";let ue=73;e[e.uppercaseI=ue]="uppercaseI";let me=74;e[e.uppercaseJ=me]="uppercaseJ";let we=75;e[e.uppercaseK=we]="uppercaseK";let de=76;e[e.uppercaseL=de]="uppercaseL";let _e=77;e[e.uppercaseM=_e]="uppercaseM";let Fe=78;e[e.uppercaseN=Fe]="uppercaseN";let Xe=79;e[e.uppercaseO=Xe]="uppercaseO";let zt=80;e[e.uppercaseP=zt]="uppercaseP";let Fr=81;e[e.uppercaseQ=Fr]="uppercaseQ";let Pr=82;e[e.uppercaseR=Pr]="uppercaseR";let Ur=83;e[e.uppercaseS=Ur]="uppercaseS";let Hr=84;e[e.uppercaseT=Hr]="uppercaseT";let Or=85;e[e.uppercaseU=Or]="uppercaseU";let Gr=86;e[e.uppercaseV=Gr]="uppercaseV";let Jr=87;e[e.uppercaseW=Jr]="uppercaseW";let jr=88;e[e.uppercaseX=jr]="uppercaseX";let qr=89;e[e.uppercaseY=qr]="uppercaseY";let Yr=90;e[e.uppercaseZ=Yr]="uppercaseZ";let $r=91;e[e.leftSquareBracket=$r]="leftSquareBracket";let Kr=92;e[e.backslash=Kr]="backslash";let Wr=93;e[e.rightSquareBracket=Wr]="rightSquareBracket";let zr=94;e[e.caret=zr]="caret";let Vr=95;e[e.underscore=Vr]="underscore";let Zr=96;e[e.graveAccent=Zr]="graveAccent";let Xr=97;e[e.lowercaseA=Xr]="lowercaseA";let es=98;e[e.lowercaseB=es]="lowercaseB";let ts=99;e[e.lowercaseC=ts]="lowercaseC";let ns=100;e[e.lowercaseD=ns]="lowercaseD";let rs=101;e[e.lowercaseE=rs]="lowercaseE";let ss=102;e[e.lowercaseF=ss]="lowercaseF";let os=103;e[e.lowercaseG=os]="lowercaseG";let is=104;e[e.lowercaseH=is]="lowercaseH";let as=105;e[e.lowercaseI=as]="lowercaseI";let As=106;e[e.lowercaseJ=As]="lowercaseJ";let cs=107;e[e.lowercaseK=cs]="lowercaseK";let ls=108;e[e.lowercaseL=ls]="lowercaseL";let us=109;e[e.lowercaseM=us]="lowercaseM";let ps=110;e[e.lowercaseN=ps]="lowercaseN";let fs=111;e[e.lowercaseO=fs]="lowercaseO";let hs=112;e[e.lowercaseP=hs]="lowercaseP";let gs=113;e[e.lowercaseQ=gs]="lowercaseQ";let ds=114;e[e.lowercaseR=ds]="lowercaseR";let ms=115;e[e.lowercaseS=ms]="lowercaseS";let Es=116;e[e.lowercaseT=Es]="lowercaseT";let Bs=117;e[e.lowercaseU=Bs]="lowercaseU";let Is=118;e[e.lowercaseV=Is]="lowercaseV";let Qs=119;e[e.lowercaseW=Qs]="lowercaseW";let Cs=120;e[e.lowercaseX=Cs]="lowercaseX";let ws=121;e[e.lowercaseY=ws]="lowercaseY";let ks=122;e[e.lowercaseZ=ks]="lowercaseZ";let xs=123;e[e.leftCurlyBrace=xs]="leftCurlyBrace";let ys=124;e[e.verticalBar=ys]="verticalBar";let vs=125;e[e.rightCurlyBrace=vs]="rightCurlyBrace";let Ds=126;e[e.tilde=Ds]="tilde";let _s=160;e[e.nonBreakingSpace=_s]="nonBreakingSpace";let bs=5760;e[e.oghamSpaceMark=bs]="oghamSpaceMark";let Ss=8232;e[e.lineSeparator=Ss]="lineSeparator";let Ts=8233;e[e.paragraphSeparator=Ts]="paragraphSeparator"})(p||(p={}));var Ft,W,Z,o,k,Aa;function vt(){return Aa++}function ca(e){if("pos"in e){let t=cl(e.pos);e.message+=` (${t.line}:${t.column})`,e.loc=t}return e}var Zs=class{constructor(t,r){this.line=t,this.column=r}};function cl(e){let t=1,r=1;for(let s=0;s<e;s++)k.charCodeAt(s)===p.lineFeed?(t++,r=1):r++;return new Zs(t,r)}function la(e,t,r,s){k=e,o=new sn,Aa=1,Ft=t,W=r,Z=s}function T(e){return o.contextualKeyword===e}function Pt(e){let t=At();return t.type===n.name&&t.contextualKeyword===e}function ge(e){return o.contextualKeyword===e&&d(n.name)}function le(e){ge(e)||H()}function Se(){return c(n.eof)||c(n.braceR)||ve()}function ve(){let e=o.tokens[o.tokens.length-1],t=e?e.end:0;for(let r=t;r<o.start;r++){let s=k.charCodeAt(r);if(s===p.lineFeed||s===p.carriageReturn||s===8232||s===8233)return!0}return!1}function zn(){let e=on();for(let t=o.end;t<e;t++){let r=k.charCodeAt(t);if(r===p.lineFeed||r===p.carriageReturn||r===8232||r===8233)return!0}return!1}function $e(){return d(n.semi)||Se()}function ie(){$e()||H('Unexpected token, expected ";"')}function B(e){d(e)||H(`Unexpected token, expected "${zs(e)}"`)}function H(e="Unexpected token",t=o.start){if(o.error)return;let r=new SyntaxError(e);r.pos=t,o.error=r,o.pos=k.length,J(n.eof)}var Xs=[9,11,12,p.space,p.nonBreakingSpace,p.oghamSpaceMark,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8239,8287,12288,65279],eo=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,to=new Uint8Array(65536);for(let e of Xs)to[e]=1;function ll(e){if(e<48)return e===36;if(e<58)return!0;if(e<65)return!1;if(e<91)return!0;if(e<97)return e===95;if(e<123)return!0;if(e<128)return!1;throw new Error("Should not be called with non-ASCII char code.")}var Re=new Uint8Array(65536);for(let e=0;e<128;e++)Re[e]=ll(e)?1:0;for(let e=128;e<65536;e++)Re[e]=1;for(let e of Xs)Re[e]=0;Re[8232]=0;Re[8233]=0;var ct=Re.slice();for(let e=p.digit0;e<=p.digit9;e++)ct[e]=0;var no=new Int32Array([-1,27,783,918,1755,2376,2862,3483,-1,3699,-1,4617,4752,4833,5130,5508,5940,-1,6480,6939,7749,8181,8451,8613,-1,8829,-1,-1,-1,54,243,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,432,-1,-1,-1,675,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,81,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,108,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,135,-1,-1,-1,-1,-1,-1,-1,-1,-1,162,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,189,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,216,-1,-1,-1,-1,-1,-1,l._abstract<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,270,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,297,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,324,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,351,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,378,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,405,-1,-1,-1,-1,-1,-1,-1,-1,l._accessor<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._as<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,459,-1,-1,-1,-1,-1,594,-1,-1,-1,-1,-1,-1,486,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,513,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,540,-1,-1,-1,-1,-1,-1,l._assert<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,567,-1,-1,-1,-1,-1,-1,-1,l._asserts<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,621,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,648,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._async<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,702,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,729,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,756,-1,-1,-1,-1,-1,-1,l._await<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,810,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,837,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,864,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,891,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._break<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,945,-1,-1,-1,-1,-1,-1,1107,-1,-1,-1,1242,-1,-1,1350,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,972,1026,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,999,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._case<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1053,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1080,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._catch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1134,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1161,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1188,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1215,-1,-1,-1,-1,-1,-1,-1,l._checks<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1269,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1296,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1323,-1,-1,-1,-1,-1,-1,-1,(n._class<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1377,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1404,1620,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1431,-1,-1,-1,-1,-1,-1,(n._const<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1458,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1485,-1,-1,-1,-1,-1,-1,-1,-1,1512,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1539,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1566,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1593,-1,-1,-1,-1,-1,-1,-1,-1,l._constructor<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1647,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1674,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1701,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1728,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._continue<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1782,-1,-1,-1,-1,-1,-1,-1,-1,-1,2349,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1809,1971,-1,-1,2106,-1,-1,-1,-1,-1,2241,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1836,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1863,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1890,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1917,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1944,-1,-1,-1,-1,-1,-1,-1,-1,(n._debugger<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1998,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2025,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2052,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2079,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._declare<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2133,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2160,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2187,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2214,-1,-1,-1,-1,-1,-1,(n._default<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2268,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2295,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2322,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._delete<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._do<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2403,-1,2484,-1,-1,-1,-1,-1,-1,-1,-1,-1,2565,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2430,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2457,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._else<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2511,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2538,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._enum<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2592,-1,-1,-1,2727,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2619,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2646,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2673,-1,-1,-1,-1,-1,-1,(n._export<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2700,-1,-1,-1,-1,-1,-1,-1,l._exports<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2754,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2781,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2808,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2835,-1,-1,-1,-1,-1,-1,-1,(n._extends<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2889,-1,-1,-1,-1,-1,-1,-1,2997,-1,-1,-1,-1,-1,3159,-1,-1,3213,-1,-1,3294,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2916,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2943,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2970,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._false<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3024,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3051,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3078,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3105,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3132,-1,(n._finally<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3186,-1,-1,-1,-1,-1,-1,-1,-1,(n._for<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3240,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3267,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._from<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3321,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3348,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3375,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3402,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3429,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3456,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._function<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3510,-1,-1,-1,-1,-1,-1,3564,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3537,-1,-1,-1,-1,-1,-1,l._get<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3591,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3618,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3645,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3672,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._global<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3726,-1,-1,-1,-1,-1,-1,3753,4077,-1,-1,-1,-1,4590,-1,-1,-1,-1,-1,-1,-1,(n._if<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3780,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3807,-1,-1,3996,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3834,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3861,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3888,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3915,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3942,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3969,-1,-1,-1,-1,-1,-1,-1,l._implements<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4023,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4050,-1,-1,-1,-1,-1,-1,(n._import<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._in<<1)+1,-1,-1,-1,-1,-1,4104,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4185,4401,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4131,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4158,-1,-1,-1,-1,-1,-1,-1,-1,l._infer<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4212,-1,-1,-1,-1,-1,-1,-1,4239,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4266,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4293,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4320,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4347,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4374,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._instanceof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4428,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4455,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4482,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4509,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4536,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4563,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._interface<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._is<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4644,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4671,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4698,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4725,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._keyof<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4779,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4806,-1,-1,-1,-1,-1,-1,(n._let<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4860,-1,-1,-1,-1,-1,4995,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4887,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4914,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4941,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4968,-1,-1,-1,-1,-1,-1,-1,l._mixins<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5022,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5049,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5076,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5103,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._module<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5157,-1,-1,-1,5373,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5427,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5184,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5211,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5238,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5265,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5292,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5319,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5346,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._namespace<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5400,-1,-1,-1,(n._new<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5454,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5481,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._null<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5535,-1,-1,-1,-1,-1,-1,-1,-1,-1,5562,-1,-1,-1,-1,5697,5751,-1,-1,-1,-1,l._of<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5589,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5616,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5643,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5670,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._opaque<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5724,-1,-1,-1,-1,-1,-1,l._out<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5778,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5805,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5832,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5859,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5886,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5913,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._override<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5967,-1,-1,6345,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5994,-1,-1,-1,-1,-1,6129,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6021,-1,-1,-1,-1,-1,6048,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6075,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6102,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._private<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6156,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6183,-1,-1,-1,-1,-1,-1,-1,-1,-1,6318,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6210,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6237,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6264,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6291,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._protected<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._proto<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6372,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6399,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6426,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6453,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._public<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6507,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6534,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6696,-1,-1,6831,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6561,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6588,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6615,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6642,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6669,-1,l._readonly<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6723,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6750,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6777,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6804,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._require<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6858,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6885,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6912,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._return<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6966,-1,-1,-1,7182,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7236,7371,-1,7479,-1,7614,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,6993,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7020,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7047,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7074,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7101,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7128,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7155,-1,-1,-1,-1,-1,-1,-1,l._satisfies<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7209,-1,-1,-1,-1,-1,-1,l._set<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7263,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7290,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7317,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7344,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._static<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7398,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7425,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7452,-1,-1,-1,-1,-1,-1,-1,-1,(n._super<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7506,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7533,-1,-1,-1,-1,-1,-1,-1,-1,-1,7560,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7587,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._switch<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7641,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7668,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7695,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7722,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._symbol<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7776,-1,-1,-1,-1,-1,-1,-1,-1,-1,7938,-1,-1,-1,-1,-1,-1,8046,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7803,-1,-1,-1,-1,-1,-1,-1,-1,7857,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7830,-1,-1,-1,-1,-1,-1,-1,(n._this<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7884,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7911,-1,-1,-1,(n._throw<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7965,-1,-1,-1,8019,-1,-1,-1,-1,-1,-1,7992,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._true<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._try<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8073,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8100,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._type<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8127,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8154,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._typeof<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8208,-1,-1,-1,-1,8343,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8235,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8262,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8289,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8316,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._unique<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8370,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8397,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8424,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,l._using<<1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8478,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8532,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8505,-1,-1,-1,-1,-1,-1,-1,-1,(n._var<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8559,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8586,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._void<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8640,8748,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8667,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8694,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8721,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._while<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8775,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8802,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._with<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8856,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8883,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8910,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8937,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,(n._yield<<1)+1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);function ro(){let e=0,t=0,r=o.pos;for(;r<k.length&&(t=k.charCodeAt(r),!(t<p.lowercaseA||t>p.lowercaseZ));){let i=no[e+(t-p.lowercaseA)+1];if(i===-1)break;e=i,r++}let s=no[e];if(s>-1&&!Re[t]){o.pos=r,s&1?J(s>>>1):J(n.name,s>>>1);return}for(;r<k.length;){let i=k.charCodeAt(r);if(Re[i])r++;else if(i===p.backslash){if(r+=2,k.charCodeAt(r)===p.leftCurlyBrace){for(;r<k.length&&k.charCodeAt(r)!==p.rightCurlyBrace;)r++;r++}}else if(i===p.atSign&&k.charCodeAt(r+1)===p.atSign)r+=2;else break}o.pos=r,J(n.name)}var N;(function(e){e[e.Access=0]="Access";let r=1;e[e.ExportAccess=r]="ExportAccess";let s=r+1;e[e.TopLevelDeclaration=s]="TopLevelDeclaration";let i=s+1;e[e.FunctionScopedDeclaration=i]="FunctionScopedDeclaration";let a=i+1;e[e.BlockScopedDeclaration=a]="BlockScopedDeclaration";let A=a+1;e[e.ObjectShorthandTopLevelDeclaration=A]="ObjectShorthandTopLevelDeclaration";let u=A+1;e[e.ObjectShorthandFunctionScopedDeclaration=u]="ObjectShorthandFunctionScopedDeclaration";let h=u+1;e[e.ObjectShorthandBlockScopedDeclaration=h]="ObjectShorthandBlockScopedDeclaration";let g=h+1;e[e.ObjectShorthand=g]="ObjectShorthand";let f=g+1;e[e.ImportDeclaration=f]="ImportDeclaration";let m=f+1;e[e.ObjectKey=m]="ObjectKey";let Q=m+1;e[e.ImportAccess=Q]="ImportAccess"})(N||(N={}));var je;(function(e){e[e.NoChildren=0]="NoChildren";let r=1;e[e.OneChild=r]="OneChild";let s=r+1;e[e.StaticChildren=s]="StaticChildren";let i=s+1;e[e.KeyAfterPropSpread=i]="KeyAfterPropSpread"})(je||(je={}));function Vn(e){let t=e.identifierRole;return t===N.TopLevelDeclaration||t===N.FunctionScopedDeclaration||t===N.BlockScopedDeclaration||t===N.ObjectShorthandTopLevelDeclaration||t===N.ObjectShorthandFunctionScopedDeclaration||t===N.ObjectShorthandBlockScopedDeclaration}function ua(e){let t=e.identifierRole;return t===N.FunctionScopedDeclaration||t===N.BlockScopedDeclaration||t===N.ObjectShorthandFunctionScopedDeclaration||t===N.ObjectShorthandBlockScopedDeclaration}function Zn(e){let t=e.identifierRole;return t===N.TopLevelDeclaration||t===N.ObjectShorthandTopLevelDeclaration||t===N.ImportDeclaration}function pa(e){let t=e.identifierRole;return t===N.TopLevelDeclaration||t===N.BlockScopedDeclaration||t===N.ObjectShorthandTopLevelDeclaration||t===N.ObjectShorthandBlockScopedDeclaration}function fa(e){let t=e.identifierRole;return t===N.FunctionScopedDeclaration||t===N.ObjectShorthandFunctionScopedDeclaration}function ha(e){return e.identifierRole===N.ObjectShorthandTopLevelDeclaration||e.identifierRole===N.ObjectShorthandBlockScopedDeclaration||e.identifierRole===N.ObjectShorthandFunctionScopedDeclaration}var Dt=class{constructor(){this.type=o.type,this.contextualKeyword=o.contextualKeyword,this.start=o.start,this.end=o.end,this.scopeDepth=o.scopeDepth,this.isType=o.isType,this.identifierRole=null,this.jsxRole=null,this.shadowsGlobal=!1,this.isAsyncOperation=!1,this.contextId=null,this.rhsEndIndex=null,this.isExpression=!1,this.numNullishCoalesceStarts=0,this.numNullishCoalesceEnds=0,this.isOptionalChainStart=!1,this.isOptionalChainEnd=!1,this.subscriptStartIndex=null,this.nullishStartIndex=null}};function I(){o.tokens.push(new Dt),Ao()}function et(){o.tokens.push(new Dt),o.start=o.pos,xl()}function ga(){o.type===n.assign&&--o.pos,Cl()}function Y(e){for(let r=o.tokens.length-e;r<o.tokens.length;r++)o.tokens[r].isType=!0;let t=o.isType;return o.isType=!0,t}function j(e){o.isType=e}function d(e){return c(e)?(I(),!0):!1}function Xn(e){let t=o.isType;o.isType=!0,d(e),o.isType=t}function c(e){return o.type===e}function ae(){let e=o.snapshot();I();let t=o.type;return o.restoreFromSnapshot(e),t}var oo=class{constructor(t,r){this.type=t,this.contextualKeyword=r}};function At(){let e=o.snapshot();I();let t=o.type,r=o.contextualKeyword;return o.restoreFromSnapshot(e),new oo(t,r)}function on(){return io(o.pos)}function io(e){eo.lastIndex=e;let t=eo.exec(k);return e+t[0].length}function ao(){return k.charCodeAt(on())}function Ao(){if(lo(),o.start=o.pos,o.pos>=k.length){let e=o.tokens;e.length>=2&&e[e.length-1].start>=k.length&&e[e.length-2].start>=k.length&&H("Unexpectedly reached the end of input."),J(n.eof);return}ul(k.charCodeAt(o.pos))}function ul(e){ct[e]||e===p.backslash||e===p.atSign&&k.charCodeAt(o.pos+1)===p.atSign?ro():uo(e)}function pl(){for(;k.charCodeAt(o.pos)!==p.asterisk||k.charCodeAt(o.pos+1)!==p.slash;)if(o.pos++,o.pos>k.length){H("Unterminated comment",o.pos-2);return}o.pos+=2}function co(e){let t=k.charCodeAt(o.pos+=e);if(o.pos<k.length)for(;t!==p.lineFeed&&t!==p.carriageReturn&&t!==p.lineSeparator&&t!==p.paragraphSeparator&&++o.pos<k.length;)t=k.charCodeAt(o.pos)}function lo(){for(;o.pos<k.length;){let e=k.charCodeAt(o.pos);switch(e){case p.carriageReturn:k.charCodeAt(o.pos+1)===p.lineFeed&&++o.pos;case p.lineFeed:case p.lineSeparator:case p.paragraphSeparator:++o.pos;break;case p.slash:switch(k.charCodeAt(o.pos+1)){case p.asterisk:o.pos+=2,pl();break;case p.slash:co(2);break;default:return}break;default:if(to[e])++o.pos;else return}}}function J(e,t=l.NONE){o.end=o.pos,o.type=e,o.contextualKeyword=t}function fl(){let e=k.charCodeAt(o.pos+1);if(e>=p.digit0&&e<=p.digit9){ma(!0);return}e===p.dot&&k.charCodeAt(o.pos+2)===p.dot?(o.pos+=3,J(n.ellipsis)):(++o.pos,J(n.dot))}function hl(){k.charCodeAt(o.pos+1)===p.equalsTo?ne(n.assign,2):ne(n.slash,1)}function gl(e){let t=e===p.asterisk?n.star:n.modulo,r=1,s=k.charCodeAt(o.pos+1);e===p.asterisk&&s===p.asterisk&&(r++,s=k.charCodeAt(o.pos+2),t=n.exponent),s===p.equalsTo&&k.charCodeAt(o.pos+2)!==p.greaterThan&&(r++,t=n.assign),ne(t,r)}function dl(e){let t=k.charCodeAt(o.pos+1);if(t===e){k.charCodeAt(o.pos+2)===p.equalsTo?ne(n.assign,3):ne(e===p.verticalBar?n.logicalOR:n.logicalAND,2);return}if(e===p.verticalBar){if(t===p.greaterThan){ne(n.pipeline,2);return}else if(t===p.rightCurlyBrace&&Z){ne(n.braceBarR,2);return}}if(t===p.equalsTo){ne(n.assign,2);return}ne(e===p.verticalBar?n.bitwiseOR:n.bitwiseAND,1)}function ml(){k.charCodeAt(o.pos+1)===p.equalsTo?ne(n.assign,2):ne(n.bitwiseXOR,1)}function El(e){let t=k.charCodeAt(o.pos+1);if(t===e){ne(n.preIncDec,2);return}t===p.equalsTo?ne(n.assign,2):e===p.plusSign?ne(n.plus,1):ne(n.minus,1)}function Bl(){let e=k.charCodeAt(o.pos+1);if(e===p.lessThan){if(k.charCodeAt(o.pos+2)===p.equalsTo){ne(n.assign,3);return}o.isType?ne(n.lessThan,1):ne(n.bitShiftL,2);return}e===p.equalsTo?ne(n.relationalOrEqual,2):ne(n.lessThan,1)}function da(){if(o.isType){ne(n.greaterThan,1);return}let e=k.charCodeAt(o.pos+1);if(e===p.greaterThan){let t=k.charCodeAt(o.pos+2)===p.greaterThan?3:2;if(k.charCodeAt(o.pos+t)===p.equalsTo){ne(n.assign,t+1);return}ne(n.bitShiftR,t);return}e===p.equalsTo?ne(n.relationalOrEqual,2):ne(n.greaterThan,1)}function er(){o.type===n.greaterThan&&(o.pos-=1,da())}function Il(e){let t=k.charCodeAt(o.pos+1);if(t===p.equalsTo){ne(n.equality,k.charCodeAt(o.pos+2)===p.equalsTo?3:2);return}if(e===p.equalsTo&&t===p.greaterThan){o.pos+=2,J(n.arrow);return}ne(e===p.equalsTo?n.eq:n.bang,1)}function Ql(){let e=k.charCodeAt(o.pos+1),t=k.charCodeAt(o.pos+2);e===p.questionMark&&!(Z&&o.isType)?t===p.equalsTo?ne(n.assign,3):ne(n.nullishCoalescing,2):e===p.dot&&!(t>=p.digit0&&t<=p.digit9)?(o.pos+=2,J(n.questionDot)):(++o.pos,J(n.question))}function uo(e){switch(e){case p.numberSign:++o.pos,J(n.hash);return;case p.dot:fl();return;case p.leftParenthesis:++o.pos,J(n.parenL);return;case p.rightParenthesis:++o.pos,J(n.parenR);return;case p.semicolon:++o.pos,J(n.semi);return;case p.comma:++o.pos,J(n.comma);return;case p.leftSquareBracket:++o.pos,J(n.bracketL);return;case p.rightSquareBracket:++o.pos,J(n.bracketR);return;case p.leftCurlyBrace:Z&&k.charCodeAt(o.pos+1)===p.verticalBar?ne(n.braceBarL,2):(++o.pos,J(n.braceL));return;case p.rightCurlyBrace:++o.pos,J(n.braceR);return;case p.colon:k.charCodeAt(o.pos+1)===p.colon?ne(n.doubleColon,2):(++o.pos,J(n.colon));return;case p.questionMark:Ql();return;case p.atSign:++o.pos,J(n.at);return;case p.graveAccent:++o.pos,J(n.backQuote);return;case p.digit0:{let t=k.charCodeAt(o.pos+1);if(t===p.lowercaseX||t===p.uppercaseX||t===p.lowercaseO||t===p.uppercaseO||t===p.lowercaseB||t===p.uppercaseB){wl();return}}case p.digit1:case p.digit2:case p.digit3:case p.digit4:case p.digit5:case p.digit6:case p.digit7:case p.digit8:case p.digit9:ma(!1);return;case p.quotationMark:case p.apostrophe:kl(e);return;case p.slash:hl();return;case p.percentSign:case p.asterisk:gl(e);return;case p.verticalBar:case p.ampersand:dl(e);return;case p.caret:ml();return;case p.plusSign:case p.dash:El(e);return;case p.lessThan:Bl();return;case p.greaterThan:da();return;case p.equalsTo:case p.exclamationMark:Il(e);return;case p.tilde:ne(n.tilde,1);return;default:break}H(`Unexpected character '${String.fromCharCode(e)}'`,o.pos)}function ne(e,t){o.pos+=t,J(e)}function Cl(){let e=o.pos,t=!1,r=!1;for(;;){if(o.pos>=k.length){H("Unterminated regular expression",e);return}let s=k.charCodeAt(o.pos);if(t)t=!1;else{if(s===p.leftSquareBracket)r=!0;else if(s===p.rightSquareBracket&&r)r=!1;else if(s===p.slash&&!r)break;t=s===p.backslash}++o.pos}++o.pos,yl(),J(n.regexp)}function so(){for(;;){let e=k.charCodeAt(o.pos);if(e>=p.digit0&&e<=p.digit9||e===p.underscore)o.pos++;else break}}function wl(){for(o.pos+=2;;){let t=k.charCodeAt(o.pos);if(t>=p.digit0&&t<=p.digit9||t>=p.lowercaseA&&t<=p.lowercaseF||t>=p.uppercaseA&&t<=p.uppercaseF||t===p.underscore)o.pos++;else break}k.charCodeAt(o.pos)===p.lowercaseN?(++o.pos,J(n.bigint)):J(n.num)}function ma(e){let t=!1,r=!1;e||so();let s=k.charCodeAt(o.pos);if(s===p.dot&&(++o.pos,so(),s=k.charCodeAt(o.pos)),(s===p.uppercaseE||s===p.lowercaseE)&&(s=k.charCodeAt(++o.pos),(s===p.plusSign||s===p.dash)&&++o.pos,so(),s=k.charCodeAt(o.pos)),s===p.lowercaseN?(++o.pos,t=!0):s===p.lowercaseM&&(++o.pos,r=!0),t){J(n.bigint);return}if(r){J(n.decimal);return}J(n.num)}function kl(e){for(o.pos++;;){if(o.pos>=k.length){H("Unterminated string constant");return}let t=k.charCodeAt(o.pos);if(t===p.backslash)o.pos++;else if(t===e)break;o.pos++}o.pos++,J(n.string)}function xl(){for(;;){if(o.pos>=k.length){H("Unterminated template");return}let e=k.charCodeAt(o.pos);if(e===p.graveAccent||e===p.dollarSign&&k.charCodeAt(o.pos+1)===p.leftCurlyBrace){if(o.pos===o.start&&c(n.template))if(e===p.dollarSign){o.pos+=2,J(n.dollarBraceL);return}else{++o.pos,J(n.backQuote);return}J(n.template);return}e===p.backslash&&o.pos++,o.pos++}}function yl(){for(;o.pos<k.length;){let e=k.charCodeAt(o.pos);if(Re[e])o.pos++;else if(e===p.backslash){if(o.pos+=2,k.charCodeAt(o.pos)===p.leftCurlyBrace){for(;o.pos<k.length&&k.charCodeAt(o.pos)!==p.rightCurlyBrace;)o.pos++;o.pos++}}else break}}function tt(e,t=e.currentIndex()){let r=t+1;if(tr(e,r)){let s=e.identifierNameAtIndex(t);return{isType:!1,leftName:s,rightName:s,endIndex:r}}if(r++,tr(e,r))return{isType:!0,leftName:null,rightName:null,endIndex:r};if(r++,tr(e,r))return{isType:!1,leftName:e.identifierNameAtIndex(t),rightName:e.identifierNameAtIndex(t+2),endIndex:r};if(r++,tr(e,r))return{isType:!0,leftName:null,rightName:null,endIndex:r};throw new Error(`Unexpected import/export specifier at ${t}`)}function tr(e,t){let r=e.tokens[t];return r.type===n.braceR||r.type===n.comma}var Ea=new Map([["quot",'"'],["amp","&"],["apos","'"],["lt","<"],["gt",">"],["nbsp","\xA0"],["iexcl","\xA1"],["cent","\xA2"],["pound","\xA3"],["curren","\xA4"],["yen","\xA5"],["brvbar","\xA6"],["sect","\xA7"],["uml","\xA8"],["copy","\xA9"],["ordf","\xAA"],["laquo","\xAB"],["not","\xAC"],["shy","\xAD"],["reg","\xAE"],["macr","\xAF"],["deg","\xB0"],["plusmn","\xB1"],["sup2","\xB2"],["sup3","\xB3"],["acute","\xB4"],["micro","\xB5"],["para","\xB6"],["middot","\xB7"],["cedil","\xB8"],["sup1","\xB9"],["ordm","\xBA"],["raquo","\xBB"],["frac14","\xBC"],["frac12","\xBD"],["frac34","\xBE"],["iquest","\xBF"],["Agrave","\xC0"],["Aacute","\xC1"],["Acirc","\xC2"],["Atilde","\xC3"],["Auml","\xC4"],["Aring","\xC5"],["AElig","\xC6"],["Ccedil","\xC7"],["Egrave","\xC8"],["Eacute","\xC9"],["Ecirc","\xCA"],["Euml","\xCB"],["Igrave","\xCC"],["Iacute","\xCD"],["Icirc","\xCE"],["Iuml","\xCF"],["ETH","\xD0"],["Ntilde","\xD1"],["Ograve","\xD2"],["Oacute","\xD3"],["Ocirc","\xD4"],["Otilde","\xD5"],["Ouml","\xD6"],["times","\xD7"],["Oslash","\xD8"],["Ugrave","\xD9"],["Uacute","\xDA"],["Ucirc","\xDB"],["Uuml","\xDC"],["Yacute","\xDD"],["THORN","\xDE"],["szlig","\xDF"],["agrave","\xE0"],["aacute","\xE1"],["acirc","\xE2"],["atilde","\xE3"],["auml","\xE4"],["aring","\xE5"],["aelig","\xE6"],["ccedil","\xE7"],["egrave","\xE8"],["eacute","\xE9"],["ecirc","\xEA"],["euml","\xEB"],["igrave","\xEC"],["iacute","\xED"],["icirc","\xEE"],["iuml","\xEF"],["eth","\xF0"],["ntilde","\xF1"],["ograve","\xF2"],["oacute","\xF3"],["ocirc","\xF4"],["otilde","\xF5"],["ouml","\xF6"],["divide","\xF7"],["oslash","\xF8"],["ugrave","\xF9"],["uacute","\xFA"],["ucirc","\xFB"],["uuml","\xFC"],["yacute","\xFD"],["thorn","\xFE"],["yuml","\xFF"],["OElig","\u0152"],["oelig","\u0153"],["Scaron","\u0160"],["scaron","\u0161"],["Yuml","\u0178"],["fnof","\u0192"],["circ","\u02C6"],["tilde","\u02DC"],["Alpha","\u0391"],["Beta","\u0392"],["Gamma","\u0393"],["Delta","\u0394"],["Epsilon","\u0395"],["Zeta","\u0396"],["Eta","\u0397"],["Theta","\u0398"],["Iota","\u0399"],["Kappa","\u039A"],["Lambda","\u039B"],["Mu","\u039C"],["Nu","\u039D"],["Xi","\u039E"],["Omicron","\u039F"],["Pi","\u03A0"],["Rho","\u03A1"],["Sigma","\u03A3"],["Tau","\u03A4"],["Upsilon","\u03A5"],["Phi","\u03A6"],["Chi","\u03A7"],["Psi","\u03A8"],["Omega","\u03A9"],["alpha","\u03B1"],["beta","\u03B2"],["gamma","\u03B3"],["delta","\u03B4"],["epsilon","\u03B5"],["zeta","\u03B6"],["eta","\u03B7"],["theta","\u03B8"],["iota","\u03B9"],["kappa","\u03BA"],["lambda","\u03BB"],["mu","\u03BC"],["nu","\u03BD"],["xi","\u03BE"],["omicron","\u03BF"],["pi","\u03C0"],["rho","\u03C1"],["sigmaf","\u03C2"],["sigma","\u03C3"],["tau","\u03C4"],["upsilon","\u03C5"],["phi","\u03C6"],["chi","\u03C7"],["psi","\u03C8"],["omega","\u03C9"],["thetasym","\u03D1"],["upsih","\u03D2"],["piv","\u03D6"],["ensp","\u2002"],["emsp","\u2003"],["thinsp","\u2009"],["zwnj","\u200C"],["zwj","\u200D"],["lrm","\u200E"],["rlm","\u200F"],["ndash","\u2013"],["mdash","\u2014"],["lsquo","\u2018"],["rsquo","\u2019"],["sbquo","\u201A"],["ldquo","\u201C"],["rdquo","\u201D"],["bdquo","\u201E"],["dagger","\u2020"],["Dagger","\u2021"],["bull","\u2022"],["hellip","\u2026"],["permil","\u2030"],["prime","\u2032"],["Prime","\u2033"],["lsaquo","\u2039"],["rsaquo","\u203A"],["oline","\u203E"],["frasl","\u2044"],["euro","\u20AC"],["image","\u2111"],["weierp","\u2118"],["real","\u211C"],["trade","\u2122"],["alefsym","\u2135"],["larr","\u2190"],["uarr","\u2191"],["rarr","\u2192"],["darr","\u2193"],["harr","\u2194"],["crarr","\u21B5"],["lArr","\u21D0"],["uArr","\u21D1"],["rArr","\u21D2"],["dArr","\u21D3"],["hArr","\u21D4"],["forall","\u2200"],["part","\u2202"],["exist","\u2203"],["empty","\u2205"],["nabla","\u2207"],["isin","\u2208"],["notin","\u2209"],["ni","\u220B"],["prod","\u220F"],["sum","\u2211"],["minus","\u2212"],["lowast","\u2217"],["radic","\u221A"],["prop","\u221D"],["infin","\u221E"],["ang","\u2220"],["and","\u2227"],["or","\u2228"],["cap","\u2229"],["cup","\u222A"],["int","\u222B"],["there4","\u2234"],["sim","\u223C"],["cong","\u2245"],["asymp","\u2248"],["ne","\u2260"],["equiv","\u2261"],["le","\u2264"],["ge","\u2265"],["sub","\u2282"],["sup","\u2283"],["nsub","\u2284"],["sube","\u2286"],["supe","\u2287"],["oplus","\u2295"],["otimes","\u2297"],["perp","\u22A5"],["sdot","\u22C5"],["lceil","\u2308"],["rceil","\u2309"],["lfloor","\u230A"],["rfloor","\u230B"],["lang","\u2329"],["rang","\u232A"],["loz","\u25CA"],["spades","\u2660"],["clubs","\u2663"],["hearts","\u2665"],["diams","\u2666"]]);function an(e){let[t,r]=Ba(e.jsxPragma||"React.createElement"),[s,i]=Ba(e.jsxFragmentPragma||"React.Fragment");return{base:t,suffix:r,fragmentBase:s,fragmentSuffix:i}}function Ba(e){let t=e.indexOf(".");return t===-1&&(t=e.length),[e.slice(0,t),e.slice(t)]}var pe=class{getPrefixCode(){return""}getHoistedCode(){return""}getSuffixCode(){return""}};var An=class e extends pe{__init(){this.lastLineNumber=1}__init2(){this.lastIndex=0}__init3(){this.filenameVarName=null}__init4(){this.esmAutomaticImportNameResolutions={}}__init5(){this.cjsAutomaticModuleNameResolutions={}}constructor(t,r,s,i,a){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.nameManager=i,this.options=a,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this),this.jsxPragmaInfo=an(a),this.isAutomaticRuntime=a.jsxRuntime==="automatic",this.jsxImportSource=a.jsxImportSource||"react"}process(){return this.tokens.matches1(n.jsxTagStart)?(this.processJSXTag(),!0):!1}getPrefixCode(){let t="";if(this.filenameVarName&&(t+=`const ${this.filenameVarName} = ${JSON.stringify(this.options.filePath||"")};`),this.isAutomaticRuntime)if(this.importProcessor)for(let[r,s]of Object.entries(this.cjsAutomaticModuleNameResolutions))t+=`var ${s} = require("${r}");`;else{let{createElement:r,...s}=this.esmAutomaticImportNameResolutions;r&&(t+=`import {createElement as ${r}} from "${this.jsxImportSource}";`);let i=Object.entries(s).map(([a,A])=>`${a} as ${A}`).join(", ");if(i){let a=this.jsxImportSource+(this.options.production?"/jsx-runtime":"/jsx-dev-runtime");t+=`import {${i}} from "${a}";`}}return t}processJSXTag(){let{jsxRole:t,start:r}=this.tokens.currentToken(),s=this.options.production?null:this.getElementLocationCode(r);this.isAutomaticRuntime&&t!==je.KeyAfterPropSpread?this.transformTagToJSXFunc(s,t):this.transformTagToCreateElement(s)}getElementLocationCode(t){return`lineNumber: ${this.getLineNumberForIndex(t)}`}getLineNumberForIndex(t){let r=this.tokens.code;for(;this.lastIndex<t&&this.lastIndex<r.length;)r[this.lastIndex]===`
`&&this.lastLineNumber++,this.lastIndex++;return this.lastLineNumber}transformTagToJSXFunc(t,r){let s=r===je.StaticChildren;this.tokens.replaceToken(this.getJSXFuncInvocationCode(s));let i=null;if(this.tokens.matches1(n.jsxTagEnd))this.tokens.replaceToken(`${this.getFragmentCode()}, {`),this.processAutomaticChildrenAndEndProps(r);else{if(this.processTagIntro(),this.tokens.appendCode(", {"),i=this.processProps(!0),this.tokens.matches2(n.slash,n.jsxTagEnd))this.tokens.appendCode("}");else if(this.tokens.matches1(n.jsxTagEnd))this.tokens.removeToken(),this.processAutomaticChildrenAndEndProps(r);else throw new Error("Expected either /> or > at the end of the tag.");i&&this.tokens.appendCode(`, ${i}`)}for(this.options.production||(i===null&&this.tokens.appendCode(", void 0"),this.tokens.appendCode(`, ${s}, ${this.getDevSource(t)}, this`)),this.tokens.removeInitialToken();!this.tokens.matches1(n.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(")")}transformTagToCreateElement(t){if(this.tokens.replaceToken(this.getCreateElementInvocationCode()),this.tokens.matches1(n.jsxTagEnd))this.tokens.replaceToken(`${this.getFragmentCode()}, null`),this.processChildren(!0);else if(this.processTagIntro(),this.processPropsObjectWithDevInfo(t),!this.tokens.matches2(n.slash,n.jsxTagEnd))if(this.tokens.matches1(n.jsxTagEnd))this.tokens.removeToken(),this.processChildren(!0);else throw new Error("Expected either /> or > at the end of the tag.");for(this.tokens.removeInitialToken();!this.tokens.matches1(n.jsxTagEnd);)this.tokens.removeToken();this.tokens.replaceToken(")")}getJSXFuncInvocationCode(t){return this.options.production?t?this.claimAutoImportedFuncInvocation("jsxs","/jsx-runtime"):this.claimAutoImportedFuncInvocation("jsx","/jsx-runtime"):this.claimAutoImportedFuncInvocation("jsxDEV","/jsx-dev-runtime")}getCreateElementInvocationCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedFuncInvocation("createElement","");{let{jsxPragmaInfo:t}=this;return`${this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.base)||t.base}${t.suffix}(`}}getFragmentCode(){if(this.isAutomaticRuntime)return this.claimAutoImportedName("Fragment",this.options.production?"/jsx-runtime":"/jsx-dev-runtime");{let{jsxPragmaInfo:t}=this;return(this.importProcessor&&this.importProcessor.getIdentifierReplacement(t.fragmentBase)||t.fragmentBase)+t.fragmentSuffix}}claimAutoImportedFuncInvocation(t,r){let s=this.claimAutoImportedName(t,r);return this.importProcessor?`${s}.call(void 0, `:`${s}(`}claimAutoImportedName(t,r){if(this.importProcessor){let s=this.jsxImportSource+r;return this.cjsAutomaticModuleNameResolutions[s]||(this.cjsAutomaticModuleNameResolutions[s]=this.importProcessor.getFreeIdentifierForPath(s)),`${this.cjsAutomaticModuleNameResolutions[s]}.${t}`}else return this.esmAutomaticImportNameResolutions[t]||(this.esmAutomaticImportNameResolutions[t]=this.nameManager.claimFreeName(`_${t}`)),this.esmAutomaticImportNameResolutions[t]}processTagIntro(){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].isType||!this.tokens.matches2AtIndex(t-1,n.jsxName,n.jsxName)&&!this.tokens.matches2AtIndex(t-1,n.greaterThan,n.jsxName)&&!this.tokens.matches1AtIndex(t,n.braceL)&&!this.tokens.matches1AtIndex(t,n.jsxTagEnd)&&!this.tokens.matches2AtIndex(t,n.slash,n.jsxTagEnd);)t++;if(t===this.tokens.currentIndex()+1){let r=this.tokens.identifierName();po(r)&&this.tokens.replaceToken(`'${r}'`)}for(;this.tokens.currentIndex()<t;)this.rootTransformer.processToken()}processPropsObjectWithDevInfo(t){let r=this.options.production?"":`__self: this, __source: ${this.getDevSource(t)}`;if(!this.tokens.matches1(n.jsxName)&&!this.tokens.matches1(n.braceL)){r?this.tokens.appendCode(`, {${r}}`):this.tokens.appendCode(", null");return}this.tokens.appendCode(", {"),this.processProps(!1),r?this.tokens.appendCode(` ${r}}`):this.tokens.appendCode("}")}processProps(t){let r=null;for(;;){if(this.tokens.matches2(n.jsxName,n.eq)){let s=this.tokens.identifierName();if(t&&s==="key"){r!==null&&this.tokens.appendCode(r.replace(/[^\n]/g,"")),this.tokens.removeToken(),this.tokens.removeToken();let i=this.tokens.snapshot();this.processPropValue(),r=this.tokens.dangerouslyGetAndRemoveCodeSinceSnapshot(i);continue}else this.processPropName(s),this.tokens.replaceToken(": "),this.processPropValue()}else if(this.tokens.matches1(n.jsxName)){let s=this.tokens.identifierName();this.processPropName(s),this.tokens.appendCode(": true")}else if(this.tokens.matches1(n.braceL))this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("");else break;this.tokens.appendCode(",")}return r}processPropName(t){t.includes("-")?this.tokens.replaceToken(`'${t}'`):this.tokens.copyToken()}processPropValue(){this.tokens.matches1(n.braceL)?(this.tokens.replaceToken(""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken("")):this.tokens.matches1(n.jsxTagStart)?this.processJSXTag():this.processStringPropValue()}processStringPropValue(){let t=this.tokens.currentToken(),r=this.tokens.code.slice(t.start+1,t.end-1),s=Ia(r),i=Dl(r);this.tokens.replaceToken(i+s)}processAutomaticChildrenAndEndProps(t){t===je.StaticChildren?(this.tokens.appendCode(" children: ["),this.processChildren(!1),this.tokens.appendCode("]}")):(t===je.OneChild&&this.tokens.appendCode(" children: "),this.processChildren(!1),this.tokens.appendCode("}"))}processChildren(t){let r=t;for(;;){if(this.tokens.matches2(n.jsxTagStart,n.slash))return;let s=!1;if(this.tokens.matches1(n.braceL))this.tokens.matches2(n.braceL,n.braceR)?(this.tokens.replaceToken(""),this.tokens.replaceToken("")):(this.tokens.replaceToken(r?", ":""),this.rootTransformer.processBalancedCode(),this.tokens.replaceToken(""),s=!0);else if(this.tokens.matches1(n.jsxTagStart))this.tokens.appendCode(r?", ":""),this.processJSXTag(),s=!0;else if(this.tokens.matches1(n.jsxText)||this.tokens.matches1(n.jsxEmptyText))s=this.processChildTextElement(r);else throw new Error("Unexpected token when processing JSX children.");s&&(r=!0)}}processChildTextElement(t){let r=this.tokens.currentToken(),s=this.tokens.code.slice(r.start,r.end),i=Ia(s),a=vl(s);return a==='""'?(this.tokens.replaceToken(i),!1):(this.tokens.replaceToken(`${t?", ":""}${a}${i}`),!0)}getDevSource(t){return`{fileName: ${this.getFilenameVarName()}, ${t}}`}getFilenameVarName(){return this.filenameVarName||(this.filenameVarName=this.nameManager.claimFreeName("_jsxFileName")),this.filenameVarName}};function po(e){let t=e.charCodeAt(0);return t>=p.lowercaseA&&t<=p.lowercaseZ}function vl(e){let t="",r="",s=!1,i=!1;for(let a=0;a<e.length;a++){let A=e[a];if(A===" "||A==="	"||A==="\r")s||(r+=A);else if(A===`
`)r="",s=!0;else{if(i&&s&&(t+=" "),t+=r,r="",A==="&"){let{entity:u,newI:h}=Qa(e,a+1);a=h-1,t+=u}else t+=A;i=!0,s=!1}}return s||(t+=r),JSON.stringify(t)}function Ia(e){let t=0,r=0;for(let s of e)s===`
`?(t++,r=0):s===" "&&r++;return`
`.repeat(t)+" ".repeat(r)}function Dl(e){let t="";for(let r=0;r<e.length;r++){let s=e[r];if(s===`
`)if(/\s/.test(e[r+1]))for(t+=" ";r<e.length&&/\s/.test(e[r+1]);)r++;else t+=`
`;else if(s==="&"){let{entity:i,newI:a}=Qa(e,r+1);t+=i,r=a-1}else t+=s}return JSON.stringify(t)}function Qa(e,t){let r="",s=0,i,a=t;if(e[a]==="#"){let A=10;a++;let u;if(e[a]==="x")for(A=16,a++,u=a;a<e.length&&bl(e.charCodeAt(a));)a++;else for(u=a;a<e.length&&_l(e.charCodeAt(a));)a++;if(e[a]===";"){let h=e.slice(u,a);h&&(a++,i=String.fromCodePoint(parseInt(h,A)))}}else for(;a<e.length&&s++<10;){let A=e[a];if(a++,A===";"){i=Ea.get(r);break}r+=A}return i?{entity:i,newI:a}:{entity:"&",newI:t}}function _l(e){return e>=p.digit0&&e<=p.digit9}function bl(e){return e>=p.digit0&&e<=p.digit9||e>=p.lowercaseA&&e<=p.lowercaseF||e>=p.uppercaseA&&e<=p.uppercaseF}function nr(e,t){let r=an(t),s=new Set;for(let i=0;i<e.tokens.length;i++){let a=e.tokens[i];if(a.type===n.name&&!a.isType&&(a.identifierRole===N.Access||a.identifierRole===N.ObjectShorthand||a.identifierRole===N.ExportAccess)&&!a.shadowsGlobal&&s.add(e.identifierNameForToken(a)),a.type===n.jsxTagStart&&s.add(r.base),a.type===n.jsxTagStart&&i+1<e.tokens.length&&e.tokens[i+1].type===n.jsxTagEnd&&(s.add(r.base),s.add(r.fragmentBase)),a.type===n.jsxName&&a.identifierRole===N.Access){let A=e.identifierNameForToken(a);(!po(A)||e.tokens[i+1].type===n.dot)&&s.add(e.identifierNameForToken(a))}}return s}var cn=class e{__init(){this.nonTypeIdentifiers=new Set}__init2(){this.importInfoByPath=new Map}__init3(){this.importsToReplace=new Map}__init4(){this.identifierReplacements=new Map}__init5(){this.exportBindingsByLocalName=new Map}constructor(t,r,s,i,a,A,u){this.nameManager=t,this.tokens=r,this.enableLegacyTypeScriptModuleInterop=s,this.options=i,this.isTypeScriptTransformEnabled=a,this.keepUnusedImports=A,this.helperManager=u,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),e.prototype.__init4.call(this),e.prototype.__init5.call(this)}preprocessTokens(){for(let t=0;t<this.tokens.tokens.length;t++)this.tokens.matches1AtIndex(t,n._import)&&!this.tokens.matches3AtIndex(t,n._import,n.name,n.eq)&&this.preprocessImportAtIndex(t),this.tokens.matches1AtIndex(t,n._export)&&!this.tokens.matches2AtIndex(t,n._export,n.eq)&&this.preprocessExportAtIndex(t);this.generateImportReplacements()}pruneTypeOnlyImports(){this.nonTypeIdentifiers=nr(this.tokens,this.options);for(let[t,r]of this.importInfoByPath.entries()){if(r.hasBareImport||r.hasStarExport||r.exportStarNames.length>0||r.namedExports.length>0)continue;[...r.defaultNames,...r.wildcardNames,...r.namedImports.map(({localName:i})=>i)].every(i=>this.shouldAutomaticallyElideImportedName(i))&&this.importsToReplace.set(t,"")}}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}generateImportReplacements(){for(let[t,r]of this.importInfoByPath.entries()){let{defaultNames:s,wildcardNames:i,namedImports:a,namedExports:A,exportStarNames:u,hasStarExport:h}=r;if(s.length===0&&i.length===0&&a.length===0&&A.length===0&&u.length===0&&!h){this.importsToReplace.set(t,`require('${t}');`);continue}let g=this.getFreeIdentifierForPath(t),f;this.enableLegacyTypeScriptModuleInterop?f=g:f=i.length>0?i[0]:this.getFreeIdentifierForPath(t);let m=`var ${g} = require('${t}');`;if(i.length>0)for(let Q of i){let w=this.enableLegacyTypeScriptModuleInterop?g:`${this.helperManager.getHelperName("interopRequireWildcard")}(${g})`;m+=` var ${Q} = ${w};`}else u.length>0&&f!==g?m+=` var ${f} = ${this.helperManager.getHelperName("interopRequireWildcard")}(${g});`:s.length>0&&f!==g&&(m+=` var ${f} = ${this.helperManager.getHelperName("interopRequireDefault")}(${g});`);for(let{importedName:Q,localName:w}of A)m+=` ${this.helperManager.getHelperName("createNamedExportFrom")}(${g}, '${w}', '${Q}');`;for(let Q of u)m+=` exports.${Q} = ${f};`;h&&(m+=` ${this.helperManager.getHelperName("createStarExport")}(${g});`),this.importsToReplace.set(t,m);for(let Q of s)this.identifierReplacements.set(Q,`${f}.default`);for(let{importedName:Q,localName:w}of a)this.identifierReplacements.set(w,`${g}.${Q}`)}}getFreeIdentifierForPath(t){let r=t.split("/"),i=r[r.length-1].replace(/\W/g,"");return this.nameManager.claimFreeName(`_${i}`)}preprocessImportAtIndex(t){let r=[],s=[],i=[];if(t++,(this.tokens.matchesContextualAtIndex(t,l._type)||this.tokens.matches1AtIndex(t,n._typeof))&&!this.tokens.matches1AtIndex(t+1,n.comma)&&!this.tokens.matchesContextualAtIndex(t+1,l._from)||this.tokens.matches1AtIndex(t,n.parenL))return;if(this.tokens.matches1AtIndex(t,n.name)&&(r.push(this.tokens.identifierNameAtIndex(t)),t++,this.tokens.matches1AtIndex(t,n.comma)&&t++),this.tokens.matches1AtIndex(t,n.star)&&(t+=2,s.push(this.tokens.identifierNameAtIndex(t)),t++),this.tokens.matches1AtIndex(t,n.braceL)){let u=this.getNamedImports(t+1);t=u.newIndex;for(let h of u.namedImports)h.importedName==="default"?r.push(h.localName):i.push(h)}if(this.tokens.matchesContextualAtIndex(t,l._from)&&t++,!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of import statement.");let a=this.tokens.stringValueAtIndex(t),A=this.getImportInfo(a);A.defaultNames.push(...r),A.wildcardNames.push(...s),A.namedImports.push(...i),r.length===0&&s.length===0&&i.length===0&&(A.hasBareImport=!0)}preprocessExportAtIndex(t){if(this.tokens.matches2AtIndex(t,n._export,n._var)||this.tokens.matches2AtIndex(t,n._export,n._let)||this.tokens.matches2AtIndex(t,n._export,n._const))this.preprocessVarExportAtIndex(t);else if(this.tokens.matches2AtIndex(t,n._export,n._function)||this.tokens.matches2AtIndex(t,n._export,n._class)){let r=this.tokens.identifierNameAtIndex(t+2);this.addExportBinding(r,r)}else if(this.tokens.matches3AtIndex(t,n._export,n.name,n._function)){let r=this.tokens.identifierNameAtIndex(t+3);this.addExportBinding(r,r)}else this.tokens.matches2AtIndex(t,n._export,n.braceL)?this.preprocessNamedExportAtIndex(t):this.tokens.matches2AtIndex(t,n._export,n.star)&&this.preprocessExportStarAtIndex(t)}preprocessVarExportAtIndex(t){let r=0;for(let s=t+2;;s++)if(this.tokens.matches1AtIndex(s,n.braceL)||this.tokens.matches1AtIndex(s,n.dollarBraceL)||this.tokens.matches1AtIndex(s,n.bracketL))r++;else if(this.tokens.matches1AtIndex(s,n.braceR)||this.tokens.matches1AtIndex(s,n.bracketR))r--;else{if(r===0&&!this.tokens.matches1AtIndex(s,n.name))break;if(this.tokens.matches1AtIndex(1,n.eq)){let i=this.tokens.currentToken().rhsEndIndex;if(i==null)throw new Error("Expected = token with an end index.");s=i-1}else{let i=this.tokens.tokens[s];if(Vn(i)){let a=this.tokens.identifierNameAtIndex(s);this.identifierReplacements.set(a,`exports.${a}`)}}}}preprocessNamedExportAtIndex(t){t+=2;let{newIndex:r,namedImports:s}=this.getNamedImports(t);if(t=r,this.tokens.matchesContextualAtIndex(t,l._from))t++;else{for(let{importedName:A,localName:u}of s)this.addExportBinding(A,u);return}if(!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of import statement.");let i=this.tokens.stringValueAtIndex(t);this.getImportInfo(i).namedExports.push(...s)}preprocessExportStarAtIndex(t){let r=null;if(this.tokens.matches3AtIndex(t,n._export,n.star,n._as)?(t+=3,r=this.tokens.identifierNameAtIndex(t),t+=2):t+=3,!this.tokens.matches1AtIndex(t,n.string))throw new Error("Expected string token at the end of star export statement.");let s=this.tokens.stringValueAtIndex(t),i=this.getImportInfo(s);r!==null?i.exportStarNames.push(r):i.hasStarExport=!0}getNamedImports(t){let r=[];for(;;){if(this.tokens.matches1AtIndex(t,n.braceR)){t++;break}let s=tt(this.tokens,t);if(t=s.endIndex,s.isType||r.push({importedName:s.leftName,localName:s.rightName}),this.tokens.matches2AtIndex(t,n.comma,n.braceR)){t+=2;break}else if(this.tokens.matches1AtIndex(t,n.braceR)){t++;break}else if(this.tokens.matches1AtIndex(t,n.comma))t++;else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.tokens[t])}`)}return{newIndex:t,namedImports:r}}getImportInfo(t){let r=this.importInfoByPath.get(t);if(r)return r;let s={defaultNames:[],wildcardNames:[],namedImports:[],namedExports:[],hasBareImport:!1,exportStarNames:[],hasStarExport:!1};return this.importInfoByPath.set(t,s),s}addExportBinding(t,r){this.exportBindingsByLocalName.has(t)||this.exportBindingsByLocalName.set(t,[]),this.exportBindingsByLocalName.get(t).push(r)}claimImportCode(t){let r=this.importsToReplace.get(t);return this.importsToReplace.set(t,""),r||""}getIdentifierReplacement(t){return this.identifierReplacements.get(t)||null}resolveExportBinding(t){let r=this.exportBindingsByLocalName.get(t);return!r||r.length===0?null:r.map(s=>`exports.${s}`).join(" = ")}getGlobalNames(){return new Set([...this.identifierReplacements.keys(),...this.exportBindingsByLocalName.keys()])}};var Sl=44,Tl=59,Ca="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",xa=new Uint8Array(64),Nl=new Uint8Array(128);for(let e=0;e<Ca.length;e++){let t=Ca.charCodeAt(e);xa[e]=t,Nl[t]=e}function ln(e,t){do{let r=t&31;t>>>=5,t>0&&(r|=32),e.write(xa[r])}while(t>0)}function un(e){return e<0?-e<<1|1:e<<1}var wa=1024*16,ka=typeof TextDecoder<"u"?new TextDecoder:typeof Buffer<"u"?{decode(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString()}}:{decode(e){let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t}},Rl=class{constructor(){this.pos=0,this.out="",this.buffer=new Uint8Array(wa)}write(e){let{buffer:t}=this;t[this.pos++]=e,this.pos===wa&&(this.out+=ka.decode(t),this.pos=0)}flush(){let{buffer:e,out:t,pos:r}=this;return r>0?t+ka.decode(e.subarray(0,r)):t}};function fo(e){let t=new Rl,r=0,s=0,i=0,a=0;for(let A=0;A<e.length;A++){let u=e[A];if(A>0&&t.write(Tl),u.length===0)continue;let h=0;for(let g=0;g<u.length;g++){let f=u[g];g>0&&t.write(Sl),ln(t,un(f[0]-h)),h=f[0],f.length!==1&&(ln(t,un(f[1]-r)),ln(t,un(f[2]-s)),ln(t,un(f[3]-i)),r=f[1],s=f[2],i=f[3],f.length!==4&&(ln(t,un(f[4]-a)),a=f[4]))}}return t.flush()}var Ll=qn(ya(),1);var mo=class{constructor(){this._indexes={__proto__:null},this.array=[]}};function Ml(e,t){return e._indexes[t]}function va(e,t){let r=Ml(e,t);if(r!==void 0)return r;let{array:s,_indexes:i}=e,a=s.push(t);return i[t]=a-1}var Fl=0,Pl=1,Ul=2,Hl=3,Ol=4,_a=-1,ba=class{constructor({file:e,sourceRoot:t}={}){this._names=new mo,this._sources=new mo,this._sourcesContent=[],this._mappings=[],this.file=e,this.sourceRoot=t,this._ignoreList=new mo}};var rr=(e,t,r,s,i,a,A,u)=>Jl(!0,e,t,r,s,i,a,A,u);function Gl(e){let{_mappings:t,_sources:r,_sourcesContent:s,_names:i,_ignoreList:a}=e;return Yl(t),{version:3,file:e.file||void 0,names:i.array,sourceRoot:e.sourceRoot||void 0,sources:r.array,sourcesContent:s,mappings:t,ignoreList:a.array}}function Sa(e){let t=Gl(e);return Object.assign({},t,{mappings:fo(t.mappings)})}function Jl(e,t,r,s,i,a,A,u,h){let{_mappings:g,_sources:f,_sourcesContent:m,_names:Q}=t,w=jl(g,r),v=ql(w,s);if(!i)return e&&$l(w,v)?void 0:Da(w,v,[s]);let x=va(f,i),C=u?va(Q,u):_a;if(x===m.length&&(m[x]=h??null),!(e&&Kl(w,v,x,a,A,C)))return Da(w,v,u?[s,x,a,A,C]:[s,x,a,A])}function jl(e,t){for(let r=e.length;r<=t;r++)e[r]=[];return e[t]}function ql(e,t){let r=e.length;for(let s=r-1;s>=0;r=s--){let i=e[s];if(t>=i[Fl])break}return r}function Da(e,t,r){for(let s=e.length;s>t;s--)e[s]=e[s-1];e[t]=r}function Yl(e){let{length:t}=e,r=t;for(let s=r-1;s>=0&&!(e[s].length>0);r=s,s--);r<t&&(e.length=r)}function $l(e,t){return t===0?!0:e[t-1].length===1}function Kl(e,t,r,s,i,a){if(t===0)return!1;let A=e[t-1];return A.length===1?!1:r===A[Pl]&&s===A[Ul]&&i===A[Hl]&&a===(A.length===5?A[Ol]:_a)}function Eo({code:e,mappings:t},r,s,i,a){let A=Wl(i,a),u=new ba({file:s.compiledFilename}),h=0,g=t[0];for(;g===void 0&&h<t.length-1;)h++,g=t[h];let f=0,m=0;g!==m&&rr(u,f,0,r,f,0);for(let x=0;x<e.length;x++){if(x===g){let C=g-m,y=A[h];for(rr(u,f,C,r,f,y);(g===x||g===void 0)&&h<t.length-1;)h++,g=t[h]}e.charCodeAt(x)===p.lineFeed&&(f++,m=x+1,g!==m&&rr(u,f,0,r,f,0))}let{sourceRoot:Q,sourcesContent:w,...v}=Sa(u);return v}function Wl(e,t){let r=new Array(t.length),s=0,i=t[s].start,a=0;for(let A=0;A<e.length;A++)A===i&&(r[s]=i-a,s++,i=t[s].start),e.charCodeAt(A)===p.lineFeed&&(a=A+1);return r}var zl={require:`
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
  `},sr=class e{__init(){this.helperNames={}}__init2(){this.createRequireName=null}constructor(t){this.nameManager=t,e.prototype.__init.call(this),e.prototype.__init2.call(this)}getHelperName(t){let r=this.helperNames[t];return r||(r=this.nameManager.claimFreeName(`_${t}`),this.helperNames[t]=r,r)}emitHelpers(){let t="";this.helperNames.optionalChainDelete&&this.getHelperName("optionalChain"),this.helperNames.asyncOptionalChainDelete&&this.getHelperName("asyncOptionalChain");for(let[r,s]of Object.entries(zl)){let i=this.helperNames[r],a=s;r==="optionalChainDelete"?a=a.replace("OPTIONAL_CHAIN_NAME",this.helperNames.optionalChain):r==="asyncOptionalChainDelete"?a=a.replace("ASYNC_OPTIONAL_CHAIN_NAME",this.helperNames.asyncOptionalChain):r==="require"&&(this.createRequireName===null&&(this.createRequireName=this.nameManager.claimFreeName("_createRequire")),a=a.replace(/CREATE_REQUIRE_NAME/g,this.createRequireName)),i&&(t+=" ",t+=a.replace(r,i).replace(/\s+/g," ").trim())}return t}};function or(e,t,r){Vl(e,r)&&Zl(e,t,r)}function Vl(e,t){for(let r of e.tokens)if(r.type===n.name&&!r.isType&&ua(r)&&t.has(e.identifierNameForToken(r)))return!0;return!1}function Zl(e,t,r){let s=[],i=t.length-1;for(let a=e.tokens.length-1;;a--){for(;s.length>0&&s[s.length-1].startTokenIndex===a+1;)s.pop();for(;i>=0&&t[i].endTokenIndex===a+1;)s.push(t[i]),i--;if(a<0)break;let A=e.tokens[a],u=e.identifierNameForToken(A);if(s.length>1&&!A.isType&&A.type===n.name&&r.has(u)){if(pa(A))Ta(s[s.length-1],e,u);else if(fa(A)){let h=s.length-1;for(;h>0&&!s[h].isFunctionScope;)h--;if(h<0)throw new Error("Did not find parent function scope.");Ta(s[h],e,u)}}}if(s.length>0)throw new Error("Expected empty scope stack after processing file.")}function Ta(e,t,r){for(let s=e.startTokenIndex;s<e.endTokenIndex;s++){let i=t.tokens[s];(i.type===n.name||i.type===n.jsxName)&&t.identifierNameForToken(i)===r&&(i.shadowsGlobal=!0)}}function Bo(e,t){let r=[];for(let s of t)s.type===n.name&&r.push(e.slice(s.start,s.end));return r}var pn=class e{__init(){this.usedNames=new Set}constructor(t,r){e.prototype.__init.call(this),this.usedNames=new Set(Bo(t,r))}claimFreeName(t){let r=this.findFreeName(t);return this.usedNames.add(r),r}findFreeName(t){if(!this.usedNames.has(t))return t;let r=2;for(;this.usedNames.has(t+String(r));)r++;return t+String(r)}};var za=qn(Do());var re=qn(Do()),Iu=re.union(re.lit("jsx"),re.lit("typescript"),re.lit("flow"),re.lit("imports"),re.lit("react-hot-loader"),re.lit("jest")),Qu=re.iface([],{compiledFilename:"string"}),Cu=re.iface([],{transforms:re.array("Transform"),disableESTransforms:re.opt("boolean"),jsxRuntime:re.opt(re.union(re.lit("classic"),re.lit("automatic"),re.lit("preserve"))),production:re.opt("boolean"),jsxImportSource:re.opt("string"),jsxPragma:re.opt("string"),jsxFragmentPragma:re.opt("string"),keepUnusedImports:re.opt("boolean"),preserveDynamicImport:re.opt("boolean"),injectCreateRequireForImportRequire:re.opt("boolean"),enableLegacyTypeScriptModuleInterop:re.opt("boolean"),enableLegacyBabel5ModuleInterop:re.opt("boolean"),sourceMapOptions:re.opt("SourceMapOptions"),filePath:re.opt("string")}),wu={Transform:Iu,SourceMapOptions:Qu,Options:Cu},Wa=wu;var{Options:ku}=(0,za.createCheckers)(Wa);function Va(e){ku.strictCheck(e)}function _o(){I(),Ee(!1)}function bo(e){I(),gn(e)}function Ve(e){P(),Ar(e)}function Ht(){P(),o.tokens[o.tokens.length-1].identifierRole=N.ImportDeclaration}function Ar(e){let t;o.scopeDepth===0?t=N.TopLevelDeclaration:e?t=N.BlockScopedDeclaration:t=N.FunctionScopedDeclaration,o.tokens[o.tokens.length-1].identifierRole=t}function gn(e){switch(o.type){case n._this:{let t=Y(0);I(),j(t);return}case n._yield:case n.name:{o.type=n.name,Ve(e);return}case n.bracketL:{I(),dn(n.bracketR,e,!0);return}case n.braceL:En(!0,e);return;default:H()}}function dn(e,t,r=!1,s=!1,i=0){let a=!0,A=!1,u=o.tokens.length;for(;!d(e)&&!o.error;)if(a?a=!1:(B(n.comma),o.tokens[o.tokens.length-1].contextId=i,!A&&o.tokens[u].isType&&(o.tokens[o.tokens.length-1].isType=!0,A=!0)),!(r&&c(n.comma))){if(d(e))break;if(c(n.ellipsis)){bo(t),Za(),d(n.comma),B(e);break}else xu(s,t)}}function xu(e,t){e&&mn([l._public,l._protected,l._private,l._readonly,l._override]),hn(t),Za(),hn(t,!0)}function Za(){Z?e1():W&&Xa()}function hn(e,t=!1){if(t||gn(e),!d(n.eq))return;let r=o.tokens.length-1;Ee(),o.tokens[r].rhsEndIndex=o.tokens.length}function To(){return c(n.name)}function yu(){return c(n.name)||!!(o.type&n.IS_KEYWORD)||c(n.string)||c(n.num)||c(n.bigint)||c(n.decimal)}function i1(){let e=o.snapshot();return I(),(c(n.bracketL)||c(n.braceL)||c(n.star)||c(n.ellipsis)||c(n.hash)||yu())&&!ve()?!0:(o.restoreFromSnapshot(e),!1)}function mn(e){for(;a1(e)!==null;);}function a1(e){if(!c(n.name))return null;let t=o.contextualKeyword;if(e.indexOf(t)!==-1&&i1()){switch(t){case l._readonly:o.tokens[o.tokens.length-1].type=n._readonly;break;case l._abstract:o.tokens[o.tokens.length-1].type=n._abstract;break;case l._static:o.tokens[o.tokens.length-1].type=n._static;break;case l._public:o.tokens[o.tokens.length-1].type=n._public;break;case l._private:o.tokens[o.tokens.length-1].type=n._private;break;case l._protected:o.tokens[o.tokens.length-1].type=n._protected;break;case l._override:o.tokens[o.tokens.length-1].type=n._override;break;case l._declare:o.tokens[o.tokens.length-1].type=n._declare;break;default:break}return t}return null}function In(){for(P();d(n.dot);)P()}function vu(){In(),!ve()&&c(n.lessThan)&&Jt()}function Du(){I(),Gt()}function _u(){I()}function bu(){B(n._typeof),c(n._import)?A1():In(),!ve()&&c(n.lessThan)&&Jt()}function A1(){B(n._import),B(n.parenL),B(n.string),B(n.parenR),d(n.dot)&&In(),c(n.lessThan)&&Jt()}function Su(){d(n._const);let e=d(n._in),t=ge(l._out);d(n._const),(e||t)&&!c(n.name)?o.tokens[o.tokens.length-1].type=n.name:P(),d(n._extends)&&fe(),d(n.eq)&&fe()}function Qt(){c(n.lessThan)&&lr()}function lr(){let e=Y(0);for(c(n.lessThan)||c(n.typeParameterStart)?I():H();!d(n.greaterThan)&&!o.error;)Su(),d(n.comma);j(e)}function Lo(e){let t=e===n.arrow;Qt(),B(n.parenL),o.scopeDepth++,Tu(!1),o.scopeDepth--,(t||c(e))&&Bn(e)}function Tu(e){dn(n.parenR,e)}function cr(){d(n.comma)||ie()}function t1(){Lo(n.colon),cr()}function Nu(){let e=o.snapshot();I();let t=d(n.name)&&c(n.colon);return o.restoreFromSnapshot(e),t}function c1(){if(!(c(n.bracketL)&&Nu()))return!1;let e=Y(0);return B(n.bracketL),P(),Gt(),B(n.bracketR),_t(),cr(),j(e),!0}function n1(e){d(n.question),!e&&(c(n.parenL)||c(n.lessThan))?(Lo(n.colon),cr()):(_t(),cr())}function Ru(){if(c(n.parenL)||c(n.lessThan)){t1();return}if(c(n._new)){I(),c(n.parenL)||c(n.lessThan)?t1():n1(!1);return}let e=!!a1([l._readonly]);c1()||((T(l._get)||T(l._set))&&i1(),bt(-1),n1(e))}function Lu(){l1()}function l1(){for(B(n.braceL);!d(n.braceR)&&!o.error;)Ru()}function Mu(){let e=o.snapshot(),t=Fu();return o.restoreFromSnapshot(e),t}function Fu(){return I(),d(n.plus)||d(n.minus)?T(l._readonly):(T(l._readonly)&&I(),!c(n.bracketL)||(I(),!To())?!1:(I(),c(n._in)))}function Pu(){P(),B(n._in),fe()}function Uu(){B(n.braceL),c(n.plus)||c(n.minus)?(I(),le(l._readonly)):ge(l._readonly),B(n.bracketL),Pu(),ge(l._as)&&fe(),B(n.bracketR),c(n.plus)||c(n.minus)?(I(),B(n.question)):d(n.question),Xu(),ie(),B(n.braceR)}function Hu(){for(B(n.bracketL);!d(n.bracketR)&&!o.error;)Ou(),d(n.comma)}function Ou(){d(n.ellipsis)?fe():(fe(),d(n.question)),d(n.colon)&&fe()}function Gu(){B(n.parenL),fe(),B(n.parenR)}function Ju(){for(et(),et();!c(n.backQuote)&&!o.error;)B(n.dollarBraceL),fe(),et(),et();I()}var Bt;(function(e){e[e.TSFunctionType=0]="TSFunctionType";let r=1;e[e.TSConstructorType=r]="TSConstructorType";let s=r+1;e[e.TSAbstractConstructorType=s]="TSAbstractConstructorType"})(Bt||(Bt={}));function So(e){e===Bt.TSAbstractConstructorType&&le(l._abstract),(e===Bt.TSConstructorType||e===Bt.TSAbstractConstructorType)&&B(n._new);let t=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!1,Lo(n.arrow),o.inDisallowConditionalTypesContext=t}function ju(){switch(o.type){case n.name:vu();return;case n._void:case n._null:I();return;case n.string:case n.num:case n.bigint:case n.decimal:case n._true:case n._false:It();return;case n.minus:I(),It();return;case n._this:{_u(),T(l._is)&&!ve()&&Du();return}case n._typeof:bu();return;case n._import:A1();return;case n.braceL:Mu()?Uu():Lu();return;case n.bracketL:Hu();return;case n.parenL:Gu();return;case n.backQuote:Ju();return;default:if(o.type&n.IS_KEYWORD){I(),o.tokens[o.tokens.length-1].type=n.name;return}break}H()}function qu(){for(ju();!ve()&&d(n.bracketL);)d(n.bracketR)||(fe(),B(n.bracketR))}function Yu(){if(le(l._infer),P(),c(n._extends)){let e=o.snapshot();B(n._extends);let t=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!0,fe(),o.inDisallowConditionalTypesContext=t,(o.error||!o.inDisallowConditionalTypesContext&&c(n.question))&&o.restoreFromSnapshot(e)}}function No(){if(T(l._keyof)||T(l._unique)||T(l._readonly))I(),No();else if(T(l._infer))Yu();else{let e=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!1,qu(),o.inDisallowConditionalTypesContext=e}}function r1(){if(d(n.bitwiseAND),No(),c(n.bitwiseAND))for(;d(n.bitwiseAND);)No()}function $u(){if(d(n.bitwiseOR),r1(),c(n.bitwiseOR))for(;d(n.bitwiseOR);)r1()}function Ku(){return c(n.lessThan)?!0:c(n.parenL)&&zu()}function Wu(){if(c(n.name)||c(n._this))return I(),!0;if(c(n.braceL)||c(n.bracketL)){let e=1;for(I();e>0&&!o.error;)c(n.braceL)||c(n.bracketL)?e++:(c(n.braceR)||c(n.bracketR))&&e--,I();return!0}return!1}function zu(){let e=o.snapshot(),t=Vu();return o.restoreFromSnapshot(e),t}function Vu(){return I(),!!(c(n.parenR)||c(n.ellipsis)||Wu()&&(c(n.colon)||c(n.comma)||c(n.question)||c(n.eq)||c(n.parenR)&&(I(),c(n.arrow))))}function Bn(e){let t=Y(0);B(e),ep()||fe(),j(t)}function Zu(){c(n.colon)&&Bn(n.colon)}function _t(){c(n.colon)&&Gt()}function Xu(){d(n.colon)&&fe()}function ep(){let e=o.snapshot();return T(l._asserts)?(I(),ge(l._is)?(fe(),!0):To()||c(n._this)?(I(),ge(l._is)&&fe(),!0):(o.restoreFromSnapshot(e),!1)):To()||c(n._this)?(I(),T(l._is)&&!ve()?(I(),fe(),!0):(o.restoreFromSnapshot(e),!1)):!1}function Gt(){let e=Y(0);B(n.colon),fe(),j(e)}function fe(){if(s1(),o.inDisallowConditionalTypesContext||ve()||!d(n._extends))return;let e=o.inDisallowConditionalTypesContext;o.inDisallowConditionalTypesContext=!0,s1(),o.inDisallowConditionalTypesContext=e,B(n.question),fe(),B(n.colon),fe()}function tp(){return T(l._abstract)&&ae()===n._new}function s1(){if(Ku()){So(Bt.TSFunctionType);return}if(c(n._new)){So(Bt.TSConstructorType);return}else if(tp()){So(Bt.TSAbstractConstructorType);return}$u()}function u1(){let e=Y(1);fe(),B(n.greaterThan),j(e),jt()}function p1(){if(d(n.jsxTagStart)){o.tokens[o.tokens.length-1].type=n.typeParameterStart;let e=Y(1);for(;!c(n.greaterThan)&&!o.error;)fe(),d(n.comma);Ye(),j(e)}}function f1(){for(;!c(n.braceL)&&!o.error;)np(),d(n.comma)}function np(){In(),c(n.lessThan)&&Jt()}function rp(){Ve(!1),Qt(),d(n._extends)&&f1(),l1()}function sp(){Ve(!1),Qt(),B(n.eq),fe(),ie()}function op(){if(c(n.string)?It():P(),d(n.eq)){let e=o.tokens.length-1;Ee(),o.tokens[e].rhsEndIndex=o.tokens.length}}function Mo(){for(Ve(!1),B(n.braceL);!d(n.braceR)&&!o.error;)op(),d(n.comma)}function Fo(){B(n.braceL),qt(n.braceR)}function Ro(){Ve(!1),d(n.dot)?Ro():Fo()}function h1(){T(l._global)?P():c(n.string)?We():H(),c(n.braceL)?Fo():ie()}function ur(){Ht(),B(n.eq),ap(),ie()}function ip(){return T(l._require)&&ae()===n.parenL}function ap(){ip()?Ap():In()}function Ap(){le(l._require),B(n.parenL),c(n.string)||H(),It(),B(n.parenR)}function cp(){if($e())return!1;switch(o.type){case n._function:{let e=Y(1);I();let t=o.start;return lt(t,!0),j(e),!0}case n._class:{let e=Y(1);return pt(!0,!1),j(e),!0}case n._const:if(c(n._const)&&Pt(l._enum)){let e=Y(1);return B(n._const),le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,Mo(),j(e),!0}case n._var:case n._let:{let e=Y(1);return Cn(o.type!==n._var),j(e),!0}case n.name:{let e=Y(1),t=o.contextualKeyword,r=!1;return t===l._global?(h1(),r=!0):r=pr(t,!0),j(e),r}default:return!1}}function o1(){return pr(o.contextualKeyword,!0)}function lp(e){switch(e){case l._declare:{let t=o.tokens.length-1;if(cp())return o.tokens[t].type=n._declare,!0;break}case l._global:if(c(n.braceL))return Fo(),!0;break;default:return pr(e,!1)}return!1}function pr(e,t){switch(e){case l._abstract:if(Ot(t)&&c(n._class))return o.tokens[o.tokens.length-1].type=n._abstract,pt(!0,!1),!0;break;case l._enum:if(Ot(t)&&c(n.name))return o.tokens[o.tokens.length-1].type=n._enum,Mo(),!0;break;case l._interface:if(Ot(t)&&c(n.name)){let r=Y(t?2:1);return rp(),j(r),!0}break;case l._module:if(Ot(t)){if(c(n.string)){let r=Y(t?2:1);return h1(),j(r),!0}else if(c(n.name)){let r=Y(t?2:1);return Ro(),j(r),!0}}break;case l._namespace:if(Ot(t)&&c(n.name)){let r=Y(t?2:1);return Ro(),j(r),!0}break;case l._type:if(Ot(t)&&c(n.name)){let r=Y(t?2:1);return sp(),j(r),!0}break;default:break}return!1}function Ot(e){return e?(I(),!0):!$e()}function up(){let e=o.snapshot();return lr(),ut(),Zu(),B(n.arrow),o.error?(o.restoreFromSnapshot(e),!1):(St(!0),!0)}function Po(){o.type===n.bitShiftL&&(o.pos-=1,J(n.lessThan)),Jt()}function Jt(){let e=Y(0);for(B(n.lessThan);!c(n.greaterThan)&&!o.error;)fe(),d(n.comma);e?(B(n.greaterThan),j(e)):(j(e),er(),B(n.greaterThan),o.tokens[o.tokens.length-1].isType=!0)}function Uo(){if(c(n.name))switch(o.contextualKeyword){case l._abstract:case l._declare:case l._enum:case l._interface:case l._module:case l._namespace:case l._type:return!0;default:break}return!1}function g1(e,t){if(c(n.colon)&&Bn(n.colon),!c(n.braceL)&&$e()){let r=o.tokens.length-1;for(;r>=0&&(o.tokens[r].start>=e||o.tokens[r].type===n._default||o.tokens[r].type===n._export);)o.tokens[r].isType=!0,r--;return}St(!1,t)}function d1(e,t,r){if(!ve()&&d(n.bang)){o.tokens[o.tokens.length-1].type=n.nonNullAssertion;return}if(c(n.lessThan)||c(n.bitShiftL)){let s=o.snapshot();if(!t&&Ho()&&up())return;if(Po(),!t&&d(n.parenL)?(o.tokens[o.tokens.length-1].subscriptStartIndex=e,Ze()):c(n.backQuote)?fr():(o.type===n.greaterThan||o.type!==n.parenL&&o.type&n.IS_EXPRESSION_START&&!ve())&&H(),o.error)o.restoreFromSnapshot(s);else return}else!t&&c(n.questionDot)&&ae()===n.lessThan&&(I(),o.tokens[e].isOptionalChainStart=!0,o.tokens[o.tokens.length-1].subscriptStartIndex=e,Jt(),B(n.parenL),Ze());Qn(e,t,r)}function m1(){if(d(n._import))return T(l._type)&&ae()!==n.eq&&le(l._type),ur(),!0;if(d(n.eq))return Be(),ie(),!0;if(ge(l._as))return le(l._namespace),P(),ie(),!0;if(T(l._type)){let e=ae();(e===n.braceL||e===n.star)&&I()}return!1}function E1(){if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=N.ImportDeclaration;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=N.ImportDeclaration,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-3].identifierRole=N.ImportAccess,o.tokens[o.tokens.length-1].identifierRole=N.ImportDeclaration;return}P(),o.tokens[o.tokens.length-3].identifierRole=N.ImportAccess,o.tokens[o.tokens.length-1].identifierRole=N.ImportDeclaration,o.tokens[o.tokens.length-4].isType=!0,o.tokens[o.tokens.length-3].isType=!0,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0}function B1(){if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=N.ExportAccess;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-1].identifierRole=N.ExportAccess,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0;return}if(P(),c(n.comma)||c(n.braceR)){o.tokens[o.tokens.length-3].identifierRole=N.ExportAccess;return}P(),o.tokens[o.tokens.length-3].identifierRole=N.ExportAccess,o.tokens[o.tokens.length-4].isType=!0,o.tokens[o.tokens.length-3].isType=!0,o.tokens[o.tokens.length-2].isType=!0,o.tokens[o.tokens.length-1].isType=!0}function I1(){if(T(l._abstract)&&ae()===n._class)return o.type=n._abstract,I(),pt(!0,!0),!0;if(T(l._interface)){let e=Y(2);return pr(l._interface,!0),j(e),!0}return!1}function Q1(){if(o.type===n._const){let e=At();if(e.type===n.name&&e.contextualKeyword===l._enum)return B(n._const),le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,Mo(),!0}return!1}function C1(e){let t=o.tokens.length;mn([l._abstract,l._readonly,l._declare,l._static,l._override]);let r=o.tokens.length;if(c1()){let i=e?t-1:t;for(let a=i;a<r;a++)o.tokens[a].isType=!0;return!0}return!1}function w1(e){lp(e)||ie()}function k1(){let e=ge(l._declare);e&&(o.tokens[o.tokens.length-1].type=n._declare);let t=!1;if(c(n.name))if(e){let r=Y(2);t=o1(),j(r)}else t=o1();if(!t)if(e){let r=Y(2);Le(!0),j(r)}else Le(!0)}function x1(e){if(e&&(c(n.lessThan)||c(n.bitShiftL))&&Po(),ge(l._implements)){o.tokens[o.tokens.length-1].type=n._implements;let t=Y(1);f1(),j(t)}}function y1(){Qt()}function v1(){Qt()}function D1(){let e=Y(0);ve()||d(n.bang),_t(),j(e)}function _1(){c(n.colon)&&Gt()}function b1(e,t){return Ft?pp(e,t):fp(e,t)}function pp(e,t){if(!c(n.lessThan))return Ke(e,t);let r=o.snapshot(),s=Ke(e,t);if(o.error)o.restoreFromSnapshot(r);else return s;return o.type=n.typeParameterStart,lr(),s=Ke(e,t),s||H(),s}function fp(e,t){if(!c(n.lessThan))return Ke(e,t);let r=o.snapshot();lr();let s=Ke(e,t);if(s||H(),o.error)o.restoreFromSnapshot(r);else return s;return Ke(e,t)}function S1(){if(c(n.colon)){let e=o.snapshot();Bn(n.colon),Se()&&H(),c(n.arrow)||H(),o.error&&o.restoreFromSnapshot(e)}return d(n.arrow)}function Xa(){let e=Y(0);d(n.question),_t(),j(e)}function T1(){(c(n.lessThan)||c(n.bitShiftL))&&Po(),Oo()}function hp(){let e=!1,t=!1;for(;;){if(o.pos>=k.length){H("Unterminated JSX contents");return}let r=k.charCodeAt(o.pos);if(r===p.lessThan||r===p.leftCurlyBrace){if(o.pos===o.start){if(r===p.lessThan){o.pos++,J(n.jsxTagStart);return}uo(r);return}e&&!t?J(n.jsxEmptyText):J(n.jsxText);return}r===p.lineFeed?e=!0:r!==p.space&&r!==p.carriageReturn&&r!==p.tab&&(t=!0),o.pos++}}function gp(e){for(o.pos++;;){if(o.pos>=k.length){H("Unterminated string constant");return}if(k.charCodeAt(o.pos)===e){o.pos++;break}o.pos++}J(n.string)}function dp(){let e;do{if(o.pos>k.length){H("Unexpectedly reached the end of input.");return}e=k.charCodeAt(++o.pos)}while(Re[e]||e===p.dash);J(n.jsxName)}function Go(){Ye()}function N1(e){if(Go(),!d(n.colon)){o.tokens[o.tokens.length-1].identifierRole=e;return}Go()}function R1(){let e=o.tokens.length;N1(N.Access);let t=!1;for(;c(n.dot);)t=!0,Ye(),Go();if(!t){let r=o.tokens[e],s=k.charCodeAt(r.start);s>=p.lowercaseA&&s<=p.lowercaseZ&&(r.identifierRole=null)}}function mp(){switch(o.type){case n.braceL:I(),Be(),Ye();return;case n.jsxTagStart:Jo(),Ye();return;case n.string:Ye();return;default:H("JSX value should be either an expression or a quoted JSX text")}}function Ep(){B(n.ellipsis),Be()}function Bp(e){if(c(n.jsxTagEnd))return!1;R1(),W&&p1();let t=!1;for(;!c(n.slash)&&!c(n.jsxTagEnd)&&!o.error;){if(d(n.braceL)){t=!0,B(n.ellipsis),Ee(),Ye();continue}t&&o.end-o.start===3&&k.charCodeAt(o.start)===p.lowercaseK&&k.charCodeAt(o.start+1)===p.lowercaseE&&k.charCodeAt(o.start+2)===p.lowercaseY&&(o.tokens[e].jsxRole=je.KeyAfterPropSpread),N1(N.ObjectKey),c(n.eq)&&(Ye(),mp())}let r=c(n.slash);return r&&Ye(),r}function Ip(){c(n.jsxTagEnd)||R1()}function L1(){let e=o.tokens.length-1;o.tokens[e].jsxRole=je.NoChildren;let t=0;if(!Bp(e))for(Yt();;)switch(o.type){case n.jsxTagStart:if(Ye(),c(n.slash)){Ye(),Ip(),o.tokens[e].jsxRole!==je.KeyAfterPropSpread&&(t===1?o.tokens[e].jsxRole=je.OneChild:t>1&&(o.tokens[e].jsxRole=je.StaticChildren));return}t++,L1(),Yt();break;case n.jsxText:t++,Yt();break;case n.jsxEmptyText:Yt();break;case n.braceL:I(),c(n.ellipsis)?(Ep(),Yt(),t+=2):(c(n.braceR)||(t++,Be()),Yt());break;default:H();return}}function Jo(){Ye(),L1()}function Ye(){o.tokens.push(new Dt),lo(),o.start=o.pos;let e=k.charCodeAt(o.pos);if(ct[e])dp();else if(e===p.quotationMark||e===p.apostrophe)gp(e);else switch(++o.pos,e){case p.greaterThan:J(n.jsxTagEnd);break;case p.lessThan:J(n.jsxTagStart);break;case p.slash:J(n.slash);break;case p.equalsTo:J(n.eq);break;case p.leftCurlyBrace:J(n.braceL);break;case p.dot:J(n.dot);break;case p.colon:J(n.colon);break;default:H()}}function Yt(){o.tokens.push(new Dt),o.start=o.pos,hp()}function M1(e){if(c(n.question)){let t=ae();if(t===n.colon||t===n.comma||t===n.parenR)return}jo(e)}function F1(){Xn(n.question),c(n.colon)&&(W?Gt():Z&&ft())}var qo=class{constructor(t){this.stop=t}};function Be(e=!1){if(Ee(e),c(n.comma))for(;d(n.comma);)Ee(e)}function Ee(e=!1,t=!1){return W?b1(e,t):Z?Y1(e,t):Ke(e,t)}function Ke(e,t){if(c(n._yield))return Mp(),!1;(c(n.parenL)||c(n.name)||c(n._yield))&&(o.potentialArrowAt=o.start);let r=Qp(e);return t&&zo(),o.type&n.IS_ASSIGN?(I(),Ee(e),!1):r}function Qp(e){return wp(e)?!0:(Cp(e),!1)}function Cp(e){W||Z?M1(e):jo(e)}function jo(e){d(n.question)&&(Ee(),B(n.colon),Ee(e))}function wp(e){let t=o.tokens.length;return jt()?!0:(hr(t,-1,e),!1)}function hr(e,t,r){if(W&&(n._in&n.PRECEDENCE_MASK)>t&&!ve()&&(ge(l._as)||ge(l._satisfies))){let i=Y(1);fe(),j(i),er(),hr(e,t,r);return}let s=o.type&n.PRECEDENCE_MASK;if(s>0&&(!r||!c(n._in))&&s>t){let i=o.type;I(),i===n.nullishCoalescing&&(o.tokens[o.tokens.length-1].nullishStartIndex=e);let a=o.tokens.length;jt(),hr(a,i&n.IS_RIGHT_ASSOCIATIVE?s-1:s,r),i===n.nullishCoalescing&&(o.tokens[e].numNullishCoalesceStarts++,o.tokens[o.tokens.length-1].numNullishCoalesceEnds++),hr(e,t,r)}}function jt(){if(W&&!Ft&&d(n.lessThan))return u1(),!1;if(T(l._module)&&ao()===p.leftCurlyBrace&&!zn())return Fp(),!1;if(o.type&n.IS_PREFIX)return I(),jt(),!1;if(Yo())return!0;for(;o.type&n.IS_POSTFIX&&!Se();)o.type===n.preIncDec&&(o.type=n.postIncDec),I();return!1}function Yo(){let e=o.tokens.length;return We()?!0:($o(e),o.tokens.length>e&&o.tokens[e].isOptionalChainStart&&(o.tokens[o.tokens.length-1].isOptionalChainEnd=!0),!1)}function $o(e,t=!1){Z?K1(e,t):Ko(e,t)}function Ko(e,t=!1){let r=new qo(!1);do kp(e,t,r);while(!r.stop&&!o.error)}function kp(e,t,r){W?d1(e,t,r):Z?G1(e,t,r):Qn(e,t,r)}function Qn(e,t,r){if(!t&&d(n.doubleColon))Wo(),r.stop=!0,$o(e,t);else if(c(n.questionDot)){if(o.tokens[e].isOptionalChainStart=!0,t&&ae()===n.parenL){r.stop=!0;return}I(),o.tokens[o.tokens.length-1].subscriptStartIndex=e,d(n.bracketL)?(Be(),B(n.bracketR)):d(n.parenL)?Ze():gr()}else if(d(n.dot))o.tokens[o.tokens.length-1].subscriptStartIndex=e,gr();else if(d(n.bracketL))o.tokens[o.tokens.length-1].subscriptStartIndex=e,Be(),B(n.bracketR);else if(!t&&c(n.parenL))if(Ho()){let s=o.snapshot(),i=o.tokens.length;I(),o.tokens[o.tokens.length-1].subscriptStartIndex=e;let a=vt();o.tokens[o.tokens.length-1].contextId=a,Ze(),o.tokens[o.tokens.length-1].contextId=a,xp()&&(o.restoreFromSnapshot(s),r.stop=!0,o.scopeDepth++,ut(),yp(i))}else{I(),o.tokens[o.tokens.length-1].subscriptStartIndex=e;let s=vt();o.tokens[o.tokens.length-1].contextId=s,Ze(),o.tokens[o.tokens.length-1].contextId=s}else c(n.backQuote)?fr():r.stop=!0}function Ho(){return o.tokens[o.tokens.length-1].contextualKeyword===l._async&&!Se()}function Ze(){let e=!0;for(;!d(n.parenR)&&!o.error;){if(e)e=!1;else if(B(n.comma),d(n.parenR))break;H1(!1)}}function xp(){return c(n.colon)||c(n.arrow)}function yp(e){W?_1():Z&&q1(),B(n.arrow),$t(e)}function Wo(){let e=o.tokens.length;We(),$o(e,!0)}function We(){if(d(n.modulo))return P(),!1;if(c(n.jsxText)||c(n.jsxEmptyText))return It(),!1;if(c(n.lessThan)&&Ft)return o.type=n.jsxTagStart,Jo(),I(),!1;let e=o.potentialArrowAt===o.start;switch(o.type){case n.slash:case n.assign:ga();case n._super:case n._this:case n.regexp:case n.num:case n.bigint:case n.decimal:case n.string:case n._null:case n._true:case n._false:return I(),!1;case n._import:return I(),c(n.dot)&&(o.tokens[o.tokens.length-1].type=n.name,I(),P()),!1;case n.name:{let t=o.tokens.length,r=o.start,s=o.contextualKeyword;return P(),s===l._await?(Lp(),!1):s===l._async&&c(n._function)&&!Se()?(I(),lt(r,!1),!1):e&&s===l._async&&!Se()&&c(n.name)?(o.scopeDepth++,Ve(!1),B(n.arrow),$t(t),!0):c(n._do)&&!Se()?(I(),ht(),!1):e&&!Se()&&c(n.arrow)?(o.scopeDepth++,Ar(!1),B(n.arrow),$t(t),!0):(o.tokens[o.tokens.length-1].identifierRole=N.Access,!1)}case n._do:return I(),ht(),!1;case n.parenL:return P1(e);case n.bracketL:return I(),U1(n.bracketR,!0),!1;case n.braceL:return En(!1,!1),!1;case n._function:return vp(),!1;case n.at:Br();case n._class:return pt(!1),!1;case n._new:return _p(),!1;case n.backQuote:return fr(),!1;case n.doubleColon:return I(),Wo(),!1;case n.hash:{let t=ao();return ct[t]||t===p.backslash?gr():I(),!1}default:return H(),!1}}function gr(){d(n.hash),P()}function vp(){let e=o.start;P(),d(n.dot)&&P(),lt(e,!1)}function It(){I()}function wn(){B(n.parenL),Be(),B(n.parenR)}function P1(e){let t=o.snapshot(),r=o.tokens.length;B(n.parenL);let s=!0;for(;!c(n.parenR)&&!o.error;){if(s)s=!1;else if(B(n.comma),c(n.parenR))break;if(c(n.ellipsis)){bo(!1),zo();break}else Ee(!1,!0)}return B(n.parenR),e&&Dp()&&dr()?(o.restoreFromSnapshot(t),o.scopeDepth++,ut(),dr(),$t(r),o.error?(o.restoreFromSnapshot(t),P1(!1),!1):!0):!1}function Dp(){return c(n.colon)||!Se()}function dr(){return W?S1():Z?$1():d(n.arrow)}function zo(){(W||Z)&&F1()}function _p(){if(B(n._new),d(n.dot)){P();return}bp(),Z&&J1(),d(n.parenL)&&U1(n.parenR)}function bp(){Wo(),d(n.questionDot)}function fr(){for(et(),et();!c(n.backQuote)&&!o.error;)B(n.dollarBraceL),Be(),et(),et();I()}function En(e,t){let r=vt(),s=!0;for(I(),o.tokens[o.tokens.length-1].contextId=r;!d(n.braceR)&&!o.error;){if(s)s=!1;else if(B(n.comma),d(n.braceR))break;let i=!1;if(c(n.ellipsis)){let a=o.tokens.length;if(_o(),e&&(o.tokens.length===a+2&&Ar(t),d(n.braceR)))break;continue}e||(i=d(n.star)),!e&&T(l._async)?(i&&H(),P(),c(n.colon)||c(n.parenL)||c(n.braceR)||c(n.eq)||c(n.comma)||(c(n.star)&&(I(),i=!0),bt(r))):bt(r),Rp(e,t,r)}o.tokens[o.tokens.length-1].contextId=r}function Sp(e){return!e&&(c(n.string)||c(n.num)||c(n.bracketL)||c(n.name)||!!(o.type&n.IS_KEYWORD))}function Tp(e,t){let r=o.start;return c(n.parenL)?(e&&H(),mr(r,!1),!0):Sp(e)?(bt(t),mr(r,!1),!0):!1}function Np(e,t){if(d(n.colon)){e?hn(t):Ee(!1);return}let r;e?o.scopeDepth===0?r=N.ObjectShorthandTopLevelDeclaration:t?r=N.ObjectShorthandBlockScopedDeclaration:r=N.ObjectShorthandFunctionScopedDeclaration:r=N.ObjectShorthand,o.tokens[o.tokens.length-1].identifierRole=r,hn(t,!0)}function Rp(e,t,r){W?y1():Z&&j1(),Tp(e,r)||Np(e,t)}function bt(e){Z&&Er(),d(n.bracketL)?(o.tokens[o.tokens.length-1].contextId=e,Ee(),B(n.bracketR),o.tokens[o.tokens.length-1].contextId=e):(c(n.num)||c(n.string)||c(n.bigint)||c(n.decimal)?We():gr(),o.tokens[o.tokens.length-1].identifierRole=N.ObjectKey,o.tokens[o.tokens.length-1].contextId=e)}function mr(e,t){let r=vt();o.scopeDepth++;let s=o.tokens.length;ut(t,r),Vo(e,r);let a=o.tokens.length;o.scopes.push(new Pe(s,a,!0)),o.scopeDepth--}function $t(e){St(!0);let t=o.tokens.length;o.scopes.push(new Pe(e,t,!0)),o.scopeDepth--}function Vo(e,t=0){W?g1(e,t):Z?O1(t):St(!1,t)}function St(e,t=0){e&&!c(n.braceL)?Ee():ht(!0,t)}function U1(e,t=!1){let r=!0;for(;!d(e)&&!o.error;){if(r)r=!1;else if(B(n.comma),d(e))break;H1(t)}}function H1(e){e&&c(n.comma)||(c(n.ellipsis)?(_o(),zo()):c(n.question)?I():Ee(!1,!0))}function P(){I(),o.tokens[o.tokens.length-1].type=n.name}function Lp(){jt()}function Mp(){I(),!c(n.semi)&&!Se()&&(d(n.star),Ee())}function Fp(){le(l._module),B(n.braceL),qt(n.braceR)}function Pp(e){return(e.type===n.name||!!(e.type&n.IS_KEYWORD))&&e.contextualKeyword!==l._from}function rt(e){let t=Y(0);B(e||n.colon),He(),j(t)}function W1(){B(n.modulo),le(l._checks),d(n.parenL)&&(Be(),B(n.parenR))}function ei(){let e=Y(0);B(n.colon),c(n.modulo)?W1():(He(),c(n.modulo)&&W1()),j(e)}function Up(){I(),ti(!0)}function Hp(){I(),P(),c(n.lessThan)&&ze(),B(n.parenL),Xo(),B(n.parenR),ei(),ie()}function Zo(){c(n._class)?Up():c(n._function)?Hp():c(n._var)?Op():ge(l._module)?d(n.dot)?jp():Gp():T(l._type)?qp():T(l._opaque)?Yp():T(l._interface)?$p():c(n._export)?Jp():H()}function Op(){I(),tA(),ie()}function Gp(){for(c(n.string)?We():P(),B(n.braceL);!c(n.braceR)&&!o.error;)c(n._import)?(I(),Ai()):H();B(n.braceR)}function Jp(){B(n._export),d(n._default)?c(n._function)||c(n._class)?Zo():(He(),ie()):c(n._var)||c(n._function)||c(n._class)||T(l._opaque)?Zo():c(n.star)||c(n.braceL)||T(l._interface)||T(l._type)||T(l._opaque)?ai():H()}function jp(){le(l._exports),ft(),ie()}function qp(){I(),ri()}function Yp(){I(),si(!0)}function $p(){I(),ti()}function ti(e=!1){if(kr(),c(n.lessThan)&&ze(),d(n._extends))do Ir();while(!e&&d(n.comma));if(T(l._mixins)){I();do Ir();while(d(n.comma))}if(T(l._implements)){I();do Ir();while(d(n.comma))}Qr(e,!1,e)}function Ir(){Z1(!1),c(n.lessThan)&&Tt()}function ni(){ti()}function kr(){P()}function ri(){kr(),c(n.lessThan)&&ze(),rt(n.eq),ie()}function si(e){le(l._type),kr(),c(n.lessThan)&&ze(),c(n.colon)&&rt(n.colon),e||rt(n.eq),ie()}function Kp(){Er(),tA(),d(n.eq)&&He()}function ze(){let e=Y(0);c(n.lessThan)||c(n.typeParameterStart)?I():H();do Kp(),c(n.greaterThan)||B(n.comma);while(!c(n.greaterThan)&&!o.error);B(n.greaterThan),j(e)}function Tt(){let e=Y(0);for(B(n.lessThan);!c(n.greaterThan)&&!o.error;)He(),c(n.greaterThan)||B(n.comma);B(n.greaterThan),j(e)}function Wp(){if(le(l._interface),d(n._extends))do Ir();while(d(n.comma));Qr(!1,!1,!1)}function oi(){c(n.num)||c(n.string)?We():P()}function zp(){ae()===n.colon?(oi(),rt()):He(),B(n.bracketR),rt()}function Vp(){oi(),B(n.bracketR),B(n.bracketR),c(n.lessThan)||c(n.parenL)?ii():(d(n.question),rt())}function ii(){for(c(n.lessThan)&&ze(),B(n.parenL);!c(n.parenR)&&!c(n.ellipsis)&&!o.error;)Cr(),c(n.parenR)||B(n.comma);d(n.ellipsis)&&Cr(),B(n.parenR),rt()}function Zp(){ii()}function Qr(e,t,r){let s;for(t&&c(n.braceBarL)?(B(n.braceBarL),s=n.braceBarR):(B(n.braceL),s=n.braceR);!c(s)&&!o.error;){if(r&&T(l._proto)){let i=ae();i!==n.colon&&i!==n.question&&(I(),e=!1)}if(e&&T(l._static)){let i=ae();i!==n.colon&&i!==n.question&&I()}if(Er(),d(n.bracketL))d(n.bracketL)?Vp():zp();else if(c(n.parenL)||c(n.lessThan))Zp();else{if(T(l._get)||T(l._set)){let i=ae();(i===n.name||i===n.string||i===n.num)&&I()}Xp()}ef()}B(s)}function Xp(){if(c(n.ellipsis)){if(B(n.ellipsis),d(n.comma)||d(n.semi),c(n.braceR))return;He()}else oi(),c(n.lessThan)||c(n.parenL)?ii():(d(n.question),rt())}function ef(){!d(n.semi)&&!d(n.comma)&&!c(n.braceR)&&!c(n.braceBarR)&&H()}function Z1(e){for(e||P();d(n.dot);)P()}function tf(){Z1(!0),c(n.lessThan)&&Tt()}function nf(){B(n._typeof),X1()}function rf(){for(B(n.bracketL);o.pos<k.length&&!c(n.bracketR)&&(He(),!c(n.bracketR));)B(n.comma);B(n.bracketR)}function Cr(){let e=ae();e===n.colon||e===n.question?(P(),d(n.question),rt()):He()}function Xo(){for(;!c(n.parenR)&&!c(n.ellipsis)&&!o.error;)Cr(),c(n.parenR)||B(n.comma);d(n.ellipsis)&&Cr()}function X1(){let e=!1,t=o.noAnonFunctionType;switch(o.type){case n.name:{if(T(l._interface)){Wp();return}P(),tf();return}case n.braceL:Qr(!1,!1,!1);return;case n.braceBarL:Qr(!1,!0,!1);return;case n.bracketL:rf();return;case n.lessThan:ze(),B(n.parenL),Xo(),B(n.parenR),B(n.arrow),He();return;case n.parenL:if(I(),!c(n.parenR)&&!c(n.ellipsis))if(c(n.name)){let r=ae();e=r!==n.question&&r!==n.colon}else e=!0;if(e)if(o.noAnonFunctionType=!1,He(),o.noAnonFunctionType=t,o.noAnonFunctionType||!(c(n.comma)||c(n.parenR)&&ae()===n.arrow)){B(n.parenR);return}else d(n.comma);Xo(),B(n.parenR),B(n.arrow),He();return;case n.minus:I(),It();return;case n.string:case n.num:case n._true:case n._false:case n._null:case n._this:case n._void:case n.star:I();return;default:if(o.type===n._typeof){nf();return}else if(o.type&n.IS_KEYWORD){I(),o.tokens[o.tokens.length-1].type=n.name;return}}H()}function sf(){for(X1();!Se()&&(c(n.bracketL)||c(n.questionDot));)d(n.questionDot),B(n.bracketL),d(n.bracketR)||(He(),B(n.bracketR))}function eA(){d(n.question)?eA():sf()}function z1(){eA(),!o.noAnonFunctionType&&d(n.arrow)&&He()}function V1(){for(d(n.bitwiseAND),z1();d(n.bitwiseAND);)z1()}function of(){for(d(n.bitwiseOR),V1();d(n.bitwiseOR);)V1()}function He(){of()}function ft(){rt()}function tA(){P(),c(n.colon)&&ft()}function Er(){(c(n.plus)||c(n.minus))&&(I(),o.tokens[o.tokens.length-1].isType=!0)}function O1(e){c(n.colon)&&ei(),St(!1,e)}function G1(e,t,r){if(c(n.questionDot)&&ae()===n.lessThan){if(t){r.stop=!0;return}I(),Tt(),B(n.parenL),Ze();return}else if(!t&&c(n.lessThan)){let s=o.snapshot();if(Tt(),B(n.parenL),Ze(),o.error)o.restoreFromSnapshot(s);else return}Qn(e,t,r)}function J1(){if(c(n.lessThan)){let e=o.snapshot();Tt(),o.error&&o.restoreFromSnapshot(e)}}function nA(){if(c(n.name)&&o.contextualKeyword===l._interface){let e=Y(0);return I(),ni(),j(e),!0}else if(T(l._enum))return gA(),!0;return!1}function rA(){return T(l._enum)?(gA(),!0):!1}function sA(e){if(e===l._declare){if(c(n._class)||c(n.name)||c(n._function)||c(n._var)||c(n._export)){let t=Y(1);Zo(),j(t)}}else if(c(n.name)){if(e===l._interface){let t=Y(1);ni(),j(t)}else if(e===l._type){let t=Y(1);ri(),j(t)}else if(e===l._opaque){let t=Y(1);si(!1),j(t)}}ie()}function oA(){return T(l._type)||T(l._interface)||T(l._opaque)||T(l._enum)}function iA(){return c(n.name)&&(o.contextualKeyword===l._type||o.contextualKeyword===l._interface||o.contextualKeyword===l._opaque||o.contextualKeyword===l._enum)}function aA(){if(T(l._type)){let e=Y(1);I(),c(n.braceL)?(xr(),Kt()):ri(),j(e)}else if(T(l._opaque)){let e=Y(1);I(),si(!1),j(e)}else if(T(l._interface)){let e=Y(1);I(),ni(),j(e)}else Le(!0)}function AA(){return c(n.star)||T(l._type)&&ae()===n.star}function cA(){if(ge(l._type)){let e=Y(2);wr(),j(e)}else wr()}function lA(e){if(e&&c(n.lessThan)&&Tt(),T(l._implements)){let t=Y(0);I(),o.tokens[o.tokens.length-1].type=n._implements;do kr(),c(n.lessThan)&&Tt();while(d(n.comma));j(t)}}function j1(){c(n.lessThan)&&(ze(),c(n.parenL)||H())}function e1(){let e=Y(0);d(n.question),c(n.colon)&&ft(),j(e)}function uA(){if(c(n._typeof)||T(l._type)){let e=At();(Pp(e)||e.type===n.braceL||e.type===n.star)&&I()}}function pA(){let e=o.contextualKeyword===l._type||o.type===n._typeof;e?I():P(),T(l._as)&&!Pt(l._as)?(P(),e&&!c(n.name)&&!(o.type&n.IS_KEYWORD)||P()):(e&&(c(n.name)||o.type&n.IS_KEYWORD)&&P(),ge(l._as)&&P())}function fA(){if(c(n.lessThan)){let e=Y(0);ze(),j(e)}}function hA(){c(n.colon)&&ft()}function q1(){if(c(n.colon)){let e=o.noAnonFunctionType;o.noAnonFunctionType=!0,ft(),o.noAnonFunctionType=e}}function Y1(e,t){if(c(n.lessThan)){let r=o.snapshot(),s=Ke(e,t);if(o.error)o.restoreFromSnapshot(r),o.type=n.typeParameterStart;else return s;let i=Y(0);if(ze(),j(i),s=Ke(e,t),s)return!0;H()}return Ke(e,t)}function $1(){if(c(n.colon)){let e=Y(0),t=o.snapshot(),r=o.noAnonFunctionType;o.noAnonFunctionType=!0,ei(),o.noAnonFunctionType=r,Se()&&H(),c(n.arrow)||H(),o.error&&o.restoreFromSnapshot(t),j(e)}return d(n.arrow)}function K1(e,t=!1){if(o.tokens[o.tokens.length-1].contextualKeyword===l._async&&c(n.lessThan)){let r=o.snapshot();if(af()&&!o.error)return;o.restoreFromSnapshot(r)}Ko(e,t)}function af(){o.scopeDepth++;let e=o.tokens.length;return ut(),dr()?($t(e),!0):!1}function gA(){le(l._enum),o.tokens[o.tokens.length-1].type=n._enum,P(),Af()}function Af(){ge(l._of)&&I(),B(n.braceL),cf(),B(n.braceR)}function cf(){for(;!c(n.braceR)&&!o.error&&!d(n.ellipsis);)lf(),c(n.braceR)||B(n.comma)}function lf(){P(),d(n.eq)&&I()}function BA(){if(qt(n.eof),o.scopes.push(new Pe(0,o.tokens.length,!0)),o.scopeDepth!==0)throw new Error(`Invalid scope depth at end of file: ${o.scopeDepth}`);return new vr(o.tokens,o.scopes)}function Le(e){Z&&nA()||(c(n.at)&&Br(),uf(e))}function uf(e){if(W&&Q1())return;let t=o.type;switch(t){case n._break:case n._continue:ff();return;case n._debugger:hf();return;case n._do:gf();return;case n._for:df();return;case n._function:if(ae()===n.dot)break;e||H(),Bf();return;case n._class:e||H(),pt(!0);return;case n._if:If();return;case n._return:Qf();return;case n._switch:Cf();return;case n._throw:wf();return;case n._try:xf();return;case n._let:case n._const:e||H();case n._var:Cn(t!==n._var);return;case n._while:yf();return;case n.braceL:ht();return;case n.semi:vf();return;case n._export:case n._import:{let i=ae();if(i===n.parenL||i===n.dot)break;I(),t===n._import?Ai():ai();return}case n.name:if(o.contextualKeyword===l._async){let i=o.start,a=o.snapshot();if(I(),c(n._function)&&!Se()){B(n._function),lt(i,!0);return}else o.restoreFromSnapshot(a)}else if(o.contextualKeyword===l._using&&!zn()&&ae()===n.name){Cn(!0);return}else if(IA()){le(l._await),Cn(!0);return}default:break}let r=o.tokens.length;Be();let s=null;if(o.tokens.length===r+1){let i=o.tokens[o.tokens.length-1];i.type===n.name&&(s=i.contextualKeyword)}if(s==null){ie();return}d(n.colon)?Df():_f(s)}function IA(){if(!T(l._await))return!1;let e=o.snapshot();return I(),!T(l._using)||ve()?(o.restoreFromSnapshot(e),!1):(I(),!c(n.name)||ve()?(o.restoreFromSnapshot(e),!1):(o.restoreFromSnapshot(e),!0))}function Br(){for(;c(n.at);)QA()}function QA(){if(I(),d(n.parenL))Be(),B(n.parenR);else{for(P();d(n.dot);)P();pf()}}function pf(){W?T1():Oo()}function Oo(){d(n.parenL)&&Ze()}function ff(){I(),$e()||(P(),ie())}function hf(){I(),ie()}function gf(){I(),Le(!1),B(n._while),wn(),d(n.semi)}function df(){o.scopeDepth++;let e=o.tokens.length;Ef();let t=o.tokens.length;o.scopes.push(new Pe(e,t,!1)),o.scopeDepth--}function mf(){return!(!T(l._using)||Pt(l._of))}function Ef(){I();let e=!1;if(T(l._await)&&(e=!0,I()),B(n.parenL),c(n.semi)){e&&H(),ci();return}let t=IA();if(t||c(n._var)||c(n._let)||c(n._const)||mf()){if(t&&le(l._await),I(),CA(!0,o.type!==n._var),c(n._in)||T(l._of)){dA(e);return}ci();return}if(Be(!0),c(n._in)||T(l._of)){dA(e);return}e&&H(),ci()}function Bf(){let e=o.start;I(),lt(e,!0)}function If(){I(),wn(),Le(!1),d(n._else)&&Le(!1)}function Qf(){I(),$e()||(Be(),ie())}function Cf(){I(),wn(),o.scopeDepth++;let e=o.tokens.length;for(B(n.braceL);!c(n.braceR)&&!o.error;)if(c(n._case)||c(n._default)){let r=c(n._case);I(),r&&Be(),B(n.colon)}else Le(!0);I();let t=o.tokens.length;o.scopes.push(new Pe(e,t,!1)),o.scopeDepth--}function wf(){I(),Be(),ie()}function kf(){gn(!0),W&&_t()}function xf(){if(I(),ht(),c(n._catch)){I();let e=null;if(c(n.parenL)&&(o.scopeDepth++,e=o.tokens.length,B(n.parenL),kf(),B(n.parenR)),ht(),e!=null){let t=o.tokens.length;o.scopes.push(new Pe(e,t,!1)),o.scopeDepth--}}d(n._finally)&&ht()}function Cn(e){I(),CA(!1,e),ie()}function yf(){I(),wn(),Le(!1)}function vf(){I()}function Df(){Le(!0)}function _f(e){W?w1(e):Z?sA(e):ie()}function ht(e=!1,t=0){let r=o.tokens.length;o.scopeDepth++,B(n.braceL),t&&(o.tokens[o.tokens.length-1].contextId=t),qt(n.braceR),t&&(o.tokens[o.tokens.length-1].contextId=t);let s=o.tokens.length;o.scopes.push(new Pe(r,s,e)),o.scopeDepth--}function qt(e){for(;!d(e)&&!o.error;)Le(!0)}function ci(){B(n.semi),c(n.semi)||Be(),B(n.semi),c(n.parenR)||Be(),B(n.parenR),Le(!1)}function dA(e){e?ge(l._of):I(),Be(),B(n.parenR),Le(!1)}function CA(e,t){for(;;){if(bf(t),d(n.eq)){let r=o.tokens.length-1;Ee(e),o.tokens[r].rhsEndIndex=o.tokens.length}if(!d(n.comma))break}}function bf(e){gn(e),W?D1():Z&&hA()}function lt(e,t,r=!1){c(n.star)&&I(),t&&!r&&!c(n.name)&&!c(n._yield)&&H();let s=null;c(n.name)&&(t||(s=o.tokens.length,o.scopeDepth++),Ve(!1));let i=o.tokens.length;o.scopeDepth++,ut(),Vo(e);let a=o.tokens.length;o.scopes.push(new Pe(i,a,!0)),o.scopeDepth--,s!==null&&(o.scopes.push(new Pe(s,a,!0)),o.scopeDepth--)}function ut(e=!1,t=0){W?v1():Z&&fA(),B(n.parenL),t&&(o.tokens[o.tokens.length-1].contextId=t),dn(n.parenR,!1,!1,e,t),t&&(o.tokens[o.tokens.length-1].contextId=t)}function pt(e,t=!1){let r=vt();I(),o.tokens[o.tokens.length-1].contextId=r,o.tokens[o.tokens.length-1].isExpression=!e;let s=null;e||(s=o.tokens.length,o.scopeDepth++),Rf(e,t),Lf();let i=o.tokens.length;if(Sf(r),!o.error&&(o.tokens[i].contextId=r,o.tokens[o.tokens.length-1].contextId=r,s!==null)){let a=o.tokens.length;o.scopes.push(new Pe(s,a,!1)),o.scopeDepth--}}function wA(){return c(n.eq)||c(n.semi)||c(n.braceR)||c(n.bang)||c(n.colon)}function kA(){return c(n.parenL)||c(n.lessThan)}function Sf(e){for(B(n.braceL);!d(n.braceR)&&!o.error;){if(d(n.semi))continue;if(c(n.at)){QA();continue}let t=o.start;Tf(t,e)}}function Tf(e,t){W&&mn([l._declare,l._public,l._protected,l._private,l._override]);let r=!1;if(c(n.name)&&o.contextualKeyword===l._static){if(P(),kA()){xn(e,!1);return}else if(wA()){yr();return}if(o.tokens[o.tokens.length-1].type=n._static,r=!0,c(n.braceL)){o.tokens[o.tokens.length-1].contextId=t,ht();return}}Nf(e,r,t)}function Nf(e,t,r){if(W&&C1(t))return;if(d(n.star)){kn(r),xn(e,!1);return}kn(r);let s=!1,i=o.tokens[o.tokens.length-1];i.contextualKeyword===l._constructor&&(s=!0),mA(),kA()?xn(e,s):wA()?yr():i.contextualKeyword===l._async&&!$e()?(o.tokens[o.tokens.length-1].type=n._async,c(n.star)&&I(),kn(r),mA(),xn(e,!1)):(i.contextualKeyword===l._get||i.contextualKeyword===l._set)&&!($e()&&c(n.star))?(i.contextualKeyword===l._get?o.tokens[o.tokens.length-1].type=n._get:o.tokens[o.tokens.length-1].type=n._set,kn(r),xn(e,!1)):i.contextualKeyword===l._accessor&&!$e()?(kn(r),yr()):$e()?yr():H()}function xn(e,t){W?Qt():Z&&c(n.lessThan)&&ze(),mr(e,t)}function kn(e){bt(e)}function mA(){if(W){let e=Y(0);d(n.question),j(e)}}function yr(){if(W?(Xn(n.bang),_t()):Z&&c(n.colon)&&ft(),c(n.eq)){let e=o.tokens.length;I(),Ee(),o.tokens[e].rhsEndIndex=o.tokens.length}ie()}function Rf(e,t=!1){W&&(!e||t)&&T(l._implements)||(c(n.name)&&Ve(!0),W?Qt():Z&&c(n.lessThan)&&ze())}function Lf(){let e=!1;d(n._extends)?(Yo(),e=!0):e=!1,W?x1(e):Z&&lA(e)}function ai(){let e=o.tokens.length-1;W&&m1()||(Uf()?Hf():Pf()?(P(),c(n.comma)&&ae()===n.star?(B(n.comma),B(n.star),le(l._as),P()):xA(),Kt()):d(n._default)?Mf():Gf()?Ff():(xr(),Kt()),o.tokens[e].rhsEndIndex=o.tokens.length)}function Mf(){if(W&&I1()||Z&&rA())return;let e=o.start;d(n._function)?lt(e,!0,!0):T(l._async)&&ae()===n._function?(ge(l._async),d(n._function),lt(e,!0,!0)):c(n._class)?pt(!0,!0):c(n.at)?(Br(),pt(!0,!0)):(Ee(),ie())}function Ff(){W?k1():Z?aA():Le(!0)}function Pf(){if(W&&Uo())return!1;if(Z&&iA())return!1;if(c(n.name))return o.contextualKeyword!==l._async;if(!c(n._default))return!1;let e=on(),t=At(),r=t.type===n.name&&t.contextualKeyword===l._from;if(t.type===n.comma)return!0;if(r){let s=k.charCodeAt(io(e+4));return s===p.quotationMark||s===p.apostrophe}return!1}function xA(){d(n.comma)&&xr()}function Kt(){ge(l._from)&&(We(),yA()),ie()}function Uf(){return Z?AA():c(n.star)}function Hf(){Z?cA():wr()}function wr(){B(n.star),T(l._as)?Of():Kt()}function Of(){I(),o.tokens[o.tokens.length-1].type=n._as,P(),xA(),Kt()}function Gf(){return W&&Uo()||Z&&oA()||o.type===n._var||o.type===n._const||o.type===n._let||o.type===n._function||o.type===n._class||T(l._async)||c(n.at)}function xr(){let e=!0;for(B(n.braceL);!d(n.braceR)&&!o.error;){if(e)e=!1;else if(B(n.comma),d(n.braceR))break;Jf()}}function Jf(){if(W){B1();return}P(),o.tokens[o.tokens.length-1].identifierRole=N.ExportAccess,ge(l._as)&&P()}function jf(){let e=o.snapshot();return le(l._module),ge(l._from)?T(l._from)?(o.restoreFromSnapshot(e),!0):(o.restoreFromSnapshot(e),!1):c(n.comma)?(o.restoreFromSnapshot(e),!1):(o.restoreFromSnapshot(e),!0)}function qf(){T(l._module)&&jf()&&I()}function Ai(){if(W&&c(n.name)&&ae()===n.eq){ur();return}if(W&&T(l._type)){let e=At();if(e.type===n.name&&e.contextualKeyword!==l._from){if(le(l._type),ae()===n.eq){ur();return}}else(e.type===n.star||e.type===n.braceL)&&le(l._type)}c(n.string)?We():(qf(),$f(),le(l._from),We()),yA(),ie()}function Yf(){return c(n.name)}function EA(){Ht()}function $f(){Z&&uA();let e=!0;if(!(Yf()&&(EA(),!d(n.comma)))){if(c(n.star)){I(),le(l._as),EA();return}for(B(n.braceL);!d(n.braceR)&&!o.error;){if(e)e=!1;else if(d(n.colon)&&H("ES2015 named imports do not destructure. Use another statement for destructuring after the import."),B(n.comma),d(n.braceR))break;Kf()}}}function Kf(){if(W){E1();return}if(Z){pA();return}Ht(),T(l._as)&&(o.tokens[o.tokens.length-1].identifierRole=N.ImportAccess,I(),Ht())}function yA(){(c(n._with)||T(l._assert)&&!ve())&&(I(),En(!1,!1))}function vA(){return o.pos===0&&k.charCodeAt(0)===p.numberSign&&k.charCodeAt(1)===p.exclamationMark&&co(2),Ao(),BA()}var vr=class{constructor(t,r){this.tokens=t,this.scopes=r}};function DA(e,t,r,s){if(s&&r)throw new Error("Cannot combine flow and typescript plugins.");la(e,t,r,s);let i=vA();if(o.error)throw ca(o.error);return i}function li(e){let t=e.currentIndex(),r=0,s=e.currentToken();do{let i=e.tokens[t];if(i.isOptionalChainStart&&r++,i.isOptionalChainEnd&&r--,r+=i.numNullishCoalesceStarts,r-=i.numNullishCoalesceEnds,i.contextualKeyword===l._await&&i.identifierRole==null&&i.scopeDepth===s.scopeDepth)return!0;t+=1}while(r>0&&t<e.tokens.length);return!1}var yn=class e{__init(){this.resultCode=""}__init2(){this.resultMappings=new Array(this.tokens.length)}__init3(){this.tokenIndex=0}constructor(t,r,s,i,a){this.code=t,this.tokens=r,this.isFlowEnabled=s,this.disableESTransforms=i,this.helperManager=a,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this)}snapshot(){return{resultCode:this.resultCode,tokenIndex:this.tokenIndex}}restoreToSnapshot(t){this.resultCode=t.resultCode,this.tokenIndex=t.tokenIndex}dangerouslyGetAndRemoveCodeSinceSnapshot(t){let r=this.resultCode.slice(t.resultCode.length);return this.resultCode=t.resultCode,r}reset(){this.resultCode="",this.resultMappings=new Array(this.tokens.length),this.tokenIndex=0}matchesContextualAtIndex(t,r){return this.matches1AtIndex(t,n.name)&&this.tokens[t].contextualKeyword===r}identifierNameAtIndex(t){return this.identifierNameForToken(this.tokens[t])}identifierNameAtRelativeIndex(t){return this.identifierNameForToken(this.tokenAtRelativeIndex(t))}identifierName(){return this.identifierNameForToken(this.currentToken())}identifierNameForToken(t){return this.code.slice(t.start,t.end)}rawCodeForToken(t){return this.code.slice(t.start,t.end)}stringValueAtIndex(t){return this.stringValueForToken(this.tokens[t])}stringValue(){return this.stringValueForToken(this.currentToken())}stringValueForToken(t){return this.code.slice(t.start+1,t.end-1)}matches1AtIndex(t,r){return this.tokens[t].type===r}matches2AtIndex(t,r,s){return this.tokens[t].type===r&&this.tokens[t+1].type===s}matches3AtIndex(t,r,s,i){return this.tokens[t].type===r&&this.tokens[t+1].type===s&&this.tokens[t+2].type===i}matches1(t){return this.tokens[this.tokenIndex].type===t}matches2(t,r){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r}matches3(t,r,s){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s}matches4(t,r,s,i){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s&&this.tokens[this.tokenIndex+3].type===i}matches5(t,r,s,i,a){return this.tokens[this.tokenIndex].type===t&&this.tokens[this.tokenIndex+1].type===r&&this.tokens[this.tokenIndex+2].type===s&&this.tokens[this.tokenIndex+3].type===i&&this.tokens[this.tokenIndex+4].type===a}matchesContextual(t){return this.matchesContextualAtIndex(this.tokenIndex,t)}matchesContextIdAndLabel(t,r){return this.matches1(t)&&this.currentToken().contextId===r}previousWhitespaceAndComments(){let t=this.code.slice(this.tokenIndex>0?this.tokens[this.tokenIndex-1].end:0,this.tokenIndex<this.tokens.length?this.tokens[this.tokenIndex].start:this.code.length);return this.isFlowEnabled&&(t=t.replace(/@flow/g,"")),t}replaceToken(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}replaceTokenTrimmingLeftWhitespace(t){this.resultCode+=this.previousWhitespaceAndComments().replace(/[^\r\n]/g,""),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=t,this.appendTokenSuffix(),this.tokenIndex++}removeInitialToken(){this.replaceToken("")}removeToken(){this.replaceTokenTrimmingLeftWhitespace("")}removeBalancedCode(){let t=0;for(;!this.isAtEnd();){if(this.matches1(n.braceL))t++;else if(this.matches1(n.braceR)){if(t===0)return;t--}this.removeToken()}}copyExpectedToken(t){if(this.tokens[this.tokenIndex].type!==t)throw new Error(`Expected token ${t}`);this.copyToken()}copyToken(){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}copyTokenWithPrefix(t){this.resultCode+=this.previousWhitespaceAndComments(),this.appendTokenPrefix(),this.resultCode+=t,this.resultMappings[this.tokenIndex]=this.resultCode.length,this.resultCode+=this.code.slice(this.tokens[this.tokenIndex].start,this.tokens[this.tokenIndex].end),this.appendTokenSuffix(),this.tokenIndex++}appendTokenPrefix(){let t=this.currentToken();if((t.numNullishCoalesceStarts||t.isOptionalChainStart)&&(t.isAsyncOperation=li(this)),!this.disableESTransforms){if(t.numNullishCoalesceStarts)for(let r=0;r<t.numNullishCoalesceStarts;r++)t.isAsyncOperation?(this.resultCode+="await ",this.resultCode+=this.helperManager.getHelperName("asyncNullishCoalesce")):this.resultCode+=this.helperManager.getHelperName("nullishCoalesce"),this.resultCode+="(";t.isOptionalChainStart&&(t.isAsyncOperation&&(this.resultCode+="await "),this.tokenIndex>0&&this.tokenAtRelativeIndex(-1).type===n._delete?t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChainDelete"):this.resultCode+=this.helperManager.getHelperName("optionalChainDelete"):t.isAsyncOperation?this.resultCode+=this.helperManager.getHelperName("asyncOptionalChain"):this.resultCode+=this.helperManager.getHelperName("optionalChain"),this.resultCode+="([")}}appendTokenSuffix(){let t=this.currentToken();if(t.isOptionalChainEnd&&!this.disableESTransforms&&(this.resultCode+="])"),t.numNullishCoalesceEnds&&!this.disableESTransforms)for(let r=0;r<t.numNullishCoalesceEnds;r++)this.resultCode+="))"}appendCode(t){this.resultCode+=t}currentToken(){return this.tokens[this.tokenIndex]}currentTokenCode(){let t=this.currentToken();return this.code.slice(t.start,t.end)}tokenAtRelativeIndex(t){return this.tokens[this.tokenIndex+t]}currentIndex(){return this.tokenIndex}nextToken(){if(this.tokenIndex===this.tokens.length)throw new Error("Unexpectedly reached end of input.");this.tokenIndex++}previousToken(){this.tokenIndex--}finish(){if(this.tokenIndex!==this.tokens.length)throw new Error("Tried to finish processing tokens before reaching the end.");return this.resultCode+=this.previousWhitespaceAndComments(),{code:this.resultCode,mappings:this.resultMappings}}isAtEnd(){return this.tokenIndex===this.tokens.length}};function pi(e,t,r,s){let i=t.snapshot(),a=Wf(t),A=[],u=[],h=[],g=null,f=[],m=[],Q=t.currentToken().contextId;if(Q==null)throw new Error("Expected non-null class context ID on class open-brace.");for(t.nextToken();!t.matchesContextIdAndLabel(n.braceR,Q);)if(t.matchesContextual(l._constructor)&&!t.currentToken().isType)({constructorInitializerStatements:A,constructorInsertPos:g}=_A(t));else if(t.matches1(n.semi))s||m.push({start:t.currentIndex(),end:t.currentIndex()+1}),t.nextToken();else if(t.currentToken().isType)t.nextToken();else{let w=t.currentIndex(),v=!1,x=!1,C=!1;for(;Dr(t.currentToken());)t.matches1(n._static)&&(v=!0),t.matches1(n.hash)&&(x=!0),(t.matches1(n._declare)||t.matches1(n._abstract))&&(C=!0),t.nextToken();if(v&&t.matches1(n.braceL)){ui(t,Q);continue}if(x){ui(t,Q);continue}if(t.matchesContextual(l._constructor)&&!t.currentToken().isType){({constructorInitializerStatements:A,constructorInsertPos:g}=_A(t));continue}let y=t.currentIndex();if(zf(t),t.matches1(n.lessThan)||t.matches1(n.parenL)){ui(t,Q);continue}for(;t.currentToken().isType;)t.nextToken();if(t.matches1(n.eq)){let D=t.currentIndex(),M=t.currentToken().rhsEndIndex;if(M==null)throw new Error("Expected rhsEndIndex on class field assignment.");for(t.nextToken();t.currentIndex()<M;)e.processToken();let R;v?(R=r.claimFreeName("__initStatic"),h.push(R)):(R=r.claimFreeName("__init"),u.push(R)),f.push({initializerName:R,equalsIndex:D,start:y,end:t.currentIndex()})}else(!s||C)&&m.push({start:w,end:t.currentIndex()})}return t.restoreToSnapshot(i),s?{headerInfo:a,constructorInitializerStatements:A,instanceInitializerNames:[],staticInitializerNames:[],constructorInsertPos:g,fields:[],rangesToRemove:m}:{headerInfo:a,constructorInitializerStatements:A,instanceInitializerNames:u,staticInitializerNames:h,constructorInsertPos:g,fields:f,rangesToRemove:m}}function ui(e,t){for(e.nextToken();e.currentToken().contextId!==t;)e.nextToken();for(;Dr(e.tokenAtRelativeIndex(-1));)e.previousToken()}function Wf(e){let t=e.currentToken(),r=t.contextId;if(r==null)throw new Error("Expected context ID on class token.");let s=t.isExpression;if(s==null)throw new Error("Expected isExpression on class token.");let i=null,a=!1;for(e.nextToken(),e.matches1(n.name)&&(i=e.identifierName());!e.matchesContextIdAndLabel(n.braceL,r);)e.matches1(n._extends)&&!e.currentToken().isType&&(a=!0),e.nextToken();return{isExpression:s,className:i,hasSuperclass:a}}function _A(e){let t=[];e.nextToken();let r=e.currentToken().contextId;if(r==null)throw new Error("Expected context ID on open-paren starting constructor params.");for(;!e.matchesContextIdAndLabel(n.parenR,r);)if(e.currentToken().contextId===r){if(e.nextToken(),Dr(e.currentToken())){for(e.nextToken();Dr(e.currentToken());)e.nextToken();let a=e.currentToken();if(a.type!==n.name)throw new Error("Expected identifier after access modifiers in constructor arg.");let A=e.identifierNameForToken(a);t.push(`this.${A} = ${A}`)}}else e.nextToken();for(e.nextToken();e.currentToken().isType;)e.nextToken();let s=e.currentIndex(),i=!1;for(;!e.matchesContextIdAndLabel(n.braceR,r);){if(!i&&e.matches2(n._super,n.parenL)){e.nextToken();let a=e.currentToken().contextId;if(a==null)throw new Error("Expected a context ID on the super call");for(;!e.matchesContextIdAndLabel(n.parenR,a);)e.nextToken();s=e.currentIndex(),i=!0}e.nextToken()}return e.nextToken(),{constructorInitializerStatements:t,constructorInsertPos:s}}function Dr(e){return[n._async,n._get,n._set,n.plus,n.minus,n._readonly,n._static,n._public,n._private,n._protected,n._override,n._abstract,n.star,n._declare,n.hash].includes(e.type)}function zf(e){if(e.matches1(n.bracketL)){let r=e.currentToken().contextId;if(r==null)throw new Error("Expected class context ID on computed name open bracket.");for(;!e.matchesContextIdAndLabel(n.bracketR,r);)e.nextToken();e.nextToken()}else e.nextToken()}function vn(e){if(e.removeInitialToken(),e.removeToken(),e.removeToken(),e.removeToken(),e.matches1(n.parenL))e.removeToken(),e.removeToken(),e.removeToken();else for(;e.matches1(n.dot);)e.removeToken(),e.removeToken()}var _r={typeDeclarations:new Set,valueDeclarations:new Set};function Dn(e){let t=new Set,r=new Set;for(let s=0;s<e.tokens.length;s++){let i=e.tokens[s];i.type===n.name&&Zn(i)&&(i.isType?t.add(e.identifierNameForToken(i)):r.add(e.identifierNameForToken(i)))}return{typeDeclarations:t,valueDeclarations:r}}function _n(e){let t=e.currentIndex();for(;!e.matches1AtIndex(t,n.braceR);)t++;return e.matchesContextualAtIndex(t+1,l._from)&&e.matches1AtIndex(t+2,n.string)}function gt(e){(e.matches2(n._with,n.braceL)||e.matches2(n.name,n.braceL)&&e.matchesContextual(l._assert))&&(e.removeToken(),e.removeToken(),e.removeBalancedCode(),e.removeToken())}function bn(e,t,r,s){if(!e||t)return!1;let i=r.currentToken();if(i.rhsEndIndex==null)throw new Error("Expected non-null rhsEndIndex on export token.");let a=i.rhsEndIndex-r.currentIndex();if(a!==3&&!(a===4&&r.matches1AtIndex(i.rhsEndIndex-1,n.semi)))return!1;let A=r.tokenAtRelativeIndex(2);if(A.type!==n.name)return!1;let u=r.identifierNameForToken(A);return s.typeDeclarations.has(u)&&!s.valueDeclarations.has(u)}var Sn=class e extends pe{__init(){this.hadExport=!1}__init2(){this.hadNamedExport=!1}__init3(){this.hadDefaultExport=!1}constructor(t,r,s,i,a,A,u,h,g,f,m,Q){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.nameManager=i,this.helperManager=a,this.reactHotLoaderTransformer=A,this.enableLegacyBabel5ModuleInterop=u,this.enableLegacyTypeScriptModuleInterop=h,this.isTypeScriptTransformEnabled=g,this.isFlowTransformEnabled=f,this.preserveDynamicImport=m,this.keepUnusedImports=Q,e.prototype.__init.call(this),e.prototype.__init2.call(this),e.prototype.__init3.call(this),this.declarationInfo=g?Dn(r):_r}getPrefixCode(){let t="";return this.hadExport&&(t+='Object.defineProperty(exports, "__esModule", {value: true});'),t}getSuffixCode(){return this.enableLegacyBabel5ModuleInterop&&this.hadDefaultExport&&!this.hadNamedExport?`
module.exports = exports.default;
`:""}process(){return this.tokens.matches3(n._import,n.name,n.eq)?this.processImportEquals():this.tokens.matches1(n._import)?(this.processImport(),!0):this.tokens.matches2(n._export,n.eq)?(this.tokens.replaceToken("module.exports"),!0):this.tokens.matches1(n._export)&&!this.tokens.currentToken().isType?(this.hadExport=!0,this.processExport()):this.tokens.matches2(n.name,n.postIncDec)&&this.processPostIncDec()?!0:this.tokens.matches1(n.name)||this.tokens.matches1(n.jsxName)?this.processIdentifier():this.tokens.matches1(n.eq)?this.processAssignment():this.tokens.matches1(n.assign)?this.processComplexAssignment():this.tokens.matches1(n.preIncDec)?this.processPreIncDec():!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.importProcessor.shouldAutomaticallyElideImportedName(t)?vn(this.tokens):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(n._import,n.parenL)){if(this.preserveDynamicImport){this.tokens.copyToken();return}let r=this.enableLegacyTypeScriptModuleInterop?"":`${this.helperManager.getHelperName("interopRequireWildcard")}(`;this.tokens.replaceToken(`Promise.resolve().then(() => ${r}require`);let s=this.tokens.currentToken().contextId;if(s==null)throw new Error("Expected context ID on dynamic import invocation.");for(this.tokens.copyToken();!this.tokens.matchesContextIdAndLabel(n.parenR,s);)this.rootTransformer.processToken();this.tokens.replaceToken(r?")))":"))");return}if(this.removeImportAndDetectIfShouldElide())this.tokens.removeToken();else{let r=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(r)),this.tokens.appendCode(this.importProcessor.claimImportCode(r))}gt(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}removeImportAndDetectIfShouldElide(){if(this.tokens.removeInitialToken(),this.tokens.matchesContextual(l._type)&&!this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._from))return this.removeRemainingImport(),!0;if(this.tokens.matches1(n.name)||this.tokens.matches1(n.star))return this.removeRemainingImport(),!1;if(this.tokens.matches1(n.string))return!1;let t=!1,r=!1;for(;!this.tokens.matches1(n.string);)(!t&&this.tokens.matches1(n.braceL)||this.tokens.matches1(n.comma))&&(this.tokens.removeToken(),this.tokens.matches1(n.braceR)||(r=!0),(this.tokens.matches2(n.name,n.comma)||this.tokens.matches2(n.name,n.braceR)||this.tokens.matches4(n.name,n.name,n.name,n.comma)||this.tokens.matches4(n.name,n.name,n.name,n.braceR))&&(t=!0)),this.tokens.removeToken();return this.keepUnusedImports?!1:this.isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?r&&!t:!1}removeRemainingImport(){for(;!this.tokens.matches1(n.string);)this.tokens.removeToken()}processIdentifier(){let t=this.tokens.currentToken();if(t.shadowsGlobal)return!1;if(t.identifierRole===N.ObjectShorthand)return this.processObjectShorthand();if(t.identifierRole!==N.Access)return!1;let r=this.importProcessor.getIdentifierReplacement(this.tokens.identifierNameForToken(t));if(!r)return!1;let s=this.tokens.currentIndex()+1;for(;s<this.tokens.tokens.length&&this.tokens.tokens[s].type===n.parenR;)s++;return this.tokens.tokens[s].type===n.parenL?this.tokens.tokenAtRelativeIndex(1).type===n.parenL&&this.tokens.tokenAtRelativeIndex(-1).type!==n._new?(this.tokens.replaceToken(`${r}.call(void 0, `),this.tokens.removeToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR)):this.tokens.replaceToken(`(0, ${r})`):this.tokens.replaceToken(r),!0}processObjectShorthand(){let t=this.tokens.identifierName(),r=this.importProcessor.getIdentifierReplacement(t);return r?(this.tokens.replaceToken(`${t}: ${r}`),!0):!1}processExport(){if(this.tokens.matches2(n._export,n._enum)||this.tokens.matches3(n._export,n._const,n._enum))return this.hadNamedExport=!0,!1;if(this.tokens.matches2(n._export,n._default))return this.tokens.matches3(n._export,n._default,n._enum)?(this.hadDefaultExport=!0,!1):(this.processExportDefault(),!0);if(this.tokens.matches2(n._export,n.braceL))return this.processExportBindings(),!0;if(this.tokens.matches2(n._export,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(n.braceL)){for(;!this.tokens.matches1(n.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(n._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(l._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),gt(this.tokens)),!0}if(this.hadNamedExport=!0,this.tokens.matches2(n._export,n._var)||this.tokens.matches2(n._export,n._let)||this.tokens.matches2(n._export,n._const))return this.processExportVar(),!0;if(this.tokens.matches2(n._export,n._function)||this.tokens.matches3(n._export,n.name,n._function))return this.processExportFunction(),!0;if(this.tokens.matches2(n._export,n._class)||this.tokens.matches3(n._export,n._abstract,n._class)||this.tokens.matches2(n._export,n.at))return this.processExportClass(),!0;if(this.tokens.matches2(n._export,n.star))return this.processExportStar(),!0;throw new Error("Unrecognized export syntax.")}processAssignment(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t-1];if(r.isType||r.type!==n.name||r.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,n.dot)||t>=2&&[n._var,n._let,n._const].includes(this.tokens.tokens[t-2].type))return!1;let s=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(r));return s?(this.tokens.copyToken(),this.tokens.appendCode(` ${s} =`),!0):!1}processComplexAssignment(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t-1];if(r.type!==n.name||r.shadowsGlobal||t>=2&&this.tokens.matches1AtIndex(t-2,n.dot))return!1;let s=this.importProcessor.resolveExportBinding(this.tokens.identifierNameForToken(r));return s?(this.tokens.appendCode(` = ${s}`),this.tokens.copyToken(),!0):!1}processPreIncDec(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t+1];if(r.type!==n.name||r.shadowsGlobal||t+2<this.tokens.tokens.length&&(this.tokens.matches1AtIndex(t+2,n.dot)||this.tokens.matches1AtIndex(t+2,n.bracketL)||this.tokens.matches1AtIndex(t+2,n.parenL)))return!1;let s=this.tokens.identifierNameForToken(r),i=this.importProcessor.resolveExportBinding(s);return i?(this.tokens.appendCode(`${i} = `),this.tokens.copyToken(),!0):!1}processPostIncDec(){let t=this.tokens.currentIndex(),r=this.tokens.tokens[t],s=this.tokens.tokens[t+1];if(r.type!==n.name||r.shadowsGlobal||t>=1&&this.tokens.matches1AtIndex(t-1,n.dot))return!1;let i=this.tokens.identifierNameForToken(r),a=this.importProcessor.resolveExportBinding(i);if(!a)return!1;let A=this.tokens.rawCodeForToken(s),u=this.importProcessor.getIdentifierReplacement(i)||i;if(A==="++")this.tokens.replaceToken(`(${u} = ${a} = ${u} + 1, ${u} - 1)`);else if(A==="--")this.tokens.replaceToken(`(${u} = ${a} = ${u} - 1, ${u} + 1)`);else throw new Error(`Unexpected operator: ${A}`);return this.tokens.removeToken(),!0}processExportDefault(){let t=!0;if(this.tokens.matches4(n._export,n._default,n._function,n.name)||this.tokens.matches5(n._export,n._default,n.name,n._function,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._async)){this.tokens.removeInitialToken(),this.tokens.removeToken();let r=this.processNamedFunction();this.tokens.appendCode(` exports.default = ${r};`)}else if(this.tokens.matches4(n._export,n._default,n._class,n.name)||this.tokens.matches5(n._export,n._default,n._abstract,n._class,n.name)||this.tokens.matches3(n._export,n._default,n.at)){this.tokens.removeInitialToken(),this.tokens.removeToken(),this.copyDecorators(),this.tokens.matches1(n._abstract)&&this.tokens.removeToken();let r=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.default = ${r};`)}else if(bn(this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))t=!1,this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.removeToken();else if(this.reactHotLoaderTransformer){let r=this.nameManager.claimFreeName("_default");this.tokens.replaceToken(`let ${r}; exports.`),this.tokens.copyToken(),this.tokens.appendCode(` = ${r} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(r)}else this.tokens.replaceToken("exports."),this.tokens.copyToken(),this.tokens.appendCode(" =");t&&(this.hadDefaultExport=!0)}copyDecorators(){for(;this.tokens.matches1(n.at);)if(this.tokens.copyToken(),this.tokens.matches1(n.parenL))this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR);else{for(this.tokens.copyExpectedToken(n.name);this.tokens.matches1(n.dot);)this.tokens.copyExpectedToken(n.dot),this.tokens.copyExpectedToken(n.name);this.tokens.matches1(n.parenL)&&(this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR))}}processExportVar(){this.isSimpleExportVar()?this.processSimpleExportVar():this.processComplexExportVar()}isSimpleExportVar(){let t=this.tokens.currentIndex();if(t++,t++,!this.tokens.matches1AtIndex(t,n.name))return!1;for(t++;t<this.tokens.tokens.length&&this.tokens.tokens[t].isType;)t++;return!!this.tokens.matches1AtIndex(t,n.eq)}processSimpleExportVar(){this.tokens.removeInitialToken(),this.tokens.copyToken();let t=this.tokens.identifierName();for(;!this.tokens.matches1(n.eq);)this.rootTransformer.processToken();let r=this.tokens.currentToken().rhsEndIndex;if(r==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<r;)this.rootTransformer.processToken();this.tokens.appendCode(`; exports.${t} = ${t}`)}processComplexExportVar(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.matches1(n.braceL);t&&this.tokens.appendCode("(");let r=0;for(;;)if(this.tokens.matches1(n.braceL)||this.tokens.matches1(n.dollarBraceL)||this.tokens.matches1(n.bracketL))r++,this.tokens.copyToken();else if(this.tokens.matches1(n.braceR)||this.tokens.matches1(n.bracketR))r--,this.tokens.copyToken();else{if(r===0&&!this.tokens.matches1(n.name)&&!this.tokens.currentToken().isType)break;if(this.tokens.matches1(n.eq)){let s=this.tokens.currentToken().rhsEndIndex;if(s==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<s;)this.rootTransformer.processToken()}else{let s=this.tokens.currentToken();if(Vn(s)){let i=this.tokens.identifierName(),a=this.importProcessor.getIdentifierReplacement(i);if(a===null)throw new Error(`Expected a replacement for ${i} in \`export var\` syntax.`);ha(s)&&(a=`${i}: ${a}`),this.tokens.replaceToken(a)}else this.rootTransformer.processToken()}}if(t){let s=this.tokens.currentToken().rhsEndIndex;if(s==null)throw new Error("Expected = token with an end index.");for(;this.tokens.currentIndex()<s;)this.rootTransformer.processToken();this.tokens.appendCode(")")}}processExportFunction(){this.tokens.replaceToken("");let t=this.processNamedFunction();this.tokens.appendCode(` exports.${t} = ${t};`)}processNamedFunction(){if(this.tokens.matches1(n._function))this.tokens.copyToken();else if(this.tokens.matches2(n.name,n._function)){if(!this.tokens.matchesContextual(l._async))throw new Error("Expected async keyword in function export.");this.tokens.copyToken(),this.tokens.copyToken()}if(this.tokens.matches1(n.star)&&this.tokens.copyToken(),!this.tokens.matches1(n.name))throw new Error("Expected identifier for exported function name.");let t=this.tokens.identifierName();if(this.tokens.copyToken(),this.tokens.currentToken().isType)for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return this.tokens.copyExpectedToken(n.parenL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),this.rootTransformer.processPossibleTypeRange(),this.tokens.copyExpectedToken(n.braceL),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.braceR),t}processExportClass(){this.tokens.removeInitialToken(),this.copyDecorators(),this.tokens.matches1(n._abstract)&&this.tokens.removeToken();let t=this.rootTransformer.processNamedClass();this.tokens.appendCode(` exports.${t} = ${t};`)}processExportBindings(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=_n(this.tokens),r=[];for(;;){if(this.tokens.matches1(n.braceR)){this.tokens.removeToken();break}let s=tt(this.tokens);for(;this.tokens.currentIndex()<s.endIndex;)this.tokens.removeToken();if(!(s.isType||!t&&this.shouldElideExportedIdentifier(s.leftName))){let a=s.rightName;a==="default"?this.hadDefaultExport=!0:this.hadNamedExport=!0;let A=s.leftName,u=this.importProcessor.getIdentifierReplacement(A);r.push(`exports.${a} = ${u||A};`)}if(this.tokens.matches1(n.braceR)){this.tokens.removeToken();break}if(this.tokens.matches2(n.comma,n.braceR)){this.tokens.removeToken(),this.tokens.removeToken();break}else if(this.tokens.matches1(n.comma))this.tokens.removeToken();else throw new Error(`Unexpected token: ${JSON.stringify(this.tokens.currentToken())}`)}if(this.tokens.matchesContextual(l._from)){this.tokens.removeToken();let s=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(s)),gt(this.tokens)}else this.tokens.appendCode(r.join(" "));this.tokens.matches1(n.semi)&&this.tokens.removeToken()}processExportStar(){for(this.tokens.removeInitialToken();!this.tokens.matches1(n.string);)this.tokens.removeToken();let t=this.tokens.stringValue();this.tokens.replaceTokenTrimmingLeftWhitespace(this.importProcessor.claimImportCode(t)),gt(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}shouldElideExportedIdentifier(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.declarationInfo.valueDeclarations.has(t)}};var Tn=class extends pe{constructor(t,r,s,i,a,A,u,h){super(),this.tokens=t,this.nameManager=r,this.helperManager=s,this.reactHotLoaderTransformer=i,this.isTypeScriptTransformEnabled=a,this.isFlowTransformEnabled=A,this.keepUnusedImports=u,this.nonTypeIdentifiers=a&&!u?nr(t,h):new Set,this.declarationInfo=a&&!u?Dn(t):_r,this.injectCreateRequireForImportRequire=!!h.injectCreateRequireForImportRequire}process(){if(this.tokens.matches3(n._import,n.name,n.eq))return this.processImportEquals();if(this.tokens.matches4(n._import,n.name,n.name,n.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){this.tokens.removeInitialToken();for(let t=0;t<7;t++)this.tokens.removeToken();return!0}if(this.tokens.matches2(n._export,n.eq))return this.tokens.replaceToken("module.exports"),!0;if(this.tokens.matches5(n._export,n._import,n.name,n.name,n.eq)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._type)){this.tokens.removeInitialToken();for(let t=0;t<8;t++)this.tokens.removeToken();return!0}if(this.tokens.matches1(n._import))return this.processImport();if(this.tokens.matches2(n._export,n._default))return this.processExportDefault();if(this.tokens.matches2(n._export,n.braceL))return this.processNamedExports();if(this.tokens.matches2(n._export,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._type)){if(this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.matches1(n.braceL)){for(;!this.tokens.matches1(n.braceR);)this.tokens.removeToken();this.tokens.removeToken()}else this.tokens.removeToken(),this.tokens.matches1(n._as)&&(this.tokens.removeToken(),this.tokens.removeToken());return this.tokens.matchesContextual(l._from)&&this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.string)&&(this.tokens.removeToken(),this.tokens.removeToken(),gt(this.tokens)),!0}return!1}processImportEquals(){let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.shouldAutomaticallyElideImportedName(t)?vn(this.tokens):this.injectCreateRequireForImportRequire?(this.tokens.replaceToken("const"),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.replaceToken(this.helperManager.getHelperName("require"))):this.tokens.replaceToken("const"),!0}processImport(){if(this.tokens.matches2(n._import,n.parenL))return!1;let t=this.tokens.snapshot();if(this.removeImportTypeBindings()){for(this.tokens.restoreToSnapshot(t);!this.tokens.matches1(n.string);)this.tokens.removeToken();this.tokens.removeToken(),gt(this.tokens),this.tokens.matches1(n.semi)&&this.tokens.removeToken()}return!0}removeImportTypeBindings(){if(this.tokens.copyExpectedToken(n._import),this.tokens.matchesContextual(l._type)&&!this.tokens.matches1AtIndex(this.tokens.currentIndex()+1,n.comma)&&!this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+1,l._from))return!0;if(this.tokens.matches1(n.string))return this.tokens.copyToken(),!1;this.tokens.matchesContextual(l._module)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._from)&&this.tokens.copyToken();let t=!1,r=!1,s=!1;if(this.tokens.matches1(n.name)&&(this.shouldAutomaticallyElideImportedName(this.tokens.identifierName())?(this.tokens.removeToken(),this.tokens.matches1(n.comma)&&this.tokens.removeToken()):(t=!0,this.tokens.copyToken(),this.tokens.matches1(n.comma)&&(s=!0,this.tokens.removeToken()))),this.tokens.matches1(n.star))this.shouldAutomaticallyElideImportedName(this.tokens.identifierNameAtRelativeIndex(2))?(this.tokens.removeToken(),this.tokens.removeToken(),this.tokens.removeToken()):(s&&this.tokens.appendCode(","),t=!0,this.tokens.copyExpectedToken(n.star),this.tokens.copyExpectedToken(n.name),this.tokens.copyExpectedToken(n.name));else if(this.tokens.matches1(n.braceL)){for(s&&this.tokens.appendCode(","),this.tokens.copyToken();!this.tokens.matches1(n.braceR);){r=!0;let i=tt(this.tokens);if(i.isType||this.shouldAutomaticallyElideImportedName(i.rightName)){for(;this.tokens.currentIndex()<i.endIndex;)this.tokens.removeToken();this.tokens.matches1(n.comma)&&this.tokens.removeToken()}else{for(t=!0;this.tokens.currentIndex()<i.endIndex;)this.tokens.copyToken();this.tokens.matches1(n.comma)&&this.tokens.copyToken()}}this.tokens.copyExpectedToken(n.braceR)}return this.keepUnusedImports?!1:this.isTypeScriptTransformEnabled?!t:this.isFlowTransformEnabled?r&&!t:!1}shouldAutomaticallyElideImportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&!this.nonTypeIdentifiers.has(t)}processExportDefault(){if(bn(this.isTypeScriptTransformEnabled,this.keepUnusedImports,this.tokens,this.declarationInfo))return this.tokens.removeInitialToken(),this.tokens.removeToken(),this.tokens.removeToken(),!0;if(!(this.tokens.matches4(n._export,n._default,n._function,n.name)||this.tokens.matches5(n._export,n._default,n.name,n._function,n.name)&&this.tokens.matchesContextualAtIndex(this.tokens.currentIndex()+2,l._async)||this.tokens.matches4(n._export,n._default,n._class,n.name)||this.tokens.matches5(n._export,n._default,n._abstract,n._class,n.name))&&this.reactHotLoaderTransformer){let r=this.nameManager.claimFreeName("_default");return this.tokens.replaceToken(`let ${r}; export`),this.tokens.copyToken(),this.tokens.appendCode(` ${r} =`),this.reactHotLoaderTransformer.setExtractedDefaultExportName(r),!0}return!1}processNamedExports(){if(!this.isTypeScriptTransformEnabled)return!1;this.tokens.copyExpectedToken(n._export),this.tokens.copyExpectedToken(n.braceL);let t=_n(this.tokens),r=!1;for(;!this.tokens.matches1(n.braceR);){let s=tt(this.tokens);if(s.isType||!t&&this.shouldElideExportedName(s.leftName)){for(;this.tokens.currentIndex()<s.endIndex;)this.tokens.removeToken();this.tokens.matches1(n.comma)&&this.tokens.removeToken()}else{for(r=!0;this.tokens.currentIndex()<s.endIndex;)this.tokens.copyToken();this.tokens.matches1(n.comma)&&this.tokens.copyToken()}}return this.tokens.copyExpectedToken(n.braceR),!this.keepUnusedImports&&t&&!r&&(this.tokens.removeToken(),this.tokens.removeToken(),gt(this.tokens)),!0}shouldElideExportedName(t){return this.isTypeScriptTransformEnabled&&!this.keepUnusedImports&&this.declarationInfo.typeDeclarations.has(t)&&!this.declarationInfo.valueDeclarations.has(t)}};var Nn=class extends pe{constructor(t,r,s){super(),this.rootTransformer=t,this.tokens=r,this.isImportsTransformEnabled=s}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(n._enum)?(this.processEnum(),!0):this.tokens.matches2(n._export,n._enum)?(this.processNamedExportEnum(),!0):this.tokens.matches3(n._export,n._default,n._enum)?(this.processDefaultExportEnum(),!0):!1}processNamedExportEnum(){if(this.isImportsTransformEnabled){this.tokens.removeInitialToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.tokens.appendCode(` exports.${t} = ${t};`)}else this.tokens.copyToken(),this.processEnum()}processDefaultExportEnum(){this.tokens.removeInitialToken(),this.tokens.removeToken();let t=this.tokens.identifierNameAtRelativeIndex(1);this.processEnum(),this.isImportsTransformEnabled?this.tokens.appendCode(` exports.default = ${t};`):this.tokens.appendCode(` export default ${t};`)}processEnum(){this.tokens.replaceToken("const"),this.tokens.copyExpectedToken(n.name);let t=!1;this.tokens.matchesContextual(l._of)&&(this.tokens.removeToken(),t=this.tokens.matchesContextual(l._symbol),this.tokens.removeToken());let r=this.tokens.matches3(n.braceL,n.name,n.eq);this.tokens.appendCode(' = require("flow-enums-runtime")');let s=!t&&!r;for(this.tokens.replaceTokenTrimmingLeftWhitespace(s?".Mirrored([":"({");!this.tokens.matches1(n.braceR);){if(this.tokens.matches1(n.ellipsis)){this.tokens.removeToken();break}this.processEnumElement(t,r),this.tokens.matches1(n.comma)&&this.tokens.copyToken()}this.tokens.replaceToken(s?"]);":"});")}processEnumElement(t,r){if(t){let s=this.tokens.identifierName();this.tokens.copyToken(),this.tokens.appendCode(`: Symbol("${s}")`)}else r?(this.tokens.copyToken(),this.tokens.replaceTokenTrimmingLeftWhitespace(":"),this.tokens.copyToken()):this.tokens.replaceToken(`"${this.tokens.identifierName()}"`)}};function Vf(e){let t,r=e[0],s=1;for(;s<e.length;){let i=e[s],a=e[s+1];if(s+=2,(i==="optionalAccess"||i==="optionalCall")&&r==null)return;i==="access"||i==="optionalAccess"?(t=r,r=a(r)):(i==="call"||i==="optionalCall")&&(r=a((...A)=>r.call(t,...A)),t=void 0)}return r}var br="jest",Zf=["mock","unmock","enableAutomock","disableAutomock"],Rn=class e extends pe{__init(){this.hoistedFunctionNames=[]}constructor(t,r,s,i){super(),this.rootTransformer=t,this.tokens=r,this.nameManager=s,this.importProcessor=i,e.prototype.__init.call(this)}process(){return this.tokens.currentToken().scopeDepth===0&&this.tokens.matches4(n.name,n.dot,n.name,n.parenL)&&this.tokens.identifierName()===br?Vf([this,"access",t=>t.importProcessor,"optionalAccess",t=>t.getGlobalNames,"call",t=>t(),"optionalAccess",t=>t.has,"call",t=>t(br)])?!1:this.extractHoistedCalls():!1}getHoistedCode(){return this.hoistedFunctionNames.length>0?this.hoistedFunctionNames.map(t=>`${t}();`).join(""):""}extractHoistedCalls(){this.tokens.removeToken();let t=!1;for(;this.tokens.matches3(n.dot,n.name,n.parenL);){let r=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);if(Zf.includes(r)){let i=this.nameManager.claimFreeName("__jestHoist");this.hoistedFunctionNames.push(i),this.tokens.replaceToken(`function ${i}(){${br}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),this.tokens.appendCode(";}"),t=!1}else t?this.tokens.copyToken():this.tokens.replaceToken(`${br}.`),this.tokens.copyToken(),this.tokens.copyToken(),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.parenR),t=!0}return!0}};var Ln=class extends pe{constructor(t){super(),this.tokens=t}process(){if(this.tokens.matches1(n.num)){let t=this.tokens.currentTokenCode();if(t.includes("_"))return this.tokens.replaceToken(t.replace(/_/g,"")),!0}return!1}};var Mn=class extends pe{constructor(t,r){super(),this.tokens=t,this.nameManager=r}process(){return this.tokens.matches2(n._catch,n.braceL)?(this.tokens.copyToken(),this.tokens.appendCode(` (${this.nameManager.claimFreeName("e")})`),!0):!1}};var Fn=class extends pe{constructor(t,r){super(),this.tokens=t,this.nameManager=r}process(){if(this.tokens.matches1(n.nullishCoalescing)){let s=this.tokens.currentToken();return this.tokens.tokens[s.nullishStartIndex].isAsyncOperation?this.tokens.replaceTokenTrimmingLeftWhitespace(", async () => ("):this.tokens.replaceTokenTrimmingLeftWhitespace(", () => ("),!0}if(this.tokens.matches1(n._delete)&&this.tokens.tokenAtRelativeIndex(1).isOptionalChainStart)return this.tokens.removeInitialToken(),!0;let r=this.tokens.currentToken().subscriptStartIndex;if(r!=null&&this.tokens.tokens[r].isOptionalChainStart&&this.tokens.tokenAtRelativeIndex(-1).type!==n._super){let s=this.nameManager.claimFreeName("_"),i;if(r>0&&this.tokens.matches1AtIndex(r-1,n._delete)&&this.isLastSubscriptInChain()?i=`${s} => delete ${s}`:i=`${s} => ${s}`,this.tokens.tokens[r].isAsyncOperation&&(i=`async ${i}`),this.tokens.matches2(n.questionDot,n.parenL)||this.tokens.matches2(n.questionDot,n.lessThan))this.justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalCall', ${i}`);else if(this.tokens.matches2(n.questionDot,n.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${i}`);else if(this.tokens.matches1(n.questionDot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'optionalAccess', ${i}.`);else if(this.tokens.matches1(n.dot))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${i}.`);else if(this.tokens.matches1(n.bracketL))this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'access', ${i}[`);else if(this.tokens.matches1(n.parenL))this.justSkippedSuper()&&this.tokens.appendCode(".bind(this)"),this.tokens.replaceTokenTrimmingLeftWhitespace(`, 'call', ${i}(`);else throw new Error("Unexpected subscript operator in optional chain.");return!0}return!1}isLastSubscriptInChain(){let t=0;for(let r=this.tokens.currentIndex()+1;;r++){if(r>=this.tokens.tokens.length)throw new Error("Reached the end of the code while finding the end of the access chain.");if(this.tokens.tokens[r].isOptionalChainStart?t++:this.tokens.tokens[r].isOptionalChainEnd&&t--,t<0)return!0;if(t===0&&this.tokens.tokens[r].subscriptStartIndex!=null)return!1}}justSkippedSuper(){let t=0,r=this.tokens.currentIndex()-1;for(;;){if(r<0)throw new Error("Reached the start of the code while finding the start of the access chain.");if(this.tokens.tokens[r].isOptionalChainStart?t--:this.tokens.tokens[r].isOptionalChainEnd&&t++,t<0)return!1;if(t===0&&this.tokens.tokens[r].subscriptStartIndex!=null)return this.tokens.tokens[r-1].type===n._super;r--}}};var Pn=class extends pe{constructor(t,r,s,i){super(),this.rootTransformer=t,this.tokens=r,this.importProcessor=s,this.options=i}process(){let t=this.tokens.currentIndex();if(this.tokens.identifierName()==="createReactClass"){let r=this.importProcessor&&this.importProcessor.getIdentifierReplacement("createReactClass");return r?this.tokens.replaceToken(`(0, ${r})`):this.tokens.copyToken(),this.tryProcessCreateClassCall(t),!0}if(this.tokens.matches3(n.name,n.dot,n.name)&&this.tokens.identifierName()==="React"&&this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+2)==="createClass"){let r=this.importProcessor&&this.importProcessor.getIdentifierReplacement("React")||"React";return r?(this.tokens.replaceToken(r),this.tokens.copyToken(),this.tokens.copyToken()):(this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.copyToken()),this.tryProcessCreateClassCall(t),!0}return!1}tryProcessCreateClassCall(t){let r=this.findDisplayName(t);r&&this.classNeedsDisplayName()&&(this.tokens.copyExpectedToken(n.parenL),this.tokens.copyExpectedToken(n.braceL),this.tokens.appendCode(`displayName: '${r}',`),this.rootTransformer.processBalancedCode(),this.tokens.copyExpectedToken(n.braceR),this.tokens.copyExpectedToken(n.parenR))}findDisplayName(t){return t<2?null:this.tokens.matches2AtIndex(t-2,n.name,n.eq)?this.tokens.identifierNameAtIndex(t-2):t>=2&&this.tokens.tokens[t-2].identifierRole===N.ObjectKey?this.tokens.identifierNameAtIndex(t-2):this.tokens.matches2AtIndex(t-2,n._export,n._default)?this.getDisplayNameFromFilename():null}getDisplayNameFromFilename(){let r=(this.options.filePath||"unknown").split("/"),s=r[r.length-1],i=s.lastIndexOf("."),a=i===-1?s:s.slice(0,i);return a==="index"&&r[r.length-2]?r[r.length-2]:a}classNeedsDisplayName(){let t=this.tokens.currentIndex();if(!this.tokens.matches2(n.parenL,n.braceL))return!1;let r=t+1,s=this.tokens.tokens[r].contextId;if(s==null)throw new Error("Expected non-null context ID on object open-brace.");for(;t<this.tokens.tokens.length;t++){let i=this.tokens.tokens[t];if(i.type===n.braceR&&i.contextId===s){t++;break}if(this.tokens.identifierNameAtIndex(t)==="displayName"&&this.tokens.tokens[t].identifierRole===N.ObjectKey&&i.contextId===s)return!1}if(t===this.tokens.tokens.length)throw new Error("Unexpected end of input when processing React class.");return this.tokens.matches1AtIndex(t,n.parenR)||this.tokens.matches2AtIndex(t,n.comma,n.parenR)}};var Un=class e extends pe{__init(){this.extractedDefaultExportName=null}constructor(t,r){super(),this.tokens=t,this.filePath=r,e.prototype.__init.call(this)}setExtractedDefaultExportName(t){this.extractedDefaultExportName=t}getPrefixCode(){return`
      (function () {
        var enterModule = require('react-hot-loader').enterModule;
        enterModule && enterModule(module);
      })();`.replace(/\s+/g," ").trim()}getSuffixCode(){let t=new Set;for(let s of this.tokens.tokens)!s.isType&&Zn(s)&&s.identifierRole!==N.ImportDeclaration&&t.add(this.tokens.identifierNameForToken(s));let r=Array.from(t).map(s=>({variableName:s,uniqueLocalName:s}));return this.extractedDefaultExportName&&r.push({variableName:this.extractedDefaultExportName,uniqueLocalName:"default"}),`
;(function () {
  var reactHotLoader = require('react-hot-loader').default;
  var leaveModule = require('react-hot-loader').leaveModule;
  if (!reactHotLoader) {
    return;
  }
${r.map(({variableName:s,uniqueLocalName:i})=>`  reactHotLoader.register(${s}, "${i}", ${JSON.stringify(this.filePath||"")});`).join(`
`)}
  leaveModule(module);
})();`}process(){return!1}};var Xf=new Set(["break","case","catch","class","const","continue","debugger","default","delete","do","else","export","extends","finally","for","function","if","import","in","instanceof","new","return","super","switch","this","throw","try","typeof","var","void","while","with","yield","enum","implements","interface","let","package","private","protected","public","static","await","false","null","true"]);function Sr(e){if(e.length===0||!ct[e.charCodeAt(0)])return!1;for(let t=1;t<e.length;t++)if(!Re[e.charCodeAt(t)])return!1;return!Xf.has(e)}var Hn=class extends pe{constructor(t,r,s){super(),this.rootTransformer=t,this.tokens=r,this.isImportsTransformEnabled=s}process(){return this.rootTransformer.processPossibleArrowParamEnd()||this.rootTransformer.processPossibleAsyncArrowWithTypeParams()||this.rootTransformer.processPossibleTypeRange()?!0:this.tokens.matches1(n._public)||this.tokens.matches1(n._protected)||this.tokens.matches1(n._private)||this.tokens.matches1(n._abstract)||this.tokens.matches1(n._readonly)||this.tokens.matches1(n._override)||this.tokens.matches1(n.nonNullAssertion)?(this.tokens.removeInitialToken(),!0):this.tokens.matches1(n._enum)||this.tokens.matches2(n._const,n._enum)?(this.processEnum(),!0):this.tokens.matches2(n._export,n._enum)||this.tokens.matches3(n._export,n._const,n._enum)?(this.processEnum(!0),!0):!1}processEnum(t=!1){for(this.tokens.removeInitialToken();this.tokens.matches1(n._const)||this.tokens.matches1(n._enum);)this.tokens.removeToken();let r=this.tokens.identifierName();this.tokens.removeToken(),t&&!this.isImportsTransformEnabled&&this.tokens.appendCode("export "),this.tokens.appendCode(`var ${r}; (function (${r})`),this.tokens.copyExpectedToken(n.braceL),this.processEnumBody(r),this.tokens.copyExpectedToken(n.braceR),t&&this.isImportsTransformEnabled?this.tokens.appendCode(`)(${r} || (exports.${r} = ${r} = {}));`):this.tokens.appendCode(`)(${r} || (${r} = {}));`)}processEnumBody(t){let r=null;for(;!this.tokens.matches1(n.braceR);){let{nameStringCode:s,variableName:i}=this.extractEnumKeyInfo(this.tokens.currentToken());this.tokens.removeInitialToken(),this.tokens.matches3(n.eq,n.string,n.comma)||this.tokens.matches3(n.eq,n.string,n.braceR)?this.processStringLiteralEnumMember(t,s,i):this.tokens.matches1(n.eq)?this.processExplicitValueEnumMember(t,s,i):this.processImplicitValueEnumMember(t,s,i,r),this.tokens.matches1(n.comma)&&this.tokens.removeToken(),i!=null?r=i:r=`${t}[${s}]`}}extractEnumKeyInfo(t){if(t.type===n.name){let r=this.tokens.identifierNameForToken(t);return{nameStringCode:`"${r}"`,variableName:Sr(r)?r:null}}else if(t.type===n.string){let r=this.tokens.stringValueForToken(t);return{nameStringCode:this.tokens.code.slice(t.start,t.end),variableName:Sr(r)?r:null}}else throw new Error("Expected name or string at beginning of enum element.")}processStringLiteralEnumMember(t,r,s){s!=null?(this.tokens.appendCode(`const ${s}`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(`; ${t}[${r}] = ${s};`)):(this.tokens.appendCode(`${t}[${r}]`),this.tokens.copyToken(),this.tokens.copyToken(),this.tokens.appendCode(";"))}processExplicitValueEnumMember(t,r,s){let i=this.tokens.currentToken().rhsEndIndex;if(i==null)throw new Error("Expected rhsEndIndex on enum assign.");if(s!=null){for(this.tokens.appendCode(`const ${s}`),this.tokens.copyToken();this.tokens.currentIndex()<i;)this.rootTransformer.processToken();this.tokens.appendCode(`; ${t}[${t}[${r}] = ${s}] = ${r};`)}else{for(this.tokens.appendCode(`${t}[${t}[${r}]`),this.tokens.copyToken();this.tokens.currentIndex()<i;)this.rootTransformer.processToken();this.tokens.appendCode(`] = ${r};`)}}processImplicitValueEnumMember(t,r,s,i){let a=i!=null?`${i} + 1`:"0";s!=null&&(this.tokens.appendCode(`const ${s} = ${a}; `),a=s),this.tokens.appendCode(`${t}[${t}[${r}] = ${a}] = ${r};`)}};var On=class e{__init(){this.transformers=[]}__init2(){this.generatedVariables=[]}constructor(t,r,s,i){e.prototype.__init.call(this),e.prototype.__init2.call(this),this.nameManager=t.nameManager,this.helperManager=t.helperManager;let{tokenProcessor:a,importProcessor:A}=t;this.tokens=a,this.isImportsTransformEnabled=r.includes("imports"),this.isReactHotLoaderTransformEnabled=r.includes("react-hot-loader"),this.disableESTransforms=!!i.disableESTransforms,i.disableESTransforms||(this.transformers.push(new Fn(a,this.nameManager)),this.transformers.push(new Ln(a)),this.transformers.push(new Mn(a,this.nameManager))),r.includes("jsx")&&(i.jsxRuntime!=="preserve"&&this.transformers.push(new An(this,a,A,this.nameManager,i)),this.transformers.push(new Pn(this,a,A,i)));let u=null;if(r.includes("react-hot-loader")){if(!i.filePath)throw new Error("filePath is required when using the react-hot-loader transform.");u=new Un(a,i.filePath),this.transformers.push(u)}if(r.includes("imports")){if(A===null)throw new Error("Expected non-null importProcessor with imports transform enabled.");this.transformers.push(new Sn(this,a,A,this.nameManager,this.helperManager,u,s,!!i.enableLegacyTypeScriptModuleInterop,r.includes("typescript"),r.includes("flow"),!!i.preserveDynamicImport,!!i.keepUnusedImports))}else this.transformers.push(new Tn(a,this.nameManager,this.helperManager,u,r.includes("typescript"),r.includes("flow"),!!i.keepUnusedImports,i));r.includes("flow")&&this.transformers.push(new Nn(this,a,r.includes("imports"))),r.includes("typescript")&&this.transformers.push(new Hn(this,a,r.includes("imports"))),r.includes("jest")&&this.transformers.push(new Rn(this,a,this.nameManager,A))}transform(){this.tokens.reset(),this.processBalancedCode();let r=this.isImportsTransformEnabled?'"use strict";':"";for(let A of this.transformers)r+=A.getPrefixCode();r+=this.helperManager.emitHelpers(),r+=this.generatedVariables.map(A=>` var ${A};`).join("");for(let A of this.transformers)r+=A.getHoistedCode();let s="";for(let A of this.transformers)s+=A.getSuffixCode();let i=this.tokens.finish(),{code:a}=i;if(a.startsWith("#!")){let A=a.indexOf(`
`);return A===-1&&(A=a.length,a+=`
`),{code:a.slice(0,A+1)+r+a.slice(A+1)+s,mappings:this.shiftMappings(i.mappings,r.length)}}else return{code:r+a+s,mappings:this.shiftMappings(i.mappings,r.length)}}processBalancedCode(){let t=0,r=0;for(;!this.tokens.isAtEnd();){if(this.tokens.matches1(n.braceL)||this.tokens.matches1(n.dollarBraceL))t++;else if(this.tokens.matches1(n.braceR)){if(t===0)return;t--}if(this.tokens.matches1(n.parenL))r++;else if(this.tokens.matches1(n.parenR)){if(r===0)return;r--}this.processToken()}}processToken(){if(this.tokens.matches1(n._class)){this.processClass();return}for(let t of this.transformers)if(t.process())return;this.tokens.copyToken()}processNamedClass(){if(!this.tokens.matches2(n._class,n.name))throw new Error("Expected identifier for exported class name.");let t=this.tokens.identifierNameAtIndex(this.tokens.currentIndex()+1);return this.processClass(),t}processClass(){let t=pi(this,this.tokens,this.nameManager,this.disableESTransforms),r=(t.headerInfo.isExpression||!t.headerInfo.className)&&t.staticInitializerNames.length+t.instanceInitializerNames.length>0,s=t.headerInfo.className;r&&(s=this.nameManager.claimFreeName("_class"),this.generatedVariables.push(s),this.tokens.appendCode(` (${s} =`));let a=this.tokens.currentToken().contextId;if(a==null)throw new Error("Expected class to have a context ID.");for(this.tokens.copyExpectedToken(n._class);!this.tokens.matchesContextIdAndLabel(n.braceL,a);)this.processToken();this.processClassBody(t,s);let A=t.staticInitializerNames.map(u=>`${s}.${u}()`);r?this.tokens.appendCode(`, ${A.map(u=>`${u}, `).join("")}${s})`):t.staticInitializerNames.length>0&&this.tokens.appendCode(` ${A.map(u=>`${u};`).join(" ")}`)}processClassBody(t,r){let{headerInfo:s,constructorInsertPos:i,constructorInitializerStatements:a,fields:A,instanceInitializerNames:u,rangesToRemove:h}=t,g=0,f=0,m=this.tokens.currentToken().contextId;if(m==null)throw new Error("Expected non-null context ID on class.");this.tokens.copyExpectedToken(n.braceL),this.isReactHotLoaderTransformEnabled&&this.tokens.appendCode("__reactstandin__regenerateByEval(key, code) {this[key] = eval(code);}");let Q=a.length+u.length>0;if(i===null&&Q){let w=this.makeConstructorInitCode(a,u,r);if(s.hasSuperclass){let v=this.nameManager.claimFreeName("args");this.tokens.appendCode(`constructor(...${v}) { super(...${v}); ${w}; }`)}else this.tokens.appendCode(`constructor() { ${w}; }`)}for(;!this.tokens.matchesContextIdAndLabel(n.braceR,m);)if(g<A.length&&this.tokens.currentIndex()===A[g].start){let w=!1;for(this.tokens.matches1(n.bracketL)?this.tokens.copyTokenWithPrefix(`${A[g].initializerName}() {this`):this.tokens.matches1(n.string)||this.tokens.matches1(n.num)?(this.tokens.copyTokenWithPrefix(`${A[g].initializerName}() {this[`),w=!0):this.tokens.copyTokenWithPrefix(`${A[g].initializerName}() {this.`);this.tokens.currentIndex()<A[g].end;)w&&this.tokens.currentIndex()===A[g].equalsIndex&&this.tokens.appendCode("]"),this.processToken();this.tokens.appendCode("}"),g++}else if(f<h.length&&this.tokens.currentIndex()>=h[f].start){for(this.tokens.currentIndex()<h[f].end&&this.tokens.removeInitialToken();this.tokens.currentIndex()<h[f].end;)this.tokens.removeToken();f++}else this.tokens.currentIndex()===i?(this.tokens.copyToken(),Q&&this.tokens.appendCode(`;${this.makeConstructorInitCode(a,u,r)};`),this.processToken()):this.processToken();this.tokens.copyExpectedToken(n.braceR)}makeConstructorInitCode(t,r,s){return[...t,...r.map(i=>`${s}.prototype.${i}.call(this)`)].join(";")}processPossibleArrowParamEnd(){if(this.tokens.matches2(n.parenR,n.colon)&&this.tokens.tokenAtRelativeIndex(1).isType){let t=this.tokens.currentIndex()+1;for(;this.tokens.tokens[t].isType;)t++;if(this.tokens.matches1AtIndex(t,n.arrow)){for(this.tokens.removeInitialToken();this.tokens.currentIndex()<t;)this.tokens.removeToken();return this.tokens.replaceTokenTrimmingLeftWhitespace(") =>"),!0}}return!1}processPossibleAsyncArrowWithTypeParams(){if(!this.tokens.matchesContextual(l._async)&&!this.tokens.matches1(n._async))return!1;let t=this.tokens.tokenAtRelativeIndex(1);if(t.type!==n.lessThan||!t.isType)return!1;let r=this.tokens.currentIndex()+1;for(;this.tokens.tokens[r].isType;)r++;if(this.tokens.matches1AtIndex(r,n.parenL)){for(this.tokens.replaceToken("async ("),this.tokens.removeInitialToken();this.tokens.currentIndex()<r;)this.tokens.removeToken();return this.tokens.removeToken(),this.processBalancedCode(),this.processToken(),!0}return!1}processPossibleTypeRange(){if(this.tokens.currentToken().isType){for(this.tokens.removeInitialToken();this.tokens.currentToken().isType;)this.tokens.removeToken();return!0}return!1}shiftMappings(t,r){for(let s=0;s<t.length;s++){let i=t[s];i!==void 0&&(t[s]=i+r)}return t}};var eh=qn(TA());function fi(e){let t=new Set;for(let r=0;r<e.tokens.length;r++)e.matches1AtIndex(r,n._import)&&!e.matches3AtIndex(r,n._import,n.name,n.eq)&&th(e,r,t);return t}function th(e,t,r){t++,!e.matches1AtIndex(t,n.parenL)&&(e.matches1AtIndex(t,n.name)&&(r.add(e.identifierNameAtIndex(t)),t++,e.matches1AtIndex(t,n.comma)&&t++),e.matches1AtIndex(t,n.star)&&(t+=2,r.add(e.identifierNameAtIndex(t)),t++),e.matches1AtIndex(t,n.braceL)&&(t++,nh(e,t,r)))}function nh(e,t,r){for(;;){if(e.matches1AtIndex(t,n.braceR))return;let s=tt(e,t);if(t=s.endIndex,s.isType||r.add(s.rightName),e.matches2AtIndex(t,n.comma,n.braceR))return;if(e.matches1AtIndex(t,n.braceR))return;if(e.matches1AtIndex(t,n.comma))t++;else throw new Error(`Unexpected token: ${JSON.stringify(e.tokens[t])}`)}}function NA(e,t){Va(t);try{let r=rh(e,t),i=new On(r,t.transforms,!!t.enableLegacyBabel5ModuleInterop,t).transform(),a={code:i.code};if(t.sourceMapOptions){if(!t.filePath)throw new Error("filePath must be specified when generating a source map.");a={...a,sourceMap:Eo(i,t.filePath,t.sourceMapOptions,e,r.tokenProcessor.tokens)}}return a}catch(r){throw t.filePath&&(r.message=`Error transforming ${t.filePath}: ${r.message}`),r}}function rh(e,t){let r=t.transforms.includes("jsx"),s=t.transforms.includes("typescript"),i=t.transforms.includes("flow"),a=t.disableESTransforms===!0,A=DA(e,r,s,i),u=A.tokens,h=A.scopes,g=new pn(e,u),f=new sr(g),m=new yn(e,u,i,a,f),Q=!!t.enableLegacyTypeScriptModuleInterop,w=null;return t.transforms.includes("imports")?(w=new cn(g,m,Q,t,t.transforms.includes("typescript"),!!t.keepUnusedImports,f),w.preprocessTokens(),or(m,h,w.getGlobalNames()),t.transforms.includes("typescript")&&!t.keepUnusedImports&&w.pruneTypeOnlyImports()):t.transforms.includes("typescript")&&!t.keepUnusedImports&&or(m,h,fi(m)),{tokenProcessor:m,scopes:h,nameManager:g,importProcessor:w,helperManager:f}}var sh=`(function () {
  'use strict';

  var mockFs = __MOCK_FS_JSON__;
  var BRIDGE_TOKEN = __BRIDGE_TOKEN_JSON__;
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

  var bridgeStatus = 'unknown';
  var bridgeWaiting = [];
  var bridgePending = new Map();
  var bridgeNextId = 1;
  var bridgeHelloSent = false;

  function bridgeTargets() {
    var targets = [];
    try {
      if (window.parent && window.parent !== window) targets.push(window.parent);
    } catch (error) { /* ignore */ }
    try {
      if (window.opener && window.opener !== window && targets.indexOf(window.opener) === -1) {
        targets.push(window.opener);
      }
    } catch (error) { /* ignore */ }
    return targets;
  }

  function postBridge(message) {
    var targets = bridgeTargets();
    var sent = false;
    for (var i = 0; i < targets.length; i++) {
      try {
        targets[i].postMessage(message, '*');
        sent = true;
      } catch (error) { /* closed or blocked window */ }
    }
    return sent;
  }

  function sendBridgeHello() {
    if (bridgeHelloSent) return;
    bridgeHelloSent = true;
    postBridge({ source: 'tauri-preview', type: 'hello', token: BRIDGE_TOKEN });
  }

  function sanitizeBridgeValue(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }

  function invokeViaBridge(cmd, args) {
    return new Promise(function (resolve, reject) {
      if (bridgeStatus === 'none') {
        var noneError = new Error('No preview host is connected.');
        noneError.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(noneError);
        return;
      }
      function send() {
        var id = bridgeNextId++;
        var payload;
        try {
          payload = sanitizeBridgeValue(args);
        } catch (error) {
          reject(new Error('Could not send preview arguments for command "' + cmd + '".'));
          return;
        }
        bridgePending.set(id, { resolve: resolve, reject: reject });
        if (!postBridge({
          source: 'tauri-preview',
          type: 'invoke',
          token: BRIDGE_TOKEN,
          id: id,
          cmd: cmd,
          args: payload
        })) {
          bridgePending.delete(id);
          var noTarget = new Error('No preview host is connected.');
          noTarget.code = 'TAURI_PREVIEW_NO_BRIDGE';
          reject(noTarget);
        }
      }
      if (bridgeStatus === 'ready') {
        send();
        return;
      }
      if (!bridgeTargets().length) {
        bridgeStatus = 'none';
        var noWindow = new Error('No preview host is connected.');
        noWindow.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(noWindow);
        return;
      }
      sendBridgeHello();
      var timer;
      function start() {
        clearTimeout(timer);
        send();
      }
      bridgeWaiting.push(start);
      timer = setTimeout(function () {
        var index = bridgeWaiting.indexOf(start);
        if (index !== -1) bridgeWaiting.splice(index, 1);
        if (bridgeStatus === 'unknown') bridgeStatus = 'none';
        var timeoutError = new Error('No preview host is connected.');
        timeoutError.code = 'TAURI_PREVIEW_NO_BRIDGE';
        reject(timeoutError);
      }, 300);
    });
  }

  function handleBridgeMessage(event) {
    var data = event && event.data;
    if (!data || data.source !== 'tauri-preview-host' || data.token !== BRIDGE_TOKEN) return;
    if (data.type === 'ready') {
      bridgeStatus = 'ready';
      var queued = bridgeWaiting;
      bridgeWaiting = [];
      for (var i = 0; i < queued.length; i++) queued[i]();
      return;
    }
    if (data.type === 'result') {
      var pending = bridgePending.get(data.id);
      if (!pending) return;
      bridgePending.delete(data.id);
      if (data.ok) {
        pending.resolve(data.value);
        return;
      }
      var info = data.error || {};
      var error = new Error(info.message || 'Preview host command failed.');
      if (info.code) error.code = info.code;
      pending.reject(error);
    }
  }

  if (typeof window.addEventListener === 'function') {
    window.addEventListener('message', handleBridgeMessage);
  }

  function invoke(cmd, args) {
    args = args || {};
    return Promise.resolve().then(function () {
      var host = findHost();
      if (host) {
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
      }
      return invokeViaBridge(cmd, args).catch(function (error) {
        if (
          error &&
          (error.code === 'TAURI_PREVIEW_NO_BRIDGE' || error.code === 'TAURI_PREVIEW_UNHANDLED')
        ) {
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
`;function hi(){try{if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){let e=new Uint8Array(16);crypto.getRandomValues(e);let t="";for(let r of e)t+=r.toString(16).padStart(2,"0");return t}}catch{}return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}function RA(e={}){let t=JSON.stringify(e.mockFs??{}).replace(/</g,"\\u003c"),r=JSON.stringify(e.bridgeToken??hi()).replace(/</g,"\\u003c");return sh.replace("__MOCK_FS_JSON__",t).replace("__BRIDGE_TOKEN_JSON__",r)+`
//# sourceURL=tauri-preview-shim.js
`}var gi={"@tauri-apps/api/core":`const internals = window.__TAURI_INTERNALS__;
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
`};var oh="https://esm.sh",LA="__tauri_preview__/",di="__tauri_preview_shim__/";function ih(e){let t=e.get("package.json");if(t===void 0)return{};try{let r=JSON.parse(Ge(t));return{...r.peerDependencies??{},...r.devDependencies??{},...r.dependencies??{}}}catch{return{}}}function mi(e){if(!e)return;let r=e.trim().replace(/^(?:[~^]|>=|>|=|v)+\s*/,"").match(/^(\d+)(?:\.(\d+|x))?(?:\.(\d+|x))?/i);if(!r)return;let s=r[1],i=r[2],a=r[3];return a&&a.toLowerCase()!=="x"?`${s}.${i??"0"}.${a}`:i&&i.toLowerCase()!=="x"?`${s}.${i}`:s}function ah(e){let t=ih(e),r=mi(t.react)??"18.3.1",s=mi(t["react-dom"])??r,i=mi(t.preact)??"10.29.8";return{react:`react@${r}`,"react/jsx-runtime":`react@${r}/jsx-runtime`,"react/jsx-dev-runtime":`react@${r}/jsx-dev-runtime`,"react-dom":`react-dom@${s}`,"react-dom/client":`react-dom@${s}/client?deps=react@${r}`,preact:`preact@${i}`,"preact/hooks":`preact@${i}/hooks`,"preact/jsx-runtime":`preact@${i}/jsx-runtime`,"preact/jsx-dev-runtime":`preact@${i}/jsx-dev-runtime`,"preact/compat":`preact@${i}/compat`}}var Ah=[".ts",".tsx",".js",".jsx",".mjs",".cjs",".json",".css"],ch=["index.ts","index.tsx","index.js","index.jsx","index.mjs","index.json","index.css"],lh=new Set([".ts",".tsx",".mts",".cts",".js",".jsx",".mjs",".cjs"]),Bi=class extends Error{errors;constructor(t){super(`Preview compile failed:
- ${t.join(`
- `)}`),this.name="PreviewCompileError",this.errors=t}};function MA(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function PA(e){let t=e.slice(e.lastIndexOf("/")+1),r=t.lastIndexOf(".");return r<=0?"":t.slice(r).toLowerCase()}function Nr(e,t){let r=new RegExp(`(?:^|\\s)${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`,"i"),s=e.match(r);return s?s[1]??s[2]??s[3]??"":null}function uh(e,t){let r=new RegExp(`\\s${t}\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+)`,"i");return e.replace(r,"")}function Rt(e){return/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(e)||/^(?:data|blob|mailto|tel|javascript):/i.test(e)}function ph(e){return e.replace(/<\/script/gi,"<\\/script")}function fh(e,t){if(t){let A=dt(t);if(!e.has(A))throw new Error(`Preview entry not found: ${A}`);return{entry:A,entryDir:A.includes("/")?A.slice(0,A.lastIndexOf("/")):""}}let r=[];r.push("index.html","src/index.html");let i=Ys(e)?.build?.frontendDist;if(typeof i=="string"&&!Rt(i)){let A=Xt("src-tauri/tauri.conf.json",i);A!==null&&r.push(Zt(A,"index.html"))}r.push("dist/index.html");for(let A of r)if(e.has(A)){let u=A.lastIndexOf("/");return{entry:A,entryDir:u===-1?"":A.slice(0,u)}}let a=[...e.keys()].filter(A=>A.toLowerCase().endsWith(".html"));throw new Error(a.length?`Could not find index.html. Pass options.entry with one of: ${a.join(", ")}`:"Could not find an HTML entry file in this project.")}function Jn(e,t,r,s){let i=e.split(/[?#]/)[0]??e;if(!i||Rt(i))return null;let a=[];if(i.startsWith("/")){try{let A=dt(i);a.push(A),a.push(Zt("public",A))}catch{}if(r)try{a.push(Zt(r,i))}catch{}}else{let A=Xt(t,i);A&&a.push(A)}for(let A of a)if(A&&s.has(A))return A;return null}function Ei(e,t,r,s=""){return e.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g,(i,a,A)=>{let u=A.trim();if(!u||Rt(u)||u.startsWith("#"))return i;let h=Jn(u,t,s,r);return h?`url("${xt(st(r.get(h)),kt(h))}")`:i})}function hh(e,t){return`const css = ${JSON.stringify(t)};
const style = document.createElement("style");
style.dataset.tauriPreview = ${JSON.stringify(e)};
style.textContent = css;
document.head.appendChild(style);
export default css;
`}function Rr(e){return e instanceof Error?e.message:String(e)}function gh(e){let t=PA(e);return t===".ts"||t===".mts"||t===".cts"?["typescript"]:t===".tsx"?["typescript","jsx"]:t===".jsx"?["jsx"]:null}function Nt(e){return`throw new Error(${JSON.stringify(e)});
`}async function Ii(e,t={}){let r=wt(e),s=[],i=[],a=hi(),A=(t.cdn??oh).replace(/\/+$/,""),u=t.jsxImportSource??(Ct(e)&&e.framework==="preact"?"preact":$s(r)),{entry:h,entryDir:g}=fh(r,t.entry),f=ah(r),m=new Map,Q=new Map;await aa;let w=E=>`${LA}${E}`,v=E=>`${di}${E}`,x=(E,_)=>(m.has(E)||m.set(E,{path:E,code:_}),w(E)),C=E=>{let _=v(E);return m.has(_)||m.set(_,{path:_,code:gi[E]}),_},y=(E,_)=>{if(E.startsWith("node:"))return i.push(`Cannot import "${E}" from "${_}" in the browser preview.`),x(`__missing__/${E}`,Nt(`Cannot import Node.js module "${E}" in the browser preview.`));if(gi[E])return C(E);if(t.importMap&&Object.prototype.hasOwnProperty.call(t.importMap,E))return E;if(t.resolveBare){let F=t.resolveBare(E,_);if(typeof F=="string")return Q.set(E,F),E}let G=f[E];return G?(Q.set(E,`${A}/${G}`),E):(Q.set(E,`${A}/${E}`),E)},D=E=>{if(!E)return null;if(r.has(E))return E;for(let _ of Ah){let G=E+_;if(r.has(G))return G}if(E)for(let _ of ch){let G=`${E}/${_}`;if(r.has(G))return G}return null},M=async(E,_)=>{let G=E.indexOf("#"),F=G===-1?E:E.slice(0,G),V=F.indexOf("?"),$=V===-1?F:F.slice(0,V),ee=V===-1?"":F.slice(V+1);if(Rt(E))return E;let ue=$.startsWith("./")||$.startsWith("../")||$==="."||$==="..",me=$.startsWith("/");if(ue||me){let we;if(me){if(we=dt($),!D(we)&&g){let _e=Xt(Zt(g,"__entry__.html"),$);_e&&D(_e)&&(we=_e)}}else we=Xt(_,$);if(we===null)return i.push(`Import "${E}" in "${_}" escapes the project root.`),x(`__missing__/${E}`,Nt(`Cannot resolve "${E}" from "${_}".`));let de=D(we);if(!de)return i.push(`Cannot resolve "${E}" from "${_}".`),x(`__missing__/${we||E}`,Nt(`Cannot resolve "${E}" from "${_}".`));if(ee){let _e=ee.split("&");if(_e.includes("raw")){let Fe=r.get(de);return x(`${de}?raw`,`export default ${JSON.stringify(Ge(Fe))};
`)}if(_e.includes("url")){let Fe=r.get(de),Xe=xt(st(Fe),kt(de));return x(`${de}?url`,`export default ${JSON.stringify(Xe)};
`)}s.push(`Unsupported import query "?${ee}" in "${E}" from "${_}".`)}return await U(de),w(de)}return y(E,_)},R=/(['"`])((?:\.{1,2}\/|\/)[^'"`\\\s)]+\.(?:png|jpe?g|gif|webp|svg|ico|avif|bmp|woff2?|ttf|otf|eot|mp3|wav|ogg|mp4|webm))(?:\?[^'"`\\\s)]*)?\1/gi,b=(E,_)=>E.replace(R,(G,F,V)=>{let $=Jn(V,_,g,r);return $?JSON.stringify(xt(st(r.get($)),kt($))):G}),q=async(E,_,G)=>{let F;try{[F]=oa(E)}catch(ee){return i.push(`Could not parse imports in "${G}": ${Rr(ee)}`),Nt(`Could not parse imports in "${G}": ${Rr(ee)}`)}let V=[];for(let ee of F){if(ee.type==="import-meta"||ee.type==="static"&&ee.typeOnly)continue;let ue=ee.specifier;if(typeof ue!="string"||!ue)continue;let me=await M(ue,_);if(me===ue)continue;let we=E.slice(ee.start,ee.end),de=we.startsWith('"')||we.startsWith("'")||we.startsWith("`");V.push({start:ee.start,end:ee.end,text:de?JSON.stringify(me):JSON.stringify(me).slice(1,-1)})}let $=E;for(let ee of V.sort((ue,me)=>me.start-ue.start))$=$.slice(0,ee.start)+ee.text+$.slice(ee.end);return b($,_)},U=async E=>{if(m.has(E))return;m.set(E,{path:E,code:""});let _=r.get(E);if(_===void 0){let F=`File not found: "${E}".`;i.push(F),m.set(E,{path:E,code:Nt(F)});return}let G=PA(E);try{if(G===".css"){let $=Ei(Ge(_),E,r,g);m.set(E,{path:E,code:hh(E,$)});return}if(G===".json"){let $=Ge(_).trim()||"null";m.set(E,{path:E,code:`export default ${$};
`});return}if(!lh.has(G)){let $=xt(st(_),kt(E));m.set(E,{path:E,code:`export default ${JSON.stringify($)};
`});return}let F=Ge(_),V=gh(E);V&&(F=NA(F,{transforms:V,jsxRuntime:FA(V)?"automatic":void 0,jsxImportSource:FA(V)?u:void 0,production:!0,disableESTransforms:!0,filePath:E}).code),F=await q(F,E,E),m.set(E,{path:E,code:F})}catch(F){let V=`Failed to compile "${E}": ${Rr(F)}`;i.push(V),m.set(E,{path:E,code:Nt(V)})}},S=0,te=async E=>{let _=`__inline__/script-${S}.js`;S+=1;try{let G=await q(E,h,_);return x(_,G)}catch(G){let F=`Failed to compile inline module in "${h}": ${Rr(G)}`;return i.push(F),x(_,Nt(F))}},O=(E,_,G)=>{let F=new RegExp(`(\\s${_}\\s*=\\s*)(["'])([^"']*)\\2`,"gi");return E.replace(F,(V,$,ee,ue)=>{if(!ue||Rt(ue))return V;let me=Jn(ue,G,g,r);if(!me)return V;let we=xt(st(r.get(me)),kt(me));return`${$}${ee}${we}${ee}`})},he=E=>E.replace(/<style(\s[^>]*)?>([\s\S]*?)<\/style\s*>/gi,(_,G,F)=>{let V=Ei(F,h,r,g);return`<style${G??""}>${V}</style>`}),oe=E=>E.replace(/<link\b([^>]*?)\/?>/gi,(_,G)=>{let F=(Nr(G,"rel")??"").toLowerCase(),V=Nr(G,"href");if(F.split(/\s+/).includes("modulepreload"))return"";if(!V||Rt(V))return _;let $=Jn(V,h,g,r);if(!$)return _;if(F.split(/\s+/).includes("stylesheet")){let ue=Ei(Ge(r.get($)),$,r,g);return`<style data-tauri-preview="${MA($)}">${ue}</style>`}let ee=xt(st(r.get($)),kt($));return`<link${dh(G,"href",ee)}>`}),Ne=async E=>{let _=/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,G=[...E.matchAll(_)],F="",V=0;for(let $ of G){let ee=$.index??0;F+=E.slice(V,ee),V=ee+$[0].length;let ue=$[1]??"",me=$[2]??"",we=(Nr(ue,"type")??"").trim().toLowerCase(),de=Nr(ue,"src"),_e=we==="module";if(de){if(Rt(de)){F+=$[0];continue}let Fe=Jn(de,h,g,r);if(!Fe){let Xe=`Cannot resolve script "${de}" from "${h}".`;i.push(Xe),F+=`<script>console.error(${JSON.stringify(Xe)});<\/script>`;continue}if(_e)await U(Fe),F+=`<script type="module">import ${JSON.stringify(w(Fe))};<\/script>`;else{let Xe=ph(Ge(r.get(Fe))),zt=uh(ue,"src");F+=`<script${zt}>${Xe}<\/script>`}continue}if(_e){if(!me.trim()){F+="";continue}let Fe=await te(me);F+=`<script type="module">import ${JSON.stringify(Fe)};<\/script>`;continue}F+=$[0]}return F+=E.slice(V),F},z=Ge(r.get(h));z=he(z),z=oe(z),z=await Ne(z),z=z.replace(/<(img|source|video|audio|input|track|embed)\b([^>]*)>/gi,(E,_,G)=>{let F=O(G,"src",h);return F=O(F,"poster",h),`<${_}${F}>`});let Ie="";if(t.title!==void 0){let E=MA(t.title);/<title\b[^>]*>[\s\S]*?<\/title\s*>/i.test(z)?z=z.replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/i,`<title>${E}</title>`):Ie=`<title>${E}</title>
`}if(t.throwOnError&&i.length>0)throw new Bi(i);let Qe=[],ce=t.moduleUrls??"blob",xe=E=>{if(ce==="data")return`data:text/javascript;base64,${Ns(bi(E))}`;let _=URL.createObjectURL(new Blob([E],{type:"text/javascript"}));return Qe.push(_),_},Ce={};for(let[E,_]of Q)Ce[E]=_;if(t.importMap)for(let[E,_]of Object.entries(t.importMap))Ce[E]=_;let Oe=[];for(let E of m.values()){let _=xe(E.code);E.blobUrl=_;let G=E.path.startsWith(di),F=G?E.path:LA+E.path;Ce[F]=_,Oe.push({path:G?E.path.slice(di.length):E.path,specifier:F,code:E.code,blobUrl:_})}let ye=RA({mockFs:t.mockFs,bridgeToken:a}).replace(/<\/script/gi,"<\\/script"),Me=JSON.stringify({imports:Ce}).replace(/</g,"\\u003c"),De=`${Ie}<script>${ye}<\/script>
<script type="importmap">${Me}<\/script>
`;return/<head\b[^>]*>/i.test(z)?z=z.replace(/<head\b[^>]*>/i,E=>`${E}
${De}`):/<html\b[^>]*>/i.test(z)?z=z.replace(/<html\b[^>]*>/i,E=>`${E}
<head>
${De}</head>`):z=De+z,{html:z,entry:h,modules:Oe,importMap:Ce,warnings:s,errors:i,bridgeToken:a,revoke(){for(let E of Qe)try{URL.revokeObjectURL(E)}catch{}Qe.length=0}}}function FA(e){return e.includes("jsx")}function dh(e,t,r){let s=new RegExp(`(\\s${t}\\s*=\\s*)(["'])([^"']*)\\2`,"i");return s.test(e)?e.replace(s,(i,a)=>`${a}"${r}"`):`${e} ${t}="${r}"`}var OA="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads";function mh(e){return{async invoke(t,r){let s=e()[t];if(typeof s!="function"){let i=new Error(`No preview handler for command "${t}".`);throw i.code="TAURI_PREVIEW_UNHANDLED",i}return s(r??{})}}}function Eh(e,t){let r=e.__TAURI_PREVIEW_HOST__;return e.__TAURI_PREVIEW_HOST__=t,()=>{e.__TAURI_PREVIEW_HOST__===t&&(r?e.__TAURI_PREVIEW_HOST__=r:delete e.__TAURI_PREVIEW_HOST__)}}function Bh(e){return typeof e=="object"&&e!==null&&"tagName"in e&&String(e.tagName).toUpperCase()==="IFRAME"}function Ih(e){return e===!1?!0:(e===void 0?OA:e).split(/\s+/).includes("allow-same-origin")}function UA(e){return e.moduleUrls!==void 0||Ih(e.sandbox)?e:{...e,moduleUrls:"data"}}function HA(e,t){if(!e)return;let r=e;typeof r.postMessage=="function"&&r.postMessage(t,"*")}function Qh(e,t){let r=s=>{let i=s.data;if(!i||typeof i!="object"||i.source!=="tauri-preview"||i.token!==t.getToken()||t.allowSource&&!t.allowSource(s.source))return;let a=String(i.token);if(i.type==="hello"){HA(s.source,{source:"tauri-preview-host",type:"ready",token:a});return}if(i.type!=="invoke"||typeof i.cmd!="string")return;let A=i.id,u=f=>{HA(s.source,{source:"tauri-preview-host",token:a,id:A,type:"result",...f})},h=i.args&&typeof i.args=="object"?i.args:{},g=i.cmd;Promise.resolve().then(()=>t.getHost().invoke(g,h)).then(f=>{try{u({ok:!0,value:f})}catch{try{u({ok:!1,error:{message:"The preview host result could not be sent to the frame."}})}catch{}}},f=>{let m=f&&typeof f=="object"?f:void 0;try{u({ok:!1,error:{message:f instanceof Error?f.message:String(f),...m?.code?{code:String(m.code)}:{}}})}catch{}})};return e.addEventListener("message",r),()=>e.removeEventListener("message",r)}async function Qi(e,t,r={}){if(typeof document>"u")throw new Error("mountPreview needs a browser environment. Use compilePreview in other environments.");let s=t,i={...r},a={...r.commands??{}},A=await Ii(s,UA(i)),u=e.ownerDocument?.defaultView??window,h=mh(()=>a),g=Eh(u,h),f=!1,m;Bh(e)?m=e:(m=document.createElement("iframe"),f=!0,m.style.width="100%",m.style.height="100%",m.style.border="0",e.appendChild(m)),m.title=r.iframeTitle??"Tauri app preview";let Q=r.sandbox===void 0?OA:r.sandbox;Q===!1?m.removeAttribute("sandbox"):m.setAttribute("sandbox",Q);let w=Qh(u,{getHost:()=>h,getToken:()=>A.bridgeToken,allowSource:x=>x===m.contentWindow});m.srcdoc=A.html;let v=!1;return{iframe:m,get build(){return A},async reload(x,C){if(v)throw new Error("This preview has been destroyed.");let y={...i,...C,commands:{...a,...C?.commands??{}}},D=await Ii(x??s,UA(y));s=x??s,i=y,a=y.commands??{},A.revoke(),A=D,m.srcdoc=A.html},setCommands(x){a={...x}},destroy(){v||(v=!0,A.revoke(),w(),g(),m.removeAttribute("srcdoc"),f&&m.remove())}}}var xi={vanilla:"Vanilla",react:"React",preact:"Preact"},Wt=Array.from(document.querySelectorAll("[data-framework]")),GA=document.getElementById("demo-mount"),Ch=document.getElementById("demo-status"),wh=document.getElementById("demo-reload"),kh=document.getElementById("demo-download"),Lr=document.getElementById("demo-error"),Mr="vanilla",yi=null,jn=null,Ci=0;function wi(e){Ch.textContent=e}function ki(e){Lr.hidden=!1,Lr.textContent=String(e&&e.message?e.message:e)}function xh(){Lr.hidden=!0,Lr.textContent=""}function JA(e){return qs({name:`preview-demo-${e}`,productName:`Preview Demo (${xi[e]})`,identifier:`com.example.previewdemo${e}`,framework:e,android:!0,includeWorkflow:!0})}async function vi(e){let t=++Ci;Mr=e,xh();for(let r of Wt){let s=r.dataset.framework===e;r.setAttribute("aria-selected",String(s)),r.tabIndex=s?0:-1}wi(`Preparing ${xi[e]} project...`),jn&&(jn.destroy(),jn=null),GA.replaceChildren();try{yi=JA(e);let r=await Qi(GA,yi,{commands:{greet:({name:s})=>`Hello, ${String(s)}! (host command)`}});if(t!==Ci){r.destroy();return}jn=r,r.build.errors.length>0?ki(r.build.errors.join(`
`)):r.build.warnings.length>0&&ki(r.build.warnings.join(`
`)),wi(`Live ${xi[e]} preview. Type a name and press Greet. The Rust command is a host mock.`)}catch(r){t===Ci&&(wi("The preview could not start."),ki(r))}}for(let e of Wt)e.addEventListener("click",()=>{(e.dataset.framework!==Mr||!jn)&&vi(e.dataset.framework)}),e.addEventListener("keydown",t=>{if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft")return;t.preventDefault();let r=Wt.indexOf(e),s=Wt[(r+(t.key==="ArrowRight"?1:Wt.length-1))%Wt.length];s.focus(),s.click()});wh.addEventListener("click",()=>{vi(Mr)});kh.addEventListener("click",()=>{let e=Mr,t=yi||JA(e);Ks(t,`tauri-${e}-demo.zip`)});vi("vanilla");
