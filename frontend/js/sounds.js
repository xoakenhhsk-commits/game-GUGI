/**
 * Sound Effects Module
 * 
 * Uses Web Audio API for synthesized sound effects
 * No external audio files needed
 */

class SoundManager {
  constructor() {
    this.enabled = true;
    this.audioContext = null;
    this.masterGain = null;
    this.initialized = false;
  }

  // Initialize audio context (must be called after user interaction)
  init() {
    if (this.initialized) return;
    
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = 0.3; // Master volume
      this.masterGain.connect(this.audioContext.destination);
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported');
      this.enabled = false;
    }
  }

  // Toggle sound on/off
  toggle(enabled) {
    this.enabled = enabled;
    if (this.masterGain) {
      this.masterGain.gain.value = enabled ? 0.3 : 0;
    }
  }

  // Play a tone with specified parameters
  playTone(frequency, duration, type = 'sine', volume = 1) {
    if (!this.enabled || !this.initialized) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  // Coin collect sound
  playCoin() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // High pitched "ding"
    const oscillator1 = this.audioContext.createOscillator();
    const gain1 = this.audioContext.createGain();
    oscillator1.connect(gain1);
    gain1.connect(this.masterGain);
    
    oscillator1.frequency.setValueAtTime(1200, now);
    oscillator1.frequency.exponentialRampToValueAtTime(1800, now + 0.1);
    gain1.gain.setValueAtTime(0.5, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    oscillator1.start(now);
    oscillator1.stop(now + 0.3);

    // Harmonic
    const oscillator2 = this.audioContext.createOscillator();
    const gain2 = this.audioContext.createGain();
    oscillator2.connect(gain2);
    gain2.connect(this.masterGain);
    
    oscillator2.frequency.setValueAtTime(1800, now + 0.05);
    oscillator2.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
    gain2.gain.setValueAtTime(0.3, now + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    
    oscillator2.start(now + 0.05);
    oscillator2.stop(now + 0.35);
  }

  // Click/sell sound
  playClick() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(this.masterGain);
    
    oscillator.frequency.setValueAtTime(400, now);
    oscillator.frequency.exponentialRampToValueAtTime(600, now + 0.1);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    
    oscillator.start(now);
    oscillator.stop(now + 0.15);
  }

  // VIP customer sound
  playVIP() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // Play a fanfare
    [523, 659, 784, 1047].forEach((freq, i) => {
      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      oscillator.connect(gain);
      gain.connect(this.masterGain);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'triangle';
      
      const startTime = now + i * 0.1;
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    });
  }

  // Level up sound
  playLevelUp() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // Play ascending arpeggio
    [523, 659, 784, 1047, 1319].forEach((freq, i) => {
      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      oscillator.connect(gain);
      gain.connect(this.masterGain);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      
      const startTime = now + i * 0.15;
      gain.gain.setValueAtTime(0.4, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.4);
    });
  }

  // Quest complete sound
  playQuestComplete() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // Play triumphant sound
    [784, 988, 1175, 1568].forEach((freq, i) => {
      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      oscillator.connect(gain);
      gain.connect(this.masterGain);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'triangle';
      
      const startTime = now + i * 0.12;
      gain.gain.setValueAtTime(0.35, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.35);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.35);
    });
  }

  // Purchase sound
  playPurchase() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // Play "cha-ching" sound
    const oscillator1 = this.audioContext.createOscillator();
    const gain1 = this.audioContext.createGain();
    oscillator1.connect(gain1);
    gain1.connect(this.masterGain);
    
    oscillator1.frequency.setValueAtTime(880, now);
    oscillator1.frequency.setValueAtTime(1100, now + 0.1);
    gain1.gain.setValueAtTime(0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    oscillator1.start(now);
    oscillator1.stop(now + 0.3);
  }

  // Error/denied sound
  playError() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(this.masterGain);
    
    oscillator.frequency.setValueAtTime(200, now);
    oscillator.frequency.linearRampToValueAtTime(150, now + 0.2);
    oscillator.type = 'sawtooth';
    
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  }

  // Notification sound
  playNotification() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(this.masterGain);
    
    oscillator.frequency.setValueAtTime(880, now);
    oscillator.frequency.setValueAtTime(1175, now + 0.1);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    
    oscillator.start(now);
    oscillator.stop(now + 0.25);
  }

  // Map change sound
  playMapChange() {
    if (!this.enabled || !this.initialized) return;
    
    const now = this.audioContext.currentTime;
    
    // Play swoosh effect
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(this.masterGain);
    
    oscillator.frequency.setValueAtTime(300, now);
    oscillator.frequency.exponentialRampToValueAtTime(600, now + 0.3);
    oscillator.type = 'sine';
    
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  }
}

// Export singleton instance
const soundManager = new SoundManager();
