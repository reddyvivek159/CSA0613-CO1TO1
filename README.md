# CO1_AT1 — Assignment Submission

This repository contains the source code, reports, and supporting files for
the assigned Design and Analysis of Algorithms (asymptotic notation) questions.

## Repository Structure

```
CO1_AT1/
│
├── Question_3/                          Application: E-Commerce Recommendation System
│   ├── Source_Code/
│   │   ├── ecommerce_recommendation.py  Merge Sort O(n log n) vs Pairwise Similarity O(n^2)
│   │   └── plot_growth_q3.py            Generates the empirical growth-rate chart
│   └── Report/
│       ├── Report_Q3.docx               Full write-up: analysis, output, chart, justification
│       ├── q3_output.txt                Raw captured program output
│       └── growth_chart_q3.png          Empirical time-vs-n chart
│
├── Question_28/                         Application: Video Compression System
│   ├── Source_Code/
│   │   ├── video_compression.py         Merge Sort O(n log n), Windowed Search O(n^1.5),
│   │   │                                Exhaustive Search O(n^2)
│   │   └── plot_growth_q28.py           Generates the empirical growth-rate chart
│   └── Report/
│       ├── Report_Q28.docx              Full write-up: analysis, output, chart, justification
│       ├── q28_output.txt               Raw captured program output
│       └── growth_chart_q28.png         Empirical time-vs-n chart
│
└── README.md
```

## How to Run

Each `Source_Code` folder is self-contained. From inside the folder:

```bash
python3 ecommerce_recommendation.py   # Question 3
python3 video_compression.py          # Question 28

# Optional: regenerate the growth-rate charts (requires matplotlib)
python3 plot_growth_q3.py             # Question 3
python3 plot_growth_q28.py            # Question 28
```

## Summary

| Question | Application | Algorithms Compared |
|---|---|---|
| Q3 | E-Commerce Recommendation System | Merge Sort — O(n log n) vs. Pairwise Similarity — O(n²) |
| Q28 | Video Compression System | Merge Sort — O(n log n), Windowed Block Matching — O(n^1.5), Exhaustive Block Matching — O(n²) |

Each `Report_*.docx` contains: the problem statement, algorithm explanations,
full source code, captured program output, an empirical growth-rate chart,
a theoretical asymptotic (Master Theorem / recurrence) analysis, a
performance comparison table, and a scalability-based conclusion and
justification of the most efficient algorithm.

> **Note:** The reports include placeholders where actual IDE/terminal
> screenshots should be inserted before final submission, alongside the
> verbatim source code and real captured output already included.
