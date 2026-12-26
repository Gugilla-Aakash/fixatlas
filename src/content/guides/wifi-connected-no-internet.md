---
title: "Wi-Fi connected but no Internet? How to fix it"
description: "Your device says Wi-Fi is connected, but pages won’t load? Restart the router properly, rejoin the network, and check DNS and laptop settings — in the right order."
category: "Internet and Wi-Fi"
pubDate: 2026-12-21
updatedDate: 2026-12-26
tags: ["wifi", "wi-fi", "no internet", "router", "laptop", "internet", "connection"]
platform: "Windows, macOS, Android and iPhone"
guideImage: "/images/wifi-no-internet.svg"
guideImageAlt: "Original diagram of a Wi-Fi signal from a router"
featured: true
sources:
  - label: "Microsoft Support — Fix Wi-Fi connection issues in Windows"
    url: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"
  - label: "Google Support — Connect to Wi-Fi networks on your Android device"
    url: "https://support.google.com/android/answer/9075847?hl=en"
summary: "“Connected, no Internet” means your device reached the router but traffic isn’t reaching the wider Internet — usually a router that needs a proper restart, a stale IP/DNS setting on the device, or a provider-side outage. Restart the modem/router correctly first, then forget and rejoin the network on the device."
---
## Understand the two different connections

- **Device ↔ router:** this works when you see the Wi-Fi name with full bars. It only proves the local radio link.
- **Router ↔ Internet provider:** this is the part that’s failing when pages stall. That’s why restarting the router (not just toggling airplane mode) fixes so many cases.

## Step 1: Restart modem and router properly

1. Unplug the modem/router from power (and the provider fibre/DSL line if it’s a separate modem).
2. Wait a full 60 seconds — this lets the provider session reset.
3. Plug the modem back in, wait until its “online” lights are steady, then power the router.
4. Wait 2–3 minutes, then reconnect a phone and load a web page.

## Step 2: Forget and rejoin the network on the device

- **Windows:** Settings → Network & Internet → Wi-Fi → Manage known networks → Forget, then reconnect and re-enter the password.
- **Android:** Settings → Network & Internet → Internet → tap the gear by the network → **Forget**, then rejoin.
- **iPhone:** Settings → Wi-Fi → ⓘ next to the network → **Forget This Network**, then rejoin.
- **macOS:** Settings → Wi-Fi → Advanced (… menu) → Forget this network, then rejoin.

## Step 3: Check it isn’t just one device

1. Try a second phone or laptop on the same Wi-Fi.
2. Try the same device on mobile data or a phone hotspot.
3. If a hotspot works but the router doesn’t, the router/provider is at fault — skip to Step 6. If everything on the router fails, check the provider’s outage/status page or app before factory-resetting anything.

## Step 4: Laptop-specific checks (Windows)

1. Turn Wi-Fi off/on, and toggle **Airplane mode** on then off.
2. In **Settings → Network & Internet → Advanced network settings**, run the network troubleshooter for your adapter.
3. Update or roll back the Wi-Fi driver in **Device Manager** if the fault started right after a driver update.
4. Set the adapter to obtain IP and DNS **automatically** (IPv4 settings). A stale manual DNS/IP is a classic “connected, no Internet” cause.
5. Temporarily disable VPN/antivirus web-filtering features for a test — candidate culprits that intercept traffic.

## Step 5: Phone-specific checks

- Disable **Private DNS** on Android temporarily (**Settings → Network & Internet → Private DNS → Automatic**) — a dead private-DNS server mimics “no Internet”.
- On iPhone, renew the lease: **Settings → Wi-Fi → ⓘ → Renew Lease**. Also test with iCloud Private Relay off if pages load in the browser but not in apps.
- Remove a misconfigured saved network and rejoin (Step 2).

## Step 6: Router checks, safely

1. Look at the modem/router lights: a red/amber “Internet/WAN” light usually means the provider line is down — contact the provider rather than resetting repeatedly.
2. In the router admin page (address printed on the router label), check the Internet/WAN status shows a public IP assigned. Reboot from the admin page if available.
3. Change the Wi-Fi channel/band only if devices keep dropping (prefer 5 GHz close-up, 2.4 GHz through walls). Don’t factory-reset the router until you’ve recorded ISP settings (PPPoE username, VLAN, etc.) — a reset can lock you out of connectivity entirely.

<div class="warning">

**Warning:** a router factory reset wipes your Wi-Fi name/password and provider settings. If you must reset, photograph the label and any existing settings first, and expect to reconnect every device afterwards.

</div>

## FAQ

### Pages load sometimes, then stall
That pattern points to an unstable WAN line, interference, or a router overheating/failing — reboot on a schedule as a temporary mitigation, improve router ventilation/placement, and report line instability to your provider with times it happens.

### “Connected” but apps work and browser doesn’t (or vice versa)
Check per-app VPN/firewall settings and private DNS (Step 5). A dead DNS server breaks browsers first because they resolve names; already-cached app connections may keep working briefly.
