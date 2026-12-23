# Light Volley

Sito web di Light Volley Italia — [lightvolley.it](https://lightvolley.it)

Progetto [Jekyll](https://jekyllrb.com/), pubblicato con GitHub Pages dalla root
del branch `main`.

## Sviluppo locale

```bash
bundle install
bundle exec jekyll serve
```

Il sito sarà disponibile su `http://localhost:4000`.

## Come aggiornare i contenuti

La maggior parte del sito si aggiorna senza toccare i template:

- **Testi delle pagine**: file Markdown in `_pages/`.
- **Testi della homepage**: `_data/home.yml`.
- **Promotori**: `_data/promoters.yml`.
- **Regole**: `_data/rules.csv`.
- **Contatti**: `_data/contacts.yml`.
- **Confronto Light Volley / pallavolo**: `_data/comparison.yml`.
- **Galleria fotografica**: `_data/gallery.yml`.

Lo schema tecnico del campo (`assets/img/campo_da_gioco.svg`) è un asset informativo
originale e non va mai rasterizzato, ridisegnato o sostituito.
