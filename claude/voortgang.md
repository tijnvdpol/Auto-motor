# Voortgang · realistischer uiterlijk

Ontwerp: `claude/ontwerp-realistischer-uiterlijk.md`. Testen: `claude/test/README.md`.

## Stap 1 · Licht en materialen

- Omgeving: Poly Haven-HDRI `studio` uit `@pmndrs/assets@1.7.0`, geladen met `EXRLoader` en omgezet met PMREM. Tot hij binnen is (en als laden mislukt) blijft `RoomEnvironment`. Instelbaar in `OMGEVING` (naam, intensiteit, draaiing 200°).
- Lampen: key light 2,6 → 1,9, strijklichten 1,6/1,1 → 0,9/0,6, hemisphere 0,35 → 0,12.
- Materialen:
  - Gietwerk: zelfgemaakte vloeiende ruis in lagen (grove vlekken + fijne korrel) als kleur- en ruwheidsmap, plus normal map `0021` (fijne korrel).
  - Gepolijst alu, chroom en staal: ruwheidsmap met langgerekte vegen.
  - Rubber (riem, later slangen en kabels): mat, iets grijzig, met normal map `0021`.
  - Headers: geborsteld RVS met normal map `0004`; aanloopkleur blauw → goud → staal via vertexkleuren. Iridescence is weg.
  - Terugval voor de normal maps: zelfgetekende normal maps uit dezelfde ruis.
- Motorblok en koppen: `BLOKAFWERKING = 'zwart'` (zijdeglans gelakt); Tijn heeft voor zwart gekozen. `'rood'` en `'alu'` werken ook nog.
- Foto-modus:
  - De equirect-omgeving wordt opnieuw gemaakt als de HDRI na de vorige foto binnenkwam.
  - Drie grote lichtvlakken (`FOTO.lichtvlakken`): de studio-HDRI heeft zwarte doeken rondom, waardoor gepolijst metaal in de path tracer anders vooral zwart spiegelt.
  - Vertexkleuren zijn altijd RGBA: three-gpu-pathtracer vermenigvuldigt ook met de alfa, en met alleen RGB werden de headers zwart.

Gevonden en opgelost tijdens het testen:
- Normal map van 512 px in een texture van 256 px: `glTexSubImage2D`-fout. De texture wordt nu eerst vrijgegeven.
- Headers zwart in de foto-modus (zie hierboven, RGBA).

Draw calls op "hoog": 755 (ongewijzigd).

## Stap 2 · Blower, carburateurs en hat

- Blowerhuis: nieuw dwarsprofiel met 8 diepe, ronde ribben per zijkant, voor- en achterplaat met boutenrand, voetflens met 9 zeskantbouten per kant, adapterplaat voor de carburateurs. Van 5 naar 2 meshes (gepolijst + chroom).
- Carburateurs (`carburateur_1` voor, `carburateur_2` achter): gasklephuis, hoofdlichaam, luchthoorn, vlotterkamers voor en achter met schroeven, kijkglaasje en inlaatnippel, gashendel; de voorste heeft de verbindingsstang naar de achterste. `huis = true` voor doorkijk.
- `brandstofleiding`: verdeelblok met drukregelaar op de blower (aanvoer afgedopt), vier gevlochten leidingen (canvas-vlechttextuur) met rode AN-fittingen naar de vlotterkamers.
- Hat: staat 0,64 hoger (`HAT.basis`), breder (2,24) en platter, met vier ribben die de bovenkromme volgen. Monden en vlinderkleppen ongewijzigd.
- Exploded: carburateurs en brandstofleiding `op` 3,8 (fase 0), luchtinlaat en gaskleppen `op` 5,0. Blowerhuis blijft `op` 3,0 in fase 1; alles blijft vrij van elkaar.
- Show: overzichten (12–21 s) verder weg en hoger, inzoommomenten (24–27 s) doel y 7,3/7,1 i.p.v. 6,8/6,6.
- Startbeeld iets ruimer (`CAMERA_START`), zodat de hogere hat niet tegen de bovenrand komt.

Draw calls op "hoog": 763.

## Stap 3 · Riemaandrijving en klepdeksels

- Blowerriem: breder (0,40 i.p.v. 0,24), met rechthoekige doorsnede en tanden aan de binnenkant. De tanden lopen mee met de krukas (`zetTanden` verschuift per beeld alleen de binnenhoekpunten; geen extra meshes). Instelbaar in `RIEM`.
- Poelies: opengewerkte schijf met gaten, naaf en grotere flenzen. Overbrenging blijft 1,5×. De riem staat nu op z 3,6 (was 3,05), zodat er achter hem ruimte is voor de V-riem van stap 4; blowersnuit en krukasneus zijn verlengd tot de poelies.
- Klepdeksels: rood gelakt met 13 dikke dwarsvinnen, flens met 18 bouten langs de rand en een chromen ontluchtingsdop.

Draw calls op "hoog": 755 (de opengewerkte poelies zijn samengevoegd, dus netto minder dan na stap 2).

## Stap 4 · Accessoires, slangen en kabels

- Aparte V-riem (`vriem`, z 3,05, achter de blowerriem) van de krukaspoelie (die heeft er een V-groef bij) naar de waterpomp en de dynamo. Getand aan de binnenkant zoals de blowerriem en loopt mee; instelbaar in `VR`.
- `waterpomp` (huis met armen en slangnippels, `huis = true` voor doorkijk) en `waterpomppoelie`; `dynamo` op bank links met eigen `dynamopoelie` en ventilator. Beide poelies draaien met de juiste overbrenging.
- `thermostaathuis` met dop op het inlaatspruitstuk; `slangen`: twee verwarmingsslangen met klemmen, van de nippels op de waterpomp naar nippels op het inlaatspruitstuk.
- `verdeler` achterop (gietalu voet, rode kap met 8 torens) en `bougiekabels`: per bank een bundel langs het klepdeksel naar de torens, met kapjes op de bougies. Eén onderdeel, beweegt in fase 0.
- `oliefilter` (bank rechts), `peilstok` (chroom), `motorsteun_links` en `motorsteun_rechts` (plaat, rubberblok en beugel met voetplaat; er is geen chassis, dus de voetplaat is het eind).
- Exploded: kabels `op` 2,4 en slangen `voor` 1,3 in fase 0, samen met de V-riem, oliefilter, peilstok en motorsteunen; poelies en verdeler in fase 1; waterpomp en dynamo in fase 2. Alle nieuwe onderdelen hebben een infokaart en zijn met de muis te raken (verdeler, oliefilter en motorsteun rechts vanaf de achterkant).

Draw calls op "hoog": 813–823 afhankelijk van het standpunt (budget ±1000).
