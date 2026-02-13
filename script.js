// ===== QUIZ QUESTIONS =====
// 🎯 Bu soruları kendi ilişkinize göre düzenleyin!
// Doğru cevap her zaman "correct: 0" olan indeksteki şıktır (A şıkkı).
// Şıklar oyun sırasında otomatik olarak karıştırılır.

const questions = [
    // Level 1: Alıştırma Soruları
    { question: "İlk buluşmamızda ne yapmıştık?", options: ["Kahve içmiştik ☕", "Sinemaya gitmiştik 🎬", "Parkta yürümüştük 🌳", "Yemek yemiştik 🍕"], correct: 0 },
    { question: "Gelecekte seninle ne yapmak istiyorum?", options: ["Hepsini! 💖", "Beraber yaşlanmak 👵👴", "Her gün birlikte uyanmak ☀️", "Dünyayı gezmek 🌍"], correct: 0 },
    { question: "En çok neye para harcamayı seviyorum?", options: ["Melissa 💅", "Yemek 🍔", "Alışveriş 🛍️", "Araba 🚗"], correct: 0 },
    { question: "Sende en çok neyi seviyorum?", options: ["Her şeyini 🌟", "Zekânı 🧠", "Kalp güzelliğini 💖", "Gülüşünü 😊"], correct: 0 },
    { question: "İlk tanıştığımız yer neresi?", options: ["Okul 🏫", "İş yerinde 💼", "Sosyal medya 📱", "Ortak arkadaş 👥"], correct: 0 },

    // Level 2: Doğukanı Tanımaya İlk Adım Soruları
    { question: "Sana en çok hangi hitabı kullanıyorum?", options: ["Hepsini bir arada 🍯", "Aşkım 💖", "Bebeğim 👶", "Her şeyim 🌎"], correct: 0 },
    { question: "En sevdiğim renk hangisi?", options: ["Siyah 🖤", "Kırmızı ❤️", "Mavi 💙", "Yeşil 💚"], correct: 0 },
    { question: "Birlikte izlediğimiz ilk film hangisiydi?", options: ["Shrek 👹", "Zootopia 🦊", "Oyuncak Hikayesi 🧸", "Avatar 🌌"], correct: 0 },
    { question: "En sevdiğim yemek hangisi?", options: ["Et 🥩", "Hamburger 🍔", "Sushi 🍣", "Pizza 🍕"], correct: 0 },
    { question: "Boş vakitlerimde yapmayı sevdiğim şey nedir?", options: ["Oyun oynamak 🎮", "Yemek yapmak 👨‍🍳", "Resim çizmek 🎨", "Dans etmek 💃"], correct: 0 },

    // Level 3: Doğukana İlgim Olabilir Soruları
    { question: "Ay burcum nedir?", options: ["Başak ♍", "Aslan ♌", "Terazi ♎", "Yengeç ♋"], correct: 0 },
    { question: "İlk tanıştığımız zamanlar ben kimin konserine gitmiştim?", options: ["Motive 🎤", "Ati242 🎹", "Uzi 🎵", "Manifest 🎼"], correct: 0 },
    { question: "Antrenmandan önce hep yaptığım alışkanlık nedir?", options: ["Kahve içmek ☕", "Uzanmak 🛌", "Gaza getiren şarkı 🎧", "Yemek yemek 🥗"], correct: 0 },
    { question: "Her dışarı çıktığımda mutlaka yanıma aldığım şey nedir?", options: ["Maden Suyu 💧", "Kulaklık 🎧", "Su 🥤", "Çanta 🎒"], correct: 0 },
    { question: "En basit ama beni daha çok mutlu eden şey?", options: ["Anlık foto/video atman 📸", "Günaydın mesajı ☀️", "Aniden araman 📞", "Seni özledim demen 💌"], correct: 0 },

    // Level 4: Doğukan Ben Miyim Acaba Dedirten Sorular
    { question: "First Kiss'imiz ne zamandır?", options: ["23 Şubat 💋", "27 Şubat 📅", "24 Şubat 💘", "26 Şubat 💖"], correct: 0 },
    { question: "En sevdiğim mevsim nedir?", options: ["Yaz ☀️", "İlkbahar 🌸", "Sonbahar 🍂", "Kış ❄️"], correct: 0 },
    { question: "En sevdiğim maden suyu markası?", options: ["Beypazarı 💧", "Sarıkız 🍋", "Kızılay 🥤", "Uludağ 🏔️"], correct: 0 },
    { question: "En sevdiğim manifest şarkısı?", options: ["Snap 🎵", "Yaşanacaksa 🎶", "Rüya 💭", "Amatör 🎤"], correct: 0 },
    { question: "Sınavlarda ben kimin arkasına oturuyorum?", options: ["Bayram 👨‍🎓", "Pınar 👩‍🎓", "Azra 👩‍🏫", "İpek 👱‍♀️"], correct: 0 },

    // Level 5: Doğukan Olmaya Yaklaştın Soruları
    { question: "Aşağıdakilere göre en sevdiğim tatlı nedir?", options: ["Cheescake 🍰", "Baklava 🍯", "Kazandibi 🍮", "Ekler 🍩"], correct: 0 },
    { question: "En sevdiğim sayı kaçtır?", options: ["10 🔟", "11 🔢", "7 🍀", "9 🎈"], correct: 0 },
    { question: "Memleketim neresidir?", options: ["Of 🌊", "Akçaabat 🏙️", "Çaykara ⛰️", "Sürmene 🔪"], correct: 0 },
    { question: "Kaçıncı katta oturuyorum?", options: ["11 🏢", "12 🏙️", "10 🏠", "9 🏢"], correct: 0 },
    { question: "Tartıştığımızda hangisini yaparım?", options: ["Konuşup çözmeye çalışırım 🗣️", "Umursamam 🤷‍♂️", "Darılırım/soğuk yaparım ❄️", "Haklı olmaya çalışırım ⚖️"], correct: 0 },

    // Level 6: Sen Artık Doğukansın Soruları
    { question: "Doğum yerim neresidir?", options: ["İstanbul/Bakırköy 🏥", "Trabzon/Of 🌊", "Antalya/Merkez ☀️", "İstanbul/Kadıköy 🌉"], correct: 0 },
    { question: "Oturduğum sitenin ismi nedir?", options: ["Tropikal 🌴", "19 Mayıs 🇹🇷", "Likya Evleri 🏡", "Yunuslar 🐬"], correct: 0 },
    { question: "Ayağım kaç numaradır?", options: ["42.5 👟", "44 🦶", "45 👞", "41 🥾"], correct: 0 },
    { question: "Benim yükselenim nedir?", options: ["Akrep 🦂", "İkizler ♊", "Yengeç ♋", "Koç ♈"], correct: 0 },
    { question: "Aşağıdakilerden hangisi karakter özelliğim değildir?", options: ["Trip atmak/Küsmek 😠", "Sürekli haklı olmaya çalışmak ☝️", "Kendini kanıtlamaya çalışmak 💪", "Sürekli mantıklı olmaya çalışmak 🧠"], correct: 0 }
];


