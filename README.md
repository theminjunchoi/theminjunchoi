## 😄 Introduction

Hi, I'm Minjun. I work on LLM inference systems, mostly on how the KV cache is stored and moved. I wrote and maintain [pygrpc-native](https://github.com/LMCache/pygrpc-native), the gRPC server that [LMCache](https://github.com/LMCache/LMCache) runs by default. I also write on my [blog](https://minjun.blog/).

## ✏️ Academics

* B.S. in [Computer Science and Engineering](https://cse.cau.ac.kr/main.php), Chung-Ang University (2021.03. ~ )
* Undergraduate Researcher at [HCSLAB](https://sites.google.com/view/hcslab-cau/home), Chung-Ang University (2024.09. ~ 2025.01.)

## 🌐 Open Source

**[LMCache/pygrpc-native](https://github.com/LMCache/pygrpc-native)** | Python gRPC server with its HTTP/2 layer in Rust | Author and Maintainer

* Built a drop-in replacement for grpcio that serves 5x the calls per second (56.8K vs 11.2K)
* Made it LMCache's default gRPC server and shipped it in the official Docker images ([#6754](https://github.com/LMCache/LMCache/pull/6754), [#6048](https://github.com/LMCache/LMCache/pull/6048))
* Released on [PyPI](https://pypi.org/project/pygrpc-native/) with prebuilt wheels for Linux and macOS

**[LMCache/LMCache](https://github.com/LMCache/LMCache)** | KV cache layer for vLLM and SGLang | [68 merged PRs](https://github.com/LMCache/LMCache/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi)

* Published **[How gRPC in LMCache Surpassed ZMQ](https://blog.lmcache.ai/en/2026/11/23/grpc-in-lmcache-surpassed-zmq/)** on the official LMCache blog
* Led the default transport switch from ZMQ to gRPC ([#6714](https://github.com/LMCache/LMCache/issues/6714), [#6857](https://github.com/LMCache/LMCache/pull/6857))
* Took gRPC from 35% behind ZMQ to 22% ahead in max throughput ([#6031](https://github.com/LMCache/LMCache/pull/6031))
* Raised gRPC throughput 1.9x with an asyncio server ([#5799](https://github.com/LMCache/LMCache/pull/5799))
* Cut peak server memory by up to 38% by paging large KV transfers ([#6756](https://github.com/LMCache/LMCache/pull/6756))
* Kept vLLM serving through cache server crashes ([#6275](https://github.com/LMCache/LMCache/pull/6275))
* Cut p99 latency at 500 req/s from 8.9 ms to 1.8 ms ([#5760](https://github.com/LMCache/LMCache/pull/5760))

Also contributed to [vLLM](https://github.com/vllm-project/vllm/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi), [AIBrix](https://github.com/vllm-project/aibrix/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi), [KAI-Scheduler](https://github.com/kai-scheduler/KAI-Scheduler/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi), [guidellm](https://github.com/vllm-project/guidellm/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi), [production-stack](https://github.com/vllm-project/production-stack/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi) and [semantic-router](https://github.com/vllm-project/semantic-router/pulls?q=is%3Apr+is%3Amerged+author%3Atheminjunchoi)

## 💼 Work Experience

* Forward Deployed Engineer Intern at Sundosoft (2026.09. ~ )
* Software Engineering Intern at PeopleSpace, Irvine, CA (2022.07. ~ 2022.08.)

## 💻 Clubs

* Nexters 29th BE Member (2026.07. ~ 2026.08.)
* Woowacourse 7th BE (2025.02. ~ 2025.11.)
* GDGoC CAU 4th & 6th Member, 5th Organizer (2024.09. ~ )
* CAU ZeroPage 31st Member, 32nd Vice-President (2021.03. ~ )

## 🚀 Projects

* [ZZOL](https://github.com/woowacourse-teams/2025-zzol) - A luck-based party game with 300 MAU and an LLM agent that diagnoses incidents (2025.07. ~ )
* [GAMSS](https://github.com/Nexters/GAMSS-Server) - An emotional trash can for things you can't tell anyone. (2026.07. ~ )
