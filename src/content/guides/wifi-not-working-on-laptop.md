---
title: "Wi-Fi not working on a Windows laptop? Adapter, driver and settings fixes"
description: "Laptop Wi-Fi shows connected but nothing loads, or Wi-Fi keeps vanishing? Check airplane mode and adapter switches, restart services, then update the driver safely."
category: "Internet and Wi-Fi"
pubDate: 2026-12-26
updatedDate: 2026-12-26
tags: ["wifi", "laptop", "windows", "adapter", "driver", "no internet"]
platform: "Windows laptops"
sources:
  - label: "Microsoft Support — Fix Wi-Fi connection issues in Windows"
    url: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"
  - label: "Microsoft Support — Analyze the wireless network report"
    url: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/analyze-the-wireless-network-report"
summary: "On a Windows laptop, isolate three layers in order: the physical toggles (Airplane mode key, Wi-Fi switch), the adapter in Device Manager (enabled? warning icon? driver current?), then IP/DNS state. Forget-and-rejoin and a full network reset are last resorts — a network reset removes saved networks and VPN adapters."
---
## Step 1: Check the physical toggles first

Phones reconnect automatically; laptops often fail here:

1. Make sure **Airplane mode** is off — check the quick-settings panel by clicking the network/volume/battery icons, and any Fn+F-key with an airplane symbol.
2. If your laptop has a physical Wi-Fi switch or a long-press Fn Wi-Fi key, confirm Wi-Fi is actually on.
3. Look at the taskbar Wi-Fi icon: a globe/no-connection icon means no network found; a Wi-Fi icon with "Connected, no Internet" means the router was reached but traffic stops there — see [Wi-Fi connected but no Internet](/guide/wifi-connected-no-internet/) for that branch.

## Step 2: Restart properly, then forget and rejoin

1. Restart the laptop (not just sleep/hibernate — sleep can preserve a stuck adapter state).
2. Settings → Network & internet → Wi-Fi → Manage known networks: **Forget** your network, toggle Wi-Fi off/on, then reconnect and re-enter the password.
3. Move within range of the router and retest. If the signal is one bar through walls, that — not Windows — is the problem.

## Step 3: Check the wireless adapter in Device Manager

1. Press **Windows key + X → Device Manager → Network adapters**.
2. Confirm your wireless adapter is listed and has no warning icon. If it is missing entirely, the laptop maker/driver package needs reinstalling (Step 4), not a network tweak.
3. Right-click the adapter → **Disable device**, wait a few seconds, then **Enable device**. This is a softer reset than uninstalling.
4. If the adapter shows as disabled in quick settings or Device Manager, enable it there instead of hunting the internet.

## Step 4: Update (or roll back) the Wi-Fi driver

Drivers break after Windows updates more often than Wi-Fi radios do:

1. In Device Manager, double-click the wireless adapter → **Driver** tab → check the driver date.
2. Try **Update driver** first. If problems began right after a recent Windows update, **Roll back driver** (when available) is often the better fix.
3. Prefer the driver from your laptop manufacturer's support page for your exact model over generic driver tools.

<div class="warning">

**Warning:** only uninstall the adapter ("Uninstall device" in Device Manager) if you already have the correct driver installer downloaded or another way online (phone hotspot/USB tethering). Uninstalling without a driver handy can leave the laptop with no Wi-Fi at all until you tether.

</div>

## Step 5: Renew the IP address and flush DNS

A stale address from another network produces "Connected, no Internet" on an otherwise healthy adapter:

1. Open **Command Prompt** (or Windows Terminal) as a normal user.
2. Run: `ipconfig /release` then `ipconfig /renew` then `ipconfig /flushdns`.
3. Disconnect and reconnect Wi-Fi, then load a website. Close the window when done.

## Step 6: Network reset — last, because it removes things

Settings → Network & internet → **Network reset** reinstalls network adapters and returns settings to defaults. It also removes saved Wi-Fi networks and VPN or virtual adapters, so reconnect to your VPN software afterwards.

<div class="warning">

**Warning:** before a network reset, note your Wi-Fi passwords and any VPN/profile setup you rely on. If you are on a work laptop, check with IT first — a reset can remove the corporate VPN profile.

</div>

## If only this laptop fails

When the phone on the same Wi-Fi works fine, the router is not the culprit. Microsoft's wireless network report (linked in sources) can show whether the laptop sees the access point, roams, or drops associations — useful evidence if it still fails after Steps 1–5 and you need to contact the laptop or router maker. For a home connection failing on *every* device (including Airtel lines in India), start with [Airtel Wi-Fi not working](/guide/airtel-wifi-not-working/).
