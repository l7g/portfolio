# 002. Routing Bilingue

- Data: 2026-12-01
- Stato: accettata

## Contesto

Ogni fumetto avrà circa 10 pagine scritte a mano, nelle lingue disponibili, e sono composti da testo e vignette. Devono essere semplici da scrivewre e da cambiare, senza modificare il codice.

## Decisione

- Capitoli in MDX (@next/mdx)
- Un file per lingua
- Comic Page come unico motore, con schemi fissi scritti come dati in packages/ui

## Alternative considerate

- pagine scritte a mano in .tsx: testo e codice mescolati, ogni pagina un piccolo programma;
- un CMS (Sanity, Contentful…): un servizio in più, e un account, per 10 pagine che cambiano raramente;
- next-mdx-remote o librerie di frontmatter: servono quando i contenuti arrivano da fuori, non dai file del sito.

## Conseguenze

- scrivere un capitolo = scrivere un file
- i capitoli sono statici
- gli schermi sono testati
- ogni capitolo nuovo va aggiunto anche in content/chapters.ts
- dynamicParams non si può usare con CacheComponents, al suo posto c'è notFound()
