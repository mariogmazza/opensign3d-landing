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

- Hero photo slot: a real photo of one finished sign on a wall.
- Proof strip slot (under the hero button): one line of real proof, such as a real count or a real quote.
- Four "Made with OpenSign3D" photo slots.
- Three testimonial slots and one photo of a person holding or installing a sign.
- `media/finished-sign.jpg` is the sharing image (og:image). For now it is a share card made from the editor screenshot, not a photo. Replace it with a real photo at 1200 x 630.

The new sample previews `samples/open-shop.svg`, `samples/mia-bedroom.svg` and `samples/mr-mrs.svg` are digital illustrations drawn from the real font outlines and are captioned that way.
