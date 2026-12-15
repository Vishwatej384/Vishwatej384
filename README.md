![Vishwatej · AI systems and developer tools · A pixelated eight shifts one column to the left](./banner.svg)

I build **coding agents, search engines and machine learning tools**. My favorite part is making their decisions visible, whether that means replaying an agent’s edits or seeing which handwritten digits a model thinks look alike.

### What difference can one pixel make?

The 8 in my banner moves one pixel to the left. In [DigitLab](https://github.com/Vishwatej384/DigitLab), I tried that same shift on **360 handwritten digits**. My classifier got 354 right before the shift. How many did it get right afterward?

**A** · 348 &nbsp;&nbsp;&nbsp; **B** · 296 &nbsp;&nbsp;&nbsp; **C** · 210

<details>
<summary><strong>Reveal the answer and try the experiment</strong></summary>

**C · 210 out of 360.** Accuracy fell from **98.3% to 58.3%**. The classifier compares pixel values at matching positions, so even a small shift can change which five training examples look closest.

[Download DigitLab](https://github.com/Vishwatej384/DigitLab/raw/refs/heads/main/DigitLab.html), open it in a browser and select **Position experiment**. Switch between **Original** and **Left** to see the neighbors change, or [read the results](https://github.com/Vishwatej384/DigitLab/blob/main/results.md).

</details>

### Explore my projects

| Project | What you can explore |
| --- | --- |
| **[AgentLab](https://github.com/Vishwatej384/AgentLab)** | Follow a Python coding agent from a failing test to a [one-line fix](https://github.com/Vishwatej384/AgentLab/blob/main/examples/discount.patch). [View the run trace](https://github.com/Vishwatej384/AgentLab/blob/main/docs/replay.png) |
| **[MiniVec](https://github.com/Vishwatej384/MiniVec)** | Compare three ways to search 100,000 vectors. [See how much speed each trades for recall](https://github.com/Vishwatej384/MiniVec/blob/main/docs/benchmark-report.md) |
| **[Synapse](https://github.com/Vishwatej384/RAG-SECOND-BRAIN)** | Explore how a personal knowledge workspace combines full-text and vector search with local language models. |

**Tools I use** &nbsp; Python · NumPy · FastAPI · PostgreSQL · Docker · React · TypeScript

[Browse all repositories](https://github.com/Vishwatej384?tab=repositories) &nbsp; · &nbsp; [Suggest an experiment](https://github.com/Vishwatej384/Vishwatej384/issues/new?title=Experiment%20idea%3A%20)
