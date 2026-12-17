# OpenSign3D landing page

The OpenSign3D landing page: a quick-start video, six samples that open straight in the editor, and a short FAQ. The [editor](https://mariogmazza.github.io/opensign3d/) is hosted separately. For design feedback, see [the review pull request](https://github.com/mariogmazza/opensign3d/pull/27).

## Sample links

"Open this sample in the editor" carries the sample's project in the link (`#project=...`), and "See it as a sign" carries the typed words (`#text=...`). The editor reads both in the browser; nothing is sent to a server.

After changing a file in `samples/`, rebuild the links and size labels, then check them:

```sh
node scripts/sample-links.mjs --write
node scripts/sample-links.mjs
```

## Placeholders to fill with real material

Search `index.html` for `SLOT` to find each one. Only real photos and real words from real people go in them.

- Proof strip slot (under the hero buttons): one line of real proof, such as a real count or a real quote.
- Four "Made with OpenSign3D" photo slots.
- `media/share-card.jpg` is the sharing image (og:image): a designed card made from the sample illustrations. Replace it with a real photo at 1200 x 630 when one exists.

## Sample pictures

`samples/*.webp` are illustrations drawn from the real letter outlines of each sample's font and colours, not photos of prints, and the page says so. The page has no prices and does not describe the product as free or open source.
