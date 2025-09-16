function checkCode() {
  const input = document.getElementById('codeInput').value.toLowerCase();
  if (input === 'mooiste') {
    document.getElementById('entry-screen').style.display = 'none';
    document.getElementById('welcome-screen').classList.remove('hidden');

    const message = "Welcome my love, enjoy your stay. — From Mr Gouws 💕";
    let i = 0;
    const target = document.querySelector('#welcome-screen h2');
    target.innerHTML = "";

    const typeWriter = setInterval(() => {
      target.innerHTML += message.charAt(i);
      i++;
      if (i === message.length) {
        clearInterval(typeWriter);

        // Wait 2 seconds AFTER typing finishes before fading out
        setTimeout(() => {
          target.classList.add('fade-out');
        }, 2000);

        // Show menu right after fade (5s fade duration)
        setTimeout(() => {
          document.getElementById('welcome-screen').style.display = 'none';
          document.getElementById('main-site').classList.remove('hidden');
          launchEffects();
        }, 7000); // 2s delay + 5s fade
      }
    }, 80);
  } else {
    alert("Oops! Try again, beautiful 💕");
  }
}

function launchEffects() {
  // Add floating hearts and butterflies
  const bg = document.querySelector('.background-effects');
  bg.innerHTML = '';
  for (let i = 0; i < 30; i++) {
    const emoji = document.createElement('div');
    emoji.className = 'float';
    emoji.innerText = Math.random() > 0.5 ? '🦋' : '💗';
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.animationDuration = 3 + Math.random() * 5 + 's';
    bg.appendChild(emoji);
  }
}



function showBlock(id) {
  const blocks = document.querySelectorAll('.content-block');
  blocks.forEach(block => block.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function closeBlock() {
  const blocks = document.querySelectorAll('.content-block');
  blocks.forEach(block => block.classList.add('hidden'));
}