"""Generates a growth-rate comparison chart from the empirical benchmark
in video_compression.py and saves it as growth_chart_q28.png"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from video_compression import benchmark

results = benchmark()
sizes = [r[0] for r in results]
t_merge = [r[1] for r in results]
t_window = [r[2] for r in results]
t_exhaustive = [r[3] for r in results]

plt.figure(figsize=(7, 5))
plt.plot(sizes, t_merge, marker="o", label="Merge Sort (Entropy Prep) - O(n log n)")
plt.plot(sizes, t_window, marker="^", label="Windowed Block Match - O(n^1.5)")
plt.plot(sizes, t_exhaustive, marker="s", label="Exhaustive Block Match - O(n^2)")
plt.xlabel("Number of Blocks (n)")
plt.ylabel("Execution Time (seconds)")
plt.title("Q28: Video Compression Algorithm Growth Rate Comparison")
plt.legend()
plt.grid(True, linestyle="--", alpha=0.6)
plt.tight_layout()
plt.savefig("growth_chart_q28.png", dpi=150)
print("Saved growth_chart_q28.png")
