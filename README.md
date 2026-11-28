# Greater Nation Network Portal

A responsive, dark navy / electric blue public website starter for Greater Nation Roleplay Network.

## Included
- Responsive public homepage and navigation
- Three-community directory cards
- Staff Academy overview
- Leadership structure overview
- Statistics placeholders (no fabricated live counts)
- Recruitment, support, and partnerships sections
- Staff login interface wired to optional Supabase Auth configuration
- Supabase starter SQL schema with row-level security enabled
- Central `config.js` for community invite URLs and Supabase public credentials

## 1. Customize public links
Open `config.js` and add:
- `discordInvite`
- Each community's `discord` and `roblox` links
- `partnershipUrl`

Leave values blank until you have official links.

## 2. Preview locally
Open `index.html` in a browser. For best results, use VS Code Live Server or a local static server.

## 3. Publish with GitHub Pages
1. Upload the contents of this folder to the root of your GitHub repository (not the containing folder).
2. In GitHub, open Settings → Pages.
3. Under Build and deployment, select Deploy from a branch.
4. Choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish and open the URL it provides.

## 4. Important: secure staff login
The public site can be hosted on GitHub Pages. A secure login requires a Supabase project:
1. Create a project at https://supabase.com/.
2. In Project Settings → API, copy the Project URL and publishable/anon key.
3. Put those two public values into `config.js` under `supabase.url` and `supabase.anonKey`.
4. In Supabase Authentication settings, configure allowed redirect URLs for your GitHub Pages domain.
5. Create staff accounts using Supabase Auth (invite-only is recommended).
6. Run `supabase/schema.sql` in the Supabase SQL Editor.
7. Assign staff profiles using the Supabase dashboard or a trusted server-side admin process.

### Security limitations of this starter
- Never place a Supabase `service_role` key, Discord bot token, password, or other secret in `config.js` or any GitHub repository.
- GitHub Pages is static hosting. It cannot securely process privileged admin actions or protect private files by itself.
- The current login form verifies credentials through Supabase Auth, then signs out and displays a setup message. It does not yet expose private staff records or an internal dashboard.
- Do not add staff-only data, applications, performance records, or confidential documents to this public repository.
- Before enabling internal pages, implement server-side authorization and database Row Level Security policies for every private table. Never rely only on hiding buttons or checking roles in browser JavaScript.

## Brand
- Navy: `#101B35`
- Deep navy: `#0B1429`
- Electric blue: `#168BFF`
- Silver: `#B9C6D9`
- Tagline: ONE NETWORK. THREE COMMUNITIES. ONE STANDARD.

## Project structure
- `index.html` — page structure
- `styles.css` — responsive visual design
- `app.js` — navigation, directory, and login behavior
- `config.js` — editable public configuration
- `assets/favicon.svg` — site icon
- `supabase/schema.sql` — starter staff profile schema
