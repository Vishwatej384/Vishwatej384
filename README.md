![Vishwatej · AI systems and developer tools · A pixelated eight shifts one column to the left](./banner.svg)

<p align="center">
  <a href="https://www.linkedin.com/in/vishwatej-r-641229367/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge"></a>
  <a href="https://leetcode.com/u/Vishwatej14/"><img alt="LeetCode" src="https://img.shields.io/badge/LeetCode-152B46?style=for-the-badge&amp;logo=leetcode"></a>
  <a href="https://www.codechef.com/users/atrain_123"><img alt="CodeChef · atrain_123" src="https://img.shields.io/badge/CodeChef-atrain__123-64F3CE?style=for-the-badge&amp;logo=codechef&amp;logoColor=white&amp;labelColor=152B46"></a>
  <a href="https://github.com/Vishwatej384?tab=repositories"><img alt="Browse repositories" src="https://img.shields.io/badge/Repositories-152B46?style=for-the-badge&amp;logo=github"></a>
</p>

Hi, I’m **R Vishwatej**. I build coding agents, search engines and full-stack apps. I like being able to follow a decision all the way back to the test, document or training example behind it.

## Skills in action

[![Python, JavaScript, TypeScript, React, Node.js, FastAPI, PostgreSQL, MongoDB, Docker and Git](https://skillicons.dev/icons?i=python,js,ts,react,nodejs,fastapi,postgres,mongodb,docker,git&perline=10)](https://github.com/Vishwatej384?tab=repositories)

| Area | Tools and techniques | Explore |
| --- | --- | --- |
| AI agents | Python, Docker, automated testing | [AgentLab run trace](https://github.com/Vishwatej384/AgentLab/blob/main/docs/replay.png) |
| Vector search | NumPy, k-means++, HNSW, FastAPI | [MiniVec architecture](https://github.com/Vishwatej384/MiniVec/blob/main/docs/architecture.md) |
| Full-stack development | React, TypeScript, Tailwind CSS, PostgreSQL, pgvector, Ollama | [Synapse document search](https://github.com/Vishwatej384/RAG-SECOND-BRAIN) |
| Machine learning | Nearest neighbors, image classification, model evaluation | [DigitLab experiment](https://github.com/Vishwatej384/DigitLab) |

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

**CodeChef** · 1,444 peak rating · 47 contests

[![LeetCode problem breakdown and submission heatmap for Vishwatej14](https://leetcard.jacoblin.cool/Vishwatej14?theme=dark&font=Ubuntu&ext=heatmap)](https://leetcode.com/u/Vishwatej14/)

Have a test case that might break one of my projects? [Send me a challenge](https://github.com/Vishwatej384/Vishwatej384/issues/new?title=Challenge%3A%20&body=Project%3A%20%0AInput%3A%20%0AExpected%20result%3A%20)
