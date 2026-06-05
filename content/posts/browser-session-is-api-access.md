---
title: "Your Browser Session Is API Access"
date: 2026-06-05T12:00:00-04:00
draft: true
categories:
  - Programming
tags:
  - Security
  - API
  - AI
---

DevOps would not give me a service account for programmatic access.

So I logged in through the browser and used my own session instead.

That sounds like a workaround. It is really a reminder that API specific service accounts are not the boundary people think they are anymore. If a user can perform an action in the browser, and the browser talks to APIs, then that user already has programmatic access to your backend.

You can refuse to hand out a token. You cannot make HTTP stop existing. Annoying, I know. Someone should file a ticket against the internet.

## The browser is already an API client

Modern web apps are not magic documents that happen to update themselves. They are JavaScript clients calling JSON endpoints.

Open DevTools. Click around. Watch the network tab.

You will see the real application:

- REST endpoints
- GraphQL requests
- bearer tokens
- session cookies
- CSRF headers
- request payloads
- response shapes

The UI is just the polite version of the client. The network tab is the honest version.

If the browser can call an endpoint, a script can probably call the same endpoint. Maybe it needs cookies. Maybe it needs a header. Maybe it needs a CSRF token pulled from the page. That may slow someone down, but it is not a security model. It is a scavenger hunt with better fonts.

## AI makes the scavenger hunt short

This used to require patience.

You would click through the app, copy requests, compare payloads, rename fields, and slowly build a mental model of the backend. It was not hard, but it was tedious.

Now you can feed the captured requests to Claude, ChatGPT, or whatever tool you are using this week and ask it to infer the API.

It will notice patterns.

It will find IDs.

It will map create, update, delete, search, pagination, sorting, filters, headers, and error formats.

It will write a client.

It will probably get a few things wrong, because production systems are where clean abstractions go to get weird. But the feedback loop is fast. Run the command, see the failure, paste the failure back in, try again.

That is the part that changed. Reverse engineering a web app's API went from "developer with a free afternoon" to "developer with a free lunch break."

## GraphQL makes this louder

GraphQL is especially fun here, in the same way a smoke alarm at 2 AM is fun.

If introspection is enabled, the user can ask the API what types, queries, mutations, fields, arguments, and relationships exist. The API will hand over the map.

If introspection is disabled, the browser still sends GraphQL documents over the wire. The user can collect those operations from the network tab and rebuild a useful client from the observed traffic.

GraphQL is not insecure by default. But it does make the shape of your application easier to discover if you treat obscurity as a control.

Basically, if your authorization model depends on users not knowing what fields exist, you do not have an authorization model. You have vibes.

## The account type is not the boundary

The mistake is thinking "personal account" means "manual access" and "service account" means "programmatic access."

That distinction is organizational. It is not technical.

A personal account can be automated.

A service account can be manually abused.

The real boundary is what the identity is allowed to do. The account type only changes how you manage ownership, rotation, audit trails, and lifecycle.

Service accounts still matter. They are useful because they make automation explicit:

- ownership is clear
- credentials can be rotated without breaking a person's login
- permissions can be scoped to the job
- audit logs are easier to understand
- access can survive employee turnover

Refusing to create one does not prevent automation. It just encourages automation through a worse identity.

Now your script runs as Brad from Engineering instead of `inventory-sync-prod`. Great. We fixed governance by making the audit log lie.

## What actually helps

Do not rely on hidden endpoints. Do not rely on "the UI does not expose that." Do not rely on users being too busy to inspect requests. AI removed a lot of the boredom from that process.

Instead:

- authorize every operation server side
- authorize at the object level, not just the route level
- assume every browser request can be replayed
- log meaningful actor, client, and request metadata
- use short lived tokens where possible
- rotate secrets without drama
- rate limit expensive operations
- make official APIs boring and well documented
- provide scoped service accounts for legitimate automation

The boring option is the good option. Give people a supported path. Make the safe thing easier than the weird thing.

Because if someone has a real business need, they will solve it. If the official answer is "no," the unofficial answer may be a cookie, a copied header, and a script named `final_final_really_final.ps1`.

## The caveat

This is not an argument for bypassing policy or scraping systems you are not allowed to access.

Use your own account. Stay inside your permissions. Do not exfiltrate data. Do not turn a governance problem into a security incident because you wanted to win an architecture argument on a Tuesday.

The point is simpler than that:

If your web app uses APIs, your users can automate those APIs.

Design like that is true, because it is.