// ===== GAME STATE =====
let currentQuestion = 0;
let score = 0;
let lives = 3;
let hints = 3;
let currentLevel = 1;
let shuffledQuestions = [];
let shuffledOptionsMap = [];

// Timer
let timerInterval = null;
let timeLeft = 30;
const TIMER_DURATION = 30;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 20; // 125.66

// Music
let musicPlaying = false;
let bgMusicInterval = null;

// ===== SOUND MANAGER (Web Audio API) =====
const SoundManager = {
    ctx: null,

    // Playlist State
    trapPlaylist: ['ati242_1.mp3', 'ati242_2.mp3', 'ati242_3.mp3'],
    currentSongIndex: -1,
    isPlaylistShuffled: false,
    customAudio: null,

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    playTone(freq, duration, type = 'sine', volume = 0.15) {
        this.init();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    },

    // Simple gentle chime tone
    playSweetTone(freq, duration, volume = 0.08) {
        this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine'; // Pure sine for sweetness
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    },

    playCorrect() {
        this.playTone(523, 0.15, 'sine', 0.12);
        setTimeout(() => this.playTone(659, 0.15, 'sine', 0.12), 100);
        setTimeout(() => this.playTone(784, 0.3, 'sine', 0.1), 200);
    },

    playWrong() {
        this.playTone(200, 0.15, 'sawtooth', 0.08);
        setTimeout(() => this.playTone(150, 0.3, 'sawtooth', 0.06), 150);
    },

    playTick() {
        this.playTone(880, 0.08, 'square', 0.05);
    },

    playTimeUp() {
        this.playTone(440, 0.15, 'sine', 0.1);
        setTimeout(() => this.playTone(330, 0.15, 'sine', 0.1), 120);
        setTimeout(() => this.playTone(220, 0.3, 'sine', 0.08), 240);
    },

    playHint() {
        this.playTone(1047, 0.1, 'sine', 0.08);
        setTimeout(() => this.playTone(1319, 0.1, 'sine', 0.08), 80);
        setTimeout(() => this.playTone(1568, 0.15, 'sine', 0.06), 160);
    },

    playLevelUp() {
        this.playTone(523, 0.12, 'sine', 0.1);
        setTimeout(() => this.playTone(659, 0.12, 'sine', 0.1), 120);
        setTimeout(() => this.playTone(784, 0.12, 'sine', 0.1), 240);
        setTimeout(() => this.playTone(1047, 0.4, 'sine', 0.12), 360);
    },

    playPerfect() {
        const notes = [523, 587, 659, 784, 880, 988, 1047, 1319];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.2, 'sine', 0.08), i * 100);
        });
    },

    // ===== CUSTOM MUSIC MODES =====
    startTrapMode() {
        this.init();
        this.stopBgMusic();

        if (!this.isPlaylistShuffled) {
            // Shuffle once
            for (let i = this.trapPlaylist.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.trapPlaylist[i], this.trapPlaylist[j]] = [this.trapPlaylist[j], this.trapPlaylist[i]];
            }
            this.isPlaylistShuffled = true;
            this.currentSongIndex = 0;
        }

        // If resuming or starting fresh
        if (this.customAudio && !this.customAudio.paused) return; // Already playing

        this.playSongAtIndex(this.currentSongIndex);
    },

    playSongAtIndex(index) {
        if (this.customAudio) {
            this.customAudio.pause();
            this.customAudio = null;
        }

        const songName = this.trapPlaylist[index];
        // Build paths
        const getPathsForSong = (name) => {
            const paths = [];
            if (window.electronAPI && window.electronAPI.getMusicPath) {
                paths.push(window.electronAPI.getMusicPath(name));
            }
            paths.push(`./music/${name}`);
            paths.push(`../music/${name}`);
            paths.push(`../../music/${name}`);
            return paths;
        };

        const tryPlaySong = (name) => {
            return new Promise((resolve, reject) => {
                const paths = getPathsForSong(name);
                const tryPath = (pIndex) => {
                    if (pIndex >= paths.length) { reject(); return; }
                    const audio = new Audio(paths[pIndex]);
                    audio.loop = true;
                    audio.volume = 0.4;

                    audio.oncanplaythrough = () => {
                        audio.oncanplaythrough = null;
                        audio.play().then(() => {
                            this.customAudio = audio;
                            resolve();
                        }).catch(() => tryPath(pIndex + 1));
                    };
                    audio.onerror = () => tryPath(pIndex + 1);
                    audio.load();
                };
                tryPath(0);
            });
        };

        const nameMap = {
            'ati242_1.mp3': 'Ati242 - Her Nerdeysen',
            'ati242_2.mp3': 'Manifest - Zehir',
            'ati242_3.mp3': 'Manifest - Snap'
        };
        const prettyName = nameMap[songName] || songName.replace('.mp3', '');

        tryPlaySong(songName)
            .then(() => {
                showNowPlaying(prettyName);
                updatePlayButtonUI(true); // Playing
            })
            .catch(() => {
                // If fail, try next (recursion safety needed?)
                console.log('Failed to play ' + songName);
                this.nextSong();
            });
    },

    nextSong() {
        this.currentSongIndex = (this.currentSongIndex + 1) % this.trapPlaylist.length;
        this.playSongAtIndex(this.currentSongIndex);
    },

    togglePauseSong() {
        if (this.customAudio) {
            if (this.customAudio.paused) {
                this.customAudio.play();
                updatePlayButtonUI(true);
            } else {
                this.customAudio.pause();
                updatePlayButtonUI(false);
            }
        }
    },

    restartCurrentSong() {
        if (this.customAudio) {
            this.customAudio.currentTime = 0;
            if (this.customAudio.paused) {
                this.customAudio.play();
                updatePlayButtonUI(true);
            }
        }
    },

    stopTrapMode() {
        if (this.customAudio) {
            this.customAudio.pause();
            this.customAudio = null;
        }
        if (this.trapInterval) {
            clearTimeout(this.trapInterval);
            this.trapInterval = null;
        }
    },

    // Generative Trap Beat (Kick, Snare, Hi-hats)
    startTrapBeat() {
        const ctx = this.ctx;
        const tempo = 140; // BPM
        const stepTime = (60 / tempo) / 4; // 16th note

        let step = 0;

        const playDrum = (freq, type, decay, vol) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + decay);
            gain.gain.setValueAtTime(vol, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decay);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + decay);
        };

        const playNoise = (decay, vol) => {
            const bufferSize = ctx.sampleRate * decay;
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(vol, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decay);
            noise.connect(gain);
            gain.connect(ctx.destination);
            noise.start();
        };

        const loop = () => {
            if (!musicPlaying) return;

            const time = ctx.currentTime;

            // Kick: steps 0, 10, 14
            if (step % 16 === 0 || step % 16 === 10 || step % 16 === 14) {
                playDrum(150, 'sine', 0.5, 0.8);
            }

            // Snare: steps 8, 24 (Trap snare usually on 3 count, so step 8 in 16-step grid is beat 3)
            if (step % 16 === 8) {
                playNoise(0.2, 0.6);
                playDrum(200, 'triangle', 0.1, 0.3);
            }

            // Hi-hats: every 2 steps + rolls
            if (step % 2 === 0 || (step % 16 >= 12 && step % 16 <= 15)) {
                playNoise(0.05, 0.3); // High freq noise roughly
            }

            step++;
            this.trapInterval = setTimeout(loop, stepTime * 1000);
        };

        loop();
    },

    // ... existing melody ...

    // ===== SIMPLE SWEET MELODY =====
    // Simple C Major lullaby-style melody
    startBgMusic() {
        this.init();

        const melody = [
            { freq: 523, dur: 0.5 }, // C5
            { freq: 392, dur: 0.5 }, // G4
            { freq: 330, dur: 0.5 }, // E4
            { freq: 392, dur: 0.5 }, // G4
            { freq: 440, dur: 1.0 }, // A4
            { freq: 392, dur: 1.0 }, // G4

            { freq: 349, dur: 0.5 }, // F4
            { freq: 330, dur: 0.5 }, // E4
            { freq: 294, dur: 0.5 }, // D4
            { freq: 330, dur: 0.5 }, // E4
            { freq: 349, dur: 1.0 }, // F4
            { freq: 294, dur: 1.0 }, // D4

            { freq: 523, dur: 0.5 }, // C5
            { freq: 494, dur: 0.5 }, // B4
            { freq: 440, dur: 0.5 }, // A4
            { freq: 392, dur: 0.5 }, // G4
            { freq: 349, dur: 1.0 }, // F4
            { freq: 330, dur: 1.0 }, // E4

            { freq: 294, dur: 0.5 }, // D4
            { freq: 330, dur: 0.5 }, // E4
            { freq: 349, dur: 0.5 }, // F4
            { freq: 392, dur: 0.5 }, // G4
            { freq: 523, dur: 1.5 }, // C5

            { freq: 0, dur: 1.0 }, // Rest
        ];

        let noteIndex = 0;

        const playNext = () => {
            if (!musicPlaying) return;
            const note = melody[noteIndex % melody.length];
            if (note.freq > 0) {
                this.playSweetTone(note.freq, note.dur * 0.9, 0.06);
            }
            noteIndex++;
            bgMusicInterval = setTimeout(playNext, note.dur * 800); // 800ms per beat
        };

        playNext();
    },

    stopBgMusic() {
        if (bgMusicInterval) {
            clearTimeout(bgMusicInterval);
            bgMusicInterval = null;
        }
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    // Key bindings
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            togglePause();
        }
    });
});

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    const heartSymbols = ['💕', '💖', '💗', '💝', '✨', '💫', '🌸', '💜'];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heart.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(heart);
    }
}

