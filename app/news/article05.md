---
category: news
thumbnailImageUrl: "/news/helios-gpu-cover.webp"
thumbnailImageAlt: "Illustration of a trapped-ion vacuum chamber and laser optics in front of server racks"
heroImageUrl: "/news/helios-gpu-cover.webp"
heroImageAlt: "Illustration of a trapped-ion vacuum chamber and laser optics in front of server racks"
inlineImageUrl: "/news/helios-gpu-decoding.webp"
inlineImageAlt: "Illustration of measurement data flowing from trapped ions to a GPU and decoding decisions returning to the ion trap"
---

How Quantinuum Used a GPU to Correct Quantum Errors in Real Time
December 8, 2026 |

A quantum computer can detect signs of an error while it runs, but interpreting those signs takes time. If the next operation depends on the answer, the machine needs that answer before it can continue. On December 2, Quantinuum reported that its 98-qubit Helios trapped-ion processor completed a small fault-tolerant computation with an NVIDIA GPU interpreting error-check measurements as the circuit ran.

## Why the GPU Had to Keep Up

Quantum error correction spreads one unit of quantum information, called a logical qubit, across several physical qubits. The machine measures selected properties of the group to look for evidence of errors while preserving the information it’s trying to protect. A classical program called a decoder interprets those measurements and determines how to account for likely faults.

In the Helios experiment, the GPU sent decoding results back in time to guide the next operation. The circuit had seven such decision points, with the path through the circuit depending on the measurements. The experiment tested whether the quantum processor, decoder, and control system could work together under those timing constraints.

## Eight Logical Qubits in One Code Block

The researchers used Bring’s code to encode eight logical qubits in a block of 30 physical qubits. The full experiment also used additional qubits for error checks and a separate seven-qubit code that supplied quantum states needed for some of the operations. That distinction matters when comparing machines: the size of the block that stores the data is only part of the hardware cost.

The team demonstrated a universal set of logical operations, meaning that combinations of those operations can approximate arbitrary quantum computations in principle. In this experiment, the researchers exercised that toolkit on small test circuits. The paper describes how they combined two codes to support operations that Bring’s code alone could not implement in the same way.

## What to Watch as Systems Scale

Two questions now matter for larger machines. Can stronger codes lower the logical error rate across much longer computations? And can classical decoders keep up when many code blocks generate error-check measurements at once? A decoder that falls behind can force the quantum processor to wait, adding time during which its qubits are exposed to noise.

For readers following Quantinuum’s commercial roadmap, these are practical milestones to track alongside advertised qubit counts. A larger processor is more useful if its control system can keep the extra qubits working together through a long sequence of protected operations.

## The Bottom Line

Helios demonstrated a live feedback loop in which a GPU processed error-check data and helped guide a fault-tolerant quantum circuit. The next test is whether that loop can stay fast and reliable as researchers add more protected qubits and run longer circuits. The technical results are described in a preprint by Natalie C. Brown and colleagues, arXiv:2612.02257.
