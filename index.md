---
title: Home
---
{% for post in site.posts %}
<div class="entry">
<h3><a href="{{ post.url }}">{{ post.date | date: "%b. %-d, %Y" }} - {{ post.title }}</a></h3>
<p>{{ post.excerpt | strip_html | truncatewords: 40 }}</p>
</div>
{% endfor %}
