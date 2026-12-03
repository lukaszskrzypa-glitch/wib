# WiB – wersja 3.0

Strona statyczna (Cloudflare). Wgraj do repozytorium wszystkie pliki z tego folderu. Folder `assets` zostaw bez zmian.

## Jak dodać zdjęcia realizacji (remonty.html)
1. Wgraj zdjęcia (najlepiej .webp lub .jpg, do ok. 300 KB) do folderu `assets`.
2. W `remonty.html` zamień każdy `<div class="placeholder">Zdjęcie realizacji</div>` na:
   `<img alt="Opis zdjęcia" loading="lazy" src="assets/nazwa-zdjecia.webp" style="height:230px;width:100%;object-fit:cover;border-radius:12px">`

## Po wykupieniu własnej domeny
Zamień `https://wib.lukaszskrzypa.workers.dev` na nowy adres w plikach `*.html`, `sitemap.xml` i `robots.txt`.
