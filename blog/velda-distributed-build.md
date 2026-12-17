---
sidebar: false
title: "Distributed Builds with Velda: Offload make, CMake and Bazel with vrun"
description: "Speed up C/C++ and Bazel builds with Velda. Run builds on a 64-core machine with vrun, distribute compiler invocations across the cluster, and keep expensive GPUs idle until your workload actually runs."
date: 2026-12-16
author: Chuan Qiu
tags: [distributed-build, bazel, cmake, make, vrun, velda, developer-productivity, gpu-computing]
keywords: ["distributed build", "vrun", "Velda", "Bazel run_under", "distributed make", "distributed CMake", "remote build", "CC wrapper", "gcc distributed compile", "GPU build separation", "build acceleration"]
image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200"
excerpt: "Three ways to speed up builds with Velda: run the whole build on a 64-core machine, wrap the compiler to fan out compile jobs, and use Bazel's --run_under so only the workload runs on GPUs."
readingTime: "6 min"
category: "Technical Blog"
---

# **Distributed Builds with Velda: Offload make, CMake and Bazel with `vrun`**

*Published on December 16, 2026 by Chuan Qiu*

Builds are one of the most common reasons a laptop or a small dev box feels slow, and one of the most common reasons teams end up paying for GPUs that sit idle while code compiles. Compiling CUDA extensions, PyTorch custom ops, or a large C++ monorepo can take tens of minutes on 8 cores.

Velda's `vrun` command runs any command on a machine from a compute pool, with the same filesystem, environment, and terminal experience as running locally. That makes distributed builds surprisingly simple, with no build cluster to maintain and no remote cache protocol to configure. This post covers three patterns:

1. Run the whole build on a powerful machine.
2. Distribute individual compiler invocations across many small machines.
3. Separate build from execution with Bazel, so only the workload runs on GPUs.

## **Path 1: Run the Whole Build on a Powerful Machine**

The simplest approach is vertical: don't distribute anything, just run the build somewhere bigger.

```bash
# Build with 64 cores instead of your 8
vrun -P cpu-64 make -j64

# Same for CMake
vrun -P cpu-64 cmake --build build -j64

# Or Bazel
vrun -P cpu-64 bazel build //...
```

Because Velda keeps your working directory and environment identical on the remote machine, there is nothing to sync and no toolchain to install. Build outputs land in your normal `build/` directory, visible immediately from your sandbox.

The 64-core machine is provisioned on demand and released when the command finishes, so you pay for minutes of build time and not for an always-on build server.

**Best for:** single large builds, CI-like one-shot jobs, and projects where the build system already parallelizes well within one machine.

## **Path 2: Distribute Compilation with a Compiler Wrapper**

A single machine eventually hits a ceiling. For truly large builds you can fan out each compile step to its own machine by wrapping the compiler in `vrun`.

Create a wrapper script:

```bash
#!/bin/bash
# vcc: run gcc on a pooled machine
exec vrun -P cpu-1 gcc "$@"
```

```bash
chmod +x vcc
```

Then point your build system at it:

```bash
# make
make -j128 CC=$PWD/vcc

# CMake
cmake -B build -DCMAKE_C_COMPILER=$PWD/vcc
cmake --build build -j128
```

For C++, create a `vxx` wrapper around `g++` and set `CXX` / `CMAKE_CXX_COMPILER` the same way.

Each compiler invocation becomes its own `vrun` job on a `cpu-1` machine, so `-j128` really means 128 compilers running in parallel across the cluster, regardless of how many cores your local machine has. The local machine only runs the build orchestration (`make`, `ninja`, linking if you choose).

### **Bazel**

Bazel can use the same trick through a custom toolchain or by overriding the compiler path:

```bash
bazel build //... \
  --action_env=CC=$PWD/vcc \
  --action_env=CXX=$PWD/vxx \
  --jobs=128
```

### **Tips**

* **Keep the wrapper tiny.** Startup latency matters because it is paid once per compile. Warm pools or a short idle timeout on the `cpu-1` pool help keep machines ready.
* **Don't distribute the link step.** Linking is usually memory- and IO-heavy and not parallel. Run it locally, or use Path 1 for the final step.
* **Use `ccache`.** `ccache` in front of the wrapper (`ccache vcc`) avoids dispatching jobs for unchanged files.
* **Preprocessing.** Because every machine sees the same filesystem, you don't need a preprocess-and-ship step like traditional distributed compilers.

**Best for:** very large C/C++ codebases with many independent translation units.

## **Path 3: Separate Build from Execution with Bazel `--run_under`**

Here is where the cost savings get dramatic. In a typical GPU workflow you reserve a GPU machine, build on it, then run on it. For the entire build, the GPUs, often 8× H100, sit idle.

Bazel's `--run_under` flag lets you decouple the two phases:

```bash
bazel run //trainer:train \
  --run_under="vrun -P h100-8"
```

What happens:

1. **Build** runs where you invoke Bazel: locally, on a `cpu-64` machine (Path 1), or with the distributed wrapper (Path 2). No GPU involved.
2. **Execution** of the resulting binary is wrapped by `vrun -P h100-8`, so only the final workload lands on the H100 node.

The GPU machine is allocated when the binary starts and released when it exits. Compile time, dependency fetching, and Bazel analysis are never billed against GPU hours.

You can combine all three:

```bash
# Build on 64 cores, run on 8 H100s
vrun -P cpu-64 bazel build //trainer:train

bazel run //trainer:train --run_under="vrun -P h100-8"
```

The second command finds everything already built (the output tree is on the shared filesystem) and goes straight to execution. The same pattern works for tests:

```bash
bazel test //... --run_under="vrun -P h100-8"
```

Note that `--run_under` applies to `bazel run` and `bazel test`, and not to the build actions themselves, which is exactly the separation we want.

**Best for:** GPU workloads with non-trivial build steps: CUDA kernels, custom ops, large C++ inference servers.

## **Choosing a Pattern**

| Pattern | Parallelism | Setup | Best for |
|---------|-------------|-------|----------|
| `vrun -P cpu-64 <build>` | One big machine | None | Most builds |
| CC wrapper with `vrun -P cpu-1` | Hundreds of machines | One script | Huge C/C++ codebases |
| Bazel `--run_under` | Build/run split | One flag | GPU workloads |

Start with Path 1. It's a one-line change. Reach for Path 2 when one machine isn't enough, and use Path 3 whenever GPUs are involved so they never wait on a compiler.

## **Get Started**

Distributed builds with Velda need nothing more than a pool of CPU machines and `vrun`. Check out the [Velda documentation](https://docs.velda.io) to set up your first pool, or read [vrun is All You Need](/blog/vrun-is-all-you-need) for a deeper look at the command.
