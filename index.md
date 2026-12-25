---
title: Home
---
<div class="entries">
{% for post in site.posts %}
<a class="entry" href="{{ post.url }}">
<span class="no">{{ forloop.rindex | prepend: "00" | slice: -2, 2 }}</span>
<span class="txt">
<strong>{{ post.title }}</strong>
<small>{{ post.date | date: "%B %-d, %Y" }}{% assign ex = post.excerpt | strip_html | strip %}{% if ex != "" %} — {{ ex | truncatewords: 30 }}{% endif %}</small>
</span>
</a>
{% endfor %}
</div>
