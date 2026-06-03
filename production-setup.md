# Production setup for ป.พรรณไม้

## 1. Update business settings

Edit `firebase-config.js`:

- `BUSINESS_CONFIG.phone`
- `BUSINESS_CONFIG.email`
- `BUSINESS_CONFIG.promptPayId`
- `BUSINESS_CONFIG.bankAccountName`
- `BUSINESS_CONFIG.bankAccountNumber`
- `BUSINESS_CONFIG.bankName`
- `LINE_CONFIG.oaUrl`

## 2. Connect Firebase

Create a Firebase project, then copy the web app config into `FIREBASE_CONFIG`.

Recommended Firebase services:

- Firebase Authentication for admin login
- Cloud Firestore for products and orders
- Firebase Hosting for deployment
- Firebase Storage if product image upload is needed

## 3. Connect order notifications

Edit `firebase-config.js`:

- Put a LINE webhook URL in `LINE_CONFIG.notifyWebhookUrl`
- Put a Google Apps Script webhook URL in `GOOGLE_SHEETS_CONFIG.appsScriptWebhookUrl`

The checkout page sends a `new_order` payload through `integration-system.js`.

## 4. Before publishing

- Replace placeholder bank account details.
- Replace social links with real shop links.
- Replace `ppannmai.example.com` Open Graph URLs with the real domain.
- Add real product photos and stock.
- Review `privacy-policy.html` and `terms.html` with the shop owner.
- Do not show `admin-login.html` in customer navigation.

## 5. Suggested Firestore collections

```text
products/{productId}
orders/{orderId}
admins/{uid}
```

Keep admin-only writes protected with Firebase Security Rules.
