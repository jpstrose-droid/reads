// Block-capital handwriting, drawn as pen strokes rather than set in a font.
// Habits taken from studying real all-caps notes: wide low letters, few pen lifts,
// a bigger first letter, letters that touch or join, clear gaps between words,
// heavier downstrokes, quick tapered exits, and lines that wander.
const Hand=(()=>{
// Each letter has several forms, most usual first. Points are x,y (top 0, baseline 1);
// ";" lifts the pen, "^" is a sharp turn, everything else is taken as a curve.
const F={
A:['0,1 .35,0^ .64,1;.1,.67 .72,.6','0,1.02 .33,0^ .6,.98^ .13,.68^ .7,.61','0,1 .2,.16 .34,.02 .48,.34 .62,1;.1,.64 .7,.6'],
B:['.03,.02 .02,1;-.04,.05 .42,.03 .45,.3 .12,.47^ .54,.55 .52,.88 0,1','.03,0 .02,1^ .04,.1^ .42,.02 .46,.27 .14,.46^ .56,.56 .5,.93 .02,1'],
C:['.6,.13 .37,0 .07,.35 .1,.85 .36,1 .68,.87','.62,.06 .28,.06 .02,.5 .2,.96 .68,.92'],
D:['.04,.03 .03,1;-.06,.06 .42,.04 .68,.42 .5,.86 0,1','.05,0 .03,.97^ .48,.9 .7,.46 .42,.08 -.05,.05'],
E:['.56,.01 .06,.05^ .02,.96^ .6,.92;.05,.51 .5,.46','.56,.02 .12,.09 .03,.55 .12,.94 .6,.91;.06,.51 .52,.46','.05,.03 .02,.96^ .6,.93;.03,.05 .56,0;.05,.5 .46,.47'],
F:['.6,-.01 .05,.04^ .02,1.02;.05,.5 .5,.45','.05,.02 .02,1.02;.02,.05 .6,-.02;.05,.49 .48,.45'],
G:['.6,.12 .34,0 .05,.36 .1,.86 .38,1 .6,.84 .62,.6;.34,.61 .76,.57','.6,.1 .3,.02 .03,.5 .22,.98 .56,.88 .63,.58^ .33,.61'],
H:['.03,0 0,1;.6,-.02 .56,1.02;-.02,.53 .64,.46','.03,.01 .02,1;.6,0 .57,1;-.05,.55 .67,.46','.03,0 0,1^ .03,.56^ .58,.47;.6,-.04 .56,1.02'],
I:['.04,0 0,1','.02,.02 .01,.98'],
J:['.46,0 .45,.7 .25,1 0,.8','.08,.05 .66,-.01;.46,.02 .45,.7 .25,1 0,.83'],
K:['.03,0 0,1;.56,.03 .06,.57^ .62,1','.03,0 0,1;.52,.08 .1,.5 .2,.62 .64,.97'],
L:['.05,0 .01,.7 .1,.96 .6,.91','.04,0 .01,.97^ .57,.93'],
M:['0,1 .09,.02^ .38,.68^ .7,0^ .78,1','0,1 .1,.05^ .33,.6 .43,.6 .68,.02^ .76,.98','.06,.02 0,1;.07,.05 .38,.66^ .72,0^ .76,1'],
N:['0,1 .07,.02^ .55,.97^ .62,-.04','.04,.02 0,1;.04,.05 .48,.88 .57,.88 .62,-.03','0,1 .06,.04^ .5,.92 .58,.86 .61,0'],
O:['.38,.05 .08,.2 .04,.74 .28,.98 .6,.78 .62,.28 .36,.03 .2,.09','.5,.1 .2,.06 0,.5 .2,.96 .55,.84 .63,.36 .42,.06 .3,.07'],
P:['.04,.02 0,1.04;-.04,.06 .48,.02 .58,.28 .37,.5 .04,.55','.02,1.03 .05,.06^ .48,.02 .58,.26 .4,.5 .03,.55'],
Q:['.38,.05 .08,.2 .04,.74 .28,.98 .6,.78 .62,.28 .36,.03 .2,.09;.4,.7 .76,1.1'],
R:['.04,.02 0,1;-.04,.06 .47,.02 .53,.25 .13,.5^ .64,1','.04,0 0,1;-.01,.08 .46,.02 .52,.24 .2,.48 .25,.57 .68,.96','.01,1 .05,.06^ .47,.02 .52,.25 .12,.51^ .66,.98'],
S:['.54,.09 .3,0 .07,.2 .27,.44 .52,.68 .36,.97 0,.91','.58,.02 .15,.1 .13,.34 .48,.56 .5,.82 .3,.97 0,.95'],
T:['0,.05 .68,-.02;.35,.02 .3,1','-.06,.07 .8,-.04;.33,.03 .3,1.02'],
U:['.02,0 0,.66 .22,.99 .53,.74 .6,0','.02,0 .02,.7 .24,.98 .53,.7 .6,0^ .6,1'],
V:['0,0 .29,1^ .66,-.05','0,.02 .22,.88 .32,.94 .64,-.04'],
W:['0,0 .2,.99^ .44,.32^ .64,1^ .92,-.04','0,.02 .1,.8 .26,.96 .42,.6 .46,.28^ .54,.88 .7,.94 .9,-.02'],
X:['.02,.02 .62,1;.6,0 0,1'],
Y:['0,0 .3,.52;.64,-.04 .14,1.12','.02,0 .08,.42 .32,.52 .58,.38;.63,-.02 .5,.6 .34,1.14'],
Z:['.02,.04 .57,0^ 0,.98^ .66,.94'],
0:['.32,.02 .04,.3 .06,.8 .28,1 .53,.7 .5,.2 .28,0 .16,.08'],1:['0,.18 .15,0^ .12,1','.05,0 .02,1'],
2:['.02,.2 .24,0 .5,.18 .36,.54 0,.97^ .6,.93','0,.16 .3,0 .48,.24 .24,.66 .02,.95 .2,.93 .62,.96'],3:['.02,.08 .36,0 .46,.22 .17,.46^ .5,.56 .5,.88 0,.98'],
4:['.12,.02 0,.57^ .6,.52;.43,.14 .37,1.04'],5:['.1,.05 .06,.44^ .42,.42 .52,.7 .34,.98 0,.94;.09,.05 .56,0'],
6:['.4,0 .08,.4 .04,.8 .26,1 .5,.78 .34,.54 .06,.68'],7:['0,.05 .54,0^ .2,1.04'],
8:['.46,.14 .22,0 .08,.22 .44,.62 .36,.97 .08,.94 .06,.66 .44,.28 .46,.12'],9:['.48,.16 .2,.02 .04,.28 .2,.5 .46,.3 .5,.12^ .4,1.04'],
'.':['.02,.92 .08,.98','.04,.9 .05,.97'],',':['.09,.88 .08,1.02 -.02,1.2'],"'":['.06,-.06 .02,.2'],'(':['.2,-.1 .03,.3 .04,.78 .2,1.14'],')':['0,-.1 .17,.3 .16,.75 -.02,1.14'],
'-':['.02,.57 .42,.53'],'/':['.46,-.1 -.04,1.12'],'?':['.02,.14 .26,-.02 .46,.2 .22,.48 .19,.72;.17,.95 .2,.98'],'%':['.6,0 .02,1;.16,.04 .02,.2 .14,.36 .26,.2 .14,.04;.5,.62 .36,.8 .48,.97 .62,.8 .48,.61'],
'!':['.08,-.04 .07,.3 .05,.68;.03,.92 .05,.98'],':':['.05,.38 .07,.44;.04,.9 .06,.96'],'"':['.05,-.06 .02,.2;.26,-.06 .22,.2'],'&':['.66,.98 .16,.3 .2,.04 .42,.06 .36,.34 .04,.66 .14,.98 .4,.92 .64,.56'],'+':['.24,.3 .22,.86;0,.58 .48,.56'],'#':['.24,.08 .12,.96;.5,.06 .38,.96;.02,.36 .62,.32;0,.7 .58,.66'],
';':['.07,.42 .09,.45;.08,.88 .07,1.02 -.02,1.18']};
const GAP=.2,SP=.78,K=40,WIDE=1.26; // K: stored units per note unit
const S={};for(const c in F)S[c]=F[c].map(v=>{const st=v.split(';').map(s=>s.split(' ').map(p=>{const k=p.endsWith('^'),[x,y]=(k?p.slice(0,-1):p).split(',').map(Number);return{x:x*(c<'0'||c==';'||c=='?'?1:c<='9'?1.1:WIDE),y,k}}));
  return{st,w:Math.min(Math.max(...st.flat().map(p=>p.x)),/[MW]/.test(c)?1.2:.66*WIDE)}});
const KERN=(a,b)=>/[TFPYV]/.test(a)&&/[AOJCEU.,]/.test(b)?-.11:/[LA]/.test(a)&&/[TVYU]/.test(b)?-.1:/['.]/.test(b)?.1:a=='.'?.14:/[I1]/.test(b)||/[I1]/.test(a)?.09:0;
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/…/g,'...').replace(/[–—]/g,'-').replace(/[^\sA-Z0-9.,'()\-\/?%;!:"&+#]/g,'');
const width=w=>[...w].reduce((a,c,i)=>a+(S[c]||S['-'])[0].w+(i?GAP+KERN(w[i-1],c):0),0);
const measure=ws=>ws.reduce((a,w,i)=>a+width(w)+(i?SP:0),0);
function wrap(text,max){const L=[];let l=[];for(const w of clean(text).split(/\s+/)){if(l.length&&measure([...l,w])>max*1.03){L.push(l);l=[]}l.push(w)}if(l.length)L.push(l);return L}

// One pen stroke with varying width, as a filled outline.
function stroke(p,h,pen,R,flick){
  // split at sharp turns, sample each piece
  const parts=[];let cur=[p[0]];for(let i=1;i<p.length;i++){cur.push(p[i]);if(p[i].k&&i<p.length-1){parts.push(cur);cur=[p[i]]}}parts.push(cur);
  const runs=parts.map(q=>{const o=[];
    if(q.length==2){const[a,b]=q,dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy),m=(R()-.5)*.075+(dy>0?.018:0);q=[a,{x:a.x+dx*.5-dy*m,y:a.y+dy*.5+dx*m},b]}
    for(let i=0;i<q.length-1;i++){const a=q[i-1]||q[i],b=q[i],c=q[i+1],d=q[i+2]||c,n=Math.max(3,Math.ceil(Math.hypot(c.x-b.x,c.y-b.y)/h*9));
      for(let j=i?1:0;j<=n;j++){const t=j/n,t2=t*t,t3=t2*t,f=(A,B,C,D)=>.5*(2*B+(C-A)*t+(2*A-5*B+4*C-D)*t2+(3*B-A-3*C+D)*t3);o.push([f(a.x,b.x,c.x,d.x),f(a.y,b.y,c.y,d.y)])}}
    return o});
  let tot=0;const len=runs.map(r=>r.map((q,i)=>i?tot+=Math.hypot(q[0]-r[i-1][0],q[1]-r[i-1][1]):tot));
  const ph=R()*9,press=.92+R()*.2;let d='';
  runs.forEach((r,ri)=>{const n=r.length,L=[],Q=[];
    const W=r.map((q,i)=>{const a=r[Math.max(0,i-1)],b=r[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,down=(b[1]-a[1])/l,s=len[ri][i]/h,e=(tot-len[ri][i])/h;
      let w=press*(.95+.09*Math.max(0,down)-.1*Math.max(0,-down))*(1+.09*Math.sin(s*5+ph));
      w*=1+.2*Math.exp(-s/.07);w*=flick?1-.5*Math.exp(-e/.09):1+.16*Math.exp(-e/.06);
      return{w:w*pen/2,nx:-(b[1]-a[1])/l,ny:(b[0]-a[0])/l}});
    r.forEach((q,i)=>{const{w,nx,ny}=W[i];L.push([q[0]+nx*w,q[1]+ny*w]);Q.push([q[0]-nx*w,q[1]-ny*w])});
    const cap=(q,o,s)=>[-60,-20,20,60].map(g=>{g*=Math.PI/180;const tx=o.ny*s,ty=-o.nx*s;return[q[0]+(tx*Math.cos(g)+o.nx*s*-Math.sin(g))*o.w,q[1]+(ty*Math.cos(g)+o.ny*s*-Math.sin(g))*o.w]});
    const P=[...L,...cap(r[n-1],W[n-1],1),...Q.reverse(),...cap(r[0],W[0],-1)].map(q=>[Math.round(q[0]*K),Math.round(q[1]*K)]);
    d+='M'+P[0]+'l'+P.slice(1).map((q,i)=>{const x=q[0]-P[i][0],y=q[1]-P[i][1];return x+(y<0?'':' ')+y}).join(' ')+'z'});
  return d}

// One line of words. max squeezes the line if it would run off the paper.
function line(ws,x,y,h,R,o={}){
  const pen=o.pen||.85,nat=measure(ws)*h,sq=o.max?Math.min(1,o.max/nat):1,sl=o.slant??.07;
  let tilt=(R()-.6)*.03,x0=x,walk=0,d='',pend=null;const fl=R()*9;
  ws.forEach((w,wi)=>{const ws_=.96+R()*.08;walk+=(R()-.5)*h*.07;
    [...w].forEach((c,i)=>{const vs=S[c]||S['-'],r=R(),v=vs[vs.length>2?(r<.55?0:r<.84?1:2):vs.length>1&&r>.64?1:0];
      if(i)x+=KERN(w[i-1],c)*h*sq;
      const small=/[O0-9.,]/.test(c)&&c=='O'?.8+R()*.12:1,k=h*ws_*(i?.97-Math.min(i,6)*.008:1+R()*.12)*small*(.92+R()*.16),wd=sq*(.86+R()*.28)*(small<1?1.05:1),s2=sl+(R()-.5)*.13,rot=(R()-.5)*.12;
      walk=walk*.8+(R()-.5)*h*.05;
      const by=y+(x-x0)*tilt+Math.sin(x/13+fl)*h*.045+walk-(small<1?R()*h*.1:0);
      const map=p=>{const px=p.x*wd+(1-p.y)*s2,py=p.y-1;return{x:x+(px-py*0*rot)*k,y:by+(py-px*(.05+rot))*k,k:p.k}};
      v.st.forEach((st,si)=>{const j=p=>({x:p.x+(R()-.5)*.055,y:p.y+(R()-.5)*.06,k:p.k});
        let q=st.map(j);const a=q[q.length-2],b=q[q.length-1],across=b.x-a.x>Math.abs(b.y-a.y)*1.5;
        if(across&&R()<.5&&!/[.,]/.test(c)&&!/[I1.']/.test(w[i+1]||'')){const e=R()*.24;b.x+=e;b.y-=e*.1} // bar runs on
        q=q.map(map);
        if(pend){const f=q[0],g=Math.hypot(f.x-pend[pend.length-1].x,f.y-pend[pend.length-1].y);
          if(!si&&g<h*.5&&f.y-pend[pend.length-1].y<h*.25){pend[pend.length-1].k=1;q[0].k=1;q=[...pend,...q]}else d+=stroke(pend,h,pen,R,true);pend=null}
        if(/[.?;!:]/.test(c)&&st.length==2){d+=stroke(q,h,pen*1.35,R,false);return}
        const last=si==v.st.length-1,nx=w[i+1];
        // now and then the pen stays down into a letter that starts at the baseline
        if(last&&nx&&/[AMNPR]/.test(nx)&&/[LCEUAKRZ]/.test(c)&&q[q.length-1].y>by-h*.3&&R()<.5)pend=q;
        else d+=stroke(q,h,pen,R,R()<(across?.7:.4))});
      x+=(v.w*wd+GAP*(.5+R()*1.05)*sq)*k});
    if(pend){d+=stroke(pend,h,pen,R,true);pend=null}
    x+=(SP-GAP)*h*sq*(.85+R()*.4)});
  return d}
const ink=(d,col,op=.94)=>`<path transform="scale(${1/K})" d="${d}" fill="${col}" fill-opacity="${op}"/>`;
return{wrap,measure,line,ink,clean}})();
