---
sidebar: false
title: "Run Ray Jobs on Velda: No Dependency Headaches, No Startup Delays"
description: "Run Ray on Velda with no Docker images, no runtime_env and no per-node setup. Autoscaled Ray GPU workers share your environment, so dependencies are always in sync and new workers are ready to run jobs right away."
date: 2026-12-18
author: Chuan Qiu
tags: [ray, ray-autoscaler, gpu-computing, distributed-training, ray-jobs, velda, vrun, autoscaling]
keywords: ["Ray on GPU", "Ray autoscaler", "Ray cluster autoscaling", "Ray dependency management", "Ray runtime_env alternative", "Ray without Docker", "Ray worker startup time", "Ray jobs", "Ray cluster without Kubernetes", "KubeRay alternative", "Ray GPU cluster", "Ray NodeProvider", "ray up", "ray job submit", "scale Ray to zero", "Ray distributed training", "Ray on cloud GPUs", "Velda", "ray_velda"]
image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200"
excerpt: "Ray workers on Velda share your environment, so there are no Docker images to build, no runtime_env to maintain and no per-node setup scripts. pip install once, and every autoscaled GPU worker already has it."
readingTime: "6 min"
category: "Technical Blog"
---

# **Run Ray Jobs on Velda: No Dependency Headaches, No Startup Delays**

*Published on December 18, 2026 by Chuan Qiu*

