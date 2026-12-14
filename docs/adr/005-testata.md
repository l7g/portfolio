# 005. Testata

- Data: 2026-12-14
- Stato: accettata

## Contesto

Dobbiamo gestire le sezioni del sito (inchieste, recensioni e progetti) in modo efficiente e dinamico.

## Decisione

- unica cartella dinamica [section]
- header e footer nel layout
- indirizzi in inglese per tutte le lingue

## Alternative considerate

- una cartella per sezione: piu semplice da leggere e ogni pagina puo essere diversa, ma sono tre file pressoché identici da tenere allineati.
- indirizzi tradotti per ogni lingua, rendendo il lavoro poco scalabile.

## Conseguenze

- unica fonte di verità in [section]/
- possibilità di aggiungere altre lingue con semplicità
