# Birthday Surprise Countdown 🎉

Eine interaktive Geburtstagsüberraschungsseite mit Countdown, Musik und animierten GIFs!

## Features ✨

- **🎯 Echter Countdown** bis zum 15. September 2025 um Mitternacht
- **🎵 Automatische Musikwiedergabe** beim Countdown-Ende
- **🎬 Zufällige GIF-Animationen** die auf der Seite "gespammt" werden
- **💥 Shake-Effekte** für extra Party-Stimmung
- **🎊 Konfetti-Animationen** für den perfekten Überraschungsmoment
- **📱 Vollständig responsive** - funktioniert auf Desktop, Tablet und Handy
- **🚫 Kein Scrollen nötig** - alles passt perfekt auf den Bildschirm

## Deployment 🚀

### Auf Render.com
1. Repository auf GitHub hochladen
2. Bei render.com anmelden
3. "New Static Site" wählen
4. GitHub Repository verbinden
5. Build Command: leer lassen
6. Publish Directory: `.` (Root)
7. Deploy!

### Lokal testen
```bash
# Mit Node.js
npx http-server . -p 3000

# Mit Python
python -m http.server 3000
```

## Struktur 📁

```
├── index.html          # Haupt-HTML-Seite
├── styles.css          # Styling und Animationen
├── script.js          # JavaScript-Logik
├── package.json       # Projekt-Konfiguration
└── gifs/             # GIF-Dateien und Musik
    ├── musik.mp3      # Geburtstagsmusik
    └── *.gif          # Animierte GIFs (1.gif bis 11.gif)
```

## Technologie 🛠️

- **Vanilla HTML/CSS/JavaScript** - keine Frameworks nötig
- **CSS Animations** für Effekte und Übergänge
- **Web Audio API** für zuverlässige Musikwiedergabe
- **Responsive Design** mit CSS Grid und Flexbox
- **ES6+ JavaScript** für moderne Browser-Unterstützung

## Anpassungen 🎨

### Countdown-Datum ändern
```javascript
// In script.js, Zeile 16
let targetDate = new Date('2025-09-15T00:00:00').getTime();
```

### Musik ersetzen
- MP3-Datei in `gifs/musik.mp3` ersetzen

### GIFs hinzufügen/ändern
- GIF-Dateien in `gifs/` Ordner hinzufügen
- Array in `script.js` erweitern:
```javascript
const availableGifs = [
    'gifs/1.gif',
    'gifs/neues-gif.gif',
    // ...
];
```

## Browser-Unterstützung 🌐

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile Browser (iOS Safari, Chrome Mobile)

## Live-Demo 🌟

Die Seite ist optimiert für:
- Automatische Musikwiedergabe (falls Browser-Richtlinien es erlauben)
- Vollbild-Erlebnis ohne Scrollen
- Reibungslose Animationen auch auf älteren Geräten
- Responsive Anpassung an alle Bildschirmgrößen

---

**🎂 Perfekt für Geburtstags-Überraschungen! 🎉**