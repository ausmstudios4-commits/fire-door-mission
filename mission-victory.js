/* Completion count-up; all points are read from the existing mission score. */
(() => {
  'use strict';
  let frame=0,current=null;
  function finish(){
    if(frame)window.cancelAnimationFrame(frame);frame=0;
    if(current?.node.isConnected)current.node.textContent=String(current.score);
    current=null;
  }
  function play(host,score){
    finish();const node=host?.querySelector('#victory-count');if(!node)return;
    node.textContent=String(score);
    if(!window.requestAnimationFrame||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    current={node,score};node.textContent='0';let start=null;
    const draw=time=>{
      if(!current||!node.isConnected){finish();return;}
      if(start===null)start=time;
      const t=Math.min(1,(time-start)/1600);
      node.textContent=String(Math.round(score*(1-(1-t)**3)));
      if(t<1)frame=window.requestAnimationFrame(draw);else finish();
    };
    frame=window.requestAnimationFrame(draw);
  }
  window.MissionVictory={play,finish};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finish();});
  document.addEventListener('DOMContentLoaded',()=>{
    const q=window.questionOne;if(!q)return;
    for(const key of ['enter','exit']){const original=q[key].bind(q);q[key]=function(...args){finish();return original(...args);};}
  });
})();
