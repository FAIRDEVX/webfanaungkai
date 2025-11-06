(function(){
  function playClick(){
    try{
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(880, ctx.currentTime);
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.12);
      setTimeout(() => ctx.close(), 250);
    }catch(e){}
  }

  function spawnHearts(x, y, count){
    const layer = document.getElementById('fx-layer');
    if(!layer) return;
    for(let i=0;i<count;i++){
      const h = document.createElement('div');
      h.className = 'heart';
      const offsetX = (Math.random()*40 - 20);
      const delay = Math.random()*0.2;
      h.style.left = (x + offsetX) + 'px';
      h.style.top = (y + (Math.random()*10 - 5)) + 'px';
      h.style.animationDelay = delay + 's';
      h.style.opacity = 0.85 + Math.random()*0.15;
      h.style.transform = 'translateY(0) scale(' + (0.6 + Math.random()*0.6) + ') rotate(45deg)';
      layer.appendChild(h);
      setTimeout(()=> layer.removeChild(h), 2600);
    }
  }

  // Auto floating hearts every 1.2s
  function autoHearts(){
    const layer = document.getElementById('fx-layer');
    if(!layer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = Math.random()*w;
    const y = h - 20 + window.scrollY;
    spawnHearts(x, y, 6 + Math.floor(Math.random()*4));
  }
  setInterval(autoHearts, 1200);

  function burstHearts(cx, cy, bursts, perBurst, gap){
    let i=0;
    const timer = setInterval(()=>{
      // scatter around center
      for(let k=0;k<perBurst;k++){
        const angle = Math.random()*Math.PI*2;
        const radius = Math.random()*80;
        const x = cx + Math.cos(angle)*radius;
        const y = cy + Math.sin(angle)*radius;
        spawnHearts(x, y, 8 + Math.floor(Math.random()*6));
      }
      i++;
      if(i>=bursts) clearInterval(timer);
    }, gap);
  }

  const btn = document.getElementById('open-letter');
  if(btn){
    btn.addEventListener('click', function(){
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width/2 + window.scrollX;
      const y = rect.top + rect.height/2 + window.scrollY;
      spawnHearts(x, y, 14);
      playClick();
      Swal.fire({
        icon: 'info',
        title: 'จดหมายถึงอะอ้วง',
        html: '<div class="letter-text-gradient">'
            + '<span class="heart-beat">❤️</span> '
            + 'รักนะครับอะอ้วงอึ่งไข่ของเค้า อยู่ด้วยกันไปนาน ๆ นะ '
            + 'ขอบคุณที่เข้ามาแป๊บ ๆ ก็ 3 เดือนแล้วไวมาก '
            + 'รักนะจ้ะ จุ๊บจุ๊บ '
            + '<span class="heart-beat">❤️</span></div>',
        customClass: { 
          title: 'swal-letter-title',
          popup: 'swal-gradient-good',
          htmlContainer: 'swal-letter-body',
          confirmButton: 'btn'
        },
        confirmButtonText: 'เขินแล้วว'
      }).then((res)=>{
        if(res.isConfirmed){
          const cx = window.innerWidth/2 + window.scrollX;
          const cy = window.innerHeight*0.7 + window.scrollY;
          burstHearts(cx, cy, 6, 3, 120); // 6 bursts, 3 scatter points each, every 120ms
        }
      });
    });
  }
})();