// ===== SCREEN TRANSITIONS =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    setTimeout(() => {
        document.getElementById(screenId).classList.add('active');
    }, 100);
}

// ===== ICONS (SVG) =====
const ICONS = {
    MUTE: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`,
    MUSIC: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
    TRAP: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`,
    MOON: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    SUN: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
};

// ===== TOGGLE MUSIC =====
let musicMode = 0; // 0: Off, 1: Trap
let currentSongName = '';
let gamePaused = false;

const PLAYER_ICONS = {
    PLAY: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    PAUSE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>',
    RESTART: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>',
    NEXT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>'
};

function togglePause() {
    const overlay = document.getElementById('pauseOverlay');
    gamePaused = !gamePaused;

    if (gamePaused) {
        overlay.classList.add('active');
        // Optional: Pause music if you want music to stop too
        // if (SoundManager.customAudio) SoundManager.customAudio.pause();
    } else {
        overlay.classList.remove('active');
        // if (musicMode === 1 && SoundManager.customAudio) SoundManager.customAudio.play();
    }
}

function toggleMusic() {
    SoundManager.init();
    const btn = document.getElementById('musicBtn');

    // Stop current
    SoundManager.stopBgMusic();
    SoundManager.stopTrapMode();
    musicPlaying = false;
    hideNowPlaying();

    musicMode = (musicMode + 1) % 2;

    if (musicMode === 0) {
        btn.innerHTML = ICONS.MUTE;
    } else {
        btn.innerHTML = ICONS.TRAP;
        musicPlaying = true;
        SoundManager.startTrapMode();
    }
}

