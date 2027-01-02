---
category: news
thumbnailImageUrl: "/news/horizon-carbon-cover.webp"
thumbnailImageAlt: "Concept illustration of conventional code flowing into a quantum circuit"
heroImageUrl: "/news/horizon-carbon-cover.webp"
heroImageAlt: "Concept illustration of conventional code flowing into a quantum circuit"
inlineImageUrl: "/news/horizon-carbon-workstation.webp"
inlineImageAlt: "Illustration of a developer viewing source code beside a quantum circuit diagram"
---

Horizon Quantum Previews Carbon, a Tool for Turning Conventional Code Into Quantum Algorithms
December 14, 2026 |

Horizon Quantum (Nasdaq: HQ) previewed Carbon on December 9, showing how a program written in Python, Rust or another familiar language can serve as the starting point for a quantum algorithm. The demonstration at Q2B Chicago showed an approach that could let software teams explore quantum computing before learning to design a circuit gate by gate.

## How Carbon Goes From Source Code to a Quantum Program

Horizon demonstrated Carbon with input written in C, C++, Python, Rust and Fortran. Carbon uses that input to construct an algorithm and expresses the result in Beryllium, Horizon's own programming language. The company's Triple Alpha development environment can then compile Beryllium programs to run on quantum hardware.

Horizon calls the first step algorithm synthesis. The idea is to start with a program that expresses a computation and generate a different way to perform it. Horizon says Carbon is designed to find more efficient approaches using quantum or classical methods. It plans to make Carbon the highest-level entry point in Triple Alpha so developers can begin with languages they already use.

## Why Familiar Languages Matter

A software team investigating a quantum approach may already have a classical implementation and tests that describe the results it expects. Starting with that code could make it easier to try a new algorithm and compare its output with the existing implementation. How much work Carbon saves will depend on which programs it can handle and how much developers need to adapt their code or validate the result.

The workflow also gives Horizon's tools distinct roles. Carbon generates an algorithm, Beryllium expresses it and Triple Alpha prepares it for execution. For a team evaluating the stack, the practical question is how much of that workflow it can complete on a problem it already cares about.

## What Developers Need to See Next

Horizon described Carbon as a preview. Its announcement left a public release date and the range of supported programs open. Worked examples would help establish which kinds of input are suitable and what developers can do when the generated program needs further tuning.

Performance comparisons matter as well. A shorter circuit can still take longer to use once a team accounts for preparing the input, running the circuit repeatedly to estimate an answer and processing the measurements. An end-to-end benchmark against a strong classical implementation would show whether the generated algorithm offers a practical benefit for a specific task.

## The Bottom Line

Carbon's preview points to a different starting point for quantum software development. Write a computation in a familiar language, then let Horizon's tools generate an algorithm to test. The next milestone is a reproducible example that shows developers what code they can bring, what Carbon generates and how the resulting program performs.

Reporting draws on Horizon Quantum's December 9 announcement filed with the U.S. Securities and Exchange Commission.
