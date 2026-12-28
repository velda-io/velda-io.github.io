---
layout: page
sidebar: false
title: "GPU Pricing - H100, H200, B300 | Pay-As-You-Go & Reserved Capacity | Velda"
description: "Transparent GPU pricing for H100, H200, and B300. Pay-as-you-go or reserve capacity for guaranteed access. All-inclusive pricing with no hidden fees."
keywords: ["GPU pricing", "H100 pricing", "H200 pricing", "B300 pricing", "reserved GPU capacity", "spot GPU pricing", "serverless GPU cost"]
head:
  - - meta
    - name: description
      content: Transparent GPU pricing for AI training and inference workloads. H100, H200, and B300 GPUs with spot and on-demand options. All-inclusive pricing with CPU and memory included. Storage is $0.10 per GB per month.
  - - meta
    - name: keywords
      content: GPU pricing, H100 pricing, H200 pricing, B300 pricing, reserved GPU capacity, spot GPU pricing, serverless GPU cost
  - - meta
    - property: og:title
      content: GPU Pricing - H100, H200, B300 | Velda Serverless Cloud
  - - meta
    - property: og:description
      content: Transparent GPU pricing with pay-as-you-go and reserved capacity options. H100, H200, and B300 GPUs for AI training, model inference, and batch workloads.
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:url
      content: https://velda.io/pricing
  - - meta
    - property: og:image
      content: https://velda.io/og-preview.png
  - - meta
    - name: twitter:card
      content: summary_large_image
  - - meta
    - name: twitter:title
      content: GPU Pricing - H100, H200, B300 | Velda
  - - meta
    - name: twitter:description
      content: Transparent GPU pricing. Pay-as-you-go or reserve capacity. All-inclusive compute with no hidden fees.
  - - meta
    - name: twitter:image
      content: https://velda.io/og-preview.png
  - - link
    - rel: canonical
      href: https://velda.io/pricing
  - - script
    - type: application/ld+json
      innerHTML: >
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "Velda GPU Pricing Plans",
          "description": "Transparent GPU pricing for AI and ML workloads",
          "itemListElement": [
            {
              "@type": "Offer",
              "position": 1,
              "itemOffered": {
                "@type": "Product",
                "name": "NVIDIA H100 80GB GPU",
                "description": "Single H100 GPU with 80GB memory for AI training and inference"
              },
              "price": "4.90",
              "priceCurrency": "USD",
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "price": "4.90",
                "priceCurrency": "USD",
                "unitText": "HOUR"
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "Velda"
              }
            },
            {
              "@type": "Offer",
              "position": 2,
              "itemOffered": {
                "@type": "Product",
                "name": "NVIDIA H200 141GB GPU",
                "description": "Single H200 GPU with 141GB memory for AI training and inference"
              },
              "price": "5.90",
              "priceCurrency": "USD",
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "price": "5.90",
                "priceCurrency": "USD",
                "unitText": "HOUR"
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "Velda"
              }
            },
            {
              "@type": "Offer",
              "position": 3,
              "itemOffered": {
                "@type": "Product",
                "name": "NVIDIA B300 288GB GPU",
                "description": "Blackwell B300 GPU with 288GB memory for AI training and inference"
              },
              "availability": "https://schema.org/PreOrder",
              "url": "https://velda.io/reserve",
              "seller": {
                "@type": "Organization",
                "name": "Velda"
              }
            }
          ]
        }
  - - script
    - type: application/ld+json
      innerHTML: >
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How much does GPU compute cost on Velda?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Velda offers transparent pay-as-you-go pricing. See the pricing table for per-hour rates for each pool, including spot options."
              }
            },
            {
              "@type": "Question",
              "name": "What is included in the GPU pricing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "All GPU pricing on Velda is all-inclusive. Each GPU instance includes the GPU itself, CPU cores, RAM, ephemeral disk, and networking. There are no separate charges for CPU or memory. Persistent storage for instances and volumes is billed at $0.10 per GB per month."
              }
            },
            {
              "@type": "Question",
              "name": "When am I billed for compute?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You are only billed for compute while your workload is running. For example, a GPU is billed only while the vrun or vbatch command that uses it is running. When the command finishes, the GPU is released and billing stops. You can keep a cheap shell or CPU instance open for editing and debugging, and attach a GPU only for the moments you need it. This avoids paying for idle GPUs. For example, if you spend 8 hours a day developing and only run 2 hours of GPU jobs, you pay for 2 GPU hours instead of 8, which reduces the GPU portion of your bill by 75%."
              }
            },
            {
              "@type": "Question",
              "name": "Can I reserve GPU capacity in advance?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, Velda offers GPU capacity reservations for B300, H200, and H100 GPUs with flexible terms from 1 month to 5 years. Reserved capacity provides guaranteed availability and cost savings. You also receive spot credits for unused reserved capacity."
              }
            },
            {
              "@type": "Question",
              "name": "What is spot pricing vs on-demand pricing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Spot pricing offers lower rates (up to 35% savings) for interruptible GPU instances. On-demand pricing provides guaranteed availability at standard rates. Spot instances are perfect for fault-tolerant workloads, while on-demand is best for production workloads requiring guaranteed uptime."
              }
            }
          ]
        }