function showNowPlaying(songName) {
    currentSongName = songName;
    let bar = document.getElementById('nowPlayingBar');
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'nowPlayingBar';
        bar.innerHTML = `
            <span class="np-icon">🎵</span>
            <span class="np-name" id="npName"></span>
            <div class="np-controls">
                <button class="np-btn" id="npPlayBtn" onclick="toggleSongPause()" title="Oynat/Durdur">${PLAYER_ICONS.PAUSE}</button>
                <button class="np-btn" onclick="restartSong()" title="Başa Sar">${PLAYER_ICONS.RESTART}</button>
                <button class="np-btn" onclick="nextSong()" title="Sonraki Şarkı">${PLAYER_ICONS.NEXT}</button>
            </div>
            <div class="np-volume">
                <span class="vol-icon">🔊</span>
                <input type="range" class="vol-slider" min="0" max="1" step="0.1" value="0.4" oninput="setVolume(this.value)" title="Ses Seviyesi">
            </div>
        `;
        document.body.appendChild(bar);
    }
    document.getElementById('npName').textContent = songName;
    bar.classList.add('show');
}

function updatePlayButtonUI(isPlaying) {
    const btn = document.getElementById('npPlayBtn');
    if (btn) btn.innerHTML = isPlaying ? PLAYER_ICONS.PAUSE : PLAYER_ICONS.PLAY;
}

function hideNowPlaying() {
    const bar = document.getElementById('nowPlayingBar');
    if (bar) bar.classList.remove('show');
}

function toggleSongPause() {
    if (musicMode === 1) {
        SoundManager.togglePauseSong();
    }
}

function restartSong() {
    if (musicMode === 1) {
        SoundManager.restartCurrentSong();
    }
}

function nextSong() {
    if (musicMode === 1) {
        SoundManager.nextSong();
    }
}

function setVolume(val) {
    if (SoundManager.customAudio) {
        SoundManager.customAudio.volume = val;
    }
}

// ===== TOGGLE NIGHT MODE =====
function toggleNightMode() {
    document.body.classList.toggle('night-mode');
    const btn = document.getElementById('nightModeBtn');
    if (document.body.classList.contains('night-mode')) {
        btn.innerHTML = ICONS.SUN;
    } else {
        btn.innerHTML = ICONS.MOON;
    }
}

// ===== LEVEL SYSTEM =====
function getCurrentLevel() {
    return Math.min(Math.floor(currentQuestion / 5) + 1, 6);
}

