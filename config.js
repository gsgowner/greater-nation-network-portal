/*
  GNRN PORTAL CONFIGURATION
  Edit links and public contact details here.
  Never put passwords, bot tokens, service-role keys, or private staff data in this file.
*/
window.GNRN_CONFIG = {
  brand: {
    name: "Greater Nation Roleplay Network",
    tagline: "ONE NETWORK. THREE COMMUNITIES. ONE STANDARD."
  },
  discordInvite: "", // Add the official GNRN Discord invite URL
  partnershipUrl: "", // Add a public partnership application or Discord ticket URL
  communities: {
    rivercity: {
      name: "Rivercity Roleplay Community",
      description: "One of the three official GNRN communities.",
      discord: "", // Add official invite URL
      roblox: ""   // Add official Roblox community/game URL
    },
    georgia: {
      name: "Great State of Georgia",
      description: "An official GNRN community operating under the shared network standard.",
      discord: "",
      roblox: ""
    },
    california: {
      name: "Central California Roleplay",
      description: "An official GNRN community connected through the Greater Nation network.",
      discord: "",
      roblox: ""
    }
  },
  supabase: {
    url: "",       // Supabase Project URL
    anonKey: ""    // Supabase publishable/anon key ONLY. Never use service_role here.
  }
};
