# Hintergrund der Fahrt

Die integrierte OpenAI-Bildgenerierung `image_gen` entfernte den Transporter und seinen Schatten aus der Vorlage. So lässt sich das Fahrzeug vor einer durchgehenden Landschaft bewegen. Der Straßenrand verläuft ungefähr 699 Pixel von oben, die gestrichelte Markierung etwa 814 Pixel von oben. Das Bild ist eine fiktive Landschaft.

Alle Pfade gelten relativ zum Arbeitsordner. Die Bilder messen jeweils 1672 × 941 Pixel.

- Vorlage `checks/film/04.png`
- Bearbeitetes Bild `checks/film/05.png`
- Mit Sharp in WebP-Qualität 90 konvertierte Website-Datei `website/images/film/05.webp`

## Verwendeter Prompt

```text
Use case: precise-object-edit. Make a clean plate of this exact cinematic horizontal photograph, 1672 by 941 pixels, 16:9 horizontal landscape, edge-to-edge. Remove the entire van together with its driver, lettering, reflections, wheels, and the vehicle's own cast shadow on the road. Seamlessly restore the unobstructed natural landscape and asphalt that would be behind the vehicle. The destination image is completely vehicle-free and people-free. Nothing else should change.
Preserve pixel registration with the original. The road runs exactly horizontally across the bottom and its far white edge must remain at y=699 pixels, 74.3% down the image. Keep the lower dashed white center marking at y=814 pixels, and the same soft swept foreground grass bordering the bottom. Keep the same warm bands of morning sunlight and tree shadows on the asphalt. In the region vacated by the van, continue the luminous meadow, low drifting mist, foliage, and rolling wooded Bavarian hills smoothly from the surrounding scene. Leave the entire middle open to the continuous green countryside, with no central foreground trunks, branches, posts, or obstacles. Preserve the existing motion-blurred tree at far left, golden morning sun and rays in the upper left and the exact distant little castle on the hillside at upper right. Keep all existing light, color grading, contrast, camera angle, perspective, and photographic horizontal motion blur in the trees, near grass and asphalt unchanged. No road signs, text, watermarks, logos, vehicles, people, or additional buildings.
```