[Ray](https://www.ray.io) is the default choice for distributed Python: hyperparameter sweeps, batch inference, data preprocessing, reinforcement learning, and distributed training with Ray Train. But running a **Ray cluster on GPUs** usually means fighting two problems that have nothing to do with your actual workload:

1. **Dependency management.** Every Ray node needs the same Python version, the same CUDA-compatible packages, and your latest code. That means building and pushing Docker images, maintaining `runtime_env` specs, or writing `setup_commands` that `pip install` on every node.
2. **Startup delays.** Autoscaled GPU workers that have to pull a multi-gigabyte image and run setup scripts before they can take a task make autoscaling feel slow, so teams keep GPUs running idle "just in case".

[`ray_velda`](https://github.com/velda-io/ray_velda) is a small open-source **Ray autoscaler node provider** that removes both. Ray workers launch inside Velda, where every node already shares your environment.

## **The Problem with Ray Dependencies**

On a typical Ray cluster, a one-line change like adding `transformers` to your project turns into a chain of work:

- Update the `Dockerfile` or `requirements.txt`
- Rebuild and push the image
- Redeploy the cluster, or pin the new version in `runtime_env` and wait for every worker to install it
- Debug version drift when the head node and a worker disagree

The same happens with your own code. Editing a file locally and rerunning a job means syncing it to every node first.

## **Ray with Velda: Install Once, Run Everywhere**

With Velda, your dev instance and the compute nodes share the same filesystem and environment. So:

```bash
# On your Velda instance, as usual
pip install transformers vllm
```

That's it. Every Ray worker that Velda starts, whether a 4-core CPU box or an 8-GPU H100 node, already sees the new package and your latest code. The cluster config makes this explicit: all setup fields are empty.

```yaml
initialization_commands: []
setup_commands: []
head_setup_commands: []
worker_setup_commands: []
file_mounts: {}
cluster_synced_files: []
```

What you get:

- **No Docker images to build or pull.** Change code or dependencies and rerun.
- **No `runtime_env` or `setup_commands` to maintain.** The head and every worker run the same environment, so there's no version drift.
- **No file syncing.** Your project directory is already there on every node.
- **Fast autoscaling.** New workers don't install anything before joining the cluster. They start Ray and register with the head node, so scale-up from pending GPU tasks to running tasks is limited by machine availability, not by environment setup.
- **Scale to zero.** With `min_workers: 0`, you pay for GPUs only while Ray jobs run.

## **Quick Start**

### 1. Install the provider

```bash
pip install ray ray_velda
```

The `vrun` CLI is available on any Velda instance. See the [Velda docs](https://docs.velda.io) to get set up.

### 2. Write a Ray cluster config

The only Velda-specific field is `pool` inside `node_config`. Here is a cluster with a small head node and CPU workers that scale from 0 to 50:

```yaml
cluster_name: velda

provider:
  type: external
  module: ray_velda.VeldaNodeProvider
  use_internal_ips: true

auth: {}

available_node_types:
  ray.head.default:
    resources: {"CPU": 1}
    max_workers: 3
    node_config: {"pool": "shell"}
  worker.default:
    resources: {"CPU": 4}
    min_workers: 0
    max_workers: 50
    node_config: {"pool": "cpu-4"}

head_node_type: ray.head.default
max_workers: 50

upscaling_speed: 1.0
idle_timeout_minutes: 10

head_start_ray_commands: ['ray start --head --autoscaling-config ~/raytest/ray_config.yaml --port=6379']
worker_start_ray_commands: ['ray start --address=$RAY_HEAD_IP:6379']
```

The `--autoscaling-config` path must match the absolute path of the config file.

### 3. Launch the cluster and submit jobs

```bash
ray up ray_config.yaml
ray job submit --address http://ray-velda:8265 -- python my_script.py
```

The Ray dashboard is available at `http://8265-ray-<cluster-name>-<instance-id>.i.<velda-domain>`.

## **Adding GPU Workers**

To run **Ray on GPUs**, add a worker type that points at a GPU pool and declares the GPU resource:

```yaml
available_node_types:
  worker.gpu:
    resources: {"CPU": 32, "GPU": 8}
    min_workers: 0
    max_workers: 4
    node_config: {"pool": "h100-8"}
```

Any Ray task or actor that asks for a GPU now triggers a scale-up:

```python
import ray

ray.init()

@ray.remote(num_gpus=1)
def embed(batch):
    import torch  # already installed: same environment as your dev instance
    return torch.cuda.device_count()

print(ray.get([embed.remote(i) for i in range(16)]))
```

With no GPU workers running, the autoscaler sees 16 pending tasks that need GPUs, requests `worker.gpu` nodes, and Velda starts them from the `h100-8` pool. Idle nodes are released after `idle_timeout_minutes`.

## **Common Use Cases**

| Workload | Ray library | Suggested pools |
|----------|-------------|-----------------|
| Distributed training | Ray Train | GPU pool (H100, B200) |
| Batch inference / embeddings | Ray Data | GPU pool, `num_gpus` per task |
| Hyperparameter tuning | Ray Tune | Mixed CPU and GPU |
| LLM serving | Ray Serve, vLLM | GPU pool with `min_workers: 1` |
| Data preprocessing | Ray Data | CPU pool, scale to many nodes |
| RL and simulation | RLlib | CPU rollout workers plus GPU learner |

## **Tips for Production Use**

- **Keep the head node small.** A `shell` or small CPU pool is enough since it only schedules work. Put GPUs only on worker types.
- **Tune `idle_timeout_minutes`.** Lower values save GPU spend, higher values avoid waiting for new machines between bursts of jobs.
- **Keep a warm worker for serving.** Set `min_workers: 1` on a GPU worker type for latency-sensitive Ray Serve deployments.
- **Use separate worker types per GPU class** so tasks can request custom resources such as `resources={"h100": 1}`.

## **Under the Hood: How `ray_velda` Works**

Ray's autoscaler talks to a pluggable `NodeProvider` interface. `ray_velda` implements it, plus a custom command runner, using the Velda CLI:

- **Create node.** For each requested worker, the provider runs `vrun -P <pool> --new-session --keep-alive`, tagged with Ray's node metadata. The session just prints its hostname and sleeps, and the Velda session ID becomes the Ray node ID. The head node additionally gets a stable session name derived from the cluster name, which is what makes the `ray-<cluster-name>` address resolvable.
- **Run commands.** Ray normally SSHes into nodes to run setup and start commands. `VeldaCommandRunner` replaces SSH with `vrun --session-id <id>`, including `-L` port forwarding for the dashboard. Rsync is a no-op because the filesystem is shared, which is why file syncing and setup commands are unnecessary.
- **Find nodes.** The provider tracks sessions and their tags to answer the autoscaler's `non_terminated_nodes` queries, and resolves internal IPs for `use_internal_ips: true`.
- **Terminate node.** When the autoscaler decides a worker is idle, the provider calls `velda task kill <session-id>` and the machine returns to the pool.

Because Ray runs inside an ordinary Velda session, the standard Ray behavior (resource-based scheduling, `idle_timeout_minutes`, `upscaling_speed`) works unchanged. The whole provider is about 300 lines of Python, so it's easy to read and extend. See [how Velda works](/blog/how-velda-works-accelerating-ml-development) for the shared-environment design that makes this possible.

## **Get Started**

`ray_velda` is open source (Apache 2.0) at [github.com/velda-io/ray_velda](https://github.com/velda-io/ray_velda). Try the example config, then read the [Velda documentation](https://docs.velda.io) to create your first GPU pool. For related reading, see [Serverless GPU Compute in the Cloud](/blog/serverless-gpu-compute-in-the-cloud), [Running vLLM on Slurm Clusters](/blog/running-vllm-on-slurm-clusters), and [vrun is All You Need](/blog/vrun-is-all-you-need).
