# Biblická dobrodružství v0.10 – oprava potvrzení odchodu

Oprava v0.9: ochranná stránka měla stejnou URL `#/home` jako samotná hlavní obrazovka. Nyní se používá odlišná `#/exit-guard`, aby ji Android/Chrome v historii nerozpoznal jako duplicitní navigační krok.

Při stisku systémového Zpět na hlavní obrazovce má vyskočit potvrzovací okno. **Zůstat** zavře dialog a **Odejít** se pokusí opustit aktuální stránku skrze historii prohlížeče. Úplné ukončení PWA závisí na Androidu.

## Instalace
Rozbal ZIP a obsah (nikoliv nadřazenou složku) nahraj do stejného repozitáře přes GitHub → Add file → Upload files → Commit changes. Poté ověř u patičky aplikace verzi `v0.10` a otestuj tlačítko Zpět na hlavní obrazovce. Účty jsou stále pouze místní.
