(function(){
  function rng(seed){let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=(h<<13)|(h>>>19);}return function(){h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296;};}
  function gauss(r){let u=0,v=0;while(u===0)u=r();while(v===0)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
  function makePoints(seed,n,spread){const r=rng(seed),pts=[];for(let i=0;i<n;i++){pts.push({dx:gauss(r)*spread,dy:gauss(r)*spread,cluster:i<n/2?'a':'b',size:1.6+r()*1.8});}return pts;}
  const A='#2B3EFF',B='#E23A6B',C='#EDFF38';
  function render(svg,pts,ca,cb,radius){
    let out='';
    for(const p of pts){
      const c=p.cluster==='a'?ca:cb,x=c.x+p.dx,y=c.y+p.dy;
      const inA=Math.hypot(x-ca.x,y-ca.y)<radius,inB=Math.hypot(x-cb.x,y-cb.y)<radius;
      const fill=(inA&&inB)?C:(p.cluster==='a'?A:B),op=(inA&&inB)?1:0.85;
      out+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.size.toFixed(2)}" fill="${fill}" opacity="${op}"/>`;
    }
    const t=svg.querySelector('title');svg.innerHTML=(t?t.outerHTML:'')+out;
  }
  // Hero: one page-load moment. Two clusters drift together; the overlap turns yellow.
  const hero=document.getElementById('heroMap');
  if(hero){
    const pts=makePoints('density-done-well-2026',420,52),R=105;
    const start={a:{x:110,y:200},b:{x:410,y:200}},end={a:{x:205,y:200},b:{x:315,y:200}};
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){render(hero,pts,end.a,end.b,R);}
    else{
      const t0=performance.now(),dur=1900,ease=t=>1-Math.pow(1-t,3);
      (function frame(now){
        const t=Math.min(1,(now-t0-300)/dur),e=ease(Math.max(0,t));
        render(hero,pts,{x:start.a.x+(end.a.x-start.a.x)*e,y:200},{x:start.b.x+(end.b.x-start.b.x)*e,y:200},R);
        if(t<1)requestAnimationFrame(frame);
      })(t0);
    }
  }
  // Project fields: each card draws its own project's opinion groups. data-groups gives each group's size in people,
  // one dot per person, coloured blue, pink and teal in that order. Density's page draws its supporters blue and its
  // sceptics red, so its card lists the supporters first. The largest group spreads about as far as the old
  // two-cluster field did, and the others by the square root of their share of it, so every card fills its box and a
  // dense project looks dense. Two groups sit side by side and three in a triangle, close enough to touch; a dot within
  // another group's reach turns yellow, the shared ground. The groups and their sizes are real; the positions are
  // drawn, not measured. Seeded by slug, so each project always has the same shape. A card without data-groups keeps
  // the two-cluster field. A dot that would fall off the edge is drawn again.
  const GROUP_COLOURS=[A,B,'#00A0B0'];
  function renderGroups(svg,seed,sizes){
    const r=rng(seed),k=sizes.length,top=Math.max(...sizes),sig=sizes.map(n=>Math.max(9,21*Math.sqrt(n/top)));
    const cs=k===2?[{x:80-0.575*(sig[0]+sig[1]),y:80},{x:80+0.575*(sig[0]+sig[1]),y:80}]
      :[-150,-30,90].map(a=>{const rho=1.15*2*(sig[0]+sig[1]+sig[2])/3/Math.sqrt(3);return{x:80+rho*Math.cos(a*Math.PI/180),y:80+rho*Math.sin(a*Math.PI/180)};});
    const pts=[];
    sizes.forEach((n,g)=>{for(let i=0;i<n;i++){
      let x,y,tries=0;
      do{x=cs[g].x+gauss(r)*sig[g];y=cs[g].y+gauss(r)*sig[g];}while((x<5||x>155||y<5||y>155)&&++tries<8);
      const shared=cs.some((c,j)=>j!==g&&Math.hypot(x-c.x,y-c.y)<1.3*sig[j]);
      pts.push({x,y,g,shared,size:1.6+r()*1.8});
    }});
    pts.sort((p,q)=>p.shared-q.shared);
    let out='';
    for(const p of pts)out+=`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.size.toFixed(2)}" fill="${p.shared?C:GROUP_COLOURS[p.g]}" opacity="${p.shared?1:0.85}"/>`;
    const t=svg.querySelector('title');svg.innerHTML=(t?t.outerHTML:'')+out;
  }
  document.querySelectorAll('svg[data-field]').forEach(svg=>{
    const seed=svg.dataset.field,sizes=(svg.dataset.groups||'').split(',').map(Number).filter(n=>n>0);
    if(sizes.length===2||sizes.length===3){renderGroups(svg,seed,sizes);return;}
    const pts=makePoints(seed,150,22),r=rng(seed+'-layout'),off=18+r()*10;
    render(svg,pts,{x:80-off,y:80},{x:80+off,y:80},40);
  });
})();
