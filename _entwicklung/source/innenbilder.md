# Die vier Innenansichten

Die integrierte OpenAI-Bildgenerierung `image_gen` hat die vier Motive als fotorealistische Visualisierung einer erfundenen Wohnung erstellt. Sie dienen zur Veranschaulichung des Innenausbaus. Das Projektfoto zu den Deckenprofilen diente als Materialvorlage. Die Originalfotos von CU MainWerk bleiben unverändert.

Der Film zeigt zuerst den Rohbau (11), dann die Unterkonstruktion (12), anschließend die verspachtelten Flächen (15) und zuletzt das fertige Wohnzimmer (16). Die Bilder haben eine Auflösung von jeweils 1672 × 941 Pixeln. Alle Dateipfade gelten relativ zum Arbeitsordner. Die WebP-Dateien entstanden mit Sharp in Qualität 92. Die folgenden Prompts sind in der Reihenfolge der Bilderzeugung dokumentiert.

## Bild 16 – Fertig eingerichtete Wohnung

Dieses erste Motiv legt die Perspektive fest.

- Originalbild `checks/film/16.png`
- Website `website/images/film/16.webp`

```text
Use case: photorealistic-natural
Asset: single cinematic horizontal wide photograph, aspect ratio exactly 16:9, high resolution, full bleed.
Photograph the finished open-plan living room and kitchen of an elegant contemporary new-build flat on the second floor in southern Germany. Architectural magazine cover quality with believable life and exquisite tactile textures. This is the final still of a renovation film. Exceptionally photographic, focused throughout, with very realistic natural materials.
Camera: tripod 1.45 metres high, full-frame 22 mm tilt-shift lens, perfectly vertical walls. View straight down the long room from one end, near-perfect one-point perspective, vanishing point in the center. Show the floor in front and substantial ceiling. The living area and back windows must read beautifully within the center vertical crop too.
Layout: left wall a minimalist built-in kitchen with pale oak and smoky walnut, small integrated appliances, restrained warm undercabinet lighting, a beautiful ivory veined stone waterfall island and dark sculptural stools, slim pendant lights. Keep the island mostly to the left half, leaving a clear path along the center to the lounge. In the center mid-distance a plush rounded textured ivory linen sectional sofa with cocoa and russet cushions, casually draped throw, sculptural dark walnut low coffee table, books, ceramic bowl, tactile cream area rug, sculptural floor lamp. The narrow end wall has a tall charcoal-framed picture window framing a leafy tree and a glimpse of a German red tiled roof, and a wall with one large muted abstract canvas. On the right a long series of full-height charcoal glazed sliding doors to a shallow glass-railed balcony with views over sunlit green trees, neighboring low white houses with terracotta roofs and rolling wooded hills in Bavaria. A gauzy curtain gathered at one edge. Natural oak herringbone parquet across the visible floor, warm greige plaster and a flat white ceiling with very small recessed warm spots and elegant soft cove light.
Lighting: low raking warm late afternoon sunlight from upper right, gorgeous long soft-edged window shadows across oak floor, glowing but restrained practical lamps. Authentic exposure balancing inside and outside, luminous but never blown highlights, subtle film grain, refined natural tonal contrast, crisp textile weave and wood, small lived-in details, true to scale. No people, text, watermarks, logos, labels or graphics, no artificial CGI, synthetic gloss or stock-photo staging.
```

## Bild 11 – Rohbau mit eingebauten Fenstern

Die Bearbeitung von Bild 16 bildet den Rohbau ab.

- Originalbild `checks/film/11.png`
- Website `website/images/film/11.webp`

```text
Use case: precise-object-edit. Output a single naturalistic wide 16:9 horizontal photograph matching the exact pixel framing and 1672 by 941 dimensions of the input photograph. This is a fixed-tripod construction timelapse. Image 1 is the room to edit. Alter only its stage of construction. Lock camera, lens, angle, walls and perspective absolutely. The rear rectangular floor-to-ceiling picture window stays at x=39–49% of the width, with the exact same tree in front of red tiled roofs behind it. Keep the entire exterior, green hillside, white houses, terracotta roofs, balcony slab, glass balustrade, and the exact positions of ALL the charcoal metal mullions and windows, even their widths and number. Keep the same late afternoon sunlight and long directional shadows cast through the same windows from the right. No shift, zoom or reframing whatsoever. Keep the same empty circulation space and ceiling height. Ultra-real, detailed high-end documentary architectural photograph with natural exposure. No people, text, watermarks or logos.
Show this exact room several months earlier, RAW SHELL stage just after glazing was installed. Strip out every single fitting, furnishing and finish. Replace the kitchen units, island, sofa, lighting, decorative objects, art, wall covering, curtains, plants including balcony pots and all cabinetry with EMPTY space. All left wall and part of rear wall are exposed German orange-red horizontal courses of finely ribbed perforated Poroton masonry blocks with thin realistic mortar seams. Other rear wall portion, lintels and structural columns remain mottled pale cast concrete. The ceiling is entirely exposed raw reinforced concrete with realistic shuttering panel lines, spotty concrete patina, tiny tie holes, no lights or framing. Remove the wood parquet and furnishings leaving only bare dusty gray structural concrete floor with natural mottling, some footprints, a light scattering of masonry dust and a few broken clay chips by the wall. No tools, no plaster, no drywall, no construction clutter or furniture. Daylight only. Maintain all windows in place and the uninterrupted view of the same tree and buildings outside.
```

