<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="/assets/css/styles.css">
  {% include head/fonts.html %}
  {% include head/favicon.html %}
  {% feed_meta %}
  {% seo %}
  {% include head/analytics.html %}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  {% include navigation/navigation.liquid %}
  <main id="main" tabindex="-1">
    {{ content }}
  </main>
  {% include footer/footer.liquid %}
  <script src="/assets/js/motion.js"></script>
</body>
</html>
