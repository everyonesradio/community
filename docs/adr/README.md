# Architecture Decision Records

Significant technical decisions get an ADR: a short file that says what we decided, why, and what we gave up. Product and brand calls go in `../decisions.md`; anything that shapes code, data, infrastructure or interfaces goes here.

- Name files `NNNN-short-title.md`, numbered in order. Never renumber.
- An ADR is never edited after it's accepted, only superseded by a new one that links back.
- Use [`template.md`](./template.md).

| #                                              | Title                                                    | Status   |
| ---------------------------------------------- | -------------------------------------------------------- | -------- |
| [0001](./0001-site-stack.md)                   | Site stack: Next.js, typed data files, Substack RSS      | Accepted |
| [0002](./0002-products-expose-capabilities.md) | Products expose their capabilities as APIs / agent tools | Proposed |
