# The Mac App Store listing

What goes into App Store Connect for Culla: the text to paste and the screenshots to upload. `Scripts/store.md` ("The listing") has the fields that are choices rather than text: category, price, App privacy, age rating and the EU trader declaration.

One folder per store language: `en-US` (English) and `ru` (Russian). App Store Connect has no Turkmen, so the listing has two languages while the app ships three. Each file holds exactly what goes into one field.

## Text

| File | Field | Limit | English | Russian |
| --- | --- | --- | --- | --- |
| `name.txt` | Name | 30 | 5 | 5 |
| `subtitle.txt` | Subtitle | 30 | 29 | 26 |
| `promotional_text.txt` | Promotional Text | 170 | 107 | 104 |
| `description.txt` | Description | 4,000 | 1,655 | 1,782 |
| `keywords.txt` | Keywords | 100 | 100 | 98 |
| `support_url.txt` | Support URL | | | |
| `marketing_url.txt` | Marketing URL (optional) | | | |
| `privacy_url.txt` | Privacy Policy URL | | | |

`review_notes.txt` is for App Review Information ▸ Notes; it is in English only.

- **Name.** If "Culla" is taken on the store, "Culla: Photo Culling" (20 characters) is the usual way out. Not checked.
- **Support URL** is the repository's issue tracker, `https://github.com/kpirliyev/culla/issues`. There is no email address anywhere, as on the site.
- **Keywords** repeat no word of the name or the subtitle, and name no other product.

## Wording

The rules of `docs/landing-page-plan.md` hold: free and open source under the MIT licence, no performance claims, no accuracy figures, no named editor.

- "This app makes no network connection" is true of the store variant only, which is the one this listing describes. Do not copy the sentence to the site.
- XMP sidecars are left out of the description. The site's rule is to label them Beta wherever they are mentioned, and App Review discourages software described as beta, so the description says nothing about them. The app itself still shows the label.
- "Free" is in the description only, not in the name, the subtitle or the keywords, where the store does not want prices.
- The Russian has had no native check.

## Screenshots

`screenshots/en-US/` and `screenshots/ru/`, four per language, each 2560×1600 without an alpha channel. The store wants at least one per language, 16:10, at 1280×800, 1440×900, 2560×1600 or 2880×1800.

| File | Shows |
| --- | --- |
| `01-stack-review.png` | Stack review: two frames side by side, the best pick starred, the face strip below |
| `02-all-photos.png` | All Photos after analysis, with the groups and their counts in the sidebar |
| `03-eyes-closed.png` | Eyes Closed in the loupe at 100 %, a box around the flagged face |
| `04-decide.png` | A stack with one frame kept and two rejected |

Made on 2026-12-02 from the App Store variant with:

```bash
Scripts/site-shots.sh --store
```

It takes about two minutes and replaces the eight files. The photos are the demo shoot the site's screenshots use (`culla-demo-shoot/`, public-domain photos from Wikimedia Commons, not committed; `culla-demo-shoot/SOURCES.md` lists them), never the owner's photos. `Scripts/README.md` ("Screenshots for the site") describes the steps.
