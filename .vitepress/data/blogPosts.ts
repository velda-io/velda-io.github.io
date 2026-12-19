export interface BlogPost {
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  date: string;
  author: string;
  readingTime: string;
  category: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    "title": "Run Ray Jobs on Velda: No Dependency Headaches, No Startup Delays",
    "slug": "ray-on-velda-autoscaling-gpu-clusters",
    "description": "Run Ray on Velda with no Docker images, no runtime_env and no per-node setup. Autoscaled Ray GPU workers share your environment, so dependencies are always in sync and new workers are ready to run jobs right away.",
    "excerpt": "Ray workers on Velda share your environment, so there are no Docker images to build, no runtime_env to maintain and no per-node setup scripts. pip install once, and every autoscaled GPU worker already has it.",
    "date": "2026-12-18",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Technical Blog",
    "image": "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200",
    "tags": [
      "ray",
      "ray-autoscaler",
      "gpu-computing",
      "distributed-training",
      "ray-jobs",
      "velda",
      "vrun",
      "autoscaling"
    ]
  },
  {
    "title": "Distributed Builds with Velda: Offload make, CMake and Bazel with vrun",
    "slug": "velda-distributed-build",
    "description": "Speed up C/C++ and Bazel builds with Velda. Run builds on a 64-core machine with vrun, distribute compiler invocations across the cluster, and keep expensive GPUs idle until your workload actually runs.",
    "excerpt": "Three ways to speed up builds with Velda: run the whole build on a 64-core machine, wrap the compiler to fan out compile jobs, and use Bazel's --run_under so only the workload runs on GPUs.",
    "date": "2026-12-16",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Technical Blog",
    "image": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200",
    "tags": [
      "distributed-build",
      "bazel",
      "cmake",
      "make",
      "vrun",
      "velda",
      "developer-productivity",
      "gpu-computing"
    ]
  },
  {
    "title": "B300 vs GB300 Rack-Scale: Choosing the Right Blackwell GPU for AI",
    "slug": "b300-vs-gb300-performance-comparison",
    "description": "Compare NVIDIA B300 node-based and GB300 rack-scale Blackwell GPUs: tray architecture, gang scheduling, and how Velda handles distributed training coordination.",
    "excerpt": "NVIDIA's Blackwell generation offers two distinct options: the B300 for node-based deployments (8 GPUs/node) and the GB300 rack-scale system (72 GPUs in tray architecture). Understanding their differences is crucial for optimizing your AI infrastructure.",
    "date": "2026-12-10",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Technical Comparison",
    "image": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200",
    "tags": [
      "gpu-computing",
      "nvidia-blackwell",
      "ai-infrastructure",
      "gang-scheduling",
      "distributed-training",
      "b300",
      "gb300",
      "rack-scale"
    ]
  },
  {
    "title": "NVIDIA Vera Rubin vs GB300: Complete AI Accelerator Comparison (2026)",
    "slug": "nvidia-vera-rubin-vs-gb300-comparison",
    "description": "In-depth comparison of NVIDIA Vera Rubin and GB300 Blackwell Ultra GPUs. Compare specifications, inference benchmarks, performance metrics, and pricing to choose the right AI accelerator for your workload.",
    "excerpt": "NVIDIA Vera Rubin vs GB300: Compare next-gen and current-gen AI accelerators. Detailed specs, inference benchmarks, and performance analysis to help you choose the right GPU.",
    "date": "2026-11-12",
    "author": "Chuan Qiu",
    "readingTime": "8 min",
    "category": "Technical Blog",
    "image": "https://developer-blogs.nvidia.com/wp-content/uploads/2026/07/nvidia-rubin-gpu.webp",
    "tags": [
      "artificial-intelligence",
      "gpu-computing",
      "nvidia",
      "ai-infrastructure",
      "machine-learning",
      "hardware-comparison",
      "inference-optimization",
      "data-center"
    ]
  },
  {
    "title": "Serverless GPU Compute in the Cloud | ML Team Comparison",
    "slug": "serverless-gpu-compute-in-the-cloud",
    "description": "A practical comparison of serverless GPU platforms for ML teams, from SDK-first and container-first stacks to Velda's environment-first model.",
    "excerpt": "A practical framework for choosing between SDK-first, container-first, and environment-first serverless GPU platforms for ML workloads.",
    "date": "2026-04-02",
    "author": "Chuan Qiu",
    "readingTime": "5 min",
    "category": "Technical Overview",
    "image": "https://substackcdn.com/image/fetch/$s_!6g3G!,w_1200,h_400,c_pad,f_auto,q_auto:best,fl_progressive:steep,b_auto:border,b_rgb:FFFFFF/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb72cf057-8031-42a1-a292-e4f7dae4e2f8_1280x1280.png",
    "tags": [
      "serverless-gpu",
      "machine-learning",
      "cloud-native-mlops",
      "modal",
      "runpod",
      "sagemaker",
      "velda"
    ]
  },
  {
    "title": "How to Optimize Container Iteration Speed",
    "slug": "how-to-optimize-container-iteration-speed",
    "description": "Five practical strategies to reduce container build, push, and run cycles for faster ML development.",
    "excerpt": "Optimize Dockerfile ordering, shrink images, tune target machines, defer installs, and try development container streaming to cut iteration times from minutes to seconds.",
    "date": "2026-02-11",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Engineering",
    "image": "https://cdn-images-1.medium.com/max/2400/0*m1iriCsSSJphe1xv.png",
    "tags": [
      "containers",
      "docker",
      "devops",
      "machine-learning",
      "performance",
      "cloud"
    ]
  },
  {
    "title": "CLI vs Decorators for ML Pipelines | Best Practices",
    "slug": "the-hidden-cost-in-pythonic-workflows",
    "description": "How CLI-based orchestration solves the hidden problems of decorator frameworks in production ML pipelines.",
    "excerpt": "Why decorator-heavy Python orchestrators introduce hidden operational costs, and how CLI-first tooling restores reproducibility and simplicity.",
    "date": "2026-01-27",
    "author": "Chuan Qiu",
    "readingTime": "5 min",
    "category": "Technical Overview",
    "image": "https://substack-post-media.s3.amazonaws.com/public/images/f13a76b4-ce8c-4394-bc99-bfa87c503508_1024x559.png",
    "tags": [
      "ml",
      "orchestration",
      "cli",
      "workflows",
      "dagster",
      "prefect",
      "airflow"
    ]
  },
  {
    "title": "What Is a Velda Pool? Autoscaling Compute Pools for Cloud, Kubernetes, and VMs",
    "slug": "what-is-a-velda-pool-autoscaling-compute-pools",
    "description": "The hidden worker layer that makes vrun feel local while scaling across cloud, Kubernetes, and data centers.",
    "excerpt": "A Velda pool manages worker lifecycle (create, verify, retire) so `vrun` can scale compute across clouds, Kubernetes, and data centers without manual VM provisioning.",
    "date": "2026-01-20",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Technical Overview",
    "image": "https://substack-post-media.s3.amazonaws.com/public/images/09fb360c-6d66-4fa5-afdf-34291d44f675_1024x559.png",
    "tags": [
      "velda",
      "pool",
      "autoscaling",
      "kubernetes",
      "cloud",
      "workers"
    ]
  },
  {
    "title": "Running vLLM on SLURM Clusters: A Complete Guide for HPC Inference",
    "slug": "running-vllm-on-slurm-clusters",
    "description": "Deploy OpenAI-compatible LLM endpoints on SLURM with vLLM for research and development.",
    "excerpt": "Guide to run vLLM on SLURM clusters: create batch scripts, submit jobs, access endpoints, and follow best practices for reliable HPC inference.",
    "date": "2026-01-08",
    "author": "Chuan Qiu",
    "readingTime": "6 min",
    "category": "Tutorial",
    "image": "https://substack-post-media.s3.amazonaws.com/public/images/7372e67f-3b90-4b52-a2d0-f2c98f7930e0_1024x559.png",
    "tags": [
      "vllm",
      "slurm",
      "hpc",
      "inference",
      "velda"
    ]
  },
  {
    "title": "How Velda Works: Accelerating ML Development Without Container Overhead",
    "slug": "how-velda-works-accelerating-ml-development",
    "description": "Velda provides instant, reproducible ML development environments by mounting a remote root filesystem and fetching files on demand.",
    "excerpt": "Velda replaces OCI images with a remotely mounted root filesystem and demand-driven file fetching, prioritizing rapid iteration for ML development.",
    "date": "2026-01-05",
    "author": "Chuan Qiu",
    "readingTime": "4 min",
    "category": "Technical Overview",
    "image": "https://substack-post-media.s3.amazonaws.com/public/images/38ae9435-cf2c-4fd8-8eb0-40e34cab4dd8_1024x572.png",
    "tags": [
      "velda",
      "ml",
      "containers",
      "gpu",
      "productivity"
    ]
  },
  {
    "title": "How to Run Jupyter Notebook on an HPC Cluster: SLURM & Velda Guide",
    "slug": "run-juypter-notebook-on-hpc",
    "description": "Master running Jupyter Notebooks on HPC clusters with SLURM or simplify the process with Velda. Learn SSH tunneling, port forwarding, and streamlined alternatives for interactive data science workflows on remote compute resources.",
    "excerpt": "Learn how to run Jupyter Notebooks on HPC clusters using SLURM with SSH tunneling, or discover how Velda simplifies the entire process to a single command for seamless interactive data science workflows.",
    "date": "2025-12-01",
    "author": "Chuan Qiu",
    "readingTime": "7 min",
    "category": "Technical Blog",
    "image": "https://cdn-images-1.medium.com/max/2400/1*plZPR9YMdDmyc1KXsShkJQ.png",
    "tags": [
      "jupyter",
      "hpc",
      "slurm",
      "data-science",
      "remote-computing",
      "velda",
      "ssh-tunneling",
      "interactive-development"
    ]
  },
  {
    "title": "Optimizing ML Development at Kumo.ai with Velda",
    "slug": "kumo-optimizing-ml-development",
    "description": "A case study: how Kumo.ai reduced iteration time, improved GPU utilization, and sped up onboarding by using Velda for development and experimentation.",
    "excerpt": "How Kumo.ai used Velda to accelerate experiments, cut dependency update times, and increase GPU utilization across the team.",
    "date": "2025-10-21",
    "author": "Hema Raghavan",
    "readingTime": "6 min",
    "category": "Case Study",
    "image": "https://cdn-images-1.medium.com/max/2600/1*rpcliNv433Ui4NBb7yejSg.png",
    "tags": [
      "machine-learning",
      "ml-workflow",
      "cloud-computing",
      "gpu-computing",
      "developer-productivity",
      "velda"
    ]
  },
  {
    "title": "Building a Scalable ML Workflow with Velda",
    "slug": "build-machine-learning-workflow",
    "description": "Learn how to build robust, scalable machine learning workflows using Velda's vrun and vbatch commands. From simple pipelines to complex fan-out patterns for parallel processing.",
    "excerpt": "Build sophisticated ML workflows with Velda's simple commands. Learn to create pipelines with dependencies, parallel processing, and fan-out patterns for scalable machine learning.",
    "date": "2025-09-25",
    "author": "Chuan Qiu",
    "readingTime": "5 min",
    "category": "Technical Tutorial",
    "image": "https://cdn-images-1.medium.com/max/2400/1*2Ej2vw32-janKdPbfp1gKg.png",
    "tags": [
      "machine-learning",
      "ml-workflow",
      "data-processing",
      "ai-pipeline",
      "cloud-computing",
      "vrun",
      "vbatch",
      "parallel-processing",
      "model-training",
      "data-science",
      "mlops",
      "workflow-automation"
    ]
  },
  {
    "title": "vrun is All You Need: Revolutionizing Development with One Command",
    "slug": "vrun-is-all-you-need",
    "description": "Discover how Velda's vrun command transforms development by providing instant, scalable cloud compute that feels like local execution. Eliminate inefficient GPU setups and complex orchestration with this game-changing tool.",
    "excerpt": "Why vrun is the ultimate solution for AI/ML researchers struggling with inefficient GPU setups. Learn how one command can provide instant scaling, cost efficiency, and seamless development experience.",
    "date": "2025-09-15",
    "author": "Chuan Qiu",
    "readingTime": "8 min",
    "category": "Technical Blog",
    "image": "https://cdn-images-1.medium.com/max/2400/1*CCI6tS0pnagYS_sYftdVrA.png",
    "tags": [
      "cloud-development",
      "dev-tools",
      "machine-learning",
      "developer-productivity",
      "kubernetes",
      "scaling",
      "cloud-native",
      "vrun",
      "velda"
    ]
  },
  {
    "title": "Why AI/ML Researchers Are Stuck with Inefficient GPU Setups (And How to Fix It)",
    "slug": "why-stuck-inefficient-gpu-setup",
    "description": "AI/ML researchers waste money on idle GPUs and struggle with slow, complex cloud setups. Discover how Velda eliminates inefficient GPU usage with instant scaling and seamless local development experience.",
    "excerpt": "AI/ML researchers are stuck with inefficient GPU setups that limit productivity and increase costs. Learn how Velda provides instant access to scalable compute without the complexity.",
    "date": "2025-09-08",
    "author": "Chuan Qiu",
    "readingTime": "5 min",
    "category": "Technical Blog",
    "image": "https://cdn-images-1.medium.com/max/2400/1*jFZtPHuhqcVDs5vfYAXRfg.png",
    "tags": [
      "artificial-intelligence",
      "machine-learning",
      "gpu-computing",
      "cloud-computing",
      "kubernetes",
      "software-development",
      "ai-development",
      "devops"
    ]
  },
  {
    "title": "Introducing Velda: Cloud Development That Actually Feels Local",
    "slug": "introducing-velda",
    "description": "Simplify cloud development with Velda - run AI workloads, GPU clusters, and data processing without Kubernetes complexity. Pay only for compute time used.",
    "excerpt": "AI developers face a painful dilemma: deal with container complexity or pay thousands for idle instances. Velda offers a better way - instant access to any compute configuration with simple commands.",
    "date": "2025-07-30",
    "author": "Chuan Qiu",
    "readingTime": "4 min",
    "category": "Product Announcement",
    "image": "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*SO2y7zQns8x7DvgPsV1tsA.png",
    "tags": [
      "cloud-computing",
      "kubernetes",
      "artificial-intelligence",
      "software-development",
      "programming",
      "gpu-computing",
      "ai-development",
      "cloud-native",
      "devops",
      "machine-learning"
    ]
  }
];
