# Biblická dobrodružství v0.8 – oprava Zpět na Androidu

Oprava ukládání historie, startu z ikony PWA a viditelné tlačítko **← Zpět** v horní liště.

## Nasazení
Nahraj obsah složky do stejného veřejného repozitáře přes Add file → Upload files → Commit changes. Na Androidu nejprve otestuj URL v Chromu a potom z ikony instalované PWA. Na stránce dole musí být **v0.8**. Pokud je tam starší verze, v Chromu otevři aplikaci přes URL s `?v=8`, nebo smaž data webu / přeinstaluj PWA až po zazálohování místního pokroku.

Žádné online účty zatím nejsou implementovány.
# Biblická dobrodružství – verze 0.7

Opravené systémové tlačítko Zpět na Androidu: jednotlivé obrazovky a kapitoly mají vlastní URL adresu s # (např. `#/elisha?chapter=2`). Šipky Zpět v aplikaci procházejí stejnou historii.

Service worker v7 používá aktualizaci HTML, JS a CSS ze sítě s offline zálohou. Pro kontrolu aktualizace po nahrání na GitHub otevřete aplikaci s internetem, zcela ji zavřete a spusťte znovu. Na některých zařízeních je potřeba po první aktualizaci otevřít stránku ještě jednou.

## Nahrání na GitHub
Rozbalte ZIP a nahrajte **obsah složky**, včetně všech souborů a `assets`, do stávajícího repozitáře `biblicka-dobrodruzstvi` na větev `main` (kořen). Potvrďte Commit changes. Nepoužívejte nový repozitář. Aplikace zůstává na stejné adrese GitHub Pages.

Jde stále o testovací aplikaci bez skutečných účtů a cloudového ukládání pokroku. Nepoužívejte reálná jména dětí ani hesla.
