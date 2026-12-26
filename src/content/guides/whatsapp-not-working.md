---
title: "WhatsApp not working? Messages not sending and WhatsApp Web fixes"
description: "WhatsApp won’t send messages or Web won’t link? Fix connection, app and battery settings step by step — safest checks first."
category: "WhatsApp"
pubDate: 2026-12-20
updatedDate: 2026-12-26
tags: ["whatsapp", "not working", "messages not sending", "whatsapp web", "internet", "connection"]
platform: "Android, iPhone and web"
featured: true
sources:
  - label: "WhatsApp Help Center — How to fix connection issues"
    url: "https://faq.whatsapp.com/852892549070029/"
  - label: "WhatsApp Help Center — About connecting to WhatsApp when your network isn't working"
    url: "https://faq.whatsapp.com/520504143274092/"
summary: "Most “WhatsApp not working” cases are a phone connection issue, an outdated app, or battery/data restrictions stopping WhatsApp running in the background. Confirm other apps load pages, update WhatsApp, then check battery optimisation and background-data settings. WhatsApp Web mirrors your phone — if the phone is offline or the app is restricted, the Web session drops too."
---
## Possible causes

- Your connection is down or very unstable (Wi-Fi shows “connected” with no usable Internet — see our [Wi-Fi guide](/guide/wifi-connected-no-internet/)).
- WhatsApp is out of date, or the phone operating system is.
- Android battery saver / “restricted battery” settings kill WhatsApp in the background, delaying or blocking messages.
- A VPN, private DNS or firewall interferes.
- On iPhone: Low Power Mode or Background App Refresh restrictions can delay sync; on the web, the QR-linked phone must be online.

## Fix WhatsApp on your phone

1. **Prove the connection.** Open a browser and load a normal website. Switch Wi-Fi ↔ mobile data once.
2. **Turn off VPN/proxy temporarily** and reopen WhatsApp.
3. **Update WhatsApp** from the Play Store/App Store, then restart the phone.
4. **Check Android battery settings** (**Settings → Apps → WhatsApp → Battery**): allow unrestricted/background activity, and exempt it from aggressive “sleeping app” lists if your maker has them. On iPhone, turn off **Low Power Mode** for a test and confirm **Settings → WhatsApp → Background App Refresh** is on.
5. **Clear cache (Android only).** **Settings → Apps → WhatsApp → Storage → Clear cache.** Don’t tap Clear data unless you have a current backup — it signs you out and removes local data.
6. **Confirm your number/account status.** If you can receive texts/calls but WhatsApp says your number isn’t registered, re-register carefully with the same number; don’t repeatedly request codes, which can trigger rate limits.

<div class="warning">

**Warning:** before reinstalling, confirm your chat backup exists (**WhatsApp → Settings → Chats → Chat backup**). Reinstalling without a backup can lose local chat history on some setups.

</div>

## Messages stuck with one tick — or none

- One tick = sent to WhatsApp’s servers; two ticks = delivered to the recipient’s phone; blue ticks = read (if enabled).
- Stuck at one tick usually means the *recipient* is offline, switched phones, or has blocked you — not necessarily your fault. If it’s one person only, check connection with a voice note or call to someone else before blaming your app.
- Messages queued behind a clock icon generally clear once a stable connection returns. Avoid force-stopping repeatedly; it can interrupt media uploads.

## WhatsApp Web won’t connect or keeps logging out

1. **The phone must be online.** WhatsApp Web is a companion view; if the phone is off, out of coverage or WhatsApp is battery-restricted, Web stalls.
2. **Re-link cleanly.** On the phone: **Settings → Linked devices → Log out of all devices**, then scan the QR code again at [web.whatsapp.com](https://web.whatsapp.com) with the latest browser version.
3. **On a shared/work computer,** clear the browser’s site data for web.whatsapp.com if it loops on the QR screen, and try a private/incognito window to rule out a broken extension.
4. **Keep the tab visible.** Browsers may freeze background tabs; if Web “disconnects” whenever you switch away, allow notifications/background activity for that tab in your browser settings.

## When it’s WhatsApp’s side, not yours

If calls work on other apps, the browser loads pages, and WhatsApp fails identically on Wi-Fi and data after an update and restart, wait and check [WhatsApp’s official channels](https://faq.whatsapp.com/) for a known outage. Avoid factory-reset advice from forums during an outage.
