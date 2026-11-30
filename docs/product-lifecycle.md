# Product lifecycle

How an idea becomes an Everyone product, and how it stays healthy. Every repo in github.com/everyonesradio should be at a known stage.

## Kinds

Not every repo is an equally mature product. The directory labels each one (`kind` in `src/data/products.ts`):

| Kind               | Meaning                          | Expectations                                      |
| ------------------ | -------------------------------- | ------------------------------------------------- |
| **Product**        | Actively maintained app          | Docs, maintainer, licence, issue triage, releases |
| **Experiment**     | Early concept or prototype       | Honest README, may break or be archived           |
| **Infrastructure** | APIs, libraries, SDKs, dev tools | Versioned, documented interface                   |
| **Community**      | Built with or by the community   | Credited to its makers; Everyone helps distribute |

## Stages

1. **Idea**: submitted (Discord, hackathon, artist brief) or spotted by the studio.
2. **Problem**: one paragraph on the artist use case. Who has the problem, what they do today, why it's bad.
3. **Prototype**: smallest thing that tests the idea. Usually an _experiment_.
4. **Feedback**: at least 3 artists use it for real. Write down what they said.
5. **Release**: launch to the community (launch post, Substack write-up, directory listing). Treat releases like singles: a name, a cover, a date.
6. **Open contribution**: CONTRIBUTING.md, good-first-issues, review policy.
7. **Stewardship**: named maintainer(s), licence confirmed, ownership recorded in the portfolio register. Decide: keep maintaining, spin out, hand over, or archive.

## Every product listing has

Name and icon · one-line tagline · description · kind · status · category tags · live URL · repo · docs · contributors · licence. (Docs, contributors and licence aren't shown on the site yet; add them as product pages land in Phase 01.)

## Every product repo has

- `README.md`: what it is, who it's for, how to run it, status.
- `LICENSE`: MIT unless there's a reason not to (decide org-wide; see decisions.md).
- `CONTRIBUTING.md`: link to the org-wide guide.
- `docs/`: decisions (ADRs) and roadmap for that product.
- Forward-looking: an API or tool interface describing what the product can do (see vision.md, Intelligence Layer).
