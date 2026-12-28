---
name: velda-agent-setup
description: Set up Velda, a serverless GPU cloud, and run your first remote job from the terminal with the Velda CLI.
agent:
  instructions: Use the documentation search API for keyword or natural-language queries instead of crawling pages. Results are returned as Markdown.
  endpoint: https://docs.velda.io/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
docs: https://docs.velda.io/
---

# Get started with Velda

Velda runs commands on remote CPU and GPU resources straight from your dev environment, with no Dockerfiles, Kubernetes manifests, or cluster management. Compute is provisioned when a job starts and released when it ends. Your environment (packages, files) persists across jobs. This guide covers Velda Cloud (https://cloud.velda.io), the hosted version, so there is no cluster to deploy.

Docs are at https://docs.velda.io/. To search them, send a GET request to `https://docs.velda.io/.well-known/search?q={query}` with your query URL-encoded.

> **For AI agents:** Follow the steps below on the user's behalf. Many actions cost money once they succeed (starting GPU jobs, leaving sessions running). Confirm with the user before launching GPU workloads, and before deleting instances, because deleting an instance permanently removes all of its data. Never print or commit credentials.

## 1. Sign in to Velda Cloud

1. Go to https://cloud.velda.io and sign in.
2. Create an instance. The **PyTorch 2.10** template comes with an example and its dependencies.
3. Click **Connect** to open a browser-based Code-server session. `vrun`, `vbatch`, and `velda` are already available there.

## 2. Install the CLI

```bash
curl -fsSL https://velda.cloud/install.sh | bash
velda auth check
```

The script installs the latest `velda` CLI for Linux or macOS and runs `velda auth login`, which is interactive, so the user may need to complete it. It signs in to Velda Cloud (`https://velda.cloud`) by default.

## 3. Choose an instance

```bash
# List instances
velda instance list

# Create from a base image or a Docker image
velda instance create my-instance --from-image base-image
velda instance create my-instance --docker-image ubuntu:24.04

# Set the default instance, then open a shell on it
velda config set --instance my-instance
velda run
```

## 4. Run your first job

Use `vrun` to run a command on a remote machine and `vbatch` to run it in the background.

```bash
# Run on the default pool (usually 1-4 CPUs)
vrun echo "Hello from Velda!"

# Run the example training job on one H100
vrun -P h100-1 pytorch_examples/example_train.py

# Submit in the background and stream logs until it finishes
vbatch -f -P gpu-a100 python train.py --epochs 100
```

To get files onto an instance, or results back, use `velda scp`. Prefix remote paths with `instance:`:

```bash
velda scp train.py my-instance:/home/user/
velda scp -r my-instance:/home/user/outputs ./outputs
```

Inside an instance, set up the environment with `pip`, `apt` or `conda` (see step 7).

## 5. Pick a pool (CPU and GPU types)

Pools are the compute types your jobs can run on. Pick one with `-P <pool>`. There is no separate GPU flag. Pool names vary by cluster, so list yours first:

```bash
velda pool list

vrun -P cpu-large make -j 16
vbatch -P gpu-t4 python train.py
vbatch -P gpu-a100-8 python train.py --distributed
```

## 6. `vrun` vs `vbatch`, and monitoring jobs

Use `vrun` for interactive or short work. It runs the command in your terminal, streams output live, and the session ends when you disconnect. Good for quick tests, debugging, installing packages, checking `nvidia-smi`, or a short run (roughly under 5 minutes).

Use `vbatch` for long-running or unattended work such as training, pipelines or overnight jobs. It submits the job as a task that keeps running after you close your terminal or lose your connection, and you can check on it later. Add `-f` to stream logs until it finishes. You can stop streaming at any time and the task keeps running unless you cancel it.

| | `vrun` | `vbatch` |
|---|---|---|
| Runs | In the foreground, attached to your terminal | As a background task |
| If you disconnect | The session ends | The job keeps running |
| Output | Live in your terminal | `velda task log`, or `-f` to stream |
| Best for | Tests, debugging, setup, short jobs | Training, pipelines, long or unattended jobs |

Both take `-P <pool>` to choose the compute. Monitor background jobs with `velda task`:

```bash
JOB_ID=$(vbatch ./long-jobs.sh)

velda task list                  # top-level tasks
velda task get $JOB_ID           # details (-o json for full output)
velda task log -f $JOB_ID        # follow logs
velda task watch $JOB_ID         # status changes until completion
velda task cancel $JOB_ID        # stop the task
```

## 7. Install packages

Your environment persists, so install things once:

```bash
pip install torch torchvision transformers
sudo apt update && sudo apt install -y htop
conda create -n myenv python=3.11 && conda activate myenv
```

## 8. Reuse a machine with named sessions

Commands in the same session share one VM:

```bash
vrun -s training -P gpu-a100 python train.py
vrun -s training nvidia-smi     # reattach from any terminal
```

## 9. Optional: SSH and IDE access

```bash
ssh-keygen -f ~/.ssh/velda -t ed25519
cat ~/.ssh/velda.pub | velda run -u root bash -c 'cat >> /.velda/authorized_keys'
velda config set --identity-file ~/.ssh/velda
```

## Verify your setup

```bash
velda auth check
velda pool list
vrun echo "Hello from Velda!"
```

## Reporting problems

If a docs page is wrong or outdated, offer to tell the user, and only report it with their approval. Velda's code and issues are at https://github.com/velda-io/velda.

## Guides

- Running workloads: https://docs.velda.io/user-guide/running-workloads/
- Batch jobs (`vbatch`): https://docs.velda.io/user-guide/batch-jobs-vbatch/
- Managing instances: https://docs.velda.io/user-guide/managing-instances/
- DAGs and workflows: https://docs.velda.io/user-guide/dags-and-workflows/
- Sharded jobs and gang scheduling: https://docs.velda.io/user-guide/sharded-jobs/
- Port forwarding: https://docs.velda.io/user-guide/port-forwarding/
- Snapshots and storage volumes: https://docs.velda.io/user-guide/snapshots-and-overlays/
- Ray autoscaled cluster example: https://docs.velda.io/examples/ray-autoscaled-cluster/
- Weights & Biases integration: https://docs.velda.io/examples/wandb-integration/
- CLI reference: https://docs.velda.io/reference/cli/velda_run/
- API reference: https://docs.velda.io/reference/api/task/
