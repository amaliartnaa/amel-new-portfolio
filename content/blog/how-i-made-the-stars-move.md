---
title: How Do 35 Stars Turn Into Code, Then a Chart?
date: 2026-12-26
category: Learning
tags: [Animation, Canvas, TypeScript]
cover: /images/blog/cover-star-animation.jpg
wideCover: /images/blog/wide-star-animation.jpg
summary: Scroll down my home page and the stars start to move. There is no video behind it, only 35 dots that always know where to go next.
---

If you scroll down on [my home page](/), you will meet some stars. At first they are just scattered around. Keep scrolling, and they gather into a code symbol. Scroll a little more, and they become a chart.

![A recording of the home page. Scattered stars gather into a code symbol, scatter after a click, come back, and then become a chart](/images/blog/star-animation.mp4)

I chose those two shapes because they are the two things I do: building software and working with data.

What you see above is a recording, but on the home page there is no video at all. It is 35 dots, and each of them follows a few simple rules. Let me show you how it works.

## Rule 1: every star has three addresses

Think of a marching band on a field. The band does not carry a picture of the shape they are making. Each person only remembers their own spot: "first I stand here, then I move there."

My stars work the same way. Every star has three addresses:

1. A random place on the screen
2. Its place in the code symbol
3. Its place in the chart

![Three stars marked A, B, and C, shown in their place in the code symbol and in their new place in the chart](/images/blog/star-animation-same-stars.svg)

No star is added and no star disappears. This is why both shapes must have **exactly the same number of stars**. If the chart had 36, one spot would have nobody to fill it.

The addresses are not written one by one. The code only needs the corners of a line, and a small function places the stars evenly between them:

```ts
// The "<" shape: three corners, with 6 steps on each side
addPath(
  codeShape,
  [
    [-0.5, -0.5],
    [-1, 0],
    [-0.5, 0.5],
  ],
  6
);
```

The numbers go from around -1 to 1, not in pixels. The size is decided later, so the same shape fits a phone and a big monitor.

## Rule 2: your scroll is the remote control

Most animations run on time. This one runs on **how far you have scrolled**.

The page keeps checking one number. It is 0 when the star section is about to appear at the bottom of your screen, and 1 when you reach the end of it.

```ts
const box = section.getBoundingClientRect();
const progress = (window.innerHeight - box.top) / box.height;
```

That number decides everything:

| Progress     | What the stars do             |
| ------------ | ----------------------------- |
| 0 to 0.2     | Stay scattered                |
| 0.2 to 0.5   | Gather into the code symbol   |
| 0.5 to 0.66  | Hold still, so you can see it |
| 0.66 to 0.88 | Move into the chart           |

This is also why it works backwards. Scroll up, and the chart turns back into code. It needs nothing special. The number goes down, so the stars go back.

There is one more trick. While the stars move, the section stays in place on your screen, even though you are still scrolling. That is one line of CSS, called `position: sticky`.

## Rule 3: stars are pulled, not moved

I could put every star exactly where it should be. It would be correct, and it would also look stiff.

So each star is tied to its address with an invisible **rubber band**. The further away it is, the harder it gets pulled. Then there is some drag, like moving through water, so it slows down instead of bouncing forever.

```ts
const pull = (target - star.x) * 110;
const drag = Math.exp(-13 * seconds);

star.speed = (star.speed + pull * seconds) * drag;
star.x += star.speed * seconds;
```

These few lines are my favorite part, because they give the stars a bit of life. They arrive softly, not all at once.

They also gave me two more things almost for free. If you bring your mouse close, the stars move away. If you click, they scatter. In both cases I only give them a push, and the rubber band brings them home.

## The part where it felt broken

The first version had a problem. When I tried it, the page felt stuck.

Nothing was actually broken. The section was just too tall. It was 2.4 times the height of the screen, so I kept scrolling and scrolling while the page seemed to stay in the same place.

The fix was not clever at all. I made the section shorter, from 2.4 screens to 1.65, and adjusted the timing in the table above. That was it.

It taught me something, though. An animation can be smooth and still feel slow, if it makes people wait.

## Being nice to your device

Drawing stars again and again takes some work, so I added two limits:

- **It stops when you cannot see it.** Once the stars leave the screen, the drawing stops too.
- **It respects your settings.** Some people get dizzy from movement and turn on "reduce motion" on their device. For them, the stars do not move at all. They see the finished chart.

## All of it, in three rules

It is drawn on a **canvas**, which is an empty area where the browser lets you draw with code. There is no animation library doing the movement, only the rules above:

1. Every star knows its addresses.
2. The scroll decides which address to go to.
3. A rubber band takes it there.

## Try to break it

Now go back to [the home page](/) and scroll slowly. Stop when you see the code symbol, then click right in the middle of it.

They will run everywhere. Give them a second, and they will find their way back.
