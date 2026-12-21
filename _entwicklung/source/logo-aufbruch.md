# Firmenlogo in den Eröffnungsszenen

Die integrierte OpenAI-Bildgenerierung `image_gen` hat drei bestehende Filmbilder bearbeitet. Für Fahrzeug und Jacke diente das Original unter `website/images/brand/cu-mainwerk-transparent.png` als Vorlage. Die generierten Abbildungen folgen der Perspektive der Oberflächen. Feine Konturen und kleine Schrift können abweichen. Besonders die Unterzeile auf der Jacke ist in dieser Auflösung kaum lesbar. Auf dem Lenkrad ist das Fahrzeugemblem zu sehen.

Die drei PNG-Dateien messen jeweils 1672 × 941 Pixel. Die Pfade beziehen sich auf den Arbeitsordner.

## 01 – Werkzeug einladen

- Ausgangsbild `checks/initial-shots/01.png`
- Bearbeitetes Bild `checks/film/brand/01.png`

### Verwendeter Prompt

```text
Use case: precise-object-edit. Make only two precise logo substitutions inside photograph 1. Image 1 is the sole edit target. Image 2 is the real client's EXACT TRANSPARENT LOGO artwork to reproduce in two places, as supplied. Keep the entire photograph from Image 1 pixel-aligned, 1672 by 941 pixels horizontal aspect 16:9. Preserve every detail of scene, camera, composition, face, clothing seams and orange piping, hands, body pose, light, highlights, textures, depth of field, door and reflections. No other changes.
Erase both old italic white “CU MainWerk” text markings AND both thick orange underlines, on the dark gray van's side panel and on the upper back of the workman's jacket. Replace each old marking with the entire exact supplied Image 2 logo as a unit, preserving transparency. Treat the second image as an exact decal, not a design inspiration. No rectangular light backing, border, stripe or underline. Copy it faithfully. The logo has a large silver distinctive interlocking C and U at left, three small icon squares in one row above the wordmark (blue with white house, golden yellow with white fan of cables, dark brown with yellow hammer), the upright silver wordmark “CU MainWerk” below the three icons, and the very small uppercase strapline “DIENSTLEISTUNGSUNTERNEHMEN” beneath the complete mark. Keep that precise spelling, capitalization, letterforms, colors and full layout. Maintain original 2.295:1 logo proportions before perspective. All silver-gray elements can be subtly light silver for contrast on the dark surfaces. Do not invent text or make any new logos. Show both full logos as natural real-world crisp printed graphics conforming to their surface angles, finish and lighting. The jacket mark is embroidered in matching threads under its fine orange shoulder piping.
On the side panel, position the complete decal horizontally centered on the flat part at the original x=522 y=350, approx 214 pixels wide and 118 high AFTER perspective compression, precisely following the van panel seam angles. The car side recedes away from us to the left, so the logo should be perspectively compressed and tilted toward the right. Leave comfortable space on all sides. On the jacket, position a small 96-pixel-wide same complete logo patch following the gentle upward-right slope of his shoulders centered at x=1064 y=332. Do not mix the jacket's thin pipeline seam into the logo. No floating overlay. Only these two marks change.
```

## 02 – Einsteigen

- Ausgangsbild `checks/initial-shots/02.png`
- Bearbeitetes Bild `checks/film/brand/02.png`

### Verwendeter Prompt

```text
Use case: precise-object-edit. Make only two precise logo substitutions inside photograph 1. Image 1 is the sole edit target. Image 2 is the real client's EXACT TRANSPARENT LOGO artwork to reproduce in two places, as supplied. Keep the entire photograph from Image 1 pixel-aligned, 1672 by 941 pixels horizontal aspect 16:9. Preserve every detail of scene, camera, composition, face, clothing seams and orange piping, hands, body pose, light, highlights, textures, depth of field, door and reflections. No other changes.
Erase both old italic white “CU MainWerk” text markings AND both thick orange underlines, on the dark gray van's side panel and on the upper back of the workman's jacket. Replace each old marking with the entire exact supplied Image 2 logo as a unit, preserving transparency. Treat the second image as an exact decal, not a design inspiration. No rectangular light backing, border, stripe or underline. Copy it faithfully. The logo has a large silver distinctive interlocking C and U at left, three small icon squares in one row above the wordmark (blue with white house, golden yellow with white fan of cables, dark brown with yellow hammer), the upright silver wordmark “CU MainWerk” below the three icons, and the very small uppercase strapline “DIENSTLEISTUNGSUNTERNEHMEN” beneath the complete mark. Keep that precise spelling, capitalization, letterforms, colors and full layout. Maintain original 2.295:1 logo proportions before perspective. All silver-gray elements can be subtly light silver for contrast on the dark surfaces. Do not invent text or make any new logos. Show both full logos as natural real-world crisp printed graphics conforming to their surface angles, finish and lighting. The jacket mark is embroidered in matching threads under its fine orange shoulder piping.
On the side panel, position the complete decal horizontally centered on the flat part at the original x=1350 y=258, approx 445 pixels wide by 194 high, in the same perspective as the surrounding panel. Leave comfortable space on all sides. On the jacket, position a 145-pixel-wide same complete logo patch following the upward-right slope of the shoulder at about x=792 y=276. Do not mix the jacket's thin pipeline seam into the logo. No floating overlay. Only these two marks change.
```

## 03 – Am Steuer

- Ausgangsbild `checks/initial-shots/03.png`
- Bearbeitetes Bild `checks/film/brand/03.png`

### Verwendeter Prompt

```text
Use case: precise-object-edit. Make only one tiny local correction in this photograph, in the dark circular steering-wheel hub of the VW Caddy. Delete the white “CU MainWerk” lettering and its orange underline completely. Restore the natural black textured molded airbag material, entirely blank except for the normal physical circular silver metallic VW factory emblem centered at about x=818, y=746. Natural modest OEM diameter, about 130 pixels, slight perspective tilt consistent with the angle of the wheel. Genuine three-dimensional inset metal factory badge with a subtle reflected warm highlight, slightly softly out of focus, no other writing or markings. The only focal point remains the driver's hand. Keep the whole surrounding photograph exactly intact: hands, leather texture and seams, orange piping on sleeve, contours of steering wheel, road, dashboard, church, panorama, highlights, morning sun, contrast, shallow depth of field, composition. Preserve original pixel registration with identical 1672 by 941 pixels horizontal 16:9 format. No overlay or title.
```
