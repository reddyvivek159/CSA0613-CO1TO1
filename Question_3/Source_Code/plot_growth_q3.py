"""Generates a growth-rate comparison chart from the empirical benchmark
in ecommerce_recommendation.py and saves it as growth_chart_q3.png"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from ecommerce_recommendation import benchmark

results = benchmark()
sizes = [r[0] for r in results]
t_merge = [r[1] for r in results]
t_pair = [r[2] for r in results]

plt.figure(figsize=(7, 5))
plt.plot(sizes, t_merge, marker="o", label="Merge Sort - O(n log n)")
plt.plot(sizes, t_pair, marker="s", label="Pairwise Similarity - O(n^2)")
plt.xlabel("Number of Products (n)")
plt.ylabel("Execution Time (seconds)")
plt.title("Q3: Recommendation Algorithm Growth Rate Comparison")
plt.legend()
plt.grid(True, linestyle="--", alpha=0.6)
plt.tight_layout()
plt.savefig("growth_chart_q3.png", dpi=150)
print("Saved growth_chart_q3.png")
