---
title: "AI as Controller · Expedition 01 · Digital Atlas"
description: "A thousand actions, a sentence, and an experiment with Banana Wars. An inventure by Bogdan Vučković."
canonical: "https://bogdanvuckovic.com/atlas/expedition.html"
source: "https://bogdanvuckovic.com/atlas/expedition.html"
---

Expedition 01 / Under way

# AI as Controller

Give me a bucket of a thousand actions. How many can I reach with one sentence?

I’m interested in that split second between knowing what I want to do in a game and remembering which bloody button does it.

Imagine you’ve built a world where a player can do a thousand things. How many will they ever discover? Now let me talk to it. I tell an agent what I mean. It has to look inside that bucket, pick the right actions and hand them to the game.

That’s the idea. A thousand is the ambition. To find out where the translation breaks, I started much smaller.

[First test · Banana Wars ↓](https://bogdanvuckovic.com/atlas/expedition.html#banana)

01 / The mechanics

## Why Banana Wars?

Two gorillas, a hill and a turn to take. Small enough that I could follow the whole thing. A person gives their agent a strategy. The agent looks at the game, chooses a move through MCP and the game records what happened. You watch it in the browser.

I kept three matches. Pick one move and you can follow it all the way back to its entry in the log.

Banana Wars / Match record

**Match**

bw-d7864563b4db

**Action**

metis-84f4f7e1

**Outcome**

impact

There’s the move. Now tell me whether it was what the player meant. That’s a much harder question. I want both sides of that exchange on the table.

[Why Metis put a game move next to a card draw →](https://bogdanvuckovic.com/atlas/index.html#idea/trust?map=dice)

02 / One sentence at sea

I know where I want to go. I’ve left the island’s name out of the sentence. Will my agent put me on the right shore?

The example follows a route I chose. To test your agent, copy the sentence and give it to a WebMCP agent on this page.

The Atlas / Live chart

How the translation works

The map gives a connected agent eight destinations. The agent chooses one and calls `atlas_sail`. For the hidden price, I’d expect `aeo`. It can also call `atlas_zoom` and `atlas_sky`. The helm lets you make the same move by hand.

The log pairs the sentence on this page with the move the map received. It can’t see your conversation with the agent.

03 / The visual question

## Can I tell what the character understood?

Then I went down another rabbit hole. How do you actually make the characters? I’ve been collecting material in NotebookLM about the visual side of making games.

Here’s one thing I’d love to try. I tell a character to take me somewhere. Before it takes a step, it looks towards the place it thinks I meant. Half a second. Would I know it had misunderstood me in time to stop it?

That’s where I’d pick up the experiment next.

A way to evaluate the idea

## Četiri brata. Four Brothers.

Ask the same person to sell you an idea and tell you what’s wrong with it. Good luck. I’d split the job four ways. Here’s how I’d put this one through it.

- **Build the case.** What could a player do with words that would be painful with a menu?

- **Argue against it.** At what point do I feel like I’m watching someone else play?

- **Check the evidence.** Can we place the original instruction beside the move and the result?

- **Make the call.** What would be enough to convince us to build the next ten actions?

[Where the four roles came in →](https://bogdanvuckovic.com/atlas/index.html#idea/four-brothers?map=dice)

[Original page](https://bogdanvuckovic.com/atlas/expedition.html)
