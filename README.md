# Light Volley

Sito web di Light Volley Italia — [lightvolley.it](https://lightvolley.it)

Progetto [Jekyll](https://jekyllrb.com/), pubblicato con GitHub Pages dalla cartella [`docs/`](docs/)
del branch `main`.

## Sviluppo locale

```bash
cd docs
bundle install
bundle exec jekyll serve
```

Il sito sarà disponibile su `http://localhost:4000`.

## Come aggiornare i contenuti

La maggior parte del sito si aggiorna senza toccare i template:

- **Testi delle pagine**: file Markdown in `docs/_pages/`.
- **Testi della homepage**: `docs/_data/home.yml`.
- **Promotori**: `docs/_data/promoters.yml`.
- **Regole**: `docs/_data/rules.csv`.
- **Contatti**: `docs/_data/contacts.yml`.
- **Confronto Light Volley / pallavolo**: `docs/_data/comparison.yml`.
- **Galleria fotografica**: `docs/_data/gallery.yml`.
- **Esperienze/eventi**: un file Markdown per evento in `docs/_events/`.

Lo schema tecnico del campo (`docs/assets/img/campo_da_gioco.svg`) è un asset informativo
originale e non va mai rasterizzato, ridisegnato o sostituito.
