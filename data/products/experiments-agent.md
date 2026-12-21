---
title: Experiments Agent
slug: experiments-agent
description: A conversational AI agent that lets marketers create, launch and conclude A/B tests in plain language. Took it from a hack week demo to general availability in about three months.
thumbnail: assets/img/products/experiments-agent.jpg
category: AI Agents
date: 2026-03-01T00:00:00.000Z
tags: [AI Agents, B2B SaaS, Marketing Technology, Experimentation, Senior Product Manager]

---
# Experiments Agent

## Context
Iterable is a B2C marketing platform that brands use to send email, push, SMS and in-app messages. I'm the Senior Product Manager for Experimentation & Attribution, the area that lets marketers A/B test their messages and measure what drove a result.

In late 2025 Iterable was building an AI assistant across the product, with specialized agents for different jobs. Experimentation didn't have one. I built the first version during the winter hack week in December 2025 with a team of four, then led it to general availability as PM, working with an engineering lead and a design lead.

---

## Problem
Experimentation is valuable and hard to do well. Running a good test asks a lot of a marketer at once:
- Knowing which type of test fits the goal: subject line, sender, content or send time
- Writing several strong variants, which takes time and ideas
- Choosing a winning metric and knowing when it's safe to call a result
- Moving between the campaign, the template editor and the experiment setup to get one test live

Most marketers aren't statisticians, and few have time to become one. Teams ran fewer tests than they wanted, sometimes picked winners too early, and often finished an experiment without a clear next step.

---

## Solution
The Experiments Agent lets a marketer run a test by describing it. "Create a subject line test for my spring promo" starts a guided setup. The agent names the experiment, proposes variants, helps pick the winning metric and asks a content agent to write the variant copy, all in one conversation. From there the same marketer can list and filter their experiments, open any one for details, launch it, end it or declare a winner.

V1 covered the email tests marketers run most: subject line, preheader, from name and sender, email body, whole email, and send time.

Key decisions included:
- Requiring approval before every critical action. Creating, launching, ending or deleting an experiment, adding variants and declaring a winner all need explicit confirmation, with a plain description of what will change. Declaring a winner stops the test and sends the winning version from then on, and it can't be undone, so the agent says that before it acts
- Keeping one conversation across several agents. Content generation already belonged to a separate agent, so instead of rebuilding it the Experiments Agent hands off to it and the user sees one continuous exchange
- Offering guidance where data was thin. The agent recommends test types and variant ideas from best practice, and we deliberately kept it from claiming data-driven recommendations it couldn't back up
- Cutting live results from V1. Monitoring live performance and explaining significance were in the original scope, but they depended on analytics capabilities that weren't ready. I cut them to ship a dependable V1, and the agent points users to the experiments dashboard for analysis
- Translating errors into plain language. When something fails, the agent explains what went wrong and what to try next

---

## Execution
The hack week version proved the idea in a week. The team had an agent creating and managing real experiments through chat, and a ten-minute demo that followed a marketer from an idea to a declared winner. Seeing that whole flow work in one conversation did the buy-in work for us, and the agent moved onto the roadmap for general availability.

Going from demo to GA meant turning a happy path into a product. I wrote the GA requirements as job stories for the primary persona, an email marketing manager, and scoped them against what the other agents in the assistant could support at the time. Most of the work after that was edge cases: a campaign with no template, a test type that doesn't fit the channel, a user who changes their mind halfway through a setup.

The agent reached general availability around March 2026 and was part of the AI assistant demos at Iterable's customer conference in April. I prepared the field enablement alongside it: a demo script, the data a demo environment needs, and a plain list of what the agent couldn't do yet so sellers wouldn't promise it.

---

## Results & Takeaways
The Experiments Agent went from a hack week demo to general availability in about three months and made experimentation available through conversation for the first time in the product. A marketer with no stats background can set up, launch and close a test without leaving the chat.

Feedback from real use after launch was the most useful input of the project. Single actions held up well. Long setups, where the agent chains several steps like creating the campaign, then the experiment, then each variant's copy, broke more often. That reshaped the roadmap: the next phase puts reliability first, then brings live results and winner explanations into the conversation.

Key takeaways:
- A hack week demo is the cheapest buy-in tool there is. A full user flow working end to end convinced people faster than any document
- With agents, a step that must happen has to be enforced by the system. A step that only lives in a prompt will get skipped some of the time
- Saying what the product can't do is part of the launch. A clear limitations list kept field expectations honest
- Cutting scope to ship a dependable V1 was the right call, and real usage told us exactly where to invest next
