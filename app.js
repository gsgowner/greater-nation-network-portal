(() => {
  const cfg = window.GNRN_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  $("year").textContent = new Date().getFullYear();

  $("menuToggle").addEventListener("click", () => $("mainNav").classList.toggle("open"));
  document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => $("mainNav").classList.remove("open")));

  function setLink(el, url, label) {
    if (url && /^https:\/\/(?!.*YOUR_)/i.test(url)) {
      el.href = url; el.hidden = false; el.textContent = label;
    } else {
      el.hidden = true;
    }
  }
  document.querySelectorAll("[data-community]").forEach(link => link.addEventListener("click", () => {
    const item = cfg.communities?.[link.dataset.community];
    if (!item) return;
    $("communityTitle").textContent = item.name;
    $("communityDescription").textContent = item.description;
    setLink($("communityDiscord"), item.discord, "Open Discord ↗");
    setLink($("communityRoblox"), item.roblox, "Roblox ↗");
    $("communityHint").hidden = Boolean(item.discord || item.roblox);
  }));
  document.querySelectorAll(".discord-link").forEach(a => {
    if (cfg.discordInvite) { a.href = cfg.discordInvite; a.target = "_blank"; a.rel = "noopener"; }
    else a.addEventListener("click", e => { e.preventDefault(); showToast("Add your official Discord invite in config.js."); });
  });
  if (cfg.partnershipUrl) { $("partnershipLink").href = cfg.partnershipUrl; $("partnershipLink").target = "_blank"; $("partnershipLink").rel = "noopener"; }
  else $("partnershipLink").addEventListener("click", e => { e.preventDefault(); showToast("Add your partnership URL in config.js."); });

  function showToast(message) {
    const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  }

  const loginForm = $("loginForm");
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = $("loginMessage");
    const email = $("email").value.trim();
    const password = $("password").value;
    if (!cfg.supabase?.url || !cfg.supabase?.anonKey || !window.supabase?.createClient) {
      message.textContent = "Staff sign-in is not configured yet. Ask the portal administrator to finish the secure setup.";
      message.className = "form-message error";
      return;
    }
    message.textContent = "Signing in…";
    message.className = "form-message";
    try {
      const client = window.supabase.createClient(cfg.supabase.url, cfg.supabase.anonKey);
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      // Authentication succeeds, but this starter portal deliberately does not expose private records.
      // Build role-protected pages and database policies before enabling internal tools.
      await client.auth.signOut();
      message.textContent = "Your credentials were accepted. The private staff workspace is not enabled in this starter release. Contact the portal administrator.";
      message.className = "form-message success";
    } catch (err) {
      message.textContent = err.message || "Unable to sign in. Check your credentials or contact an administrator.";
      message.className = "form-message error";
    }
  });
})();
