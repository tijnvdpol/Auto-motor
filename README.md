# V8 met roots-blower · 3D

Een interactieve 3D-V8 met een roots-supercharger. De hele motor zit in één HTML-bestand en is gebouwd met Three.js r170. De motor heeft een 90° crossplane-krukas, ontstekingsvolgorde 1-8-4-3-6-5-7-2, een volledig klepmechaniek (nokkenas, stoters, stoterstangen, tuimelaars, kleppen, veren) en een blower die via een getande riem op 1,5× de krukassnelheid draait.

## Openen

Open `v8-motor.html` in een moderne browser (Chrome of Edge aanbevolen). Er is een internetverbinding nodig: Three.js, de path tracer, de studio-HDRI en de normal maps worden van jsDelivr geladen. Lukt het laden van de HDRI of de normal maps niet, dan valt de motor terug op een ingebouwde omgeving en zelfgetekende normal maps.

Lokaal serveren kan ook:

```bash
npx serve .
# of
python -m http.server
```

## Besturing

| Toets / knop | Functie |
|---|---|
| Schuif *Toerental* | Gaspedaal, 0–7000 tpm; de gaskleppen volgen mee |
| Schuif *Slow-motion* | Vertraagt de animatie (×1 tot ×60) |
| `Spatie` | Motor starten/stoppen |
| `E` | Exploded view, in fasen van buiten naar binnen |
| `S` | Show-modus: een camerarit van ±45 s |
| `F` | Foto-modus met path tracing |
| `Esc` | Show stoppen / infokaart sluiten |
| Klik op onderdeel | Infokaart met uitleg en live status |
| *Doorkijk* | Behuizing doorzichtig maken |
| *Kwaliteit* | Wisselen tussen hoog (GTAO, 4× MSAA) en laag |

## Foto-modus

Druk op `F`. De motor bevriest, waarna [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) een fotorealistisch beeld opbouwt tot 600 samples. Er zijn regelaars voor onscherpte en belichting. Klik op een onderdeel om erop scherp te stellen. Met *Opslaan als PNG* bewaar je de foto op 1,5× de schermresolutie.

De path tracer wordt pas geladen als je de foto-modus opent.

## Versies

| Pakket | Versie | Opmerking |
|---|---|---|
| three | 0.170.0 | |
| three-gpu-pathtracer | 0.0.23 | Laatste versie die met r170 werkt; nieuwere vragen r180+ |
| three-mesh-bvh | 0.8.3 | |
| @pmndrs/assets | 1.7.0 | Poly Haven-HDRI `studio` en normal maps |

## Aanpassen

Alle instelbare waarden staan bovenaan het script in constanten: `MATEN` (geometrie), `KLEPTIMING`, `GASKLEP`, `EXPLODE`, `SHOW`, `FOTO` en `KLEUREN`. Voor het uiterlijk ook:

- `OMGEVING`: welke HDRI, intensiteit, draaiing en welke normal maps.
- `BLOKAFWERKING`: kleur van motorblok en koppen, `'zwart'` (zijdeglans gelakt), `'rood'` of `'alu'`.
- `BLOWER`, `CARB`, `HAT`, `RIEM` en `VR`: maten van blower, carburateurs, hat, blowerriem en accessoireriem.

## Voortgang

- **Fase 1:** motor, crossplane-krukas, klepmechaniek, blower, gaskleppen, studioverlichting
- **Fase 2:** exploded view, hover/klik met infokaart, doorkijk, show-modus, reset camera
- **Fase 3:** foto-modus met path tracing
- **Realistischer uiterlijk:** studio-HDRI en nieuwe materialen, geribde blower met twee carburateurs, brede getande riem, geribde klepdeksels, waterpomp, dynamo, verdeler, bougiekabels en andere accessoires. Zie `claude/voortgang.md`.
