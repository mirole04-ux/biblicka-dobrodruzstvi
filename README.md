# Biblická dobrodružství – testovací verze 0.17

Tato aktualizace navazuje na v0.16. Zachovává místní pokrok i hvězdičky (localStorage, klíč `biblicka-dobrodruzstvi-demo-v1`), **nemá zatím skutečné online účty ani synchronizaci**.

## Co je nové

- Lokální hlasové předčítání **jednotlivých textových bloků**: v kartách biblických knih, dobovém pozadí, zamyšlení, nápovědách detektiva a otázkách. Dlouhé příběhy a kapitoly je nadále možné přečíst celé. Jeden reproduktor = jeden blok; opakovaný stisk zastaví, další reproduktor přepne přehrávání.
- **66 knih Bible**: krátká věta + individuální rozšířený popis + zajímavost; šest tematických ilustrací a 15 konkrétních obrázkových přiřazení z nové obrazové série; ještě nejde o 66 unikátních ilustrací.
- **Dva nové delší biblické příběhy**: Jošijáš a zapomenutá kniha (2Kr 22–23) a Mefíbóšet u Davidova stolu (2S 9), s dobovým pozadím, otázkami, zamyšlením a veršem; dvě další symbolické ilustrace.
- **Biblický detektiv 2.0**: postupně odkrývané nápovědy a výběr odpovědi.
- **Pexeso** pro 1–4 hráče na jednom zařízení, volba 6 rozměrů, 18 dvojic scén, dva stejné obrázky do páru; 5×5 má nehrací střed. Po špatné dvojici při zbývajících šesti kartách se tyto karty zamíchají.
- **Puzzle 3×3**: dvěma doteky vyměň dílky.
- **Bludiště** 13×13 ovládané šipkami a tlačítky, s časem od prvního platného kroku.
- **Časová osa**: skládání pěti událostí ve správném pořadí, navázané na splněné příběhy, nebo volně v režimu „Výzva z celé Bible“.
- Hvězdičky za nové hry jsou jednorázové podle tématu/hry a nedají se neomezeně farmit. U bludiště je jednorázová odměna za první úspěch.

## Nasazení na již existující GitHub Pages

1. ZIP rozbalte a zkopírujte **všechny soubory v jeho kořeni i celou složku `assets`** do repozitáře `mirole04-ux/biblicka-dobrodruzstvi`, přepsat stejné názvy.
2. Nové soubory, které je nutné přidat: `extras.js`, `stories-extra.js`, `book-descriptions.js`, šest `assets/book-*.webp`, dvě `assets/story-*.svg` a 18 souborů `assets/memory-*.webp`.
3. Potvrďte **Commit changes** a po publikaci ověřte patičku **v0.19**.
4. Pokud se stále načítá stará verze, zavřete aplikaci, otevřete online adresu v Chromu, zkontrolujte číslo verze a aktualizujte. Service worker používá nové označení mezipaměti `v17`.

## Důležitá omezení

- TTS předčítání závisí na systémovém českém hlase, při offline režimu se může chovat odlišně.
- Nejde o konečný redakčně prověřený obsah; před veřejným nasazením pro děti je třeba všechny texty a otázky jazykově i biblicky zkontrolovat, zvláště u konkrétních překladů veršů a historických detailů.
- Ilustrace představují volné či symbolické umělecké zpracování, nikoli historické fotografie nebo rekonstrukce.
- Všechny nové hry jsou **lokální**, jen pexeso umožňuje několik lidí na jednom zařízení. Účty a synchronizace mezi různými zařízeními stále nejsou implementovány.
- Aplikaci je vhodné testovat online přes HTTPS z GitHub Pages, nejen otevřením `index.html` z disku.


## Souhrn změn ve v0.19

- Pexeso 4×4, 4×5, 4×6, 5×5, 6×5, 6×6 (u 5×5 je prostřední pole nehrací). Dvě stejné ilustrace jsou jedna dvojice.
- Pexeso se rozšiřuje přes dostupnou šířku obrazovky. Aktivní hráč je výrazně označen; správný pár nechá hráče pokračovat; při chybném tahu a posledních šesti zbývajících kartách se právě těchto šest promíchá.
- Puzzle dostalo závěrečnou animaci; bludiště je nyní 13×13 s časomírou od prvního platného kroku.
- 18 obrazových motivů pro pexeso a 15 konkrétnějších obrázků biblických knih. Ostatní knihy stále používají tematický společný obrázek, dokud nezískají vlastní ilustraci.
- Zůstává ukládání postupu lokálně do zařízení.


## Změny ve v0.19
- Pexeso: jména 1–4 hráčů, bod za dvojici, jméno aktivního hráče, šest velikostí; v mobilním režimu jsou menší rozměry vodorovně. Po chybném tahu a zbývajících šesti kartách se všech šest karet skutečně přesune na jiné pozice.
- Puzzle: 3×3, 4×4, 5×5, čas od prvního dotyku dílku, bliknutí celé složené plochy po vítězství.
- Bludiště: 19×19, čas od prvního pohybu.
- Detail biblické knihy: ikona v levém horním rohu, titul nahoře, údaj o pořadí u dolního okraje.
- Pokrok a hvězdičky z dřívějších verzí zachovány. Nové online účty zatím nejsou implementovány.
