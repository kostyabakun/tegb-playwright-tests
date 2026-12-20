export const TEGB_CONFIG = {
  frontendUrl:
    process.env.TEGB_FRONTEND_URL ??
    "https://tegb-frontend-88542200c6db.herokuapp.com",
  backendUrl:
    process.env.TEGB_BACKEND_URL ??
    "https://tegb-backend-877a0b063d29.herokuapp.com",
  defaultAccountType: "checking",
  defaultInitialBalance: 10000,
} as const;

export const TEGB_TEXTS = {
  header: {
    appTitle: "TEG#B Dashboard",
    logoutButton: "Odhlásit se",
  },
  sidebar: {
    home: "Domů",
    accounts: "Účty",
    transactions: "Transakce",
    support: "Podpora",
  },
  profile: {
    title: "Detaily Profilu",
    editButton: "Upravit profil",
    cancelEditButton: "Zrušit úpravy",
    saveButton: "Uložit změny",
  },
  accounts: {
    title: "Účty",
    addAccountButton: "Přidat účet",
    numberHeading: "Číslo účtu",
    balanceHeading: "Zůstatek",
    typeHeading: "Typ účtu",
  },
  footer: "© 2026 Treducation gate s.r.o.",
} as const;
