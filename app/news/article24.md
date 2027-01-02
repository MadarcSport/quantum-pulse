---
category: news
thumbnailImageUrl: "/news/fermionic-simulation-cover.webp"
thumbnailImageAlt: "Editorial illustration of a quantum processor package on a laboratory workbench"
heroImageUrl: "/news/fermionic-simulation-cover.webp"
heroImageAlt: "Editorial illustration of a quantum processor package on a laboratory workbench"
inlineImageUrl: "/news/fermionic-simulation-inline.webp"
inlineImageAlt: "Conceptual illustration of a chain of sites with a small group of sites highlighted"
---

Can a quantum simulation run on fewer qubits if it runs longer?
December 29, 2026 |

A December 24 preprint proposes a way to fit certain particle simulations on smaller quantum computers. Marc Langer and colleagues use classical processing to identify which parts of a circuit need quantum hardware. For some calculations, the method can reduce the qubit requirement further by running the smaller circuits more times.

## Which Qubits Does the Simulation Need?

The study focuses on models of fermions, a class of particles that includes electrons. In the models the authors consider, much of the evolution follows rules that a conventional computer can track efficiently. An interaction confined to a small part of the system can make the full dynamics harder to calculate.

The authors first track how the influence of that interaction spreads through the circuit. This lets them leave out qubits it never reaches. They can also approximate the dynamics by leaving out qubits where the influence is weak, using a mathematical bound to keep the added error within a chosen limit.

## What the 202-Qubit Example Shows

In one numerical example, the researchers modeled an interaction on the two central qubits of a 202-qubit chain. They calculated how many qubits around the center would have to remain in the quantum circuit for several error tolerances. The number depends on how far the interaction spreads and how much approximation error the researcher is willing to accept.

The 202 qubits describe the original model used in the numerical study. The example illustrates how the authors estimate the size of the reduced circuit before running it on hardware.

## Where the Extra Runtime Comes From

For calculations that estimate a quantity such as the average value of a measured property, the team proposes a second method that removes more qubits. It combines measurements from repeated runs of narrower circuits to estimate the result. The number of runs needed for a given accuracy can grow exponentially with the number of additional qubits removed.

That trade-off gives teams another option when a circuit is too wide for the available processor. A hardware benchmark would need to count the total time for classical processing and repeated quantum measurements, and check the accuracy after including device noise.

## The Bottom Line

For simulations with the right structure, classical processing can shrink the part of the problem that needs a quantum computer. Further reductions may be worth the extra runs when qubit count is the main constraint and the sampling cost stays manageable.

Reporting draws on the December 24 preprint by Langer and colleagues, arXiv:2612.41324. Both images are AI-generated editorial illustrations.
