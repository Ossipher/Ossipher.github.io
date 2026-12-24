---
title: Home
---
{% for post in site.posts %}
<div class="entry">
<span class="meta">{{ post.date | date: "%d.%m.%Y" }}</span>
<h3><a href="{{ post.url }}">{{ post.title }}</a></h3>
<p>{{ post.excerpt | strip_html | truncatewords: 40 }}</p>
</div>
{% endfor %}
