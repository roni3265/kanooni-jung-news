# Kanooni Jung News Network: website v2

Yeh ek **free** news-channel website hai:
- **Khabrein** `src/articles/` me markdown files hain; site unse HTML pages banati hai (Eleventy).
- **Admin panel** `https://aapki-site/admin/` par browser se khabar, photo aur video daal sakte hain (Decap CMS).
- **Hosting** Cloudflare Pages par hoti hai. GitHub me kuch bhi save hote hi site 1-2 minute me update ho jati hai.

## 1. Laptop par chalana (test)
```bash
npm install
npm start          # http://localhost:8080
```
Admin panel laptop par test karna ho to doosre terminal me `npm run cms` chalayein, phir `http://localhost:8080/admin/` kholen (login nahi maangega).

## 2. Live karna (ek baar ka setup, ~30 minute)

### Step A: GitHub par code daalein
1. github.com par free account banayein, **New repository** banayein (naam: `kanooni-jung-news`).
2. Is folder ka saara code us repo me upload/push karein.

### Step B: Cloudflare Pages
1. dash.cloudflare.com par free account banayein → **Workers & Pages → Create → Pages → Connect to Git**.
2. Apna repo chunein. Settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `_site`
   - **Environment variable:** `NODE_VERSION` = `20`
3. Deploy karein. Aapko `https://kuch-naam.pages.dev` jaisa link milega.

### Step C: Admin login chalu karna (GitHub OAuth)
1. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**
   - Homepage URL: `https://kuch-naam.pages.dev`
   - Authorization callback URL: `https://kuch-naam.pages.dev/api/callback`
2. Banne ke baad **Client ID** aur **Client Secret** (Generate) copy karein.
3. Cloudflare Pages → aapka project → **Settings → Variables and Secrets** me do cheezein jodein:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET` (isse *Secret* type rakhein)
4. Project ko ek baar **Redeploy** karein.

### Step D: 3 jagah apna naam daalein
| File | Kya badalna hai |
|---|---|
| `src/_data/site.json` → `url` | apni asli site ka link (`https://...`) |
| `src/admin/config.njk` → `repo:` | `aapka-github-naam/kanooni-jung-news` |
| `src/admin/config.njk` → `local_backend` | live hone ke baad is line ko hata dein |

Ab `https://aapki-site/admin/` kholen → **Login with GitHub**. Team ke baaki log ko GitHub repo me **Collaborator** bana dein; wahi login kar payenge.

## 3. Roz ka kaam
- **Admin → खबरें → New खबर:** shirshak, URL naam (English), shreni, photo, text bharein.
- Workflow: Reporter **Draft** banata hai → Editor **In Review → Ready** karta hai → **Publish** dabate hi site live.
- **Breaking / मुख्य खबर / ट्रेंडिंग** ke tick se homepage par jagah milti hai.
- **वीडियो:** YouTube link me `watch?v=` ke baad wala hissa (ID) daalein. Shorts ke liye "शॉर्ट वीडियो है" tick karein.
- **साइट सेटिंग:** Live TV ID, WhatsApp number, social links, vigyapan ki photo yahin se badalte hain.

## 4. Launch se pehle
1. `npm run clean-demo` chalayein: saari "नमूना" khabrein aur videos hat jayengi.
2. `site.json` me `"demo": false` aur `"adPlaceholders": false` karein.
3. About, Privacy, Terms, Correction pages me asli jaankari daalein. Privacy aur Terms **mashvida** hain, vakeel se jachwa lein.
4. Apna domain (jaise kanoonijung.in) Cloudflare Pages → **Custom domains** me jodein.
5. Google Search Console me `sitemap.xml` jama karein.

## 5. Naya section / state jodna
- `src/_data/categories.json` me ek line jodein. Menu, page aur admin dropdown sab apne aap ban jayenge.
- Navbar me dikhane ke liye `site.json` ke `nav` me jodein. Homepage par block ke liye `homeBlocks` me slug jodein.
- Naya state `src/_data/states.json` me.

## 6. Dhyan rakhein
- **Photo 300 KB se chhoti** rakhein (repo bhari na ho). Bade photo pehle TinyPNG/Squoosh se chhote karein.
- Free limits: Cloudflare Pages me 500 builds/mahina. Editorial workflow me har draft ek preview build bana sakta hai, isliye jab zaroorat ho tabhi draft banayein.
- **Poll, newsletter, user login** ke liye backend chahiye, abhi shamil nahi hain.
- Site me copy kiya hua text/photo (Aaj Tak ya kisi aur ka) mat daalein.

## Folder ka nakshaa
```
src/articles/     khabrein (.md)
src/videos/       video entries
src/_data/        site.json, categories.json, states.json
src/_includes/    page ke dhaanche (base, article, sidebar)
src/assets/       style.css, app.js, logo
src/admin/        CMS
functions/api/    GitHub login (Cloudflare)
```