## Bild 12 – Trockenbau und Installationen

Als Vorlage dient Bild 11. Die Materialreferenz für die Deckenprofile ist das CU-MainWerk-Projektfoto `website/images/projekte/innenausbau-vorbereitung-01-raum-fenster-deckenaufbau-1200.webp`.

- Originalbild `checks/film/12.png`
- Website `website/images/film/12.webp`

```text
Use case: precise-object-edit. Output a single naturalistic wide 16:9 horizontal photograph matching the exact pixel framing and 1672 by 941 dimensions of the input photograph. This is a fixed-tripod construction timelapse. Image 1 is the room to edit. Alter only its stage of construction. Lock camera, lens, angle, walls and perspective absolutely. The rear rectangular floor-to-ceiling picture window stays at x=39–49% of the width, with the exact same tree in front of red tiled roofs behind it. Keep the entire exterior, green hillside, white houses, terracotta roofs, balcony slab, glass balustrade, and the exact positions of ALL the charcoal metal mullions and windows, even their widths and number. Keep the same late afternoon sunlight and long directional shadows cast through the same windows from the right. No shift, zoom or reframing whatsoever. Keep the same empty circulation space and ceiling height. Ultra-real, detailed high-end documentary architectural photograph with natural exposure. No people, text, watermarks or logos.
Advance Image 1 to the drylining and installations phase of this same unfinished German apartment. Image 2 is ONLY a reference for the metal profiles, real German construction materials and assembly details. Never copy Image 2's camera, layout, windows, lettering or aspect ratio. Keep all existing glazing, roofline, rear wall and doorway of Image 1 fixed.
Show a detailed, professionally installed, straight galvanized steel CD ceiling grid spanning across the entire underside of the original concrete ceiling. Silver primary rails and perpendicular secondary channels running in perspective and attached with small hangers, just like Image 2. Bright galvanized steel drywall stud profiles at regular 62.5 cm centers fitted against the left and rear walls with glimpses of orange-red Poroton blocks and concrete behind. A few professionally clipped white, grey and orange conduits, no messy dangling wires. Daylight only. Keep the existing gray unfinished floor and shadows. Add a realistic, moderately sized open aluminium A-frame stepladder in the left half, a tidy stack of gypsum boards and an unbranded dark gray tool case near it. One small cordless screwdriver on the boards. Keep the middle path clear. Preserve the same unobstructed view through all windows. No finished surfaces, no furniture, keep foreground clear.
```

## Bild 15 – Beplankte und verspachtelte Flächen

Diese Bearbeitung von Bild 12 zeigt die Beplankung vor dem Streichen.

- Originalbild `checks/film/15.png`
- Website `website/images/film/15.webp`

```text
Use case: precise-object-edit. Output a single naturalistic wide 16:9 horizontal photograph matching the exact pixel framing and 1672 by 941 dimensions of the input photograph. This is a fixed-tripod construction timelapse. Image 1 is the room to edit. Alter only its stage of construction. Lock camera, lens, angle, walls and perspective absolutely. The rear rectangular floor-to-ceiling picture window stays at x=39–49% of the width, with the exact same tree in front of red tiled roofs behind it. Keep the entire exterior, green hillside, white houses, terracotta roofs, balcony slab, glass balustrade, and the exact positions of ALL the charcoal metal mullions and windows, even their widths and number. Keep the same late afternoon sunlight and long directional shadows cast through the same windows from the right. No shift, zoom or reframing whatsoever. Keep the same empty circulation space and ceiling height. Ultra-real, detailed high-end documentary architectural photograph with natural exposure. No people, text, watermarks or logos.
Advance Image 1 to the plasterboard stage of construction, several days later from precisely the same tripod. Every galvanized profile and red brick is now hidden behind freshly installed pale gray gypsum plasterboard. Keep the opening to the passage on the left. Walls and ceiling newly drywalled, professionally fitted but unpainted, visible neat white tapered joint-filler stripes at the panel edges and rows of small discreet white filled screw spots over slightly darker gray plasterboard. Prepare a few neat circular openings for small recessed ceiling spots, five small holes each in two straight parallel rows receding in perspective. A few dark circular cuts for sockets on the left wall at the future kitchen. Keep the floor a clean gray unpolished screed, porch and exact sunlight and shadows intact. Remove the ladder, the entire pallet of plasterboard, tool case and drill. Add only two small used white unmarked plaster buckets, one with a finishing trowel on its rim, tucked against the left wall. No other objects. No finished floor, no electric lights, no kitchen or furniture, no curtains, daylight only. Preserve the same unobstructed view through all windows.
```
