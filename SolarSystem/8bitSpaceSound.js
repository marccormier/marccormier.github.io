    let audioCtx = null;
    let droneNodes = null;
    let bleepInterval = null;
    let isPlaying = false;

    function getCtx() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    }

    function playDistantBleep() {
      if (!audioCtx || audioCtx.state !== 'running') return;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const freq = notes[Math.floor(Math.random() * notes.length)];

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.14);
    }

    function startSpaceAudio() {
      if (isPlaying) return;
      const ctx = getCtx();
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'square';
      osc1.frequency.setValueAtTime(55.0, now);
      osc2.frequency.setValueAtTime(55.4, now);

      const subOsc = ctx.createOscillator();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(82.41, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, now);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.12, now);
      lfoGain.gain.setValueAtTime(80, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.14, now + 1.5);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      subOsc.connect(filter);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      subOsc.start();
      lfo.start();

      droneNodes = { osc1, osc2, subOsc, lfo, masterGain };

      bleepInterval = setInterval(() => {
        if (Math.random() > 0.45) playDistantBleep();
      }, 2400);

      isPlaying = true;
    }

    function stopSpaceAudio() {
      if (!isPlaying || !droneNodes) return;
      const now = audioCtx.currentTime;

      // Smooth fade-out before stopping oscillators
      droneNodes.masterGain.gain.cancelScheduledValues(now);
      droneNodes.masterGain.gain.setValueAtTime(droneNodes.masterGain.gain.value, now);
      droneNodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);

      const nodesToStop = droneNodes;
      setTimeout(() => {
        nodesToStop.osc1.stop();
        nodesToStop.osc2.stop();
        nodesToStop.subOsc.stop();
        nodesToStop.lfo.stop();
      }, 550);

      clearInterval(bleepInterval);
      droneNodes = null;
      isPlaying = false;
    }

    window.addEventListener('mouseup', () => {
      if (isPlaying) {
        stopSpaceAudio();
      } else {
        startSpaceAudio();
      }
    });