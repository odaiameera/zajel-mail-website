# Zajel Mail website

[Live website](https://odaiameera.github.io/zajel-mail-website/) · [Application](https://github.com/odaiameera/zajel-mail) · [Product guide](https://github.com/odaiameera/zajel-mail/blob/main/docs/guide.md)

This is the static GitHub Pages site for Zajel Mail. It uses HTML, CSS, a small script and local images. No package install, build step, analytics or external fonts are required.

## Local preview

From the repository root, serve the files with a static server.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [localhost:8080](http://localhost:8080/). To check deployment paths, run the server from the parent directory instead and open [the project URL](http://localhost:8080/zajel-mail-website/).

## Editing

| File | Purpose |
| --- | --- |
| `index.html` | Page copy, folded pigeon and landscape artwork, tour panels, FAQs and share metadata |
| `assets/site.css` | Responsive layout, illustration colours, light and dark themes, reduced motion |
| `assets/site.js` | Theme preference, navigation, tab controls, screenshot viewer and code copying |
| `assets/screenshots/` | Product captures made with fictional accounts |
| `assets/social.png` | 1280 × 640 preview for shared links |
| `404.html` | Missing-page screen, including links from nested paths |
| `.nojekyll` | Serve the static files directly |

Keep the installation steps, AI permissions and privacy descriptions aligned with the [app guide](https://github.com/odaiameera/zajel-mail/blob/main/docs/guide.md). New screenshots come from the app repository’s `docs/screenshots/` directory. Only use fictional mail and check the whole frame for personal information. The inbox follows the site theme. Other tour panels show the captured theme.

## Before publishing

- Check the desktop layout and a narrow phone. Switch themes, refresh, open the mobile menu and dismiss it with Escape.
- Check keyboard navigation through all six tour panels and both installation methods. Verify screenshot zoom, previous and next, Escape and focus return.
- Check the copy buttons, the product guide, the GitHub links and a direct link such as `#calendar`.
- Check `404.html` at the deployment path and confirm the share image URL is absolute.

GitHub Pages publishes the root of `main`. Review changes on a branch before merging. For a custom domain, add a `CNAME`, update the canonical and social URLs in `index.html` and change the project paths in `404.html`.

## License

[MIT](LICENSE)