function getLevelInfo(level) {
    const levels = {
        1: { name: 'Alıştırma Soruları', subtitle: 'Isınma turları 🏁', icon: '🌱' },
        2: { name: 'Doğukanı Tanımaya İlk Adım', subtitle: 'İlk adımlar... 👣', icon: '🧐' },
        3: { name: 'Doğukana İlgim Olabilir', subtitle: 'Bakalım ne kadar dikkatlisin? 👀', icon: '💘' },
        4: { name: 'Doğukan Ben Miyim Acaba', subtitle: 'Neredeyse beni tanıyorsun! 🤔', icon: '🎭' },
        5: { name: 'Doğukan Olmaya Yaklaştın', subtitle: 'Az kaldı! 🔥', icon: '🚀' },
        6: { name: 'Sen Artık Doğukansın', subtitle: 'Ruh eşim! 💏', icon: '👑' }
    };
    return levels[level] || levels[1];
}



function updateLevelBadge(level) {
    const badge = document.getElementById('levelBadge');
    const text = document.getElementById('levelText');
    const iconEl = badge.querySelector('.level-icon');
    const info = getLevelInfo(level);

    badge.classList.remove('level-1', 'level-2', 'level-3');
    badge.classList.add('level-' + level);
    text.textContent = info.name;
    iconEl.textContent = info.icon;
}

function showLevelUp(level) {
    return new Promise((resolve) => {
        const overlay = document.getElementById('levelUpOverlay');
        const title = document.getElementById('levelUpTitle');
        const subtitle = document.getElementById('levelUpSubtitle');
        const icon = overlay.querySelector('.level-up-icon');
        const info = getLevelInfo(level);

        icon.textContent = info.icon;
        title.textContent = info.name + '!';
        subtitle.textContent = info.subtitle + ' (Devam etmek için tıkla)';

        // Re-trigger animation
        const content = document.getElementById('levelUpContent');
        content.style.animation = 'none';
        content.offsetHeight;
        content.style.animation = 'levelUpBounce 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

        overlay.classList.add('show');
        SoundManager.playLevelUp();

        // Wait for user click to proceed
        const clickHandler = () => {
            overlay.classList.remove('show');
            overlay.removeEventListener('click', clickHandler);
            resolve();
        };
        overlay.addEventListener('click', clickHandler);
    });
}