---

:::raw

<div
  aria-hidden="true"
  class="pointer-events-none -z-10 absolute left-1/2 top-0 -translate-x-1/2 w-[100vw] h-[420px] bg-top bg-center bg-no-repeat"
  style="background-image: url('/bg-blog.svg'); background-size: cover; background-attachment: fixed;"
></div>
<div class="mx-auto max-w-300 px-8 flex flex-col gap-y-12.5">
<div class="px-6 flex flex-col justify-center mx-auto w-full max-w-[var(--vp-layout-max-width)]">
<div class="mt-12.5 mb-12 text-center items-center flex flex-col gap-y-4">
  <h1 class="text-4xl xl:text-5xl font-bold max-w-120 md:max-w-none lg:max-w-140">GPU Pricing for AI Training & Inference</h1>
  <p class="text-lg text-color-[#575858] max-w-180">Transparent pay-as-you-go and reserved capacity pricing for H100, H200, and B300 GPUs. Perfect for training, inference, and batch workloads. No hidden fees.</p>
</div>

<div class="mb-12 rounded-xl border border-[#d8d8d8] bg-[#f7f9fb] p-6">
  <h2 class="text-2xl font-semibold mb-2">All Inclusive Pricing</h2>
  <p class="text-color-[#575858]">No subscription or hidden fees. You only pay for compute when your workload is running with vrun/vbatch. All compute prices include GPU, CPU, memory, and ephemeral disk. Persistent storage is billed separately, see <a href="#storage-pricing" class="underline decoration-dotted underline-offset-2">storage pricing</a>.</p>
</div>

