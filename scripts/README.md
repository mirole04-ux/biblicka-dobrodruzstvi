# Kontrola obsahu

Z kořene repozitáře spusť `node scripts/check-content.mjs` (Node.js 18+). Kontroluje JSON příběhů, rozsahy vysvětlivek, správné indexy odpovědí, dostupnost očekávaných ilustrací a odkazy na lokální JS/CSS v indexu. U nových příběhů přidej do JSON `assetPrefix` (např. `rachel`). Chybějící obrázky rozpracovaného příběhu jsou upozornění, u dokončeného chyba. Neověřuje obsah bublin, externí odkazy ani funkci her v prohlížeči.
