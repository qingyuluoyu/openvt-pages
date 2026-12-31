import{g as fe,s as he,q as me,p as ke,a as ye,b as ge,_ as c,c as ut,d as ve,l as nt,j as pe,i as Te,y as xe,u as be}from"./mermaid-DN4B7xke.js";import{g as Yt,a as X}from"./index-Ds5z_14i.js";import{d as we}from"./isoWeek-B-T-9kdi.js";import{s as pt,K as _e,L as De,M as Se,l as Ce,N as Me,O as Ee,P as qt,Q as Gt,R as Ie,T as $e,U as Le,V as Ye,W as Fe,X as Ae,Y as Oe,Z as Xt,_ as jt,$ as Ut,a0 as Zt,a1 as Qt,a2 as We}from"./diagram-dependencies-DQJCIsuH.js";import"./vort-ui-CAbqtjc5.js";import"./vue-runtime-jzVTTbaZ.js";var Tt={exports:{}},Pe=Tt.exports,Kt;function Re(){return Kt||(Kt=1,(function(t,i){(function(n,r){t.exports=r()})(Pe,(function(){var n={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},r=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,a=/\d/,g=/\d\d/,p=/\d\d?/,D=/\d*[^-_:/,()\s\d]+/,A={},P=function(_){return(_=+_)+(_>68?1900:2e3)},w=function(_){return function(S){this[_]=+S}},W=[/[+-]\d\d:?(\d\d)?|Z/,function(_){(this.zone||(this.zone={})).offset=(function(S){if(!S||S==="Z")return 0;var F=S.match(/([+-]|\d\d)/g),L=60*F[1]+(+F[2]||0);return L===0?0:F[0]==="+"?-L:L})(_)}],N=function(_){var S=A[_];return S&&(S.indexOf?S:S.s.concat(S.f))},R=function(_,S){var F,L=A.meridiem;if(L){for(var z=1;z<=24;z+=1)if(_.indexOf(L(z,0,S))>-1){F=z>12;break}}else F=_===(S?"pm":"PM");return F},V={A:[D,function(_){this.afternoon=R(_,!1)}],a:[D,function(_){this.afternoon=R(_,!0)}],Q:[a,function(_){this.month=3*(_-1)+1}],S:[a,function(_){this.milliseconds=100*+_}],SS:[g,function(_){this.milliseconds=10*+_}],SSS:[/\d{3}/,function(_){this.milliseconds=+_}],s:[p,w("seconds")],ss:[p,w("seconds")],m:[p,w("minutes")],mm:[p,w("minutes")],H:[p,w("hours")],h:[p,w("hours")],HH:[p,w("hours")],hh:[p,w("hours")],D:[p,w("day")],DD:[g,w("day")],Do:[D,function(_){var S=A.ordinal,F=_.match(/\d+/);if(this.day=F[0],S)for(var L=1;L<=31;L+=1)S(L).replace(/\[|\]/g,"")===_&&(this.day=L)}],w:[p,w("week")],ww:[g,w("week")],M:[p,w("month")],MM:[g,w("month")],MMM:[D,function(_){var S=N("months"),F=(N("monthsShort")||S.map((function(L){return L.slice(0,3)}))).indexOf(_)+1;if(F<1)throw new Error;this.month=F%12||F}],MMMM:[D,function(_){var S=N("months").indexOf(_)+1;if(S<1)throw new Error;this.month=S%12||S}],Y:[/[+-]?\d+/,w("year")],YY:[g,function(_){this.year=P(_)}],YYYY:[/\d{4}/,w("year")],Z:W,ZZ:W};function M(_){var S,F;S=_,F=A&&A.formats;for(var L=(_=S.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(v,y,k){var f=k&&k.toUpperCase();return y||F[k]||n[k]||F[f].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(o,l,h){return l||h.slice(1)}))}))).match(r),z=L.length,q=0;q<z;q+=1){var E=L[q],T=V[E],d=T&&T[0],u=T&&T[1];L[q]=u?{regex:d,parser:u}:E.replace(/^\[|\]$/g,"")}return function(v){for(var y={},k=0,f=0;k<z;k+=1){var o=L[k];if(typeof o=="string")f+=o.length;else{var l=o.regex,h=o.parser,m=v.slice(f),x=l.exec(m)[0];h.call(y,x),v=v.replace(x,"")}}return(function(s){var O=s.afternoon;if(O!==void 0){var e=s.hours;O?e<12&&(s.hours+=12):e===12&&(s.hours=0),delete s.afternoon}})(y),y}}return function(_,S,F){F.p.customParseFormat=!0,_&&_.parseTwoDigitYear&&(P=_.parseTwoDigitYear);var L=S.prototype,z=L.parse;L.parse=function(q){var E=q.date,T=q.utc,d=q.args;this.$u=T;var u=d[1];if(typeof u=="string"){var v=d[2]===!0,y=d[3]===!0,k=v||y,f=d[2];y&&(f=d[2]),A=this.$locale(),!v&&f&&(A=F.Ls[f]),this.$d=(function(m,x,s,O){try{if(["x","X"].indexOf(x)>-1)return new Date((x==="X"?1e3:1)*m);var e=M(x)(m),b=e.year,Y=e.month,$=e.day,I=e.hours,G=e.minutes,C=e.seconds,Q=e.milliseconds,st=e.zone,ot=e.week,ht=new Date,mt=$||(b||Y?1:ht.getDate()),ct=b||ht.getFullYear(),H=0;b&&!Y||(H=Y>0?Y-1:ht.getMonth());var Z,j=I||0,it=G||0,K=C||0,rt=Q||0;return st?new Date(Date.UTC(ct,H,mt,j,it,K,rt+60*st.offset*1e3)):s?new Date(Date.UTC(ct,H,mt,j,it,K,rt)):(Z=new Date(ct,H,mt,j,it,K,rt),ot&&(Z=O(Z).week(ot).toDate()),Z)}catch{return new Date("")}})(E,u,T,F),this.init(),f&&f!==!0&&(this.$L=this.locale(f).$L),k&&E!=this.format(u)&&(this.$d=new Date("")),A={}}else if(u instanceof Array)for(var o=u.length,l=1;l<=o;l+=1){d[1]=u[l-1];var h=F.apply(this,d);if(h.isValid()){this.$d=h.$d,this.$L=h.$L,this.init();break}l===o&&(this.$d=new Date(""))}else z.call(this,q)}}}))})(Tt)),Tt.exports}var Ve=Re();const Ne=Yt(Ve);var xt={exports:{}},ze=xt.exports,Jt;function He(){return Jt||(Jt=1,(function(t,i){(function(n,r){t.exports=r()})(ze,(function(){return function(n,r){var a=r.prototype,g=a.format;a.format=function(p){var D=this,A=this.$locale();if(!this.isValid())return g.bind(this)(p);var P=this.$utils(),w=(p||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,(function(W){switch(W){case"Q":return Math.ceil((D.$M+1)/3);case"Do":return A.ordinal(D.$D);case"gggg":return D.weekYear();case"GGGG":return D.isoWeekYear();case"wo":return A.ordinal(D.week(),"W");case"w":case"ww":return P.s(D.week(),W==="w"?1:2,"0");case"W":case"WW":return P.s(D.isoWeek(),W==="W"?1:2,"0");case"k":case"kk":return P.s(String(D.$H===0?24:D.$H),W==="k"?1:2,"0");case"X":return Math.floor(D.$d.getTime()/1e3);case"x":return D.$d.getTime();case"z":return"["+D.offsetName()+"]";case"zzz":return"["+D.offsetName("long")+"]";default:return W}}));return g.bind(this)(w)}}}))})(xt)),xt.exports}var Be=He();const qe=Yt(Be);var bt={exports:{}},Ge=bt.exports,te;function Xe(){return te||(te=1,(function(t,i){(function(n,r){t.exports=r()})(Ge,(function(){var n,r,a=1e3,g=6e4,p=36e5,D=864e5,A=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,P=31536e6,w=2628e6,W=/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,N={years:P,months:w,days:D,hours:p,minutes:g,seconds:a,milliseconds:1,weeks:6048e5},R=function(E){return E instanceof z},V=function(E,T,d){return new z(E,d,T.$l)},M=function(E){return r.p(E)+"s"},_=function(E){return E<0},S=function(E){return _(E)?Math.ceil(E):Math.floor(E)},F=function(E){return Math.abs(E)},L=function(E,T){return E?_(E)?{negative:!0,format:""+F(E)+T}:{negative:!1,format:""+E+T}:{negative:!1,format:""}},z=(function(){function E(d,u,v){var y=this;if(this.$d={},this.$l=v,d===void 0&&(this.$ms=0,this.parseFromMilliseconds()),u)return V(d*N[M(u)],this);if(typeof d=="number")return this.$ms=d,this.parseFromMilliseconds(),this;if(typeof d=="object")return Object.keys(d).forEach((function(o){y.$d[M(o)]=d[o]})),this.calMilliseconds(),this;if(typeof d=="string"){var k=d.match(W);if(k){var f=k.slice(2).map((function(o){return o!=null?Number(o):0}));return this.$d.years=f[0],this.$d.months=f[1],this.$d.weeks=f[2],this.$d.days=f[3],this.$d.hours=f[4],this.$d.minutes=f[5],this.$d.seconds=f[6],this.calMilliseconds(),this}}return this}var T=E.prototype;return T.calMilliseconds=function(){var d=this;this.$ms=Object.keys(this.$d).reduce((function(u,v){return u+(d.$d[v]||0)*N[v]}),0)},T.parseFromMilliseconds=function(){var d=this.$ms;this.$d.years=S(d/P),d%=P,this.$d.months=S(d/w),d%=w,this.$d.days=S(d/D),d%=D,this.$d.hours=S(d/p),d%=p,this.$d.minutes=S(d/g),d%=g,this.$d.seconds=S(d/a),d%=a,this.$d.milliseconds=d},T.toISOString=function(){var d=L(this.$d.years,"Y"),u=L(this.$d.months,"M"),v=+this.$d.days||0;this.$d.weeks&&(v+=7*this.$d.weeks);var y=L(v,"D"),k=L(this.$d.hours,"H"),f=L(this.$d.minutes,"M"),o=this.$d.seconds||0;this.$d.milliseconds&&(o+=this.$d.milliseconds/1e3,o=Math.round(1e3*o)/1e3);var l=L(o,"S"),h=d.negative||u.negative||y.negative||k.negative||f.negative||l.negative,m=k.format||f.format||l.format?"T":"",x=(h?"-":"")+"P"+d.format+u.format+y.format+m+k.format+f.format+l.format;return x==="P"||x==="-P"?"P0D":x},T.toJSON=function(){return this.toISOString()},T.format=function(d){var u=d||"YYYY-MM-DDTHH:mm:ss",v={Y:this.$d.years,YY:r.s(this.$d.years,2,"0"),YYYY:r.s(this.$d.years,4,"0"),M:this.$d.months,MM:r.s(this.$d.months,2,"0"),D:this.$d.days,DD:r.s(this.$d.days,2,"0"),H:this.$d.hours,HH:r.s(this.$d.hours,2,"0"),m:this.$d.minutes,mm:r.s(this.$d.minutes,2,"0"),s:this.$d.seconds,ss:r.s(this.$d.seconds,2,"0"),SSS:r.s(this.$d.milliseconds,3,"0")};return u.replace(A,(function(y,k){return k||String(v[y])}))},T.as=function(d){return this.$ms/N[M(d)]},T.get=function(d){var u=this.$ms,v=M(d);return v==="milliseconds"?u%=1e3:u=v==="weeks"?S(u/N[v]):this.$d[v],u||0},T.add=function(d,u,v){var y;return y=u?d*N[M(u)]:R(d)?d.$ms:V(d,this).$ms,V(this.$ms+y*(v?-1:1),this)},T.subtract=function(d,u){return this.add(d,u,!0)},T.locale=function(d){var u=this.clone();return u.$l=d,u},T.clone=function(){return V(this.$ms,this)},T.humanize=function(d){return n().add(this.$ms,"ms").locale(this.$l).fromNow(!d)},T.valueOf=function(){return this.asMilliseconds()},T.milliseconds=function(){return this.get("milliseconds")},T.asMilliseconds=function(){return this.as("milliseconds")},T.seconds=function(){return this.get("seconds")},T.asSeconds=function(){return this.as("seconds")},T.minutes=function(){return this.get("minutes")},T.asMinutes=function(){return this.as("minutes")},T.hours=function(){return this.get("hours")},T.asHours=function(){return this.as("hours")},T.days=function(){return this.get("days")},T.asDays=function(){return this.as("days")},T.weeks=function(){return this.get("weeks")},T.asWeeks=function(){return this.as("weeks")},T.months=function(){return this.get("months")},T.asMonths=function(){return this.as("months")},T.years=function(){return this.get("years")},T.asYears=function(){return this.as("years")},E})(),q=function(E,T,d){return E.add(T.years()*d,"y").add(T.months()*d,"M").add(T.days()*d,"d").add(T.hours()*d,"h").add(T.minutes()*d,"m").add(T.seconds()*d,"s").add(T.milliseconds()*d,"ms")};return function(E,T,d){n=d,r=d().$utils(),d.duration=function(y,k){var f=d.locale();return V(y,{$l:f},k)},d.isDuration=R;var u=T.prototype.add,v=T.prototype.subtract;T.prototype.add=function(y,k){return R(y)?q(this,y,1):u.bind(this)(y,k)},T.prototype.subtract=function(y,k){return R(y)?q(this,y,-1):v.bind(this)(y,k)}}}))})(bt)),bt.exports}var je=Xe();const Ue=Yt(je);var Et=(function(){var t=c(function(f,o,l,h){for(l=l||{},h=f.length;h--;l[f[h]]=o);return l},"o"),i=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],n=[1,26],r=[1,27],a=[1,28],g=[1,29],p=[1,30],D=[1,31],A=[1,32],P=[1,33],w=[1,34],W=[1,9],N=[1,10],R=[1,11],V=[1,12],M=[1,13],_=[1,14],S=[1,15],F=[1,16],L=[1,19],z=[1,20],q=[1,21],E=[1,22],T=[1,23],d=[1,25],u=[1,35],v={trace:c(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:c(function(o,l,h,m,x,s,O){var e=s.length-1;switch(x){case 1:return s[e-1];case 2:this.$=[];break;case 3:s[e-1].push(s[e]),this.$=s[e-1];break;case 4:case 5:this.$=s[e];break;case 6:case 7:this.$=[];break;case 8:m.setWeekday("monday");break;case 9:m.setWeekday("tuesday");break;case 10:m.setWeekday("wednesday");break;case 11:m.setWeekday("thursday");break;case 12:m.setWeekday("friday");break;case 13:m.setWeekday("saturday");break;case 14:m.setWeekday("sunday");break;case 15:m.setWeekend("friday");break;case 16:m.setWeekend("saturday");break;case 17:m.setDateFormat(s[e].substr(11)),this.$=s[e].substr(11);break;case 18:m.enableInclusiveEndDates(),this.$=s[e].substr(18);break;case 19:m.TopAxis(),this.$=s[e].substr(8);break;case 20:m.setAxisFormat(s[e].substr(11)),this.$=s[e].substr(11);break;case 21:m.setTickInterval(s[e].substr(13)),this.$=s[e].substr(13);break;case 22:m.setExcludes(s[e].substr(9)),this.$=s[e].substr(9);break;case 23:m.setIncludes(s[e].substr(9)),this.$=s[e].substr(9);break;case 24:m.setTodayMarker(s[e].substr(12)),this.$=s[e].substr(12);break;case 27:m.setDiagramTitle(s[e].substr(6)),this.$=s[e].substr(6);break;case 28:this.$=s[e].trim(),m.setAccTitle(this.$);break;case 29:case 30:this.$=s[e].trim(),m.setAccDescription(this.$);break;case 31:m.addSection(s[e].substr(8)),this.$=s[e].substr(8);break;case 33:m.addTask(s[e-1],s[e]),this.$="task";break;case 34:this.$=s[e-1],m.setClickEvent(s[e-1],s[e],null);break;case 35:this.$=s[e-2],m.setClickEvent(s[e-2],s[e-1],s[e]);break;case 36:this.$=s[e-2],m.setClickEvent(s[e-2],s[e-1],null),m.setLink(s[e-2],s[e]);break;case 37:this.$=s[e-3],m.setClickEvent(s[e-3],s[e-2],s[e-1]),m.setLink(s[e-3],s[e]);break;case 38:this.$=s[e-2],m.setClickEvent(s[e-2],s[e],null),m.setLink(s[e-2],s[e-1]);break;case 39:this.$=s[e-3],m.setClickEvent(s[e-3],s[e-1],s[e]),m.setLink(s[e-3],s[e-2]);break;case 40:this.$=s[e-1],m.setLink(s[e-1],s[e]);break;case 41:case 47:this.$=s[e-1]+" "+s[e];break;case 42:case 43:case 45:this.$=s[e-2]+" "+s[e-1]+" "+s[e];break;case 44:case 46:this.$=s[e-3]+" "+s[e-2]+" "+s[e-1]+" "+s[e];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(i,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:n,13:r,14:a,15:g,16:p,17:D,18:A,19:18,20:P,21:w,22:W,23:N,24:R,25:V,26:M,27:_,28:S,29:F,30:L,31:z,33:q,35:E,36:T,37:24,38:d,40:u},t(i,[2,7],{1:[2,1]}),t(i,[2,3]),{9:36,11:17,12:n,13:r,14:a,15:g,16:p,17:D,18:A,19:18,20:P,21:w,22:W,23:N,24:R,25:V,26:M,27:_,28:S,29:F,30:L,31:z,33:q,35:E,36:T,37:24,38:d,40:u},t(i,[2,5]),t(i,[2,6]),t(i,[2,17]),t(i,[2,18]),t(i,[2,19]),t(i,[2,20]),t(i,[2,21]),t(i,[2,22]),t(i,[2,23]),t(i,[2,24]),t(i,[2,25]),t(i,[2,26]),t(i,[2,27]),{32:[1,37]},{34:[1,38]},t(i,[2,30]),t(i,[2,31]),t(i,[2,32]),{39:[1,39]},t(i,[2,8]),t(i,[2,9]),t(i,[2,10]),t(i,[2,11]),t(i,[2,12]),t(i,[2,13]),t(i,[2,14]),t(i,[2,15]),t(i,[2,16]),{41:[1,40],43:[1,41]},t(i,[2,4]),t(i,[2,28]),t(i,[2,29]),t(i,[2,33]),t(i,[2,34],{42:[1,42],43:[1,43]}),t(i,[2,40],{41:[1,44]}),t(i,[2,35],{43:[1,45]}),t(i,[2,36]),t(i,[2,38],{42:[1,46]}),t(i,[2,37]),t(i,[2,39])],defaultActions:{},parseError:c(function(o,l){if(l.recoverable)this.trace(o);else{var h=new Error(o);throw h.hash=l,h}},"parseError"),parse:c(function(o){var l=this,h=[0],m=[],x=[null],s=[],O=this.table,e="",b=0,Y=0,$=2,I=1,G=s.slice.call(arguments,1),C=Object.create(this.lexer),Q={yy:{}};for(var st in this.yy)Object.prototype.hasOwnProperty.call(this.yy,st)&&(Q.yy[st]=this.yy[st]);C.setInput(o,Q.yy),Q.yy.lexer=C,Q.yy.parser=this,typeof C.yylloc>"u"&&(C.yylloc={});var ot=C.yylloc;s.push(ot);var ht=C.options&&C.options.ranges;typeof Q.yy.parseError=="function"?this.parseError=Q.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function mt(U){h.length=h.length-2*U,x.length=x.length-U,s.length=s.length-U}c(mt,"popStack");function ct(){var U;return U=m.pop()||C.lex()||I,typeof U!="number"&&(U instanceof Array&&(m=U,U=m.pop()),U=l.symbols_[U]||U),U}c(ct,"lex");for(var H,Z,j,it,K={},rt,J,Bt,vt;;){if(Z=h[h.length-1],this.defaultActions[Z]?j=this.defaultActions[Z]:((H===null||typeof H>"u")&&(H=ct()),j=O[Z]&&O[Z][H]),typeof j>"u"||!j.length||!j[0]){var Ct="";vt=[];for(rt in O[Z])this.terminals_[rt]&&rt>$&&vt.push("'"+this.terminals_[rt]+"'");C.showPosition?Ct="Parse error on line "+(b+1)+`:
`+C.showPosition()+`
Expecting `+vt.join(", ")+", got '"+(this.terminals_[H]||H)+"'":Ct="Parse error on line "+(b+1)+": Unexpected "+(H==I?"end of input":"'"+(this.terminals_[H]||H)+"'"),this.parseError(Ct,{text:C.match,token:this.terminals_[H]||H,line:C.yylineno,loc:ot,expected:vt})}if(j[0]instanceof Array&&j.length>1)throw new Error("Parse Error: multiple actions possible at state: "+Z+", token: "+H);switch(j[0]){case 1:h.push(H),x.push(C.yytext),s.push(C.yylloc),h.push(j[1]),H=null,Y=C.yyleng,e=C.yytext,b=C.yylineno,ot=C.yylloc;break;case 2:if(J=this.productions_[j[1]][1],K.$=x[x.length-J],K._$={first_line:s[s.length-(J||1)].first_line,last_line:s[s.length-1].last_line,first_column:s[s.length-(J||1)].first_column,last_column:s[s.length-1].last_column},ht&&(K._$.range=[s[s.length-(J||1)].range[0],s[s.length-1].range[1]]),it=this.performAction.apply(K,[e,Y,b,Q.yy,j[1],x,s].concat(G)),typeof it<"u")return it;J&&(h=h.slice(0,-1*J*2),x=x.slice(0,-1*J),s=s.slice(0,-1*J)),h.push(this.productions_[j[1]][0]),x.push(K.$),s.push(K._$),Bt=O[h[h.length-2]][h[h.length-1]],h.push(Bt);break;case 3:return!0}}return!0},"parse")},y=(function(){var f={EOF:1,parseError:c(function(l,h){if(this.yy.parser)this.yy.parser.parseError(l,h);else throw new Error(l)},"parseError"),setInput:c(function(o,l){return this.yy=l||this.yy||{},this._input=o,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:c(function(){var o=this._input[0];this.yytext+=o,this.yyleng++,this.offset++,this.match+=o,this.matched+=o;var l=o.match(/(?:\r\n?|\n).*/g);return l?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),o},"input"),unput:c(function(o){var l=o.length,h=o.split(/(?:\r\n?|\n)/g);this._input=o+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-l),this.offset-=l;var m=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),h.length-1&&(this.yylineno-=h.length-1);var x=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:h?(h.length===m.length?this.yylloc.first_column:0)+m[m.length-h.length].length-h[0].length:this.yylloc.first_column-l},this.options.ranges&&(this.yylloc.range=[x[0],x[0]+this.yyleng-l]),this.yyleng=this.yytext.length,this},"unput"),more:c(function(){return this._more=!0,this},"more"),reject:c(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:c(function(o){this.unput(this.match.slice(o))},"less"),pastInput:c(function(){var o=this.matched.substr(0,this.matched.length-this.match.length);return(o.length>20?"...":"")+o.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:c(function(){var o=this.match;return o.length<20&&(o+=this._input.substr(0,20-o.length)),(o.substr(0,20)+(o.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:c(function(){var o=this.pastInput(),l=new Array(o.length+1).join("-");return o+this.upcomingInput()+`
`+l+"^"},"showPosition"),test_match:c(function(o,l){var h,m,x;if(this.options.backtrack_lexer&&(x={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(x.yylloc.range=this.yylloc.range.slice(0))),m=o[0].match(/(?:\r\n?|\n).*/g),m&&(this.yylineno+=m.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:m?m[m.length-1].length-m[m.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+o[0].length},this.yytext+=o[0],this.match+=o[0],this.matches=o,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(o[0].length),this.matched+=o[0],h=this.performAction.call(this,this.yy,this,l,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),h)return h;if(this._backtrack){for(var s in x)this[s]=x[s];return!1}return!1},"test_match"),next:c(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var o,l,h,m;this._more||(this.yytext="",this.match="");for(var x=this._currentRules(),s=0;s<x.length;s++)if(h=this._input.match(this.rules[x[s]]),h&&(!l||h[0].length>l[0].length)){if(l=h,m=s,this.options.backtrack_lexer){if(o=this.test_match(h,x[s]),o!==!1)return o;if(this._backtrack){l=!1;continue}else return!1}else if(!this.options.flex)break}return l?(o=this.test_match(l,x[m]),o!==!1?o:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:c(function(){var l=this.next();return l||this.lex()},"lex"),begin:c(function(l){this.conditionStack.push(l)},"begin"),popState:c(function(){var l=this.conditionStack.length-1;return l>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),_currentRules:c(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),topState:c(function(l){return l=this.conditionStack.length-1-Math.abs(l||0),l>=0?this.conditionStack[l]:"INITIAL"},"topState"),pushState:c(function(l){this.begin(l)},"pushState"),stateStackSize:c(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:c(function(l,h,m,x){switch(m){case 0:return this.begin("open_directive"),"open_directive";case 1:return this.begin("acc_title"),31;case 2:return this.popState(),"acc_title_value";case 3:return this.begin("acc_descr"),33;case 4:return this.popState(),"acc_descr_value";case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return f})();v.lexer=y;function k(){this.yy={}}return c(k,"Parser"),k.prototype=v,v.Parser=k,new k})();Et.parser=Et;var Ze=Et;X.extend(we);X.extend(Ne);X.extend(qe);var ee={friday:5,saturday:6},tt="",Ft="",At=void 0,Ot="",kt=[],yt=[],Wt=new Map,Pt=[],Dt=[],ft="",Rt="",ie=["active","done","crit","milestone","vert"],Vt=[],lt="",gt=!1,Nt=!1,zt="sunday",St="saturday",It=0,Qe=c(function(){Pt=[],Dt=[],ft="",Vt=[],wt=0,Lt=void 0,_t=void 0,B=[],tt="",Ft="",Rt="",At=void 0,Ot="",kt=[],yt=[],gt=!1,Nt=!1,It=0,Wt=new Map,lt="",xe(),zt="sunday",St="saturday"},"clear"),Ke=c(function(t){lt=t},"setDiagramId"),Je=c(function(t){Ft=t},"setAxisFormat"),ts=c(function(){return Ft},"getAxisFormat"),es=c(function(t){At=t},"setTickInterval"),ss=c(function(){return At},"getTickInterval"),rs=c(function(t){Ot=t},"setTodayMarker"),is=c(function(){return Ot},"getTodayMarker"),ns=c(function(t){tt=t},"setDateFormat"),as=c(function(){gt=!0},"enableInclusiveEndDates"),os=c(function(){return gt},"endDatesAreInclusive"),cs=c(function(){Nt=!0},"enableTopAxis"),ls=c(function(){return Nt},"topAxisEnabled"),us=c(function(t){Rt=t},"setDisplayMode"),ds=c(function(){return Rt},"getDisplayMode"),fs=c(function(){return tt},"getDateFormat"),hs=c(function(t){kt=t.toLowerCase().split(/[\s,]+/)},"setIncludes"),ms=c(function(){return kt},"getIncludes"),ks=c(function(t){yt=t.toLowerCase().split(/[\s,]+/)},"setExcludes"),ys=c(function(){return yt},"getExcludes"),gs=c(function(){return Wt},"getLinks"),vs=c(function(t){ft=t,Pt.push(t)},"addSection"),ps=c(function(){return Pt},"getSections"),Ts=c(function(){let t=se();const i=10;let n=0;for(;!t&&n<i;)t=se(),n++;return Dt=B,Dt},"getTasks"),ne=c(function(t,i,n,r){const a=t.format(i.trim()),g=t.format("YYYY-MM-DD");return r.includes(a)||r.includes(g)?!1:n.includes("weekends")&&(t.isoWeekday()===ee[St]||t.isoWeekday()===ee[St]+1)||n.includes(t.format("dddd").toLowerCase())?!0:n.includes(a)||n.includes(g)},"isInvalidDate"),xs=c(function(t){zt=t},"setWeekday"),bs=c(function(){return zt},"getWeekday"),ws=c(function(t){St=t},"setWeekend"),ae=c(function(t,i,n,r){if(!n.length||t.manualEndTime)return;let a;t.startTime instanceof Date?a=X(t.startTime):a=X(t.startTime,i,!0),a=a.add(1,"d");let g;t.endTime instanceof Date?g=X(t.endTime):g=X(t.endTime,i,!0);const[p,D]=_s(a,g,i,n,r);t.endTime=p.toDate(),t.renderEndTime=D},"checkTaskDates"),_s=c(function(t,i,n,r,a){let g=!1,p=null;for(;t<=i;)g||(p=i.toDate()),g=ne(t,n,r,a),g&&(i=i.add(1,"d")),t=t.add(1,"d");return[i,p]},"fixTaskDates"),$t=c(function(t,i,n){if(n=n.trim(),c(D=>{const A=D.trim();return A==="x"||A==="X"},"isTimestampFormat")(i)&&/^\d+$/.test(n))return new Date(Number(n));const g=/^after\s+(?<ids>[\d\w- ]+)/.exec(n);if(g!==null){let D=null;for(const P of g.groups.ids.split(" ")){let w=at(P);w!==void 0&&(!D||w.endTime>D.endTime)&&(D=w)}if(D)return D.endTime;const A=new Date;return A.setHours(0,0,0,0),A}let p=X(n,i.trim(),!0);if(p.isValid())return p.toDate();{nt.debug("Invalid date:"+n),nt.debug("With date format:"+i.trim());const D=new Date(n);if(D===void 0||isNaN(D.getTime())||D.getFullYear()<-1e4||D.getFullYear()>1e4)throw new Error("Invalid date:"+n);return D}},"getStartDate"),oe=c(function(t){const i=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());return i!==null?[Number.parseFloat(i[1]),i[2]]:[NaN,"ms"]},"parseDuration"),ce=c(function(t,i,n,r=!1){n=n.trim();const g=/^until\s+(?<ids>[\d\w- ]+)/.exec(n);if(g!==null){let w=null;for(const N of g.groups.ids.split(" ")){let R=at(N);R!==void 0&&(!w||R.startTime<w.startTime)&&(w=R)}if(w)return w.startTime;const W=new Date;return W.setHours(0,0,0,0),W}let p=X(n,i.trim(),!0);if(p.isValid())return r&&(p=p.add(1,"d")),p.toDate();let D=X(t);const[A,P]=oe(n);if(!Number.isNaN(A)){const w=D.add(A,P);w.isValid()&&(D=w)}return D.toDate()},"getEndDate"),wt=0,dt=c(function(t){return t===void 0?(wt=wt+1,"task"+wt):t},"parseId"),Ds=c(function(t,i){let n;i.substr(0,1)===":"?n=i.substr(1,i.length):n=i;const r=n.split(","),a={};Ht(r,a,ie);for(let p=0;p<r.length;p++)r[p]=r[p].trim();let g="";switch(r.length){case 1:a.id=dt(),a.startTime=t.endTime,g=r[0];break;case 2:a.id=dt(),a.startTime=$t(void 0,tt,r[0]),g=r[1];break;case 3:a.id=dt(r[0]),a.startTime=$t(void 0,tt,r[1]),g=r[2];break}return g&&(a.endTime=ce(a.startTime,tt,g,gt),a.manualEndTime=X(g,"YYYY-MM-DD",!0).isValid(),ae(a,tt,yt,kt)),a},"compileData"),Ss=c(function(t,i){let n;i.substr(0,1)===":"?n=i.substr(1,i.length):n=i;const r=n.split(","),a={};Ht(r,a,ie);for(let g=0;g<r.length;g++)r[g]=r[g].trim();switch(r.length){case 1:a.id=dt(),a.startTime={type:"prevTaskEnd",id:t},a.endTime={data:r[0]};break;case 2:a.id=dt(),a.startTime={type:"getStartDate",startData:r[0]},a.endTime={data:r[1]};break;case 3:a.id=dt(r[0]),a.startTime={type:"getStartDate",startData:r[1]},a.endTime={data:r[2]};break}return a},"parseData"),Lt,_t,B=[],le={},Cs=c(function(t,i){const n={section:ft,type:ft,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:i},task:t,classes:[]},r=Ss(_t,i);n.raw.startTime=r.startTime,n.raw.endTime=r.endTime,n.id=r.id,n.prevTaskId=_t,n.active=r.active,n.done=r.done,n.crit=r.crit,n.milestone=r.milestone,n.vert=r.vert,n.order=It,It++;const a=B.push(n);_t=n.id,le[n.id]=a-1},"addTask"),at=c(function(t){const i=le[t];return B[i]},"findTaskById"),Ms=c(function(t,i){const n={section:ft,type:ft,description:t,task:t,classes:[]},r=Ds(Lt,i);n.startTime=r.startTime,n.endTime=r.endTime,n.id=r.id,n.active=r.active,n.done=r.done,n.crit=r.crit,n.milestone=r.milestone,n.vert=r.vert,Lt=n,Dt.push(n)},"addTaskOrg"),se=c(function(){const t=c(function(n){const r=B[n];let a="";switch(B[n].raw.startTime.type){case"prevTaskEnd":{const g=at(r.prevTaskId);r.startTime=g.endTime;break}case"getStartDate":a=$t(void 0,tt,B[n].raw.startTime.startData),a&&(B[n].startTime=a);break}return B[n].startTime&&(B[n].endTime=ce(B[n].startTime,tt,B[n].raw.endTime.data,gt),B[n].endTime&&(B[n].processed=!0,B[n].manualEndTime=X(B[n].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),ae(B[n],tt,yt,kt))),B[n].processed},"compileTask");let i=!0;for(const[n,r]of B.entries())t(n),i=i&&r.processed;return i},"compileTasks"),Es=c(function(t,i){let n=i;ut().securityLevel!=="loose"&&(n=Te.sanitizeUrl(i)),t.split(",").forEach(function(r){at(r)!==void 0&&(de(r,()=>{window.open(n,"_self")}),Wt.set(r,n))}),ue(t,"clickable")},"setLink"),ue=c(function(t,i){t.split(",").forEach(function(n){let r=at(n);r!==void 0&&r.classes.push(i)})},"setClass"),Is=c(function(t,i,n){if(ut().securityLevel!=="loose"||i===void 0)return;let r=[];if(typeof n=="string"){r=n.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let g=0;g<r.length;g++){let p=r[g].trim();p.startsWith('"')&&p.endsWith('"')&&(p=p.substr(1,p.length-2)),r[g]=p}}r.length===0&&r.push(t),at(t)!==void 0&&de(t,()=>{be.runFunc(i,...r)})},"setClickFun"),de=c(function(t,i){Vt.push(function(){const n=lt?`${lt}-${t}`:t,r=document.querySelector(`[id="${n}"]`);r!==null&&r.addEventListener("click",function(){i()})},function(){const n=lt?`${lt}-${t}`:t,r=document.querySelector(`[id="${n}-text"]`);r!==null&&r.addEventListener("click",function(){i()})})},"pushFun"),$s=c(function(t,i,n){t.split(",").forEach(function(r){Is(r,i,n)}),ue(t,"clickable")},"setClickEvent"),Ls=c(function(t){Vt.forEach(function(i){i(t)})},"bindFunctions"),Ys={getConfig:c(()=>ut().gantt,"getConfig"),clear:Qe,setDateFormat:ns,getDateFormat:fs,enableInclusiveEndDates:as,endDatesAreInclusive:os,enableTopAxis:cs,topAxisEnabled:ls,setAxisFormat:Je,getAxisFormat:ts,setTickInterval:es,getTickInterval:ss,setTodayMarker:rs,getTodayMarker:is,setAccTitle:ge,getAccTitle:ye,setDiagramTitle:ke,getDiagramTitle:me,setDiagramId:Ke,setDisplayMode:us,getDisplayMode:ds,setAccDescription:he,getAccDescription:fe,addSection:vs,getSections:ps,getTasks:Ts,addTask:Cs,findTaskById:at,addTaskOrg:Ms,setIncludes:hs,getIncludes:ms,setExcludes:ks,getExcludes:ys,setClickEvent:$s,setLink:Es,getLinks:gs,bindFunctions:Ls,parseDuration:oe,isInvalidDate:ne,setWeekday:xs,getWeekday:bs,setWeekend:ws};function Ht(t,i,n){let r=!0;for(;r;)r=!1,n.forEach(function(a){const g="^\\s*"+a+"\\s*$",p=new RegExp(g);t[0].match(p)&&(i[a]=!0,t.shift(1),r=!0)})}c(Ht,"getTaskTags");X.extend(Ue);var Fs=c(function(){nt.debug("Something is calling, setConf, remove the call")},"setConf"),re={monday:Oe,tuesday:Ae,wednesday:Fe,thursday:Ye,friday:Le,saturday:$e,sunday:Ie},As=c((t,i)=>{let n=[...t].map(()=>-1/0),r=[...t].sort((g,p)=>g.startTime-p.startTime||g.order-p.order),a=0;for(const g of r)for(let p=0;p<n.length;p++)if(g.startTime>=n[p]){n[p]=g.endTime,g.order=p+i,p>a&&(a=p);break}return a},"getMaxIntersections"),et,Mt=1e4,Os=c(function(t,i,n,r){const a=ut().gantt;r.db.setDiagramId(i);const g=ut().securityLevel;let p;g==="sandbox"&&(p=pt("#i"+i));const D=g==="sandbox"?pt(p.nodes()[0].contentDocument.body):pt("body"),A=g==="sandbox"?p.nodes()[0].contentDocument:document,P=A.getElementById(i);et=P.parentElement.offsetWidth,et===void 0&&(et=1200),a.useWidth!==void 0&&(et=a.useWidth);const w=r.db.getTasks();let W=[];for(const u of w)W.push(u.type);W=d(W);const N={};let R=2*a.topPadding;if(r.db.getDisplayMode()==="compact"||a.displayMode==="compact"){const u={};for(const y of w)u[y.section]===void 0?u[y.section]=[y]:u[y.section].push(y);let v=0;for(const y of Object.keys(u)){const k=As(u[y],v)+1;v+=k,R+=k*(a.barHeight+a.barGap),N[y]=k}}else{R+=w.length*(a.barHeight+a.barGap);for(const u of W)N[u]=w.filter(v=>v.type===u).length}P.setAttribute("viewBox","0 0 "+et+" "+R);const V=D.select(`[id="${i}"]`),M=_e().domain([De(w,function(u){return u.startTime}),Se(w,function(u){return u.endTime})]).rangeRound([0,et-a.leftPadding-a.rightPadding]);function _(u,v){const y=u.startTime,k=v.startTime;let f=0;return y>k?f=1:y<k&&(f=-1),f}c(_,"taskCompare"),w.sort(_),S(w,et,R),ve(V,R,et,a.useMaxWidth),V.append("text").text(r.db.getDiagramTitle()).attr("x",et/2).attr("y",a.titleTopMargin).attr("class","titleText");function S(u,v,y){const k=a.barHeight,f=k+a.barGap,o=a.topPadding,l=a.leftPadding,h=Ce().domain([0,W.length]).range(["#00B9FA","#F95002"]).interpolate(Me);L(f,o,l,v,y,u,r.db.getExcludes(),r.db.getIncludes()),q(l,o,v,y),F(u,f,o,l,k,h,v),E(f,o),T(l,o,v,y)}c(S,"makeGantt");function F(u,v,y,k,f,o,l){u.sort((e,b)=>e.vert===b.vert?0:e.vert?1:-1);const m=[...new Set(u.map(e=>e.order))].map(e=>u.find(b=>b.order===e));V.append("g").selectAll("rect").data(m).enter().append("rect").attr("x",0).attr("y",function(e,b){return b=e.order,b*v+y-2}).attr("width",function(){return l-a.rightPadding/2}).attr("height",v).attr("class",function(e){for(const[b,Y]of W.entries())if(e.type===Y)return"section section"+b%a.numberSectionStyles;return"section section0"}).enter();const x=V.append("g").selectAll("rect").data(u).enter(),s=r.db.getLinks();if(x.append("rect").attr("id",function(e){return i+"-"+e.id}).attr("rx",3).attr("ry",3).attr("x",function(e){return e.milestone?M(e.startTime)+k+.5*(M(e.endTime)-M(e.startTime))-.5*f:M(e.startTime)+k}).attr("y",function(e,b){return b=e.order,e.vert?a.gridLineStartPadding:b*v+y}).attr("width",function(e){return e.milestone?f:e.vert?.08*f:M(e.renderEndTime||e.endTime)-M(e.startTime)}).attr("height",function(e){return e.vert?w.length*(a.barHeight+a.barGap)+a.barHeight*2:f}).attr("transform-origin",function(e,b){return b=e.order,(M(e.startTime)+k+.5*(M(e.endTime)-M(e.startTime))).toString()+"px "+(b*v+y+.5*f).toString()+"px"}).attr("class",function(e){const b="task";let Y="";e.classes.length>0&&(Y=e.classes.join(" "));let $=0;for(const[G,C]of W.entries())e.type===C&&($=G%a.numberSectionStyles);let I="";return e.active?e.crit?I+=" activeCrit":I=" active":e.done?e.crit?I=" doneCrit":I=" done":e.crit&&(I+=" crit"),I.length===0&&(I=" task"),e.milestone&&(I=" milestone "+I),e.vert&&(I=" vert "+I),I+=$,I+=" "+Y,b+I}),x.append("text").attr("id",function(e){return i+"-"+e.id+"-text"}).text(function(e){return e.task}).attr("font-size",a.fontSize).attr("x",function(e){let b=M(e.startTime),Y=M(e.renderEndTime||e.endTime);if(e.milestone&&(b+=.5*(M(e.endTime)-M(e.startTime))-.5*f,Y=b+f),e.vert)return M(e.startTime)+k;const $=this.getBBox().width;return $>Y-b?Y+$+1.5*a.leftPadding>l?b+k-5:Y+k+5:(Y-b)/2+b+k}).attr("y",function(e,b){return e.vert?a.gridLineStartPadding+w.length*(a.barHeight+a.barGap)+60:(b=e.order,b*v+a.barHeight/2+(a.fontSize/2-2)+y)}).attr("text-height",f).attr("class",function(e){const b=M(e.startTime);let Y=M(e.endTime);e.milestone&&(Y=b+f);const $=this.getBBox().width;let I="";e.classes.length>0&&(I=e.classes.join(" "));let G=0;for(const[Q,st]of W.entries())e.type===st&&(G=Q%a.numberSectionStyles);let C="";return e.active&&(e.crit?C="activeCritText"+G:C="activeText"+G),e.done?e.crit?C=C+" doneCritText"+G:C=C+" doneText"+G:e.crit&&(C=C+" critText"+G),e.milestone&&(C+=" milestoneText"),e.vert&&(C+=" vertText"),$>Y-b?Y+$+1.5*a.leftPadding>l?I+" taskTextOutsideLeft taskTextOutside"+G+" "+C:I+" taskTextOutsideRight taskTextOutside"+G+" "+C+" width-"+$:I+" taskText taskText"+G+" "+C+" width-"+$}),ut().securityLevel==="sandbox"){let e;e=pt("#i"+i);const b=e.nodes()[0].contentDocument;x.filter(function(Y){return s.has(Y.id)}).each(function(Y){var $=b.querySelector("#"+CSS.escape(i+"-"+Y.id)),I=b.querySelector("#"+CSS.escape(i+"-"+Y.id+"-text"));const G=$.parentNode;var C=b.createElement("a");C.setAttribute("xlink:href",s.get(Y.id)),C.setAttribute("target","_top"),G.appendChild(C),C.appendChild($),C.appendChild(I)})}}c(F,"drawRects");function L(u,v,y,k,f,o,l,h){if(l.length===0&&h.length===0)return;let m,x;for(const{startTime:$,endTime:I}of o)(m===void 0||$<m)&&(m=$),(x===void 0||I>x)&&(x=I);if(!m||!x)return;if(X(x).diff(X(m),"year")>5){nt.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}const s=r.db.getDateFormat(),O=[];let e=null,b=X(m);for(;b.valueOf()<=x;)r.db.isInvalidDate(b,s,l,h)?e?e.end=b:e={start:b,end:b}:e&&(O.push(e),e=null),b=b.add(1,"d");V.append("g").selectAll("rect").data(O).enter().append("rect").attr("id",$=>i+"-exclude-"+$.start.format("YYYY-MM-DD")).attr("x",$=>M($.start.startOf("day"))+y).attr("y",a.gridLineStartPadding).attr("width",$=>M($.end.endOf("day"))-M($.start.startOf("day"))).attr("height",f-v-a.gridLineStartPadding).attr("transform-origin",function($,I){return(M($.start)+y+.5*(M($.end)-M($.start))).toString()+"px "+(I*u+.5*f).toString()+"px"}).attr("class","exclude-range")}c(L,"drawExcludeDays");function z(u,v,y,k){if(y<=0||u>v)return 1/0;const f=v-u,o=X.duration({[k??"day"]:y}).asMilliseconds();return o<=0?1/0:Math.ceil(f/o)}c(z,"getEstimatedTickCount");function q(u,v,y,k){const f=r.db.getDateFormat(),o=r.db.getAxisFormat();let l;o?l=o:f==="D"?l="%d":l=a.axisFormat??"%Y-%m-%d";let h=Ee(M).tickSize(-k+v+a.gridLineStartPadding).tickFormat(qt(l));const x=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(r.db.getTickInterval()||a.tickInterval);if(x!==null){const s=parseInt(x[1],10);if(isNaN(s)||s<=0)nt.warn(`Invalid tick interval value: "${x[1]}". Skipping custom tick interval.`);else{const O=x[2],e=r.db.getWeekday()||a.weekday,b=M.domain(),Y=b[0],$=b[1],I=z(Y,$,s,O);if(I>Mt)nt.warn(`The tick interval "${s}${O}" would generate ${I} ticks, which exceeds the maximum allowed (${Mt}). This may indicate an invalid date or time range. Skipping custom tick interval.`);else switch(O){case"millisecond":h.ticks(Qt.every(s));break;case"second":h.ticks(Zt.every(s));break;case"minute":h.ticks(Ut.every(s));break;case"hour":h.ticks(jt.every(s));break;case"day":h.ticks(Xt.every(s));break;case"week":h.ticks(re[e].every(s));break;case"month":h.ticks(Gt.every(s));break}}}if(V.append("g").attr("class","grid").attr("transform","translate("+u+", "+(k-50)+")").call(h).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),r.db.topAxisEnabled()||a.topAxis){let s=We(M).tickSize(-k+v+a.gridLineStartPadding).tickFormat(qt(l));if(x!==null){const O=parseInt(x[1],10);if(isNaN(O)||O<=0)nt.warn(`Invalid tick interval value: "${x[1]}". Skipping custom tick interval.`);else{const e=x[2],b=r.db.getWeekday()||a.weekday,Y=M.domain(),$=Y[0],I=Y[1];if(z($,I,O,e)<=Mt)switch(e){case"millisecond":s.ticks(Qt.every(O));break;case"second":s.ticks(Zt.every(O));break;case"minute":s.ticks(Ut.every(O));break;case"hour":s.ticks(jt.every(O));break;case"day":s.ticks(Xt.every(O));break;case"week":s.ticks(re[b].every(O));break;case"month":s.ticks(Gt.every(O));break}}}V.append("g").attr("class","grid").attr("transform","translate("+u+", "+v+")").call(s).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}c(q,"makeGrid");function E(u,v){let y=0;const k=Object.keys(N).map(f=>[f,N[f]]);V.append("g").selectAll("text").data(k).enter().append(function(f){const o=f[0].split(pe.lineBreakRegex),l=-(o.length-1)/2,h=A.createElementNS("http://www.w3.org/2000/svg","text");h.setAttribute("dy",l+"em");for(const[m,x]of o.entries()){const s=A.createElementNS("http://www.w3.org/2000/svg","tspan");s.setAttribute("alignment-baseline","central"),s.setAttribute("x","10"),m>0&&s.setAttribute("dy","1em"),s.textContent=x,h.appendChild(s)}return h}).attr("x",10).attr("y",function(f,o){if(o>0)for(let l=0;l<o;l++)return y+=k[o-1][1],f[1]*u/2+y*u+v;else return f[1]*u/2+v}).attr("font-size",a.sectionFontSize).attr("class",function(f){for(const[o,l]of W.entries())if(f[0]===l)return"sectionTitle sectionTitle"+o%a.numberSectionStyles;return"sectionTitle"})}c(E,"vertLabels");function T(u,v,y,k){const f=r.db.getTodayMarker();if(f==="off")return;const o=V.append("g").attr("class","today"),l=new Date,h=o.append("line");h.attr("x1",M(l)+u).attr("x2",M(l)+u).attr("y1",a.titleTopMargin).attr("y2",k-a.titleTopMargin).attr("class","today"),f!==""&&h.attr("style",f.replace(/,/g,";"))}c(T,"drawToday");function d(u){const v={},y=[];for(let k=0,f=u.length;k<f;++k)Object.prototype.hasOwnProperty.call(v,u[k])||(v[u[k]]=!0,y.push(u[k]));return y}c(d,"checkUnique")},"draw"),Ws={setConf:Fs,draw:Os},Ps=c(t=>`
  .mermaid-main-font {
        font-family: ${t.fontFamily};
  }

  .exclude-range {
    fill: ${t.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${t.sectionBkgColor};
  }

  .section2 {
    fill: ${t.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${t.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${t.titleColor};
  }

  .sectionTitle1 {
    fill: ${t.titleColor};
  }

  .sectionTitle2 {
    fill: ${t.titleColor};
  }

  .sectionTitle3 {
    fill: ${t.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: ${t.fontFamily};
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${t.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${t.fontFamily};
    fill: ${t.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${t.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideRight {
    fill: ${t.taskTextDarkColor};
    text-anchor: start;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideLeft {
    fill: ${t.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${t.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${t.taskBkgColor};
    stroke: ${t.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${t.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${t.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${t.activeTaskBkgColor};
    stroke: ${t.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${t.doneTaskBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  /* Done task text displayed outside the bar sits against the diagram background,
     not against the done-task bar, so it must use the outside/contrast color. */
  .doneText0.taskTextOutsideLeft,
  .doneText0.taskTextOutsideRight,
  .doneText1.taskTextOutsideLeft,
  .doneText1.taskTextOutsideRight,
  .doneText2.taskTextOutsideLeft,
  .doneText2.taskTextOutsideRight,
  .doneText3.taskTextOutsideLeft,
  .doneText3.taskTextOutsideRight {
    fill: ${t.taskTextOutsideColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  /* Done-crit task text outside the bar — same reasoning as doneText above. */
  .doneCritText0.taskTextOutsideLeft,
  .doneCritText0.taskTextOutsideRight,
  .doneCritText1.taskTextOutsideLeft,
  .doneCritText1.taskTextOutsideRight,
  .doneCritText2.taskTextOutsideLeft,
  .doneCritText2.taskTextOutsideRight,
  .doneCritText3.taskTextOutsideLeft,
  .doneCritText3.taskTextOutsideRight {
    fill: ${t.taskTextOutsideColor} !important;
  }

  .vert {
    stroke: ${t.vertLineColor};
  }

  .vertText {
    font-size: 15px;
    text-anchor: middle;
    fill: ${t.vertLineColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.titleColor||t.textColor};
    font-family: ${t.fontFamily};
  }
`,"getStyles"),Rs=Ps,Gs={parser:Ze,db:Ys,renderer:Ws,styles:Rs};export{Gs as diagram};
