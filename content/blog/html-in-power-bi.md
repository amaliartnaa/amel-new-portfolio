---
title: I Tried HTML in Power BI, Then Went Back to Native Visuals
date: 2026-12-24
category: Learning
tags: [Power BI, HTML, Dashboard]
cover: /images/blog/cover-html-in-power-bi.jpg
wideCover: /images/blog/wide-html-in-power-bi.jpg
summary: I once built a whole dashboard with code, because I thought it was the best way. Then I had to edit it.
---

I no longer have the first version of this dashboard. I deleted it, and that probably tells you how the experiment ended.

## How it started

When I started my internship at TMMIN (Toyota Motor Manufacturing Indonesia), I had to build a dashboard in Power BI. Power BI is a tool that turns rows of data into charts and numbers that are easier to read.

I had used it only once, for a college class, so I was confused about where to begin.

My mentor suggested trying HTML, the code that web pages are made of. I had already used HTML in college, so this part felt familiar. Building a dashboard by writing code? I was excited, because I was sure I could do it easily.

I also had almost no other Power BI experience to compare it with, so I assumed it was the best way to do it.

## Two ways to make the same thing

In Power BI, you can make a chart or a card in two ways.

- **Native visuals** are the ready-made ones. You pick one, drop it on the page, and change it with buttons and sliders.
- **HTML** means you describe the look yourself, in code.

![Simple code on the left turns into a teal card that says Delay Share 3.6% on the right](/images/blog/html-power-bi-code-to-card.svg)

With HTML, you decide the colors, the corners, and the spacing yourself. It is easy to see why people like it.

I liked it too. When I saw my first HTML visual in Power BI, I was amazed by how it looked. So I did not start small. I built the whole dashboard that way, in one piece.

What I did not see yet was how hard it would be behind that nice look.

## Where it got tiring

Imagine keeping everything you own in one big box. Putting things in is easy. Then one day you need a single pen.

That was my dashboard. All of it lived in one long block of code. Before I could change one small thing, I had to search for where it was.

Here is a small example, made for this note. To make the Delay Share number bigger, you have to find the right line first. Many lines look almost the same.

![Long code with one highlighted line, which sets the size of the Delay Share number](/images/blog/html-power-bi-find-the-line.svg)

The longer I worked on it, the less it felt like the right fit. In the end, I moved to native visuals. I could click on something and adjust it right there, without writing code.

This is what that looks like in my [mining dashboard](/projects/mining-operations/), which I built with native visuals. Click the number (1), then change its font, size, or color in the panel (2).

![Power BI with the Delay Share number selected and the format panel open, showing font, size, and color options](/images/blog/power-bi-format-pane.webp)

## When I think each one fits

**Native visuals** fit most of a dashboard, especially when it will keep changing or when someone else may need to edit it.

**HTML** fits one small piece that the ready-made visuals cannot show the way you want.

## What I took from it

Honestly, I should have done more research first, lol. I was so excited to start that I rushed into it. Only later did I realize, oh, this way is not very effective in the long run, at least for me.

And why did I just go along with my mentor's suggestion without asking more? I still wonder about that myself, haha. It was not a bad suggestion. I just treated one option as the best answer, because I did not know the others yet.

Looking back, HTML was not the whole problem. Putting everything in one place was, and so was starting before I had compared my options.

Still, at least I learned something new from it: Power BI can actually use HTML.

So next time, I want to stay just as excited, but look around a little longer before I build.

---

## For the curious: the code behind a card

You can skip this part if you do not use Power BI. This is a simplified example made for this note, not code from my internship. A measure returns HTML as text, and a custom visual displays it.

```dax
Delay Card =
"<div style='padding:16px; border-radius:12px; color:white; background:#0f766e'>"
    & "<div>Delay Share</div>"
    & "<div style='font-size:32px'>" & FORMAT ( [Delay Share], "0.0%" ) & "</div>"
    & "</div>"
```
