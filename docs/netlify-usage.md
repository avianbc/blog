# Netlify usage for this site

Check the team's **Usage & billing** before choosing an optimization. The plan is not recorded in this repo.

* [Credit-based Free](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/): 300 shared team credits per month. A published production deploy costs 15. Deploy Previews have no deploy charge, but traffic still counts. [Bandwidth and requests](https://www.netlify.com/changelog/2026-04-14-pricing-updates-april-2026/) cost 20 credits/GB and 2 credits/10,000 requests. [Projects pause together at the limit](https://docs.netlify.com/manage/accounts-and-billing/billing/resume-paused-projects/).
* [Legacy Free/Starter](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-legacy-plans/legacy-pricing-plans/): 300 build minutes and 100 GB/month. Free and Starter have different overage rules. Preview builds also consume build time.

[`netlify.toml`](../netlify.toml) builds both apps into one deploy. On credits, combining releases reduces deployment charges. On legacy plans, compare dashboard install/build times in the deploy log before introducing artifact caching. For local work, run Hugo or the dashboard dev server independently; use the integrated preview to verify a release.
