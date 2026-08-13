---
title: Galleria
description: Foto e video del Light Volley.
lang_alt_url: /en/gallery/
---

## Video

{% assign lang = page.lang | default: site.lang %}
{% for video in site.data.videos[lang] %}
{% include video-card.html video=video %}
{% endfor %}

## Foto

{% include gallery-grid.html %}
