---
title: How I Made a Like Button for My Website
date: 2026-12-25
category: Learning
tags: [Next.js, TypeScript, Redis]
cover: /images/blog/cover-like-button.jpg
summary: The like button on this website looks simple. Behind the small heart, there is a name tag, a guest list, and one polite little lie.
---

There is a small heart on this page, right under the title. There is another one at the end.

![The top of this note, with a ring around the like button next to the reading time and the views](/images/blog/like-button-on-page.webp)

If you click it, it turns pink and the number goes up by one.

![The button before the click shows an empty heart and 0. After the click, it shows a pink heart and 1](/images/blog/like-button-before-after.png)

That is all you see, and it takes less than a second. But for that one click to still be there tomorrow, a few things have to happen behind it.

## Why a heart needs a memory

Making a heart turn pink is the easy part. The harder question is: where does the like go?

A web page forgets things. When you refresh it, it starts again from the beginning. If the like lived only on the page, it would disappear with every refresh.

So the like has to be kept somewhere else. That place is a **database**, which you can imagine as a notebook that stays open even after everyone has left the room.

## The trip of one click

![A heart is clicked on a phone, a messenger carries it to a guest book, and the new total comes back](/images/blog/like-button-journey.svg)

1. **You click the heart.** Your browser sends a short message: "this visitor likes this page."
2. **The server checks it.** The server is the part of a website that visitors do not see. It makes sure the page really exists and the message makes sense.
3. **The database writes it down.** Then it counts the likes and sends the new total back to your screen.

## How it knows it is you

You never log in here, so the website does not know your name. Instead, your browser gets a random name tag on your first visit, something like `3f9a…c21e`. It says nothing about who you are. It only helps the website recognize the same browser later.

The database keeps those name tags in a list for each page, and the list has one rule: **the same name tag can appear only once.**

![Three different name tags are on the guest list. A name tag that is already on the list is not added again, so the total stays at three](/images/blog/like-button-guest-list.svg)

So the number next to the heart is not a counter that goes up with every click. It is the length of the list. Clicking the heart again takes your name tag off the list, and the number goes back down.

It is not perfect. If you open this page on another phone or in a private window, you get a new name tag, so you look like a new person. For a small personal website, I think that is fine.

## The polite little lie

Here is my favorite detail. When you click, the heart turns pink **before** the database has answered.

The page simply assumes it will work, because it almost always does. Waiting for the answer first would make the button feel slow.

And if something goes wrong? The heart goes back to how it was, and a short message says the like could not be saved.

## How I built it

It started with a simple wish: I wanted to see how many people read my project stories, and give them a fun button to press. I worked on it with an AI assistant, one small piece at a time.

**First, the name tag.** Before anything could be counted, the website needed a way to recognize a returning visitor without asking them to log in. So the first piece was a few lines that make a random name tag and keep it in the browser. If there is already one, it is used again.

```ts
let visitorId = localStorage.getItem('portfolio-visitor');

if (!visitorId) {
  visitorId = crypto.randomUUID();
  localStorage.setItem('portfolio-visitor', visitorId);
}
```

**Then, the heart itself.** This is where the polite little lie lives. The first line below turns the heart pink right away. Only after that does the message go out, and if it fails, the old numbers come back.

```ts
setStats({ ...stats, liked: true, likes: stats.likes + 1 });

try {
  setStats(await sendAction('like'));
} catch {
  setStats(stats); // put the old numbers back
}
```

**Next, someone to guard the door.** A message to the server does not have to come from my button. Anyone could write one by hand. So the server first checks if the page is real and if the name tag looks right, and turns the message away if not.

**After that, a place to keep the likes.** I created a small Redis database through Vercel, the service that runs this website, and connected the two with an address and a secret key. The key stays on the server, so visitors never see it.

Redis has something called a **set**, a list that refuses duplicates. That was exactly the guest list rule, already built in. Saving a like takes only three short commands:

```bash
SADD likes:this-page "3f9a…c21e"       # add the name tag, ignored if it is already there
SCARD likes:this-page                  # count the name tags
SISMEMBER likes:this-page "3f9a…c21e"  # is this visitor on the list?
```

**Last, the test.** I clicked the heart, refreshed the page, and checked if it was still pink. It was, and the views showed up too.

## What I took from it

A small thing on the screen can have a whole trip behind it. The heart took a few lines. Making it remember took everything else.

Now you know what happens, so you can try it on the heart below. Refresh the page after that, and see if it remembers you.
