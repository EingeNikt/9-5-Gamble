# Rubbellos-Tycoon

Rubbellose freirubbeln und in der Küche Geld verdienen. Läuft im Browser und als Windows-Programm, beides ohne Internet.

## Sofort im Browser spielen
`dist-browser/rubbellos-tycoon.html` doppelklicken. Die Datei enthält alles.

## Windows-EXE erstellen
In diesem Paket ist **keine fertige EXE** enthalten. Zum Bauen braucht es einmalig Internet, das fertige Spiel nicht mehr.

### Weg A: auf dem eigenen Windows-PC
1. Node.js LTS von https://nodejs.org installieren.
2. Das ZIP vollständig entpacken.
3. `EXE-bauen.bat` doppelklicken (oder `npm install` und danach `npm run build:win`).
4. Im Ordner `dist` liegen:
   - `Rubbellos-Tycoon-2.0.0-portable.exe`: direkt starten, keine Installation
   - `Rubbellos-Tycoon-2.0.0-Setup.exe`: Installation mit Startmenü-Eintrag

### Weg B: über GitHub, ohne etwas zu installieren
1. Ein Repository anlegen und den Inhalt dieses Ordners hochladen, inklusive des versteckten Ordners `.github`.
2. Unter **Actions** den Ablauf "Windows-EXE bauen" öffnen und **Run workflow** wählen.
3. Nach Abschluss das Paket "Rubbellos-Tycoon-Windows" herunterladen.

Die EXE ist nicht signiert. Windows SmartScreen kann beim ersten Start warnen: "Weitere Informationen" und dann "Trotzdem ausführen".

## Spielstände
- Gespeichert wird automatisch und lokal. Die Desktop-App nutzt `%APPDATA%\Rubbellos-Tycoon`.
- Browser und Desktop-App haben getrennte Speicher. Übertragen: im Browser **Optionen > Code kopieren**, in der App **Optionen**, einfügen, **Code laden**.
- Den bisherigen Stand aus der alten Version: die neue HTML-Datei an die Stelle der alten legen, gleicher Name, und im selben Browser öffnen.

## Projektstruktur
    app/                 das Spiel
      index.html
      base.css           bisheriges Design
      overhaul.css       neue Optik, Küche, Animationen
      js/art.js          gezeichnete Zutaten, Geräte, Küche, Gäste
      js/ui.js           Gewinnmarkierung, Münzflug, Tisch
      js/game.js         Spiellogik (Lose, Küche, Statistik)
      js/extras.js       Drag & Drop, Optionen, Spielstand-Code
      fonts/             lokale Schriften (OFL-Lizenz liegt bei)
    electron/main.js     Desktop-Fenster, Netzzugriff gesperrt
    build/icon.ico       Programmsymbol
    tools/               erzeugt die Browser-Einzeldatei (npm run build:browser)

Töne werden im Spiel berechnet, Grafiken sind SVG und Canvas. Es gibt keine externen Dateien.

F11 schaltet in der Desktop-App den Vollbildmodus um.
