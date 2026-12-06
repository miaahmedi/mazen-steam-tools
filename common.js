// single-choice option groups. data-ans = index of correct answer (optional). data-cls = per-option class list (ok|mid|low)
function initOpts(root){root.querySelectorAll('.opts').forEach(g=>{
  const cls=(g.dataset.cls||'').split(',');
  g.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>{
    g.querySelectorAll('button').forEach(x=>x.classList.remove('sel','mid','low','wrong'));
    b.classList.add('sel'); if(cls[i]&&cls[i]!=='ok') b.classList.add(cls[i]);
    g.dataset.v=i; g.dispatchEvent(new Event('change',{bubbles:true}));
  }));
});}
function tabs(){document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p));
}));}
// check quiz in container: groups with data-ans
function grade(container,outEl,label){let ok=0,n=0;
  container.querySelectorAll('.opts[data-ans]').forEach(g=>{n++;const fb=g.parentElement.querySelector('.fb');const a=+g.dataset.ans;const v=g.dataset.v;
    const btns=g.querySelectorAll('button');
    if(v===undefined){fb.className='fb no';fb.textContent='اختر إجابة أولًا';return}
    if(+v===a){ok++;fb.className='fb ok';fb.textContent='✓ أحسنت'}
    else{btns[v].classList.remove('sel');btns[v].classList.add('wrong');btns[a].classList.add('sel');fb.className='fb no';fb.textContent='✗ الإجابة الصحيحة: '+btns[a].textContent}
  });
  outEl.textContent=(label||'نتيجتي')+': '+ok+' من '+n; return ok;}
// score: sum of selected (value = data-pts list)
function liveScore(container,outEl,fmt){const f=()=>{let s=0,c=0,n=0;container.querySelectorAll('.opts[data-pts]').forEach(g=>{n++;if(g.dataset.v!==undefined){c++;s+=+g.dataset.pts.split(',')[g.dataset.v]}});outEl.textContent=fmt(s,c,n)};container.addEventListener('change',f);f();}
