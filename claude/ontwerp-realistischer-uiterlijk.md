# Realistischer uiterlijk · ontwerp

Datum: 10-12-2026 · Bestand: `v8-motor.html` (Three.js r170, één los HTML-bestand)

## Waarom

De motor werkt technisch goed (fase 1–3), maar oogt als een nette CAD-render: alles is even schoon en glanzend, de vormen zijn vlakke extrusies en de reflecties komen uit een generieke grijze kamer. Tijn wil hem realistischer, in de richting van zijn referentiefoto: een street machine met roots-blower (gepolijst geribd blowerhuis, twee carburateurs onder een chromen hat met drie rode monden, brede getande riem met opengewerkte poelie, rode geribde klepdeksels, en veel zwarte slangen en kabels eromheen). De motor wordt gebruikt voor een demo op de beamer en voor de foto-modus.

## Doelen

- Reflecties en licht zien eruit als een echte fotostudio.
- Elk materiaal heeft zijn eigen karakter: gegoten, gepolijst, verchroomd, gelakt, rubber. Niet alles is even schoon.
- Blower, hat en aandrijving lijken op de referentiefoto.
- Onderdelen die je bij een echte motor meteen herkent zijn aanwezig: carburateurs, dynamo, waterpomp, verdeler met bougiekabels, oliefilter, peilstok, slangen en motorsteunen.
- Alles wat nu werkt blijft werken: animatie, exploded view, hover met infokaart, doorkijk, Show-modus, foto-modus.

## Geen doel

- Een motorruimte of carrosserie eromheen. De motor blijft los in de studio staan (besluit Tijn).
- Kant-en-klare 3D-modellen downloaden.
- Een bestaand motortype exact namaken.
- Wijzigingen aan de mechaniek of de timing.

## Anti-doelen (dan is het mislukt, ook als het werkt)

- De demo wordt merkbaar schokkeriger op de demolaptop.
- Nieuwe onderdelen lijken erop geplakt: geen infokaart, ze zweven door elkaar heen bij exploded view, of slangen eindigen in het niets.
- De foto-modus geeft artefacten (vuurvliegjes, zwarte vlakken) door nieuwe materialen.

## Randvoorwaarden

- Blijft één HTML-bestand met Three.js r170 via jsDelivr. three-gpu-pathtracer 0.0.23 blijft, dus nieuwe materialen gebruiken alleen standaardfuncties van `MeshPhysicalMaterial` (geen eigen shaders). Clearcoat gaat in de foto-modus al uit; dat blijft zo.
- Nieuwe onderdelen gaan via `maakOnderdeel`/`voegMesh` en krijgen een regel in `EXPLODE.onderdelen` en een tekst in `INFO`. De naamconventie (id vóór de eerste `_`) blijft.
- Budget voor draw calls op kwaliteit "hoog": nu ±755, maximaal ±1000. Geometrie per onderdeel per materiaal samenvoegen (`samen`), zoals nu bij bouten.
- Testen met Playwright + SwiftShader, met alle CDN-routes (ook het nieuwe pakket) omgeleid naar lokale npm-kopieën.

## Aanpak (gekozen door Tijn: 2)

1. Alles zelf in code, met zelfgetekende canvas-texturen en zelfgebouwde lichtomgeving.
2. **Eigen geometrie, echte licht- en oppervlaktedata.** De onderdelen bouwen we zelf, omdat ze moeten blijven bewegen, uit elkaar gaan en aanklikbaar zijn. Licht en oppervlak komen uit echte opnames: een studio-HDRI van Poly Haven (CC0) en herhaalbare normal maps, uit het npm-pakket `@pmndrs/assets` via dezelfde CDN.
3. Kant-en-klare 3D-modellen (afgevallen: licenties, zwaar, bewegende delen niet los te halen).

## Besluiten van Tijn

- Richting: de referentiefoto (street machine met blower), 10-12-2026.
- Los in de studio, niets eromheen.
- Aanpak 2.
- Motorblok en koppen: zwart gelakt (besloten, zie onderaan).

## Ontwerp per stap

Elke stap is los te bekijken en wordt een eigen commit. Na elke stap volgt een korte controle en wordt `claude/voortgang.md` bijgewerkt.

### Stap 1 · Licht en materialen

- Omgeving: Poly Haven-HDRI `studio` uit `@pmndrs/assets@1.7.0/hdri/studio.exr.js`, geladen met `EXRLoader`, omgezet met PMREM. Terugval: `RoomEnvironment`. De donkere gradient blijft de zichtbare achtergrond. Constante `OMGEVING` bovenin.
- Lampen opnieuw afgesteld; key light blijft voor de schaduwen.
- Foto-modus gebruikt de nieuwe omgeving via de bestaande PMREM-naar-equirect-omzetting.
- Materialen: gietwerk met vloeiende ruis in lagen, vegen op gepolijst metaal en chroom, rubber met fijne normal map, headers als geborsteld RVS met aanloopkleur via vertexkleuren (geen iridescence meer).

### Stap 2 · Blower, carburateurs en hat

- Geribd blowerhuis met voor- en achterplaat, boutenkrans en boutenrij langs de voet.
- Twee vierkeel-carburateurs met vlotterkamers, verbindingsstang en gevlochten brandstofleidingen naar een verdeelblok met drukregelaar.
- Hat hoger, breder en platter, met ribben bovenop; de drie monden met rode vlinderkleppen blijven.
- Exploded view en Show-modus aangepast aan de extra hoogte.

### Stap 3 · Riemaandrijving en klepdeksels

- Bredere riem (±0,40) met zichtbare tanden aan de binnenkant.
- Poelies met grotere flenzen, opengewerkt met ronde gaten. Overbrenging 1,5× blijft.
- Klepdeksels met dikke, afgeronde vinnen, bouten langs de rand en ronde chromen ontluchtingsdopjes.

### Stap 4 · Accessoires, slangen en kabels

- Waterpomp en dynamo met poelies, eigen V-riem vanaf de krukas.
- Verdeler met kap en acht bougiekabels.
- Oliefilter, peilstok, motorsteunen, verwarmingsslangen en thermostaathuis.
- Geen losse eindjes: wat geen tegenhanger heeft, krijgt een afsluitdop.
- Kabels en slangen gaan bij exploded view als geheel in de eerste golf weg.

## Besloten: kleur motorblok

Kleur van motorblok en cilinderkoppen: zwart gelakt. Tijn koos op 15-12-2026 voor het voorstel; rood gelakt en aluminium vielen af. Blijft instelbaar met de constante `BLOKAFWERKING`.
