
// ==== Public seed support for GitHub Pages ====
// We will try to load initial data from /data/seed.json on first visit
// so every visitor sees the same base menu. We also add a version FLAG
// to force-refresh when seed changes.
const FLAG = 'v1'; // bump this when you update seed.json
const KEY='GS_DATA_V3_' + FLAG;
function getData(){ const d=localStorage.getItem(KEY); if(d) try{return JSON.parse(d)}catch(e){} return null; }
function money(n){ return '$'+(Math.round(n*100)/100).toFixed(2); }
const CART_KEY='GS_CART';
function getCart(){ const c=localStorage.getItem(CART_KEY); return c?JSON.parse(c):[]; }
function setCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); }
function addToCart(item){ const cart=getCart(); const i=cart.findIndex(x=>x.name===item.name && x.price===item.price); if(i>-1) cart[i].qty+=1; else cart.push({name:item.name, price:item.price, qty:1}); setCart(cart); }

function renderSite(){
  const d=getData();
  if(!d){ document.getElementById('headline').innerText='Configura el sitio en Administración'; return; }
  document.getElementById('brandName').innerText=d.brand;
  document.getElementById('headline').innerText=d.headline;
  document.getElementById('subhead').innerText=d.subhead;
  document.getElementById('heroImg').src=d.hero||'assets/placeholder.jpg';
  document.getElementById('address').innerText=d.address;
  document.getElementById('year').innerText=new Date().getFullYear();
  document.getElementById('whatsLink').href='https://wa.me/'+(d.phone||'');

  const tagsC=document.getElementById('tags'); tagsC.innerHTML=''; (d.tags||[]).forEach(t=>{ const s=document.createElement('span'); s.className='tag'; s.innerText=t; tagsC.appendChild(s); });

  const promos=document.getElementById('promos'); promos.innerHTML=''; (d.promos||[]).forEach(p=>{
    const it=document.createElement('div'); it.className='item';
    it.innerHTML=`<img src="${p.img||'assets/placeholder.jpg'}"><div class="row"><strong>${p.name}</strong><span class="price">${money(p.price||0)}</span></div><small class="muted">${p.desc||''}</small><button class="btn brand">Añadir</button>`;
    it.querySelector('button').onclick=()=> addToCart({name:p.name, price:p.price});
    promos.appendChild(it);
  });

  const combos=document.getElementById('combos'); combos.innerHTML=''; (d.combos||[]).forEach(c=>{
    const it=document.createElement('div'); it.className='item';
    it.innerHTML=`<img src="${c.img||'assets/placeholder.jpg'}"><div class="row"><strong>${c.name}</strong><span class="price">${money(c.price||0)}</span></div><small class="muted">${c.desc||''}</small><button class="btn brand">Añadir</button>`;
    it.querySelector('button').onclick=()=> addToCart({name:c.name, price:c.price});
    combos.appendChild(it);
  });

  const menu=document.getElementById('menu'); menu.innerHTML=''; (d.menu||[]).forEach(m=>{
    const it=document.createElement('div'); it.className='item';
    it.innerHTML=`<img src="${m.img||'assets/placeholder.jpg'}"><div class="row"><strong>${m.name}</strong><span class="price">${money(m.price||0)}</span></div><small class="muted">${m.desc||''}</small><small class="muted">${m.cat||''}</small><button class="btn brand">Añadir</button>`;
    it.querySelector('button').onclick=()=> addToCart({name:m.name, price:m.price});
    menu.appendChild(it);
  });

  renderCart();
}

function renderCart(){
  const list=document.getElementById('cartList'); if(!list) return;
  const cart=getCart(); list.innerHTML=''; let total=0;
  cart.forEach((it,i)=>{
    total+=it.price*it.qty;
    const row=document.createElement('div'); row.className='row';
    row.innerHTML=`<div style="flex:1"><strong>${it.name}</strong><br><small class="muted">${money(it.price)} c/u</small></div>
                   <div class="qty"><button data-a="-">-</button><strong>${it.qty}</strong><button data-a="+">+</button>
                   <button data-a="x" class="btn outline">x</button></div>`;
    row.querySelector('[data-a="-"]').onclick=()=>{ if(it.qty>1) it.qty--; else cart.splice(i,1); setCart(cart); };
    row.querySelector('[data-a="+"]').onclick=()=>{ it.qty++; setCart(cart); };
    row.querySelector('[data-a="x"]').onclick=()=>{ cart.splice(i,1); setCart(cart); };
    list.appendChild(row);
  });
  document.getElementById('cartTotal').innerText=money(total);

  const toW=document.getElementById('toWhatsApp');
  toW.onclick=()=>{
    const d=getData()||{};
    const name=document.getElementById('customerName').value||'';
    const addr=document.getElementById('customerAddr').value||'';
    const lines=cart.map(it=>`• ${it.qty} x ${it.name} (${money(it.price)})`).join('%0A');
    const txt=`*Pedido Grill & Sazón*%0A${lines}%0A%0ATotal: ${money(total)}%0A%0A*Cliente:* ${encodeURIComponent(name)}%0A*Dirección:* ${encodeURIComponent(addr)}`;
    const href=`https://wa.me/${encodeURIComponent(d.phone||'')}/?text=${txt}`;
    window.open(href,'_blank');
  };
}

window.addEventListener('DOMContentLoaded', async ()=>{
  await loadSeedIfNeeded();
  renderSite();
  const cart=document.getElementById('cart');
  document.getElementById('openCart').onclick=()=> cart.classList.remove('hidden');
  document.getElementById('closeCart').onclick=()=> cart.classList.add('hidden');
});
  const cart=document.getElementById('cart');
  document.getElementById('openCart').onclick=()=> cart.classList.remove('hidden');
  document.getElementById('closeCart').onclick=()=> cart.classList.add('hidden');
});

function saveData(d){ localStorage.setItem(KEY, JSON.stringify(d)); }


async function loadSeedIfNeeded(){
  // if no local data, fetch seed and store
  const existing = getData();
  if(existing) return existing;
  try {
    // compute a safe relative path for GitHub Pages regardless of subfolder
    const seedUrl = new URL('data/seed.json?v=' + FLAG, window.location.href).toString();
    const res = await fetch(seedUrl, {cache:'no-store'});
    if(res.ok){
      const json = await res.json();
      saveData(json);
      return json;
    }
  } catch(e){ console.warn('seed fetch failed', e); }
  return null;
}

// Override on DOMContentLoaded to ensure seed import happens

