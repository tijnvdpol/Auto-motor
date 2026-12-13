# Testen zonder GPU

Playwright met SwiftShader (software-WebGL). Alle jsDelivr-adressen worden omgeleid naar lokale npm-kopieën, dus er is geen internet nodig tijdens de test.

```bash
mkdir -p claude/test/deps && cd claude/test/deps && npm init -y && npm i three@0.170.0 three-gpu-pathtracer@0.0.23 three-mesh-bvh@0.8.3 @pmndrs/assets@1.7.0
```

`playwright` moet vindbaar zijn (globaal geïnstalleerd: zet een symlink in `deps/node_modules`, of gebruik `NODE_PATH`).

```bash
node claude/test/motor-test.cjs v8-motor.html uit/ --explode --show --foto --raak --ids=carburateur,waterpomp
```

- Screenshots vanuit vijf standpunten (start, schuin, blower, achter, links).
- De statusregel met het aantal draw calls. Headless zet de motor zichzelf op "laag"; het script zet hem terug op "hoog" voor de meting.
- Per onderdeelgroep: heeft hij een INFO-tekst en een EXPLODE-instelling? (`motorblok` en `nokkenas` blijven bewust staan.)
- `--raak --ids=…`: is het onderdeel met de muis aan te wijzen vanuit het startbeeld?
- `--explode`: exploded view op 100% vanuit drie richtingen.
- `--show`: de show op de inzoom-momenten.
- `--foto`: foto-modus tot 30 samples (duurt op SwiftShader ±5 minuten).

`foto-test.cjs <html> <uit.png> <samples> [js]` maakt alleen een foto-modusbeeld, eventueel na een stukje JavaScript (handig om instellingen te vergelijken).

Echte fps zeggen headless niets (1–5 fps); die moet je op de demolaptop bekijken.
