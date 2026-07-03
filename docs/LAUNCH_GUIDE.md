# Launch Guide — GitHub + Going Live

Plain-language walkthrough for getting the 10-site catering network onto GitHub and live on the web. No prior GitHub experience assumed.

**The mental model:** GitHub stores your *code*. A "host" takes that code and serves the actual *websites*. They're two steps. GitHub is step 1 either way — even Netlify/Cloudflare pull the code *from* your GitHub repo.

Your project lives at: `/Users/danielmonaghan/Catering Domain`
It's already a git repository with one commit. Nothing else has to be prepared.

---

## Phase 1 — Get the code onto GitHub

Pick **ONE** of the three paths below. They all end the same way: your code sitting in a GitHub repo.

### Path A — Let Codex do it (fastest if you use Codex)

Open Codex in the `Catering Domain` folder and paste this prompt:

```
I have a finished project at /Users/danielmonaghan/Catering Domain that is
already a git repo with one commit. I want to publish it to a NEW GitHub
repository under my account and push everything.

Please:
1. cd into "/Users/danielmonaghan/Catering Domain" and run `git status` and
   `git log --oneline` to confirm the repo is clean and committed. If there
   are any uncommitted changes (like a new docs file), stage and commit them
   with `git add -A && git commit -m "Add launch guide"`.
2. Check whether the GitHub CLI is installed: `gh --version`.
   - If it is NOT installed, install it with Homebrew: `brew install gh`
     (install Homebrew first if needed from https://brew.sh).
3. Authenticate me: run `gh auth login` and walk me through the browser
   login. Choose GitHub.com, HTTPS, and "Login with a web browser."
4. Create the repo and push in one step:
   `gh repo create catering-domain-network --public --source=. --remote=origin --push`
   (use --private instead of --public if I say I want it private)
5. Print the final repository URL so I can open it.

Do not put any secrets, tokens, or the CNAME contents anywhere public that
isn't already in the repo. Stop and ask me before doing anything destructive.
```

