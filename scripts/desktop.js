/* ===== DESKTOP-SPECIFIC SCRIPTS (min-width: 901px) ===== */

const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

let musicPlaying = false;
let audioCtx, musicAnalyser, beatAnalyser, audioDataArray;
let beatThreshold = 1.6;
let beatHistory = [];

const iconSoundOn = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
const iconSoundOff = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="1" x2="1" y2="23"></line></svg>';

musicToggle.querySelector('.icon').innerHTML = iconSoundOff;

let audioInitialized = false;

function initAudioAnalyser() {
  if (audioInitialized) {
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return;
  }
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    musicAnalyser = audioCtx.createAnalyser();
    beatAnalyser = audioCtx.createAnalyser();

    const source = audioCtx.createMediaElementSource(bgMusic);

    source.connect(musicAnalyser);
    musicAnalyser.connect(audioCtx.destination);
    musicAnalyser.fftSize = 64;
    audioDataArray = new Uint8Array(musicAnalyser.frequencyBinCount);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 150;
    source.connect(filter);
    filter.connect(beatAnalyser);
    beatAnalyser.fftSize = 32;

    audioInitialized = true;
  } catch (e) {
    console.log('AudioContext setup error:', e);
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

async function playMusic() {
  try {
    initAudioAnalyser();
    if (audioCtx && audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    await bgMusic.play();
    musicPlaying = true;
    musicToggle.querySelector('.icon').innerHTML = iconSoundOn;
    musicToggle.setAttribute('data-tooltip', 'Pause Music');
  } catch (e) {
    console.log('Playback blocked:', e);
    musicPlaying = false;
    musicToggle.querySelector('.icon').innerHTML = iconSoundOff;
  }
}

document.addEventListener('click', function unlockAudio() {
  if (!musicPlaying) playMusic();
  document.removeEventListener('click', unlockAudio);
});

document.addEventListener('touchstart', function unlockAudioTouch() {
  if (!musicPlaying) playMusic();
  document.removeEventListener('touchstart', unlockAudioTouch);
});

musicToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicToggle.querySelector('.icon').innerHTML = iconSoundOff;
    musicToggle.setAttribute('data-tooltip', 'Play Music');
  } else {
    playMusic();
  }
});

let wasMusicPlayingBeforeHidden = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (musicPlaying) {
      bgMusic.pause();
      wasMusicPlayingBeforeHidden = true;
    }
  } else {
    if (wasMusicPlayingBeforeHidden) {
      bgMusic.play().catch(err => console.log('Resume music blocked:', err));
      wasMusicPlayingBeforeHidden = false;
    }
  }
});
