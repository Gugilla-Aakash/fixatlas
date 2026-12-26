---
title: "Wi-Fi slow or keeps disconnecting? Step-by-step fixes"
description: "Internet drops every few minutes or crawls on Wi-Fi? Switch between 2.4 GHz and 5 GHz, check router placement, flush DNS and isolate device vs. ISP issues."
category: "Internet and Wi-Fi"
pubDate: 2026-12-25
updatedDate: 2026-12-26
tags: ["wifi", "slow internet", "disconnecting", "router", "5ghz", "dns", "windows"]
platform: "Windows, macOS, Android and iPhone"
featured: false
sources:
  - label: "Microsoft Support — Fix Wi-Fi connection issues in Windows"
    url: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"
  - label: "Google Support — Connect to Wi-Fi networks on your Android device"
    url: "https://support.google.com/android/answer/9075847?hl=en"
summary: "Intermittent Wi-Fi drops and slow speeds are usually caused by weak signal or band mismatch (5 GHz through thick walls), router overheating, network congestion, or stale IP/DNS state on one device. Test a second device, switch frequency bands, restart the router, and flush DNS on Windows if needed."
---
## First: Is it one device or the whole Wi-Fi?

- **One device drops while others stay fast:** Focus on that device’s Wi-Fi band, saved network profile, VPN, or network adapter.
- **Every phone and laptop slows down together:** The bottleneck is the router, interference, or your Internet service provider (ISP).

## Step 1: Switch between 2.4 GHz and 5 GHz bands

Many routers broadcast two bands (often shown as `NetworkName` and `NetworkName_5G`):

- **5 GHz** is faster close to the router with less interference, but weakens rapidly through concrete walls or floors.
- **2.4 GHz** reaches much farther through walls, though it can be slower in crowded apartment buildings.
- If your connection drops in a bedroom or distant room, try switching to the **2.4 GHz** band; if you are near the router and speeds are sluggish, switch to **5 GHz**.

## Step 2: Check router placement and power-cycle properly

1. Keep the router in an open, elevated spot — not inside a cabinet, behind a TV, or beside a microwave.
2. Unplug the modem and router power cables, wait **60 seconds**, plug the modem back in until lights stabilize, then plug in the router.
3. Wait 2–3 minutes and test speeds again.

## Step 3: Forget and reconnect to the Wi-Fi network

A corrupted saved profile or old router handshake can cause constant reconnect loops.

- **Windows:** Settings → Network & internet → Wi-Fi → Manage known networks → **Forget**, then reconnect.
- **Android / iPhone:** Tap the network’s settings icon → **Forget**, then enter the password again.

## Step 4: Flush DNS and reset the network stack on Windows

If only your Windows laptop drops or stalls, Microsoft recommends running these safe network commands:

1. Search for **Command Prompt**, right-click it, and select **Run as administrator**.
2. Run each command in order, pressing **Enter** after each:
   - `netsh winsock reset`
   - `netsh int ip reset`
   - `ipconfig /release`
   - `ipconfig /renew`
   - `ipconfig /flushdns`
3. Restart your PC when finished.

## Step 5: Pause heavy background uploads and test without VPN

1. Check if cloud backups (Google Photos, OneDrive, iCloud), game updates, or large uploads are saturating your upload bandwidth — maxed-out upload makes regular browsing feel broken.
2. Temporarily disconnect any VPN or custom DNS app to verify whether it is throttling or dropping packets.

## FAQ

### What if Wi-Fi says “Connected, no Internet” completely?
Follow our dedicated guide: [Wi-Fi connected but no Internet](/guide/wifi-connected-no-internet/).

### When should I call my Internet provider?
If an Ethernet-wired computer (or a phone standing right next to the router) still drops connection after a proper 60-second modem reboot, note the exact times of the dropouts and contact your ISP to test the line.
