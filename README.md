# Biblická dobrodružství v0.11

Vrací funkční navigaci ze v0.8. Na hlavní stránce je nové tlačítko **⏻ Opustit aplikaci**, které spolehlivě otevře vlastní potvrzovací dialog. V dialogu volba **Zůstat** ponechá aplikaci otevřenou; volba **Odejít** se pokusí vrátit do předchozí stránky. Android/Chrome ovšem nemusí webové aplikaci dovolit zavřít se programově.

**Důležitý limit:** Systémové tlačítko Androidu Zpět při úvodní obrazovce nemusí být v PWA zachytitelné: Chrome může přeskočit uměle vytvořené položky historie. Proto není slíbeno potvrzovací okno pro systémové Zpět. Vnitřní navigace mezi příběhy zůstává podle fungující v0.8.

Rozbal ZIP, nahraj soubory do GitHub repozitáře (index.html do kořene) a po publikování ověř patičku v0.11. Dětské účty zatím nejsou online synchronizovány.
