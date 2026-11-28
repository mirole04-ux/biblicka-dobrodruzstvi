# Biblická dobrodružství – testovací verze 0.16

Tato aktualizace navazuje na v0.15. Zachovává místní pokrok i hvězdičky (localStorage, klíč `biblicka-dobrodruzstvi-demo-v1`), **nemá zatím skutečné online účty ani synchronizaci**.

## Co je nové

- Lokální hlasové předčítání **jednotlivých textových bloků**: v kartách biblických knih, dobovém pozadí, zamyšlení, nápovědách detektiva a otázkách. Dlouhé příběhy a kapitoly je nadále možné přečíst celé. Jeden reproduktor = jeden blok; opakovaný stisk zastaví, další reproduktor přepne přehrávání.
- **66 knih Bible**: krátká věta + individuální rozšířený popis + zajímavost; šest tematických ilustrovaných motivů rozdělených mezi knihy, nikoli 66 samostatně namalovaných obrázků.
- **Dva nové delší biblické příběhy**: Jošijáš a zapomenutá kniha (2Kr 22–23) a Mefíbóšet u Davidova stolu (2S 9), s dobovým pozadím, otázkami, zamyšlením a veršem; dvě další symbolické ilustrace.
- **Biblický detektiv 2.0**: postupně odkrývané nápovědy a výběr odpovědi.
- **Pexeso** na jednom zařízení pro 1–4 hráče a tři motivy, hrané na střídačku (ne online multiplayer).
- **Puzzle 3×3**: dvěma doteky vyměň dílky.
- **Bludiště** 7×7 ovládané šipkami a tlačítky.
- **Časová osa**: skládání pěti událostí ve správném pořadí, navázané na splněné příběhy, nebo volně v režimu „Výzva z celé Bible“.
- Hvězdičky za nové hry jsou jednorázové podle tématu/hry a nedají se neomezeně farmit. U bludiště je jednorázová odměna za první úspěch.

## Nasazení na již existující GitHub Pages

1. ZIP rozbalte a zkopírujte **všechny soubory v jeho kořeni i celou složku `assets`** do repozitáře `mirole04-ux/biblicka-dobrodruzstvi`, přepsat stejné názvy.
2. Nové soubory, které je nutné přidat: `extras.js`, `stories-extra.js`, `book-descriptions.js`, šest `assets/book-*.webp` a dvě `assets/story-*.svg`.
3. Potvrďte **Commit changes** a po publikaci ověřte patičku **v0.16**.
4. Pokud se stále načítá stará verze, zavřete aplikaci, otevřete online adresu v Chromu, zkontrolujte číslo verze a aktualizujte. Service worker používá nové označení mezipaměti `v16`.

## Důležitá omezení

- TTS předčítání závisí na systémovém českém hlase, při offline režimu se může chovat odlišně.
- Nejde o konečný redakčně prověřený obsah; před veřejným nasazením pro děti je třeba všechny texty a otázky jazykově i biblicky zkontrolovat, zvláště u konkrétních překladů veršů a historických detailů.
- Ilustrace představují volné či symbolické umělecké zpracování, nikoli historické fotografie nebo rekonstrukce.
- Všechny nové hry jsou **lokální**, jen pexeso umožňuje několik lidí na jednom zařízení. Účty a synchronizace mezi různými zařízeními stále nejsou implementovány.
- Aplikaci je vhodné testovat online přes HTTPS z GitHub Pages, nejen otevřením `index.html` z disku.
