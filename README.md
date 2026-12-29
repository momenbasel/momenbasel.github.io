# moamenbasel.com

Static personal website served by GitHub Pages at https://www.moamenbasel.com/.

Run locally from the repository root:

```sh
python3 -m http.server 8000
```

The site uses plain HTML and CSS, with no build step. Keep essential content and links in HTML so they work without JavaScript.

Before publishing, check the page at desktop and mobile widths, keyboard navigation, project links, and image loading. Keep the canonical URL, sitemap, and `CNAME` aligned with the public domain. The local Python server does not emulate GitHub Pages custom 404 handling.

## Portfolio assets and checks

The mountain scenes are original generated illustrations for this site. The sharing card is a browser rendering of the sunset hero. Project screenshots come from the original homepage. The profile image is the public GitHub avatar for momenbasel. App icons come from the official PureMac, keyFinder, ConsoleMini and TimeNest repositories and the Phosphor, PureFence, Pesty and JMacy product sites.

The product paths in the sitemap are served by separate GitHub Pages repositories on the same domain. Check their canonical URLs on the live site. Keep the rounded star counts below the public GitHub totals. Verify that search works by touch and keyboard, that the night scene loads on demand and that screenshot links still work without JavaScript.

The existing Tag Manager container reads the Google tag configuration from the data layer. Verify one script load and one page view when changing analytics.
