# CU MainWerk

Statische Website der Demirel & Er GbR für [cu-mainwerk.de](https://cu-mainwerk.de).

## Vorschau

Die entpackte `index.html` lässt sich direkt im Browser öffnen. Zum Testen über HTTP eignet sich im Website-Ordner auch `python -m http.server 8766 --bind 127.0.0.1`.

Der Kran trägt das CU-MainWerk-Logo. Beim Scrollen lädt ein Handwerker sein Werkzeug ein, fährt mit dem Caddy zum Sechsfamilienhaus und betritt den Rohbau. Der Innenausbau führt von den ersten Profilen über Leitungswege und Gipskarton bis zur eingerichteten Wohnung.

„Film abspielen“ startet die 24,5 Sekunden lange Sequenz. Mausrad, Wischen oder „Pause“ unterbrechen die Wiedergabe. Über die Navigation sind alle Inhalte direkt erreichbar. Bei reduzierter Bewegung oder fehlendem WebGL 2 erscheint das statische Kranmotiv mit dem Original-Logo.

## Inhalte und Funktionen

- Die Startsequenz kombiniert animierte 3D-Objekte und 14 fotorealistische KI-Motive. Der Handwerker und die Baustelle sind fiktiv. Die Kamera bewegt sich räumlich zwischen den einzelnen Arbeitsschritten. Bewegungen der Person sind durch Filmschnitte dargestellt.
- Die zwölf Projektserien zeigen 43 Originalmotive in jeweils zwei WebP-Größen. Die Vorher-Nachher-Vergleiche unterstützen Maus, Touch und Tastatur.
- Aus der Großansicht übernimmt „Ähnliches Projekt anfragen“ das Projektbeispiel und den Leistungsbereich ins Formular. Das Beispiel lässt sich entfernen. Eine echte Übermittlung über FormSubmit löst eine E-Mail aus.
- Die Website nennt 63+ zufriedene Kunden und über 30 Partnerfirmen nach den Angaben des Unternehmens.
- Auf öffentlichen Domains steht daneben der Einsatzradius von rund 50 km. Nur bei lokaler Vorschau über Datei oder localhost zeigt das dritte Feld „Anfragen heute“ mit dem Hinweis „Demo · Beispielwert“. Der Wert zwischen 3 und 13 richtet sich nach dem Kalendertag in Berlin. Es werden keine Anfragen gezählt.
- Google Analytics lädt nur auf der Produktionsdomain nach Einwilligung. Über „Cookie-Einstellungen“ im Seitenfuß kann man die Auswahl ändern. Sie wird höchstens 180 Tage lokal gespeichert.

## Dateien

- `index.html`, `script.js` und `style.css` enthalten die Inhalte und Grundfunktionen.
- `assets/werk.css` gestaltet die Startseite. `assets/motion.js` ist die gebündelte 3D-Anwendung. Die Three.js-Lizenz liegt unter `assets/three-LICENSE.txt`.
- `images/scene/` enthält die Morgenkulisse und vier gerenderte Ersatzbilder. In `images/film/` liegen die Motive einschließlich der separaten Straßenkulisse. [Der Bildnachweis](_entwicklung/source/bildnachweis.md) enthält Bildquellen und Prompts.
- `assets/mesh/` enthält pro Kamerafahrt 321 × 181 Tiefenwerte, zeilenweise von links oben als vorzeichenlose 8-Bit-Werte gespeichert. Helle Werte liegen näher an der Kamera. In der Fahrszene berechnet `drive.js` Fahrzeug, Räder und Straße direkt.
- `images/projekte/`, `images/brand/`, `assets/icons/` und `assets/fonts/` enthalten die lokalen Medien.
- `danke.html`, `impressum.html`, `datenschutz.html` und `404.html` sind die weiteren Seiten.
- `CNAME`, `sitemap.xml` und `robots.txt` gehören zur bestehenden Domain.

## Entwicklung

Für die fertige Version ist kein Build nötig. Der lesbare 3D-Quellcode liegt in `_entwicklung/source/`. Nach einer Änderung dort mit Node.js 22 oder neuer im Verzeichnis `_entwicklung` ausführen

```sh
npm install
npm run build
```

Der Build erzeugt die auszuliefernde Datei `assets/motion.js`, die Lizenzdateien und die Offline-Kopie der Bilddaten in `_entwicklung/lokal.js`. Die Offline-Kopie wird nur beim Öffnen über `file://` geladen. Ein Webserver liefert die Dateien aus `images/film/` und `assets/mesh/` nach Bedarf. Die Modelle benötigen keine externen 3D-Dienste. HTML, CSS und die Quelldateien folgen den Regeln aus `.prettierrc.json` und `.editorconfig`. Bei Galerie-Erweiterungen die vorhandenen SVG-Symbole verwenden.

## Versionswechsel

GitHub Pages veröffentlicht den Stand von `main`. Die Zweige `cu-mainwerk/klassisch` und `cu-mainwerk/film` sichern beide kompletten Versionen. Der lokale Schalter „CU MainWerk – Website wechseln“ legt beim Wechsel einen neuen Commit auf `main` an. Die bisherige Historie bleibt erhalten. Bei späteren Änderungen außerhalb der beiden gesicherten Stände stoppt er, damit diese Änderungen erhalten bleiben.
