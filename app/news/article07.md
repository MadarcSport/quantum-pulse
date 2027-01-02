---
category: educational
thumbnailImageUrl: "/news/post-quantum-cover.webp"
thumbnailImageAlt: "Concept illustration of glowing fiber-optic cables leading through a data center toward a gold quantum cryostat"
heroImageUrl: "/news/post-quantum-cover.webp"
heroImageAlt: "Concept illustration of glowing fiber-optic cables leading through a data center toward a gold quantum cryostat"
inlineImageUrl: "/news/post-quantum-hybrid.webp"
inlineImageAlt: "Blue and amber light paths converge at one connector, illustrating hybrid key exchange"
---

Why the Internet Is Preparing for Quantum Computers Now
December 10, 2026 |

A medical record sent over an encrypted connection today may still be sensitive a decade from now. If someone records that traffic and saves it, a future quantum computer powerful enough to break the connection’s key exchange could make the record readable. That possibility is already changing how browsers protect web traffic. On December 3, Mozilla said it was accelerating Firefox’s transition to post-quantum cryptography.

## Why Data Sent Today Is Already Part of the Problem

When you open an HTTPS site, your browser and the server first establish a shared secret. They use it to derive the keys that encrypt the data they exchange. A sufficiently powerful quantum computer could break widely used public-key methods for establishing that secret. An attacker could then use a recording of the original connection to recover the keys and read the traffic. Security researchers call this “harvest now, decrypt later.”

Today’s quantum computers are too small and error-prone to do this at the scale required. The urgency comes from how long information stays sensitive. A hospital or government agency may need to protect records for decades, and a future software update cannot change how a connection was encrypted years earlier.

## What Changes When You Open a Website

In 2024, NIST finalized its first three post-quantum cryptography standards. One, called ML-KEM, helps two systems establish a shared secret. The other two cover digital signatures, which help verify who signed a message or software update and whether it was altered. All three run on ordinary computers.

Firefox already offers a hybrid key exchange that combines ML-KEM with an established method called X25519. When the server supports and selects that option, the browser and server use both methods to establish the connection. The page looks the same. The change happens in the brief exchange before it loads, which also explains why browser updates alone can only take the rollout so far. The sites and services on the other end need to support the new method too.

## The Bottom Line

The internet’s deadline depends on how long today’s data needs to stay private and how long it takes to upgrade the systems that carry it. For information that must stay confidential for decades, the connections worth upgrading are already in use.

Reporting draws on NIST’s post-quantum cryptography standards and Mozilla’s December 3 announcement about its Firefox rollout.
