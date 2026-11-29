# 003. Componenti headless

- Data: 2026-11-29
- Stato: accettata

## Contesto

I 4 componenti di oggi sono definiti solo nel design system, non nel loro funzionamento. La libreria headless ci permette di ottenere tutto il comportamento e nessun aspetto, in modo da poterlo customizzare a nostro piacimento.
Piu avanti aggiunmgeremo i componenti interattivi, e sarà necessario gestirne l'accessibilità (tastiera, lettore schermo) ma mantenere la nostra grafica.

## Decisione

- React Aria components è curato da Adobe, ponendo l'accessibilità al centro, possiede un solo pacchetto per tutti i componenti.

## Alternative considerate

- Radix UI: ottimo, ma pacchetto per componente
- Crearli a mano: zero dipendenze, ma accessibiltà da scrivere da zero.

## Conseguenze

- una dipendenza in più nel pacchetto ui
- l'accessibilità già pronta
- lo stile resta invariato
- un'API in più da imparare
