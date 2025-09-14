// Geburtstags-Countdown und Party Script

// Array mit allen verfügbaren GIFs
const availableGifs = [
    'gifs/1.gif',
    'gifs/2.gif',
    'gifs/3.gif',
    'gifs/4.gif',
    'gifs/5.gif',
    'gifs/6.gif',
    'gifs/7.gif',
    'gifs/8.gif',
    'gifs/9.gif',
    'gifs/10.gif',
    'gifs/11.gif'
];

// Countdown-Variablen - Countdown bis zum 15.09.2025 00:00:00
let targetDate = new Date('2025-09-15T00:00:00').getTime();
let countdownInterval;
let isPartyStarted = false;

// DOM-Elemente
const countdownElement = document.getElementById('countdown');
const countdownSection = document.querySelector('.countdown-section');
const partySection = document.getElementById('partySection');
const birthdayMusic = document.getElementById('birthdayMusic');
const gifContainer = document.getElementById('gifContainer');
const body = document.body;

// Countdown starten
function startCountdown() {
    updateCountdown();
    
    countdownInterval = setInterval(() => {
        updateCountdown();
    }, 1000);
}

// Countdown aktualisieren
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    // Berechnung der verbleibenden Zeit
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    

    
    // Anzeige formatieren
    if (distance > 0) {
        if (days > 0) {
            countdownElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else if (hours > 0) {
            countdownElement.textContent = `${hours}h ${minutes}m ${seconds}s`;
        } else if (minutes > 0) {
            countdownElement.textContent = `${minutes}m ${seconds}s`;
        } else {
            countdownElement.textContent = seconds;
        }
        
        // Shake-Effekt bei den letzten 10 Sekunden
        if (distance <= 10000 && seconds > 0) {
            body.classList.add('shake');
            setTimeout(() => body.classList.remove('shake'), 500);
        }
    } else {
        // Zeit abgelaufen - Party starten!
        countdownElement.textContent = "0";
        clearInterval(countdownInterval);
        startParty();
    }
}

// Party-Modus aktivieren
function startParty() {
    isPartyStarted = true;
    
    // Countdown verstecken und Party anzeigen
    countdownSection.style.display = 'none';
    partySection.style.display = 'block';
    
    // Musik direkt abspielen - mehrere Versuche für bessere Kompatibilität
    playBirthdayMusic();
    
    // Kontinuierliche Shake-Animation
    startContinuousShake();
    
    // GIF-Spam starten
    startGifSpam();
    
    // Konfetti-Effekt
    createConfetti();
}

// Kontinuierliche Shake-Animation
function startContinuousShake() {
    setInterval(() => {
        if (isPartyStarted) {
            body.classList.add('shake');
            setTimeout(() => body.classList.remove('shake'), 500);
        }
    }, 2000);
}

// GIF-Spam Funktion
function startGifSpam() {
    // Sofort mehrere GIFs hinzufügen
    for (let i = 0; i < 5; i++) {
        setTimeout(() => addRandomGif(), i * 200);
    }
    
    // Kontinuierlich neue GIFs hinzufügen
    setInterval(() => {
        if (isPartyStarted) {
            addRandomGif();
            // Alte GIFs entfernen um Performance zu erhalten
            removeOldGifs();
        }
    }, 800);
}

// Zufälliges GIF hinzufügen
function addRandomGif() {
    const gif = document.createElement('img');
    const randomGif = availableGifs[Math.floor(Math.random() * availableGifs.length)];
    
    gif.src = randomGif;
    gif.className = 'gif-item';
    
    // Sicherheitsmarge für bessere Positionierung
    const margin = 50;
    const maxWidth = window.innerWidth - margin;
    const maxHeight = window.innerHeight - margin;
    
    gif.style.left = Math.random() * (maxWidth - 150) + margin/2 + 'px';
    gif.style.top = Math.random() * (maxHeight - 150) + margin/2 + 'px';
    gif.style.animationDelay = Math.random() * 2 + 's';
    gif.style.zIndex = Math.floor(Math.random() * 1000);
    
    // Zufällige Rotation
    gif.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    gifContainer.appendChild(gif);
    
    // GIF nach 5-10 Sekunden mit Fade-Out entfernen
    const lifetime = 5000 + Math.random() * 5000;
    setTimeout(() => {
        gif.style.opacity = '0';
        gif.style.transition = 'opacity 1s ease';
        setTimeout(() => {
            if (gif.parentNode) {
                gif.parentNode.removeChild(gif);
            }
        }, 1000);
    }, lifetime);
}

// Alte GIFs entfernen (Fallback)
function removeOldGifs() {
    const gifs = gifContainer.querySelectorAll('.gif-item');
    if (gifs.length > 15) {
        // Älteste GIFs entfernen
        for (let i = 0; i < 5; i++) {
            if (gifs[i] && gifs[i].parentNode) {
                gifs[i].parentNode.removeChild(gifs[i]);
            }
        }
    }
}

