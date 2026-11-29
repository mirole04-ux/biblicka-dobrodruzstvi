# Biblická dobrodružství v0.31

Oprava proti verzi v0.22. **Všechny ilustrace her jsou ve veselém kresleném stylu s postavičkami**, nikoli schematické symboly. Nové motivy: Moje cesta, Pravda nebo omyl, Najdi v Bibli, Bludiště, Časová osa a Velký biblický kvíz. Ostatní oblíbené obrázky zůstaly zachované.

## Elíša – skutečný svislý komiks

Přímo ze čtyř původních komiksových stránek verze v0.21 bylo vyříznuto **16 panelů včetně původních českých bublin**. Nejde o nově vygenerovaný komiks. Po kliknutí na komiks se otevře **jeden dlouhý svislý obrazový pás** bez přepínání částí. Na telefonu se jen posouvá dolů. Za všemi panely je volitelně dostupné předčítání scén a kvíz.

## Instalace

Rozbalte ZIP a nahrajte celý jeho obsah včetně složky `assets` do kořene repozitáře GitHub Pages (přepište stejnojmenné soubory). Potvrďte změny, otevřete aplikaci přes internet, a ověřte v patičce **v0.31**. Díky nové cache může být potřeba aplikaci zavřít a otevřít znovu.

## Důležité

Ukládání postupu, herní logika i účty zůstaly beze změn. Pokrok se zatím ukládá pouze lokálně v prohlížeči. Nová verze byla prověřena syntakticky a kontrolou souborů, nikoli skutečným testem na Androidu.


## Oprava v0.31
Komiks má 16 obrázků s čísly 1–16, nad každým je krátký výklad a samostatné předčítání. Úvodní tlačítko nese pouze text Otevřít komiks. Opraveny odkazy na soubory `comic-bubble-01.webp` až `comic-bubble-16.webp`. Ověřte v patičce `v0.31` a v komiksu `Komiks v0.31`.


### Oprava v0.31
Opraveno osm neplatných odkazů na JavaScript v index.html: `*.j?v=26` → `*.js?v=27`. Při ověřování sledujte, že se na úvodní stránce zobrazí dlaždice a hry.


## v0.31 – Čtyři muži a prázdný tábor
- ID `malomocni` a uložené odpovědi/hvězdičky zůstávají zachovány.
- 4 delší kapitoly s předčítáním; 4 interaktivní obrazy s hvězdičkami, mapa, historické pozadí a zamyšlení.
- 12 komiksových panelů s českými bublinami; vertikální čtení na mobilu.
- Kvíz rozšířen na 8 otázek a verš změněn na parafrázi 2Kr 7,9.
- Nový `malomocni-adventure.js` musí být nahrán do kořene repozitáře, spolu s celou složkou `assets`.
