---
layout: shared
---

<article>

<!-- Hero Header -->

{% include shared/hero-header.liquid link="problem" cta-text="See case study" %}

<!-- The Problem: right after the hero, so the story starts with why -->

{% include case-study/problem-section.liquid %}

<!-- Services band -->

{% include case-study/services-section.liquid %}

<!-- My role (transition card off the band) + Solution, grouped into phases when the solutions carry one -->

{% include case-study/solution-section.liquid %}

<!-- Outcome (payoff band) -->

{% include case-study/outcome-section.liquid %}

<!-- About the Client -->

{% include case-study/testimonial-section.liquid %}

<!-- See More -->

{% include case-study/see-more-section.liquid %}

<!-- CTA -->

{% include shared/cta-section.liquid %}

</article>

{% if page.solutions %}
{% include case-study/lightbox.liquid %}
{% endif %}
