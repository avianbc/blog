---
title: "Your Browser Session Is Programmatic Access"
date: 2026-06-05T12:00:00-04:00
draft: true
categories:
  - Programming
tags:
  - Security
  - API
  - AI
---

A service account is the right way to automate a production system.

But refusing to issue one does not mean users cannot automate the system. It usually means they will automate it with their own browser session instead, which is worse in almost every way except paperwork.

That is the uncomfortable part. If a user can do something in the web app, and the web app talks to backend APIs, then the user already has some form of programmatic access.

The question is not "can this user call the API?" They already are. The question is whether you want that automation to run through a supported identity with clear permissions and audit trails, or through someone's personal login because the official path was blocked. Congratulations, governance has entered its spreadsheet era.

## The browser is already an API client

Modern web apps are JavaScript clients calling JSON endpoints. Search pages call search endpoints. Export buttons call report endpoints. Admin screens call mutation endpoints.

Open DevTools and watch the network tab during normal usage. You will see the real contract between the frontend and the backend:

- REST endpoints
- GraphQL requests
- session cookies
- bearer tokens
- CSRF headers
- pagination parameters
- filters
- response models

None of this is secret. It is not even especially hidden. It is sitting in the browser, wearing a little trench coat labeled "implementation detail."

If a browser can call an endpoint, a script can often call the same endpoint. It may need cookies. It may need a CSRF token. It may need to copy a header or preserve a request sequence. That is friction. It is not a security model. It is a scavenger hunt with headers.

## AI lowers the cost

This used to require patience. You clicked through the app, copied requests, compared payloads, renamed fields, and slowly built a mental model of the backend. It was not hard, exactly. It was boring, which is often worse.

Now you can hand a pile of captured requests to Claude, ChatGPT, or whatever coding tool you are using this week and ask it to infer the API shape.

It will spot patterns in routes, IDs, filters, payloads, and error responses. It will generate a small client. It will get some details wrong, because production APIs are where tidy abstractions go to develop trust issues, but the feedback loop is short: run the command, see what failed, paste the failure back in, try again.

That changes the economics. Reverse engineering enough of a web app's API to automate a task has gone from "developer with a free afternoon" to "developer with a free lunch break."

## GraphQL makes the shape easier to find

GraphQL is not insecure by default. It is a good tool when it is designed and authorized properly.

It does, however, make discovery easier when teams treat obscurity as a control. If introspection is enabled, the API can describe its types, queries, mutations, fields, arguments, and relationships. The API hands over the map and politely labels the doors.

If introspection is disabled, the browser still sends GraphQL documents over the wire during normal usage. A user can collect those operations and rebuild the parts of the client they actually need.

The important part is boring and non-negotiable: authorize the operation and the object. Do not depend on users being unaware that a field or mutation exists.

Basically, if knowing the name of a field breaks your security model, the field name was not the problem.

## Personal account vs service account is not the real boundary

The common mistake is treating "personal account" as manual access and "service account" as programmatic access. That distinction is organizational. It is not technical.

A personal account can be automated. A service account can be abused manually. The real boundary is what the identity is allowed to do, how it is monitored, and how easy it is to revoke without collateral damage.

Service accounts still matter because they make automation explicit:

- ownership is clear
- permissions can be scoped to the job
- credentials can be rotated without breaking a person's login
- audit logs are easier to understand
- access can survive role changes and employee turnover

Refusing to create a service account does not prevent automation. It just encourages automation through a worse identity.

Now the job runs as Brad from Engineering instead of `inventory-sync-prod`. The audit log technically has a name in it, which is nice, but the name is lying about what is happening.

We fixed governance by making the evidence worse. Very enterprise.

## What actually helps

The fix is not pretending the frontend API surface is invisible. It is designing the backend as if every browser request can be inspected, replayed, and automated.

Practical controls look like this:

- authorize every operation server side
- authorize at the object level, not just the route level
- use scoped roles for real business workflows
- issue service accounts for legitimate automation
- log the actor, client, operation, target object, and outcome
- use short lived tokens where possible
- rotate credentials without drama
- rate limit expensive or bulk operations
- document official APIs so people do not have to reverse engineer the unofficial ones

The boring option is the good option. Give people a supported path. Make the safe thing easier than the weird thing. This is annoying because it requires process, and process is where good ideas go to fill out a PDF.

But if someone has a real business need and the only answer is "no," they may still solve the problem. Now you have a script running under a personal session, maintained by whoever inherited the folder named `final_final_really_final`.

## The caveat

This is not an argument for bypassing policy or scraping systems you are not allowed to access. Use your own account, stay inside your permissions, and do not turn a governance problem into a security incident because you wanted to win an architecture argument on a Tuesday.

The point is simpler than that:

If your web app uses APIs, your users can automate those APIs.

Design like that is true, because it is.
