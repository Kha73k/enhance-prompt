# enhance-prompt

A mod for Claude Code that adds an **✨ Enhance prompt** button in a row above the prompt box. Type a rough draft, press the button, and the draft is rewritten in place into a fuller prompt: the goal stated outright, vague references named from the conversation, and the details put in order, without inventing requirements. Nothing is sent until you press Enter, and an **Undo** button puts your original draft back.

Each press makes one small Sonnet call, counted in the session's usage, and sends the last six messages of the conversation along as context. The mod also registers a tool, `mcp__enhance-prompt__try`, that lets Claude run the same rewrite on a sample draft for testing. The rewriting instructions are the `SYSTEM` text at the top of `hooks/register.tsx`.

## Install

At the prompt of a terminal session:

```
/plugin install enhance-prompt --marketplace Kha73k/enhance-prompt
```

From a shell:

```
claude plugin install enhance-prompt --marketplace Kha73k/enhance-prompt
```

Answer `y` to add the marketplace, then pick a scope (user scope loads it in every session).

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `Kha73k/enhance-prompt`, then Add plugin.