The one thing only you can do is the browser login in step 3 (Codex can't log into your GitHub for you). Everything else Codex handles.

### Path B — GitHub Desktop app (easiest if you'd rather click than type)

Best for non-developers. No command line at all.

1. Download **GitHub Desktop**: https://desktop.github.com → install → sign in with your GitHub account (opens Chrome to log in).
2. In GitHub Desktop: **File → Add Local Repository** → choose the folder
   `/Users/danielmonaghan/Catering Domain` → **Add Repository**.
   (It already has commits, so it'll recognize it instantly.)
3. Top of the window: click **Publish repository**.
   - Name: `catering-domain-network`
   - Untick "Keep this code private" if you want it public (recommended — there are no secrets, and public is simplest/free for hosting).
   - Click **Publish Repository**.
4. Done. Click **View on GitHub** to see it in Chrome.

### Path C — By hand in Chrome + Terminal

1. In Chrome, go to https://github.com and sign in.
2. Top-right **`+`** → **New repository**.
   - Repository name: `catering-domain-network`
   - Public or Private (Public recommended for free hosting; there are no secrets in this repo).
   - **Do NOT** check "Add a README" / .gitignore / license — the project already has them. An empty repo is what you want.
   - **Create repository**.
3. GitHub now shows a box titled *"…or push an existing repository from the command line."* Copy those lines. They look like:
   ```
   git remote add origin https://github.com/<your-username>/catering-domain-network.git
   git branch -M main
   git push -u origin main
   ```
4. Open Terminal, then run:
   ```
   cd "/Users/danielmonaghan/Catering Domain"
   ```
   then paste the three lines from step 3.
5. The first `git push` will ask you to authenticate. The simplest way:
   when prompted for a password, paste a **Personal Access Token** instead of
   your real password. Make one at: GitHub → Settings → Developer settings →
   Personal access tokens → **Tokens (classic)** → Generate new token →
   check the **`repo`** scope → Generate → copy it and use it as the password.
6. Refresh the repo page in Chrome — all your files are now there.

---

## Phase 2 — Launch the actual websites

Now the code is on GitHub. To get live sites, connect that repo to a host.

### GitHub Pages preview from this repo

If repo settings use **Pages → Source: GitHub Actions**, this repo's workflow deploys a preview automatically after every push to `main`.

Open the Actions tab, wait for **Deploy GitHub Pages Preview** to finish, then open:

```text
https://monaghanscuisine-cell.github.io/catering-domain-network/
```

That preview page links to all ten site builds. It is great for reviewing the work from GitHub. For real SEO/domain launch, use the Cloudflare Pages path below so each exact-match domain gets its own root deployment.

### The one thing to understand about "10 sites, 10 domains"

This one repo builds all 10 sites, each meant to have its **own domain**. How that maps to hosting:

- **GitHub Pages** serves **one domain per repository.** So pure GitHub Pages for all 10 domains would mean 10 separate repos — a lot to manage, and it only works cleanly once you own the domains (technical reason: the sites use root-level paths that break on a `username.github.io/repo/` sub-URL, but work fine on a real domain).
- **Cloudflare Pages or Netlify** can create **10 separate sites from this ONE GitHub repo**, each with its own settings and domain, and each gets a free live URL *immediately* — before you buy any domain. This is the recommended path and matches how the project was built.

You're still "using GitHub" either way — these hosts deploy *from* your GitHub repo and auto-redeploy every time you push.

### Recommended: Cloudflare Pages (free, one repo → 10 sites)

Do this once per site (10 times — but each takes ~2 minutes):

1. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → authorize GitHub → pick `catering-domain-network`.
2. In the build settings, enter:
   - **Framework preset:** None
   - **Build command:** `npm run build:site`
   - **Build output directory:** `dist`
   - **Environment variable:** add `SITE_ID` = the site's id (see table below).
     Also add `NODE_VERSION` = `20` if it complains about Node.
3. **Save and Deploy.** In ~1 minute you get a live URL like
   `catering-shasta-bbq.pages.dev`.
4. Repeat for the next site — same repo, just a different project name and a different `SITE_ID`.

The 10 site ids:

| SITE_ID | Intended domain |
| --- | --- |
| `mc-catering` | mccateringca.com |
| `catering-chico` | cateringchico.com |
| `chico-wedding` | chicoweddingcatering.com |
| `chico-taco` | chicotacocatering.com |
| `redding-wedding` | reddingweddingcatering.com |
| `redding-taco` | reddingtacocatering.com |
| `shasta-bbq` | shastacountybarbecuecatering.com |
| `redding-brazilian` | reddingbrazilianbarbecue.com |
| `shasta-event` | shastaeventcatering.com |
| `shasta-mobile-bar` | shastamobilebar.com |

(Netlify works the same way: New site → import from GitHub → same build command `npm run build:site`, publish directory `dist`, env var `SITE_ID`.)

**Tip:** Do just ONE site first (the hub, `mc-catering`). Confirm it looks right at its `.pages.dev` URL and that submitting the quote form works. Then batch out the other nine.

---

## Phase 3 — Buy the domains (later) and connect them

You do NOT need domains to see the sites live — the `.pages.dev` URLs work now. Buy domains when you're ready to make them official.

1. **Buy the domain.** Cloudflare Registrar (at-cost pricing, and it's already where your Pages sites live) is the smoothest, but Namecheap or Porkbun are fine too. Buy the exact-match names from the table above.
2. **Attach it to the matching site.** In Cloudflare Pages → your project → **Custom domains** → **Set up a custom domain** → type the domain (e.g. `mccateringca.com`). Cloudflare adds the DNS records automatically if the domain is registered with them.
3. **If the domain is registered elsewhere**, the host shows you the DNS record to add (usually a CNAME). Add it in that registrar's dashboard.
4. Wait for it to go live (minutes to a couple hours) and confirm `https://` works.
5. **After each domain is live**, submit its sitemap to Google:
   `https://<domain>/sitemap.xml` in Google Search Console. This is how the pages start showing up in search.

Each site already ships a `CNAME` file and `sitemap.xml` in its build, so the SEO plumbing is done — you're just pointing DNS.

---

## Lead routing reminder

Until you set it up, every quote form on every site opens the customer's email app pre-addressed to **monaghanscuisine@gmail.com**. When your backend (Google Apps Script / command center) is ready, set the `VITE_LEAD_ENDPOINT` environment variable in each host project and the forms will POST leads to it instead. See `docs/LEAD_PIPELINE.md`. No customer emails are ever auto-sent.

---

## Quick reference

| I want to… | Do this |
| --- | --- |
| Put code on GitHub via Codex | Paste the Phase 1 Path A prompt into Codex |
| Put code on GitHub by clicking | Phase 1 Path B (GitHub Desktop) |
| See a site live for free, today | Phase 2, Cloudflare Pages, one site |
| Launch all 10 | Repeat Phase 2 with each `SITE_ID` |
| Make a domain official | Phase 3 |
| Change where leads go | Set `VITE_LEAD_ENDPOINT` in the host |
