---
title: "Windows PC running slow? 7 safe fixes that actually help"
description: "Laptop or desktop lagging on Windows 10 or 11? Trim startup apps, free up storage, check Task Manager and update safely without third-party cleaner tools."
category: "Windows and PC"
pubDate: 2026-12-25
updatedDate: 2026-12-26
tags: ["windows", "slow pc", "laptop", "lag", "startup", "performance", "task manager"]
platform: "Windows 10 and Windows 11"
featured: false
sources:
  - label: "Microsoft Support — Tips to improve PC performance in Windows"
    url: "https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows"
summary: "Most Windows slowdowns come from too many startup programs, a nearly full system drive, pending updates, or a single runaway background app. Restart first, disable unneeded startup apps in Task Manager, free up disk space with Storage Sense, and check for Windows updates before considering a reset."
---
## Why a Windows PC gradually slows down

- **Startup apps pile up:** Every installed utility (chat apps, launchers, updaters) often registers itself to launch at sign-in and stay resident in RAM.
- **Low free disk space:** Windows needs free space on the system drive (`C:`) for virtual memory and updates; performance drops sharply when a drive is nearly full.
- **Browser tabs and background permissions:** Dozens of open tabs and background apps quietly consume RAM and CPU cycles.
- **Pending system or driver updates:** Background update downloads or outdated graphics/chipset drivers can trigger high disk or CPU usage.

## Step 1: Restart properly (don’t just shut down)

With Fast Startup enabled, choosing **Shut down** saves part of the Windows kernel state to disk instead of clearing it.

1. Save your open files and close active apps.
2. Open **Start → Power → Restart**.
3. Wait for the PC to boot back to the desktop and test responsiveness for a minute before opening heavy apps.

## Step 2: Spot what is using CPU, memory or disk

1. Press **Ctrl + Shift + Esc** to open **Task Manager**.
2. On the **Processes** tab, click the **CPU**, **Memory**, or **Disk** column header to sort from highest to lowest.
3. Close any non-essential app using unusually high resources by selecting it and clicking **End task**.

<div class="warning">

**Warning:** Only end user apps you recognize (such as a browser, game launcher, or media player). Ending Windows system processes can cause instability until you restart.

</div>

## Step 3: Disable unnecessary startup apps

Cutting startup clutter is one of the fastest, safest ways to speed up boot times and free RAM.

1. Press **Ctrl + Shift + Esc** to open **Task Manager**.
2. Select **Startup apps** from the left-hand menu (or the **Startup** tab on Windows 10).
3. Look at the **Startup impact** column for apps you don’t need immediately at boot (such as chat tools, cloud launchers, or media utilities).
4. Right-click each unneeded app and choose **Disable**. You can still open those apps normally whenever you want.

## Step 4: Free up disk space with Storage Sense

1. Open **Settings → System → Storage**.
2. Select **Temporary files** and review safe categories such as *Delivery Optimization Files*, *Temporary Internet Files*, and *Recycle Bin*.
3. Click **Remove files** to clear selected items.
4. Turn on **Storage Sense** so Windows clears temporary clutter automatically going forward.
5. Uninstall large programs you no longer use via **Settings → Apps → Installed apps**.

## Step 5: Limit background app permissions

1. Open **Settings → Apps → Installed apps** (on Windows 10: **Settings → Privacy → Background apps**).
2. Click the three-dot menu (**…**) next to a heavy app you rarely need running silently and choose **Advanced options**.
3. Under **Background app permissions**, set **Let this app run in the background** to **Never** or **Power optimized**.

## Step 6: Install Windows updates and run a security scan

1. Open **Settings → Windows Update** and select **Check for updates**.
2. Install pending quality and driver updates, then restart when prompted.
3. Open **Windows Security → Virus & threat protection → Quick scan** to rule out unwanted software consuming CPU or disk resources.

## Step 7: Check Power mode on laptops

If your laptop feels sluggish while plugged in, Windows may be throttling performance to save power.

1. Open **Settings → System → Power & battery** (Windows 11) or **Power & sleep** (Windows 10).
2. Change **Power mode** to **Balanced** or **Best performance** while plugged in.

## FAQ

### Do I need a third-party “PC cleaner” or registry optimizer?
No. Built-in tools (Task Manager, Storage Sense, and Windows Security) cover startup control, temporary file cleanup, and malware scanning without adding background bloat or risky registry edits.

### When is hardware the real bottleneck?
If Task Manager consistently shows **Memory** above 85% with just a browser open, or **Disk** stuck at 100% on an older mechanical hard drive (HDD), upgrading RAM or moving to an SSD delivers a much bigger improvement than software tweaks alone.