// ===== START GAME =====
function startGame() {
    currentQuestion = 0;
    score = 0;
    lives = 3;
    hints = 3;
    currentLevel = 1;
    updateLivesUI();
    updateCharacter('normal');
    updateHintUI();
    updateLevelBadge(1);

    document.getElementById('gameOverScreen').classList.remove('active');

    document.getElementById('gameOverScreen').classList.remove('active');

    // Shuffle questions within groups of 5 to preserve level order
    shuffledQuestions = [];
    for (let i = 0; i < questions.length; i += 5) {
        const chunk = questions.slice(i, i + 5);
        // Optional: Shuffle within chunk? User said "bu sorulara ve seviyeye göre", but usually implies order.
        // Let's randomize within the level to add variety if replaying.
        chunk.sort(() => Math.random() - 0.5);
        shuffledQuestions.push(...chunk);
    }

    // Pre-shuffle options

    // Pre-shuffle options
    shuffledOptionsMap = shuffledQuestions.map(q => {
        const indices = q.options.map((_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        return indices;
    });

    showScreen('quizScreen');
    setTimeout(() => loadQuestion(), 400);
}

// ===== TIMER =====
function startTimer() {
    timeLeft = TIMER_DURATION;
    updateTimerUI();

    const timerContainer = document.getElementById('timerContainer');
    timerContainer.classList.remove('warning');

    timerInterval = setInterval(() => {
        if (gamePaused) return;
        timeLeft--;
        updateTimerUI();

        if (timeLeft <= 5 && timeLeft > 0) {
            timerContainer.classList.add('warning');
            SoundManager.playTick();
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timeUp();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerUI() {
    const progress = document.getElementById('timerProgress');
    const text = document.getElementById('timerText');
    const offset = TIMER_CIRCUMFERENCE * (1 - timeLeft / TIMER_DURATION);
    progress.style.strokeDashoffset = offset;
    text.textContent = timeLeft;
}

function timeUp() {
    SoundManager.playTimeUp();

    const container = document.getElementById('optionsContainer');
    container.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.add('disabled');
    });

    // Highlight correct answer
    const optionOrder = shuffledOptionsMap[currentQuestion];
    const correctOriginalIndex = shuffledQuestions[currentQuestion].correct;
    const correctDisplayIndex = optionOrder.indexOf(correctOriginalIndex);
    container.querySelectorAll('.option-btn')[correctDisplayIndex].classList.add('correct');

    lives--;
    updateLivesUI();
    updateCharacter('hurt');

    showFeedback(false, 'Süre doldu! ⏰');

    if (lives <= 0) {
        updateCharacter('dead');
        setTimeout(gameOver, 1000);
        return;
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < shuffledQuestions.length) {
            proceedToNextQuestion();
        } else {
            showResults();
        }
    }, 1800);
}

// ===== HINT SYSTEM =====
function useHint() {
    if (gamePaused) return;
    if (hints <= 0) return;

    SoundManager.init();
    SoundManager.playHint();

    hints--;
    updateHintUI();

    const container = document.getElementById('optionsContainer');
    const optionOrder = shuffledOptionsMap[currentQuestion];
    const correctOriginalIndex = shuffledQuestions[currentQuestion].correct;

    const wrongDisplayIndices = [];
    optionOrder.forEach((optIndex, displayIndex) => {
        if (optIndex !== correctOriginalIndex) {
            wrongDisplayIndices.push(displayIndex);
        }
    });

    wrongDisplayIndices.sort(() => Math.random() - 0.5);
    const toEliminate = wrongDisplayIndices.slice(0, 2);

    const buttons = container.querySelectorAll('.option-btn');
    toEliminate.forEach(idx => {
        buttons[idx].classList.add('hint-eliminated');
    });
}

function updateHintUI() {
    const hintBtn = document.getElementById('hintBtn');
    const hintCount = document.getElementById('hintCount');
    hintCount.textContent = hints;
    if (hints <= 0) {
        hintBtn.classList.add('used');
    } else {
        hintBtn.classList.remove('used');
    }
}

// ===== SPARKLE EFFECT =====
function createSparkles(x, y, count = 8) {
    const emojis = ['✨', '💖', '⭐', '🌟', '💫'];
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        const angle = (Math.PI * 2 / count) * i;
        const dist = 40 + Math.random() * 60;
        sparkle.style.setProperty('--sx', Math.cos(angle) * dist + 'px');
        sparkle.style.setProperty('--sy', Math.sin(angle) * dist + 'px');
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
}

// ===== PROCEED TO NEXT QUESTION (with level check) =====
async function proceedToNextQuestion() {
    const newLevel = getCurrentLevel();
    if (newLevel > currentLevel) {
        currentLevel = newLevel;
        updateLevelBadge(newLevel);
        await showLevelUp(newLevel);
    }
    loadQuestion();
}

// ===== LOAD QUESTION =====
function loadQuestion() {
    const q = shuffledQuestions[currentQuestion];
    const optionOrder = shuffledOptionsMap[currentQuestion];
    const total = shuffledQuestions.length;

    // Update header
    document.getElementById('questionCounter').textContent = `${currentQuestion + 1} / ${total}`;
    document.getElementById('progressBar').style.width = `${((currentQuestion) / total) * 100}%`;

    // Update question
    document.getElementById('questionNumber').textContent = `Soru ${currentQuestion + 1}`;
    document.getElementById('questionText').textContent = q.question;

    // Create options
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    optionOrder.forEach((optIndex, displayIndex) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-letter">${letters[displayIndex]}</span>${q.options[optIndex]}`;
        btn.onclick = () => selectAnswer(btn, optIndex === q.correct, container);
        container.appendChild(btn);
    });

    // Re-trigger animation
    const card = document.querySelector('.quiz-card');
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.animation = 'slideIn 0.5s ease';

    // Reset hint button visibility
    updateHintUI();

    // Start timer
    stopTimer();
    startTimer();
}

// ===== SELECT ANSWER =====
function selectAnswer(selectedBtn, isCorrect, container) {
    if (gamePaused) return;
    stopTimer();

    container.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.add('disabled');
    });

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
        updateCharacter('happy');
        createHeartBurst(selectedBtn);
        showFeedback(true);
        SoundManager.playCorrect();

        const rect = selectedBtn.getBoundingClientRect();
        createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    } else {
        selectedBtn.classList.add('wrong');

        lives--;
        updateLivesUI();
        updateCharacter('hurt');
        SoundManager.playWrong();

        const optionOrder = shuffledOptionsMap[currentQuestion];
        const correctOriginalIndex = shuffledQuestions[currentQuestion].correct;
        const correctDisplayIndex = optionOrder.indexOf(correctOriginalIndex);
        container.querySelectorAll('.option-btn')[correctDisplayIndex].classList.add('correct');

        showFeedback(false);

        document.body.style.transition = 'background 0.15s';
        document.body.style.background = 'radial-gradient(circle, rgba(230,57,70,0.3) 0%, transparent 70%)';
        setTimeout(() => {
            document.body.style.background = '';
            document.body.style.transition = '';
        }, 300);

        if (lives <= 0) {
            updateCharacter('dead');
            setTimeout(gameOver, 1000);
            return;
        }
    }

    // Next question after delay
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < shuffledQuestions.length) {
            proceedToNextQuestion();
        } else {
            showResults();
        }
    }, 1800);
}

// ===== HEART BURST EFFECT =====
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const hearts = ['❤️', '💖', '💕', '💗', '✨'];

    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';

        const angle = (Math.PI * 2 / 8) * i;
        const distance = 60 + Math.random() * 40;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 800);
    }
}