<div class="mb-12">
  <h2 class="text-3xl font-bold mb-4">GPU Pricing</h2>
  <p class="mb-4 text-color-[#575858]">Pay-as-you-go on-demand pricing and reserved capacity options. All prices include GPU, CPU, memory, and ephemeral disk.</p>
  <div class="overflow-x-auto rounded-xl border border-[#d8d8d8]">
    <table class="w-full text-left text-sm">
      <thead class="bg-[#f4f6f8] text-[#222]">
        <tr>
          <th class="px-4 py-3">Pool name</th>
          <th class="px-4 py-3">Price per hour</th>
          <th class="px-4 py-3"><a href="#spot-anote" class="underline decoration-dotted underline-offset-2">Spot price*</a></th>
          <th class="px-4 py-3">GPU</th>
          <th class="px-4 py-3">CPU</th>
          <th class="px-4 py-3">RAM</th>
          <th class="px-4 py-3">Disk</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-t border-[#ececec] bg-[#f9f9ff]">
          <td class="px-4 py-3 font-medium">b300-*</td>
          <td class="px-4 py-3" colspan="2"><a href="/reserve" class="text-[#0b63f6] font-semibold hover:underline">Contact for pricing</a></td>
          <td class="px-4 py-3">B300 288GB</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
        </tr>
        <tr class="border-t border-[#ececec] bg-[#f9f9ff]">
          <td class="px-4 py-3 font-medium">gb300-*</td>
          <td class="px-4 py-3" colspan="2"><a href="/reserve" class="text-[#0b63f6] font-semibold hover:underline">Contact for pricing</a></td>
          <td class="px-4 py-3">GB300 288GB</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
        </tr>
        <tr class="border-t border-[#ececec] bg-[#f9f9ff]">
          <td class="px-4 py-3 font-medium">b200-*</td>
          <td class="px-4 py-3" colspan="2"><a href="/reserve" class="text-[#0b63f6] font-semibold hover:underline">Contact for pricing</a></td>
          <td class="px-4 py-3">B200 192GB</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">-</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">h100-1</td>
          <td class="px-4 py-3" title="h100-1">$4.90</td>
          <td class="px-4 py-3" title="h100-1s">$3.30</td>
          <td class="px-4 py-3">1x H100 80 GB</td>
          <td class="px-4 py-3">16 vCPU</td>
          <td class="px-4 py-3">200 GiB</td>
          <td class="px-4 py-3">~150 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">h100-8</td>
          <td class="px-4 py-3" title="h100-8">$39.20</td>
          <td class="px-4 py-3" title="h100-8s">$26.40</td>
          <td class="px-4 py-3">8x H100 80 GB</td>
          <td class="px-4 py-3">128 vCPU</td>
          <td class="px-4 py-3">1600 GiB</td>
          <td class="px-4 py-3">1 TIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">h200-1</td>
          <td class="px-4 py-3" title="h200-1">$5.90</td>
          <td class="px-4 py-3" title="h200-1s">$3.80</td>
          <td class="px-4 py-3">1x H200 141 GB</td>
          <td class="px-4 py-3">16 vCPU</td>
          <td class="px-4 py-3">200 GIB</td>
          <td class="px-4 py-3">~150 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">h200-8</td>
          <td class="px-4 py-3" title="h200-8">$47.20</td>
          <td class="px-4 py-3" title="h200-8s">$30.40</td>
          <td class="px-4 py-3">8x H200 141 GB</td>
          <td class="px-4 py-3">128 vCPU</td>
          <td class="px-4 py-3">1600 GIB</td>
          <td class="px-4 py-3">~1 TIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">l40s-1-16d</td>
          <td class="px-4 py-3" title="l40s-1-16d">$2.10</td>
          <td class="px-4 py-3" title="l40s-1-16ds">$1.20</td>
          <td class="px-4 py-3">1x L40s 48GB</td>
          <td class="px-4 py-3">16 vCPU</td>
          <td class="px-4 py-3">96 GIB</td>
          <td class="px-4 py-3">~150 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">shell</td>
          <td class="px-4 py-3" title="shell">$0.40</td>
          <td class="px-4 py-3">N/A</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">4 vCPU</td>
          <td class="px-4 py-3">16 GB</td>
          <td class="px-4 py-3">~50 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">cpu-16</td>
          <td class="px-4 py-3" title="cpu-16">$0.70</td>
          <td class="px-4 py-3">N/A</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">16 vCPU</td>
          <td class="px-4 py-3">64 GB</td>
          <td class="px-4 py-3">~100 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">cpu-32</td>
          <td class="px-4 py-3" title="cpu-32">$1.40</td>
          <td class="px-4 py-3">N/A</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">32 vCPU</td>
          <td class="px-4 py-3">128 GB</td>
          <td class="px-4 py-3">~200 GIB</td>
        </tr>
        <tr class="border-t border-[#ececec]">
          <td class="px-4 py-3 font-medium">cpu-64</td>
          <td class="px-4 py-3" title="cpu-64">$2.80</td>
          <td class="px-4 py-3">N/A</td>
          <td class="px-4 py-3">-</td>
          <td class="px-4 py-3">64 vCPU</td>
          <td class="px-4 py-3">256 GB</td>
          <td class="px-4 py-3">~400 GIB</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div id="storage-pricing" class="mb-12 rounded-xl border border-[#d8d8d8] bg-[#f7f9fb] p-6">
  <h2 class="text-2xl font-semibold mb-4">Storage Pricing</h2>
  <div class="grid gap-4 grid-cols-1 md:grid-cols-2">
    <div class="rounded-lg border border-[#d8d8d8] bg-white p-4">
      <h3 class="text-lg font-semibold mb-1">Instance storage</h3>
      <p class="text-2xl font-bold mb-1">$0.10 <span class="text-sm font-normal text-color-[#575858]">per GB per month</span></p>
      <p class="text-color-[#575858]">Persistent storage for your instance's file system.</p>
    </div>
    <div class="rounded-lg border border-[#d8d8d8] bg-white p-4">
      <h3 class="text-lg font-semibold mb-1">Volumes</h3>
      <p class="text-2xl font-bold mb-1">$0.10 <span class="text-sm font-normal text-color-[#575858]">per GB per month</span></p>
      <p class="text-color-[#575858]">Shared volumes that can be mounted across instances and jobs.</p>
    </div>
  </div>
</div>

<div class="grid gap-6 mb-12 grid-cols-1 md:grid-cols-2">
  <div class="rounded-xl border border-[#d8d8d8] p-6">
    <h2 class="text-2xl font-semibold mb-2">Reserve GPU Capacity</h2>
    <p class="text-color-[#575858] mb-4">Secure B300, H200, and H100 capacity with flexible 1-60 month terms. Get spot credits for unused capacity.</p>
    <a class="text-[#0b63f6] font-semibold hover:underline" href="/reserve">Reserve capacity →</a>
    <span class="mx-2">•</span>
    <a class="text-[#0b63f6] font-semibold hover:underline" href="/b300-gpu-reservation">Learn about B300 GPUs →</a>
  </div>
  <div class="rounded-xl border border-[#d8d8d8] p-6">
    <h2 class="text-2xl font-semibold mb-2">Self-hosted OSS</h2>
    <p class="text-color-[#575858] mb-4">Run open-source Velda on your own infrastructure for full control and no license fee.</p>
    <a class="text-[#0b63f6] font-semibold hover:underline" href="https://github.com/velda-io/velda">Get started on GitHub →</a>
  </div>
</div>

<div class="mb-12">
  <h2 class="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
  <div class="space-y-6">
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">How much does GPU compute cost on Velda?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">Velda offers transparent pay-as-you-go pricing. See the pricing table above for per-hour rates for each pool, including spot options. For B300 Blackwell GPUs, <a href="/reserve" class="text-[#0b63f6] hover:underline">contact us for reservation pricing</a>.</p>
    </details>
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">What is included in the GPU pricing?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">All GPU pricing on Velda is all-inclusive. Each GPU instance includes the GPU itself, CPU cores, RAM, ephemeral disk, and networking. There are no separate charges for CPU or memory. Persistent storage for instances and volumes is billed at $0.10 per GB per month. Learn more about our <a href="/serverless-gpu" class="text-[#0b63f6] hover:underline">serverless GPU infrastructure</a>.</p>
    </details>
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">When am I billed for compute?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">You are only billed for compute while your workload is running. For example, a GPU is billed only while the <code>vrun</code> or <code>vbatch</code> command that uses it is running. When the command finishes, the GPU is released and billing stops. You can keep a cheap shell or CPU instance open for editing and debugging, and attach a GPU only for the moments you need it. This avoids paying for idle GPUs. For example, if you spend 8 hours a day developing and only run 2 hours of GPU jobs, you pay for 2 GPU hours instead of 8, which reduces the GPU portion of your bill by 75%.</p>
    </details>
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">Can I reserve GPU capacity in advance?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">Yes, Velda offers GPU capacity reservations for B300, H200, and H100 GPUs with flexible terms from 1 month to 5 years. Reserved capacity provides guaranteed availability and cost savings. You also receive spot credits for unused reserved capacity. <a href="/reserve" class="text-[#0b63f6] hover:underline">Reserve GPU capacity now</a> or <a href="/b300-gpu-reservation" class="text-[#0b63f6] hover:underline">learn about B300 reservations</a>.</p>
    </details>
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">What is spot pricing vs on-demand pricing?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">Spot pricing offers lower rates (up to 35% savings) for interruptible GPU instances. On-demand pricing provides guaranteed availability at standard rates. Spot instances are perfect for fault-tolerant workloads like ML training, while on-demand is best for production workloads requiring guaranteed uptime.</p>
    </details>
    <details class="group rounded-xl border border-[#d8d8d8] bg-white p-6">
      <summary class="flex cursor-pointer list-none items-center justify-between text-xl font-semibold text-[#222] [&::-webkit-details-marker]:hidden">
        <h3 class="text-xl font-semibold">How do I get started with Velda?</h3>
        <span class="ml-4 text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p class="text-color-[#575858] mt-3">Sign up for <a href="https://cloud.velda.io" class="text-[#0b63f6] hover:underline">Velda Cloud</a> to get instant access to H100 and H200 GPUs. A credit card is required to start. For enterprise needs or B300 reservations, <a href="/reserve" class="text-[#0b63f6] hover:underline">reserve capacity</a> or <a href="/contact" class="text-[#0b63f6] hover:underline">contact our team</a>.</p>
    </details>
  </div>
</div>
</div>
</div>
:::
