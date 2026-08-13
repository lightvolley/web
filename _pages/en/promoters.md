---
title: Promoters
description: The people who brought Light Volley to Italy.
lang_alt_url: /promotori/
---

Light Volley was brought to Italy by three people, presented here at the same level: no
hierarchy, one shared role.

{% assign lang = page.lang | default: site.lang %}
<div class="promoter-grid">
  {% for promoter in site.data.promoters[lang] %}
  {% include promoter-card.html promoter=promoter show_bio=true %}
  {% endfor %}
</div>

To learn about each one's specific contribution and how they met, read the
[story of the project](/en/history/).
