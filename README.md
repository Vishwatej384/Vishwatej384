![Vishwatej · AI systems and developer tools · A pixelated eight shifts one column to the left](./banner.svg)

<p align="center">
  <a href="https://www.linkedin.com/in/vishwatej-r-641229367/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge"></a>
  <a href="https://leetcode.com/u/Vishwatej14/"><img alt="LeetCode" src="https://img.shields.io/badge/LeetCode-152B46?style=for-the-badge&amp;logo=leetcode"></a>
  <a href="https://www.codechef.com/users/atrain_123"><img alt="CodeChef · 2 Star" src="https://img.shields.io/badge/CodeChef-2%20Star-1E7D22?style=for-the-badge&amp;logo=codechef&amp;logoColor=white&amp;labelColor=152B46"></a>
  <a href="https://github.com/Vishwatej384?tab=repositories"><img alt="Browse repositories" src="https://img.shields.io/badge/Repositories-152B46?style=for-the-badge&amp;logo=github"></a>
</p>

Hi, I’m **R Vishwatej**, an AI undergraduate in Hyderabad. I build full-stack apps, automate workflows with n8n and experiment with machine learning. I especially like making AI decisions visible, from the lines a coding agent edits to the examples a classifier picks.

**B.Tech in Artificial Intelligence** · Koneru Lakshmaiah College of Engineering · Expected May 2028  
**AI/ML Trainee** · IIIT Hyderabad · February–August 2026

<details>
<summary><strong>View my four certifications and earlier education</strong></summary>

- **MongoDB** — Certified Developer Associate (Python)
- **Salesforce** — Certified Agentforce Specialist
- **NPTEL** — Python for Data Science
- **Simplilearn** — Cybersecurity Fundamentals

I studied mathematics, physics and chemistry at FIITJEE Junior College in Hyderabad and scored **95.4%** in Intermediate (2022–2024).

</details>

## Skills in action

[![Python, JavaScript, TypeScript, React, Node.js, FastAPI, PostgreSQL, MongoDB, Docker and Git](https://skillicons.dev/icons?i=python,js,ts,react,nodejs,fastapi,postgres,mongodb,docker,git&perline=10)](https://github.com/Vishwatej384?tab=repositories)

| Area | Tools and techniques | Explore |
| --- | --- | --- |
| AI agents | Python, Docker, automated testing | [AgentLab run trace](https://github.com/Vishwatej384/AgentLab/blob/main/docs/replay.png) |
| Vector search | NumPy, k-means++, HNSW, FastAPI | [MiniVec architecture](https://github.com/Vishwatej384/MiniVec/blob/main/docs/architecture.md) |
| Full-stack development | React, TypeScript, Tailwind CSS, PostgreSQL, pgvector, Ollama | [Synapse document search](https://github.com/Vishwatej384/RAG-SECOND-BRAIN) |
| Machine learning | Nearest neighbors, image classification, model evaluation | [DigitLab experiment](https://github.com/Vishwatej384/DigitLab) |
| Automation | n8n, webhooks, API integrations | [ML workflow orchestrator](https://github.com/Vishwatej384/n8n-mlops-orchestrator) |
| Web applications | Authentication, REST APIs, CRUD | [DevHub API Marketplace](https://github.com/Vishwatej384/devhub-api-marketplace) |

<details>
<summary><strong>Explore my full toolkit</strong></summary>

- **Languages** · Python, Java, JavaScript, TypeScript, SQL
- **AI and data** · Machine learning, NLP, data preprocessing, pandas, NumPy, scikit-learn
- **Frontend** · HTML, CSS, React, Tailwind CSS
- **Backend** · Spring Boot, FastAPI, Node.js, REST APIs
- **Databases** · SQLite, PostgreSQL, MongoDB
- **Development and automation** · Git, GitHub, Docker, Postman, n8n

</details>

<details>
<summary><strong>Browse four more projects across desktop, web and mobile</strong></summary>

- [Gesture Control](https://github.com/Vishwatej384/GESTURE_CONTROL) · Control volume with hand gestures.
- [Smart Campus Ecosystem](https://github.com/Vishwatej384/Smart-Campus-Ecosystem) · Find campus events, clubs and lost items in one place.
- **Dealwise** · Explore the [frontend](https://github.com/Vishwatej384/Dealwise/tree/main/frontend) or [backend](https://github.com/Vishwatej384/Dealwise/tree/main/backend).
- [AppHack](https://github.com/Vishwatej384/AppHack) · Explore the web and mobile project.

</details>

## Three challenges from my projects

#### 01 · Spot the bug

A customer applies a ₹20 discount to a ₹100 order. Why does the test expect ₹80 but get ₹120?

```python
def discount(price, amount):
    return price + amount
```

<details>
<summary><strong>Compare your fix with AgentLab’s patch</strong></summary>

```diff
-    return price + amount
+    return price - amount
```

With the intended arithmetic in the prompt, a local model made this edit and reran the test in three model calls. [Inspect the patch](https://github.com/Vishwatej384/AgentLab/blob/main/examples/discount.patch) · [Explore AgentLab](https://github.com/Vishwatej384/AgentLab)

</details>

#### 02 · What difference can one pixel make?

The 8 in my banner moves one pixel to the left. In [DigitLab](https://github.com/Vishwatej384/DigitLab), I tried that same shift on **360 handwritten digits**. My classifier got 354 right before the shift. How many did it get right afterward?

**A** · 348 &nbsp;&nbsp;&nbsp; **B** · 296 &nbsp;&nbsp;&nbsp; **C** · 210

<details>
<summary><strong>Reveal the answer and try the experiment</strong></summary>

**C · 210 out of 360.** Accuracy fell from **98.3% to 58.3%**. The classifier compares pixel values at matching positions, so even a small shift can change which five training examples look closest.

[Download DigitLab](https://github.com/Vishwatej384/DigitLab/raw/refs/heads/main/DigitLab.html), open it in a browser and select **Position experiment**. Switch between **Original** and **Left** to see the neighbors change, or [read the results](https://github.com/Vishwatej384/DigitLab/blob/main/results.md).

</details>

#### 03 · Beat the clock

You need to find the ten closest matches among **100,000 vectors**. Can you get below **5 ms** median search time while keeping at least **99% recall**?

<details>
<summary><strong>See which MiniVec index met both targets</strong></summary>

MiniVec’s exact scan took **16.68 ms**. Searching 16 clusters with the inverted file index took **3.43 ms** and recovered **99.2%** of the exact top-ten matches across 200 queries.

These timings come from a warm, in-process benchmark. [Compare the results](https://github.com/Vishwatej384/MiniVec/blob/main/docs/benchmark-report.md)

</details>

## Competitive programming

[**Vishwatej14 on LeetCode**](https://leetcode.com/u/Vishwatej14/) · [**atrain_123 on CodeChef**](https://www.codechef.com/users/atrain_123)

**⭐⭐ CodeChef 2-Star** · **1,444** peak rating · 47 contests

[![LeetCode problem breakdown and submission heatmap for Vishwatej14](https://leetcard.jacoblin.cool/Vishwatej14?theme=dark&font=Ubuntu&ext=heatmap)](https://leetcode.com/u/Vishwatej14/)

Have a test case that might break one of my projects? [Send me a challenge](https://github.com/Vishwatej384/Vishwatej384/issues/new?title=Challenge%3A%20&body=Project%3A%20%0AInput%3A%20%0AExpected%20result%3A%20)
