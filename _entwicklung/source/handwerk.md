# Innenausbau auf der Baustelle

Die integrierte OpenAI-Bildgenerierung `image_gen` erzeugte die Szenen 10, 13 und 14. Die dargestellte Person und die Baustelle sind fiktiv. Die Bilder illustrieren die Arbeitsschritte im Film. Sie sind keine Aufnahmen eines Kundenprojekts.

## Dateien

| Szene | Original im Arbeitsordner | Datei für die Website |
| --- | --- | --- |
| Ankunft im Rohbau | `checks/initial-shots/10.png` | [10.webp](../../images/film/10.webp) |
| Leitungsführung | `checks/film/13.png` | [13.webp](../../images/film/13.webp) |
| Trockenbau | `checks/film/14.png` | [14.webp](../../images/film/14.webp) |

Alle Bilder wurden mit Sharp bei Qualität 92 als WebP in Farbe gespeichert. Das Bildformat beträgt jeweils 1672 × 941 Pixel.

## Prompts

Die erste Aufnahme `checks/initial-shots/01.png` diente bei allen drei Szenen als Vorlage für den Handwerker und seine Kleidung. Ihr [WebP für die Website](../../images/film/01.webp) zeigt die gleiche Vorlage.

Jeder Auftrag begann mit dem folgenden gemeinsamen Text. Darauf folgte in einer neuen Zeile die jeweilige Szenenbeschreibung.

```text
Use case: photorealistic-natural
Asset: single cinematic documentary photograph for CU MainWerk, a German interior fit-out contractor. Widescreen 16:9 horizontal landscape 1672 × 941, edge to edge, no added text or caption.
Image 1 is the character, wardrobe and color grade reference. Make a NEW moment on the same man's workday at a DIFFERENT location indoors, in the unfinished shell of a contemporary apartment near Aschaffenburg, Germany. Match exactly this adult German-Turkish tradesman, his athletic build, short black faded haircut and trimmed dark beard. Same worn graphite jacket with thin orange piping, work pants and safety boots. He now wears a plain white construction hard hat, snug dark work gloves, and clear close-fitting safety glasses. Preserve the white “CU MainWerk” wordmark with a single straight orange underline on his upper back when that part of his back is visible. No other visible text or branding, no front or sleeve lettering.
Candid professional German construction photography in natural warm morning window light with believable shadows, restrained film grain, excellent tactile realism. Avoid exaggerated HDR, stylized render, clutter, posing, stock photo smiles. No other workers, no van, no outside workshop. Single realistic exposure with good detail in the shadows. Keep the key subject and action central so the picture still reads in a vertical mobile crop.
```

### Szene 10 · Ankunft im Rohbau

```text
New scene: following the worker down the final few raw concrete steps into a new apartment on a lower floor. Show him from behind, his white helmet and his full body mid-stride in the middle of the frame, naturally holding the top handle of the SAME closed scuffed black toolbox with two bright orange latches low in his right hand. His left hand follows the secure temporary handrail. Camera is one or two steps behind him and angled slightly down, a candid 32 mm shot. Flanking him are rough red Poroton clay block walls, raw formwork marks on poured concrete and a timber construction railing. The rectangular opening directly ahead leads to a large, completely unfurnished raw interior with expansive dark anthracite-framed windows, a soft view of trees and roofs in Bavaria, beautiful oblique morning daylight falling onto a dusty bare slab floor. Balance warm terracotta and cool gray. Respect load-bearing structure, realistic clearance above the man, clear safe stairs and level landing. No finished fixtures.
```

### Szene 13 · Leitungsführung

```text
New scene: precise hands-at-work close-up, shot from just over the man's shoulder with a 70 mm lens. He is routing two parallel intact white round sheathed installation cables horizontally through a protective black plastic bushing in a punched opening in the broad web of a vertical galvanized steel partition stud. Both cables make a gentle, physically plausible arc through the bushing and run out of frame. Absolutely no visible cable ends, no bare cores, no terminals, no sockets, no sparks or diagrams. One of his snug dark gray gloved hands is clearly visible at center gently guiding the pair of cables just beside the bushing, his other hand outside the crop. His dark-jacketed shoulder, sliver of his safety glasses, bearded cheek and white hard hat form a softly out-of-focus foreground at the far left. Keep the decisive subject — bushing, hand and pair of cables — sharp in the middle third. Real German Trockenbau materials in a partially installed metal C-stud wall; multiple clean straight uprights, unfinished gray slab ceiling, a hint of warm red clay blocks and bright anthracite windows softly blurred beyond. Strong raking daylight picking out crystalline zinc texture on cold-rolled galvanized steel and the knitted fabric of his glove. Tight cinematic shot, no need to show lettering on his back.
```

### Szene 14 · Trockenbau

```text
New scene: vivid close-up side profile of him installing a vertical pale gray gypsum plasterboard onto a German metal stud partition. His focused face at the left of center, clean transparent wraparound protective goggles, a sliver of the white hard hat, dark eyebrows, short beard and real skin texture visible. He is facing RIGHT. One right hand in a close-fitting graphite glove grips a professional cordless drywall screw gun with a battery pack and a short black depth stop perpendicular to the vertical paper face of the plasterboard, driving exactly one dark drywall screw. The tool is horizontal, its tip makes direct contact with the vertical board on the right, and his left hand braces the board well above the screw. The screw gun and the contact point sit in the center third of the frame. Maintain realistic grip and clear anatomy. Sparse fine gypsum dust on his glove and jacket sleeve catches raking morning light. Straight unfinished panel edge, a few neatly countersunk dark screw heads in one vertical line and exposed galvanized steel uprights receding into the background. Crisp focus on his gaze and the tool against soft background, cinematic 50 mm lens. No need for text on his back from this angle. No sparks, smoke, floating screw or drill bit, no drill action toward his hand.
```

### Korrektur des Werkzeugkontakts in Szene 14

Für diesen Schritt diente die erste Version der Szene 14 als Bildvorlage.

```text
Use case: precise-object-edit. Edit the attached image, which is your edit target. Preserve the 16:9 horizontal landscape 1672 by 941 image, subject's exact face, hard hat, clean safety glasses, clothes, hands, tool handle, gesture, light, setting and sharp photographic detail.
Correct one tiny mechanical mistake at the end of the cordless screw gun where it meets the plasterboard: the black screw is currently outside the board with its head against the wall, backwards. This scene must show the precise moment AFTER the entire screw has gone INTO the board and the tradesman is still holding the depth-stop nose of his tool flat against the plasterboard. Extend the screwdriver's black depth-stop sleeve by the length of the visible screw all the way horizontally right to the wall. The wider flat black rubber lip of the tool must physically touch the plasterboard flush, obscuring the screw entirely. There is NO exposed screw, NO threads, NO gap and NO external drill bit visible between the tool's black muzzle and the board. Keep the four other countersunk screw heads on the vertical board untouched. Preserve all else.
```
