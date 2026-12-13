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
- Motorblok en koppen: `BLOKAFWERKING = 'zwart'` (zijdeglans gelakt), het voorstel uit de open vraag. Ook `'rood'` en `'alu'` werken.
- Foto-modus:
  - De equirect-omgeving wordt opnieuw gemaakt als de HDRI na de vorige foto binnenkwam.
  - Drie grote lichtvlakken (`FOTO.lichtvlakken`): de studio-HDRI heeft zwarte doeken rondom, waardoor gepolijst metaal in de path tracer anders vooral zwart spiegelt.
  - Vertexkleuren zijn altijd RGBA: three-gpu-pathtracer vermenigvuldigt ook met de alfa, en met alleen RGB werden de headers zwart.

Gevonden en opgelost tijdens het testen:
- Normal map van 512 px in een texture van 256 px: `glTexSubImage2D`-fout. De texture wordt nu eerst vrijgegeven.
- Headers zwart in de foto-modus (zie hierboven, RGBA).

Draw calls op "hoog": 755 (ongewijzigd).
