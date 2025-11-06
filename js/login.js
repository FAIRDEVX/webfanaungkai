(function(){
  const form = document.getElementById('login-form');
  const input = document.getElementById('password');
  const eyeBtn = document.getElementById('toggle-eye');

  // Eye toggle
  if(eyeBtn){
    eyeBtn.addEventListener('click', () => {
      const isPw = input.getAttribute('type') === 'password';
      input.setAttribute('type', isPw ? 'text' : 'password');
      eyeBtn.textContent = isPw ? '🙈' : '👁️';
    });
  }

  function playChime(){
    try{
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o1 = ctx.createOscillator();
      const g = ctx.createGain();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(660, ctx.currentTime);
      o1.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.18);
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      o1.connect(g); g.connect(ctx.destination);
      o1.start();
      o1.stop(ctx.currentTime + 0.22);
      setTimeout(()=>ctx.close(), 300);
    }catch(e){}
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const userPass = (input.value || '').trim();
    const correct = getCorrectPassword();
    if(userPass === correct){
      playChime();
      Swal.fire({
        icon: 'success',
        title: 'เก่งมากอะอ้วงที่จำกันได้ ❤️',
        customClass: {
          popup: 'swal-gradient-good success-pop',
          title: 'swal-title-gradient-good',
          confirmButton: 'btn'
        },
        confirmButtonText: 'ขอต้อนรับนะจ้ะ'
      }).then(() => {
        window.location.href = 'main.html';
      });
    }else{
      Swal.fire({
        icon: 'error',
        title: 'ใส่รหัสผ่านผิด',
        html: '<span class="swal-title-gradient-bad">จำวันครบรอบของเราไม่ได้สินะเธอ <b>T^T</b></span>',
        customClass: {
          popup: 'swal-gradient error-shake',
          confirmButton: 'btn'
        },
        confirmButtonText: 'ลองใหม่'
      });
    }
  });
})();