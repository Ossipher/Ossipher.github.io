---
title: Home
---
{% for post in site.posts %}
<div class="entry">
<h3><a href="{{ post.url }}">{{ post.title }}</a></h3>
<span class="leader"></span>
<span class="date">{{ post.date | date: "%d.%m.%Y" }}</span>
</div>
{% endfor %}
