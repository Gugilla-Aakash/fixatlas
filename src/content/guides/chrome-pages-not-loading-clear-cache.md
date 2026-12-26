---
title: "Chrome pages not loading or broken? How to fix it safely"
description: "Websites stuck loading, showing formatting errors or refusing to sign in on Chrome? Test Incognito, clear cache and cookies selectively, and check extensions."
category: "Browsers and Web"
pubDate: 2026-12-25
updatedDate: 2026-12-26
tags: ["chrome", "browser", "cache", "cookies", "websites not loading", "extensions"]
platform: "Windows, macOS, Android and iPhone"
featured: false
sources:
  - label: "Google Account Help — Clear cache & cookies in Chrome"
    url: "https://support.google.com/accounts/answer/32050?hl=en&co=GENIE.Platform%3DDesktop"
  - label: "Google Account Help — Clear cache & cookies on Android"
    url: "https://support.google.com/accounts/answer/32050?hl=en&co=GENIE.Platform%3DAndroid"
summary: "When a website fails to load, displays broken layouts, or loops on sign-in in Chrome, stale cached files, corrupted cookies, or a conflicting extension are usually to blame. Test the page in an Incognito window first, then clear cache and cookies before resetting browser settings."
---
## Why websites break or stall in Chrome

- **Stale cached files:** Chrome keeps local copies of scripts and stylesheets; if a site updates, an outdated cache can break buttons or layouts.
- **Corrupted site cookies:** Expired or conflicting cookies often cause endless login loops or “Bad Request” errors.
- **Browser extensions:** Ad blockers, privacy add-ons, or VPN extensions can block essential site scripts.
- **Outdated browser version:** Older Chrome builds may fail security checks or modern web features.

## Step 1: Test the website in an Incognito window

Opening an Incognito window temporarily ignores existing cookies and disables most extensions without deleting anything.

1. On desktop, press **Ctrl + Shift + N** (Windows/Linux) or **Cmd + Shift + N** (macOS). On mobile, tap **More (⋮) → New Incognito tab**.
2. Visit the problem website.
3. If it works normally in Incognito, the cause is almost certainly cached data, cookies, or an extension — proceed to Step 2.

## Step 2: Hard-reload the page first

Before clearing data across all sites, force Chrome to fetch fresh files for just that tab:

- **Windows / Linux:** Press **Ctrl + Shift + R**.
- **macOS:** Press **Cmd + Shift + R**.

## Step 3: Clear cache and cookies in Chrome

1. On desktop, open Chrome and select **More (⋮) → Delete browsing data** (or press **Ctrl + Shift + Delete**).
2. Choose a **Time range** (start with **Last 24 hours** or **Last 7 days**, or **All time** if the issue is persistent).
3. Check **Cached images and files** and **Cookies and other site data**.
4. Select **Delete data**, then restart Chrome and reload the site.
5. On Android, open Chrome → **More (⋮) → Delete browsing data → More options**, select cache and cookies, and tap **Delete data**.

<div class="warning">

**Warning:** Clearing cookies signs you out of most websites and resets site preferences. Make sure you know your login passwords (or have them saved in your password manager) before clearing cookies for *All time*.

</div>

## Step 4: Check extensions on desktop

1. Open `chrome://extensions` in the address bar.
2. Temporarily toggle off extensions (especially ad blockers, script blockers, or proxy/VPN add-ons).
3. Reload the broken page. If it works, turn extensions back on one by one to identify the culprit.

## Step 5: Update Chrome and check your connection

1. On desktop, open **More (⋮) → Help → About Google Chrome** to install any pending update and relaunch.
2. If *every* website fails to load in both Chrome and another browser, the issue is your network rather than Chrome — see [Wi-Fi connected but no Internet](/guide/wifi-connected-no-internet/).

## FAQ

### Will clearing Chrome cache delete my bookmarks or saved passwords?
No. Bookmarks, saved passwords, and autofill entries are stored separately and are not removed when you clear cached images/files and cookies.

### Why do websites feel slightly slower right after clearing cache?
That is normal for the first visit. Chrome has to re-download images and scripts once, after which pages return to normal speed.
