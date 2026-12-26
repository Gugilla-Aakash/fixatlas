---
title: "Airtel Wi-Fi not working? Checks for Airtel Xstream Fiber and home Wi-Fi"
description: "Airtel Wi-Fi connected but pages won't load, or the router light is red? Isolate phone vs fiber, restart in order, and know when to raise a fault."
category: "Internet and Wi-Fi"
pubDate: 2026-12-26
updatedDate: 2026-12-26
tags: ["airtel", "wifi", "xstream fiber", "broadband", "router", "india", "no internet"]
platform: "Airtel Xstream Fiber and Airtel Wi-Fi (India)"
sources:
  - label: "Microsoft Support — Fix Wi-Fi connection issues in Windows"
    url: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"
  - label: "Airtel — Wi-Fi Connection for Home (official site)"
    url: "https://www.airtel.in/wifi/"
  - label: "Airtel Thanks app — Google Play listing (Broadband/Wi-Fi help in-app)"
    url: "https://play.google.com/store/apps/details?id=com.myairtelapp&hl=en_IN"
summary: "First isolate whether it's your device or the Airtel line: if mobile data works but Airtel Wi-Fi doesn't on any device, power-cycle the ONT/router in the right order and check the LOS/PON lights. A persistent red LOS light points to a fiber-line fault that only Airtel can fix — raise it from the Airtel Thanks app instead of factory-resetting."
---
## Step 1: Isolate — your device, or the Airtel connection?

1. Turn **mobile data on** and load a website. If mobile data works, your phone is fine.
2. Try a second device (another phone, TV, or laptop) on the same Airtel Wi-Fi. If every device fails, the problem is the Airtel connection or router — not one phone.
3. Note the router lights before touching anything: which lights are on, and is any light red or blinking? That pattern decides the next step.

If only one device is affected, skip the router steps and use [Wi-Fi not working on a Windows laptop](/guide/wifi-not-working-on-laptop/) or your phone's Wi-Fi settings instead.

## Step 2: Restart the ONT and router in the right order

1. Unplug power from both the ONT (the fiber modem box) and the Wi-Fi router, if they are separate units. Wait 30 seconds.
2. Plug the ONT back in first and wait until its **PON** light is solid (this can take 1–3 minutes).
3. Then plug in the router and wait until its internet/WAN light is solid.
4. Reconnect a device and load a website.

Restarting only the router while the ONT is still booting is a common reason the connection looks fixed for ten seconds, then drops again.

## Step 3: Check the cables you can safely check

1. Make sure the power adapters are the original ones for each box and firmly seated.
2. Check Ethernet cables between ONT and router are clicked in at both ends; reseat them once.
3. Look at the thin fiber cable: it should not be sharply bent, pinched in a door, or pulled tight. Don't try to repair a damaged fiber cable yourself — note it and raise a fault (Step 5).

<div class="warning">

**Warning:** do not factory-reset the router unless Airtel support asks you to. A reset erases the broadband/Wi-Fi configuration Airtel set up (and your custom Wi-Fi name and password), and turning a complicated fault into a configuration problem makes the eventual fix slower.

</div>

## Step 4: Reconnect your device cleanly

1. On the affected device, **forget** the Airtel Wi-Fi network, then rejoin it with the password printed on the router label (unless you changed it).
2. Turn airplane mode on for 10 seconds and off.
3. If connected devices show "Connected, no Internet" even after the router restart, work through [Wi-Fi connected but no Internet](/guide/wifi-connected-no-internet/) — DNS and device-side IP problems survive a router restart.

## Step 5: Raise the fault with Airtel

If the **LOS light stays red/blinking**, the PON light never goes solid, or no device can get internet after the restart sequence, the fault is on the fiber line or Airtel's side:

1. Open the **Airtel Thanks app** → the **Broadband/Wi-Fi** section, and use its help/complaint flow for your connection — the app offers in-app help for broadband and Wi-Fi accounts.
2. Mention the light pattern from Step 1 (for example, "LOS red after ONT restart, PON off") — it tells the engineer whether to expect a fiber splice/line issue or a device swap.
3. Keep the router powered on until the visit if support asks you to check lights again; unplugging it can delay diagnosis.

## Honest limits

Airtel's exact router models, light layouts, and app menus vary by city and plan, and its help pages are largely behind the app. If a menu name differs on your screen, follow the Broadband/Wi-Fi help flow in the app rather than forcing the steps above word-for-word.
