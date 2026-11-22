// Canva-Style Web Audio Synthesizer & BGM Engine
// Synthesizes royalty-free background music and sound effects on the fly via Web Audio API

class VideoAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.currentTrack = 'cyber_synth'; // 'cyber_synth', 'lofi_chill', 'cinematic', 'upbeat_pop', 'none'
    this.volume = 0.5;
    this.isMuted = false;
    this.timerId = null;
    this.tempo = 110;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
  }

  setMuted(muted) {
    this.isMuted = muted;
  }

  setTrack(trackId) {
    this.currentTrack = trackId;
  }

  play() {
    this.init();
    if (!this.ctx || this.currentTrack === 'none' || this.isPlaying) return;
    this.isPlaying = true;

    // Pattern chords for tracks (frequencies in Hz)
    const patterns = {
      cyber_synth: [
        [220, 261.63, 329.63], // Am
        [174.61, 220, 261.63], // F
        [261.63, 329.63, 392], // C
        [196, 246.94, 293.66]  // G
      ],
      lofi_chill: [
        [196, 246.94, 293.66, 349.23], // Gmaj7
        [164.81, 207.65, 246.94, 293.66], // E7
        [220, 261.63, 329.63, 392], // Am7
        [146.83, 174.61, 220, 261.63]  // Dm7
      ],
      cinematic: [
        [110, 164.81, 220],
        [130.81, 196, 261.63],
        [87.31, 130.81, 174.61],
        [98, 146.83, 196]
      ],
      upbeat_pop: [
        [261.63, 329.63, 392], // C
        [196, 246.94, 293.66],  // G
        [220, 261.63, 329.63], // Am
        [174.61, 220, 261.63]  // F
      ]
    };

    const chords = patterns[this.currentTrack] || patterns.cyber_synth;
    let step = 0;

    const playChordStep = () => {
      if (!this.isPlaying || !this.ctx || this.isMuted || this.currentTrack === 'none') return;
      const now = this.ctx.currentTime;
      const currentChord = chords[step % chords.length];

      currentChord.forEach((freq, idx) => {
        try {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = this.currentTrack === 'cyber_synth' ? 'sawtooth' : (this.currentTrack === 'lofi_chill' ? 'sine' : 'triangle');
          osc.frequency.setValueAtTime(freq, now);

          // Subtle detune for lush synthpad warmth
          if (idx > 0) osc.detune.setValueAtTime((idx - 1) * 6, now);

          const vol = (this.volume * 0.15) / currentChord.length;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(vol, now + 0.15);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          osc.stop(now + 1.25);
        } catch (e) {
          // ignore audio context teardown
        }
      });

      // Bass note pulse
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(currentChord[0] / 2, now);
        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(this.volume * 0.2, now + 0.08);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        bassOsc.connect(bassGain);
        bassGain.connect(this.ctx.destination);
        bassOsc.start(now);
        bassOsc.stop(now + 0.65);
      } catch (e) {}

      step++;
    };

    playChordStep();
    this.timerId = setInterval(playChordStep, 1000);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  // Play quick sound effect
  playSfx(type = 'pop') {
    this.init();
    if (!this.ctx || this.isMuted) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      if (type === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.12);
        gain.gain.setValueAtTime(this.volume * 0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'whoosh') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);
        gain.gain.setValueAtTime(this.volume * 0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'ding') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        gain.gain.setValueAtTime(this.volume * 0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.6);
      }

      osc.connect(gain);
      gain.connect(this.ctx.destination);
    } catch (e) {}
  }
}

export const videoAudio = new VideoAudioEngine();

export const BGM_TRACKS = [
  { id: 'cyber_synth', name: 'Cyberpunk Synthwave', icon: '⚡', genre: 'Electronic' },
  { id: 'lofi_chill', name: 'Lo-Fi Chill Beats', icon: '☕', genre: 'Chillhop' },
  { id: 'upbeat_pop', name: 'Upbeat Vlog Energy', icon: '🚀', genre: 'Pop' },
  { id: 'cinematic', name: 'Cinematic Ambient', icon: '🎬', genre: 'Epic' },
  { id: 'none', name: 'Silent (No Music)', icon: '🔇', genre: 'Mute' }
];
