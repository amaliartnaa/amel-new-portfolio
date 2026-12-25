---
title: Vibe Coding Is Fun, Until Something Breaks
date: 2026-12-01
category: Thoughts
tags: [Vibe Coding, AI, Coding]
cover: /images/blog/cover-vibe-coding.jpg
summary: AI can write the code for you now. I use it too, and I still think the basics are worth learning.
---

These days, you can describe an app in plain words and watch AI build it for you. People call this **vibe coding**. You say what you want, the AI writes the code, and you keep going as long as it looks right.

At first, it feels amazing. Then, some time later, it can look like this:

![A two-part meme. Day 1 of vibe coding is a man happily playing with a baby in a sunny field. Day 30 is the same scene in ruins, with zombies labeled bugs, no auth, tech debt, token limits, spaghetti code, and exposed API keys](/images/blog/vibe-coding-day-1-day-30.jpg)

Source: r/ProgrammerHumor on Reddit, via [Vibing with AI](https://vibingwithai.substack.com/p/why-vibe-coding-memes-are-becoming)

I am not here to tell you to stop. I use AI too, and this website was built with its help.

But there is one part I keep thinking about: what happens when something breaks, and you do not know where to look?

## It feels like taking a ride

Vibe coding is a bit like sitting in the back seat of a car. You say where you want to go, and someone else drives. You do not need to know how the engine works, and most of the time you arrive just fine.

The trouble starts when the driver takes a wrong turn. If you know the area a little, you notice it. If you do not, you only find out when you arrive at the wrong place.

The driver will not always ask if the trip makes sense, either. In this comic, someone puts a heavy rock in a self-driving car and tells it to go to Alaska. The car just goes:

![A comic where a person puts a rock as heavy as a small adult into a self-driving car, asks it to go to Anchorage, Alaska, and the car drives away with nobody inside](https://imgs.xkcd.com/comics/driving.png)

Source: ["Driving" by Randall Munroe, xkcd](https://xkcd.com/1559/), [CC BY-NC 2.5](https://xkcd.com/license.html)

AI can be like that too. It often does what I ask, even when what I ask is not a good idea.

## I learned the basics first

I learned basic coding in college. AI already existed back then, but it was not as smart as it is now, and there was no agentic AI, the kind that can work through a whole task by itself.

So I had to read code, get confused, and slowly understand it. I still use that today, even when AI writes most of the lines.

A small example comes from my note about [the like button on this website](/blog/how-i-made-a-like-button/). In the draft, the AI labeled the code as JavaScript. I looked at it and asked, "Isn't this TypeScript?" It was.

That mistake would not have broken anything. But the AI did not sound unsure about it, and I only caught it because I knew what I was looking at.

## When I do not understand the code

It happens to me too. Sometimes AI gives me code that works, but I do not fully understand it.

When that happens, I usually do this:

1. **I read the code in detail**, even if it takes a while.
2. **I find the parts I do not understand.**
3. **I ask the AI to explain them**: what the flow is, how it works, and so on.

So the same tool that writes the code can also be the one that teaches me. The difference is only in what I ask for.

## Typing it instead of pasting it

I also write code by hand, because it helps me understand it better. Honestly, sometimes I am just looking at an example and typing the same thing, haha.

But I still think that is better than copying and pasting it right away. When I paste, I can skip the whole thing without reading a single line. When I type, I have to go through it line by line, and that is usually when I start to wonder, "wait, what is this part for?"

## When "it works" is not enough

If you are making something small for fun, not understanding all of it is probably fine. The worst thing that can happen is that it stops working.

It is different when the work is critical. Imagine someone builds a website that needs strong security, like one that keeps people's personal data, but they have no idea what the code does.

From the front, everything looks finished. The page opens, the buttons work, and the login form is there. But a security problem does not always show itself on the screen. If you do not know that a back door exists, you will not think of checking it.

Sometimes the open door is something as ordinary as a form that asks for a name, like in this comic:

![A comic where a school calls a mother, because her son's unusual name made the school lose its student records](https://imgs.xkcd.com/comics/exploits_of_a_mom.png)

Source: ["Exploits of a Mom" by Randall Munroe, xkcd](https://xkcd.com/327/), [CC BY-NC 2.5](https://xkcd.com/license.html)

If you did not get the joke: the boy's name contains a command that deletes data. The school's system did not check what was typed into it, so it ran the command. This is a real kind of attack, called **SQL injection**.

And the people who get hurt are not only the ones who built it. They are also the ones who trusted it with their data.

## The part I am still struggling with

Here is something I have been uneasy about lately: I feel like I am starting to get addicted to agentic AI.

I am trying to use it less, little by little. But at the same time, we are also told to finish things quickly. So one side of me wants to slow down and understand, and the other side looks at the deadline and opens the AI again.

So this is me, trying not to look:

![A Kung Fu Panda meme titled: me trying to avoid ChatGPT while fixing the code. Shifu, labeled me, stands stiffly while Po, labeled ChatGPT, holds out a scroll labeled code](/images/blog/vibe-coding-avoid-chatgpt.jpg)

Source: [Instatus on TikTok](https://www.tiktok.com/@instatus.com/video/7311819089045982470)

I do not have a neat answer for this yet. It is just where I am right now.

## So, is it wrong?

I don't think so. It is okay to start with vibe coding, even without the basics, as long as you also want to learn on your own and do not leave everything to AI.

You do not need to know everything before you begin. Next time AI gives you something that works, try picking one part you do not understand and ask how it works. Then do it again the next time.

Let the AI drive if you like. Just learn to read the map.
