# dualdungeon.debukong.space

The public site of Dual Dungeon. Plain static files, no build step: GitHub Pages serves this folder as it is.

| File | What it is for |
|---|---|
| `index.html` | Landing page. **Marketing URL** in App Store Connect, **Website** in Google Play. |
| `support.html` | **Support URL** in App Store Connect. |
| `privacy.html` | **Privacy Policy URL** in both stores and in the AdMob consent message. |
| `ru/` | Russian versions of the landing page, the policy and the support page (for RuStore). Translations of the English pages: change both together. The English policy prevails. |
| `app-ads.txt` | Authorised ad sellers (Google AdMob and Unity Ads). Must stay at the root of the domain. |
| `CNAME` | The custom domain for GitHub Pages. |
| `img/` | Screenshots taken from the game, the icon, the social card. |

## Publishing

1. Create a repository on GitHub and push this folder to its `master` branch.
2. Repository Settings > Pages > Source: "Deploy from a branch", branch `master`, folder `/ (root)`.
3. Settings > Pages > Custom domain: `dualdungeon.debukong.space`, then tick "Enforce HTTPS" once the certificate is issued.
4. At the domain registrar, point the domain at GitHub Pages:
   - `CNAME` record: name `dualdungeon`, value `denimoli.github.io.`

## Keeping it true

- `privacy.html` describes what the game does today: local save, rewarded ads by AdMob and Unity Ads,
  no tracking prompt, non-personalised ads, the consent form in Europe. Change it when the game changes (analytics, accounts,
  cloud save, another ad network), and move the effective date.
- `app-ads.txt`: copy the current list from the Unity dashboard (Monetization > app-ads.txt) and the AdMob line
  (Apps > app-ads.txt) whenever either changes.
- The store buttons on the landing page are plain text. When the game is live, link them to the store pages.
