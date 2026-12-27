---
title: Everyone Said Get the Pro. Is the MacBook Air M5 Enough?
date: 2026-12-14
category: Thoughts
tags: [MacBook Air, Tools, Developer]
cover: /images/blog/cover-macbook-air-m5.jpg
summary: The reviews told me to get the Pro. I got the Air instead, used it for two months, and then made it work hard to see if they were right.
---

This was my desk on October 19, a few minutes after I finished setting it up:

![A silver MacBook Air on a wooden desk on its first day, with a lake wallpaper on the screen](/images/blog/macbook-air-m5-first-day.webp)

It looks like a happy ending. But this was not the laptop I had planned to buy.

## The one I wanted first

I wanted a MacBook Pro with the M4 chip. The reviews from people who do the same kind of work as me kept saying the same thing: get the Pro, not the Air.

So I looked for one. And looked again. I just could not get it.

By then, the M5 was already out. The Pro version was still over my budget, but the Air was not. So I stopped chasing the Pro and bought the MacBook Air M5.

That left me with one question: if so many people say the Air is not enough for this kind of work, would it be enough for me?

## Wait, what is my work again?

This should be the easy part, haha. I build websites, and I also work with data and dashboards. I would love to call myself a software engineer, but honestly, I still feel like I have not earned that name yet.

So let me describe the work instead of the title. On a normal day, I write code, run a database, and sometimes open a whole Windows computer inside my Mac just to use one app.

That last part is what made me worry about the Air.

## Air or Pro: what is really different?

Here is something I wish I had understood earlier. The Air M5 and the basic 14-inch Pro M5 use **the same family of chip**. What you pay more for is mostly everything around it.

|                          | Air 13-inch, M5 | Pro 14-inch, M5 |
| ------------------------ | --------------- | --------------- |
| Fan                      | No              | Yes             |
| Smoothest screen         | 60 Hz           | 120 Hz          |
| Weight                   | 1.23 kg         | 1.55 kg         |
| Video playback, by Apple | Up to 18 hours  | Up to 24 hours  |

Source: [AppleInsider's comparison](https://appleinsider.com/articles/26/03/06/m5-13-inch-macbook-air-vs-m5-14-inch-macbook-pro----compared)

The fan is the big one. When a chip works hard, it gets hot. The Pro can blow the heat away. The Air can only wait for it to cool down, and if it gets too hot, it has to slow down.

Think of two people running at the same speed. One of them has a fan blowing on them. For a short run, you will not see a difference. For a marathon, you will.

So the real question is not "which one is faster?" It is "how long do I run?"

## The one I have

| Part    | Mine                                  |
| ------- | ------------------------------------- |
| Model   | MacBook Air, 13-inch                  |
| Chip    | Apple M5, 10-core CPU and 10-core GPU |
| Memory  | 24 GB                                 |
| Storage | 1 TB                                  |

## What I installed

**For building websites**

- **Visual Studio Code**, where I write almost everything
- **Node.js and pnpm**, to run Next.js
- **Go**, for backend work
- **PostgreSQL**, for databases
- **Git and GitHub CLI**, to save my work and publish it

**For working with data**

- **Docker**, to run SQL Server
- **VMware Fusion**, to run Windows 11
- **Power BI Desktop**, inside that Windows
- **Microsoft Excel**, of course

**For everything else**

- **Chrome and Edge**, to browse and to test websites
- **Claude and ChatGPT**, to ask questions and get help with code
- **Notion, Teams, Zoom, and Discord**, for notes and talking to people
- **Spotify**, the most important one

The data part looks a bit strange, because two of those tools do not exist for Mac. Power BI Desktop and SQL Server need another home, so my Mac carries both of them inside:

![A diagram of one Mac with two boxes inside. VMware Fusion runs Windows 11 with Power BI Desktop, and Docker runs a container with SQL Server](/images/blog/macbook-air-m5-inside.svg)

It is like asking one person to carry two other people, and still expecting them to walk normally.

## So I made it run

For two months, this laptop has never felt slow to me. But "it feels fine" is not very convincing, so I tested it.

I took a Next.js website and built it from zero, **ten times in a row, with no break**. Building is one of the heavier things I do, because it uses almost the whole chip.

I also did not make it easy. The Mac was on battery, not plugged in. Windows and SQL Server were still running, and it had not been restarted for 24 days.

If the heat was a problem, the later builds should take longer than the first one:

![A bar chart of ten builds. The first took 29.7 seconds and the last took 26.7 seconds, and every build was between 26.2 and 29.7 seconds](/images/blog/macbook-air-m5-ten-builds.svg)

They did not. The first build took 29.7 seconds, and the tenth took 26.7. It never slowed down.

To be fair, this was less than five minutes of hard work, not hours. But that is already more than what my normal day asks for. I build once, fix something, get confused, drink some water, and build again.

## What I like most

**The battery.** It lasts long enough that I do not think about the charger much. After 65 charge cycles, macOS still shows its maximum capacity at 100%.

**It is quiet.** No fan means no fan noise, even when it is working hard.

## What nobody should skip

It is not perfect. These are the things I would tell a friend before they buy one.

**It gets hot.** When the work is heavy, I can feel it on the body of the laptop. That is the price of having no fan. If you edit long videos or train models for hours, this is your marathon, and the Pro makes sense.

**Memory matters more than I thought.** Memory is like the top of your desk, and storage is the drawer. When the desk is full, the Mac starts putting things in the drawer, which is slower to reach.

When I checked, my 24 GB desk was full, and about 17 GB was already in the drawer. I did not notice it while working. With a smaller desk, I think I would. You also cannot add more memory later, so choose carefully at the start.

**Windows is a big guest.** My Windows folder alone takes about 100 GB. If you need Power BI Desktop too, think about that before you choose the storage.

## So, is it worth it?

For me, yes.

**The Air is enough if** you build websites, run a few databases, make dashboards, and carry your laptop around a lot.

**The Pro makes more sense if** your laptop works hard for hours without a break, or if you really want the smoother screen.

And if your budget only allows one upgrade, I would choose an Air with more memory before a Pro with less.

The people who told me to get the Pro were not wrong. They may just be running a marathon, while I am running to the kitchen and back.

So before you follow any review, including this one, write down what you actually open every day. Then buy the laptop for that list, not for someone else's.
