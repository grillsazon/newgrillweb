
(function(){
  const btn=document.getElementById('openTheme'); if(!btn) return;
  const p=document.createElement('div'); p.style.position='fixed';p.style.right='12px';p.style.top='72px';
  p.style.background='var(--surface)';p.style.border='1px solid var(--border)';p.style.borderRadius='12px';p.style.padding='12px';p.style.zIndex='100';p.style.display='none';p.style.minWidth='260px';
  p.innerHTML=`<h3 style="margin:0 0 6px">Personalizar tema</h3>
  ${['brand','accent','bg','surface','text','muted','border'].map(k=>`
  <div style="display:flex;align-items:center;gap:8px;margin:6px 0">
    <div style="width:16px;height:16px;border:1px solid var(--border);border-radius:4px;background:var(--${k})"></div>
    <small style="width:80px">--${k}</small>
    <input data-var="${k}" placeholder="#hex o rgb()" style="flex:1;padding:8px;border-radius:8px;border:1px solid var(--border);background:#0e1117;color:var(--text)">
  </div>`).join('')}
  <div style="display:flex;gap:8px;margin-top:10px">
    <button id="themeSave" class="btn brand" style="flex:1">Guardar</button>
    <button id="themeReset" class="btn outline" style="flex:1">Restablecer</button>
  </div>`;
  document.body.appendChild(p);
  btn.onclick=()=> p.style.display = p.style.display==='none'?'block':'none';
  const KEY='GS_THEME_VARS';
  function apply(vars){ const root=document.documentElement; Object.entries(vars).forEach(([k,v])=>root.style.setProperty(`--${k}`,v)); localStorage.setItem(KEY,JSON.stringify(vars)); }
  const saved=localStorage.getItem(KEY); if(saved){ try{apply(JSON.parse(saved))}catch(e){} }
  p.querySelector('#themeSave').onclick=()=>{ const vars={}; p.querySelectorAll('input[data-var]').forEach(i=>{ if(i.value.trim()) vars[i.dataset.var]=i.value.trim();}); const current={brand:getComputedStyle(document.documentElement).getPropertyValue('--brand').trim(),accent:getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),bg:getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),surface:getComputedStyle(document.documentElement).getPropertyValue('--surface').trim(),text:getComputedStyle(document.documentElement).getPropertyValue('--text').trim(),muted:getComputedStyle(document.documentElement).getPropertyValue('--muted').trim(),border:getComputedStyle(document.documentElement).getPropertyValue('--border').trim()}; apply(Object.assign(current, vars)); };
  p.querySelector('#themeReset').onclick=()=>{ localStorage.removeItem(KEY); location.reload(); };
})();