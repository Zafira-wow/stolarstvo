# STOLÁRSTVO STÚPAL

Moderný, responzívny a ľahký statický web pre stolársku dielňu v Studienke.

## Struktúra

- `index.html` - domovská stránka
- `about.html` - o nás
- `gallery.html` - filtrovaná galéria a lightbox
- `contact.html` - kontakty a formulár
- `css/style.css` - štýlovanie
- `js/galleryData.js` - zoznam fotografií a kategórií
- `php/contact.php` - spracovanie kontaktného formulára
- `images/other/` - fotografické materiály z pôvodnej fotogalérie

## Správa galérie

Novú fotografiu vložte do `images/other/` a pridajte jeden objekt do `js/galleryData.js`:

```js
{src: 'nazov-fotografie.png', title: 'Názov realizácie', main: 'Nábytok', subcategory: 'Kuchyne'}
```

Kategórie bez fotografií sa automaticky nezobrazia.

## Kontaktný formulár

Príjemcovou adresou je `stolar@pobox.sk`, ktorú je možné upraviť v `php/contact.php`. Formulár používa PHP funkciu `mail()`; na produkčnom hostingu musí byť nastavené jej odosielanie alebo SMTP.

## Spustenie lokálne

Projekt nevyžaduje zostavovací proces. HTML stránky je možné testovať cez ľubovoľný jednoduchý HTTP server. PHP formulár vyžaduje PHP hosting alebo lokálny PHP server:

```powershell
php -S localhost:8000
```

Potom navštívte `http://localhost:8000`.

## Poznámka k fotografiám

Fotografie v `images/other/` boli prevzaté z pôvodnej verejne dostupnej fotogalérie stolárstva. Nezobrazené alebo neoverené služby sa na web pridať nemali.
