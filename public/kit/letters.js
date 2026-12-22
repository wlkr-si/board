const CUT=(()=>{
const bez=(P,n=80)=>Array.from({length:n+1},(_,i)=>{let Q=P;const t=i/n;while(Q.length>1)Q=Q.slice(1).map((q,j)=>[Q[j][0]+(q[0]-Q[j][0])*t,Q[j][1]+(q[1]-Q[j][1])*t]);return Q[0]})
const st=(a,b,o={})=>({p:bez([a,b]),w:1,l:.62,r:.38,at:.45,...o})
const cv=(P,o={})=>({p:bez(P),w:1,l:.5,r:.5,at:.5,...o})
const G={
W:{w:117,s:[st([0,101],[27,-1],{l:.4,r:.6,w:1.02}),st([37,0],[56,82],{l:.5,r:.5,w:.76,at:.38}),st([63,81],[82,-1],{l:.5,r:.5,w:.82,at:.6}),st([92,1],[119,103],{l:.6,r:.4,w:.98,at:.5})]},
L:{w:56,s:[st([5,102],[4,-1],{l:.58,r:.42}),st([4,1],[56,7],{l:.62,r:.38,w:.72,at:.5})]},
K:{w:54,s:[st([4,100],[5,-2],{l:.55,r:.45}),st([49,102],[14,50],{l:.4,r:.6,w:.84,at:.5}),st([15,51],[56,-1],{l:.6,r:.4,w:.98,at:.55})]},
R:{w:54,s:[st([5,101],[4,-1],{l:.55,r:.45}),cv([[12,99],[62,108],[66,52],[13,49]],{w:.98,l:.62,r:.38,at:.52}),st([23,45],[57,-1],{l:.6,r:.4,w:.94,at:.55})]},
S:{w:48,s:[cv([[46,88],[16,120],[-22,78],[22,54],[74,28],[34,-22],[0,13]],{w:1.06,l:.5,r:.5,at:.5})]},
I:{w:10,s:[st([4,101],[6,-1],{l:.45,r:.55})]}}
const STOP=(x)=>st([x+1,19],[x+8,-3],{w:.66,l:.5,r:.5,at:.6})
const lay=(sp,only)=>{if(only)return {s:G[only].s,w:G[only].w};let x=0;const s=[];const add=(q,x)=>s.push({...q,p:q.p.map(a=>[a[0]+x,a[1]])});const kern={L:-9,K:-4,R:-6};for(const c of 'WLKR.SI'){if(c==='.'){s.push(STOP(x-3));x+=10+sp*.62;continue}G[c].s.forEach(q=>add(q,x));x+=G[c].w+sp+(kern[c]||0)}return {s,w:x-sp}}
const outline=(q,W)=>{const p=q.p,n=p.length-1,A=[],B=[];p.forEach((c,i)=>{const a=p[Math.max(0,i-1)],d=p[Math.min(n,i+1)],l=Math.hypot(d[0]-a[0],d[1]-a[1])||1,t=i/n,u=t<q.at?t/q.at*.5:.5+(t-q.at)/(1-q.at)*.5,w=W*q.w*Math.pow(Math.sin(Math.PI*u),.78),nx=-(d[1]-a[1])/l,ny=(d[0]-a[0])/l;A.push([c[0]+nx*w*q.l,c[1]+ny*w*q.l]);B.push([c[0]-nx*w*q.r,c[1]-ny*w*q.r])});return [...A,...B.reverse()]}
const draw=(x,W,H,o={})=>{const {weight=20,sp=17,only,m=.86}=o,L=lay(sp,only),P=L.s.map(q=>outline(q,weight)),X=P.flat().map(q=>q[0]),Y=P.flat().map(q=>q[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y),k=Math.min(W*m/(b-a),H*m/(d-c));x.save();x.translate(W/2,H/2);x.scale(k,k);x.translate(-(a+b)/2,(c+d)/2);for(const q of P){x.beginPath();q.forEach((v,i)=>i?x.lineTo(v[0],-v[1]):x.moveTo(v[0],-v[1]));x.closePath();x.fill()}x.restore();return k*weight}
return {draw,lay,outline}})()