// ===== FEEDBACK OVERLAY =====
function showFeedback(isCorrect, customText) {
    const overlay = document.getElementById('feedbackOverlay');
    const icon = document.getElementById('feedbackIcon');
    const text = document.getElementById('feedbackText');

    if (isCorrect) {
        const responses = [
            { icon: '💖', text: 'Harika! Beni tanıyorsun!' },
            { icon: '🥰', text: 'Doğru! Aşkım benim!' },
            { icon: '💕', text: 'Süpersin!' },
            { icon: '😍', text: 'Tam isabet!' },
            { icon: '💝', text: 'Mükemmel!' },
            { icon: '🌟', text: 'Yıldızım benim!' },
        ];
        const r = responses[Math.floor(Math.random() * responses.length)];
        icon.textContent = r.icon;
        text.textContent = r.text;
    } else {
        if (customText) {
            icon.textContent = '⏰';
            text.textContent = customText;
        } else {
            const responses = [
                { icon: '🥺', text: 'Yaklaştın ama...' },
                { icon: '💭', text: 'Biraz daha dikkat!' },
                { icon: '😅', text: 'Olsun, canımsın!' },
                { icon: '🤭', text: 'Hmm, beni daha iyi tanımalısın!' },
            ];
            const r = responses[Math.floor(Math.random() * responses.length)];
            icon.textContent = r.icon;
            text.textContent = r.text;
        }
    }

    overlay.classList.add('show');
    const content = document.getElementById('feedbackContent');
    content.style.animation = 'none';
    content.offsetHeight;
    content.style.animation = 'feedbackPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1200);
}

// ===== SHOW RESULTS =====
function showResults() {
    stopTimer();
    SoundManager.stopBgMusic();

    const total = shuffledQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const livesLost = 3 - lives;
    const livesLostText = livesLost === 1 ? 'bir' : livesLost === 2 ? 'iki' : 'üç';

    document.getElementById('progressBar').style.width = '100%';

    setTimeout(() => {
        showScreen('resultScreen');

        // Show 3 hearts (lives remaining)
        const heartsContainer = document.getElementById('resultHearts');
        heartsContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const span = document.createElement('span');
            span.textContent = i < lives ? '❤️' : '🤍';
            span.style.fontSize = '3rem';
            span.style.animationDelay = `${i * 0.2}s`;
            heartsContainer.appendChild(span);
        }

        // Lives remaining text simplified
        document.getElementById('resultScore').textContent =
            `${total} sorudan ${score} tanesini doğru bildin!`;

        const titleEl = document.getElementById('resultTitle');
        const loveTextEl = document.getElementById('loveText');

        if (percentage === 100 && lives === 3) {
            titleEl.textContent = '🏆 MÜKEMMELSİN! 💯';
            loveTextEl.innerHTML = `
                <div style="margin-bottom: 1rem; font-size: 1.1rem;">
                    ✨ TAM PUAN, HİÇ CAN KAYBETMEDİN! ✨
                </div>
                <div style="background: linear-gradient(135deg, rgba(255,107,149,0.15), rgba(155,93,229,0.15)); border-radius: 16px; padding: 1.2rem; border: 1px solid rgba(255,215,0,0.3); margin-top: 0.5rem;">
                    <p style="font-family: 'Dancing Script', cursive; font-size: 1.3rem; color: var(--gold); margin-bottom: 0.5rem;">💌 Sana Özel Mektubum:</p>
                    <p style="line-height: 1.7; font-size: 0.95rem;">
                        Beni en iyi tanıyan sensin! Seninle geçirdiğim her an çok özel. 
                        Her soruyu bilmen, beni ne kadar iyi tanıdığını gösteriyor. 
                        Seni çok ama çok seviyorum! İyi ki varsın, iyi ki benimlesin. 
                        Beraber geçireceğimiz nice yıllar olsun... 
                        Sevgililer Günün kutlu olsun aşkım! 💝🌹
                    </p>
                </div>
            `;
            SoundManager.playPerfect();
        } else if (livesLost > 0 && percentage >= 70) {
            titleEl.textContent = 'Harikasın! 🌟';
            const scareMsgs = [
                `Beni öldüreceksin sandım ya, çok korktum! 😱💀 Neyse ki son anda kurtardın... Ama ${livesLostText} kalp kaybettin ha, bunu unutmam! 😤💕 Seni seviyorum aşkım, ama bir dahakine daha dikkatli ol! Sevgililer Günün kutlu olsun! 💖🌹`,
                `Dur bir dakika... Az daha beni öldürüyordun! 😰 ${livesLostText} can gitti, kalp krizi geçirdim resmen! 💔 Ama olsun, sonunda bildin ya... Seni affediyorum çünkü seni çok seviyorum! Sevgililer Günün kutlu olsun! 💕🌹`,
                `Vay be, ${livesLostText} kalp kaybettirdin bana! 💔 Bir ara \"tamam bu beni tanımıyor\" dedim 😅 Ama sonra o güzel cevaplarla kurtardın! Beni daha iyi tanımak için bahane arıyorsun galiba... 😏 Seni seviyorum! 💝🌹`,
            ];
            loveTextEl.textContent = scareMsgs[Math.floor(Math.random() * scareMsgs.length)];
        } else if (livesLost > 0 && percentage >= 40) {
            titleEl.textContent = 'Fena Değil! 💫';
            loveTextEl.textContent = `${livesLostText} kalp kaybettim yüzünden, az daha ölüyordum! 😱 Beni öldüreceksin sanmıştım, çok korktum! Neyse ki hayattayım... Birbirimizi daha iyi tanımak için çok vaktimiz var! Seni seviyorum! 💖🌹`;
        } else if (percentage >= 40) {
            titleEl.textContent = 'Fena Değil! 💫';
            loveTextEl.textContent = 'Birbirimizi tanımak için daha çok zamanımız var ve ben bunun için çok heyecanlıyım! Seni tüm kalbimle seviyorum. Sevgililer Günün kutlu olsun! 💖🌹';
        } else {
            titleEl.textContent = 'Hmm... 🤭';
            loveTextEl.textContent = 'Galiba birbirimizi tanımak için daha çok vakit geçirmemiz gerekiyor... Ve ben bunu sabırsızlıkla bekliyorum! Seni çok seviyorum! Sevgililer Günün kutlu olsun! 💗🌹';
        }

        launchFireworks();
        launchConfetti();

    }, 300);
}

