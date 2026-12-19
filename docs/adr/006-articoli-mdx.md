# 006. Articoli MDX

- Data: 2026-12-19
- Stato: accettata

## Contesto

Ad oggi, un articolo è un oggetto nell'elenco di pieces.ts. Serve un metodo per scrivere un articolo vero (con testi, grafici e fonti) e pubblicarlo senza modificare il codice.

## Decisione

- un articolo è una cartella con un MDX per lingua;
- i metadati sono un `export const meta`;
- i metadati sono controllati da `checkMeta` al caricamento;
- `pieces.ts` trova i file con `import.meta.glob`.

## Alternative considerate

- Il frontmatter con due plugin;
- un registro scritto a mano come `chapters.ts`;
- un CMS o il database.

## Conseguenze

- un articolo = una cartella;
- funziona solo con Turbopack;
- i metadati in due lingue ripetono `section` e `date`;

Non sono ancora gestite le copertine e immagini per i social, e il voto della recensione in `meta`.
