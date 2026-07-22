"""
Q28. Application: Video Compression System
--------------------------------------------------
A video frame is treated as a sequence of n pixel-blocks. Compressing video
typically involves two core sub-tasks that this program models:

  1. ENTROPY ENCODING PREP: sorting pixel-intensity/frequency values so that
     the most frequent intensities can be assigned the shortest codes
     (the core idea behind Huffman-style entropy coding).

  2. MOTION ESTIMATION: for each block in the current frame, searching the
     previous (reference) frame for the most similar block, so that only the
     "motion vector" + residual needs to be stored instead of the whole block.

Three algorithmic strategies (with three different growth rates) are
compared for these tasks:

    Algorithm A - MERGE SORT ENTROPY-PREP RANKING         -> O(n log n)
        Sorts n pixel-intensity frequencies with Merge Sort so the encoder
        can assign codes by descending frequency.

    Algorithm B - GRID-LIMITED (WINDOWED) BLOCK MATCHING  -> O(n^1.5)
        Splits the frame into n blocks and, for each block, searches only a
        window of sqrt(n) neighbouring candidate positions (instead of all
        n positions). Total work = n * sqrt(n) = O(n^1.5). This models a
        practical, partially-optimized motion estimation search.

    Algorithm C - EXHAUSTIVE (BRUTE-FORCE) BLOCK MATCHING -> O(n^2)
        For each of the n blocks, compares against ALL n candidate positions
        in the reference frame (the classical, unoptimized exhaustive search
        used as a baseline in video codecs). Total work = n * n = O(n^2).

All three are timed empirically for increasing n (i.e., increasing frame
resolution / number of blocks) to compare the theoretical growth rates
n log n, n^1.5, and n^2 against measured running time.
"""

import math
import random
import time


# ---------------------------------------------------------------------------
# Algorithm A: Merge Sort for Entropy-Coding Frequency Ranking -> O(n log n)
# ---------------------------------------------------------------------------
def merge_sort(values):
    if len(values) <= 1:
        return values
    mid = len(values) // 2
    left = merge_sort(values[:mid])
    right = merge_sort(values[mid:])
    return _merge(left, right)


def _merge(left, right):
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] >= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged


def entropy_prep_mergesort(pixel_frequencies):
    """Sort n pixel-intensity frequencies descending. O(n log n)."""
    return merge_sort(pixel_frequencies)


# ---------------------------------------------------------------------------
# Algorithm B: Grid-Limited (Windowed) Block Matching -> O(n^1.5)
# ---------------------------------------------------------------------------
def block_matching_windowed(current_frame_blocks, reference_frame_blocks):
    """
    For each of the n blocks in the current frame, only search a window of
    sqrt(n) candidate positions in the reference frame (e.g. a local
    neighbourhood around the block's own position), instead of the full
    frame. Work done = n blocks * sqrt(n) candidates = O(n^1.5).
    """
    n = len(current_frame_blocks)
    window = max(1, int(math.sqrt(n)))
    matches = []

    for i in range(n):                                  # outer loop: n
        best_j, best_diff = i, float("inf")
        lo = max(0, i - window // 2)
        hi = min(n, lo + window)                         # inner loop: sqrt(n)
        for j in range(lo, hi):
            diff = abs(current_frame_blocks[i] - reference_frame_blocks[j])
            if diff < best_diff:
                best_diff, best_j = diff, j
        matches.append((i, best_j, best_diff))

    return matches   # total work ~ O(n * sqrt(n)) = O(n^1.5)


# ---------------------------------------------------------------------------
# Algorithm C: Exhaustive (Brute-Force) Block Matching -> O(n^2)
# ---------------------------------------------------------------------------
def block_matching_exhaustive(current_frame_blocks, reference_frame_blocks):
    """
    For each of the n blocks in the current frame, compare against ALL n
    candidate positions in the reference frame. Work done = n * n = O(n^2).
    """
    n = len(current_frame_blocks)
    matches = []

    for i in range(n):                                   # outer loop: n
        best_j, best_diff = 0, float("inf")
        for j in range(n):                                # inner loop: n => O(n^2)
            diff = abs(current_frame_blocks[i] - reference_frame_blocks[j])
            if diff < best_diff:
                best_diff, best_j = diff, j
        matches.append((i, best_j, best_diff))

    return matches


# ---------------------------------------------------------------------------
# Empirical benchmark: measure real running time vs. n
# ---------------------------------------------------------------------------
def generate_frame_blocks(n, seed):
    random.seed(seed)
    return [random.randint(0, 255) for _ in range(n)]


def benchmark():
    sizes = [200, 400, 800, 1200, 1600]
    header = (f"{'n':>6} | {'MergeSort n log n (s)':>22} | "
              f"{'Windowed n^1.5 (s)':>19} | {'Exhaustive n^2 (s)':>19}")
    print(header)
    print("-" * len(header))

    results = []
    for n in sizes:
        freqs = generate_frame_blocks(n, seed=1)
        cur = generate_frame_blocks(n, seed=2)
        ref = generate_frame_blocks(n, seed=3)

        start = time.perf_counter()
        entropy_prep_mergesort(freqs)
        t_merge = time.perf_counter() - start

        start = time.perf_counter()
        block_matching_windowed(cur, ref)
        t_window = time.perf_counter() - start

        start = time.perf_counter()
        block_matching_exhaustive(cur, ref)
        t_exhaustive = time.perf_counter() - start

        results.append((n, t_merge, t_window, t_exhaustive))
        print(f"{n:>6} | {t_merge:>22.6f} | {t_window:>19.6f} | {t_exhaustive:>19.6f}")

    return results


if __name__ == "__main__":
    print("Video Compression System: Algorithm Comparison")
    print("=" * 68)

    n_demo = 12
    freqs_demo = generate_frame_blocks(n_demo, seed=1)
    cur_demo = generate_frame_blocks(n_demo, seed=2)
    ref_demo = generate_frame_blocks(n_demo, seed=3)

    print(f"\nSample pixel-intensity frequencies (n={n_demo}):")
    print(freqs_demo)
    print("\nSorted via Merge Sort [O(n log n)]:")
    print(entropy_prep_mergesort(freqs_demo))

    print("\nCurrent-frame blocks: ", cur_demo)
    print("Reference-frame blocks:", ref_demo)

    print("\nMatches via Windowed Search [O(n^1.5)] (block_i, best_match_j, diff):")
    print(block_matching_windowed(cur_demo, ref_demo))

    print("\nMatches via Exhaustive Search [O(n^2)] (block_i, best_match_j, diff):")
    print(block_matching_exhaustive(cur_demo, ref_demo))

    print("\nEmpirical timing benchmark (n vs. execution time):")
    benchmark()
