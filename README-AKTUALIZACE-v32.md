# Biblická dobrodružství – aktualizace v0.32

Tento balíček obsahuje **jen změněné a nové soubory** proti v0.31. Není potřeba znovu nahrávat stávající obrázky ani ostatní příběhy.

## Nahrání na GitHub
1. Nejprve musí být na GitHubu kompletní v0.31 (obě dřívější části).
2. Rozbalte tento ZIP do složky a otevřete repozitář `biblicka-dobrodruzstvi`.
3. V **Add file → Upload files** nahrajte rozbalený obsah **včetně podsložky `assets`**. Nenahrávejte samotný ZIP.
4. Potvrďte **Commit changes**. GitHub přepíše jen soubory se stejným názvem. Ostatní soubory nechá beze změny.
5. Zkontrolujte označení **v0.32** v patičce. Pokud se načte starší verze, otevřete adresu online a obnovte stránku.

## Co je nové
- „Čtyři muži a prázdný tábor“: po kvízu se ukáže přímá sekce odemčených her (detektivka, časová osa, puzzle); před kvízem zamčeno.
- „Plovoucí sekera“: tři delší kapitoly, klikací hvězdičky, dobové pozadí, zamyšlení, verš a 9 obrázkových komiksových scén s krátkými dialogy.
- Stejný systém odemykání her pro Plovoucí sekeru.
- Zachovaná ID `malomocni` a `sekera`, a tím i kompatibilita uložených výsledků.

## Poznámka k offline režimu
Aplikaci otevřete nejprve online, aby si nový service worker mohl stáhnout nové soubory. Předčítání česky závisí na zařízení.

## Pro další stovky příběhů
Vždy půjde vytvořit **rozdílový ZIP** jen s novými obrázky a změněnými JS/CSS/HTML. Soubory ve starém GitHub repozitáři zůstávají. Pokud časem přejdete na GitHub Desktop nebo `git push`, odpadne i limit webového výběru 100 souborů najednou.
