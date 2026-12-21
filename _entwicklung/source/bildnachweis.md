# Bildnachweis zur Startsequenz

Die integrierte OpenAI-Bildgenerierung `image_gen` hat die fotorealistischen Motive für die Startsequenz erstellt und anhand der Vorlagen überarbeitet. Handwerker, Gebäude und Schauplätze sind fiktiv. Die 43 Fotos in den Projektgalerien sind das vorhandene Bildmaterial von CU MainWerk.

## Logo und Animation

Das [Original-Logo](../../images/brand/cu-mainwerk-transparent.png) stammt von CU MainWerk. Die Navigation, das Kranschild und das fahrende Fahrzeug verwenden die vorhandene Grafik. Im Licht der Fahrszene hellt der Shader die graue Schrift für den dunklen Lack auf. Für die Standbilder vom Caddy und der Arbeitskleidung diente die Originalgrafik der Bildgenerierung als Vorlage. Kleine Schrift und einzelne Details der Stickerei können abweichen.

Der Kran und die Fahrt werden im Browser mit Three.js berechnet. Für die übrigen Einstellungen bewegen sich virtuelle Kameras durch die rekonstruierten Oberflächen der Motive. Der Übergang zwischen den Ausbauphasen folgt der Tiefe der Wände. Die Person wechselt ihre Position in einzelnen Einstellungen.

## Dateien und verwendete Prompts

Die folgenden Links führen zu den ausgelieferten WebP-Dateien und den jeweiligen Anweisungen zur Bilderzeugung. Die Arbeitskopien im PNG-Format gehören zum lokalen Entwurfsordner. Die WebP-Fassungen wurden mit Sharp in Qualität 92 gespeichert.

| Abschnitt | Bilder der Website | Originalprompts und Bearbeitung |
|---|---|---|
| Vorbereitung | [Werkzeug](../../images/film/01.webp), [Einstieg](../../images/film/02.webp), [Lenkrad](../../images/film/03.webp) | [Aufbruch](aufbruch.md), [Logo und Lenkrad](logo-aufbruch.md) |
| Fahrt | [Fahrzeugvorlage](../../images/film/04.webp), [freie Straße](../../images/film/05.webp) | [Fahrzeug](aufbruch.md), [Straßenkulisse](fahrt.md), [Animation mit Original-Logo](drive.js) |
| Ankunft | [Rohbau](../../images/film/07.webp), [Ausstieg](../../images/film/08.webp), [Eingang](../../images/film/09.webp) | [Ankunft](ankunft.md), [Beschriftung](logo-ankunft.md) |
| Baustelle | [Treppe](../../images/film/10.webp), [Leitungsweg](../../images/film/13.webp), [Gipskarton](../../images/film/14.webp) | [Handwerk](handwerk.md), [Jackenlogo](logo-ankunft.md) |
| Wohnung | [Rohbau](../../images/film/11.webp), [Profile und Leitungen](../../images/film/12.webp), [Spachtelarbeiten](../../images/film/15.webp), [Wohnzimmer](../../images/film/16.webp) | [Ausbauphasen](innenbilder.md) |

Die statischen Kranmotive für [Desktop](../../images/scene/kran.webp), [Breitbild](../../images/scene/kran-breit.webp), [Tablet](../../images/scene/kran-tablet.webp) und [Handy](../../images/scene/kran-mobil.webp) sind Renderings der programmierten [Kranszene](crane.js).

## Morgenkulisse

Die fiktive Baustellenkulisse [website/images/scene/morgen.webp](../../images/scene/morgen.webp) entstand mit der integrierten OpenAI-Bildgenerierung `image_gen`. Die WebP-Version wurde mit Sharp komprimiert. Kran, Transporter, Gebäude und Innenraum werden unabhängig davon als 3D-Modelle berechnet.

```text
Photorealistic wide 16:9 horizontal architectural photography, high-key, clean monochrome pearly pale cool gray-white German winter morning sky, expansive fog. A website background plate, photographed with a medium telephoto lens across an urban construction district on the outskirts of Aschaffenburg, Germany. The bottom 25 percent ONLY shows a distant, quiet, soft gray hazy urban construction skyline with a few building frames and rooftops, scattered scaffolding and small distant lattice tower cranes silhouetted against the brilliant pale fog, one elegant tower crane offset to the right near far right edge, uppermost point only 1/3 up from the bottom. Several distinct veils of mist among buildings, subtle and low contrast. TOP 70 PERCENT IS ENTIRELY EMPTY BRIGHT PEARL GRAY AIR AND PALE CLOUD TEXTURE, minimalist, lots of clean bright negative space in the middle. Image should read as airy platinum silver gray throughout, white diffused sunlight, no shadows. Foreground bottom fades into white ground fog. No bold foreground, no main subject, no saturated color, no people, no text, no signs, no letters, no watermark, no frame, no road, no illustrations or graphics, no graphic design. High fidelity fine architectural detail, German architectural photographer.
```
