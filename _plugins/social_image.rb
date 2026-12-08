# Gives jekyll-seo-tag an image for og:image / twitter:image.
#
# jekyll-seo-tag only reads `image` from front matter. Case studies store
# their thumbnail in `cover_image` (and TinaCMS manages that field), so copy it
# across at build time instead of duplicating it in every file. Pages with
# neither fall back to `social_image_fallback` from _config.yml.
#
# With an image present, jekyll-seo-tag also switches twitter:card to
# summary_large_image.
Jekyll::Hooks.register :site, :post_read do |site|
  fallback = site.config["social_image_fallback"].to_s.strip

  (site.pages + site.documents).each do |item|
    next unless item.output_ext == ".html"

    data = item.data
    next unless data["image"].to_s.strip.empty?

    cover = data["cover_image"].to_s.strip
    if !cover.empty?
      data["image"] = cover
    elsif !fallback.empty?
      data["image"] = fallback
    end
  end
end