// ===== FIREWORKS =====
function launchFireworks() {
    const container = document.getElementById('fireworksContainer');
    const colors = ['#ff6b95', '#9b5de5', '#ffd700', '#ff85a2', '#c77dff', '#ff4d6d'];

    function createFirework() {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.6);

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            const angle = (Math.PI * 2 / 20) * i;
            const distance = 50 + Math.random() * 80;
            particle.style.setProperty('--fx', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--fy', Math.sin(angle) * distance + 'px');
            particle.style.animationDelay = Math.random() * 0.3 + 's';

            container.appendChild(particle);
            setTimeout(() => particle.remove(), 2000);
        }
    }

    for (let i = 0; i < 5; i++) {
        setTimeout(createFirework, i * 400);
    }

    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(createFirework, i * 500);
        }
    }, 2500);
}

// ===== CONFETTI =====
function launchConfetti() {
    const colors = ['#ff6b95', '#9b5de5', '#ffd700', '#ff85a2', '#c77dff', '#4cd964', '#ff4d6d'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 8 + 5) + 'px';
            confetti.style.height = (Math.random() * 8 + 5) + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }, i * 60);
    }
}

// ===== REPLAY =====
function replayGame() {
    document.getElementById('fireworksContainer').innerHTML = '';
    startGame();
}

// ===== SURVIVAL MODE LOGIC =====

function updateLivesUI() {
    const hearts = document.querySelectorAll('.life-heart');
    hearts.forEach((heart, index) => {
        if (index < lives) {
            heart.classList.remove('lost');
        } else {
            heart.classList.add('lost');
        }
    });

    const container = document.getElementById('characterContainer');
    container.classList.remove('rope-3', 'rope-2', 'rope-1', 'rope-0', 'rope-snap');
    container.classList.add('rope-' + lives);

    if (lives < 3 && lives > 0) {
        document.body.classList.add('screen-shake');
        setTimeout(() => document.body.classList.remove('screen-shake'), 400);
    }
}

function updateCharacter(state) {
    const char = document.querySelector('.character-svg');
    const container = document.getElementById('characterContainer');

    char.classList.remove('char-happy', 'char-hurt', 'char-dead');

    if (state === 'happy') {
        char.classList.add('char-happy');
        setTimeout(() => char.classList.remove('char-happy'), 600);
    } else if (state === 'hurt') {
        char.classList.add('char-hurt');
        setTimeout(() => char.classList.remove('char-hurt'), 500);
    } else if (state === 'dead') {
        container.classList.add('rope-snap');
        setTimeout(() => {
            container.classList.add('rope-0');
        }, 300);
    } else if (state === 'normal') {
        container.classList.remove('rope-0', 'rope-1', 'rope-2', 'rope-snap');
        container.classList.add('rope-3');
        char.style.animation = '';
        char.style.transform = '';
        char.style.opacity = '';
    }
}

function gameOver() {
    stopTimer();
    SoundManager.stopBgMusic();
    setTimeout(() => {
        showScreen('gameOverScreen');
    }, 1200);
}

// ===== INTERACTIVE AVATAR =====
const avatarMessages = [
    "Aşkım ❤️",
    "Bebeğim 😍",
    "Her şeyim 💖",
    "Harikasın! ✨",
    "Seni Seviyorum 💕",
    "Muck! 💋",
    "Yapabilirsin! 💪"
];

let currentAvatarMessageIndex = 0;

function interactWithAvatar() {
    const char = document.querySelector('.character-svg');
    const bubble = document.getElementById('avatarBubble');

    // Prevent spam clicking while animating
    if (char.classList.contains('animating')) return;
    char.classList.add('animating');

    // Play sound
    SoundManager.playHeartBurst(); // We can reuse a sound or add a new key one

    // Random animation
    const animations = ['char-wink', 'char-bounce', 'char-kiss', 'char-shake'];
    const randomAnim = animations[Math.floor(Math.random() * animations.length)];
    char.classList.add(randomAnim);

    // Show sequential message
    const msg = avatarMessages[currentAvatarMessageIndex];
    bubble.textContent = msg;
    currentAvatarMessageIndex = (currentAvatarMessageIndex + 1) % avatarMessages.length;
    bubble.classList.add('show');

    // Create hearts
    const rect = char.getBoundingClientRect();
    createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 3, 5);

    // Reset
    setTimeout(() => {
        char.classList.remove(randomAnim);
        char.classList.remove('animating');
        bubble.classList.remove('show');
    }, 2000);
}

// Add click listener
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    document.querySelector('.character-svg').addEventListener('click', interactWithAvatar);
});

// Add a cute sound for interaction
SoundManager.playHeartBurst = function () {
    this.playTone(800, 0.1, 'sine', 0.1);
    setTimeout(() => this.playTone(1200, 0.2, 'sine', 0.1), 100);
};
