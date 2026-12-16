# Friendly Break

Landing page statica in italiano per il servizio di passeggiate di 40 minuti per cani a Milano, Firenze e Roma, dal lunedì al venerdì tra le 7:30 e le 22:00 in base alla disponibilità locale.

La sagoma geografica dell’Italia nella mappa deriva dai dati Natural Earth, dominio pubblico: <https://www.naturalearthdata.com/>.

## Struttura

```text
.
├── index.html          # Contenuti e struttura della pagina
├── assets/
│   ├── css/style.css   # Stili personalizzati
│   └── js/script.js    # Navigazione, selettori e modulo d'iscrizione
└── README.md
```

## Avvio in locale

Dalla cartella del progetto avvia un server statico:

```sh
python3 -m http.server 8000
```

Apri quindi <http://localhost:8000>. Tailwind CSS e i font sono caricati da CDN, perciò richiedono una connessione a Internet.

## Modulo d'iscrizione

Per abilitare l'invio, sostituisci il valore segnaposto di `WEBHOOK_URL` in `assets/js/script.js` con l'URL del webhook di produzione. Il modulo non invia dati finché il segnaposto è presente. Poiché il codice JavaScript è pubblico, l'endpoint non deve contenere credenziali o segreti.
