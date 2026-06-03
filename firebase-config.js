const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const LINE_CONFIG = {
  oaUrl: "https://line.me/R/ti/p/@ppannmai",
  notifyWebhookUrl: ""
};

const GOOGLE_SHEETS_CONFIG = {
  appsScriptWebhookUrl: ""
};

const BUSINESS_CONFIG = {
  officialName: "ป.พรรณไม้",
  phone: "081-234-5678",
  email: "contact@ppannmai.com",
  promptPayId: "0812345678",
  bankAccountName: "ป.พรรณไม้",
  bankAccountNumber: "000-0-00000-0",
  bankName: "ธนาคารตัวอย่าง"
};

window.PPANNMAI_CONFIG = {
  firebase: FIREBASE_CONFIG,
  line: LINE_CONFIG,
  googleSheets: GOOGLE_SHEETS_CONFIG,
  business: BUSINESS_CONFIG,
  useFirebase: Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId)
};
