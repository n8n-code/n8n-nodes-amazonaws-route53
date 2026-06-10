# @n8n-dev/n8n-nodes-amazonaws-route53

![amazonaws-route53 Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-route53.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-route53)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-route53 API integrations by hand.**

Every time you connect n8n to amazonaws-route53, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-route53 took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-route53
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-route53`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-route53 API** → paste your API key
3. Drag the **amazonaws-route53** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (70 operations)</summary>

- Post Activate Key Signing Key
- Post Associate VPC With Hosted Zone
- Post Change Cidr Collection
- Delete Cidr Collection
- Get List Cidr Locations
- Post Change Resource Record Sets
- Post Change Tags For Resource
- Get List Tags For Resource
- Post Create Cidr Collection
- Get List Cidr Collections
- Post Create Health Check
- Get List Health Checks
- Post Create Hosted Zone
- Get List Hosted Zones
- Post Create Key Signing Key
- Post Create Query Logging Config
- Get List Query Logging Configs
- Post Create Reusable Delegation Set
- Get List Reusable Delegation Sets
- Post Create Traffic Policy
- Post Create Traffic Policy Instance
- Post Create Traffic Policy Version
- Post Create VPC Association Authorization
- Get List VPC Association Authorizations
- Post Deactivate Key Signing Key
- Delete Health Check
- Get Health Check
- Post Update Health Check
- Delete Hosted Zone
- Get Hosted Zone
- Post Update Hosted Zone Comment
- Delete Key Signing Key
- Delete Query Logging Config
- Get Query Logging Config
- Delete Reusable Delegation Set
- Get Reusable Delegation Set
- Delete Traffic Policy
- Get Traffic Policy
- Post Update Traffic Policy Comment
- Delete Traffic Policy Instance
- Get Traffic Policy Instance
- Post Update Traffic Policy Instance
- Post Delete VPC Association Authorization
- Post Disable Hosted Zone DNSSEC
- Post Disassociate VPC From Hosted Zone
- Post Enable Hosted Zone DNSSEC
- Get Account Limit
- Get Change
- Get Checker Ip Ranges
- Get DNSSEC
- Get Geo Location
- Get Health Check Count
- Get Health Check Last Failure Reason
- Get Health Check Status
- Get Hosted Zone Count
- Get Hosted Zone Limit
- Get Reusable Delegation Set Limit
- Get Traffic Policy Instance Count
- Get List Cidr Blocks
- Get List Geo Locations
- Get List Hosted Zones By Name
- Get List Hosted Zones By VPC
- Get List Resource Record Sets
- Post List Tags For Resources
- Get List Traffic Policies
- Get List Traffic Policy Instances
- Get List Traffic Policy Instances By Hosted Zone
- Get List Traffic Policy Instances By Policy
- Get List Traffic Policy Versions
- Get Test DNS Answer

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-route53 docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-route53 OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-route53** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-route53 API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
