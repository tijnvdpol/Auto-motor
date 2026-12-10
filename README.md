# V8 met roots-blower · 3D

Een interactieve 3D-V8 met een roots-supercharger. De hele motor zit in één HTML-bestand en is gebouwd met Three.js r170. De motor heeft een 90° crossplane-krukas, ontstekingsvolgorde 1-8-4-3-6-5-7-2, een volledig klepmechaniek (nokkenas, stoters, stoterstangen, tuimelaars, kleppen, veren) en een blower die via een getande riem op 1,5× de krukassnelheid draait.

## Openen

Open `v8-motor.html` in een moderne browser (Chrome of Edge aanbevolen). Er is een internetverbinding nodig: Three.js en de path tracer worden van jsDelivr geladen.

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

## Aanpassen

Alle instelbare waarden staan bovenaan het script in constanten: `MATEN` (geometrie), `KLEPTIMING`, `GASKLEP`, `EXPLODE`, `SHOW`, `FOTO` en `KLEUREN`.

## Voortgang

- **Fase 1:** motor, crossplane-krukas, klepmechaniek, blower, gaskleppen, studioverlichting
- **Fase 2:** exploded view, hover/klik met infokaart, doorkijk, show-modus, reset camera
- **Fase 3:** foto-modus met path tracing
