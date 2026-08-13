---
title: Il campo da Light Volley
description: >-
  Lo schema del campo da Light Volley: dimensioni, zone di gioco, altezza della rete e
  caratteristiche della palla.
lang_alt_url: /en/the-court/
---

Lo schema qui sotto racconta il campo da Light Volley in ogni dettaglio. Su smartphone puoi aprirlo
a schermo intero per leggerlo comodamente.

{% include field-formula.html %}

## In sintesi

{% assign lang = page.lang | default: site.lang %}
{% assign f = site.data.field[lang] %}

- **Campo**: {{ f.court.unit }}
- **Linea di attacco**: a {{ f.attack_line_m }} metri dalla rete
- **Altezza rete**: da {{ f.net.min_m }} m ({{ f.net.min_label }}) a {{ f.net.max_m }} m ({{ f.net.max_label }}); {{ f.net.mixed_m }} m nel {{ f.net.mixed_label }}
- **Palla**: diametro {{ f.ball.diameter_cm }} cm, peso {{ f.ball.weight_g }} g - [scoprila da vicino](/la-palla/)
- **Giocatori**: {{ f.players }} per squadra

## Approfondisci

- [La palla](/la-palla/)
- [Come si gioca](/come-si-gioca/)
- [Tutte le regole](/regole/)
