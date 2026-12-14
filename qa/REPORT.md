# English portfolio — review report

This is a development review, not a claim of completed production delivery. No merge to main, real payment processor, real client business, third-party contact, domain purchase, or paid service was used.

## Verified results

- English portfolio: 13 distinct case pages; 10 browser demos; 3 actual local WordPress installations followed by explicitly labeled static exports.
- [Static check](../tools/check_english.py): 68 English HTML files and required WordPress source files. All checked relative href/src targets exist.
- [Math checker](../tools/check_math.mjs): 19 expected answers, 19 blank inputs, independent mini-quiz targets and invalid input cases pass. Math questions reworded/replaced for the English collection; original Russian app preserved.
- [Initial browser layout](frontend-layout.json): 60 page/width combinations (10 demos × 6 widths), no horizontal overflow or JS page error.
- [Interaction checks](frontend-interactions.json): 11 scenario groups passed (10 demos and portfolio filtering/mobile navigation). Includes estimates, simulated FrameSystem PDF download, Math Trainer persistence/export, and concept forms. Not exhaustive testing of every individual control.
- [Final layout](final-layout.json): 30 page/width combinations (English landing and selected WordPress static exports × six widths), no overflow, broken loaded images, HTTP errors or JavaScript page errors.
- [Axe](axe-portfolio.json): 0 WCAG 2/2.1 A/AA automated violations on English portfolio landing; 21 checks passed. This does not replace manual accessibility testing.
- [Lighthouse](lighthouse-summary.json): local English landing Performance 100, Accessibility 100, Best Practices 100, SEO 100. Local static-server run; cache/network and image-delivery opportunities remain. Not representative of public-hosting performance.
- [PHP syntax](php-syntax.json): PHP 8.3 WASM parser with TOKEN_PARSE passed 14 PHP files. Native php -l unavailable.
- [Compose YAML](compose-yaml.json): YAML syntax and required services passed; Docker executable absent, so compose config and MariaDB runtime were not run.

## WordPress

### Oakline
[Actual runtime evidence](wordpress/oakline/runtime.json). Six services visible; edit in Gutenberg and published title visible on service directory. [Edit](wordpress/oakline/edit-service.jpg) · [Result](wordpress/oakline/edited-result.jpg). Mailpit was not available; actual email delivery has not been verified. No production local SEO deployment.

### Northfield
[Browser runtime](wordpress/northfield/runtime.json) and [additional browser tests](wordpress/northfield/woo-extra.json). 21 products, original illustrations with WebP thumbnails, two-color variation, catalog, product editor, cart, quantity, USD sample shipping/tax verified. An initial variant add failed; corrected and the repeat test succeeded. A simple product priced at $22 returned $6 demo shipping plus $2.38 illustrative WA tax. Coupon UI and final browser checkout remained unverified/failed.
[Server integration test](wordpress/northfield/order-api.json): local test order #68 was created, DEMO10 applied, invalid coupon rejected, subtotal $44, discount $4.40, shipping $6, tax $3.88, total $49.48, status on-hold, stock reduced 21→19. The order also appeared in the [actual WordPress order administration list](wordpress/northfield/orders-test.jpg). This is genuine WooCommerce server data from the disposable instance, not a claim that user checkout passed. Production order fulfillment, stock admin updates, user account and advanced attributes filters need further review.

### Harbor
Actual [Elementor editor screenshot](wordpress/harbor/elementor.jpg) shows editor UI and seeded content. Primary pages contain Elementor heading/text/shortcode widgets and the site includes three case pages and three articles. A later repeat run crashed during navigation, documented in [runtime evidence](wordpress/harbor/runtime.json). A further editor edit attempt timed out while waiting for the editable preview heading; see [edit test](wordpress/harbor/elementor-edit.json). Save/publish editing and responsive controls remain unverified. Reusable templates/global kit and richer case imagery need further work.

### Runtime / hosting limitations
All three booted in WordPress Playground, PHP 8.3 and SQLite. It is real WordPress, not a mockup; it is not a MariaDB/Docker validation. The static exports adapt actual front-end HTML with local theme CSS, disable forms/transactions/filter controls, and include visible limitations. Northfield static export includes the catalog and 16 first-page product details, not interactive checkout or the complete second-page product catalog. Original illustrations are not photography. GIFs are sequences of genuine screenshots, not continuous recordings.

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages): static-only hosting.
- [WordPress Playground limitations](https://wordpress.github.io/wordpress-playground/limitations/): temporary/storage behavior.
- [Playground SQLite layer](https://wordpress.github.io/wordpress-playground/architecture/wordpress-database/): differs from MariaDB.
- [WordPress.com plugin installation](https://wordpress.com/support/plugins/install-a-plugin/): paid plan required for plugins.

No permanent free WordPress host with all requested capabilities was established. Static previews are prepared for GitHub Pages once the owner approves merge; the English target is not claimed published from main.

## Outstanding before production-quality release

- Full WooCommerce browser checkout with valid/invalid coupon, order verification and every requested scenario.
- Full Elementor edit/save/reopen and mobile editor proof, richer case and reusable design system.
- Docker/MariaDB, Mailpit delivery, complete security/manual accessibility review and product search/filter tests.
- Genuine commercial-quality photography (current images are original illustrative artwork), fuller UI polish, and continuous admin video if required.
- Review independent exercise wording and original source rights for any future reuse of verbatim archive tasks.
- Owner review, then approved merge and public deployment.
