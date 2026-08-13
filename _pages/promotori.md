---
title: Promotori
description: Le persone che hanno portato il Light Volley in Italia.
lang_alt_url: /en/promoters/
---

Il Light Volley è stato portato in Italia da tre persone, presentate qui allo stesso livello: nessuna
gerarchia, un unico ruolo condiviso.

{% assign lang = page.lang | default: site.lang %}
<div class="promoter-grid">
  {% for promoter in site.data.promoters[lang] %}
  {% include promoter-card.html promoter=promoter show_bio=true %}
  {% endfor %}
</div>

Per conoscere il contributo specifico di ciascuno e come si sono incontrati, leggi la
[storia del progetto](/storia/).
