---
title: "I rewrote my Rails game in Rust and Svelte"
description: A quick update on Embershard, which has gone from Ruby on Rails to a Rust backend and a Svelte frontend, and why I'm staying put this time.
tags: [software-engineering]
---

Back in August I wrote about [swapping my own Go template for Ruby on Rails](/i-swapped-my-go-template-for-ruby-on-rails/) to build my game, Embershard. I finished that post by saying I was sticking with Rails.

So, about that. The game is now a Rust backend with a Svelte frontend, and all of the Rails code is gone.

Yes, I know. "Rewrite it in Rust" is a meme, and I have become the meme.

## Why bother

This isn't a Rails dunk. Rails is why the game exists.

But the game isn't free to run, and I want it to be free to play forever. That means growth can't mean paying for bigger servers. So I measured the little VM it runs on (2 vCPU, 4 GB), and it could hold roughly 250 active players before running out of CPU. I'm nowhere near that, but the game has been growing steadily.

I thought moving the websockets to AnyCable would be the fix, but the sockets weren't the bottleneck. It was mostly just Ruby rendering pages. Every time a player finished a fight or gathered something, Hotwire re-fetched a 160 KB game page.

I tried the same page in Rust, with the same queries and the same HTML, and on my laptop it used about 10x less CPU. And with a Svelte frontend, the server can send about 0.3 KB of facts instead of the whole page.

The other nudge was DHH's recent talks at Rails World. He left me wondering whether I should bother with Rails at all when I could just get Claude to help me write Rust.

Is it premature optimisation? Probably. But I'd rather do it now, while the player count is small and the players I have are forgiving, than at 250 players and under pressure.

## How it went

Claude estimated the port would take 65 to 100 working days. I lol'd, as the game itself was only a couple of months old. It went live about a week later, although my laptop was working non-stop for that week.

Claude did a great job of it. It started by turning the existing browser tests into Playwright tests and running them against the Rails app, so the Rust version had a bar to clear. Then it rebuilt the game one playable slice at a time: accounts, gathering, fighting, crafting, and so on.

The data didn't move at all. Rust just read the same SQLite file Rails was using, so if it all went wrong I could have put Rails straight back.

I kept Kamal from the Rails setup too, as I like how it deploys to my VM.

## Rails was good

Development was fast, and there were no compile times.

More than that, Rails is how I found out what the game is. It kept the code clean. MVC and plain old objects helped me work out what the concepts in the game actually were, and the Rust version copied a lot of that structure. I don't think I'd have ended up with something this tidy if I'd started in Rust.

Last time I said I find Ruby easier to read than Go, and that's still true. But as the game matured and I trusted Claude more, I read less of the code, so it stopped mattering. A lot of new content (monsters, items, zones) is added via YAML files anyway, which is a pattern from the Rails version that survived the rewrite.

## Rust is good, mostly

It's fast and it barely uses any resources, which was the whole point.

The downside is compile times. I didn't think I'd mind, but it does occasionally get annoying.

So why not Go, or even back to [Go Spark](/go-spark-a-go-and-sqlite-web-app-template/)? Go would have been a big step up from Ruby too, but Rust is generally a bit faster and lighter on memory, and I wanted every bit of performance I could get. I do miss Go's quick compile times though.

## Svelte is nice too

I don't have strong opinions on it though. It's the first time I've used it, having mostly used React in my career. I'm not reading or writing much of the code, as Claude does the heavy lifting, but it's easy enough to follow with React experience.

## Where I've landed

The rewrite is finished, and plenty of new features have been added in Rust and Svelte since. I don't think I'll switch again.

I realise I said that last time.

## The game

Embershard is a text-based fantasy MMO in the browser, with levelling, one world chat room, and a player-driven economy. It's playable at [embershard.com](https://embershard.com). Have a poke around and tell me what's broken.
