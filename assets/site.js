// Hobaru füttern: 8 Snacks füllen die Backen, dann geht es von vorn los
(() => {
  const img = document.getElementById('feedImg'), msg = document.getElementById('feedMsg'), snack = document.getElementById('snack'), btn = document.getElementById('feedBtn');
  const SNACKS = ['🌽', '🍓', '🧀', '🌰', '🍒', '🌻', '🍇', '🥜'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src = (n) => 'assets/hobaru-' + Math.max(1, n) + '.webp';
  for (let i = 2; i <= 8; i++) new Image().src = src(i);
  let n = 0;
  btn.onclick = () => {
    if (n === 8) {
      n = 0; img.src = src(1); msg.textContent = 'Much lighter! Cheeks: 0 of 8'; btn.textContent = 'Give Hobaru a snack';
      return;
    }
    if (!calm) {
      snack.textContent = SNACKS[n];
      snack.animate([{ opacity: 1, transform: 'translate(-180px,-120px)' }, { opacity: 1, transform: 'translate(-50%,0) scale(.5)' }], { duration: 260, easing: 'ease-in' });
      img.parentElement.animate([{ transform: 'none' }, { transform: 'scale(1.06,.95)' }, { transform: 'none' }], { duration: 220, delay: 240 });
    }
    n++;
    setTimeout(() => { img.src = src(n); }, calm ? 0 : 240);
    msg.textContent = n === 8 ? 'Full cheeks! That is 15 extra points.' : 'Cheeks: ' + n + ' of 8';
    if (n === 8) btn.textContent = 'Too heavy? Poop!';
  };
})();
