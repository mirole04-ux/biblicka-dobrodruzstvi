# Biblická dobrodružství – online testovací verze v0.5

## Co je nyní hotové

Samostatná česká webová aplikace se čtyřmi biblickými příběhy, podrobnější ilustrovanou výpravou o Elíšovi, klikacími hvězdičkami a mapou, otázkami, předčítáním (podle možností zařízení) a místním ukládáním postupu. Tato verze je určená k otestování grafiky a ovládání, nikoli k založení skutečných dětských účtů.

**Zatím neexistují online účty ani synchronizace mezi zařízeními.** Zadaná přezdívka a výsledky jsou uloženy pouze v konkrétním prohlížeči. Nesdílejte skutečné osobní údaje dětí; používejte testovací přezdívky. Web při zveřejnění na GitHub Pages bude veřejně dostupný.

## Zveřejnění přes GitHub Pages bez platební karty

1. Na https://github.com si založte bezplatný účet nebo se přihlaste.
2. Klikněte na **New repository**. Název nastavte například `biblicka-dobrodruzstvi`. Vyberte **Public** a vytvořte úložiště.
3. V úložišti vyberte **Add file → Upload files**. Nahrajte **všechny soubory a složku `assets` z rozbalené složky tohoto balíčku**, nikoli ZIP a nikoli nadřazenou složku. Soubor `index.html` musí být přímo v kořeni úložiště.
4. Potvrďte tlačítkem **Commit changes**.
5. V úložišti otevřete **Settings → Pages**. V části **Build and deployment** vyberte **Deploy from a branch**, větev **main**, složku **/(root)** a uložte.
6. Po dokončení publikace GitHub ukáže URL. Typicky `https://UZIVATEL.github.io/biblicka-dobrodruzstvi/` (nahraďte UZIVATEL svým názvem účtu).
7. Otevřete adresu na Androidu v Chrome. V nabídce prohlížeče můžete vybrat **Nainstalovat aplikaci** nebo **Přidat na plochu** (podle zařízení).
8. Pro ověření offline režimu aplikaci nejprve spusťte na internetu, vyčkejte na načtení, potom vypněte připojení a otevřete ji znovu. Předčítání hlasem nemusí fungovat offline.

## Aktualizace

Při další aktualizaci nahrajte nové soubory do stejného úložiště a potvrďte změny. PWA může během přechodu mezi verzemi ještě krátce používat staré soubory; pomůže znovuotevření aplikace. Service worker je navržen pro provoz v podsložce GitHub Pages.

## Bezpečnost a budoucí vývoj

- Nepřidávejte do veřejného GitHub úložiště hesla, soukromé databázové exporty ani osobní údaje dětí.
- GitHub Pages hostuje **veřejné statické soubory**, nikoli účty s heslem a cloudovou databázi.
- Pro budoucí přihlašování a synchronizaci vytvoříme samostatnou bezpečnou autentizační a datovou vrstvu a ověříme její bezplatný provoz.
- Ilustrace jsou umělecké rekonstrukce a mapa orientační. Texty nenahrazují biblický překlad. U citací z konkrétních překladů je třeba ověřit licence.
- Záloha je tento ZIP soubor; uchovejte jej i mimo GitHub.
