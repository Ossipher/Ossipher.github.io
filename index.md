---
title: Home
---
<div class="entries">
{% for post in site.posts %}
<div class="entry">
<h3><a href="{{ post.url }}">{{ post.title }}</a></h3>
<p>{{ post.date | date: "%B %-d, %Y" }} — {{ post.excerpt | strip_html | truncatewords: 30 }}</p>
</div>
{% endfor %}
</div>
