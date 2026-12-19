# Kontroly V273
Po každé úpravě obrázků nebo dat v plném checkoutu spusť:
```sh
node tools/build-offline.cjs
node scripts/check-content.mjs
node tools/verify-content.cjs
```
První příkaz vytvoří offline inventář z aktuálních souborů a jejich velikostí.
Druhý kontroluje původní JSON příběhů, třetí ověří skutečné registry aplikace
(v Node VM s náhradním DOM), kvízy, vazby, vyhledávání, zálohu a dostupnost
přímo odkazovaných ilustrací. GitHub Actions kontroluje i aktuálnost inventáře.
Tato kontrola nenahrazuje reálné hraní a zkoušku offline režimu na telefonu.
