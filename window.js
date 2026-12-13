(function(){
  function choose(slots,minutes){
    const baseline=slots[0].fastest;
    const deadline=Math.ceil(baseline.minutes)+minutes;
    const rows=slots.map((routes,h)=>{
      const options=Object.entries(routes).map(([type,r])=>({type,r,h,arrival:60*h+Math.ceil(r.minutes)}));
      const feasible=options.filter(x=>x.arrival<=deadline).sort((x,y)=>x.r.dose_ug-y.r.dose_ug||x.arrival-y.arrival);
      return feasible[0]||{...options[0],late:true};
    });
    const best=rows.filter(x=>!x.late).sort((x,y)=>x.r.dose_ug-y.r.dose_ug||x.arrival-y.arrival)[0];
    const saved=+(baseline.dose_ug-best.r.dose_ug).toFixed(2);
    return {best,rows,deadline,baseline,saved,percent:baseline.dose_ug?100*saved/baseline.dose_ug:0};
  }
  window.chooseTrip=choose;
})();
