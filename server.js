const http = require('http');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Robots & Cats</title>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Fredoka+One&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: #0a0a0a;
      color: #fff;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Landing screen */
    .landing {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0a 70%);
    }
    .landing h1 {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.8rem;
      margin-bottom: 16px;
      background: linear-gradient(90deg, #00f0ff, #ff6ec7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .landing p {
      color: #888;
      font-size: 1.1rem;
      margin-bottom: 50px;
    }
    .btn-group {
      display: flex;
      gap: 40px;
    }
    .btn-robot, .btn-cats {
      width: 220px;
      height: 220px;
      border: none;
      border-radius: 24px;
      cursor: pointer;
      font-family: 'Fredoka One', sans-serif;
      font-size: 1.6rem;
      color: #fff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
    }
    .btn-robot {
      background: linear-gradient(135deg, #0f3460, #16213e);
      border: 2px solid #00f0ff;
      box-shadow: 0 0 30px rgba(0,240,255,0.2);
    }
    .btn-robot:hover {
      transform: scale(1.05);
      box-shadow: 0 0 50px rgba(0,240,255,0.4);
    }
    .btn-cats {
      background: linear-gradient(135deg, #462255, #3a1078);
      border: 2px solid #ff6ec7;
      box-shadow: 0 0 30px rgba(255,110,199,0.2);
    }
    .btn-cats:hover {
      transform: scale(1.05);
      box-shadow: 0 0 50px rgba(255,110,199,0.4);
    }
    .btn-icon { font-size: 4rem; }

    /* Gallery screen */
    .gallery {
      display: none;
      min-height: 100vh;
      padding-bottom: 60px;
    }
    .gallery.active { display: block; }

    .gallery-header {
      text-align: center;
      padding: 40px 20px 20px;
      position: relative;
    }
    .gallery-header h2 {
      font-family: 'Orbitron', sans-serif;
      font-size: 2.6rem;
      margin-bottom: 8px;
    }
    .gallery-header.robot-theme h2 {
      color: #00f0ff;
      text-shadow: 0 0 20px rgba(0,240,255,0.5);
    }
    .gallery-header.cats-theme h2 {
      font-family: 'Fredoka One', sans-serif;
      color: #ff6ec7;
      text-shadow: 0 0 20px rgba(255,110,199,0.5);
    }

    /* Timer bar */
    .timer-bar {
      width: 80%;
      max-width: 500px;
      height: 6px;
      background: #333;
      border-radius: 3px;
      margin: 16px auto 8px;
      overflow: hidden;
    }
    .timer-fill {
      height: 100%;
      border-radius: 3px;
      transition: width 1s linear;
    }
    .timer-fill.robot { background: #00f0ff; }
    .timer-fill.cats { background: #ff6ec7; }
    .timer-text {
      font-size: 0.85rem;
      color: #666;
      margin-bottom: 20px;
    }

    .back-btn {
      position: absolute;
      top: 20px;
      left: 20px;
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: #fff;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
      font-size: 0.9rem;
      transition: background 0.2s;
    }
    .back-btn:hover { background: rgba(255,255,255,0.2); }

    /* Image grid */
    .image-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 12px;
      padding: 0 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .image-card {
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      aspect-ratio: 1;
      opacity: 0;
      transform: scale(0.8);
      animation: popIn 0.4s ease forwards;
    }
    .image-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    @keyframes popIn {
      to { opacity: 1; transform: scale(1); }
    }

    /* Pulse effect on robot images */
    .robot-theme .image-card {
      border: 1px solid rgba(0,240,255,0.3);
      box-shadow: 0 0 15px rgba(0,240,255,0.1);
    }
    .cats-theme .image-card {
      border: 1px solid rgba(255,110,199,0.3);
      box-shadow: 0 0 15px rgba(255,110,199,0.1);
    }
  </style>
</head>
<body>

  <!-- Landing Screen -->
  <div class="landing" id="landing">
    <h1>Choose Your World</h1>
    <p>Pick a side. There is no going back... well, there's a back button.</p>
    <div class="btn-group">
      <button class="btn-robot" onclick="showGallery('robot')">
        <div class="btn-icon">&#129302;</div>
        Robot
      </button>
      <button class="btn-cats" onclick="showGallery('cats')">
        <div class="btn-icon">&#128049;</div>
        Cats
      </button>
    </div>
  </div>

  <!-- Gallery Screen -->
  <div class="gallery" id="gallery">
    <div class="gallery-header" id="galleryHeader">
      <button class="back-btn" onclick="goBack()">&#8592; Back</button>
      <h2 id="caption"></h2>
      <div class="timer-bar"><div class="timer-fill" id="timerFill"></div></div>
      <div class="timer-text" id="timerText"></div>
    </div>
    <div class="image-grid" id="imageGrid"></div>
  </div>

  <script>
    let audioTimeout = null;
    let timerInterval = null;
    let speechUtterances = [];
    let oscillators = [];
    let audioCtx = null;

    function showGallery(type) {
      document.getElementById('landing').style.display = 'none';
      const gallery = document.getElementById('gallery');
      gallery.classList.add('active');

      const header = document.getElementById('galleryHeader');
      const caption = document.getElementById('caption');
      const grid = document.getElementById('imageGrid');
      const timerFill = document.getElementById('timerFill');
      const timerText = document.getElementById('timerText');

      header.className = 'gallery-header ' + (type === 'robot' ? 'robot-theme' : 'cats-theme');
      gallery.className = 'gallery active ' + (type === 'robot' ? 'robot-theme' : 'cats-theme');
      timerFill.className = 'timer-fill ' + type;

      grid.innerHTML = '';

      if (type === 'robot') {
        caption.textContent = "It's a Robot's Life";
        generateRobotImages(grid);
        startRobotVoice();
      } else {
        caption.textContent = "It's a Cat's Life";
        generateCatImages(grid);
        startCatSounds();
      }

      // 30-second timer
      let remaining = 30;
      timerFill.style.width = '100%';
      timerText.textContent = '30s remaining';

      timerInterval = setInterval(() => {
        remaining--;
        timerFill.style.width = (remaining / 30 * 100) + '%';
        timerText.textContent = remaining + 's remaining';
        if (remaining <= 0) {
          clearInterval(timerInterval);
          timerText.textContent = 'Audio finished';
          stopAllAudio();
        }
      }, 1000);

      // Auto-stop audio after 30s
      audioTimeout = setTimeout(() => {
        stopAllAudio();
      }, 30000);
    }

    function generateRobotImages(grid) {
      const seeds = [
        'terminator', 'optimus', 'walle', 'bender', 'c3po', 'r2d2', 'ultron',
        'megatron', 'baymax', 'robocop', 'iron-giant', 'hal9000', 'johnny5',
        'voltron', 'gundam', 'atlas', 'asimo', 'sophia', 'data', 'cyberman',
        'dalek', 'marvin', 'gort', 'mechagodzilla', 'mazinger'
      ];
      seeds.forEach((seed, i) => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.style.animationDelay = (i * 0.08) + 's';
        card.innerHTML = '<img src="https://robohash.org/' + seed + '?size=400x400&set=set1" alt="Robot ' + seed + '">';
        grid.appendChild(card);
      });
    }

    function generateCatImages(grid) {
      // Use cataas.com with unique tags for different cat images
      const tags = [
        'cute', 'sleeping', 'playing', 'funny', 'kitten', 'black', 'orange',
        'white', 'tabby', 'fluffy', 'lazy', 'happy', 'silly', 'curious',
        'grumpy', 'tiny', 'fat', 'wild', 'calm', 'sweet', 'angry',
        'surprised', 'tired', 'hungry', 'proud'
      ];
      tags.forEach((tag, i) => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.style.animationDelay = (i * 0.08) + 's';
        card.innerHTML = '<img src="https://cataas.com/cat/' + tag + '?width=400&height=400&t=' + Date.now() + i + '" alt="Cat" onerror="this.src=\\'https://cataas.com/cat?width=400&height=400&t=' + Date.now() + i + '\\'">';
        grid.appendChild(card);
      });
    }

    // Robot voice using Web Speech API
    function startRobotVoice() {
      if (!('speechSynthesis' in window)) return;

      window.speechSynthesis.cancel();
      speechUtterances = [];

      function speak() {
        const utter = new SpeechSynthesisUtterance('The robots are coming for you');
        utter.rate = 0.7;
        utter.pitch = 0.1;

        // Try to find a robotic-sounding voice
        const voices = window.speechSynthesis.getVoices();
        const robotVoice = voices.find(v =>
          v.name.toLowerCase().includes('daniel') ||
          v.name.toLowerCase().includes('alex') ||
          v.name.toLowerCase().includes('fred') ||
          v.name.toLowerCase().includes('male')
        );
        if (robotVoice) utter.voice = robotVoice;

        utter.onend = () => {
          // Short pause then repeat
          setTimeout(() => {
            if (audioTimeout) speak();
          }, 800);
        };

        speechUtterances.push(utter);
        window.speechSynthesis.speak(utter);
      }

      // Voices may load async
      if (window.speechSynthesis.getVoices().length > 0) {
        speak();
      } else {
        window.speechSynthesis.onvoiceschanged = () => speak();
      }
    }

    // Cat sounds using AudioContext (synthesized meows)
    function startCatSounds() {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      oscillators = [];

      function meow() {
        if (!audioCtx || audioCtx.state === 'closed') return;

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        // Randomize the meow frequency
        const baseFreq = 300 + Math.random() * 400;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.linearRampToValueAtTime(baseFreq * 1.8, now + 0.15);
        osc.frequency.linearRampToValueAtTime(baseFreq * 0.7, now + 0.5);
        osc.frequency.linearRampToValueAtTime(baseFreq * 1.2, now + 0.7);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.05);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.3);
        gain.gain.linearRampToValueAtTime(0, now + 0.8);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.8);

        oscillators.push(osc);

        // Random interval between meows
        const nextDelay = 600 + Math.random() * 1500;
        setTimeout(() => {
          if (audioTimeout) meow();
        }, nextDelay);
      }

      // Start with overlapping meows
      meow();
      setTimeout(() => { if (audioTimeout) meow(); }, 400);
    }

    function stopAllAudio() {
      // Stop speech
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      speechUtterances = [];

      // Stop oscillators
      oscillators.forEach(osc => {
        try { osc.stop(); } catch(e) {}
      });
      oscillators = [];

      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }

      if (audioTimeout) {
        clearTimeout(audioTimeout);
        audioTimeout = null;
      }
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function goBack() {
      stopAllAudio();
      document.getElementById('gallery').classList.remove('active');
      document.getElementById('gallery').className = 'gallery';
      document.getElementById('landing').style.display = 'flex';
      document.getElementById('imageGrid').innerHTML = '';
      document.getElementById('timerText').textContent = '';
      document.getElementById('timerFill').style.width = '0%';
    }
  </script>

</body>
</html>`;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}).listen(7897, () => {
  console.log('Robots & Cats running at http://localhost:7897');
});