// Konfetti-Effekt
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.backgroundColor = getRandomColor();
            body.appendChild(confetti);
            
            // Konfetti nach Animation entfernen
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 100);
    }
    
    // Konfetti alle 5 Sekunden wiederholen
    if (isPartyStarted) {
        setTimeout(() => {
            if (isPartyStarted) {
                createConfetti();
            }
        }, 5000);
    }
}

// Zufällige Farbe für Konfetti
function getRandomColor() {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff9500', '#40e0d0', '#ee82ee'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Musik direkt abspielen - robuste Implementierung
function playBirthdayMusic() {
    // Mehrere Strategien für zuverlässige Musikwiedergabe
    
    // Strategie 1: Direktes Abspielen
    const playPromise = birthdayMusic.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            console.log('Musik wird abgespielt! 🎵');
        }).catch(error => {
            console.log('Autoplay blockiert, versuche andere Methoden...', error);
            
            // Strategie 2: User-Interaction simulieren
            document.addEventListener('click', forcePlayMusic, { once: true });
            document.addEventListener('keydown', forcePlayMusic, { once: true });
            document.addEventListener('touchstart', forcePlayMusic, { once: true });
            
            // Strategie 3: Audio-Kontext entsperren
            unlockAudio();
        });
    }
}

// Musik bei nächster User-Interaktion zwangsweise abspielen
function forcePlayMusic() {
    birthdayMusic.play().then(() => {
        console.log('Musik durch User-Interaktion gestartet! 🎵');
    }).catch(e => {
        console.log('Auch mit User-Interaktion kein Erfolg:', e);
    });
}

// Audio-Kontext entsperren (für manche Browser)
function unlockAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
        const audioContext = new AudioContext();
        if (audioContext.state === 'suspended') {
            const unlock = () => {
                audioContext.resume().then(() => {
                    birthdayMusic.play();
                    console.log('Audio-Kontext entsperrt und Musik gestartet! 🎵');
                });
                document.removeEventListener('click', unlock);
                document.removeEventListener('keydown', unlock);
                document.removeEventListener('touchstart', unlock);
            };
            document.addEventListener('click', unlock);
            document.addEventListener('keydown', unlock);
            document.addEventListener('touchstart', unlock);
        }
    }
}

// Musik-Button hinzufügen falls Autoplay nicht funktioniert (Backup)
function addMusicButton() {
    const button = document.createElement('button');
    button.textContent = '🎵 Musik abspielen 🎵';
    button.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: linear-gradient(45deg, #ff6b9d, #c44569);
        color: white;
        border: none;
        border-radius: 25px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        z-index: 9999;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        animation: pulse 1s infinite;
    `;
    
    button.onclick = () => {
        birthdayMusic.play();
        button.remove();
    };
    
    body.appendChild(button);
}

// Responsive Anpassungen
function handleResize() {
    // GIF-Container an neue Fenstergröße anpassen
    if (isPartyStarted) {
        const gifs = gifContainer.querySelectorAll('.gif-item');
        const margin = 50;
        gifs.forEach(gif => {
            const maxX = window.innerWidth - margin;
            const maxY = window.innerHeight - margin;
            const currentX = parseInt(gif.style.left);
            const currentY = parseInt(gif.style.top);
            
            if (currentX > maxX - 150) gif.style.left = (maxX - 150) + 'px';
            if (currentY > maxY - 150) gif.style.top = (maxY - 150) + 'px';
            if (currentX < margin/2) gif.style.left = margin/2 + 'px';
            if (currentY < margin/2) gif.style.top = margin/2 + 'px';
        });
    }
}

// Event Listeners
window.addEventListener('resize', handleResize);

// Musik-Loop aktivieren
birthdayMusic.addEventListener('ended', () => {
    if (isPartyStarted) {
        birthdayMusic.currentTime = 0;
        birthdayMusic.play();
    }
});

// Audio für Autoplay vorbereiten
function prepareAudio() {
    // Audio-Element für bessere Kompatibilität konfigurieren
    birthdayMusic.volume = 0.8;
    birthdayMusic.loop = true;
    
    // Versuche das Audio zu laden
    birthdayMusic.load();
    
    // Bei User-Interaktion Audio "entsperren"
    const unlockAudio = () => {
        birthdayMusic.play().then(() => {
            birthdayMusic.pause();
            birthdayMusic.currentTime = 0;
            console.log('Audio entsperrt und bereit! 🔓');
        }).catch(() => {
            console.log('Audio-Unlock fehlgeschlagen');
        });
        
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
        document.removeEventListener('touchstart', unlockAudio);
    };
    
    document.addEventListener('click', unlockAudio);
    document.addEventListener('keydown', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
}

// Auto-Start beim Laden der Seite
window.addEventListener('load', () => {
    console.log('Seite geladen, starte Countdown...');
    console.log('Zielzeit:', new Date(targetDate));
    console.log('Aktuelle Zeit:', new Date());
    
    // Audio vorbereiten
    prepareAudio();
    
    // Countdown starten
    startCountdown();
});

// Vollbild-Modus bei Klick (optional)
document.addEventListener('click', () => {
    if (isPartyStarted && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
            // Vollbild nicht unterstützt oder abgelehnt
        });
    }
});