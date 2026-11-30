# Lakmee Salon Ballia website

A static, mobile-first website: plain HTML and CSS, about 2 KB of JavaScript, self-hosted fonts and AVIF/WebP images. The build output is in `dist/`.

## Edit and rebuild

| What to change | File |
|---|---|
| Domain, phone, address, hours, reviews, prices | `tools/site.mjs` |
| Page text | `tools/pages/*.mjs` (home, services, bridal, gallery, offers, about/products/contact/404, blog) |
| Colours, fonts, layout | `tools/style.css` |
| Photos (file → SEO name and alt text) | `tools/images.json`, then `npm run media` |
| Share (OG) images | `tools/og.mjs`, then `node tools/og.mjs` |

```bash
npm install
npm run media      # only after adding or replacing photos (slow: about 4 minutes)
npm run build      # writes dist/ and checks title/description lengths and one H1 per page
npm run serve      # http://localhost:4321
node tools/shoot.mjs        # screenshots at 390 and 1440, plus overflow, broken image and broken link checks
node tools/lighthouse.mjs   # Lighthouse mobile scores for every page
```

**Before going live:** set `SITE_URL` in `tools/site.mjs` to your real domain and run `npm run build` again. The canonical tags, sitemap, schema and OG tags all use it.

## GitHub with GitHub Desktop (no Terminal needed)

1. Install GitHub Desktop from desktop.github.com and sign in.
2. Choose **File → Add Local Repository**, select this folder, then click **create a repository** and **Create Repository**. `.gitignore` already skips `node_modules`, `dist` and test output.
3. Click **Publish repository** and keep it **private**.
4. After each change: write a short summary, click **Commit to main**, then **Push origin**. Netlify redeploys automatically.

## Deploy from GitHub on Netlify (recommended)

Choose **Add new site → Import an existing project → GitHub**, then pick the repo. `netlify.toml` already sets the build command (`node tools/build.mjs`) and the publish folder (`dist`), so just click **Deploy**.

## Deploy free on Netlify (manual)

1. Go to app.netlify.com, choose **Add new site → Deploy manually**, and drag the `dist` folder onto the page. Your site is live at `something.netlify.app`.
2. Or connect a GitHub repo instead: set the build command to `npm run build` and the publish directory to `dist`.
3. Open **Domain management → Add a domain** and enter your domain (for example `lakmeesalonballia.com`).
4. At your domain registrar (GoDaddy, Hostinger and so on), point DNS as Netlify instructs: an `A` record for `@` to Netlify's load-balancer IP and a `CNAME` for `www` to your `*.netlify.app` name. Or switch the domain's nameservers to Netlify's.
5. HTTPS is issued automatically (Let's Encrypt) once DNS resolves. `dist/_headers` sets long cache times for images and fonts.

## Deploy free on Vercel

1. Install the CLI with `npm i -g vercel`, then run `vercel deploy dist --prod`. Or import the repo at vercel.com with output directory `dist`.
2. Open **Project → Settings → Domains → Add**, then add the `A` record (`76.76.21.21`) or the `CNAME` (`cname.vercel-dns.com`) at your registrar.
3. HTTPS is automatic. `dist/vercel.json` turns on clean URLs and cache headers.

## After launch (local SEO)

- **Google Search Console:** add the domain, verify it, and submit `https://YOURDOMAIN/sitemap.xml`.
- **Google Business Profile:** add the website URL. Keep the name, address and phone **exactly** as on the site.
- **Bing Webmaster Tools:** import from Search Console.
- Ask happy clients for Google reviews that mention the service and "Ballia"; reply to every review.
- Post offers to the Business Profile weekly; publish one new blog post a month.
